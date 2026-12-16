(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var wp=0,ud=1,Tp=2;var dd=1,Ep=2,ts=3,ys=0,En=1,tn=2,Ms=0,Jn=1,ti=2,fd=3,pd=4,Ap=5,Bs=100,Cp=101,Rp=102,Ip=103,Pp=104,Lp=200,Dp=201,Up=202,Fp=203,dc=204,fc=205,Np=206,Op=207,Bp=208,zp=209,kp=210,Vp=211,Hp=212,Gp=213,Wp=214,Hc=0,Gc=1,Wc=2,or=3,Xc=4,qc=5,Yc=6,Zc=7,$a=0,Xp=1,qp=2,bs=0,Yp=1,Zp=2,Jp=3,$p=4,Kp=5,jp=6,Qp=7,ju="attached",Jc="detached",md=300,gr=301,xr=302,$c=303,Kc=304,Ka=306,ar=1e3,$i=1001,pc=1002,Qn=1003,e0=1004;var ja=1005;var di=1006,jc=1007;var ns=1008;var Vi=1009,gd=1010,xd=1011,Ao=1012,Qc=1013,Gs=1014,Hi=1015,Co=1016,eh=1017,th=1018,Ro=1020,_d=35902,yd=35899,vd=1021,Md=1022,yi=1023,co=1026,Io=1027,bd=1028,nh=1029,Sd=1030,ih=1031;var sh=1033,Qa=33776,el=33777,tl=33778,nl=33779,rh=35840,oh=35841,ah=35842,lh=35843,ch=36196,hh=37492,uh=37496,dh=37808,fh=37809,ph=37810,mh=37811,gh=37812,xh=37813,_h=37814,yh=37815,vh=37816,Mh=37817,bh=37818,Sh=37819,wh=37820,Th=37821,Eh=36492,Ah=36494,Ch=36495,Rh=36283,Ih=36284,Ph=36285,Lh=36286;var fa=2300,mc=2301,hc=2302,Qu=2400,ed=2401,td=2402;var t0=3200,n0=3201;var il=0,i0=1,Ss="",mn="srgb",lr="srgb-linear",pa="linear",Zt="srgb";var sr=7680;var nd=519,s0=512,r0=513,o0=514,wd=515,a0=516,l0=517,c0=518,h0=519,gc=35044,Po=35048;var Td="300 es",Ni=2e3,ma=2001;var vs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kf=1234567,ao=Math.PI/180,ho=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function Ed(i,e){return(i%e+e)%e}function ng(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ig(i,e,t){return i!==e?(t-i)/(e-i):0}function ha(i,e,t){return(1-t)*i+t*e}function sg(i,e,t,n){return ha(i,e,1-Math.exp(-t*n))}function rg(i,e=1){return e-Math.abs(Ed(i,e*2)-e)}function og(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ag(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function lg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function cg(i,e){return i+Math.random()*(e-i)}function hg(i){return i*(.5-Math.random())}function ug(i){i!==void 0&&(kf=i);let e=kf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dg(i){return i*ao}function fg(i){return i*ho}function pg(i){return(i&i-1)===0&&i!==0}function mg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $t={DEG2RAD:ao,RAD2DEG:ho,generateUUID:Oi,clamp:St,euclideanModulo:Ed,mapLinear:ng,inverseLerp:ig,lerp:ha,damp:sg,pingpong:rg,smoothstep:og,smootherstep:ag,randInt:lg,randFloat:cg,randFloatSpread:hg,seededRandom:ug,degToRad:dg,radToDeg:fg,isPowerOfTwo:pg,ceilPowerOfTwo:mg,floorPowerOfTwo:gg,setQuaternionFromProperEuler:xg,normalize:Yt,denormalize:Fi},Pe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==m){let x=1-a,p=c*d+l*f+h*m+u*_,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let E=Math.sqrt(b),A=Math.atan2(E,p*M);x=Math.sin(x*A)/E,a=Math.sin(a*A)/E}let v=a*M;if(c=c*x+d*v,l=l*x+f*v,h=h*x+m*v,u=u*x+_*v,x===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bu.copy(this).projectOnVector(e),this.sub(bu)}reflect(e){return this.sub(bu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bu=new B,Vf=new Bi,yt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],x=s[3],p=s[6],M=s[1],b=s[4],v=s[7],E=s[2],A=s[5],P=s[8];return r[0]=o*_+a*M+c*E,r[3]=o*x+a*b+c*A,r[6]=o*p+a*v+c*P,r[1]=l*_+h*M+u*E,r[4]=l*x+h*b+u*A,r[7]=l*p+h*v+u*P,r[2]=d*_+f*M+m*E,r[5]=d*x+f*b+m*A,r[8]=d*p+f*v+m*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Su.makeScale(e,t)),this}rotate(e){return this.premultiply(Su.makeRotation(-e)),this}translate(e,t){return this.premultiply(Su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Su=new yt;function Ad(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function u0(){let i=uo("canvas");return i.style.display="block",i}var Hf={};function fo(i){i in Hf||(Hf[i]=!0,console.warn(i))}function d0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gf=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wf=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _g(){let i={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Zt&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Zt&&(s.r=lo(s.r),s.g=lo(s.g),s.b=lo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return fo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return fo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lr]:{primaries:e,whitePoint:n,transfer:pa,toXYZ:Gf,fromXYZ:Wf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:n,transfer:Zt,toXYZ:Gf,fromXYZ:Wf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var Ut=_g();function _s(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wr,xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wr===void 0&&(Wr=uo("canvas")),Wr.width=e.width,Wr.height=e.height;let s=Wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=uo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_s(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_s(t[n]/255)*255):t[n]=_s(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yg=0,po=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wu(s[o].image)):r.push(wu(s[o]))}else r=wu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function wu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vg=0,Tu=new B,Vn=class i extends vs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$i,s=$i,r=di,o=ns,a=yi,c=Vi,l=i.DEFAULT_ANISOTROPY,h=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Oi(),this.name="",this.source=new po(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tu).x}get height(){return this.source.getSize(Tu).y}get depth(){return this.source.getSize(Tu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==md)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ar:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case pc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ar:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case pc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=md;Vn.DEFAULT_ANISOTROPY=1;var rn=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],_=c[2],x=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+x)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,v=(f+1)/2,E=(p+1)/2,A=(h+d)/4,P=(u+_)/4,U=(m+x)/4;return b>v&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=P/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=U/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=P/r,s=U/r),this.set(n,s,r,t),this}let M=Math.sqrt((x-m)*(x-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(x-m)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_c=class extends vs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Vn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new po(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ki=class extends _c{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ga=class extends Vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yc=class extends Vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Li):Li.fromBufferAttribute(r,o),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ll.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ll.copy(n.boundingBox)),Ll.applyMatrix4(e.matrixWorld),this.union(Ll)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ta),Dl.subVectors(this.max,ta),Xr.subVectors(e.a,ta),qr.subVectors(e.b,ta),Yr.subVectors(e.c,ta),Ls.subVectors(qr,Xr),Ds.subVectors(Yr,qr),er.subVectors(Xr,Yr);let t=[0,-Ls.z,Ls.y,0,-Ds.z,Ds.y,0,-er.z,er.y,Ls.z,0,-Ls.x,Ds.z,0,-Ds.x,er.z,0,-er.x,-Ls.y,Ls.x,0,-Ds.y,Ds.x,0,-er.y,er.x,0];return!Eu(t,Xr,qr,Yr,Dl)||(t=[1,0,0,0,1,0,0,0,1],!Eu(t,Xr,qr,Yr,Dl))?!1:(Ul.crossVectors(Ls,Ds),t=[Ul.x,Ul.y,Ul.z],Eu(t,Xr,qr,Yr,Dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fs=[new B,new B,new B,new B,new B,new B,new B,new B],Li=new B,Ll=new ei,Xr=new B,qr=new B,Yr=new B,Ls=new B,Ds=new B,er=new B,ta=new B,Dl=new B,Ul=new B,tr=new B;function Eu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){tr.fromArray(i,r);let a=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),c=e.dot(tr),l=t.dot(tr),h=n.dot(tr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Mg=new ei,na=new B,Au=new B,ji=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);let t=na.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(na,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(Au)),this.expandByPoint(na.copy(e.center).sub(Au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ps=new B,Cu=new B,Fl=new B,Us=new B,Ru=new B,Nl=new B,Iu=new B,cr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ps)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ps.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ps.copy(this.origin).addScaledVector(this.direction,t),ps.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Cu.copy(e).add(t).multiplyScalar(.5),Fl.copy(t).sub(e).normalize(),Us.copy(this.origin).sub(Cu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fl),a=Us.dot(this.direction),c=-Us.dot(Fl),l=Us.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Cu).addScaledVector(Fl,d),f}intersectSphere(e,t){ps.subVectors(e.center,this.origin);let n=ps.dot(this.direction),s=ps.dot(ps)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ps)!==null}intersectTriangle(e,t,n,s,r){Ru.subVectors(t,e),Nl.subVectors(n,e),Iu.crossVectors(Ru,Nl);let o=this.direction.dot(Iu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Us.subVectors(this.origin,e);let c=a*this.direction.dot(Nl.crossVectors(Us,Nl));if(c<0)return null;let l=a*this.direction.dot(Ru.cross(Us));if(l<0||c+l>o)return null;let h=-a*Us.dot(Iu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,m,_,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,m,_,x)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,m,_,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Zr.setFromMatrixColumn(e,0).length(),r=1/Zr.setFromMatrixColumn(e,1).length(),o=1/Zr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,_=l*u;t[0]=d+_*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bg,e,Sg)}lookAt(e,t,n){let s=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Fs.crossVectors(n,hi),Fs.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Fs.crossVectors(n,hi)),Fs.normalize(),Ol.crossVectors(hi,Fs),s[0]=Fs.x,s[4]=Ol.x,s[8]=hi.x,s[1]=Fs.y,s[5]=Ol.y,s[9]=hi.y,s[2]=Fs.z,s[6]=Ol.z,s[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],x=n[10],p=n[14],M=n[3],b=n[7],v=n[11],E=n[15],A=s[0],P=s[4],U=s[8],S=s[12],T=s[1],I=s[5],O=s[9],F=s[13],G=s[2],V=s[6],R=s[10],X=s[14],z=s[3],se=s[7],pe=s[11],j=s[15];return r[0]=o*A+a*T+c*G+l*z,r[4]=o*P+a*I+c*V+l*se,r[8]=o*U+a*O+c*R+l*pe,r[12]=o*S+a*F+c*X+l*j,r[1]=h*A+u*T+d*G+f*z,r[5]=h*P+u*I+d*V+f*se,r[9]=h*U+u*O+d*R+f*pe,r[13]=h*S+u*F+d*X+f*j,r[2]=m*A+_*T+x*G+p*z,r[6]=m*P+_*I+x*V+p*se,r[10]=m*U+_*O+x*R+p*pe,r[14]=m*S+_*F+x*X+p*j,r[3]=M*A+b*T+v*G+E*z,r[7]=M*P+b*I+v*V+E*se,r[11]=M*U+b*O+v*R+E*pe,r[15]=M*S+b*F+v*X+E*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],x=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+x*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],x=e[14],p=e[15],M=u*x*l-_*d*l+_*c*f-a*x*f-u*c*p+a*d*p,b=m*d*l-h*x*l-m*c*f+o*x*f+h*c*p-o*d*p,v=h*_*l-m*u*l+m*a*f-o*_*f-h*a*p+o*u*p,E=m*u*c-h*_*c-m*a*d+o*_*d+h*a*x-o*u*x,A=t*M+n*b+s*v+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return e[0]=M*P,e[1]=(_*d*r-u*x*r-_*s*f+n*x*f+u*s*p-n*d*p)*P,e[2]=(a*x*r-_*c*r+_*s*l-n*x*l-a*s*p+n*c*p)*P,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*P,e[4]=b*P,e[5]=(h*x*r-m*d*r+m*s*f-t*x*f-h*s*p+t*d*p)*P,e[6]=(m*c*r-o*x*r-m*s*l+t*x*l+o*s*p-t*c*p)*P,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*P,e[8]=v*P,e[9]=(m*u*r-h*_*r-m*n*f+t*_*f+h*n*p-t*u*p)*P,e[10]=(o*_*r-m*a*r+m*n*l-t*_*l-o*n*p+t*a*p)*P,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*P,e[12]=E*P,e[13]=(h*_*s-m*u*s+m*n*d-t*_*d-h*n*x+t*u*x)*P,e[14]=(m*a*s-o*_*s-m*n*c+t*_*c+o*n*x-t*a*x)*P,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,_=o*h,x=o*u,p=a*u,M=c*l,b=c*h,v=c*u,E=n.x,A=n.y,P=n.z;return s[0]=(1-(_+p))*E,s[1]=(f+v)*E,s[2]=(m-b)*E,s[3]=0,s[4]=(f-v)*A,s[5]=(1-(d+p))*A,s[6]=(x+M)*A,s[7]=0,s[8]=(m+b)*P,s[9]=(x-M)*P,s[10]=(1-(d+_))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Zr.set(s[0],s[1],s[2]).length(),o=Zr.set(s[4],s[5],s[6]).length(),a=Zr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Di.copy(this);let l=1/r,h=1/o,u=1/a;return Di.elements[0]*=l,Di.elements[1]*=l,Di.elements[2]*=l,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=u,Di.elements[9]*=u,Di.elements[10]*=u,t.setFromRotationMatrix(Di),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ni,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(a===Ni)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ma)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ni,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,_;if(c)m=1/(o-r),_=o/(o-r);else if(a===Ni)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===ma)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zr=new B,Di=new _t,bg=new B(0,0,0),Sg=new B(1,1,1),Fs=new B,Ol=new B,hi=new B,Xf=new _t,qf=new Bi,fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(St(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qf.setFromEuler(this),this.setFromQuaternion(qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wg=0,Yf=new B,Jr=new Bi,ms=new _t,Bl=new B,ia=new B,Tg=new B,Eg=new Bi,Zf=new B(1,0,0),Jf=new B(0,1,0),$f=new B(0,0,1),Kf={type:"added"},Ag={type:"removed"},$r={type:"childadded",child:null},Pu={type:"childremoved",child:null},dn=class i extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new fi,n=new Bi,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new yt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.premultiply(Jr),this}rotateX(e){return this.rotateOnAxis(Zf,e)}rotateY(e){return this.rotateOnAxis(Jf,e)}rotateZ(e){return this.rotateOnAxis($f,e)}translateOnAxis(e,t){return Yf.copy(e).applyQuaternion(this.quaternion),this.position.add(Yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zf,e)}translateY(e){return this.translateOnAxis(Jf,e)}translateZ(e){return this.translateOnAxis($f,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bl.copy(e):Bl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(ia,Bl,this.up):ms.lookAt(Bl,ia,this.up),this.quaternion.setFromRotationMatrix(ms),s&&(ms.extractRotation(s.matrixWorld),Jr.setFromRotationMatrix(ms),this.quaternion.premultiply(Jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kf),$r.child=e,this.dispatchEvent($r),$r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ag),Pu.child=e,this.dispatchEvent(Pu),Pu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ms.multiply(e.parent.matrixWorld)),e.applyMatrix4(ms),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kf),$r.child=e,this.dispatchEvent($r),$r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e,Tg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,Eg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};dn.DEFAULT_UP=new B(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ui=new B,gs=new B,Lu=new B,xs=new B,Kr=new B,jr=new B,jf=new B,Du=new B,Uu=new B,Fu=new B,Nu=new rn,Ou=new rn,Bu=new rn,Ji=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ui.subVectors(e,t),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ui.subVectors(s,t),gs.subVectors(n,t),Lu.subVectors(e,t);let o=Ui.dot(Ui),a=Ui.dot(gs),c=Ui.dot(Lu),l=gs.dot(gs),h=gs.dot(Lu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,xs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xs.x),c.addScaledVector(o,xs.y),c.addScaledVector(a,xs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Nu.setScalar(0),Ou.setScalar(0),Bu.setScalar(0),Nu.fromBufferAttribute(e,t),Ou.fromBufferAttribute(e,n),Bu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Nu,r.x),o.addScaledVector(Ou,r.y),o.addScaledVector(Bu,r.z),o}static isFrontFacing(e,t,n,s){return Ui.subVectors(n,t),gs.subVectors(e,t),Ui.cross(gs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),Ui.cross(gs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Kr.subVectors(s,n),jr.subVectors(r,n),Du.subVectors(e,n);let c=Kr.dot(Du),l=jr.dot(Du);if(c<=0&&l<=0)return t.copy(n);Uu.subVectors(e,s);let h=Kr.dot(Uu),u=jr.dot(Uu);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Kr,o);Fu.subVectors(e,r);let f=Kr.dot(Fu),m=jr.dot(Fu);if(m>=0&&f<=m)return t.copy(r);let _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(jr,a);let x=h*m-f*u;if(x<=0&&u-h>=0&&f-m>=0)return jf.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(jf,a);let p=1/(x+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(Kr,o).addScaledVector(jr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},f0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},zl={h:0,s:0,l:0};function zu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ut.workingColorSpace){if(e=Ed(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=zu(o,r,e+1/3),this.g=zu(o,r,e),this.b=zu(o,r,e-1/3)}return Ut.colorSpaceToWorking(this,s),this}setStyle(e,t=mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let n=f0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return Ut.workingToColorSpace(kn.copy(this),e),Math.round(St(kn.r*255,0,255))*65536+Math.round(St(kn.g*255,0,255))*256+Math.round(St(kn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(kn.copy(this),t);let n=kn.r,s=kn.g,r=kn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=mn){Ut.workingToColorSpace(kn.copy(this),e);let t=kn.r,n=kn.g,s=kn.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ns),this.setHSL(Ns.h+e,Ns.s+t,Ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ns),e.getHSL(zl);let n=ha(Ns.h,zl.h,t),s=ha(Ns.s,zl.s,t),r=ha(Ns.l,zl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new qe;qe.NAMES=f0;var Cg=0,pi=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=Jn,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dc,this.blendDst=fc,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Jn&&(n.blending=this.blending),this.side!==ys&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dc&&(n.blendSrc=this.blendSrc),this.blendDst!==fc&&(n.blendDst=this.blendDst),this.blendEquation!==Bs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},on=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=$a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vn=new B,kl=new Pe,Rg=0,Ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gc,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)kl.fromBufferAttribute(this,t),kl.applyMatrix3(e),this.setXY(t,kl.x,kl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gc&&(e.usage=this.usage),e}};var hr=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _a=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ig=0,wi=new _t,ku=new dn,Qr=new B,ui=new ei,sa=new ei,In=new B,Ot=class i extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ad(e)?_a:hr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new yt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,t,n){return wi.makeTranslation(e,t,n),this.applyMatrix4(wi),this}scale(e,t,n){return wi.makeScale(e,t,n),this.applyMatrix4(wi),this}lookAt(e){return ku.lookAt(e),ku.updateMatrix(),this.applyMatrix4(ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];sa.setFromBufferAttribute(a),this.morphTargetsRelative?(In.addVectors(ui.min,sa.min),ui.expandByPoint(In),In.addVectors(ui.max,sa.max),ui.expandByPoint(In)):(ui.expandByPoint(sa.min),ui.expandByPoint(sa.max))}ui.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)In.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(In));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)In.fromBufferAttribute(a,l),c&&(Qr.fromBufferAttribute(e,l),In.add(Qr)),s=Math.max(s,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new B,c[U]=new B;let l=new B,h=new B,u=new B,d=new Pe,f=new Pe,m=new Pe,_=new B,x=new B;function p(U,S,T){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,T),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,T),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(I),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(I),a[U].add(_),a[S].add(_),a[T].add(_),c[U].add(x),c[S].add(x),c[T].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let U=0,S=M.length;U<S;++U){let T=M[U],I=T.start,O=T.count;for(let F=I,G=I+O;F<G;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let b=new B,v=new B,E=new B,A=new B;function P(U){E.fromBufferAttribute(s,U),A.copy(E);let S=a[U];b.copy(S),b.sub(E.multiplyScalar(E.dot(S))).normalize(),v.crossVectors(A,S);let I=v.dot(c[U])<0?-1:1;o.setXYZW(U,b.x,b.y,b.z,I)}for(let U=0,S=M.length;U<S;++U){let T=M[U],I=T.start,O=T.count;for(let F=I,G=I+O;F<G;F+=3)P(e.getX(F+0)),P(e.getX(F+1)),P(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let _=0,x=c.length;_<x;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Ht(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qf=new _t,nr=new cr,Vl=new ji,ep=new B,Hl=new B,Gl=new B,Wl=new B,Vu=new B,Xl=new B,tp=new B,ql=new B,Pt=class extends dn{constructor(e=new Ot,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Xl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Vu.fromBufferAttribute(u,e),o?Xl.addScaledVector(Vu,h):Xl.addScaledVector(Vu.sub(t),h))}t.add(Xl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(r),nr.copy(e.ray).recast(e.near),!(Vl.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Vl,ep)===null||nr.origin.distanceToSquared(ep)>(e.far-e.near)**2))&&(Qf.copy(r).invert(),nr.copy(e.ray).applyMatrix4(Qf),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let x=d[m],p=o[x.materialIndex],M=Math.max(x.start,f.start),b=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let v=M,E=b;v<E;v+=3){let A=a.getX(v),P=a.getX(v+1),U=a.getX(v+2);s=Yl(this,p,e,n,l,h,u,A,P,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let x=m,p=_;x<p;x+=3){let M=a.getX(x),b=a.getX(x+1),v=a.getX(x+2);s=Yl(this,o,e,n,l,h,u,M,b,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let x=d[m],p=o[x.materialIndex],M=Math.max(x.start,f.start),b=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let v=M,E=b;v<E;v+=3){let A=v,P=v+1,U=v+2;s=Yl(this,p,e,n,l,h,u,A,P,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let x=m,p=_;x<p;x+=3){let M=x,b=x+1,v=x+2;s=Yl(this,o,e,n,l,h,u,M,b,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Pg(i,e,t,n,s,r,o,a){let c;if(e.side===En?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ys,a),c===null)return null;ql.copy(a),ql.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ql);return l<t.near||l>t.far?null:{distance:l,point:ql.clone(),object:i}}function Yl(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Hl),i.getVertexPosition(c,Gl),i.getVertexPosition(l,Wl);let h=Pg(i,e,t,n,Hl,Gl,Wl,tp);if(h){let u=new B;Ji.getBarycoord(tp,Hl,Gl,Wl,u),s&&(h.uv=Ji.getInterpolatedAttribute(s,a,c,l,u,new Pe)),r&&(h.uv1=Ji.getInterpolatedAttribute(r,a,c,l,u,new Pe)),o&&(h.normal=Ji.getInterpolatedAttribute(o,a,c,l,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new B,materialIndex:0};Ji.getNormal(Hl,Gl,Wl,d.normal),h.face=d,h.barycoord=u}return h}var Qi=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(u,2));function m(_,x,p,M,b,v,E,A,P,U,S){let T=v/P,I=E/U,O=v/2,F=E/2,G=A/2,V=P+1,R=U+1,X=0,z=0,se=new B;for(let pe=0;pe<R;pe++){let j=pe*I-F;for(let ve=0;ve<V;ve++){let Ee=ve*T-O;se[_]=Ee*M,se[x]=j*b,se[p]=G,l.push(se.x,se.y,se.z),se[_]=0,se[x]=0,se[p]=A>0?1:-1,h.push(se.x,se.y,se.z),u.push(ve/P),u.push(1-pe/U),X+=1}}for(let pe=0;pe<U;pe++)for(let j=0;j<P;j++){let ve=d+j+V*pe,Ee=d+j+V*(pe+1),Ue=d+(j+1)+V*(pe+1),Le=d+(j+1)+V*pe;c.push(ve,Ee,Le),c.push(Ee,Ue,Le),z+=6}a.addGroup(f,z,S),f+=z,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _r(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Hn(i){let e={};for(let t=0;t<i.length;t++){let n=_r(i[t]);for(let s in n)e[s]=n[s]}return e}function Lg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var p0={clone:_r,merge:Hn},Dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dg,this.fragmentShader=Ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=Lg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ya=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Os=new B,np=new Pe,ip=new Pe,Mn=class extends ya{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,t){return this.getViewBounds(e,np,ip),t.subVectors(ip,np)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ao*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},eo=-90,to=1,vc=class extends dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(eo,to,e,t);s.layers=this.layers,this.add(s);let r=new Mn(eo,to,e,t);r.layers=this.layers,this.add(r);let o=new Mn(eo,to,e,t);o.layers=this.layers,this.add(o);let a=new Mn(eo,to,e,t);a.layers=this.layers,this.add(a);let c=new Mn(eo,to,e,t);c.layers=this.layers,this.add(c);let l=new Mn(eo,to,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},va=class extends Vn{constructor(e=[],t=gr,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mc=class extends Ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new va(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qi(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Ms});r.uniforms.tEquirect.value=t;let o=new Pt(s,r),a=t.minFilter;return t.minFilter===ns&&(t.minFilter=di),new vc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Jt=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fg={type:"move"},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,n),p=this._getHandJoint(l,_);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ur=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ma=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ba=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gc,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Zn=new B,go=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyMatrix4(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyNormalMatrix(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.transformDirection(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Fi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Fi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Fi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Fi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array),r=Yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ti=class extends pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},no,ra=new B,io=new B,so=new B,ro=new Pe,oa=new Pe,m0=new _t,Zl=new B,aa=new B,Jl=new B,sp=new Pe,Hu=new Pe,rp=new Pe,zi=class extends dn{constructor(e=new Ti){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new Ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ba(t,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new go(n,3,0,!1)),no.setAttribute("uv",new go(n,2,3,!1))}this.geometry=no,this.material=e,this.center=new Pe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),io.setFromMatrixScale(this.matrixWorld),m0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),so.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&io.multiplyScalar(-so.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;$l(Zl.set(-.5,-.5,0),so,o,io,s,r),$l(aa.set(.5,-.5,0),so,o,io,s,r),$l(Jl.set(.5,.5,0),so,o,io,s,r),sp.set(0,0),Hu.set(1,0),rp.set(1,1);let a=e.ray.intersectTriangle(Zl,aa,Jl,!1,ra);if(a===null&&($l(aa.set(-.5,.5,0),so,o,io,s,r),Hu.set(0,1),a=e.ray.intersectTriangle(Zl,Jl,aa,!1,ra),a===null))return;let c=e.ray.origin.distanceTo(ra);c<e.near||c>e.far||t.push({distance:c,point:ra.clone(),uv:Ji.getInterpolation(ra,Zl,aa,Jl,sp,Hu,rp,new Pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function $l(i,e,t,n,s,r){ro.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(oa.x=r*ro.x-s*ro.y,oa.y=s*ro.x+r*ro.y):oa.copy(ro),i.copy(e),i.x+=oa.x,i.y+=oa.y,i.applyMatrix4(m0)}var op=new B,ap=new rn,lp=new rn,Ng=new B,cp=new _t,Kl=new B,Gu=new ji,hp=new _t,Wu=new cr,xo=class extends Pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ju,this.bindMatrix=new _t,this.bindMatrixInverse=new _t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ei),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Kl),this.boundingBox.expandByPoint(Kl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ji),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Kl),this.boundingSphere.expandByPoint(Kl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gu.copy(this.boundingSphere),Gu.applyMatrix4(s),e.ray.intersectsSphere(Gu)!==!1&&(hp.copy(s).invert(),Wu.copy(e.ray).applyMatrix4(hp),!(this.boundingBox!==null&&Wu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rn,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ju?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jc?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ap.fromBufferAttribute(s.attributes.skinIndex,e),lp.fromBufferAttribute(s.attributes.skinWeight,e),op.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=lp.getComponent(r);if(o!==0){let a=ap.getComponent(r);cp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Ng.copy(op).applyMatrix4(cp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},_o=class extends dn{constructor(){super(),this.isBone=!0,this.type="Bone"}},yo=class extends Vn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Qn,h=Qn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},up=new _t,Og=new _t,Sa=class i{constructor(e=[],t=[]){this.uuid=Oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new _t)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new _t;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Og;up.multiplyMatrices(a,t[r]),up.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new yo(t,e,e,yi,Hi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new _o),this.bones.push(o),this.boneInverses.push(new _t().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}};var Xu=new B,Bg=new B,zg=new yt,Zi=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xu.subVectors(n,t).cross(Bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zg.getNormalMatrix(e),s=this.coplanarPoint(Xu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ir=new ji,kg=new Pe(.5,.5),jl=new B,vo=class{constructor(e=new Zi,t=new Zi,n=new Zi,s=new Zi,r=new Zi,o=new Zi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ni,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],x=r[10],p=r[11],M=r[12],b=r[13],v=r[14],E=r[15];if(s[0].setComponents(l-o,f-h,p-m,E-M).normalize(),s[1].setComponents(l+o,f+h,p+m,E+M).normalize(),s[2].setComponents(l+a,f+u,p+_,E+b).normalize(),s[3].setComponents(l-a,f-u,p-_,E-b).normalize(),n)s[4].setComponents(c,d,x,v).normalize(),s[5].setComponents(l-c,f-d,p-x,E-v).normalize();else if(s[4].setComponents(l-c,f-d,p-x,E-v).normalize(),t===Ni)s[5].setComponents(l+c,f+d,p+x,E+v).normalize();else if(t===ma)s[5].setComponents(c,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=kg.distanceTo(e.center);return ir.radius=.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(jl.x=s.normal.x>0?e.max.x:e.min.x,jl.y=s.normal.y>0?e.max.y:e.min.y,jl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var es=class extends pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bc=new B,Sc=new B,dp=new _t,la=new cr,Ql=new ji,qu=new B,fp=new B,wa=class extends dn{constructor(e=new Ot,t=new es){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)bc.fromBufferAttribute(t,s-1),Sc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=bc.distanceTo(Sc);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ql.copy(n.boundingSphere),Ql.applyMatrix4(s),Ql.radius+=r,e.ray.intersectsSphere(Ql)===!1)return;dp.copy(s).invert(),la.copy(e.ray).applyMatrix4(dp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,x=m-1;_<x;_+=l){let p=h.getX(_),M=h.getX(_+1),b=ec(this,e,la,c,p,M,_);b&&t.push(b)}if(this.isLineLoop){let _=h.getX(m-1),x=h.getX(f),p=ec(this,e,la,c,_,x,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,x=m-1;_<x;_+=l){let p=ec(this,e,la,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=ec(this,e,la,c,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ec(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(bc.fromBufferAttribute(a,s),Sc.fromBufferAttribute(a,r),t.distanceSqToSegment(bc,Sc,qu,fp)>n)return;qu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(qu);if(!(l<e.near||l>e.far))return{distance:l,point:fp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var pp=new B,mp=new B,dr=class extends wa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)pp.fromBufferAttribute(t,s),mp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pp.distanceTo(mp);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ta=class extends wa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Mo=class extends pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gp=new _t,id=new cr,tc=new ji,nc=new B,Ea=class extends dn{constructor(e=new Ot,t=new Mo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(s),tc.radius+=r,e.ray.intersectsSphere(tc)===!1)return;gp.copy(s).invert(),id.copy(e.ray).applyMatrix4(gp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,_=f;m<_;m++){let x=l.getX(m);nc.fromBufferAttribute(u,x),xp(nc,x,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++)nc.fromBufferAttribute(u,m),xp(nc,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xp(i,e,t,n,s,r,o){let a=id.distanceSqToPoint(i);if(a<t){let c=new B;id.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ki=class extends Vn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Aa=class extends Vn{constructor(e,t,n=Gs,s,r,o,a=Qn,c=Qn,l,h=co,u=1){if(h!==co&&h!==Io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new po(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ca=class extends Vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ra=class i extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new B,h=new Pe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ei=class i extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],x=n/2,p=0;M(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(f,2));function M(){let v=new B,E=new B,A=0,P=(t-e)/n;for(let U=0;U<=r;U++){let S=[],T=U/r,I=T*(t-e)+e;for(let O=0;O<=s;O++){let F=O/s,G=F*c+a,V=Math.sin(G),R=Math.cos(G);E.x=I*V,E.y=-T*n+x,E.z=I*R,u.push(E.x,E.y,E.z),v.set(V,P,R).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-T),S.push(m++)}_.push(S)}for(let U=0;U<s;U++)for(let S=0;S<r;S++){let T=_[S][U],I=_[S+1][U],O=_[S+1][U+1],F=_[S][U+1];(e>0||S!==0)&&(h.push(T,I,F),A+=3),(t>0||S!==r-1)&&(h.push(I,O,F),A+=3)}l.addGroup(p,A,0),p+=A}function b(v){let E=m,A=new Pe,P=new B,U=0,S=v===!0?e:t,T=v===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,x*T,0),d.push(0,T,0),f.push(.5,.5),m++;let I=m;for(let O=0;O<=s;O++){let G=O/s*c+a,V=Math.cos(G),R=Math.sin(G);P.x=S*R,P.y=x*T,P.z=S*V,u.push(P.x,P.y,P.z),d.push(0,T,0),A.x=V*.5+.5,A.y=R*.5*T+.5,f.push(A.x,A.y),m++}for(let O=0;O<s;O++){let F=E+O,G=I+O;v===!0?h.push(G,G+1,F):h.push(G+1,G,F),U+=3}l.addGroup(p,U,v===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ia=class i extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let b=new B,v=new B,E=new B;for(let A=0;A<t.length;A+=3)f(t[A+0],b),f(t[A+1],v),f(t[A+2],E),c(b,v,E,M)}function c(M,b,v,E){let A=E+1,P=[];for(let U=0;U<=A;U++){P[U]=[];let S=M.clone().lerp(v,U/A),T=b.clone().lerp(v,U/A),I=A-U;for(let O=0;O<=I;O++)O===0&&U===A?P[U][O]=S:P[U][O]=S.clone().lerp(T,O/I)}for(let U=0;U<A;U++)for(let S=0;S<2*(A-U)-1;S++){let T=Math.floor(S/2);S%2===0?(d(P[U][T+1]),d(P[U+1][T]),d(P[U][T])):(d(P[U][T+1]),d(P[U+1][T+1]),d(P[U+1][T]))}}function l(M){let b=new B;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(M),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let M=new B;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let v=x(M)/2/Math.PI+.5,E=p(M)/Math.PI+.5;o.push(v,1-E)}m(),u()}function u(){for(let M=0;M<o.length;M+=6){let b=o[M+0],v=o[M+2],E=o[M+4],A=Math.max(b,v,E),P=Math.min(b,v,E);A>.9&&P<.1&&(b<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),E<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,b){let v=M*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function m(){let M=new B,b=new B,v=new B,E=new B,A=new Pe,P=new Pe,U=new Pe;for(let S=0,T=0;S<r.length;S+=9,T+=6){M.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),A.set(o[T+0],o[T+1]),P.set(o[T+2],o[T+3]),U.set(o[T+4],o[T+5]),E.copy(M).add(b).add(v).divideScalar(3);let I=x(E);_(A,T+0,M,I),_(P,T+2,b,I),_(U,T+4,v,I)}}function _(M,b,v,E){E<0&&M.x===1&&(o[b]=M.x-1),v.x===0&&v.z===0&&(o[b]=E/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var ic=new B,sc=new B,Yu=new B,rc=new Ji,Pa=class extends Ot{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(ao*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:_,b:x,c:p}=rc;if(_.fromBufferAttribute(a,l[0]),x.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),rc.getNormal(Yu),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){let b=(M+1)%3,v=u[M],E=u[b],A=rc[h[M]],P=rc[h[b]],U=`${v}_${E}`,S=`${E}_${v}`;S in d&&d[S]?(Yu.dot(d[S].normal)<=r&&(f.push(A.x,A.y,A.z),f.push(P.x,P.y,P.z)),d[S]=null):U in d||(d[U]={index0:l[M],index1:l[b],normal:Yu.clone()})}}for(let m in d)if(d[m]){let{index0:_,index1:x}=d[m];ic.fromBufferAttribute(a,_),sc.fromBufferAttribute(a,x),f.push(ic.x,ic.y,ic.z),f.push(sc.x,sc.y,sc.z)}this.setAttribute("position",new vt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Pe:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],o=[],a=new B,c=new _t;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(St(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(St(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},bo=class extends mi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wc=class extends bo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Rd(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var oc=new B,Zu=new Rd,Ju=new Rd,$u=new Rd,Tc=class extends mi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(oc.subVectors(s[0],s[1]).add(s[0]),l=oc);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(oc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=oc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),x<1e-4&&(x=_),Zu.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,_,x),Ju.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,_,x),$u.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,_,x)}else this.curveType==="catmullrom"&&(Zu.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ju.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),$u.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Zu.calc(c),Ju.calc(c),$u.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _p(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Vg(i,e){let t=1-i;return t*t*e}function Hg(i,e){return 2*(1-i)*i*e}function Gg(i,e){return i*i*e}function ua(i,e,t,n){return Vg(i,e)+Hg(i,t)+Gg(i,n)}function Wg(i,e){let t=1-i;return t*t*t*e}function Xg(i,e){let t=1-i;return 3*t*t*i*e}function qg(i,e){return 3*(1-i)*i*i*e}function Yg(i,e){return i*i*i*e}function da(i,e,t,n,s){return Wg(i,e)+Xg(i,t)+qg(i,n)+Yg(i,s)}var La=class extends mi{constructor(e=new Pe,t=new Pe,n=new Pe,s=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(da(e,s.x,r.x,o.x,a.x),da(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ec=class extends mi{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(da(e,s.x,r.x,o.x,a.x),da(e,s.y,r.y,o.y,a.y),da(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Da=class extends mi{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ac=class extends mi{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends mi{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ua(e,s.x,r.x,o.x),ua(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cc=class extends mi{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ua(e,s.x,r.x,o.x),ua(e,s.y,r.y,o.y),ua(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(_p(a,c.x,l.x,h.x,u.x),_p(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Pe().fromArray(s))}return this}},sd=Object.freeze({__proto__:null,ArcCurve:wc,CatmullRomCurve3:Tc,CubicBezierCurve:La,CubicBezierCurve3:Ec,EllipseCurve:bo,LineCurve:Da,LineCurve3:Ac,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Cc,SplineCurve:Fa}),Rc=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new sd[s.type]().fromJSON(s))}return this}},Na=class extends Rc{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Da(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ua(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new La(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s),new Pe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new bo(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},So=class extends Na{constructor(e){super(e),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Na().fromJSON(s))}return this}};function Zg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=g0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Qg(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Oa(r,o,t,a,c,l,0),o}function g0(i,e,t,n,s){let r;if(s===hx(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=yp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=yp(o/n|0,i[o],i[o+1],r);return r&&wo(r,r.next)&&(za(r),r=r.next),r}function fr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(wo(t,t.next)||gn(t.prev,t,t.next)===0)){if(za(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Oa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&sx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?$g(i,n,s,r):Jg(i)){e.push(c.i,i.i,l.i),za(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Kg(fr(i),e),Oa(i,e,t,n,s,r,2)):o===2&&jg(i,e,t,n,s,r):Oa(fr(i),e,t,n,s,r,1);break}}}function Jg(i){let e=i.prev,t=i,n=i.next;if(gn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&ca(s,a,r,c,o,l,m.x,m.y)&&gn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function $g(i,e,t,n){let s=i.prev,r=i,o=i.next;if(gn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),m=Math.min(h,u,d),_=Math.max(a,c,l),x=Math.max(h,u,d),p=rd(f,m,e,t,n),M=rd(_,x,e,t,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=p&&v&&v.z<=M;){if(b.x>=f&&b.x<=_&&b.y>=m&&b.y<=x&&b!==s&&b!==o&&ca(a,h,c,u,l,d,b.x,b.y)&&gn(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=x&&v!==s&&v!==o&&ca(a,h,c,u,l,d,v.x,v.y)&&gn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=_&&b.y>=m&&b.y<=x&&b!==s&&b!==o&&ca(a,h,c,u,l,d,b.x,b.y)&&gn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=x&&v!==s&&v!==o&&ca(a,h,c,u,l,d,v.x,v.y)&&gn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Kg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!wo(n,s)&&_0(n,t,t.next,s)&&Ba(n,s)&&Ba(s,n)&&(e.push(n.i,t.i,s.i),za(t),za(t.next),t=i=s),t=t.next}while(t!==i);return fr(t)}function jg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ax(o,a)){let c=y0(o,a);o=fr(o,o.next),c=fr(c,c.next),Oa(o,e,t,n,s,r,0),Oa(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Qg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=g0(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(ox(l))}s.sort(ex);for(let r=0;r<s.length;r++)t=tx(s[r],t);return t}function ex(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function tx(i,e){let t=nx(i,e);if(!t)return e;let n=y0(t,i);return fr(n,n.next),fr(t,t.next)}function nx(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(wo(i,t))return t;do{if(wo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&x0(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ba(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&ix(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function ix(i,e){return gn(i.prev,i,e.prev)<0&&gn(e.next,i,i.next)<0}function sx(i,e,t,n){let s=i;do s.z===0&&(s.z=rd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,rx(s)}function rx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function rd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ox(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function x0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ca(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&x0(i,e,t,n,s,r,o,a)}function ax(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!lx(i,e)&&(Ba(i,e)&&Ba(e,i)&&cx(i,e)&&(gn(i.prev,i,e.prev)||gn(i,e.prev,e))||wo(i,e)&&gn(i.prev,i,i.next)>0&&gn(e.prev,e,e.next)>0)}function gn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function wo(i,e){return i.x===e.x&&i.y===e.y}function _0(i,e,t,n){let s=lc(gn(i,e,t)),r=lc(gn(i,e,n)),o=lc(gn(t,n,i)),a=lc(gn(t,n,e));return!!(s!==r&&o!==a||s===0&&ac(i,t,e)||r===0&&ac(i,n,e)||o===0&&ac(t,i,n)||a===0&&ac(t,e,n))}function ac(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function lc(i){return i>0?1:i<0?-1:0}function lx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&_0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ba(i,e){return gn(i.prev,i,i.next)<0?gn(i,e,i.next)>=0&&gn(i,i.prev,e)>=0:gn(i,e,i.prev)<0||gn(i,i.next,e)<0}function cx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function y0(i,e){let t=od(i.i,i.x,i.y),n=od(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function yp(i,e,t,n){let s=od(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function od(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ad=class{static triangulate(e,t,n=2){return Zg(e,t,n)}},rr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];vp(e),Mp(n,e);let o=e.length;t.forEach(vp);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Mp(n,t[c]);let a=ad.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function vp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Mp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ka=class i extends Ot{constructor(e=new So([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new vt(s,3)),this.setAttribute("uv",new vt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:ux,b,v=!1,E,A,P,U;p&&(b=p.getSpacedPoints(h),v=!0,d=!1,E=p.computeFrenetFrames(h,!1),A=new B,P=new B,U=new B),d||(x=0,f=0,m=0,_=0);let S=a.extractPoints(l),T=S.shape,I=S.holes;if(!rr.isClockWise(T)){T=T.reverse();for(let ee=0,J=I.length;ee<J;ee++){let Q=I[ee];rr.isClockWise(Q)&&(I[ee]=Q.reverse())}}function F(ee){let Q=10000000000000001e-36,y=ee[0];for(let N=1;N<=ee.length;N++){let ae=N%ee.length,ye=ee[ae],je=ye.x-y.x,tt=ye.y-y.y,L=je*je+tt*tt,w=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(y.x),Math.abs(y.y)),q=Q*w*w;if(L<=q){ee.splice(ae,1),N--;continue}y=ye}}F(T),I.forEach(F);let G=I.length,V=T;for(let ee=0;ee<G;ee++){let J=I[ee];T=T.concat(J)}function R(ee,J,Q){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(J,Q)}let X=T.length;function z(ee,J,Q){let y,N,ae,ye=ee.x-J.x,je=ee.y-J.y,tt=Q.x-ee.x,L=Q.y-ee.y,w=ye*ye+je*je,q=ye*L-je*tt;if(Math.abs(q)>Number.EPSILON){let ne=Math.sqrt(w),he=Math.sqrt(tt*tt+L*L),re=J.x-je/ne,Ge=J.y+ye/ne,Te=Q.x-L/he,Ae=Q.y+tt/he,Oe=((Te-re)*L-(Ae-Ge)*tt)/(ye*L-je*tt);y=re+ye*Oe-ee.x,N=Ge+je*Oe-ee.y;let Se=y*y+N*N;if(Se<=2)return new Pe(y,N);ae=Math.sqrt(Se/2)}else{let ne=!1;ye>Number.EPSILON?tt>Number.EPSILON&&(ne=!0):ye<-Number.EPSILON?tt<-Number.EPSILON&&(ne=!0):Math.sign(je)===Math.sign(L)&&(ne=!0),ne?(y=-je,N=ye,ae=Math.sqrt(w)):(y=ye,N=je,ae=Math.sqrt(w/2))}return new Pe(y/ae,N/ae)}let se=[];for(let ee=0,J=V.length,Q=J-1,y=ee+1;ee<J;ee++,Q++,y++)Q===J&&(Q=0),y===J&&(y=0),se[ee]=z(V[ee],V[Q],V[y]);let pe=[],j,ve=se.concat();for(let ee=0,J=G;ee<J;ee++){let Q=I[ee];j=[];for(let y=0,N=Q.length,ae=N-1,ye=y+1;y<N;y++,ae++,ye++)ae===N&&(ae=0),ye===N&&(ye=0),j[y]=z(Q[y],Q[ae],Q[ye]);pe.push(j),ve=ve.concat(j)}let Ee;if(x===0)Ee=rr.triangulateShape(V,I);else{let ee=[],J=[];for(let Q=0;Q<x;Q++){let y=Q/x,N=f*Math.cos(y*Math.PI/2),ae=m*Math.sin(y*Math.PI/2)+_;for(let ye=0,je=V.length;ye<je;ye++){let tt=R(V[ye],se[ye],ae);de(tt.x,tt.y,-N),y===0&&ee.push(tt)}for(let ye=0,je=G;ye<je;ye++){let tt=I[ye];j=pe[ye];let L=[];for(let w=0,q=tt.length;w<q;w++){let ne=R(tt[w],j[w],ae);de(ne.x,ne.y,-N),y===0&&L.push(ne)}y===0&&J.push(L)}}Ee=rr.triangulateShape(ee,J)}let Ue=Ee.length,Le=m+_;for(let ee=0;ee<X;ee++){let J=d?R(T[ee],ve[ee],Le):T[ee];v?(P.copy(E.normals[0]).multiplyScalar(J.x),A.copy(E.binormals[0]).multiplyScalar(J.y),U.copy(b[0]).add(P).add(A),de(U.x,U.y,U.z)):de(J.x,J.y,0)}for(let ee=1;ee<=h;ee++)for(let J=0;J<X;J++){let Q=d?R(T[J],ve[J],Le):T[J];v?(P.copy(E.normals[ee]).multiplyScalar(Q.x),A.copy(E.binormals[ee]).multiplyScalar(Q.y),U.copy(b[ee]).add(P).add(A),de(U.x,U.y,U.z)):de(Q.x,Q.y,u/h*ee)}for(let ee=x-1;ee>=0;ee--){let J=ee/x,Q=f*Math.cos(J*Math.PI/2),y=m*Math.sin(J*Math.PI/2)+_;for(let N=0,ae=V.length;N<ae;N++){let ye=R(V[N],se[N],y);de(ye.x,ye.y,u+Q)}for(let N=0,ae=I.length;N<ae;N++){let ye=I[N];j=pe[N];for(let je=0,tt=ye.length;je<tt;je++){let L=R(ye[je],j[je],y);v?de(L.x,L.y+b[h-1].y,b[h-1].x+Q):de(L.x,L.y,u+Q)}}}k(),$();function k(){let ee=s.length/3;if(d){let J=0,Q=X*J;for(let y=0;y<Ue;y++){let N=Ee[y];be(N[2]+Q,N[1]+Q,N[0]+Q)}J=h+x*2,Q=X*J;for(let y=0;y<Ue;y++){let N=Ee[y];be(N[0]+Q,N[1]+Q,N[2]+Q)}}else{for(let J=0;J<Ue;J++){let Q=Ee[J];be(Q[2],Q[1],Q[0])}for(let J=0;J<Ue;J++){let Q=Ee[J];be(Q[0]+X*h,Q[1]+X*h,Q[2]+X*h)}}n.addGroup(ee,s.length/3-ee,0)}function $(){let ee=s.length/3,J=0;ue(V,J),J+=V.length;for(let Q=0,y=I.length;Q<y;Q++){let N=I[Q];ue(N,J),J+=N.length}n.addGroup(ee,s.length/3-ee,1)}function ue(ee,J){let Q=ee.length;for(;--Q>=0;){let y=Q,N=Q-1;N<0&&(N=ee.length-1);for(let ae=0,ye=h+x*2;ae<ye;ae++){let je=X*ae,tt=X*(ae+1),L=J+y+je,w=J+N+je,q=J+N+tt,ne=J+y+tt;Ne(L,w,q,ne)}}}function de(ee,J,Q){c.push(ee),c.push(J),c.push(Q)}function be(ee,J,Q){Ze(ee),Ze(J),Ze(Q);let y=s.length/3,N=M.generateTopUV(n,s,y-3,y-2,y-1);D(N[0]),D(N[1]),D(N[2])}function Ne(ee,J,Q,y){Ze(ee),Ze(J),Ze(y),Ze(J),Ze(Q),Ze(y);let N=s.length/3,ae=M.generateSideWallUV(n,s,N-6,N-3,N-2,N-1);D(ae[0]),D(ae[1]),D(ae[3]),D(ae[1]),D(ae[2]),D(ae[3])}function Ze(ee){s.push(c[ee*3+0]),s.push(c[ee*3+1]),s.push(c[ee*3+2])}function D(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return dx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new sd[s.type]().fromJSON(s)),new i(n,e.options)}},ux={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Pe(r,o),new Pe(a,c),new Pe(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],_=e[r*3],x=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Pe(o,1-c),new Pe(l,1-u),new Pe(d,1-m),new Pe(_,1-p)]:[new Pe(a,1-c),new Pe(h,1-u),new Pe(f,1-m),new Pe(x,1-p)]}};function dx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Va=class i extends Ia{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var zs=class i extends Ia{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},gi=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],_=[],x=[];for(let p=0;p<h;p++){let M=p*d-o;for(let b=0;b<l;b++){let v=b*u-r;m.push(v,-M,0),_.push(0,0,1),x.push(b/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let b=M+l*p,v=M+l*(p+1),E=M+1+l*(p+1),A=M+1+l*p;f.push(b,v,A),f.push(v,E,A)}this.setIndex(f),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},xi=class i extends Ot{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new B,m=new Pe;for(let _=0;_<=s;_++){for(let x=0;x<=n;x++){let p=r+x/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<s;_++){let x=_*(n+1);for(let p=0;p<n;p++){let M=p+x,b=M,v=M+n+1,E=M+n+2,A=M+1;a.push(b,v,A),a.push(v,E,A)}}this.setIndex(a),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var pr=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new B,d=new B,f=[],m=[],_=[],x=[];for(let p=0;p<=n;p++){let M=[],b=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let A=E/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+b*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),x.push(A+v,1-b),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let b=h[p][M+1],v=h[p][M],E=h[p+1][M],A=h[p+1][M+1];(p!==0||o>0)&&f.push(b,v,A),(p!==n-1||c<Math.PI)&&f.push(v,E,A)}this.setIndex(f),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ha=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new B,u=new B,d=new B;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let _=m/s*r,x=f/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(_),u.y=(e+t*Math.cos(x))*Math.sin(_),u.z=t*Math.sin(x),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let _=(s+1)*f+m-1,x=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,M=(s+1)*f+m;o.push(_,x,M),o.push(x,p,M)}this.setIndex(o),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ga=class extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=il,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wa=class extends pi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new qe(16777215),this.specular=new qe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=il,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=$a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ks=class extends pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=il,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=$a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ic=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=t0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pc=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var mr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lc=class extends mr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qu,endingEnd:Qu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ed:r=e,a=2*t-n;break;case td:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ed:o=e,c=2*n-t;break;case td:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),_=m*m,x=_*m,p=-d*x+2*d*_-d*m,M=(1+d)*x+(-1.5-2*d)*_+(-.5+d)*m+1,b=(-1-f)*x+(1.5+f)*_+.5*m,v=f*x-f*_;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+M*o[l+E]+b*o[c+E]+v*o[u+E];return r}},Dc=class extends mr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Uc=class extends mr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_i=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cc(t,this.TimeBufferType),this.values=cc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cc(e.times,Array),values:cc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fa:t=this.InterpolantFactoryMethodDiscrete;break;case mc:t=this.InterpolantFactoryMethodLinear;break;case hc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return mc;case this.InterpolantFactoryMethodSmooth:return hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&fx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let _=t[u+m];if(_!==t[d+m]||_!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=mc;var Vs=class extends _i{constructor(e,t,n){super(e,t,n)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=fa;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};Fc.prototype.ValueTypeName="color";var Nc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};Nc.prototype.ValueTypeName="number";var Oc=class extends mr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Bi.slerpFlat(r,0,o,l-a,o,l,c);return r}},Xa=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Oc(this.times,this.values,this.getValueSize(),e)}};Xa.prototype.ValueTypeName="quaternion";Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends _i{constructor(e,t,n){super(e,t,n)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=fa;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};Bc.prototype.ValueTypeName="vector";var uc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},zc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},v0=new zc,To=class{constructor(e){this.manager=e!==void 0?e:v0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var oo=new WeakMap,kc=class extends To{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=uc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=oo.get(o);u===void 0&&(u=[],oo.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=uo("img");function c(){h(),t&&t(this);let u=oo.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}oo.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),uc.remove(`image:${e}`);let d=oo.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}oo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),uc.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var qa=class extends To{constructor(e){super(e)}load(e,t,n,s){let r=new Vn,o=new kc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ya=class extends dn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Za=class extends Ya{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ku=new _t,bp=new B,Sp=new B,ld=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=Vi,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vo,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bp.setFromMatrixPosition(e.matrixWorld),t.position.copy(bp),Sp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sp),t.updateMatrixWorld(),Ku.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ku,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ku)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ja=class extends ya{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cd=class extends ld{constructor(){super(new Ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Eo=class extends Ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new cd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Vc=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Id="\\[\\]\\.:\\/",px=new RegExp("["+Id+"]","g"),Pd="[^"+Id+"]",mx="[^"+Id.replace("\\.","")+"]",gx=/((?:WC+[\/:])*)/.source.replace("WC",Pd),xx=/(WCOD+)?/.source.replace("WCOD",mx),_x=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pd),yx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pd),vx=new RegExp("^"+gx+xx+_x+yx+"$"),Mx=["material","materials","bones","map"],hd=class{constructor(e,t,n){let s=n||cn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},cn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(px,"")}static parseTrackName(e){let t=vx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=hd;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jM=new Float32Array(1);function Ld(i,e,t,n){let s=bx(n);switch(t){case vd:return i*e;case bd:return i*e/s.components*s.byteLength;case nh:return i*e/s.components*s.byteLength;case Sd:return i*e*2/s.components*s.byteLength;case ih:return i*e*2/s.components*s.byteLength;case Md:return i*e*3/s.components*s.byteLength;case yi:return i*e*4/s.components*s.byteLength;case sh:return i*e*4/s.components*s.byteLength;case Qa:case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tl:case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oh:case lh:return Math.max(i,16)*Math.max(e,8)/4;case rh:case ah:return Math.max(i,8)*Math.max(e,8)/2;case ch:case hh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ph:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case gh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _h:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Th:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Eh:case Ah:case Ch:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rh:case Ih:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ph:case Lh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bx(i){switch(i){case Vi:case gd:return{byteLength:1,components:1};case Ao:case xd:case Co:return{byteLength:2,components:1};case eh:case th:return{byteLength:2,components:4};case Gs:case Qc:case Hi:return{byteLength:4,components:1};case _d:case yd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function W0(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Cx(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ix=`#ifdef USE_ALPHAHASH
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
#endif`,Px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fx=`#ifdef USE_AOMAP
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
#endif`,Nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ox=`#ifdef USE_BATCHING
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
#endif`,Bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hx=`#ifdef USE_IRIDESCENCE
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
#endif`,Gx=`#ifdef USE_BUMPMAP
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
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jx=`#define PI 3.141592653589793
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
} // validated`,Qx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,e1=`vec3 transformedNormal = objectNormal;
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
#endif`,t1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r1="gl_FragColor = linearToOutputTexel( gl_FragColor );",o1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,c1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u1=`#ifdef USE_ENVMAP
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
#endif`,d1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g1=`#ifdef USE_GRADIENTMAP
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
}`,x1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v1=`uniform bool receiveShadow;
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
#endif`,M1=`#ifdef USE_ENVMAP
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
#endif`,b1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E1=`PhysicalMaterial material;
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
#endif`,A1=`struct PhysicalMaterial {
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
}`,C1=`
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
#endif`,R1=`#if defined( RE_IndirectDiffuse )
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
#endif`,I1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B1=`#if defined( USE_POINTS_UV )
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
#endif`,z1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W1=`#ifdef USE_MORPHTARGETS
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
#endif`,X1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,K1=`#ifdef USE_NORMALMAP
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
#endif`,j1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f_=`float getShadowMask() {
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
}`,p_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m_=`#ifdef USE_SKINNING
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
#endif`,g_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x_=`#ifdef USE_SKINNING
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
#endif`,__=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b_=`#ifdef USE_TRANSMISSION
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
#endif`,S_=`#ifdef USE_TRANSMISSION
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R_=`uniform sampler2D t2D;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`#include <common>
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
}`,F_=`#if DEPTH_PACKING == 3200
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
}`,N_=`#define DISTANCE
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
}`,O_=`#define DISTANCE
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z_=`uniform sampler2D tEquirect;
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
}`,V_=`uniform vec3 diffuse;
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
}`,H_=`#include <common>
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
}`,G_=`uniform vec3 diffuse;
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
}`,W_=`#define LAMBERT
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
}`,X_=`#define LAMBERT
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
}`,q_=`#define MATCAP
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
}`,Y_=`#define MATCAP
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
}`,Z_=`#define NORMAL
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
}`,J_=`#define NORMAL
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
}`,$_=`#define PHONG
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
}`,Q_=`#define STANDARD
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
}`,ey=`#define TOON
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
}`,ty=`#define TOON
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
}`,ny=`uniform float size;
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
}`,iy=`uniform vec3 diffuse;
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
}`,sy=`#include <common>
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
}`,ry=`uniform vec3 color;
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
}`,oy=`uniform float rotation;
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
}`,ay=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:Rx,alphahash_pars_fragment:Ix,alphamap_fragment:Px,alphamap_pars_fragment:Lx,alphatest_fragment:Dx,alphatest_pars_fragment:Ux,aomap_fragment:Fx,aomap_pars_fragment:Nx,batching_pars_vertex:Ox,batching_vertex:Bx,begin_vertex:zx,beginnormal_vertex:kx,bsdfs:Vx,iridescence_fragment:Hx,bumpmap_pars_fragment:Gx,clipping_planes_fragment:Wx,clipping_planes_pars_fragment:Xx,clipping_planes_pars_vertex:qx,clipping_planes_vertex:Yx,color_fragment:Zx,color_pars_fragment:Jx,color_pars_vertex:$x,color_vertex:Kx,common:jx,cube_uv_reflection_fragment:Qx,defaultnormal_vertex:e1,displacementmap_pars_vertex:t1,displacementmap_vertex:n1,emissivemap_fragment:i1,emissivemap_pars_fragment:s1,colorspace_fragment:r1,colorspace_pars_fragment:o1,envmap_fragment:a1,envmap_common_pars_fragment:l1,envmap_pars_fragment:c1,envmap_pars_vertex:h1,envmap_physical_pars_fragment:M1,envmap_vertex:u1,fog_vertex:d1,fog_pars_vertex:f1,fog_fragment:p1,fog_pars_fragment:m1,gradientmap_pars_fragment:g1,lightmap_pars_fragment:x1,lights_lambert_fragment:_1,lights_lambert_pars_fragment:y1,lights_pars_begin:v1,lights_toon_fragment:b1,lights_toon_pars_fragment:S1,lights_phong_fragment:w1,lights_phong_pars_fragment:T1,lights_physical_fragment:E1,lights_physical_pars_fragment:A1,lights_fragment_begin:C1,lights_fragment_maps:R1,lights_fragment_end:I1,logdepthbuf_fragment:P1,logdepthbuf_pars_fragment:L1,logdepthbuf_pars_vertex:D1,logdepthbuf_vertex:U1,map_fragment:F1,map_pars_fragment:N1,map_particle_fragment:O1,map_particle_pars_fragment:B1,metalnessmap_fragment:z1,metalnessmap_pars_fragment:k1,morphinstance_vertex:V1,morphcolor_vertex:H1,morphnormal_vertex:G1,morphtarget_pars_vertex:W1,morphtarget_vertex:X1,normal_fragment_begin:q1,normal_fragment_maps:Y1,normal_pars_fragment:Z1,normal_pars_vertex:J1,normal_vertex:$1,normalmap_pars_fragment:K1,clearcoat_normal_fragment_begin:j1,clearcoat_normal_fragment_maps:Q1,clearcoat_pars_fragment:e_,iridescence_pars_fragment:t_,opaque_fragment:n_,packing:i_,premultiplied_alpha_fragment:s_,project_vertex:r_,dithering_fragment:o_,dithering_pars_fragment:a_,roughnessmap_fragment:l_,roughnessmap_pars_fragment:c_,shadowmap_pars_fragment:h_,shadowmap_pars_vertex:u_,shadowmap_vertex:d_,shadowmask_pars_fragment:f_,skinbase_vertex:p_,skinning_pars_vertex:m_,skinning_vertex:g_,skinnormal_vertex:x_,specularmap_fragment:__,specularmap_pars_fragment:y_,tonemapping_fragment:v_,tonemapping_pars_fragment:M_,transmission_fragment:b_,transmission_pars_fragment:S_,uv_pars_fragment:w_,uv_pars_vertex:T_,uv_vertex:E_,worldpos_vertex:A_,background_vert:C_,background_frag:R_,backgroundCube_vert:I_,backgroundCube_frag:P_,cube_vert:L_,cube_frag:D_,depth_vert:U_,depth_frag:F_,distanceRGBA_vert:N_,distanceRGBA_frag:O_,equirect_vert:B_,equirect_frag:z_,linedashed_vert:k_,linedashed_frag:V_,meshbasic_vert:H_,meshbasic_frag:G_,meshlambert_vert:W_,meshlambert_frag:X_,meshmatcap_vert:q_,meshmatcap_frag:Y_,meshnormal_vert:Z_,meshnormal_frag:J_,meshphong_vert:$_,meshphong_frag:K_,meshphysical_vert:j_,meshphysical_frag:Q_,meshtoon_vert:ey,meshtoon_frag:ty,points_vert:ny,points_frag:iy,shadow_vert:sy,shadow_frag:ry,sprite_vert:oy,sprite_frag:ay},Ve={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},is={basic:{uniforms:Hn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Hn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new qe(0)}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Hn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Hn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Hn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new qe(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Hn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Hn([Ve.points,Ve.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Hn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Hn([Ve.common,Ve.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Hn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Hn([Ve.sprite,Ve.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distanceRGBA:{uniforms:Hn([Ve.common,Ve.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distanceRGBA_vert,fragmentShader:Mt.distanceRGBA_frag},shadow:{uniforms:Hn([Ve.lights,Ve.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};is.physical={uniforms:Hn([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var Dh={r:0,b:0,g:0},yr=new fi,ly=new _t;function cy(i,e,t,n,s,r,o){let a=new qe(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function _(b){let v=!1,E=m(b);E===null?p(a,c):E&&E.isColor&&(p(E,1),v=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,v){let E=m(v);E&&(E.isCubeTexture||E.mapping===Ka)?(h===void 0&&(h=new Pt(new Qi(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:_r(is.backgroundCube.uniforms),vertexShader:is.backgroundCube.vertexShader,fragmentShader:is.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),yr.copy(v.backgroundRotation),yr.x*=-1,yr.y*=-1,yr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ly.makeRotationFromEuler(yr)),h.material.toneMapped=Ut.getTransfer(E.colorSpace)!==Zt,(u!==E||d!==E.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Pt(new gi(2,2),new Tn({name:"BackgroundMaterial",uniforms:_r(is.background.uniforms),vertexShader:is.background.vertexShader,fragmentShader:is.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ut.getTransfer(E.colorSpace)!==Zt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,v){b.getRGB(Dh,Cd(i)),n.buffers.color.setClear(Dh.r,Dh.g,Dh.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:_,addToRenderList:x,dispose:M}}function hy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(T,I,O,F,G){let V=!1,R=u(F,O,I);r!==R&&(r=R,l(r.object)),V=f(T,F,O,G),V&&m(T,F,O,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(T,I,O,F),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,I,O){let F=O.wireframe===!0,G=n[T.id];G===void 0&&(G={},n[T.id]=G);let V=G[I.id];V===void 0&&(V={},G[I.id]=V);let R=V[F];return R===void 0&&(R=d(c()),V[F]=R),R}function d(T){let I=[],O=[],F=[];for(let G=0;G<t;G++)I[G]=0,O[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:F,object:T,attributes:{},index:null}}function f(T,I,O,F){let G=r.attributes,V=I.attributes,R=0,X=O.getAttributes();for(let z in X)if(X[z].location>=0){let pe=G[z],j=V[z];if(j===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(j=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(j=T.instanceColor)),pe===void 0||pe.attribute!==j||j&&pe.data!==j.data)return!0;R++}return r.attributesNum!==R||r.index!==F}function m(T,I,O,F){let G={},V=I.attributes,R=0,X=O.getAttributes();for(let z in X)if(X[z].location>=0){let pe=V[z];pe===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(pe=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(pe=T.instanceColor));let j={};j.attribute=pe,pe&&pe.data&&(j.data=pe.data),G[z]=j,R++}r.attributes=G,r.attributesNum=R,r.index=F}function _(){let T=r.newAttributes;for(let I=0,O=T.length;I<O;I++)T[I]=0}function x(T){p(T,0)}function p(T,I){let O=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;O[T]=1,F[T]===0&&(i.enableVertexAttribArray(T),F[T]=1),G[T]!==I&&(i.vertexAttribDivisor(T,I),G[T]=I)}function M(){let T=r.newAttributes,I=r.enabledAttributes;for(let O=0,F=I.length;O<F;O++)I[O]!==T[O]&&(i.disableVertexAttribArray(O),I[O]=0)}function b(T,I,O,F,G,V,R){R===!0?i.vertexAttribIPointer(T,I,O,G,V):i.vertexAttribPointer(T,I,O,F,G,V)}function v(T,I,O,F){_();let G=F.attributes,V=O.getAttributes(),R=I.defaultAttributeValues;for(let X in V){let z=V[X];if(z.location>=0){let se=G[X];if(se===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(se=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(se=T.instanceColor)),se!==void 0){let pe=se.normalized,j=se.itemSize,ve=e.get(se);if(ve===void 0)continue;let Ee=ve.buffer,Ue=ve.type,Le=ve.bytesPerElement,k=Ue===i.INT||Ue===i.UNSIGNED_INT||se.gpuType===Qc;if(se.isInterleavedBufferAttribute){let $=se.data,ue=$.stride,de=se.offset;if($.isInstancedInterleavedBuffer){for(let be=0;be<z.locationSize;be++)p(z.location+be,$.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let be=0;be<z.locationSize;be++)x(z.location+be);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let be=0;be<z.locationSize;be++)b(z.location+be,j/z.locationSize,Ue,pe,ue*Le,(de+j/z.locationSize*be)*Le,k)}else{if(se.isInstancedBufferAttribute){for(let $=0;$<z.locationSize;$++)p(z.location+$,se.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let $=0;$<z.locationSize;$++)x(z.location+$);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let $=0;$<z.locationSize;$++)b(z.location+$,j/z.locationSize,Ue,pe,j*Le,j/z.locationSize*$*Le,k)}}else if(R!==void 0){let pe=R[X];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(z.location,pe);break;case 3:i.vertexAttrib3fv(z.location,pe);break;case 4:i.vertexAttrib4fv(z.location,pe);break;default:i.vertexAttrib1fv(z.location,pe)}}}}M()}function E(){U();for(let T in n){let I=n[T];for(let O in I){let F=I[O];for(let G in F)h(F[G].object),delete F[G];delete I[O]}delete n[T]}}function A(T){if(n[T.id]===void 0)return;let I=n[T.id];for(let O in I){let F=I[O];for(let G in F)h(F[G].object),delete F[G];delete I[O]}delete n[T.id]}function P(T){for(let I in n){let O=n[I];if(O[T.id]===void 0)continue;let F=O[T.id];for(let G in F)h(F[G].object),delete F[G];delete O[T.id]}}function U(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:x,disableUnusedAttributes:M}}function uy(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function dy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==yi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let U=P===Co&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Vi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Hi&&!U)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:E,maxSamples:A}}function fy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Zi,a=new yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):l();else{let M=r?0:n,b=M*4,v=p.clippingState||null;c.value=v,v=h(m,d,b,f);for(let E=0;E!==b;++E)v[E]=t[E];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,x=null;if(_!==0){if(x=c.value,m!==!0||x===null){let p=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<p)&&(x=new Float32Array(p));for(let b=0,v=f;b!==_;++b,v+=4)o.copy(u[b]).applyMatrix4(M,a),o.normal.toArray(x,v),x[v+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}function py(i){let e=new WeakMap;function t(o,a){return a===$c?o.mapping=gr:a===Kc&&(o.mapping=xr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===$c||a===Kc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Mc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Do=4,M0=[.125,.215,.35,.446,.526,.582],br=20,Dd=new Ja,b0=new qe,Ud=null,Fd=0,Nd=0,Od=!1,Mr=(1+Math.sqrt(5))/2,Lo=1/Mr,S0=[new B(-Mr,Lo,0),new B(Mr,Lo,0),new B(-Lo,0,Mr),new B(Lo,0,Mr),new B(0,Mr,-Lo),new B(0,Mr,Lo),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],my=new B,Nh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=my}=r;Ud=this._renderer.getRenderTarget(),Fd=this._renderer.getActiveCubeFace(),Nd=this._renderer.getActiveMipmapLevel(),Od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=E0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=T0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ud,Fd,Nd),this._renderer.xr.enabled=Od,e.scissorTest=!1,Uh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gr||e.mapping===xr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ud=this._renderer.getRenderTarget(),Fd=this._renderer.getActiveCubeFace(),Nd=this._renderer.getActiveMipmapLevel(),Od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:di,minFilter:di,generateMipmaps:!1,type:Co,format:yi,colorSpace:lr,depthBuffer:!1},s=w0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=w0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gy(r)),this._blurMaterial=xy(r,e,t)}return s}_compileMaterial(e){let t=new Pt(this._lodPlanes[0],e);this._renderer.compile(t,Dd)}_sceneToCubeUV(e,t,n,s,r){let c=new Mn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(b0),u.toneMapping=bs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new on({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),x=new Pt(new Qi,_),p=!1,M=e.background;M?M.isColor&&(_.color.copy(M),e.background=null,p=!0):(_.color.copy(b0),p=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):v===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let E=this._cubeSize;Uh(s,v*E,b>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(x,c),u.render(e,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===gr||e.mapping===xr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=E0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=T0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Uh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Dd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=S0[(s-r-1)%S0.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Pt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*br-1),_=r/m,x=isFinite(r)?1+Math.floor(h*_):br;x>br&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${br}`);let p=[],M=0;for(let P=0;P<br;++P){let U=P/_,S=Math.exp(-U*U/2);p.push(S),P===0?M+=S:P<x&&(M+=2*S)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=m,d.mipInt.value=b-n;let v=this._sizeLods[s],E=3*v*(s>b-Do?s-b+Do:0),A=4*(this._cubeSize-v);Uh(t,E,A,3*v,2*v),c.setRenderTarget(t),c.render(u,Dd)}};function gy(i){let e=[],t=[],n=[],s=i,r=i-Do+1+M0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Do?c=M0[o-i+Do-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,x=2,p=1,M=new Float32Array(_*m*f),b=new Float32Array(x*m*f),v=new Float32Array(p*m*f);for(let A=0;A<f;A++){let P=A%3*2/3-1,U=A>2?0:-1,S=[P,U,0,P+2/3,U,0,P+2/3,U+1,0,P,U,0,P+2/3,U+1,0,P,U+1,0];M.set(S,_*m*A),b.set(d,x*m*A);let T=[A,A,A,A,A,A];v.set(T,p*m*A)}let E=new Ot;E.setAttribute("position",new Ht(M,_)),E.setAttribute("uv",new Ht(b,x)),E.setAttribute("faceIndex",new Ht(v,p)),e.push(E),s>Do&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function w0(i,e,t){let n=new Ki(i,e,t);return n.texture.mapping=Ka,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Uh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function xy(i,e,t){let n=new Float32Array(br),s=new B(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:br,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yd(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function T0(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yd(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function E0(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function Yd(){return`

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
	`}function _y(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===$c||c===Kc,h=c===gr||c===xr;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Nh(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Nh(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function yy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&fo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vy(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,_=0;if(f!==null){let M=f.array;_=f.version;for(let b=0,v=M.length;b<v;b+=3){let E=M[b+0],A=M[b+1],P=M[b+2];d.push(E,A,A,P,P,E)}}else if(m!==void 0){let M=m.array;_=m.version;for(let b=0,v=M.length/3-1;b<v;b+=3){let E=b+0,A=b+1,P=b+2;d.push(E,A,A,P,P,E)}}else return;let x=new(Ad(d)?_a:hr)(d,1);x.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,x)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function My(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let x=0;for(let p=0;p<m;p++)x+=f[p];t.update(x,n,1)}function u(d,f,m,_){if(m===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*_[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function by(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sy(i,e,t){let n=new WeakMap,s=new rn;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let v=a.attributes.position.count*b,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*E*4*u),P=new ga(A,v,E,u);P.type=Hi,P.needsUpdate=!0;let U=b*4;for(let T=0;T<u;T++){let I=x[T],O=p[T],F=M[T],G=v*E*4*T;for(let V=0;V<I.count;V++){let R=V*U;f===!0&&(s.fromBufferAttribute(I,V),A[G+R+0]=s.x,A[G+R+1]=s.y,A[G+R+2]=s.z,A[G+R+3]=0),m===!0&&(s.fromBufferAttribute(O,V),A[G+R+4]=s.x,A[G+R+5]=s.y,A[G+R+6]=s.z,A[G+R+7]=0),_===!0&&(s.fromBufferAttribute(F,V),A[G+R+8]=s.x,A[G+R+9]=s.y,A[G+R+10]=s.z,A[G+R+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new Pe(v,E)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function wy(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var X0=new Vn,A0=new Aa(1,1),q0=new ga,Y0=new yc,Z0=new va,C0=[],R0=[],I0=new Float32Array(16),P0=new Float32Array(9),L0=new Float32Array(4);function Fo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=C0[s];if(r===void 0&&(r=new Float32Array(s),C0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function An(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bh(i,e){let t=R0[e];t===void 0&&(t=new Int32Array(e),R0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ty(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2fv(this.addr,e),Cn(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;i.uniform3fv(this.addr,e),Cn(t,e)}}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4fv(this.addr,e),Cn(t,e)}}function Ry(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,n))return;L0.set(n),i.uniformMatrix2fv(this.addr,!1,L0),Cn(t,n)}}function Iy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,n))return;P0.set(n),i.uniformMatrix3fv(this.addr,!1,P0),Cn(t,n)}}function Py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,n))return;I0.set(n),i.uniformMatrix4fv(this.addr,!1,I0),Cn(t,n)}}function Ly(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2iv(this.addr,e),Cn(t,e)}}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;i.uniform3iv(this.addr,e),Cn(t,e)}}function Fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4iv(this.addr,e),Cn(t,e)}}function Ny(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2uiv(this.addr,e),Cn(t,e)}}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;i.uniform3uiv(this.addr,e),Cn(t,e)}}function zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4uiv(this.addr,e),Cn(t,e)}}function ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(A0.compareFunction=wd,r=A0):r=X0,t.setTexture2D(e||r,s)}function Vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Y0,s)}function Hy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Z0,s)}function Gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||q0,s)}function Wy(i){switch(i){case 5126:return Ty;case 35664:return Ey;case 35665:return Ay;case 35666:return Cy;case 35674:return Ry;case 35675:return Iy;case 35676:return Py;case 5124:case 35670:return Ly;case 35667:case 35671:return Dy;case 35668:case 35672:return Uy;case 35669:case 35673:return Fy;case 5125:return Ny;case 36294:return Oy;case 36295:return By;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Gy}}function Xy(i,e){i.uniform1fv(this.addr,e)}function qy(i,e){let t=Fo(e,this.size,2);i.uniform2fv(this.addr,t)}function Yy(i,e){let t=Fo(e,this.size,3);i.uniform3fv(this.addr,t)}function Zy(i,e){let t=Fo(e,this.size,4);i.uniform4fv(this.addr,t)}function Jy(i,e){let t=Fo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $y(i,e){let t=Fo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ky(i,e){let t=Fo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jy(i,e){i.uniform1iv(this.addr,e)}function Qy(i,e){i.uniform2iv(this.addr,e)}function ev(i,e){i.uniform3iv(this.addr,e)}function tv(i,e){i.uniform4iv(this.addr,e)}function nv(i,e){i.uniform1uiv(this.addr,e)}function iv(i,e){i.uniform2uiv(this.addr,e)}function sv(i,e){i.uniform3uiv(this.addr,e)}function rv(i,e){i.uniform4uiv(this.addr,e)}function ov(i,e,t){let n=this.cache,s=e.length,r=Bh(t,s);An(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||X0,r[o])}function av(i,e,t){let n=this.cache,s=e.length,r=Bh(t,s);An(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Y0,r[o])}function lv(i,e,t){let n=this.cache,s=e.length,r=Bh(t,s);An(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Z0,r[o])}function cv(i,e,t){let n=this.cache,s=e.length,r=Bh(t,s);An(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||q0,r[o])}function hv(i){switch(i){case 5126:return Xy;case 35664:return qy;case 35665:return Yy;case 35666:return Zy;case 35674:return Jy;case 35675:return $y;case 35676:return Ky;case 5124:case 35670:return jy;case 35667:case 35671:return Qy;case 35668:case 35672:return ev;case 35669:case 35673:return tv;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return cv}}var zd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wy(t.type)}},kd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hv(t.type)}},Vd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Bd=/(\w+)(\])?(\[|\.)?/g;function D0(i,e){i.seq.push(e),i.map[e.id]=e}function uv(i,e,t){let n=i.name,s=n.length;for(Bd.lastIndex=0;;){let r=Bd.exec(n),o=Bd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){D0(t,l===void 0?new zd(a,i,e):new kd(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Vd(a),D0(t,u)),t=u}}}var Uo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);uv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function U0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dv=37297,fv=0;function pv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var F0=new yt;function mv(i){Ut._getMatrix(F0,Ut.workingColorSpace,i);let e=`mat3( ${F0.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(i)){case pa:return[e,"LinearTransferOETF"];case Zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function N0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+pv(i.getShaderSource(e),a)}else return r}function gv(i,e){let t=mv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xv(i,e){let t;switch(e){case Yp:t="Linear";break;case Zp:t="Reinhard";break;case Jp:t="Cineon";break;case $p:t="ACESFilmic";break;case jp:t="AgX";break;case Qp:t="Neutral";break;case Kp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fh=new B;function _v(){Ut.getLuminanceCoefficients(Fh);let i=Fh.x.toFixed(4),e=Fh.y.toFixed(4),t=Fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sl).join(`
`)}function vv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function sl(i){return i!==""}function O0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function B0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hd(i){return i.replace(bv,wv)}var Sv=new Map;function wv(i,e){let t=Mt[e];if(t===void 0){let n=Sv.get(e);if(n!==void 0)t=Mt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hd(t)}var Tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function z0(i){return i.replace(Tv,Ev)}function Ev(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function k0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Av(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ep?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ts&&(e="SHADOWMAP_TYPE_VSM"),e}function Cv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gr:case xr:e="ENVMAP_TYPE_CUBE";break;case Ka:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Rv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===xr&&(e="ENVMAP_MODE_REFRACTION"),e}function Iv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $a:e="ENVMAP_BLENDING_MULTIPLY";break;case Xp:e="ENVMAP_BLENDING_MIX";break;case qp:e="ENVMAP_BLENDING_ADD";break}return e}function Pv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Lv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Av(t),l=Cv(t),h=Rv(t),u=Iv(t),d=Pv(t),f=yv(t),m=vv(r),_=s.createProgram(),x,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(sl).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(sl).join(`
`),p.length>0&&(p+=`
`)):(x=[k0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sl).join(`
`),p=[k0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bs?"#define TONE_MAPPING":"",t.toneMapping!==bs?Mt.tonemapping_pars_fragment:"",t.toneMapping!==bs?xv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,gv("linearToOutputTexel",t.outputColorSpace),_v(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sl).join(`
`)),o=Hd(o),o=O0(o,t),o=B0(o,t),a=Hd(a),a=O0(a,t),a=B0(a,t),o=z0(o),a=z0(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Td?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+x+o,v=M+p+a,E=U0(s,s.VERTEX_SHADER,b),A=U0(s,s.FRAGMENT_SHADER,v);s.attachShader(_,E),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(I){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(E)||"",G=s.getShaderInfoLog(A)||"",V=O.trim(),R=F.trim(),X=G.trim(),z=!0,se=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,A);else{let pe=N0(s,E,"vertex"),j=N0(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+pe+`
`+j)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(R===""||X==="")&&(se=!1);se&&(I.diagnostics={runnable:z,programLog:V,vertexShader:{log:R,prefix:x},fragmentShader:{log:X,prefix:p}})}s.deleteShader(E),s.deleteShader(A),U=new Uo(s,_),S=Mv(s,_)}let U;this.getUniforms=function(){return U===void 0&&P(this),U};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(_,dv)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=A,this}var Dv=0,Gd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wd(e),t.set(e,n)),n}},Wd=class{constructor(e){this.id=Dv++,this.code=e,this.usedTimes=0}};function Uv(i,e,t,n,s,r,o){let a=new xa,c=new Gd,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function x(S,T,I,O,F){let G=O.fog,V=F.geometry,R=S.isMeshStandardMaterial?O.environment:null,X=(S.isMeshStandardMaterial?t:e).get(S.envMap||R),z=X&&X.mapping===Ka?X.image.height:null,se=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let pe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,j=pe!==void 0?pe.length:0,ve=0;V.morphAttributes.position!==void 0&&(ve=1),V.morphAttributes.normal!==void 0&&(ve=2),V.morphAttributes.color!==void 0&&(ve=3);let Ee,Ue,Le,k;if(se){let Me=is[se];Ee=Me.vertexShader,Ue=Me.fragmentShader}else Ee=S.vertexShader,Ue=S.fragmentShader,c.update(S),Le=c.getVertexShaderID(S),k=c.getFragmentShaderID(S);let $=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),de=F.isInstancedMesh===!0,be=F.isBatchedMesh===!0,Ne=!!S.map,Ze=!!S.matcap,D=!!X,ee=!!S.aoMap,J=!!S.lightMap,Q=!!S.bumpMap,y=!!S.normalMap,N=!!S.displacementMap,ae=!!S.emissiveMap,ye=!!S.metalnessMap,je=!!S.roughnessMap,tt=S.anisotropy>0,L=S.clearcoat>0,w=S.dispersion>0,q=S.iridescence>0,ne=S.sheen>0,he=S.transmission>0,re=tt&&!!S.anisotropyMap,Ge=L&&!!S.clearcoatMap,Te=L&&!!S.clearcoatNormalMap,Ae=L&&!!S.clearcoatRoughnessMap,Oe=q&&!!S.iridescenceMap,Se=q&&!!S.iridescenceThicknessMap,Fe=ne&&!!S.sheenColorMap,et=ne&&!!S.sheenRoughnessMap,We=!!S.specularMap,De=!!S.specularColorMap,ct=!!S.specularIntensityMap,W=he&&!!S.transmissionMap,xe=he&&!!S.thicknessMap,Ie=!!S.gradientMap,ze=!!S.alphaMap,we=S.alphaTest>0,ge=!!S.alphaHash,Je=!!S.extensions,te=bs;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(te=i.toneMapping);let Ce={shaderID:se,shaderType:S.type,shaderName:S.name,vertexShader:Ee,fragmentShader:Ue,defines:S.defines,customVertexShaderID:Le,customFragmentShaderID:k,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:be,batchingColor:be&&F._colorsTexture!==null,instancing:de,instancingColor:de&&F.instanceColor!==null,instancingMorph:de&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:lr,alphaToCoverage:!!S.alphaToCoverage,map:Ne,matcap:Ze,envMap:D,envMapMode:D&&X.mapping,envMapCubeUVHeight:z,aoMap:ee,lightMap:J,bumpMap:Q,normalMap:y,displacementMap:d&&N,emissiveMap:ae,normalMapObjectSpace:y&&S.normalMapType===i0,normalMapTangentSpace:y&&S.normalMapType===il,metalnessMap:ye,roughnessMap:je,anisotropy:tt,anisotropyMap:re,clearcoat:L,clearcoatMap:Ge,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ae,dispersion:w,iridescence:q,iridescenceMap:Oe,iridescenceThicknessMap:Se,sheen:ne,sheenColorMap:Fe,sheenRoughnessMap:et,specularMap:We,specularColorMap:De,specularIntensityMap:ct,transmission:he,transmissionMap:W,thicknessMap:xe,gradientMap:Ie,opaque:S.transparent===!1&&S.blending===Jn&&S.alphaToCoverage===!1,alphaMap:ze,alphaTest:we,alphaHash:ge,combine:S.combine,mapUv:Ne&&_(S.map.channel),aoMapUv:ee&&_(S.aoMap.channel),lightMapUv:J&&_(S.lightMap.channel),bumpMapUv:Q&&_(S.bumpMap.channel),normalMapUv:y&&_(S.normalMap.channel),displacementMapUv:N&&_(S.displacementMap.channel),emissiveMapUv:ae&&_(S.emissiveMap.channel),metalnessMapUv:ye&&_(S.metalnessMap.channel),roughnessMapUv:je&&_(S.roughnessMap.channel),anisotropyMapUv:re&&_(S.anisotropyMap.channel),clearcoatMapUv:Ge&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Te&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:et&&_(S.sheenRoughnessMap.channel),specularMapUv:We&&_(S.specularMap.channel),specularColorMapUv:De&&_(S.specularColorMap.channel),specularIntensityMapUv:ct&&_(S.specularIntensityMap.channel),transmissionMapUv:W&&_(S.transmissionMap.channel),thicknessMapUv:xe&&_(S.thicknessMap.channel),alphaMapUv:ze&&_(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(y||tt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(Ne||ze),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:F.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ve,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Ne&&S.map.isVideoTexture===!0&&Ut.getTransfer(S.map.colorSpace)===Zt,decodeVideoTextureEmissive:ae&&S.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(S.emissiveMap.colorSpace)===Zt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===tn,flipSided:S.side===En,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Je&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&S.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function p(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)T.push(I),T.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(M(T,S),b(T,S),T.push(i.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function M(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function b(S,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let T=m[S.type],I;if(T){let O=is[T];I=p0.clone(O.uniforms)}else I=S.uniforms;return I}function E(S,T){let I;for(let O=0,F=h.length;O<F;O++){let G=h[O];if(G.cacheKey===T){I=G,++I.usedTimes;break}}return I===void 0&&(I=new Lv(i,T,S,r),h.push(I)),I}function A(S){if(--S.usedTimes===0){let T=h.indexOf(S);h[T]=h[h.length-1],h.pop(),S.destroy()}}function P(S){c.remove(S)}function U(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:U}}function Fv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Nv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function V0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function H0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,m,_,x){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:x},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=x),e++,p}function a(u,d,f,m,_,x){let p=o(u,d,f,m,_,x);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,m,_,x){let p=o(u,d,f,m,_,x);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Nv),n.length>1&&n.sort(d||V0),s.length>1&&s.sort(d||V0)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Ov(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new H0,i.set(n,[o])):s>=r.length?(o=new H0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new qe};break;case"SpotLight":t={position:new B,direction:new B,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function zv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var kv=0;function Vv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Hv(i){let e=new Bv,t=zv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let s=new B,r=new _t,o=new _t;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,_=0,x=0,p=0,M=0,b=0,v=0,E=0,A=0,P=0;l.sort(Vv);for(let S=0,T=l.length;S<T;S++){let I=l[S],O=I.color,F=I.intensity,G=I.distance,V=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=O.r*F,u+=O.g*F,d+=O.b*F;else if(I.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(I.sh.coefficients[R],F);P++}else if(I.isDirectionalLight){let R=e.get(I);if(R.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,z=t.get(I);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=I.shadow.matrix,M++}n.directional[f]=R,f++}else if(I.isSpotLight){let R=e.get(I);R.position.setFromMatrixPosition(I.matrixWorld),R.color.copy(O).multiplyScalar(F),R.distance=G,R.coneCos=Math.cos(I.angle),R.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),R.decay=I.decay,n.spot[_]=R;let X=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,X.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[_]=X.matrix,I.castShadow){let z=t.get(I);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=V,v++}_++}else if(I.isRectAreaLight){let R=e.get(I);R.color.copy(O).multiplyScalar(F),R.halfWidth.set(I.width*.5,0,0),R.halfHeight.set(0,I.height*.5,0),n.rectArea[x]=R,x++}else if(I.isPointLight){let R=e.get(I);if(R.color.copy(I.color).multiplyScalar(I.intensity),R.distance=I.distance,R.decay=I.decay,I.castShadow){let X=I.shadow,z=t.get(I);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,z.shadowCameraNear=X.camera.near,z.shadowCameraFar=X.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=I.shadow.matrix,b++}n.point[m]=R,m++}else if(I.isHemisphereLight){let R=e.get(I);R.skyColor.copy(I.color).multiplyScalar(F),R.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[p]=R,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==f||U.pointLength!==m||U.spotLength!==_||U.rectAreaLength!==x||U.hemiLength!==p||U.numDirectionalShadows!==M||U.numPointShadows!==b||U.numSpotShadows!==v||U.numSpotMaps!==E||U.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,U.directionalLength=f,U.pointLength=m,U.spotLength=_,U.rectAreaLength=x,U.hemiLength=p,U.numDirectionalShadows=M,U.numPointShadows=b,U.numSpotShadows=v,U.numSpotMaps=E,U.numLightProbes=P,n.version=kv++)}function c(l,h){let u=0,d=0,f=0,m=0,_=0,x=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let b=l[p];if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),u++}else if(b.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),f++}else if(b.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(x),d++}else if(b.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(x),_++}}}return{setup:a,setupView:c,state:n}}function G0(i){let e=new Hv(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Gv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new G0(i),e.set(s,[a])):r>=o.length?(a=new G0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xv=`uniform sampler2D shadow_pass;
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
}`;function qv(i,e,t){let n=new vo,s=new Pe,r=new Pe,o=new rn,a=new Ic({depthPacking:n0}),c=new Pc,l={},h=t.maxTextureSize,u={[ys]:En,[En]:ys,[tn]:tn},d=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:Wv,fragmentShader:Xv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ot;m.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Pt(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dd;let p=this.type;this.render=function(A,P,U){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ms),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=p!==ts&&this.type===ts,G=p===ts&&this.type!==ts;for(let V=0,R=A.length;V<R;V++){let X=A[V],z=X.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let se=z.getFrameExtents();if(s.multiply(se),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,z.mapSize.y=r.y)),z.map===null||F===!0||G===!0){let j=this.type!==ts?{minFilter:Qn,magFilter:Qn}:{};z.map!==null&&z.map.dispose(),z.map=new Ki(s.x,s.y,j),z.map.texture.name=X.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let pe=z.getViewportCount();for(let j=0;j<pe;j++){let ve=z.getViewport(j);o.set(r.x*ve.x,r.y*ve.y,r.x*ve.z,r.y*ve.w),O.viewport(o),z.updateMatrices(X,j),n=z.getFrustum(),v(P,U,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===ts&&M(z,U),z.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(S,T,I)};function M(A,P){let U=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ki(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,U,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,U,f,_,null)}function b(A,P,U,S){let T=null,I=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)T=I;else if(T=U.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let O=T.uuid,F=P.uuid,G=l[O];G===void 0&&(G={},l[O]=G);let V=G[F];V===void 0&&(V=T.clone(),G[F]=V,P.addEventListener("dispose",E)),T=V}if(T.visible=P.visible,T.wireframe=P.wireframe,S===ts?T.side=P.shadowSide!==null?P.shadowSide:P.side:T.side=P.shadowSide!==null?P.shadowSide:u[P.side],T.alphaMap=P.alphaMap,T.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,T.map=P.map,T.clipShadows=P.clipShadows,T.clippingPlanes=P.clippingPlanes,T.clipIntersection=P.clipIntersection,T.displacementMap=P.displacementMap,T.displacementScale=P.displacementScale,T.displacementBias=P.displacementBias,T.wireframeLinewidth=P.wireframeLinewidth,T.linewidth=P.linewidth,U.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let O=i.properties.get(T);O.light=U}return T}function v(A,P,U,S,T){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&T===ts)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);let F=e.update(A),G=A.material;if(Array.isArray(G)){let V=F.groups;for(let R=0,X=V.length;R<X;R++){let z=V[R],se=G[z.materialIndex];if(se&&se.visible){let pe=b(A,se,S,T);A.onBeforeShadow(i,A,P,U,F,pe,z),i.renderBufferDirect(U,null,F,pe,A,z),A.onAfterShadow(i,A,P,U,F,pe,z)}}}else if(G.visible){let V=b(A,G,S,T);A.onBeforeShadow(i,A,P,U,F,V,null),i.renderBufferDirect(U,null,F,V,A,null),A.onAfterShadow(i,A,P,U,F,V,null)}}let O=A.children;for(let F=0,G=O.length;F<G;F++)v(O[F],P,U,S,T)}function E(A){A.target.removeEventListener("dispose",E);for(let U in l){let S=l[U],T=A.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}var Yv={[Hc]:Gc,[Wc]:Yc,[Xc]:Zc,[or]:qc,[Gc]:Hc,[Yc]:Wc,[Zc]:Xc,[qc]:or};function Zv(i,e){function t(){let W=!1,xe=new rn,Ie=null,ze=new rn(0,0,0,0);return{setMask:function(we){Ie!==we&&!W&&(i.colorMask(we,we,we,we),Ie=we)},setLocked:function(we){W=we},setClear:function(we,ge,Je,te,Ce){Ce===!0&&(we*=te,ge*=te,Je*=te),xe.set(we,ge,Je,te),ze.equals(xe)===!1&&(i.clearColor(we,ge,Je,te),ze.copy(xe))},reset:function(){W=!1,Ie=null,ze.set(-1,0,0,0)}}}function n(){let W=!1,xe=!1,Ie=null,ze=null,we=null;return{setReversed:function(ge){if(xe!==ge){let Je=e.get("EXT_clip_control");ge?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),xe=ge;let te=we;we=null,this.setClear(te)}},getReversed:function(){return xe},setTest:function(ge){ge?$(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(ge){Ie!==ge&&!W&&(i.depthMask(ge),Ie=ge)},setFunc:function(ge){if(xe&&(ge=Yv[ge]),ze!==ge){switch(ge){case Hc:i.depthFunc(i.NEVER);break;case Gc:i.depthFunc(i.ALWAYS);break;case Wc:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case Xc:i.depthFunc(i.EQUAL);break;case qc:i.depthFunc(i.GEQUAL);break;case Yc:i.depthFunc(i.GREATER);break;case Zc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ze=ge}},setLocked:function(ge){W=ge},setClear:function(ge){we!==ge&&(xe&&(ge=1-ge),i.clearDepth(ge),we=ge)},reset:function(){W=!1,Ie=null,ze=null,we=null,xe=!1}}}function s(){let W=!1,xe=null,Ie=null,ze=null,we=null,ge=null,Je=null,te=null,Ce=null;return{setTest:function(Me){W||(Me?$(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(Me){xe!==Me&&!W&&(i.stencilMask(Me),xe=Me)},setFunc:function(Me,Be,ht){(Ie!==Me||ze!==Be||we!==ht)&&(i.stencilFunc(Me,Be,ht),Ie=Me,ze=Be,we=ht)},setOp:function(Me,Be,ht){(ge!==Me||Je!==Be||te!==ht)&&(i.stencilOp(Me,Be,ht),ge=Me,Je=Be,te=ht)},setLocked:function(Me){W=Me},setClear:function(Me){Ce!==Me&&(i.clearStencil(Me),Ce=Me)},reset:function(){W=!1,xe=null,Ie=null,ze=null,we=null,ge=null,Je=null,te=null,Ce=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,_=!1,x=null,p=null,M=null,b=null,v=null,E=null,A=null,P=new qe(0,0,0),U=0,S=!1,T=null,I=null,O=null,F=null,G=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,X=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),R=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),R=X>=2);let se=null,pe={},j=i.getParameter(i.SCISSOR_BOX),ve=i.getParameter(i.VIEWPORT),Ee=new rn().fromArray(j),Ue=new rn().fromArray(ve);function Le(W,xe,Ie,ze){let we=new Uint8Array(4),ge=i.createTexture();i.bindTexture(W,ge),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<Ie;Je++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,ze,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(xe+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return ge}let k={};k[i.TEXTURE_2D]=Le(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=Le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=Le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=Le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(or),Q(!1),y(ud),$(i.CULL_FACE),ee(Ms);function $(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function ue(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function de(W,xe){return u[W]!==xe?(i.bindFramebuffer(W,xe),u[W]=xe,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=xe),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function be(W,xe){let Ie=f,ze=!1;if(W){Ie=d.get(xe),Ie===void 0&&(Ie=[],d.set(xe,Ie));let we=W.textures;if(Ie.length!==we.length||Ie[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Je=we.length;ge<Je;ge++)Ie[ge]=i.COLOR_ATTACHMENT0+ge;Ie.length=we.length,ze=!0}}else Ie[0]!==i.BACK&&(Ie[0]=i.BACK,ze=!0);ze&&i.drawBuffers(Ie)}function Ne(W){return m!==W?(i.useProgram(W),m=W,!0):!1}let Ze={[Bs]:i.FUNC_ADD,[Cp]:i.FUNC_SUBTRACT,[Rp]:i.FUNC_REVERSE_SUBTRACT};Ze[Ip]=i.MIN,Ze[Pp]=i.MAX;let D={[Lp]:i.ZERO,[Dp]:i.ONE,[Up]:i.SRC_COLOR,[dc]:i.SRC_ALPHA,[kp]:i.SRC_ALPHA_SATURATE,[Bp]:i.DST_COLOR,[Np]:i.DST_ALPHA,[Fp]:i.ONE_MINUS_SRC_COLOR,[fc]:i.ONE_MINUS_SRC_ALPHA,[zp]:i.ONE_MINUS_DST_COLOR,[Op]:i.ONE_MINUS_DST_ALPHA,[Vp]:i.CONSTANT_COLOR,[Hp]:i.ONE_MINUS_CONSTANT_COLOR,[Gp]:i.CONSTANT_ALPHA,[Wp]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(W,xe,Ie,ze,we,ge,Je,te,Ce,Me){if(W===Ms){_===!0&&(ue(i.BLEND),_=!1);return}if(_===!1&&($(i.BLEND),_=!0),W!==Ap){if(W!==x||Me!==S){if((p!==Bs||v!==Bs)&&(i.blendEquation(i.FUNC_ADD),p=Bs,v=Bs),Me)switch(W){case Jn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ti:i.blendFunc(i.ONE,i.ONE);break;case fd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}M=null,b=null,E=null,A=null,P.set(0,0,0),U=0,x=W,S=Me}return}we=we||xe,ge=ge||Ie,Je=Je||ze,(xe!==p||we!==v)&&(i.blendEquationSeparate(Ze[xe],Ze[we]),p=xe,v=we),(Ie!==M||ze!==b||ge!==E||Je!==A)&&(i.blendFuncSeparate(D[Ie],D[ze],D[ge],D[Je]),M=Ie,b=ze,E=ge,A=Je),(te.equals(P)===!1||Ce!==U)&&(i.blendColor(te.r,te.g,te.b,Ce),P.copy(te),U=Ce),x=W,S=!1}function J(W,xe){W.side===tn?ue(i.CULL_FACE):$(i.CULL_FACE);let Ie=W.side===En;xe&&(Ie=!Ie),Q(Ie),W.blending===Jn&&W.transparent===!1?ee(Ms):ee(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let ze=W.stencilWrite;a.setTest(ze),ze&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ae(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(W){T!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),T=W)}function y(W){W!==wp?($(i.CULL_FACE),W!==I&&(W===ud?i.cullFace(i.BACK):W===Tp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),I=W}function N(W){W!==O&&(R&&i.lineWidth(W),O=W)}function ae(W,xe,Ie){W?($(i.POLYGON_OFFSET_FILL),(F!==xe||G!==Ie)&&(i.polygonOffset(xe,Ie),F=xe,G=Ie)):ue(i.POLYGON_OFFSET_FILL)}function ye(W){W?$(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function je(W){W===void 0&&(W=i.TEXTURE0+V-1),se!==W&&(i.activeTexture(W),se=W)}function tt(W,xe,Ie){Ie===void 0&&(se===null?Ie=i.TEXTURE0+V-1:Ie=se);let ze=pe[Ie];ze===void 0&&(ze={type:void 0,texture:void 0},pe[Ie]=ze),(ze.type!==W||ze.texture!==xe)&&(se!==Ie&&(i.activeTexture(Ie),se=Ie),i.bindTexture(W,xe||k[W]),ze.type=W,ze.texture=xe)}function L(){let W=pe[se];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ne(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function he(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function re(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Te(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ae(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Oe(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Se(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Fe(W){Ee.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),Ee.copy(W))}function et(W){Ue.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),Ue.copy(W))}function We(W,xe){let Ie=l.get(xe);Ie===void 0&&(Ie=new WeakMap,l.set(xe,Ie));let ze=Ie.get(W);ze===void 0&&(ze=i.getUniformBlockIndex(xe,W.name),Ie.set(W,ze))}function De(W,xe){let ze=l.get(xe).get(W);c.get(xe)!==ze&&(i.uniformBlockBinding(xe,ze,W.__bindingPointIndex),c.set(xe,ze))}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},se=null,pe={},u={},d=new WeakMap,f=[],m=null,_=!1,x=null,p=null,M=null,b=null,v=null,E=null,A=null,P=new qe(0,0,0),U=0,S=!1,T=null,I=null,O=null,F=null,G=null,Ee.set(0,0,i.canvas.width,i.canvas.height),Ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:ue,bindFramebuffer:de,drawBuffers:be,useProgram:Ne,setBlending:ee,setMaterial:J,setFlipSided:Q,setCullFace:y,setLineWidth:N,setPolygonOffset:ae,setScissorTest:ye,activeTexture:je,bindTexture:tt,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:q,texImage2D:Oe,texImage3D:Se,updateUBOMapping:We,uniformBlockBinding:De,texStorage2D:Te,texStorage3D:Ae,texSubImage2D:ne,texSubImage3D:he,compressedTexSubImage2D:re,compressedTexSubImage3D:Ge,scissor:Fe,viewport:et,reset:ct}}function Jv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,w){return f?new OffscreenCanvas(L,w):uo("canvas")}function _(L,w,q){let ne=1,he=tt(L);if((he.width>q||he.height>q)&&(ne=q/Math.max(he.width,he.height)),ne<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let re=Math.floor(ne*he.width),Ge=Math.floor(ne*he.height);u===void 0&&(u=m(re,Ge));let Te=w?m(re,Ge):u;return Te.width=re,Te.height=Ge,Te.getContext("2d").drawImage(L,0,0,re,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+re+"x"+Ge+")."),Te}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),L;return L}function x(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,w,q,ne,he=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let re=w;if(w===i.RED&&(q===i.FLOAT&&(re=i.R32F),q===i.HALF_FLOAT&&(re=i.R16F),q===i.UNSIGNED_BYTE&&(re=i.R8)),w===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(re=i.R8UI),q===i.UNSIGNED_SHORT&&(re=i.R16UI),q===i.UNSIGNED_INT&&(re=i.R32UI),q===i.BYTE&&(re=i.R8I),q===i.SHORT&&(re=i.R16I),q===i.INT&&(re=i.R32I)),w===i.RG&&(q===i.FLOAT&&(re=i.RG32F),q===i.HALF_FLOAT&&(re=i.RG16F),q===i.UNSIGNED_BYTE&&(re=i.RG8)),w===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(re=i.RG8UI),q===i.UNSIGNED_SHORT&&(re=i.RG16UI),q===i.UNSIGNED_INT&&(re=i.RG32UI),q===i.BYTE&&(re=i.RG8I),q===i.SHORT&&(re=i.RG16I),q===i.INT&&(re=i.RG32I)),w===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(re=i.RGB8UI),q===i.UNSIGNED_SHORT&&(re=i.RGB16UI),q===i.UNSIGNED_INT&&(re=i.RGB32UI),q===i.BYTE&&(re=i.RGB8I),q===i.SHORT&&(re=i.RGB16I),q===i.INT&&(re=i.RGB32I)),w===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),q===i.UNSIGNED_INT&&(re=i.RGBA32UI),q===i.BYTE&&(re=i.RGBA8I),q===i.SHORT&&(re=i.RGBA16I),q===i.INT&&(re=i.RGBA32I)),w===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),w===i.RGBA){let Ge=he?pa:Ut.getTransfer(ne);q===i.FLOAT&&(re=i.RGBA32F),q===i.HALF_FLOAT&&(re=i.RGBA16F),q===i.UNSIGNED_BYTE&&(re=Ge===Zt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function v(L,w){let q;return L?w===null||w===Gs||w===Ro?q=i.DEPTH24_STENCIL8:w===Hi?q=i.DEPTH32F_STENCIL8:w===Ao&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gs||w===Ro?q=i.DEPTH_COMPONENT24:w===Hi?q=i.DEPTH_COMPONENT32F:w===Ao&&(q=i.DEPTH_COMPONENT16),q}function E(L,w){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==Qn&&L.minFilter!==di?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function A(L){let w=L.target;w.removeEventListener("dispose",A),U(w),w.isVideoTexture&&h.delete(w)}function P(L){let w=L.target;w.removeEventListener("dispose",P),T(w)}function U(L){let w=n.get(L);if(w.__webglInit===void 0)return;let q=L.source,ne=d.get(q);if(ne){let he=ne[w.__cacheKey];he.usedTimes--,he.usedTimes===0&&S(L),Object.keys(ne).length===0&&d.delete(q)}n.remove(L)}function S(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let q=L.source,ne=d.get(q);delete ne[w.__cacheKey],o.memory.textures--}function T(L){let w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(w.__webglFramebuffer[ne]))for(let he=0;he<w.__webglFramebuffer[ne].length;he++)i.deleteFramebuffer(w.__webglFramebuffer[ne][he]);else i.deleteFramebuffer(w.__webglFramebuffer[ne]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ne])}else{if(Array.isArray(w.__webglFramebuffer))for(let ne=0;ne<w.__webglFramebuffer.length;ne++)i.deleteFramebuffer(w.__webglFramebuffer[ne]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ne=0;ne<w.__webglColorRenderbuffer.length;ne++)w.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ne]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let q=L.textures;for(let ne=0,he=q.length;ne<he;ne++){let re=n.get(q[ne]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(q[ne])}n.remove(L)}let I=0;function O(){I=0}function F(){let L=I;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),I+=1,L}function G(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function V(L,w){let q=n.get(L);if(L.isVideoTexture&&ye(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let ne=L.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(q,L,w);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+w)}function R(L,w){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){k(q,L,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+w)}function X(L,w){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){k(q,L,w);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+w)}function z(L,w){let q=n.get(L);if(L.version>0&&q.__version!==L.version){$(q,L,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+w)}let se={[ar]:i.REPEAT,[$i]:i.CLAMP_TO_EDGE,[pc]:i.MIRRORED_REPEAT},pe={[Qn]:i.NEAREST,[e0]:i.NEAREST_MIPMAP_NEAREST,[ja]:i.NEAREST_MIPMAP_LINEAR,[di]:i.LINEAR,[jc]:i.LINEAR_MIPMAP_NEAREST,[ns]:i.LINEAR_MIPMAP_LINEAR},j={[s0]:i.NEVER,[h0]:i.ALWAYS,[r0]:i.LESS,[wd]:i.LEQUAL,[o0]:i.EQUAL,[c0]:i.GEQUAL,[a0]:i.GREATER,[l0]:i.NOTEQUAL};function ve(L,w){if(w.type===Hi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===di||w.magFilter===jc||w.magFilter===ja||w.magFilter===ns||w.minFilter===di||w.minFilter===jc||w.minFilter===ja||w.minFilter===ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,se[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,se[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,se[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,pe[w.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,pe[w.minFilter]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,j[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Qn||w.minFilter!==ja&&w.minFilter!==ns||w.type===Hi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ee(L,w){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",A));let ne=w.source,he=d.get(ne);he===void 0&&(he={},d.set(ne,he));let re=G(w);if(re!==L.__cacheKey){he[re]===void 0&&(he[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),he[re].usedTimes++;let Ge=he[L.__cacheKey];Ge!==void 0&&(he[L.__cacheKey].usedTimes--,Ge.usedTimes===0&&S(w)),L.__cacheKey=re,L.__webglTexture=he[re].texture}return q}function Ue(L,w,q){return Math.floor(Math.floor(L/q)/w)}function Le(L,w,q,ne){let re=L.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,q,ne,w.data);else{re.sort((Se,Fe)=>Se.start-Fe.start);let Ge=0;for(let Se=1;Se<re.length;Se++){let Fe=re[Ge],et=re[Se],We=Fe.start+Fe.count,De=Ue(et.start,w.width,4),ct=Ue(Fe.start,w.width,4);et.start<=We+1&&De===ct&&Ue(et.start+et.count-1,w.width,4)===De?Fe.count=Math.max(Fe.count,et.start+et.count-Fe.start):(++Ge,re[Ge]=et)}re.length=Ge+1;let Te=i.getParameter(i.UNPACK_ROW_LENGTH),Ae=i.getParameter(i.UNPACK_SKIP_PIXELS),Oe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Se=0,Fe=re.length;Se<Fe;Se++){let et=re[Se],We=Math.floor(et.start/4),De=Math.ceil(et.count/4),ct=We%w.width,W=Math.floor(We/w.width),xe=De,Ie=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),t.texSubImage2D(i.TEXTURE_2D,0,ct,W,xe,Ie,q,ne,w.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Te),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,Oe)}}function k(L,w,q){let ne=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ne=i.TEXTURE_3D);let he=Ee(L,w),re=w.source;t.bindTexture(ne,L.__webglTexture,i.TEXTURE0+q);let Ge=n.get(re);if(re.version!==Ge.__version||he===!0){t.activeTexture(i.TEXTURE0+q);let Te=Ut.getPrimaries(Ut.workingColorSpace),Ae=w.colorSpace===Ss?null:Ut.getPrimaries(w.colorSpace),Oe=w.colorSpace===Ss||Te===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Se=_(w.image,!1,s.maxTextureSize);Se=je(w,Se);let Fe=r.convert(w.format,w.colorSpace),et=r.convert(w.type),We=b(w.internalFormat,Fe,et,w.colorSpace,w.isVideoTexture);ve(ne,w);let De,ct=w.mipmaps,W=w.isVideoTexture!==!0,xe=Ge.__version===void 0||he===!0,Ie=re.dataReady,ze=E(w,Se);if(w.isDepthTexture)We=v(w.format===Io,w.type),xe&&(W?t.texStorage2D(i.TEXTURE_2D,1,We,Se.width,Se.height):t.texImage2D(i.TEXTURE_2D,0,We,Se.width,Se.height,0,Fe,et,null));else if(w.isDataTexture)if(ct.length>0){W&&xe&&t.texStorage2D(i.TEXTURE_2D,ze,We,ct[0].width,ct[0].height);for(let we=0,ge=ct.length;we<ge;we++)De=ct[we],W?Ie&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,De.width,De.height,Fe,et,De.data):t.texImage2D(i.TEXTURE_2D,we,We,De.width,De.height,0,Fe,et,De.data);w.generateMipmaps=!1}else W?(xe&&t.texStorage2D(i.TEXTURE_2D,ze,We,Se.width,Se.height),Ie&&Le(w,Se,Fe,et)):t.texImage2D(i.TEXTURE_2D,0,We,Se.width,Se.height,0,Fe,et,Se.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){W&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,We,ct[0].width,ct[0].height,Se.depth);for(let we=0,ge=ct.length;we<ge;we++)if(De=ct[we],w.format!==yi)if(Fe!==null)if(W){if(Ie)if(w.layerUpdates.size>0){let Je=Ld(De.width,De.height,w.format,w.type);for(let te of w.layerUpdates){let Ce=De.data.subarray(te*Je/De.data.BYTES_PER_ELEMENT,(te+1)*Je/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,te,De.width,De.height,1,Fe,Ce)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,De.width,De.height,Se.depth,Fe,De.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,We,De.width,De.height,Se.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,De.width,De.height,Se.depth,Fe,et,De.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,We,De.width,De.height,Se.depth,0,Fe,et,De.data)}else{W&&xe&&t.texStorage2D(i.TEXTURE_2D,ze,We,ct[0].width,ct[0].height);for(let we=0,ge=ct.length;we<ge;we++)De=ct[we],w.format!==yi?Fe!==null?W?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,De.width,De.height,Fe,De.data):t.compressedTexImage2D(i.TEXTURE_2D,we,We,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Ie&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,De.width,De.height,Fe,et,De.data):t.texImage2D(i.TEXTURE_2D,we,We,De.width,De.height,0,Fe,et,De.data)}else if(w.isDataArrayTexture)if(W){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,We,Se.width,Se.height,Se.depth),Ie)if(w.layerUpdates.size>0){let we=Ld(Se.width,Se.height,w.format,w.type);for(let ge of w.layerUpdates){let Je=Se.data.subarray(ge*we/Se.data.BYTES_PER_ELEMENT,(ge+1)*we/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,Se.width,Se.height,1,Fe,et,Je)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Fe,et,Se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,We,Se.width,Se.height,Se.depth,0,Fe,et,Se.data);else if(w.isData3DTexture)W?(xe&&t.texStorage3D(i.TEXTURE_3D,ze,We,Se.width,Se.height,Se.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Fe,et,Se.data)):t.texImage3D(i.TEXTURE_3D,0,We,Se.width,Se.height,Se.depth,0,Fe,et,Se.data);else if(w.isFramebufferTexture){if(xe)if(W)t.texStorage2D(i.TEXTURE_2D,ze,We,Se.width,Se.height);else{let we=Se.width,ge=Se.height;for(let Je=0;Je<ze;Je++)t.texImage2D(i.TEXTURE_2D,Je,We,we,ge,0,Fe,et,null),we>>=1,ge>>=1}}else if(ct.length>0){if(W&&xe){let we=tt(ct[0]);t.texStorage2D(i.TEXTURE_2D,ze,We,we.width,we.height)}for(let we=0,ge=ct.length;we<ge;we++)De=ct[we],W?Ie&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Fe,et,De):t.texImage2D(i.TEXTURE_2D,we,We,Fe,et,De);w.generateMipmaps=!1}else if(W){if(xe){let we=tt(Se);t.texStorage2D(i.TEXTURE_2D,ze,We,we.width,we.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Fe,et,Se)}else t.texImage2D(i.TEXTURE_2D,0,We,Fe,et,Se);x(w)&&p(ne),Ge.__version=re.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function $(L,w,q){if(w.image.length!==6)return;let ne=Ee(L,w),he=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);let re=n.get(he);if(he.version!==re.__version||ne===!0){t.activeTexture(i.TEXTURE0+q);let Ge=Ut.getPrimaries(Ut.workingColorSpace),Te=w.colorSpace===Ss?null:Ut.getPrimaries(w.colorSpace),Ae=w.colorSpace===Ss||Ge===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Oe=w.isCompressedTexture||w.image[0].isCompressedTexture,Se=w.image[0]&&w.image[0].isDataTexture,Fe=[];for(let ge=0;ge<6;ge++)!Oe&&!Se?Fe[ge]=_(w.image[ge],!0,s.maxCubemapSize):Fe[ge]=Se?w.image[ge].image:w.image[ge],Fe[ge]=je(w,Fe[ge]);let et=Fe[0],We=r.convert(w.format,w.colorSpace),De=r.convert(w.type),ct=b(w.internalFormat,We,De,w.colorSpace),W=w.isVideoTexture!==!0,xe=re.__version===void 0||ne===!0,Ie=he.dataReady,ze=E(w,et);ve(i.TEXTURE_CUBE_MAP,w);let we;if(Oe){W&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,ct,et.width,et.height);for(let ge=0;ge<6;ge++){we=Fe[ge].mipmaps;for(let Je=0;Je<we.length;Je++){let te=we[Je];w.format!==yi?We!==null?W?Ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je,0,0,te.width,te.height,We,te.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je,ct,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je,0,0,te.width,te.height,We,De,te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je,ct,te.width,te.height,0,We,De,te.data)}}}else{if(we=w.mipmaps,W&&xe){we.length>0&&ze++;let ge=tt(Fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,ct,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Se){W?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Fe[ge].width,Fe[ge].height,We,De,Fe[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ct,Fe[ge].width,Fe[ge].height,0,We,De,Fe[ge].data);for(let Je=0;Je<we.length;Je++){let Ce=we[Je].image[ge].image;W?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je+1,0,0,Ce.width,Ce.height,We,De,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je+1,ct,Ce.width,Ce.height,0,We,De,Ce.data)}}else{W?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,We,De,Fe[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ct,We,De,Fe[ge]);for(let Je=0;Je<we.length;Je++){let te=we[Je];W?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je+1,0,0,We,De,te.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je+1,ct,We,De,te.image[ge])}}}x(w)&&p(i.TEXTURE_CUBE_MAP),re.__version=he.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ue(L,w,q,ne,he,re){let Ge=r.convert(q.format,q.colorSpace),Te=r.convert(q.type),Ae=b(q.internalFormat,Ge,Te,q.colorSpace),Oe=n.get(w),Se=n.get(q);if(Se.__renderTarget=w,!Oe.__hasExternalTextures){let Fe=Math.max(1,w.width>>re),et=Math.max(1,w.height>>re);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,re,Ae,Fe,et,w.depth,0,Ge,Te,null):t.texImage2D(he,re,Ae,Fe,et,0,Ge,Te,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),ae(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,he,Se.__webglTexture,0,N(w)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,he,Se.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(L,w,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let ne=w.depthTexture,he=ne&&ne.isDepthTexture?ne.type:null,re=v(w.stencilBuffer,he),Ge=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=N(w);ae(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,re,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,re,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,re,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ge,i.RENDERBUFFER,L)}else{let ne=w.textures;for(let he=0;he<ne.length;he++){let re=ne[he],Ge=r.convert(re.format,re.colorSpace),Te=r.convert(re.type),Ae=b(re.internalFormat,Ge,Te,re.colorSpace),Oe=N(w);q&&ae(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Ae,w.width,w.height):ae(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe,Ae,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(w.depthTexture);ne.__renderTarget=w,(!ne.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);let he=ne.__webglTexture,re=N(w);if(w.depthTexture.format===co)ae(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0);else if(w.depthTexture.format===Io)ae(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function Ne(L){let w=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let ne=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ne){let he=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ne.removeEventListener("dispose",he)};ne.addEventListener("dispose",he),w.__depthDisposeCallback=he}w.__boundDepthTexture=ne}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let ne=L.texture.mipmaps;ne&&ne.length>0?be(w.__webglFramebuffer[0],L):be(w.__webglFramebuffer,L)}else if(q){w.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ne]),w.__webglDepthbuffer[ne]===void 0)w.__webglDepthbuffer[ne]=i.createRenderbuffer(),de(w.__webglDepthbuffer[ne],L,!1);else{let he=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=w.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,re)}}else{let ne=L.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),de(w.__webglDepthbuffer,L,!1);else{let he=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,re)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(L,w,q){let ne=n.get(L);w!==void 0&&ue(ne.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Ne(L)}function D(L){let w=L.texture,q=n.get(L),ne=n.get(w);L.addEventListener("dispose",P);let he=L.textures,re=L.isWebGLCubeRenderTarget===!0,Ge=he.length>1;if(Ge||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=w.version,o.memory.textures++),re){q.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer[Te]=[];for(let Ae=0;Ae<w.mipmaps.length;Ae++)q.__webglFramebuffer[Te][Ae]=i.createFramebuffer()}else q.__webglFramebuffer[Te]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer=[];for(let Te=0;Te<w.mipmaps.length;Te++)q.__webglFramebuffer[Te]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ge)for(let Te=0,Ae=he.length;Te<Ae;Te++){let Oe=n.get(he[Te]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&ae(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Te=0;Te<he.length;Te++){let Ae=he[Te];q.__webglColorRenderbuffer[Te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[Te]);let Oe=r.convert(Ae.format,Ae.colorSpace),Se=r.convert(Ae.type),Fe=b(Ae.internalFormat,Oe,Se,Ae.colorSpace,L.isXRRenderTarget===!0),et=N(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,Fe,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,q.__webglColorRenderbuffer[Te])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),de(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),ve(i.TEXTURE_CUBE_MAP,w);for(let Te=0;Te<6;Te++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ae=0;Ae<w.mipmaps.length;Ae++)ue(q.__webglFramebuffer[Te][Ae],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ae);else ue(q.__webglFramebuffer[Te],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);x(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let Te=0,Ae=he.length;Te<Ae;Te++){let Oe=he[Te],Se=n.get(Oe),Fe=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Fe=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Fe,Se.__webglTexture),ve(Fe,Oe),ue(q.__webglFramebuffer,L,Oe,i.COLOR_ATTACHMENT0+Te,Fe,0),x(Oe)&&p(Fe)}t.unbindTexture()}else{let Te=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Te=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,ne.__webglTexture),ve(Te,w),w.mipmaps&&w.mipmaps.length>0)for(let Ae=0;Ae<w.mipmaps.length;Ae++)ue(q.__webglFramebuffer[Ae],L,w,i.COLOR_ATTACHMENT0,Te,Ae);else ue(q.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,Te,0);x(w)&&p(Te),t.unbindTexture()}L.depthBuffer&&Ne(L)}function ee(L){let w=L.textures;for(let q=0,ne=w.length;q<ne;q++){let he=w[q];if(x(he)){let re=M(L),Ge=n.get(he).__webglTexture;t.bindTexture(re,Ge),p(re),t.unbindTexture()}}}let J=[],Q=[];function y(L){if(L.samples>0){if(ae(L)===!1){let w=L.textures,q=L.width,ne=L.height,he=i.COLOR_BUFFER_BIT,re=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=n.get(L),Te=w.length>1;if(Te)for(let Oe=0;Oe<w.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer);let Ae=L.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Oe=0;Oe<w.length;Oe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),Te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[Oe]);let Se=n.get(w[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,q,ne,0,0,q,ne,he,i.NEAREST),c===!0&&(J.length=0,Q.length=0,J.push(i.COLOR_ATTACHMENT0+Oe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(J.push(re),Q.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Te)for(let Oe=0;Oe<w.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[Oe]);let Se=n.get(w[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function N(L){return Math.min(s.maxSamples,L.samples)}function ae(L){let w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ye(L){let w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function je(L,w){let q=L.colorSpace,ne=L.format,he=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==lr&&q!==Ss&&(Ut.getTransfer(q)===Zt?(ne!==yi||he!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),w}function tt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=V,this.setTexture2DArray=R,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=Ze,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=y,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ae}function $v(i,e){function t(n,s=Ss){let r,o=Ut.getTransfer(s);if(n===Vi)return i.UNSIGNED_BYTE;if(n===eh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===th)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_d)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gd)return i.BYTE;if(n===xd)return i.SHORT;if(n===Ao)return i.UNSIGNED_SHORT;if(n===Qc)return i.INT;if(n===Gs)return i.UNSIGNED_INT;if(n===Hi)return i.FLOAT;if(n===Co)return i.HALF_FLOAT;if(n===vd)return i.ALPHA;if(n===Md)return i.RGB;if(n===yi)return i.RGBA;if(n===co)return i.DEPTH_COMPONENT;if(n===Io)return i.DEPTH_STENCIL;if(n===bd)return i.RED;if(n===nh)return i.RED_INTEGER;if(n===Sd)return i.RG;if(n===ih)return i.RG_INTEGER;if(n===sh)return i.RGBA_INTEGER;if(n===Qa||n===el||n===tl||n===nl)if(o===Zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rh||n===oh||n===ah||n===lh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ch||n===hh||n===uh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ch||n===hh)return o===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dh||n===fh||n===ph||n===mh||n===gh||n===xh||n===_h||n===yh||n===vh||n===Mh||n===bh||n===Sh||n===wh||n===Th)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ph)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_h)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Th)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eh||n===Ah||n===Ch)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Eh)return o===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ch)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rh||n===Ih||n===Ph||n===Lh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ph)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ro?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jv=`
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

}`,Xd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tn({vertexShader:Kv,fragmentShader:jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qd=class extends vs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",x=new Xd,p={},M=t.getContextAttributes(),b=null,v=null,E=[],A=[],P=new Pe,U=null,S=new Mn;S.viewport=new rn;let T=new Mn;T.viewport=new rn;let I=[S,T],O=new Vc,F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let $=E[k];return $===void 0&&($=new mo,E[k]=$),$.getTargetRaySpace()},this.getControllerGrip=function(k){let $=E[k];return $===void 0&&($=new mo,E[k]=$),$.getGripSpace()},this.getHand=function(k){let $=E[k];return $===void 0&&($=new mo,E[k]=$),$.getHandSpace()};function V(k){let $=A.indexOf(k.inputSource);if($===-1)return;let ue=E[$];ue!==void 0&&(ue.update(k.inputSource,k.frame,l||o),ue.dispatchEvent({type:k.type,data:k.inputSource}))}function R(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",X);for(let k=0;k<E.length;k++){let $=A[k];$!==null&&(A[k]=null,E[k].disconnect($))}F=null,G=null,x.reset();for(let k in p)delete p[k];e.setRenderTarget(b),f=null,d=null,u=null,s=null,v=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",R),s.addEventListener("inputsourceschange",X),M.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,de=null,be=null;M.depth&&(be=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=M.stencil?Io:co,de=M.stencil?Ro:Gs);let Ne={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ne),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Ki(d.textureWidth,d.textureHeight,{format:yi,type:Vi,depthTexture:new Aa(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ki(f.framebufferWidth,f.framebufferHeight,{format:yi,type:Vi,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(k){for(let $=0;$<k.removed.length;$++){let ue=k.removed[$],de=A.indexOf(ue);de>=0&&(A[de]=null,E[de].disconnect(ue))}for(let $=0;$<k.added.length;$++){let ue=k.added[$],de=A.indexOf(ue);if(de===-1){for(let Ne=0;Ne<E.length;Ne++)if(Ne>=A.length){A.push(ue),de=Ne;break}else if(A[Ne]===null){A[Ne]=ue,de=Ne;break}if(de===-1)break}let be=E[de];be&&be.connect(ue)}}let z=new B,se=new B;function pe(k,$,ue){z.setFromMatrixPosition($.matrixWorld),se.setFromMatrixPosition(ue.matrixWorld);let de=z.distanceTo(se),be=$.projectionMatrix.elements,Ne=ue.projectionMatrix.elements,Ze=be[14]/(be[10]-1),D=be[14]/(be[10]+1),ee=(be[9]+1)/be[5],J=(be[9]-1)/be[5],Q=(be[8]-1)/be[0],y=(Ne[8]+1)/Ne[0],N=Ze*Q,ae=Ze*y,ye=de/(-Q+y),je=ye*-Q;if($.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(je),k.translateZ(ye),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),be[10]===-1)k.projectionMatrix.copy($.projectionMatrix),k.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let tt=Ze+ye,L=D+ye,w=N-je,q=ae+(de-je),ne=ee*D/L*tt,he=J*D/L*tt;k.projectionMatrix.makePerspective(w,q,ne,he,tt,L),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function j(k,$){$===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices($.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let $=k.near,ue=k.far;x.texture!==null&&(x.depthNear>0&&($=x.depthNear),x.depthFar>0&&(ue=x.depthFar)),O.near=T.near=S.near=$,O.far=T.far=S.far=ue,(F!==O.near||G!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),F=O.near,G=O.far),O.layers.mask=k.layers.mask|6,S.layers.mask=O.layers.mask&3,T.layers.mask=O.layers.mask&5;let de=k.parent,be=O.cameras;j(O,de);for(let Ne=0;Ne<be.length;Ne++)j(be[Ne],de);be.length===2?pe(O,S,T):O.projectionMatrix.copy(S.projectionMatrix),ve(k,O,de)};function ve(k,$,ue){ue===null?k.matrix.copy($.matrixWorld):(k.matrix.copy(ue.matrixWorld),k.matrix.invert(),k.matrix.multiply($.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy($.projectionMatrix),k.projectionMatrixInverse.copy($.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=ho*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(k){c=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(O)},this.getCameraTexture=function(k){return p[k]};let Ee=null;function Ue(k,$){if(h=$.getViewerPose(l||o),m=$,h!==null){let ue=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let de=!1;ue.length!==O.cameras.length&&(O.cameras.length=0,de=!0);for(let D=0;D<ue.length;D++){let ee=ue[D],J=null;if(f!==null)J=f.getViewport(ee);else{let y=u.getViewSubImage(d,ee);J=y.viewport,D===0&&(e.setRenderTargetTextures(v,y.colorTexture,y.depthStencilTexture),e.setRenderTarget(v))}let Q=I[D];Q===void 0&&(Q=new Mn,Q.layers.enable(D),Q.viewport=new rn,I[D]=Q),Q.matrix.fromArray(ee.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(ee.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(J.x,J.y,J.width,J.height),D===0&&(O.matrix.copy(Q.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),de===!0&&O.cameras.push(Q)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let D=u.getDepthInformation(ue[0]);D&&D.isValid&&D.texture&&x.init(D,s.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<ue.length;D++){let ee=ue[D].camera;if(ee){let J=p[ee];J||(J=new Ca,p[ee]=J);let Q=u.getCameraImage(ee);J.sourceTexture=Q}}}}for(let ue=0;ue<E.length;ue++){let de=A[ue],be=E[ue];de!==null&&be!==void 0&&be.update(de,$,l||o)}Ee&&Ee(k,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null}let Le=new W0;Le.setAnimationLoop(Ue),this.setAnimationLoop=function(k){Ee=k},this.dispose=function(){}}},vr=new fi,Qv=new _t;function eM(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Cd(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,M,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&f(x,p,v)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),_(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,M,b):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===En&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===En&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let M=e.get(p),b=M.envMap,v=M.envMapRotation;b&&(x.envMap.value=b,vr.copy(v),vr.x*=-1,vr.y*=-1,vr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),x.envMapRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(vr)),x.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,M,b){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*M,x.scale.value=b*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,M){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===En&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function _(x,p){let M=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,b){let v=b.program;n.uniformBlockBinding(M,v)}function l(M,b){let v=s[M.id];v===void 0&&(m(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",x));let E=b.program;n.updateUBOMapping(M,E);let A=e.render.frame;r[M.id]!==A&&(d(M),r[M.id]=A)}function h(M){let b=u();M.__bindingPointIndex=b;let v=i.createBuffer(),E=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let b=s[M.id],v=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,P=v.length;A<P;A++){let U=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,T=U.length;S<T;S++){let I=U[S];if(f(I,A,S,E)===!0){let O=I.__offset,F=Array.isArray(I.value)?I.value:[I.value],G=0;for(let V=0;V<F.length;V++){let R=F[V],X=_(R);typeof R=="number"||typeof R=="boolean"?(I.__data[0]=R,i.bufferSubData(i.UNIFORM_BUFFER,O+G,I.__data)):R.isMatrix3?(I.__data[0]=R.elements[0],I.__data[1]=R.elements[1],I.__data[2]=R.elements[2],I.__data[3]=0,I.__data[4]=R.elements[3],I.__data[5]=R.elements[4],I.__data[6]=R.elements[5],I.__data[7]=0,I.__data[8]=R.elements[6],I.__data[9]=R.elements[7],I.__data[10]=R.elements[8],I.__data[11]=0):(R.toArray(I.__data,G),G+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,b,v,E){let A=M.value,P=b+"_"+v;if(E[P]===void 0)return typeof A=="number"||typeof A=="boolean"?E[P]=A:E[P]=A.clone(),!0;{let U=E[P];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return E[P]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function m(M){let b=M.uniforms,v=0,E=16;for(let P=0,U=b.length;P<U;P++){let S=Array.isArray(b[P])?b[P]:[b[P]];for(let T=0,I=S.length;T<I;T++){let O=S[T],F=Array.isArray(O.value)?O.value:[O.value];for(let G=0,V=F.length;G<V;G++){let R=F[G],X=_(R),z=v%E,se=z%X.boundary,pe=z+se;v+=se,pe!==0&&E-pe<X.storage&&(v+=E-pe),O.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=X.storage}}}let A=v%E;return A>0&&(v+=E-A),M.__size=v,M.__cache={},this}function _(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function x(M){let b=M.target;b.removeEventListener("dispose",x);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Oh=class{constructor(e={}){let{canvas:t=u0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),_=new Int32Array(4),x=null,p=null,M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,E=!1;this._outputColorSpace=mn;let A=0,P=0,U=null,S=-1,T=null,I=new rn,O=new rn,F=null,G=new qe(0),V=0,R=t.width,X=t.height,z=1,se=null,pe=null,j=new rn(0,0,R,X),ve=new rn(0,0,R,X),Ee=!1,Ue=new vo,Le=!1,k=!1,$=new _t,ue=new B,de=new rn,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Ze(){return U===null?z:1}let D=n;function ee(C,Y){return t.getContext(C,Y)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",we,!1),D===null){let Y="webgl2";if(D=ee(Y,C),D===null)throw ee(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let J,Q,y,N,ae,ye,je,tt,L,w,q,ne,he,re,Ge,Te,Ae,Oe,Se,Fe,et,We,De,ct;function W(){J=new yy(D),J.init(),We=new $v(D,J),Q=new dy(D,J,e,We),y=new Zv(D,J),Q.reversedDepthBuffer&&d&&y.buffers.depth.setReversed(!0),N=new by(D),ae=new Fv,ye=new Jv(D,J,y,ae,Q,We,N),je=new py(v),tt=new _y(v),L=new Cx(D),De=new hy(D,L),w=new vy(D,L,N,De),q=new wy(D,w,L,N),Se=new Sy(D,Q,ye),Te=new fy(ae),ne=new Uv(v,je,tt,J,Q,De,Te),he=new eM(v,ae),re=new Ov,Ge=new Gv(J),Oe=new cy(v,je,tt,y,q,f,c),Ae=new qv(v,q,Q),ct=new tM(D,N,Q,y),Fe=new uy(D,J,N),et=new My(D,J,N),N.programs=ne.programs,v.capabilities=Q,v.extensions=J,v.properties=ae,v.renderLists=re,v.shadowMap=Ae,v.state=y,v.info=N}W();let xe=new qd(v,D);this.xr=xe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=J.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=J.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(R,X,!1))},this.getSize=function(C){return C.set(R,X)},this.setSize=function(C,Y,ie=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=C,X=Y,t.width=Math.floor(C*z),t.height=Math.floor(Y*z),ie===!0&&(t.style.width=C+"px",t.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(R*z,X*z).floor()},this.setDrawingBufferSize=function(C,Y,ie){R=C,X=Y,z=ie,t.width=Math.floor(C*ie),t.height=Math.floor(Y*ie),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(j)},this.setViewport=function(C,Y,ie,oe){C.isVector4?j.set(C.x,C.y,C.z,C.w):j.set(C,Y,ie,oe),y.viewport(I.copy(j).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(ve)},this.setScissor=function(C,Y,ie,oe){C.isVector4?ve.set(C.x,C.y,C.z,C.w):ve.set(C,Y,ie,oe),y.scissor(O.copy(ve).multiplyScalar(z).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(C){y.setScissorTest(Ee=C)},this.setOpaqueSort=function(C){se=C},this.setTransparentSort=function(C){pe=C},this.getClearColor=function(C){return C.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,ie=!0){let oe=0;if(C){let K=!1;if(U!==null){let Re=U.texture.format;K=Re===sh||Re===ih||Re===nh}if(K){let Re=U.texture.type,ke=Re===Vi||Re===Gs||Re===Ao||Re===Ro||Re===eh||Re===th,$e=Oe.getClearColor(),Ke=Oe.getClearAlpha(),ut=$e.r,dt=$e.g,ot=$e.b;ke?(m[0]=ut,m[1]=dt,m[2]=ot,m[3]=Ke,D.clearBufferuiv(D.COLOR,0,m)):(_[0]=ut,_[1]=dt,_[2]=ot,_[3]=Ke,D.clearBufferiv(D.COLOR,0,_))}else oe|=D.COLOR_BUFFER_BIT}Y&&(oe|=D.DEPTH_BUFFER_BIT),ie&&(oe|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Oe.dispose(),re.dispose(),Ge.dispose(),ae.dispose(),je.dispose(),tt.dispose(),q.dispose(),De.dispose(),ct.dispose(),ne.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",ht),xe.removeEventListener("sessionend",lt),rt.stop()};function Ie(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ze(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=N.autoReset,Y=Ae.enabled,ie=Ae.autoUpdate,oe=Ae.needsUpdate,K=Ae.type;W(),N.autoReset=C,Ae.enabled=Y,Ae.autoUpdate=ie,Ae.needsUpdate=oe,Ae.type=K}function we(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ge(C){let Y=C.target;Y.removeEventListener("dispose",ge),Je(Y)}function Je(C){te(C),ae.remove(C)}function te(C){let Y=ae.get(C).programs;Y!==void 0&&(Y.forEach(function(ie){ne.releaseProgram(ie)}),C.isShaderMaterial&&ne.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,ie,oe,K,Re){Y===null&&(Y=be);let ke=K.isMesh&&K.matrixWorld.determinant()<0,$e=zr(C,Y,ie,oe,K);y.setMaterial(oe,ke);let Ke=ie.index,ut=1;if(oe.wireframe===!0){if(Ke=w.getWireframeAttribute(ie),Ke===void 0)return;ut=2}let dt=ie.drawRange,ot=ie.attributes.position,bt=dt.start*ut,kt=(dt.start+dt.count)*ut;Re!==null&&(bt=Math.max(bt,Re.start*ut),kt=Math.min(kt,(Re.start+Re.count)*ut)),Ke!==null?(bt=Math.max(bt,0),kt=Math.min(kt,Ke.count)):ot!=null&&(bt=Math.max(bt,0),kt=Math.min(kt,ot.count));let Tt=kt-bt;if(Tt<0||Tt===1/0)return;De.setup(K,oe,$e,ie,Ke);let Xt,Vt=Fe;if(Ke!==null&&(Xt=L.get(Ke),Vt=et,Vt.setIndex(Xt)),K.isMesh)oe.wireframe===!0?(y.setLineWidth(oe.wireframeLinewidth*Ze()),Vt.setMode(D.LINES)):Vt.setMode(D.TRIANGLES);else if(K.isLine){let at=oe.linewidth;at===void 0&&(at=1),y.setLineWidth(at*Ze()),K.isLineSegments?Vt.setMode(D.LINES):K.isLineLoop?Vt.setMode(D.LINE_LOOP):Vt.setMode(D.LINE_STRIP)}else K.isPoints?Vt.setMode(D.POINTS):K.isSprite&&Vt.setMode(D.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)fo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Vt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))Vt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let at=K._multiDrawStarts,sn=K._multiDrawCounts,It=K._multiDrawCount,Et=Ke?L.get(Ke).bytesPerElement:1,xn=ae.get(oe).currentProgram.getUniforms();for(let Qt=0;Qt<It;Qt++)xn.setValue(D,"_gl_DrawID",Qt),Vt.render(at[Qt]/Et,sn[Qt])}else if(K.isInstancedMesh)Vt.renderInstances(bt,Tt,K.count);else if(ie.isInstancedBufferGeometry){let at=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,sn=Math.min(ie.instanceCount,at);Vt.renderInstances(bt,Tt,sn)}else Vt.render(bt,Tt)};function Ce(C,Y,ie){C.transparent===!0&&C.side===tn&&C.forceSinglePass===!1?(C.side=En,C.needsUpdate=!0,Rt(C,Y,ie),C.side=ys,C.needsUpdate=!0,Rt(C,Y,ie),C.side=tn):Rt(C,Y,ie)}this.compile=function(C,Y,ie=null){ie===null&&(ie=C),p=Ge.get(ie),p.init(Y),b.push(p),ie.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),C!==ie&&C.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let oe=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Re=K.material;if(Re)if(Array.isArray(Re))for(let ke=0;ke<Re.length;ke++){let $e=Re[ke];Ce($e,ie,K),oe.add($e)}else Ce(Re,ie,K),oe.add(Re)}),p=b.pop(),oe},this.compileAsync=function(C,Y,ie=null){let oe=this.compile(C,Y,ie);return new Promise(K=>{function Re(){if(oe.forEach(function(ke){ae.get(ke).currentProgram.isReady()&&oe.delete(ke)}),oe.size===0){K(C);return}setTimeout(Re,10)}J.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Me=null;function Be(C){Me&&Me(C)}function ht(){rt.stop()}function lt(){rt.start()}let rt=new W0;rt.setAnimationLoop(Be),typeof self<"u"&&rt.setContext(self),this.setAnimationLoop=function(C){Me=C,xe.setAnimationLoop(C),C===null?rt.stop():rt.start()},xe.addEventListener("sessionstart",ht),xe.addEventListener("sessionend",lt),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(Y),Y=xe.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,Y,U),p=Ge.get(C,b.length),p.init(Y),b.push(p),$.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Ue.setFromProjectionMatrix($,Ni,Y.reversedDepth),k=this.localClippingEnabled,Le=Te.init(this.clippingPlanes,k),x=re.get(C,M.length),x.init(),M.push(x),xe.enabled===!0&&xe.isPresenting===!0){let Re=v.xr.getDepthSensingMesh();Re!==null&&ft(Re,Y,-1/0,v.sortObjects)}ft(C,Y,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(se,pe),Ne=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Ne&&Oe.addToRenderList(x,C),this.info.render.frame++,Le===!0&&Te.beginShadows();let ie=p.state.shadowsArray;Ae.render(ie,C,Y),Le===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=x.opaque,K=x.transmissive;if(p.setupLights(),Y.isArrayCamera){let Re=Y.cameras;if(K.length>0)for(let ke=0,$e=Re.length;ke<$e;ke++){let Ke=Re[ke];pt(oe,K,C,Ke)}Ne&&Oe.render(C);for(let ke=0,$e=Re.length;ke<$e;ke++){let Ke=Re[ke];st(x,C,Ke,Ke.viewport)}}else K.length>0&&pt(oe,K,C,Y),Ne&&Oe.render(C),st(x,C,Y);U!==null&&P===0&&(ye.updateMultisampleRenderTarget(U),ye.updateRenderTargetMipmap(U)),C.isScene===!0&&C.onAfterRender(v,C,Y),De.resetDefaultState(),S=-1,T=null,b.pop(),b.length>0?(p=b[b.length-1],Le===!0&&Te.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?x=M[M.length-1]:x=null};function ft(C,Y,ie,oe){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)ie=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Ue.intersectsSprite(C)){oe&&de.setFromMatrixPosition(C.matrixWorld).applyMatrix4($);let ke=q.update(C),$e=C.material;$e.visible&&x.push(C,ke,$e,ie,de.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Ue.intersectsObject(C))){let ke=q.update(C),$e=C.material;if(oe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),de.copy(C.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),de.copy(ke.boundingSphere.center)),de.applyMatrix4(C.matrixWorld).applyMatrix4($)),Array.isArray($e)){let Ke=ke.groups;for(let ut=0,dt=Ke.length;ut<dt;ut++){let ot=Ke[ut],bt=$e[ot.materialIndex];bt&&bt.visible&&x.push(C,ke,bt,ie,de.z,ot)}}else $e.visible&&x.push(C,ke,$e,ie,de.z,null)}}let Re=C.children;for(let ke=0,$e=Re.length;ke<$e;ke++)ft(Re[ke],Y,ie,oe)}function st(C,Y,ie,oe){let K=C.opaque,Re=C.transmissive,ke=C.transparent;p.setupLightsView(ie),Le===!0&&Te.setGlobalState(v.clippingPlanes,ie),oe&&y.viewport(I.copy(oe)),K.length>0&&zt(K,Y,ie),Re.length>0&&zt(Re,Y,ie),ke.length>0&&zt(ke,Y,ie),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function pt(C,Y,ie,oe){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[oe.id]===void 0&&(p.state.transmissionRenderTarget[oe.id]=new Ki(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Co:Vi,minFilter:ns,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));let Re=p.state.transmissionRenderTarget[oe.id],ke=oe.viewport||I;Re.setSize(ke.z*v.transmissionResolutionScale,ke.w*v.transmissionResolutionScale);let $e=v.getRenderTarget(),Ke=v.getActiveCubeFace(),ut=v.getActiveMipmapLevel();v.setRenderTarget(Re),v.getClearColor(G),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),Ne&&Oe.render(ie);let dt=v.toneMapping;v.toneMapping=bs;let ot=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),p.setupLightsView(oe),Le===!0&&Te.setGlobalState(v.clippingPlanes,oe),zt(C,ie,oe),ye.updateMultisampleRenderTarget(Re),ye.updateRenderTargetMipmap(Re),J.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let kt=0,Tt=Y.length;kt<Tt;kt++){let Xt=Y[kt],Vt=Xt.object,at=Xt.geometry,sn=Xt.material,It=Xt.group;if(sn.side===tn&&Vt.layers.test(oe.layers)){let Et=sn.side;sn.side=En,sn.needsUpdate=!0,nn(Vt,ie,oe,at,sn,It),sn.side=Et,sn.needsUpdate=!0,bt=!0}}bt===!0&&(ye.updateMultisampleRenderTarget(Re),ye.updateRenderTargetMipmap(Re))}v.setRenderTarget($e,Ke,ut),v.setClearColor(G,V),ot!==void 0&&(oe.viewport=ot),v.toneMapping=dt}function zt(C,Y,ie){let oe=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,Re=C.length;K<Re;K++){let ke=C[K],$e=ke.object,Ke=ke.geometry,ut=ke.group,dt=ke.material;dt.allowOverride===!0&&oe!==null&&(dt=oe),$e.layers.test(ie.layers)&&nn($e,Y,ie,Ke,dt,ut)}}function nn(C,Y,ie,oe,K,Re){C.onBeforeRender(v,Y,ie,oe,K,Re),C.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(v,Y,ie,oe,C,Re),K.transparent===!0&&K.side===tn&&K.forceSinglePass===!1?(K.side=En,K.needsUpdate=!0,v.renderBufferDirect(ie,Y,oe,K,C,Re),K.side=ys,K.needsUpdate=!0,v.renderBufferDirect(ie,Y,oe,K,C,Re),K.side=tn):v.renderBufferDirect(ie,Y,oe,K,C,Re),C.onAfterRender(v,Y,ie,oe,K,Re)}function Rt(C,Y,ie){Y.isScene!==!0&&(Y=be);let oe=ae.get(C),K=p.state.lights,Re=p.state.shadowsArray,ke=K.state.version,$e=ne.getParameters(C,K.state,Re,Y,ie),Ke=ne.getProgramCacheKey($e),ut=oe.programs;oe.environment=C.isMeshStandardMaterial?Y.environment:null,oe.fog=Y.fog,oe.envMap=(C.isMeshStandardMaterial?tt:je).get(C.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,ut===void 0&&(C.addEventListener("dispose",ge),ut=new Map,oe.programs=ut);let dt=ut.get(Ke);if(dt!==void 0){if(oe.currentProgram===dt&&oe.lightsStateVersion===ke)return wt(C,$e),dt}else $e.uniforms=ne.getUniforms(C),C.onBeforeCompile($e,v),dt=ne.acquireProgram($e,Ke),ut.set(Ke,dt),oe.uniforms=$e.uniforms;let ot=oe.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ot.clippingPlanes=Te.uniform),wt(C,$e),oe.needsLights=Vr(C),oe.lightsStateVersion=ke,oe.needsLights&&(ot.ambientLightColor.value=K.state.ambient,ot.lightProbe.value=K.state.probe,ot.directionalLights.value=K.state.directional,ot.directionalLightShadows.value=K.state.directionalShadow,ot.spotLights.value=K.state.spot,ot.spotLightShadows.value=K.state.spotShadow,ot.rectAreaLights.value=K.state.rectArea,ot.ltc_1.value=K.state.rectAreaLTC1,ot.ltc_2.value=K.state.rectAreaLTC2,ot.pointLights.value=K.state.point,ot.pointLightShadows.value=K.state.pointShadow,ot.hemisphereLights.value=K.state.hemi,ot.directionalShadowMap.value=K.state.directionalShadowMap,ot.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ot.spotShadowMap.value=K.state.spotShadowMap,ot.spotLightMatrix.value=K.state.spotLightMatrix,ot.spotLightMap.value=K.state.spotLightMap,ot.pointShadowMap.value=K.state.pointShadowMap,ot.pointShadowMatrix.value=K.state.pointShadowMatrix),oe.currentProgram=dt,oe.uniformsList=null,dt}function xt(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=Uo.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function wt(C,Y){let ie=ae.get(C);ie.outputColorSpace=Y.outputColorSpace,ie.batching=Y.batching,ie.batchingColor=Y.batchingColor,ie.instancing=Y.instancing,ie.instancingColor=Y.instancingColor,ie.instancingMorph=Y.instancingMorph,ie.skinning=Y.skinning,ie.morphTargets=Y.morphTargets,ie.morphNormals=Y.morphNormals,ie.morphColors=Y.morphColors,ie.morphTargetsCount=Y.morphTargetsCount,ie.numClippingPlanes=Y.numClippingPlanes,ie.numIntersection=Y.numClipIntersection,ie.vertexAlphas=Y.vertexAlphas,ie.vertexTangents=Y.vertexTangents,ie.toneMapping=Y.toneMapping}function zr(C,Y,ie,oe,K){Y.isScene!==!0&&(Y=be),ye.resetTextureUnits();let Re=Y.fog,ke=oe.isMeshStandardMaterial?Y.environment:null,$e=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:lr,Ke=(oe.isMeshStandardMaterial?tt:je).get(oe.envMap||ke),ut=oe.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,dt=!!ie.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),ot=!!ie.morphAttributes.position,bt=!!ie.morphAttributes.normal,kt=!!ie.morphAttributes.color,Tt=bs;oe.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Tt=v.toneMapping);let Xt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Vt=Xt!==void 0?Xt.length:0,at=ae.get(oe),sn=p.state.lights;if(Le===!0&&(k===!0||C!==T)){let Nn=C===T&&oe.id===S;Te.setState(oe,C,Nn)}let It=!1;oe.version===at.__version?(at.needsLights&&at.lightsStateVersion!==sn.state.version||at.outputColorSpace!==$e||K.isBatchedMesh&&at.batching===!1||!K.isBatchedMesh&&at.batching===!0||K.isBatchedMesh&&at.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&at.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&at.instancing===!1||!K.isInstancedMesh&&at.instancing===!0||K.isSkinnedMesh&&at.skinning===!1||!K.isSkinnedMesh&&at.skinning===!0||K.isInstancedMesh&&at.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&at.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&at.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&at.instancingMorph===!1&&K.morphTexture!==null||at.envMap!==Ke||oe.fog===!0&&at.fog!==Re||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==Te.numPlanes||at.numIntersection!==Te.numIntersection)||at.vertexAlphas!==ut||at.vertexTangents!==dt||at.morphTargets!==ot||at.morphNormals!==bt||at.morphColors!==kt||at.toneMapping!==Tt||at.morphTargetsCount!==Vt)&&(It=!0):(It=!0,at.__version=oe.version);let Et=at.currentProgram;It===!0&&(Et=Rt(oe,Y,K));let xn=!1,Qt=!1,ri=!1,Lt=Et.getUniforms(),Fn=at.uniforms;if(y.useProgram(Et.program)&&(xn=!0,Qt=!0,ri=!0),oe.id!==S&&(S=oe.id,Qt=!0),xn||T!==C){y.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Lt.setValue(D,"projectionMatrix",C.projectionMatrix),Lt.setValue(D,"viewMatrix",C.matrixWorldInverse);let Rn=Lt.map.cameraPosition;Rn!==void 0&&Rn.setValue(D,ue.setFromMatrixPosition(C.matrixWorld)),Q.logarithmicDepthBuffer&&Lt.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Lt.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),T!==C&&(T=C,Qt=!0,ri=!0)}if(K.isSkinnedMesh){Lt.setOptional(D,K,"bindMatrix"),Lt.setOptional(D,K,"bindMatrixInverse");let Nn=K.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Lt.setValue(D,"boneTexture",Nn.boneTexture,ye))}K.isBatchedMesh&&(Lt.setOptional(D,K,"batchingTexture"),Lt.setValue(D,"batchingTexture",K._matricesTexture,ye),Lt.setOptional(D,K,"batchingIdTexture"),Lt.setValue(D,"batchingIdTexture",K._indirectTexture,ye),Lt.setOptional(D,K,"batchingColorTexture"),K._colorsTexture!==null&&Lt.setValue(D,"batchingColorTexture",K._colorsTexture,ye));let Wn=ie.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&Se.update(K,ie,Et),(Qt||at.receiveShadow!==K.receiveShadow)&&(at.receiveShadow=K.receiveShadow,Lt.setValue(D,"receiveShadow",K.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(Fn.envMap.value=Ke,Fn.flipEnvMap.value=Ke.isCubeTexture&&Ke.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&Y.environment!==null&&(Fn.envMapIntensity.value=Y.environmentIntensity),Qt&&(Lt.setValue(D,"toneMappingExposure",v.toneMappingExposure),at.needsLights&&kr(Fn,ri),Re&&oe.fog===!0&&he.refreshFogUniforms(Fn,Re),he.refreshMaterialUniforms(Fn,oe,z,X,p.state.transmissionRenderTarget[C.id]),Uo.upload(D,xt(at),Fn,ye)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Uo.upload(D,xt(at),Fn,ye),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Lt.setValue(D,"center",K.center),Lt.setValue(D,"modelViewMatrix",K.modelViewMatrix),Lt.setValue(D,"normalMatrix",K.normalMatrix),Lt.setValue(D,"modelMatrix",K.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let Nn=oe.uniformsGroups;for(let Rn=0,ds=Nn.length;Rn<ds;Rn++){let qi=Nn[Rn];ct.update(qi,Et),ct.bind(qi,Et)}}return Et}function kr(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Vr(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(C,Y,ie){let oe=ae.get(C);oe.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),ae.get(C.texture).__webglTexture=Y,ae.get(C.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:ie,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){let ie=ae.get(C);ie.__webglFramebuffer=Y,ie.__useDefaultFramebuffer=Y===void 0};let us=D.createFramebuffer();this.setRenderTarget=function(C,Y=0,ie=0){U=C,A=Y,P=ie;let oe=!0,K=null,Re=!1,ke=!1;if(C){let Ke=ae.get(C);if(Ke.__useDefaultFramebuffer!==void 0)y.bindFramebuffer(D.FRAMEBUFFER,null),oe=!1;else if(Ke.__webglFramebuffer===void 0)ye.setupRenderTarget(C);else if(Ke.__hasExternalTextures)ye.rebindTextures(C,ae.get(C.texture).__webglTexture,ae.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ot=C.depthTexture;if(Ke.__boundDepthTexture!==ot){if(ot!==null&&ae.has(ot)&&(C.width!==ot.image.width||C.height!==ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(C)}}let ut=C.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(ke=!0);let dt=ae.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(dt[Y])?K=dt[Y][ie]:K=dt[Y],Re=!0):C.samples>0&&ye.useMultisampledRTT(C)===!1?K=ae.get(C).__webglMultisampledFramebuffer:Array.isArray(dt)?K=dt[ie]:K=dt,I.copy(C.viewport),O.copy(C.scissor),F=C.scissorTest}else I.copy(j).multiplyScalar(z).floor(),O.copy(ve).multiplyScalar(z).floor(),F=Ee;if(ie!==0&&(K=us),y.bindFramebuffer(D.FRAMEBUFFER,K)&&oe&&y.drawBuffers(C,K),y.viewport(I),y.scissor(O),y.setScissorTest(F),Re){let Ke=ae.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ke.__webglTexture,ie)}else if(ke){let Ke=Y;for(let ut=0;ut<C.textures.length;ut++){let dt=ae.get(C.textures[ut]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ut,dt.__webglTexture,ie,Ke)}}else if(C!==null&&ie!==0){let Ke=ae.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ke.__webglTexture,ie)}S=-1},this.readRenderTargetPixels=function(C,Y,ie,oe,K,Re,ke,$e=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ke!==void 0&&(Ke=Ke[ke]),Ke){y.bindFramebuffer(D.FRAMEBUFFER,Ke);try{let ut=C.textures[$e],dt=ut.format,ot=ut.type;if(!Q.textureFormatReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-oe&&ie>=0&&ie<=C.height-K&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+$e),D.readPixels(Y,ie,oe,K,We.convert(dt),We.convert(ot),Re))}finally{let ut=U!==null?ae.get(U).__webglFramebuffer:null;y.bindFramebuffer(D.FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(C,Y,ie,oe,K,Re,ke,$e=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ke!==void 0&&(Ke=Ke[ke]),Ke)if(Y>=0&&Y<=C.width-oe&&ie>=0&&ie<=C.height-K){y.bindFramebuffer(D.FRAMEBUFFER,Ke);let ut=C.textures[$e],dt=ut.format,ot=ut.type;if(!Q.textureFormatReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,bt),D.bufferData(D.PIXEL_PACK_BUFFER,Re.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+$e),D.readPixels(Y,ie,oe,K,We.convert(dt),We.convert(ot),0);let kt=U!==null?ae.get(U).__webglFramebuffer:null;y.bindFramebuffer(D.FRAMEBUFFER,kt);let Tt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await d0(D,Tt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,bt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Re),D.deleteBuffer(bt),D.deleteSync(Tt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,ie=0){let oe=Math.pow(2,-ie),K=Math.floor(C.image.width*oe),Re=Math.floor(C.image.height*oe),ke=Y!==null?Y.x:0,$e=Y!==null?Y.y:0;ye.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,ie,0,0,ke,$e,K,Re),y.unbindTexture()};let Hr=D.createFramebuffer(),pu=D.createFramebuffer();this.copyTextureToTexture=function(C,Y,ie=null,oe=null,K=0,Re=null){Re===null&&(K!==0?(fo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Re=K,K=0):Re=0);let ke,$e,Ke,ut,dt,ot,bt,kt,Tt,Xt=C.isCompressedTexture?C.mipmaps[Re]:C.image;if(ie!==null)ke=ie.max.x-ie.min.x,$e=ie.max.y-ie.min.y,Ke=ie.isBox3?ie.max.z-ie.min.z:1,ut=ie.min.x,dt=ie.min.y,ot=ie.isBox3?ie.min.z:0;else{let Wn=Math.pow(2,-K);ke=Math.floor(Xt.width*Wn),$e=Math.floor(Xt.height*Wn),C.isDataArrayTexture?Ke=Xt.depth:C.isData3DTexture?Ke=Math.floor(Xt.depth*Wn):Ke=1,ut=0,dt=0,ot=0}oe!==null?(bt=oe.x,kt=oe.y,Tt=oe.z):(bt=0,kt=0,Tt=0);let Vt=We.convert(Y.format),at=We.convert(Y.type),sn;Y.isData3DTexture?(ye.setTexture3D(Y,0),sn=D.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ye.setTexture2DArray(Y,0),sn=D.TEXTURE_2D_ARRAY):(ye.setTexture2D(Y,0),sn=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Y.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Y.unpackAlignment);let It=D.getParameter(D.UNPACK_ROW_LENGTH),Et=D.getParameter(D.UNPACK_IMAGE_HEIGHT),xn=D.getParameter(D.UNPACK_SKIP_PIXELS),Qt=D.getParameter(D.UNPACK_SKIP_ROWS),ri=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Xt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Xt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ut),D.pixelStorei(D.UNPACK_SKIP_ROWS,dt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ot);let Lt=C.isDataArrayTexture||C.isData3DTexture,Fn=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){let Wn=ae.get(C),Nn=ae.get(Y),Rn=ae.get(Wn.__renderTarget),ds=ae.get(Nn.__renderTarget);y.bindFramebuffer(D.READ_FRAMEBUFFER,Rn.__webglFramebuffer),y.bindFramebuffer(D.DRAW_FRAMEBUFFER,ds.__webglFramebuffer);for(let qi=0;qi<Ke;qi++)Lt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ae.get(C).__webglTexture,K,ot+qi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ae.get(Y).__webglTexture,Re,Tt+qi)),D.blitFramebuffer(ut,dt,ke,$e,bt,kt,ke,$e,D.DEPTH_BUFFER_BIT,D.NEAREST);y.bindFramebuffer(D.READ_FRAMEBUFFER,null),y.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||ae.has(C)){let Wn=ae.get(C),Nn=ae.get(Y);y.bindFramebuffer(D.READ_FRAMEBUFFER,Hr),y.bindFramebuffer(D.DRAW_FRAMEBUFFER,pu);for(let Rn=0;Rn<Ke;Rn++)Lt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Wn.__webglTexture,K,ot+Rn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Wn.__webglTexture,K),Fn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nn.__webglTexture,Re,Tt+Rn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Nn.__webglTexture,Re),K!==0?D.blitFramebuffer(ut,dt,ke,$e,bt,kt,ke,$e,D.COLOR_BUFFER_BIT,D.NEAREST):Fn?D.copyTexSubImage3D(sn,Re,bt,kt,Tt+Rn,ut,dt,ke,$e):D.copyTexSubImage2D(sn,Re,bt,kt,ut,dt,ke,$e);y.bindFramebuffer(D.READ_FRAMEBUFFER,null),y.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Fn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(sn,Re,bt,kt,Tt,ke,$e,Ke,Vt,at,Xt.data):Y.isCompressedArrayTexture?D.compressedTexSubImage3D(sn,Re,bt,kt,Tt,ke,$e,Ke,Vt,Xt.data):D.texSubImage3D(sn,Re,bt,kt,Tt,ke,$e,Ke,Vt,at,Xt):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Re,bt,kt,ke,$e,Vt,at,Xt.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Re,bt,kt,Xt.width,Xt.height,Vt,Xt.data):D.texSubImage2D(D.TEXTURE_2D,Re,bt,kt,ke,$e,Vt,at,Xt);D.pixelStorei(D.UNPACK_ROW_LENGTH,It),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Et),D.pixelStorei(D.UNPACK_SKIP_PIXELS,xn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Qt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ri),Re===0&&Y.generateMipmaps&&D.generateMipmap(sn),y.unbindTexture()},this.initRenderTarget=function(C){ae.get(C).__webglFramebuffer===void 0&&ye.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ye.setTextureCube(C,0):C.isData3DTexture?ye.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ye.setTexture2DArray(C,0):ye.setTexture2D(C,0),y.unbindTexture()},this.resetState=function(){A=0,P=0,U=null,y.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};var Gi=(i,e,t)=>Math.max(e,Math.min(t,i)),No=(i,e)=>Number.isFinite(i)&&i>0&&i<=600?i:e;function zh(i,e){let t=ss(i,e);if(t==="scatter")return{width:.145,height:.145};if(t==="pods")return{width:.19,height:.19};let n=e==="beam"||e==="heavy",s=t==="cannon"?92:n?22:e==="rapid"?6:14,r=o=>t==="cannon"?Gi(No(o,s)*.018,.98,2.7):Gi(No(o,s)*(n?.011:.004),.06,n?.75:.44);return{width:r(i?.axisX),height:r(i?.axisY)}}function kh(i,e,t,n){let s=t.size,r=1.13*s+n.width/2,o=1.05*s+n.height/2,a=(i.x-t.p.x)/r,c=(i.z-t.p.z)/r,l=(i.y-t.p.y)/o,h=(e.x-i.x)/r,u=(e.z-i.z)/r,d=(e.y-i.y)/o,f=1.05*s/o,m=2.35*s/o,_=1/0,x=h*h+u*u,p=a*h+c*u,M=a*a+c*c-1;if(M<=0&&l>=f&&l<=m)return 0;function b(v,E,A,P=!1){if(A<=0&&!P){_=0;return}let U=E*E-v*A;if(v<1e-12||U<0)return;let S=(-E-Math.sqrt(U))/v;S<0||S>1||S>=_||(!P||l+d*S>=f&&l+d*S<=m)&&(_=S)}b(x,p,M,!0);for(let v of[f,m]){let E=l-v;b(x+d*d,p+E*d,M+E*E)}return _}function Oo(i,e){let t=Gi(e/.52,.72,1.65),n=/格斗|拳|爪|踢|撞击/.test(i?.name),s=Gi(No(i?.axisX,48)*.016,.28,2.25)*t,r=Gi(No(i?.extentA,80)*.017,.55,2.4)*t,o=s+r,a=/回转|旋转|回旋斩/.test(i?.name)?Math.PI:Gi(Math.atan2(r,s)+.19,n?.59:.74,n?.98:1.38),c=Gi(.32*1.7/No(i?.factor,1.7),.25,.43);return{reach:o,angle:a,height:Math.min(3.4*e,Math.max(.15,No(i?.axisY,50)*.017*t)),lift:r*.48,duration:c,charge:Gi((i?.range||650)/100,3,12)}}function Vh(i,e,t,n){let s=e.p.x-i.p.x,r=e.p.z-i.p.z,o=Math.hypot(s,r),a=i.p.y+t.height;if(o>t.reach+e.size*1.13||a+t.lift<e.p.y||a-t.lift>e.p.y+3.4*e.size)return!1;if(o<.001)return!0;let c=(Math.sin(n)*s+Math.cos(n)*r)/o,l=Math.asin(Math.min(.9,.8*e.size/o));return c>=Math.cos(Math.min(Math.PI,t.angle+l))}function J0(i,e,t){let n=Gi(i.size/.52,.76,1.4),s=t?Gi(26+e/40-(n-1)*9,23,38):Gi(3.5+e/85,4,12);return(i.mods.cleanse?.5:1)*s/60}function ss(i,e="beam"){let t=i?.name||"";return i?i.power?i.type===1?"melee":/散弹|散彈|霰弹|霰彈|扩散|散射|散布/.test(t)?"scatter":/浮游炮|浮遊炮|浮游机|浮游刃|龙骑兵|龍騎兵/.test(t)&&!/盾|防护/.test(t)?"pods":i.type===2||i.type===0?"solid":/光束炮|光束加农|光束火箭|粒子炮|加农炮|矮星炮|破坏步枪|高出力|最大出力|高能炮|MEGA|破坏炮|重炮|VSBR|照射|光炮/i.test(t)||i.axisX>=65||i.stagger>=1e3?"cannon":"beam":"utility":e}function $0(i){return i==="scatter"?[[0,0],[-1,0],[1,0],[-.54,.66],[.54,.66],[-.54,-.66],[.54,-.66]]:i==="pods"?[[-1,.55],[1,.55],[0,1.35]]:[[0,0]]}function Hh(i){return i?.type!==1||!i.power||i.power>=700?1:/连击|连打|组合|连续|乱舞|连斩/.test(i.name)?5:i.power<400?4:2}var Gh=1e3,nM=1.28;function K0(i,e){return i.protected||i.hp<=0||(i.stagger=(i.recover>0?i.stagger:0)+e,i.recover=nM,i.stagger+1e-7<Gh)?!1:(i.stagger=i.recover=0,!0)}var j0=new gi(1,1),Sr=16777215,Zd={transparent:!0,blending:ti,depthWrite:!1,fog:!1,toneMapped:!1},Ws=()=>new B;function Wi(i){i.blending=Jn,i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <colorspace_fragment>",`
 float lumaMask = max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b));
 gl_FragColor.a = clamp(gl_FragColor.a * smoothstep(0.012,0.58,lumaMask),0.,1.);
 gl_FragColor.rgb = gl_FragColor.rgb/max(lumaMask,.08);
 #include <colorspace_fragment>`)}}function hn(i,e,t,n=ti){let s=new zi(new Ti({...Zd,map:e,color:t,blending:n}));return i.userData.studio&&Wi(s.material),s.renderOrder=5,i.add(s),s}function un(i,e,t,n,s=0){i.scale.set(e,t,1),i.material.opacity=Math.max(0,n),i.material.rotation=s}function wr(i){i.removeFromParent(),i.traverse(e=>e.material?.dispose())}function ws(i,e,t){let{muzzle:n,image:s,color:r,big:o}=e,a=new Jt;a.position.copy(t),a.userData.studio=!i.isScene,i.add(a);let c=(e.size??1)*(o?1.34:1)*(a.userData.studio?.72:1)*$t.clamp((n[0]?.size||.4)*2,.7,1.32),l=r.clone().lerp(new qe(Sr),.08);l.r**=2,l.g**=2,l.b**=2;let h=hn(a,s(22),r),u=hn(a,s(n[0]?.tex||1468),l),d=hn(a,s(n.find(b=>b.tex.endsWith("1466.txr"))?.tex||1466),r),f=hn(a,s(22),Sr),m=hn(a,s(27),l),_=$t.clamp((n[0]?.life||.16)*1.8,.22,.34),x=hn(a,s(22),r,Jn);Wi(x.material),x.renderOrder=3;let p=hn(a,s(371),r),M=[...new Set(e.layers?.map(b=>b.tex))].filter(b=>/0382|0384|0666|1637|1641|0776|0768|0028/.test(b)).slice(0,5).map(b=>hn(a,s(b),r));return{group:a,life:_,dispose:()=>wr(a),draw(b){let v=$t.clamp(b/_,0,1),E=1-v;un(x,2.9*c,2.9*c,E*.7),un(p,3.5*c,3.5*c,E*.95,v*2),M.forEach((P,U)=>{let S=(1.75+U*.45+v)*c;un(P,S,S,E*.68,v*(U%2?3:-3)+U)}),un(f,.8*c,.8*c,E*1.8),un(h,2.2*c,2.2*c,E*.84);let A=(1.32+.88*v)*c;un(u,A,A,E*1.6,v*.74),un(d,A,A,E*E*1.28),un(m,6.8*c,.78*c,E*E*.94,.07)}}}function Bo(i,e,t,n,s){let r=new on({...Zd,map:e,color:t,side:tn,opacity:s});i.userData.studio&&Wi(r),r.forceSinglePass=!0;let o=new Pt(j0,r);o.renderOrder=4,i.add(o);let a=Ws(),c=Ws(),l=Ws(),h=Ws(),u=new _t;return(d,f,m,_)=>{l.subVectors(f,d);let x=l.length();o.visible=x>.001,o.visible&&(o.position.lerpVectors(d,f,.5),l.normalize(),a.subVectors(m,o.position),c.crossVectors(l,a).normalize(),c.lengthSq()<.001&&c.set(1,0,0),h.crossVectors(c,l),o.quaternion.setFromRotationMatrix(u.makeBasis(c,l,h)),o.scale.set(n,x,1),r.opacity=s*_)}}function iM(i,{body:e,image:t,size:n=1}){let s;e&&(s=new Pt(e.geometry,new ks({vertexColors:!0,map:t(e.tex),side:tn,transparent:!0})),s.scale.setScalar(n),i.add(s));let r=Bo(i,t(27),new qe(16741916),.68*n,1),o=hn(i,t(22),16746022),a=hn(i,t(27),16768909),c=Array.from({length:10},(d,f)=>{let m=hn(i,t(f%2?101:331),12102042);return Wi(m.material),m.material.color.set(14014947),m.renderOrder=3,m}),l=Ws(),h=Ws(),u=new B(0,0,-1);return{group:i,dispose:()=>wr(i),draw(d,f,m,_=1){l.subVectors(f,d).normalize(),h.copy(f).addScaledVector(l,-.87*n),s&&(s.position.copy(f).addScaledVector(l,-.46*n),s.quaternion.setFromUnitVectors(u,l),s.material.opacity=_),r(d,h,m,_),o.position.copy(h),a.position.copy(h),un(o,1.48,1.48,1.24*_),un(a,1.35,.53,1.7*_),c.forEach((x,p)=>{let M=p/10,b=.48+M*.91;x.position.lerpVectors(h,d,M),x.position.y+=M*M*.22,un(x,b,b,_*(1-M)*.75,p*2.47)})}}}var sM=new xi(.93,1,56),rM=(()=>{let i=[];for(let t=0;t<22;t++){let n=t*2.4,s=.11+t%8*.1,r=Math.sqrt(1-s*s)*(.58+.42*(t%3)/2);for(let o of[.57,1])i.push(o*r*Math.cos(n),o*s,o*r*Math.sin(n))}let e=new Ot;return e.setAttribute("position",new vt(i,3)),e})(),oM=new pr(1,24,16);function aM(i){let e=new dr(rM,new es({color:16767862,transparent:!0,depthWrite:!1,toneMapped:!1})),t=new Pt(oM,new Tn({transparent:!0,depthWrite:!1,uniforms:{age:{value:0}},vertexShader:`varying float edge;
    void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      edge=1.-clamp(dot(normalize(normalMatrix*normal),normalize(-p.xyz)),0.,1.);
      gl_Position=projectionMatrix*p;
    }`,fragmentShader:`uniform float age; varying float edge;
    void main(){
      float glow=pow(edge,2.);
      vec3 c=mix(vec3(1.,.23,.025),vec3(1.,.94,.45),glow);
      gl_FragColor=vec4(c,(.055+.59*glow)*(1.-age));
    }`}));return i.add(e,t),(n,s)=>{t.scale.setScalar(s*(1-(1-n)**2)),t.material.uniforms.age.value=n,e.scale.setScalar(s*Math.sqrt(n)*1.15),e.position.y=-s*n*n*.52,e.material.opacity=1-n,t.visible=e.visible=n<1}}function lM(i,e){let t=new Pt(j0,new Tn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{age:{value:0}},vertexShader:`varying vec2 coord;
 void main(){
   coord=uv*2.-1.;
   vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
   p.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));
   gl_Position=projectionMatrix*p;
 }`,fragmentShader:`varying vec2 coord;uniform float age;
 float hash2(vec2 p){return fract(sin(dot(p,vec2(132.31,21.91)))*4321.21);}
 float n(vec2 p){
   vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(hash2(a),hash2(a+vec2(1,0)),f.x),mix(hash2(a+vec2(0,1)),hash2(a+1.),f.x),f.y);
 }
 void main(){
   vec2 p=coord*3.-vec2(0.,age*3.6);
   float noiseVal=.53*n(p)+.32*n(p*2.32)+.15*n(p*5.23);
   float d=length(coord)+.74*(noiseVal-.5);
   float hot=1.-smoothstep(.35,.95,d+1.32*age-.25);
   vec3 c=mix(vec3(.22,.21,.23),vec3(1.,.24,.035),smoothstep(.04,.34,hot));
   c=mix(c,vec3(1.,.88,.28),smoothstep(.32,.83,hot));
   c=mix(c,vec3(1.,1.,.94),smoothstep(.86,1.,hot));
   gl_FragColor=vec4(c,(1.-smoothstep(.47,.91,d))*(1.-smoothstep(.26,.96,age))*(.64+.36*hot));
 }`}));return t.renderOrder=4,i.add(t),n=>{t.material.uniforms.age.value=n,t.position.y=e*(.06+.69*n),t.scale.setScalar(e*(.26+1.5*Math.sqrt(Math.min(1,n*2.7))))}}function cM(i,{image:e,radius:t},n,s){let r=new Jt;r.position.copy(n),i.add(r);let o=t&&i.isScene?new Pt(sM,new on({color:16757318,transparent:!0,depthWrite:!1,side:tn,toneMapped:!1})):null,a=o&&aM(r),c=o&&lM(r,t);o&&(o.rotation.x=-Math.PI/2,o.position.y=.04,r.add(o));let l=hn(r,e(22),16753466),h=hn(r,e(804),16767875),u=Array.from({length:7},(d,f)=>{let m=hn(r,e(f%2?334:803),f%2?12429977:16771796,Jn);f%2&&Wi(m.material);let _=f*2.4;return{s:m,x:Math.cos(_),y:Math.sin(_)}});return{group:r,life:.69,dispose:()=>wr(r),draw(d){let f=Math.min(1,d/.69),m=s*Math.sqrt(f);if(o){let _=Math.min(1,f*1.85);a(_,t),c(f),o.scale.setScalar(t*(1-(1-_)**2)),o.material.opacity=.9*(1-_*_)}un(l,7*s,7*s,2*Math.max(0,1-3*f)),un(h,7*m,4*m,1.5*Math.max(0,1-f*2)),u.forEach(({s:_,x,y:p},M)=>{let b=o?1.8:1;_.position.set(x*m*1.4*b,(p*1.23+f+(o?.64:0))*m*b,x*p*m);let v=(1+2.4*m)*(M===0?1.3:1);un(_,v,v,Math.min(1,(1-f)*2)*(M%2?.74:1),x+f*p)})}}}function Tr(i,e,t=!1){let{image:n,trace:s,big:r,rapid:o}=e,a=new Jt;if(a.userData.studio=!i.isScene,i.add(a),e.kind==="shell")return iM(a,e);let c=t?new qe(16738109):e.color.clone();!t&&s&&c.lerp(s.color,.18),c.r**=3,c.g**=3,c.b**=3;let l=e.shape?.width??Math.max(e.salvo?.5:.8,e.size??1)*(o?.16:r?.44:.255)*$t.clamp((s?.size||.6)/.6,.78,1.1),h=e.family==="cannon",u=n(s?.tex||1467),d=h?Bo(a,null,c,l,.68):null,f=Bo(a,u,c,l*(h?1.35:2.6),.9);Wi(a.children.at(-1).material),a.children.at(-1).renderOrder=3;let m=Bo(a,u,c,l*(h?1.56:2.85),.86),_=Bo(a,u,Sr,l*.82,1.16),x=Bo(a,n(22),c,l*(h?2.6:6.4),e.salvo?.31:.56),p=hn(a,n(22),c),M=hn(a,n(22),Sr),b=hn(a,n(27),c);return{group:a,dispose:()=>wr(a),draw(v,E,A,P=1){d?.(v,E,A,P),f(v,E,A,P),x(v,E,A,P),m(v,E,A,P),_(v,E,A,P),p.position.copy(E),M.position.copy(E),b.position.copy(E),un(p,l*(h?2.7:6),l*(h?2.7:6),P*.74),un(M,l*2,l*2,P*1.5),un(b,l*6,l,P*.72)}}}function Ts(i,e,t,n=1,s=!1){if(e.kind==="shell"&&e.radius!==0)return cM(i,e,t,n);let{image:r,hit:o,color:a}=e,c=new Jt;c.position.copy(t),c.userData.studio=!i.isScene,i.add(c);let l=(e.big?1.9:1.36)*n,h=hn(c,r(27),a),u=hn(c,r(o[0]?.tex||1454),a),d=hn(c,r(22),a),f=hn(c,r(e.flash||803),Sr,Jn),m=hn(c,r(o[2]?.tex||576),Sr),_=hn(c,r(1466),a),x=[];for(let M=0;M<(e.big?12:7);M++){let b=M*2.39996+Math.random()*.4,v=hn(c,r(o[1]?.tex||636),Sr);x.push({sprite:v,angle:b,rate:.6+Math.random()*.74,z:Math.random()-.5})}let p=s?.19:$t.clamp(o[2]?.life||.36,.38,.55);return{group:c,life:p,dispose:()=>wr(c),draw(M){let b=Math.min(1,M/p),v=(1-b)*(s?.63:1),E=(.38+Math.sqrt(b))*l;un(h,6*E,.45*E,v*1.3,-.13),un(u,3.5*E,3.5*E,v*.77,b),un(f,1.44*E,1.44*E,v*.94,b*.5),un(_,2.25*E,2.25*E,v*v*1.55),un(m,2.15*E,2.15*E,v*v*1.58,-b*.72),un(d,3*E,3*E,v*v*1.42);for(let{sprite:A,angle:P,rate:U,z:S}of x){let T=(1-v*v)*U*l*1.44;A.position.set(T*Math.cos(P),T*Math.sin(P)-b*b*.63,S*T),un(A,.22*l,1.48*v*l,v*1.6,P-Math.PI*.5)}}}}function Q0(){let i=[];return{push(e){i.push({effect:e,age:0}),e.draw(0)},update(e){i=i.filter(t=>(t.age+=e,t.age>=t.effect.life?(t.effect.dispose(),!1):(t.effect.draw(t.age),!0)))},clear(){for(let{effect:e}of i)e.dispose();i=[]}}}function em(i){let e=[],t="";function n(){for(let c of e)c.flash.dispose(),c.bolt.dispose();e=[],t=""}let s=Ws(),r=Ws(),o=new B(0,0,1);function a(c,l,h,u,d,f){if(u<0||u>.29){n();return}(c!==t||h.length!==e.length)&&(n(),t=c,e=h.map(_=>({flash:ws(i,l,_),bolt:Tr(i,l)})));let m=u*(l.kind==="shell"?21:38);e.forEach((_,x)=>{let p=h[x];_.flash.group.position.copy(f[x]),_.flash.draw(u*1.38),s.copy(p).addScaledVector(o,Math.max(0,m-(l.rapid?1.8:4))),r.copy(p).addScaledVector(o,m+.05),_.bolt.draw(s,r,d,Math.min(1,(.29-u)*8))})}return{render:a,clear:n}}function Wh(i,e,t){let n=new Jt;i.add(n);let s=[[.82,1.04,14423451,.7],[.55,1.01,16726160,.34],[.96,1,16774398,.98]],r=e.swing,o=r?.duration||.3,a=r?.angle||1.24;for(let[c,l,h,u]of s){let d=new xi(c,l,42,1,-a,2*a),f=new Pt(d,new on({...Zd,side:tn,color:h,opacity:u,blending:c===.82?Jn:ti}));f.rotation.x=Math.PI/2,n.add(f)}return{life:o,dispose(){for(let c of n.children)c.geometry.dispose();wr(n)},draw(c){let l=c/o;n.position.copy(e.p),n.position.y+=r?.height??1.45*e.size,n.rotation.set(.17,(r?.heading??e.model.root.rotation.y)-Math.PI/2+(t?-1:1)*(l-.5)*.38,t?-.24:.24,"YXZ"),n.scale.setScalar((r?.reach??e.size*3.51)*(.86+.14*Math.sin(l*Math.PI))),n.children.forEach((h,u)=>h.material.opacity=s[u][3]*Math.sin(Math.PI*l))}}}var hM=new zs(1);function tm(i,e,t,n,s,r){let o=new Jt,a=new Pt(hM,new on({color:14347007}));a.scale.set(.16,.13,.42),o.add(a);let c=hn(o,r.image(22),r.color);c.position.z=-.35,i.add(o),o.position.copy(e),o.lookAt(e.clone().add(n));let l=s+.32;return{group:o,life:l,dispose:()=>wr(o),draw(h){let u=Math.min(1,h/s);o.position.lerpVectors(e,t,1-(1-u)**2);let d=Math.max(0,Math.min(1,h*18,(l-h)*6));o.scale.setScalar(d),un(c,.8,.8,1.3)}}}var rl={melee:"\u8FD1\u6218\u5FC5\u6740",ranged:"\u8FDC\u7A0B\u5FC5\u6740",area:"\u8303\u56F4\u5FC5\u6740"};function ol(i){let e=i?.range||800,t=i?.rounds>1||/map/i.test(i?.action||"")?"area":/dash/i.test(i?.action||"")||e<=800?"melee":"ranged",n=s=>$t.clamp((s||100)*.017,1.45,4.2);return{mode:t,range:e/100,shape:{width:n(i?.axisX),height:n(i?.axisY)},count:t==="area"?$t.clamp(i.rounds||21,2,32):1}}function nm({me:i,bot:e,aim:t,center:n,scene:s,camera:r,sample:o,localFx:a,blocked:c,pulse:l}){let h=i.u.card?.gear[3],u=ol(h),{mode:d,shape:f,range:m,count:_}=u,x=d==="melee",p=d==="area",M=n(i),b=(x?n(e):t.clone()).sub(M).normalize(),v=Math.atan2(b.x,b.z),E=h?.action||"atk0_dash03",{fx:A,clips:P}=i.model.asset,U={...A.profile(E,0,!0,"",h),kind:"heavy",family:"cannon",rapid:!1,big:!0,shape:f,size:i.size};U.color=U.color.clone().set(p?3725567:16750932);let S={...Oo(i.u.card?.gear[0],i.size),heading:v,duration:.4};S.angle=Math.min(1.15,S.angle),S.reach=Math.min(S.reach,m);let T=p?.145:0,I=p?.38:x?.08:.105,O=p?I+(_-1)*T:x?.42:I+m/62,F=x?null:Tr(s,U);F&&(F.group.visible=!1);let G=M.clone(),V=M.clone(),R=0,X=!1,z=0,se=(j,ve)=>{if(!c(j,ve))return!1;let Ee=0,Ue=1,Le=j.clone();for(let k=0;k<10;k++){let $=(Ee+Ue)/2;c(j,Le.lerpVectors(j,ve,$))?Ue=$:Ee=$}return ve.lerpVectors(j,ve,Ee),!0},pe=(j,ve)=>{P.has(j)&&i.model.change(j,$t.clamp(ve,0,.999))};return x?a.push(Wh(s,{p:i.p,size:i.size,swing:S},!1)):a.push(ws(s,U,M)),o(A.sound(E)||U.sound,.15),{mode:d,heading:v,duration:O,direction:b.clone().setY(0).normalize(),get time(){return R},get ticks(){return z},stride(j){if(!x)return 0;let ve=Ee=>$t.clamp((Ee-.035)/.27,0,1);return(ve(R+j)-ve(R))*Math.max(0,m-S.reach)},dispose(){F?.dispose()},update(j){if(R+=j,i.model.root.rotation.y=v,x)return pe(E,R/O),R>=I&&!e.protected&&Vh(i,e,S,v)&&!c(n(i),n(e))?"hit":R>=O?"miss":null;if(p&&R>I&&P.has(E.replace(/01$/,"02"))?pe(E.replace(/01$/,"02"),(R-I)/(O-I)):pe(E,R/(p?I:O)),R<I)return null;X||(X=!0,F.group.visible=!0,a.push(ws(s,U,M)));let ve=p?m:Math.min(m,(R-I)*62);V.copy(M).addScaledVector(b,ve);let Ee=se(G,V),Ue=e.protected?1/0:kh(G,V,e,f),Le=Number.isFinite(Ue)&&!c(M,n(e));if(!p){let k=M.clone().addScaledVector(b,Math.max(0,ve-3.8));return F.draw(k,V,r.position,1),Le?"hit":Ee||R>=O?(a.push(Ts(s,U,V,i.size)),"miss"):(G.copy(V),null)}for(F.draw(M,V,r.position,.67+.13*Math.cos(43*R));z<_&&R+1e-7>=I+z*T;)z++,Le&&e.hp>0&&!e.protected&&(l(z,_),(z%3===1||z===_)&&a.push(Ts(s,U,n(e),e.size*.64)));return z===_?"complete":null}}}var uM="#63f5ff",zo="#ffbf52",Jd="#ff8de1",Xh="#83ffc0",im="#cda4ff",dM={scatter:[zo,"M3 10h21l7 4v5l-7 4h-7l-5 7H5l5-8H3zm30 1h5v11h-5z","M42 7l13-6 4 3-13 6zm0 7h20v5H42zm0 11 4-3 13 6-4 3z"],saber:[Jd,"M4 25 17 17l4 6-14 8H3zm10-11 4-2 9 14-4 2z","M21 14 50 1h11l-8 8-28 11z","M24 15 56 3 26 18z"],twin:[Jd,"M5 26 17 17l4 5-11 9H5zm8-13 4-2 10 13-4 2zM41 18l12 8 1 5h-5l-12-9zm-5 6 10-13 4 2-10 13z","M20 14 42 1h11l-8 8-21 11zm16-3 15-8-9 8-6 3zM24 11 10 1h10l10 6zm13 5 4-3 2 2-4 5z","M23 15 47 3 25 18zM13 3l13 6-2 1z"],fist:[Jd,"M16 15V6l4-3 4 3v9zm10 0V3l4-2 4 2v12zm10 0V6l4-2 4 2v9zm10 0V8l4-1 3 3v5zm-28 2h22l-4 5H25v2h13l5-7h10l-5 9-5 5H25l-7-6z","M9 13h5v9H9zm-5 2h3v5H4zm20 12h20l-2 4H26z"],beam:[uM,"M3 10h12l4-4h15l5 4h7v9H32l-5 4h-7l-3 7h-7l4-11H9l-6 4zM22 1h12v3H22zm26 7h5v13h-5z","M54 12h10v5H54zM17 12h19v4H17zM4 7h10v2H4z","M18 13h15v2H18zm36 1h10v1H54z"],heavy:[im,"M3 7h13l4-5h24l6 6v15l-5 4H26l-5-5h-7l-5 6H3l4-9H3zm49-2h6v20h-6z","M10 10h31v5H10zm20 8h11v5H30zm30-9h4v12h-4z","M15 11h22v2H15z"],rail:[zo,"M4 9h8l5-6h14v10H15v6h16v10H17l-5-6H4zm30-6h18v4H34zm0 22h18v4H34zM55 1h5v11h-5zm0 19h5v11h-5z","M21 8h33v5H21zm0 11h33v5H21zM2 14h10v4H2z","M29 9h21v2H29zm0 12h21v2H29z"],rapid:[zo,"M13 10h17l6-3h9v6h12v6H45v6h-9l-6-3H13zM7 10h4v12H7z","M4 1h22v5H4zm32 0h15l6 3-6 2H36zM4 26h22v5H4zm32 0h15l6 3-6 2H36zM59 11h4v10h-4z"],rocket:[zo,"M13 17 23 6l10 1 11-4 17 2-11 12-13 5-7 9-14-2 7-5-4-10zm1 3 4 6-5 2-3-5z","M43 4l18 1-12 12zM2 25l9-5-2 6-8 4zM3 17l14-5-4 5z"],shell:[zo,"M14 11h28l7 2 11 8-12 5H14zM7 10h5v17H7z","M41 11l9 2 10 8-12 5h-7zM4 3h24v4H4zm28 0h8v4h-8zM1 15h4v7H1z"],pods:[im,"M31 3 39 0l-4 8-16 15-9 1 4-8zM45 9l10-4-3 9-16 14-10 2 4-8z","M12 7h12l-9 6H4zM48 20h13L48 30h-9zM5 25h6l-8 6z"],repair:[Xh,"M27 1h10v10h10v10H37v10H27V21H17V11h10z","M6 7h8v4H9v10h5v4H6zm52 0v18h-8v-4h5V11h-5V7z"],enhance:[Xh,"M13 15 32 1l19 14H40l-8-6-8 6z","M13 30l19-14 19 14H40l-8-6-8 6z"],dash:[Xh,"M15 2h10l13 14-13 14H15l13-14zm18 0h10l13 14-13 14H33l13-14z","M2 7h13l3 4H2zm0 13h16l-3 4H2z"],cloak:[Xh,"M5 16Q22-3 44 7L39 11Q24 6 12 16l10 6-4 4zM59 16Q42 35 20 25l5-4q15 5 27-5l-10-6 4-4z","M46 0h8L18 32h-8z"],special:[zo,"M32 0l5 10 14-5-8 11 8 11-14-5-5 10-5-10-14 5 8-11-8-11 14 5z","M2 14h15v4H2zm45 0h15v4H47z","M32 9l6 7-6 7-6-7z"]};function al(i,e,t){if(e===3)return"special";let n=i?.name||"";return i?.power===0?/修理/.test(n)?"repair":/增幅/.test(n)?"enhance":/突进/.test(n)?"dash":"cloak":i?.type===1||!i&&(t==="melee"||!t&&e===0)?/二刀|双刀|双剑|二剑|双刃|二把|双手剑/.test(n)?"twin":/格斗|拳|踢|撞击|爪|冲撞|体术/.test(n)?"fist":"saber":ss(i)==="scatter"?"scatter":ss(i)==="cannon"?"heavy":/磁轨|电磁加农|电磁炮|轨道炮/.test(n)?"rail":/导弹|飛彈|飞弹|火箭|火箭筒|榴弹/.test(n)?"rocket":/浮游|龙骑兵|无线式|线控/.test(n)?"pods":i?.type===2||!i&&["rapid","shell"].includes(t)?t==="rapid"||/机枪|火神炮|加特林|格林炮|机关炮|速射|机炮|机铳/.test(n)?"rapid":"shell":i?"beam":t==="heavy"||/加农|粒子炮|重炮|光束炮|高出力|高能量炮|发射器|破坏炮|最大出力/.test(n)?"heavy":"beam"}function ll(i,e){if(i.dataset.icon===e)return;let[t,n,s,r]=dM[e];i.dataset.icon=e,i.style.setProperty("--accent",t),i.innerHTML='<svg aria-hidden="true" viewBox="0 0 64 32" fill="currentColor"><path d="'+n+'"/><path fill="var(--accent)" d="'+s+'"/>'+(r?'<path fill="var(--core,#fff)" d="'+r+'"/>':"")+"</svg>"}var Qe=i=>document.querySelector(i),sm="orbitRush.collection.v1";function rm(i,e,{apply:t,portrait:n,beep:s,home:r}){let o=Qe("#collection"),a=Array.from(new Set(i.pilots.filter(k=>i.catalog?.has(k))));if(!e.every(k=>a.includes(k)))return null;let c=new Set(a),l,h=!1;try{l=JSON.parse(localStorage.getItem(sm)||"{}")||{}}catch{l={}}let u=new Set([...e,"baixue1",...Array.isArray(l.owned)?l.owned:[]].filter(k=>c.has(k))),d=Array.isArray(l.team)&&l.team.length===3&&new Set(l.team).size===3&&l.team.every(k=>u.has(k))?l.team:[...e],f=Number.isInteger(l.tickets)&&l.tickets>=0?l.tickets:12,m=Array.isArray(l.recent)?l.recent.filter(k=>u.has(k)).slice(0,5):[],_=Math.max(0,Math.min(2,Number(l.selected)||0))|0,x=_,p=[...d],M=!1,b=!1,v=()=>{try{localStorage.setItem(sm,JSON.stringify({team:d,owned:[...u],tickets:f,recent:m,selected:_})),h=!1}catch{h=!0}},E=k=>i.catalog.get(k),A=new Map,P=new Set,U=!1,S=!0;async function T(){if(!U){for(U=!0;P.size&&o.open&&S&&!M;){let k=P.values().next().value;if(P.delete(k),!A.has(k))try{let $=await n(k);if(A.set(k,$),S)for(let ue of o.querySelectorAll("img"))ue.dataset.unit===k&&(ue.src=$)}catch{}}U=!1}}let I=new IntersectionObserver(k=>{for(let $ of k)if($.isIntersecting){let ue=$.target.dataset.unit;A.has(ue)||P.add(ue),I.unobserve($.target)}T()},{root:o});function O(k,$=-1){let ue=E(k),de=document.createElement("button");de.type="button",de.className="unitTile",de.dataset.unit=k,de.dataset.rank=ue.rank,de.innerHTML='<img alt=""><strong></strong><b></b><small></small><em></em>';let be=de.querySelector("img");be.dataset.unit=k,A.has(k)?be.src=A.get(k):I.observe(be),de.querySelector("strong").textContent=ue.rank,de.querySelector("b").textContent=ue.title||k,de.querySelector("small").textContent=k.toUpperCase();let Ne=p.indexOf(k);return de.querySelector("em").textContent=$>=0?"0"+($+1):Ne>=0?"\u5DF2\u5165\u961F":m.includes(k)?"NEW":"",de.title=(ue.title||k)+"\u3000\u8010\u4E45 "+ue.hp+"\u3000"+ue.gear.filter(Boolean).map(Ze=>Ze.name).join(" / "),$>=0&&de.setAttribute("aria-pressed",$===x),de.onclick=()=>{M||($>=0?x=$:(Ne>=0&&(p[Ne]=p[x]),p[x]=k,b&&(Qe("#findUnit").value="",Qe("#rankFilter").value="")),s(),Ee(!1))},de}function F(){let k=Qe("#findUnit").value.toLowerCase().trim(),$=Qe("#rankFilter").value,ue=[...u].reverse().filter(de=>(!$||E(de).rank===$)&&(de+" "+E(de).title).toLowerCase().includes(k));Qe("#album").replaceChildren(...ue.map(de=>O(de))),ue.length||(Qe("#album").textContent="\u6CA1\u6709\u5339\u914D\u7684\u673A\u4F53")}let G=0,V=0,R="",X=!1,z=[a,a.filter(k=>E(k).other),a.filter(k=>E(k).gear.slice(0,3).some($=>$?.stagger>=1e3))],se=k=>({S:6,A:4,B:3,C:2})[E(k).rank]||3;function pe(){let k=Qe("#shopQuery").value.toLowerCase().trim(),$=Qe("#shopRank").value,ue=a.filter(Q=>(!$||E(Q).rank===$)&&(Q+" "+E(Q).title).toLowerCase().includes(k)),de=Math.ceil(ue.length/5);V=Math.max(0,Math.min(V,de-1));let be=ue.slice(V*5,V*5+5);if(be.includes(R)||(R=be.find(Q=>!u.has(Q))||be[0]),Qe("#prevShop").disabled=!V,Qe("#nextShop").disabled=V+1>=de,Qe("#storeCount").textContent=de?V+1+" / "+de+"\u3000\u5171 "+ue.length+" \u53F0":"\u6CA1\u6709\u5339\u914D\u7684\u673A\u4F53",Qe(".storeDisplay").hidden=!R,Qe("#offers").replaceChildren(...be.map(Q=>{let y=O(Q);return y.setAttribute("aria-pressed",R===Q),y.querySelector("em").textContent=u.has(Q)?"\u5DF2\u62E5\u6709":se(Q)+" \u5238",y.onclick=()=>{R=Q,X=!1,Ee("shop")},y})),!R)return;let Ne=E(R),Ze=se(R),D=u.has(R),ee=document.createElement("img");ee.alt="",ee.dataset.unit=R,A.has(R)?ee.src=A.get(R):I.observe(ee),Qe("#highlight").replaceChildren(ee),Qe("#offerCode").textContent=Ne.rank+"  RANK\u3000/\u3000"+R.toUpperCase(),Qe("#offerName").textContent=Ne.title,Qe("#offerInfo").textContent="\u8010\u4E45 "+Ne.hp+"\u3000\u653B\u51FB "+Ne.attack+"\u3000\u9632\u5FA1 "+Ne.defense+"\u3000"+(Ne.other?"\u53EF\u53D8\u5F62":"")+`
`+Ne.passives.map(Q=>Q.name).join(" \xB7 ");let J=Qe("#redeem");J.disabled=!D&&Ze>f,J.textContent=D?"\u52A0\u5165\u5F53\u524D\u673A\u4F4D":X?"\u786E\u8BA4\u5151\u6362\u3000\u2212"+Ze+" \u5238":Ze>f?"\u5238\u4E0D\u8DB3\u3000\u9700 "+Ze+" \u5F20":"\u5151\u6362\u3000\xD7"+Ze+" \u5238",Qe("#statusMsg").textContent=D?"\u5DF2\u6536\u85CF":X?"\u518D\u6B21\u70B9\u51FB\u786E\u8BA4\uFF0C\u4F7F\u7528\u672C\u5730\u626D\u86CB\u5238\u3002":"\u4EC5\u4F7F\u7528\u5BF9\u6218\u83B7\u5F97\u7684\u672C\u5730\u626D\u86CB\u5238\u3002",J.onclick=()=>{if(!M){if(u.has(R)){let Q=p.indexOf(R);Q>=0&&(p[Q]=p[x]),p[x]=R,Qe("#findUnit").value=Qe("#rankFilter").value="",Ee(!1);return}if(!(f<Ze)){if(!X){X=!0,pe();return}f-=Ze,u.add(R),m=[R],v(),X=!1,s(450,.32,1140),Ee("shop")}}}}function j(k){V=k?V+k:0,X=!1,R="",Ee("shop")}Qe("#prevShop").onclick=()=>j(-1),Qe("#nextShop").onclick=()=>j(1),Qe("#shopRank").onchange=Qe("#shopQuery").oninput=()=>j(0),Qe("#storeTab").onclick=()=>{X=!1,Ee("shop")};let ve=[...document.querySelectorAll(".pools button")];ve.forEach((k,$)=>k.onclick=()=>{G=$,Ee(!0)});function Ee(k){let $=k==="shop";if(b=k,$||(X=!1),I.disconnect(),P.clear(),Qe("#roomTitle").textContent=$?"\u673A\u4F53\u5546\u57CE":k?"\u626D\u86CB\u673A":"\u6211\u7684\u623F\u95F4",Qe("#owned").textContent="\u6536\u85CF\u3000"+u.size+" / "+a.length,Qe("#tickets").textContent=f,Qe("#roomView").hidden=k,Qe("#drawView").hidden=!k||$,Qe("#storeView").hidden=!$,Qe("#storeTab").setAttribute("aria-pressed",$),Qe("#myTab").setAttribute("aria-pressed",!k),Qe("#drawTab").setAttribute("aria-pressed",k===!0),$)pe();else if(k){ve.forEach((de,be)=>de.setAttribute("aria-pressed",be===G)),Qe(".drawInfo h3").textContent=["\u5168\u673A\u5E93\u8865\u7ED9","\u53EF\u53D8\u5F62\u673A\u4F53","\u5F3A\u5236\u5012\u5730\u6B66\u88C5"][G];let ue=z[G].filter(de=>!u.has(de)).length;Qe("#poolInfo").textContent=ue?"\u5269\u4F59 "+ue+" \u53F0\uFF0C\u6BCF\u53F0\u7B49\u6982\u7387\u3002":"\u672C\u671F\u673A\u4F53\u5DF2\u5168\u90E8\u6536\u96C6\u3002",Qe("#drawOne").disabled=!f||!ue,Qe("#drawFive").disabled=f<5||ue<5,Qe("#drawResults").replaceChildren(...m.map(de=>O(de))),Qe("#newLabel").textContent=m.length?"\u6700\u8FD1\u83B7\u5F97":"\u521D\u59CB\u8D60\u9001",m.length||Qe("#drawResults").replaceChildren(...[...u].slice(0,4).map(de=>O(de)))}else Qe("#lineup").replaceChildren(...p.map((ue,de)=>O(ue,de))),Qe("#roomNote").textContent=h?"\u65E0\u6CD5\u5199\u5165\u672C\u673A\uFF0C\u53EA\u4FDD\u7559\u672C\u6B21\u8FDB\u5EA6":"\u5F53\u524D\u51FA\u51FB\u3000"+E(p[x]).title,F();h&&(Qe("#owned").textContent="\u4EC5\u672C\u6B21\u6709\u6548")}function Ue(k){let $=z[G].filter(de=>!u.has(de));if(f<k||$.length<k||M)return;m=[];for(let de=0;de<k;de++){let[be]=$.splice(Math.floor(Math.random()*$.length),1);u.add(be),m.push(be)}f-=k,v(),Ee(!0),s(310,.27,980);let ue=Qe(".machine");ue.classList.remove("drawing"),ue.offsetWidth,ue.classList.add("drawing"),Qe("#drawResults").scrollIntoView({block:"nearest"})}function Le(k){Qe("#go").disabled||M||(p=[...d],x=_,Qe("#findUnit").value=Qe("#rankFilter").value="",r(),o.showModal(),Ee(k),o.scrollTop=0)}return Qe("#roomOpen").hidden=Qe("#drawOpen").hidden=!1,Qe("#roomOpen").onclick=()=>Le(!1),Qe("#drawOpen").onclick=()=>Le(!0),Qe("#myTab").onclick=()=>Ee(!1),Qe("#drawTab").onclick=()=>Ee(!0),Qe("#drawOne").onclick=()=>Ue(1),Qe("#drawFive").onclick=()=>Ue(5),Qe("#findUnit").oninput=Qe("#rankFilter").onchange=F,Qe("#roomClose").onclick=()=>o.close(),o.oncancel=k=>{M&&k.preventDefault()},o.onclose=()=>{P.clear(),I.disconnect()},Qe("#saveTeam").onclick=async()=>{if(!M){M=!0,o.querySelectorAll("button,input,select").forEach(k=>k.disabled=!0),Qe("#roomNote").textContent="\u6B63\u5728\u88C5\u914D\u673A\u4F53\u2026";try{await t(p,x),d=[...p],_=x,v(),o.close(),s()}catch(k){Qe("#roomNote").textContent="\u88C5\u914D\u5931\u8D25\uFF0C\u5DF2\u4FDD\u7559\u539F\u5C0F\u961F\u3002"+k.message}finally{M=!1,o.querySelectorAll("button,input,select").forEach(k=>k.disabled=!1),T()}}},{get team(){return[...d]},get selected(){return _},reward(k){let $=k?2:1;return f+=$,v(),$},dispose(){S=!1,P.clear(),I.disconnect()}}}function qh(i){if(!i?.power)return 0;let e=i.name||"";if(i.type!==2&&!(i.type===0&&/导弹|核弹|火箭|榴弹/.test(e))||/回旋|飞斧|投掷|锚|飞刀|剑气|光束军刀|浮游剑|钩爪|火神炮|机枪|机炮|机关炮|加特林|格林炮/.test(e)&&!/爆破|榴弹|火箭炮|磁轨炮/.test(e))return 0;let t=Number.isFinite(i.extentA)&&i.extentA>=15&&i.extentA<=600?i.extentA:0;return t?Math.min(5.8,Math.max(1.45,t/40)):/火箭炮|火箭弹|飞弹|导弹|手雷|榴弹|爆破|磁轨炮|电磁炮|电磁加农/.test(e)?2.25:0}function om(i){let e=i?.flightHint;return e>=15&&e<=240?Math.min(60,15+.25*e):45}function am(i,e,t,n,s,r=.7){if(t.hp<=0||t.protected||t.down)return 0;if(n)return 1;if(!e)return 0;let o=t.p.clone();o.y+=Math.max(.5*t.size,Math.min(2.8*t.size,i.y-t.p.y));let a=i.distanceTo(o);if(a>=e||(o.y=t.p.y+1.56*t.size,s(i,o)))return 0;let c=a/e,l=Math.max(.22,Math.min(.88,r));return c<l?.88-.42*c/l:.46*(1-c)/(1-l)}function lm(i,e){if(!e)return"infinite";if(!i)return"empty";let t=i/e;return t<=.25?"low":t<=.5?"mid":"high"}function cl(i,e,t){let n=0,s=1;for(let[r,o,a]of[["x",t.x,t.w],["z",t.z,t.d],["y",t.h/2,t.h]]){let c=e[r]-i[r];if(Math.abs(c)<1e-5){if(Math.abs(i[r]-o)>a/2)return!1;continue}let l=(o-a/2-i[r])/c,h=(o+a/2-i[r])/c;if(n=Math.max(n,Math.min(l,h)),s=Math.min(s,Math.max(l,h)),s<n)return!1}return!0}var fM=new TextDecoder("utf-16le"),an=(i,e,t)=>Number.isFinite(i)?Math.min(t,Math.max(e,i)):e,Er=(i,e,t=100)=>fM.decode(i.subarray(e,e+t)).split("\0")[0].replace(/[\r\n]+/g," ").trim(),Pn=(i,e)=>i[e]+256*i[e+1],Es=(i,e)=>Pn(i,e)+65536*Pn(i,e+2),pM=(i,e)=>Pn(i,e)<<16>>16,ko=(i,e)=>new DataView(i.buffer,i.byteOffset,i.length).getFloat32(e,!0);function mM(i){let e=new Uint32Array(65536),t=new Uint8Array(256);for(let n=270;n<i.length;n++){let s=(n-270&255)*256;++e[s+i[n]]>e[s+t[s/256]]&&(t[s/256]=i[n])}return t}function $d(i,e,t,n){let s=Math.ceil(e/256)*256,r=Es(i,6);if(i[0]!==249||i[1]!==248||Es(i,2)!==e||i.length!==270+r*s||i[14]!==165)throw Error("\u6570\u636E\u8868\u7248\u672C\u4E0D\u5339\u914D");let o=new Map,a=new Uint8Array(e);for(let c=270;c<i.length;c+=s){for(let u=0;u<e;u++)a[u]=i[c+(u^165)]^t[(u^165)&255];let l=Es(a,0),h=n(a);h&&o.set(l,{id:l,...h})}return o}function gM(i){let e=t=>Er(i,t,60).toLowerCase();return{name:Er(i,5),type:i[107],power:Es(i,108),range:Es(i,114),flightHint:Pn(i,112),axisX:ko(i,148),axisY:ko(i,152),extentA:ko(i,156),extentB:ko(i,160),factor:ko(i,118),magazine:i[123]===1,rounds:Pn(i,124),refillFrames:Pn(i,126),intervalFrames:Pn(i,130),stagger:Pn(i,137),lastStagger:Pn(i,139),trace:e(164),hit:e(224),sound:e(288),body:e(348),action:e(613)}}function xM(i){let e=Er(i,5),t=Er(i,481,300),n=o=>an(pM(i,o),-100,400),s=o=>an(ko(i,o),0,3),r=i[105]===2?an(Pn(i,106),1,100):Number(t.match(/(\d+)%\s*以下/)?.[1]||100);return{name:e,desc:t,effect:Er(i,308,60).toLowerCase(),badge:Pn(i,376),spRate:/SP/i.test(t)?an(Pn(i,228)/100,0,2):0,hp:r,move:n(208),boost:n(210),agility:n(214),fuel:n(220),attack:n(222),defense:n(224),lock:an(Pn(i,226),0,5e3),beam:s(258),solid:s(262),resist:s(278),recovery:s(216),reload:[s(238),s(242),s(246)],flags:Pn(i,302)}}async function cm(i){let e=await i.read("gdrs\\0237.gdt"),t=mM(e),n=$d(await i.read("gdrs\\0238.gdt"),1871,t,gM),s=$d(await i.read("gdrs\\0253.gdt"),882,t,xM),r=new Set(i.names),o=$d(e,4976,t,c=>{let l=Er(c,612,60).toLowerCase().match(/^mdrs\\([\w.-]+)\.mod$/)?.[1],h=Es(c,321);if(!(!r.has(l)||h<3e3||h>1e5))return{code:l,title:Er(c,5),nextId:Es(c,316),rank:["","C","B","A","S"][c[308]],hp:h,attack:Pn(c,556),defense:Pn(c,558),mobility:c[542],boostStat:c[543],response:c[545],thrustStat:Pn(c,548),lockRange:Pn(c,573),passives:[575,579].map(u=>s.get(Es(c,u))).filter(Boolean),gear:[585,589,593,597].map(u=>n.get(Es(c,u)))}}),a=new Map;for(let c of o.values())a.has(c.code)||a.set(c.code,c);for(let c of o.values()){let l=o.get(c.nextId);l&&l.code!==c.code&&(c.other=l.code,c.reversible=l.nextId===c.id)}if(a.byId=o,!a.size)throw Error("\u672A\u627E\u5230\u5339\u914D\u7684\u6570\u636E");return a}function Yh(i,e){let[t,n,s,r]=i.gear,o=(h,u)=>h?.power>1&&h.power<=3e4?h.power:u,a=h=>h?.power<150?8:h?.power<400?4:h?.power<800?2:1,c=an(i.attack/130,.76,1.3),l=(h,u)=>Math.round(an(o(h,u)*(h?.type===1?1:a(h))*c,h?.type===1?1:240,3400));return{...e,card:i,hp:i.hp,role:(i.rank||"MS")+" \u7EA7",desc:i.title,speed:an(i.mobility/8,7,12.5),boost:Math.round(an(100+((i.boostStat||45)-45)*.65,80,135)),thrust:an((i.thrustStat||20)/20,.82,1.18),response:an((i.response||55)/55,.75,1.3),lockRange:an((i.lockRange||3800)/100,8,60),first:l(t,1100),damage:l(n,1100),aux:l(s,1450),melee:l(t,1100),skill:Math.round(an(o(r,5500),3e3,7800)),rate:an((n?.power||1050)/3400,.21,.64),reach:Math.round(an((n?.range||2800)/100,16,80))}}function hl(i,e,t=101,n=0,s=!1){let r=[];return i.id!==70020&&n<(e+1)*100/3&&r.push("SP "+(e+1)+"\u683C"),(i.id===70020||i.id===70324)&&!s&&r.push("\u6700\u540E\u51FA\u51FB"),i.hp<100&&t>i.hp&&r.push("HP\u2264"+i.hp+"%"),r.join(" \xB7 ")}function Kd(i,e,t=0,n=!1){let s={speed:1,boost:1,charge:1,spGain:1,fuel:1,damage:1,melee:1,special:1,aux:1,armor:1,beam:1,solid:1,short:1,long:1,mid:1,rate:1,range:1,reload:[1,1,1],active:[]};if(!i)return s;s.armor=an(130/i.defense,.84,1.17);for(let[r,o]of i.passives.entries()){if(e<=0||e>i.hp||hl(o,r,e*100/i.hp,t,n))continue;s.active.push(o);let a=o.desc;if(/SP/i.test(a)&&/积蓄|蓄积|储蓄|积累|蓄能/.test(a)&&(s.spGain*=o.spRate||1.3),s.speed+=(o.move+o.agility*.45)/100,s.boost+=o.boost/100,s.damage+=o.attack/100,s.armor*=1-an(o.defense/100+o.resist,-.35,.6),s.beam*=1-an(o.beam,0,.85),s.solid*=1-an(o.solid,0,.85),s.range+=o.lock/1e4,/机动|移动速度/.test(a)&&!o.agility&&!o.move&&(s.speed+=.11),/弹药|装填|回弹/.test(a))for(let c=0;c<3;c++)(!/[123]号/.test(a)||a.includes(c+1+"\u53F7"))&&(s.reload[c]*=1+an(o.reload[c]||.22,0,.75));if(o.fuel?s.fuel+=an(o.fuel/100,-.35,1):/推进槽|气槽容量|推进燃料增加|气槽提升|附加燃料/.test(a+o.name)&&(s.fuel+=.2),/回气|气槽恢|气槽回|推进恢复|推进力恢复/.test(a)&&(s.charge+=an(o.recovery||.35,.25,1)),/不消耗|无限推进|无限气槽|燃料消耗为[0零]/.test(a)&&(s.free=!0,s.freeLift=!/平推/.test(a)),/攻击速度|攻速/.test(a)&&(s.rate+=/大幅/.test(a)?.28:.14),/最大化|会心/.test(a)&&(s.damage+=.15),/雷达|显示所有敌军位置/.test(a)&&(s.radar=!0),/追加伤害|附加.*伤害|近距离攻击.*伤害/.test(a)&&(s.melee+=.27),/必杀.*(上升|提升|增加)/.test(a)&&(s.special+=.18),/近距离.*防御/.test(a)&&(s.short*=.76),/中距离.*(防御|伤害减少)/.test(a)&&(s.mid*=.76),/远距离.*防御/.test(a)&&(s.long*=.76),/受到.*伤害.*(降低|减少)/.test(a)&&!o.resist&&(s.armor*=.85),/浮游炮|武器强化|性能提升|无限弹药/.test(a)&&(s.aux+=.18),/射程/.test(a)&&(s.range+=.12),o.id===70031&&(s.jam=!0),o.id===70138&&(s.phase=!0,s.range+=.15),o.id===70019&&(s.cleanse=!0),o.id===70020&&(s.lastStand=!0),/无限弹药/.test(o.name)){let c=o.name.includes("3\u53F7")?2:1;s.reload[c]*=1.6}}return s}function jd(i,e){let t=i?i.type===1:e===0,n=an(i?.rounds||0,0,300),s=t?.43:an((i?.intervalFrames||(e===1?22:42))/60,.12,3),r=i?.power===0?/修理/.test(i.name)?"\u4FEE\u7406":/增幅/.test(i.name)?"\u589E\u5E45":/突进/.test(i.name)?"\u7A81\u8FDB":"\u9690\u8EAB":null,o=e===3||["scatter","pods"].includes(ss(i))?0:qh(i);return{radius:o,shellSpeed:o?om(i):0,utility:r,melee:t,cap:n,delay:s,full:!!i?.magazine,refill:n?an((i.refillFrames||180)/60,.2,45):0,stagger:an(i?.stagger??(t?200:0),0,1e3)}}function Qd(i){return[0,1,2].map(e=>{let t=jd(i?.gear[e],e);return{...t,ammo:t.cap,cd:0,timer:0,cycle:0}})}function Ar(i){return i.cd<=0&&(!i.cap||i.ammo>0)}function Cr(i,e=1){i.cycle=i.cd=i.delay/e,i.cap&&--i.ammo<i.cap&&!i.timer&&(!i.full||!i.ammo)&&(i.timer=i.refill)}function ef(i,e){i.rack.forEach((t,n)=>{t.cd=Math.max(0,t.cd-e),!(t.timer<=0)&&(t.timer=Math.max(0,t.timer-e*i.mods.reload[n]),t.timer<=0&&(t.ammo=t.full?t.cap:Math.min(t.cap,t.ammo+1),t.ammo<t.cap&&(t.timer=t.refill)))})}function tf(i,e,t,n,s=!0){if(!s||e<=0)return;let r=i.u.card?.hp?i.u.hp:i.u.hp||1200,o=Math.min(1,e/r)*(t?94:80);i.sp=Math.min(100,i.sp+o*(t?i.mods.spGain:1)+(n?t?20:12:0))}var hm=["ij26","ij25","ij24","ij23","ij22","ij21","ijmoxie2","bbts1","moqiuli1","bbts92","bbts91","moon2","moon1","simayishazhabi2","tr1g","wst01","xiayayingwu1","leitingfa781","12837","ffziyou2","chuanshuo2","chuanshuo","fszy4","fszy3","fszy1","sbani1","gutie4","gutie3","gutie1","mina1","aodexiusi1","klx02","wmntd1","00rdjr","xunlei2","xunlei1","bbts81","tuxing6","arbani2","arbani1","sswmntd1","scangbai1","cangbai2","cangbai1","shandian3","shandian1","tanglang2p","hexin71","hexin21","hsjmg2","hsjmg1","meisa1","shbl1","baixue2","baixue1","vidar2","yuanshi1","atls2","atls1","bani1","yflty1","tr5ms","jd02","bbts4","ze02","wz03","qx01","pm01","kexi1","bbts3","13571","13570","12628","12372","16069","13138","13137","10307","13183","12919","14528","14465","11980","5462","11384","5520","6837","6832","6594","6593","6769","6589","6705","6662","6661","6551","6558","6627","6564","6549","6480","6408","6707","6860","6849","6836","6835","6582","6473","6153","6415","6317","6266","6186","6171","5561","5114","4687","4735","6179","6524","5427","5316","4465","4955","4278","4977","6119","6122","6117","6116","5530","5632","5312","5302","3239","6424","5403","5992","5907","6329","4050","5451","5413","5919","5909","5787","4079","5596","5595","5238","5237","5346","5364","5290","4822","4629","3537","5240","5239","3611","4076","3905","4796","4829g","4828","4817","4674","3920","4635","4490","4508","4073","3994","4040","4188","3706","3812","4043","4051","3999","3543","3540","3630","3604","3613","3626","3731","3551","3565","3544","3492","3445","3465","3129","3046","2984","2919","5243","5244","2962","5110","5134","2987","5109","4382","2972","4338","6619","5285","5360","6205","5141","5155","2968","4354","2966","2823","2625","2674","2635","5886","5603","4941","5020","4195","4189","2798","2729","2716","6788","4978","5551","5550","4019","4009","4057","3485","3442","3335","3220","3146","2372","2361","2639","2628","2222","2208","2218","2179","2227","2001","2184","2183","2142","1980","2221","1922","1912","1909","0806","0710","3439","4470","3349","4984","4469","4339","4316","4265","3440","3431","3429","3412","3215","3060","2805","1982","1849","1225","1247","0307","0306","0994","4330","6648","5849","6485","6258","5989","6319","6250","5985","6111","3137","5485","5524","3662","5689","5486","5515","3284","2250","3657","4048","4287","4356","4263","3652","3655","3593","3270","2837","2550","1999","2201","2079","2002","2028","2015","2016","2216","1756","1918","1140","0915","0305","0791","0556","5168","5230","5187","1770","3513","2785","2052","2011","1998","1984","1766","1924","1735","2104","1196","1290","1127","5197","5732","4528g","3382","2989","1974","2422","1973","2279","1985","1987","1732","5459","5613","5481","5738","3482","3434","3152","2421","2368","1958","2148","1972","2010","1926","1393","6091","6063","5419","5252","5476","5428","6658","5560","5549","5209","5338","5217","4638","4346","3056","3047","2376","2255","2190","2150","1876","1874","1855","1716","1397","1395","1384","4821","0324","1375","0221","6834","6816","5429","6803","6743","6129","6755","6716","6752","6484","6566","6565","6517","6545","5522","6540","6378","6269","6197","6023","6028","5912","5911","5573","5448","5254","4862","4919","4701","4448","3834","4360","3824","3570","3569","3478","3462","3451","3387","3159","3058","2833","2787","2780","2185g","2296","2297","1802","1773","1829","1715","1814","1622","1316","1381","1374","0308","0290","0223","0226","0264","0248","0317","0262"];var ul=["fszy1","fengling1","kexi1"],Zh=[ul,["mina1","del1","pyzaku1"],["byl2","wmntd1","bbts1"],["vidar1","gutie1","meisa1"],["baixue1","shandian1","ij21"]];function um(i){let e=new Set(i.names),t=Zh.flat(),n=hm.filter(s=>e.has(s)&&i.catalog?.has(s)&&!t.includes(s));return[...t.filter(s=>e.has(s)),...n]}function dm(i,e,t){let{u:n,name:s,v:r}=t,o=e+256,a={lights:[],jets:[],audio:[],fire:[]};if(i[o]!==1)return a;try{let c=n(o+1);if(c>256)return a;o+=5;let l=[];for(let u=0;u<c;u++,o+=68)l.push(s(o+4,64));let h=n(o);if(h>1024)return a;o+=4;for(let u=0;u<h;u++){let d=r.getInt32(o,!0),f=n(o+4);if(o+=8,f>2048||o+f*172>i.length)break;for(let m=0;m<f;m++,o+=172){if(d<0||d>24e3)continue;let _=n(o+4),x=r.getFloat32(o+8,!0),p=l[x];if(_===12&&x===1&&a.fire.push(d),_===11&&/^sdrs\\[\w.-]+\.zsd$/.test(p)&&a.audio.push({frame:d,path:p}),_===6&&/^fxrs\\[\w.-]+\.zfx$/.test(p)){let M=s(o+44,128);/^(booster|boost|jet)/.test(M)?a.jets.push({frame:d,bone:M,path:p}):a.lights.push({frame:d,bone:M,path:p})}}}}catch{}return a}var bn=i=>"fxrs\\"+String(i).padStart(4,"0")+".zfx",Gt=i=>"txrs\\"+String(i).padStart(4,"0")+".txr",Jh=i=>"sdrs\\"+String(i).padStart(4,"0")+".zsd",Y2=$t.clamp;function _M(i){if(String.fromCharCode(...i.slice(0,9))!=="ZOAEFFECT"||i.length<117||i.length>512*1024)return[];let e=new TextDecoder("latin1").decode(i),t=new DataView(i.buffer,i.byteOffset,i.length),n=[];for(let s of e.matchAll(/([a-z0-9_-]{1,25}\.txr)\x00/gi)){let r=s.index;if(r<117||r+298>i.length)continue;let o=(c,l,h,u)=>{let d=t.getFloat32(r+c,!0);return Number.isFinite(d)&&d>=l&&d<=h?d:u},a=new qe(...[266,274,282].map(c=>o(c,0,1,1)));if(n.push({tex:"txrs\\"+s[1].toLowerCase(),size:o(226,.01,4,.4),life:o(102,20,4e3,230)*.001,color:a}),n.length>=16)break}return n}async function yM(i){let e=[];try{let t=await i.read("gdrs\\0035.gdt");if(new DataView(t.buffer).getUint32(0,!0)!==1857)return e;let s=r=>new TextDecoder("utf-16le").decode(t.subarray(r,r+60)).split("\0")[0].toLowerCase();for(let r=12;r+1857<=t.length;r+=1857){let o=s(r+256),a=s(r+316),c=s(r+380),l=s(r+1447),h=s(r+440);/^fxrs\\\d+\.zfx$/.test(a)&&e.push({trace:o,hit:a,impact:c,spark:l,body:h})}}catch{}return e}async function fm(i,e,t,n,s){let r=new Map,o=new Map,a=new Map,c=await(i.fxTable??(i.fxTable=yM(i)));function l(R,X,z,se){let pe=c.find(j=>j.trace===bn(R)&&j.hit===bn(X));return{trace:bn(R),hit:bn(X),impact:pe?.impact||Jh(z),spark:pe?.spark||Gt(se)}}let h=l(44,27,126,803),u=l(47,248,126,803),d=l(40,26,161,804),f=c.find(R=>R.body==="mdrs\\1312.mod"&&R.hit===bn(45)),m={trace:bn(45),hit:bn(45),impact:f?.impact||Jh(160),spark:Gt(803)},_=s?.gear.slice(1,4)||[],x=_.find(R=>R?.type===2&&/^mdrs\\[\w.-]+\.mod$/.test(R.body))?.body||f?.body,p;if(x)try{let{geometry:R,materials:X}=n(await i.read(x),!0);R.center(),R.computeBoundingBox();let z=R.boundingBox.getSize(new B).length();R.scale(1.24/z,1.24/z,1.24/z);let se=new Float32Array(R.attributes.position.count*3);for(let pe of R.groups){let j=X[pe.materialIndex].color;for(let ve=pe.start;ve<pe.start+pe.count;ve++)j.toArray(se,R.index.getX(ve)*3)}R.setAttribute("color",new Ht(se,3)),p={geometry:R,path:x,tex:X.find(pe=>pe.path)?.path}}catch{}let M=new Set([m.hit,bn(24),h.trace,h.hit,u.trace,u.hit,d.trace,d.hit,bn(33),bn(152),bn(144),bn(340),bn(195)]);for(let R of s?.passives||[])/^fxrs\\[\w.-]+\.zfx$/.test(R.effect)&&M.add(R.effect);let b=/^(boost_|jump_|run_|wait_01|change_)/;for(let[R,X]of e)if(b.test(R))for(let z of[...X.jets,...X.lights])M.size<64&&M.add(z.path);s?.gear[0]?.hit&&M.add(s.gear[0].hit);let v=new Set([h.impact,m.impact,u.impact,d.impact,Jh(20)]);for(let R of[s?.gear[0],..._])if(R){for(let X of[R.trace,R.hit])/^fxrs\\[\w.-]+\.zfx$/.test(X)&&M.add(X);/^sdrs\\[\w.-]+\.zsd$/.test(R.sound)&&v.add(R.sound)}for(let[R,X]of e)if(/^(atk|btk|ctk|change_|boost_forward_01|jump_01|hurt_melee|knockdown)/.test(R)){for(let z of X.lights)M.size<96&&M.add(z.path);for(let z of X.audio.slice(0,6))v.size<32&&v.add(z.path)}let E=new Set([Gt(1467),Gt(371),Gt(384),Gt(382),Gt(666),Gt(1637),Gt(1641),Gt(768),Gt(776),Gt(101),Gt(331),Gt(334),Gt(767),Gt(22),Gt(27),Gt(1468),Gt(1466),Gt(1454),Gt(576),Gt(636),Gt(377),Gt(1442),Gt(803),Gt(804)]);p?.tex&&E.add(p.tex);async function A(R,X){let z=Array.from(R);for(let se=0;se<z.length;se+=6)await Promise.allSettled(z.slice(se,se+6).map(X))}await A(M,async R=>{let X=await i.read(R),z=_M(X);if(R===bn(24)||R===bn(340)||R===bn(89)){let se=String.fromCharCode(...X.slice(-33)).split("\0")[0].toLowerCase();/^\d{4}\.mod$/.test(se)&&(z.shape="mdrs\\"+se)}a.set(R,z)});for(let R of M)for(let X of(a.get(R)||[]).slice(0,6))E.size<108&&E.add(X.tex);await A(v,async R=>{let X=await i.read(R);X.length<2e6&&(i.online||String.fromCharCode(...X.subarray(0,4))==="RIFF")&&o.set(R,X)}),await A(E,async R=>{let X=await i.read(R);if(X.length>75e4)return;let z=await t(X);z.wrapT=z.wrapS=$i,z.colorSpace=mn,R===Gt(1467)&&(z.repeat.set(.121,1),z.offset.set(.002,0)),r.set(R,z)});let P=R=>r.get(typeof R=="string"?R:Gt(R))||r.get(Gt(22)),U=R=>a.get(R)||[];function S(R){return o.get(e.get(R)?.audio[0]?.path)}function T(R,X,z=!1,se="",pe){let j=e.get(R),ve=j?.lights.filter(J=>Math.abs(J.frame-X)<.5)||[],Ee=se&&ve.find(J=>J.bone===se)||ve.find(J=>J.bone&&J.bone!=="null")||ve[0],Ue=Ee?.path||bn(z?144:152),Le=pe||(R.startsWith("atk02")?_[0]:/^atk0[345]/.test(R)?_[1]:null),k=ve.filter(J=>!se||J.bone===se).flatMap(J=>U(J.path)),$=R.startsWith("atk0_")?_[2]:null,ue=qh(Le),de=Le?Le.type===2&&!ue&&!Le.body&&Le.power<450:Ue===bn(67)||/gatling/.test(Ee?.bone),be=Le?ue>0||Le.type===2&&!de:!R.startsWith("atk0_")&&(/bazooka|missile/.test(Ee?.bone)||Ue===bn(51)),Ne=be?m:de?d:z?u:h,Ze=U(Ue),D=U($?.trace)[0]||U(Le?.trace)[0]||U(Ne.trace)[0],ee=U($?.hit).length?U($.hit):U(Le?.hit).length?U(Le.hit):U(Ne.hit);return{muzzle:Ze,layers:k,trace:D,hit:ee,path:Ue,flash:Ne.spark,impact:o.get(Le?.sound)||o.get(Ne.impact),sound:o.get(j?.audio.find(J=>J.frame===X)?.path)||S(R),kind:be?"shell":de?"rapid":z?"heavy":"beam",radius:ue,body:be?p:null,rapid:Ne===d,image:P,big:z,color:be?new qe(16753460):(Ze[0]?.color||D?.color||new qe(8776447)).clone()}}let I=new Map,O=new Map;for(let{bone:R,path:X}of e.get("boost_forward_02")?.jets||[]){let z=U(X).shape;if(z){if(!O.has(z))try{let{geometry:se,materials:pe}=n(await i.read(z),!0),j=pe.find(ve=>ve.path)?.path;O.set(z,{geometry:se,tex:j})}catch{continue}I.has(R)||I.set(R,O.get(z))}}let G=(e.get("boost_forward_02")?.jets||[]).flatMap(R=>U(R.path)).map(R=>R.color).find(R=>R.r+R.g+R.b>.35&&Math.min(R.r,R.g,R.b)<.7),V={...T("atk01_stay01",0),hit:U(s?.gear[0]?.hit).length?U(s.gear[0].hit):U(bn(33)),impact:o.get(Jh(20)),flash:Gt(803)};return{image:P,events:e,sound:S,profile:T,melee:V,nozzles:I,jetColor:G,def:U,maps:r,sounds:o,defs:a,dispose(){p?.geometry.dispose(),O.forEach(R=>R.geometry.dispose()),r.forEach(R=>R.dispose())}}}var nf=32*1024*1024;function Ft(i,e="\u6B64\u6587\u4EF6\u683C\u5F0F\u6682\u4E0D\u652F\u6301"){if(!i)throw Error(e)}function Vo(i){let e=new DataView(i.buffer,i.byteOffset,i.length),t=o=>e.getUint32(o,!0),n=o=>e.getUint16(o,!0);function s(o,a=256){let c="";for(let l=o+a;o<l&&n(o);o+=2)c+=String.fromCharCode(n(o));return c.toLowerCase()}function r(o,a){let c=new Float32Array(i.slice(o,o+4*a).buffer);return Ft(c.length===a&&c.every(Number.isFinite)),c}return{v:e,u:t,half:n,name:s,floats:r}}async function pm(i){let e=l=>Array.from(i).find(h=>h.name.toLowerCase().endsWith(l)),t=e(".zdx"),n=e(".zpk");Ft(t&&n,"\u8BF7\u540C\u65F6\u9009\u62E9 .zdx \u7D22\u5F15\u548C .zpk \u6570\u636E\u6587\u4EF6"),Ft(t.size<=nf,"\u7D22\u5F15\u6587\u4EF6\u8FC7\u5927");let s=new Uint8Array(await t.arrayBuffer()),{u:r}=Vo(s),o=new Map;for(let l=24;l+38<=s.length;){let h=l;for(;l+38<=s.length&&s[l+1]===0&&s[l]>=128&&s[l]!==170;)l+=2;if(l+38<=s.length&&l-h>=8&&l-h<512&&s[l]===170&&!s[l+1]&&Math.ceil(r(l+2)/512)===r(l+10)){let u="";for(let d=h;d<l;d+=2)u+=String.fromCharCode(s[d]^170);o.set(u.toLowerCase(),[r(l+6),r(l+2)]),l+=38}else l=l-h>512?l:h+1}let a=[...o.keys()].filter(l=>/^mdrs\\[a-z0-9_][a-z0-9_.-]*\.mod$/.test(l)).map(l=>l.slice(5,-4)).sort();Ft(a.length,"\u6CA1\u6709\u627E\u5230\u53EF\u8BFB\u53D6\u7684 MOD \u7D22\u5F15");async function c(l){let[h,u]=o.get(l)||[];Ft(u&&u<=nf,"\u65E0\u6CD5\u8BFB\u53D6 "+l);let d=new Uint8Array(u),f=h,m=0;for(let b=0;b<u;){let v=f,E=Math.ceil((u-b)/512);Ft(v*520<n.size&&++m<=120,"\u6570\u636E\u5757\u4E0D\u5B8C\u6574");let A=new Uint8Array(await n.slice(v*520,(v+E)*520).arrayBuffer()),P=new DataView(A.buffer);for(let U=0;U<E&&f===v+U;U++){let S=Math.min(512,u-b),T=U*520;Ft(T+8+S<=A.length,"\u8BF7\u786E\u8BA4\u8D44\u6E90\u5305\u5B8C\u6574"),f=P.getUint32(T,!0),d.set(A.subarray(T+8,T+8+S),b),b+=S}}if(String.fromCharCode(...d.subarray(0,8))!=="ZOAGZIP1")return d;let _=Vo(d).u(8);Ft(_>0&&_<=nf),Ft(globalThis.DecompressionStream,"\u8BF7\u4F7F\u7528\u65B0\u7248 Chrome \u6216 Edge \u6D4F\u89C8\u5668");let x=new Blob([d.subarray(12)]).stream().pipeThrough(new DecompressionStream("gzip")).getReader(),p=new Uint8Array(_),M=0;for(;;){let{done:b,value:v}=await x.read();if(b)break;Ft(M+v.length<=_),p.set(v,M),M+=v.length}return Ft(M===_,"\u89E3\u538B\u957F\u5EA6\u4E0D\u4E00\u81F4"),p}return{names:a,read:c}}function $h(i,e=!1){let{v:t,u:n,half:s,name:r,floats:o}=Vo(i);Ft(n(4)===4280154&&i[8]===5,"\u4EC5\u652F\u6301 ZOA v5 \u521A\u6027\u673A\u4F53");let a=n(9),c=n(13);Ft(a<=128&&c>0&&c<=600);let l=[],h=[],u=[],d=[],f=[],m=[],_=[],x=[],p=n(17);Ft(p<=600);let M=25+(c+p)*256,b=F=>new qe().setRGB(...o(F,3),mn);for(let F=0;F<a;F++,M+=580)l.push({color:b(M),emissive:b(M+48),path:r(M+68)}),u.push([]);let v=new B,E=new B,A=new B,P=new B;for(let F=0;F<c;F++){let G=s(M),V=t.getInt32(M+246,!0);Ft(e||n(M+242)===F&&V<F);let R=new dn;if(new _t().fromArray(o(M+10,16)).decompose(R.position,R.quaternion,R.scale),Number.isFinite(R.quaternion.lengthSq())||R.quaternion.identity(),h.push({name:r(25+F*256),parent:V,rest:R,matrix:e?new _t().fromArray(o(M+114,16)):null}),M+=274,G===5||G===3)continue;if(G===257&&n(M+8)===0&&n(M+12)===0){M+=16+24*n(M)+6*n(M+4),Ft(M<=i.length);continue}Ft(G===513,"\u8BE5\u6A21\u578B\u4F7F\u7528\u4E86\u5176\u4ED6\u7F51\u683C\u683C\u5F0F");let X=n(M),z=n(M+4),se=n(M+8),pe=d.length/3;Ft(!n(M+12)&&pe+X<=4e5&&z<25e4&&se<256),M+=16;let j=o(M,X*8);for(let Ue=0;Ue<j.length;Ue+=8)d.push(j[Ue],j[Ue+1],j[Ue+2]),f.push(j[Ue+3],j[Ue+4],j[Ue+5]),m.push(j[Ue+6],j[Ue+7]),_.push(F,0,0,0),x.push(1,0,0,0);M+=X*32;let ve=new Uint16Array(i.slice(M,M+z*6).buffer);M+=z*6;let Ee=0;for(let Ue=0;Ue<se;Ue++,M+=12){let Le=n(M),k=n(M+4)*3,$=u[n(M+8)];Ee+=k,Ft(Le+k<=ve.length&&Ee<=z*3&&$);for(let ue=Le;ue<Le+k;ue+=3){let de=ve[ue],be=ve[ue+1],Ne=ve[ue+2];Ft(Math.max(de,be,Ne)<X),v.fromArray(j,de*8),E.fromArray(j,be*8).sub(v),A.fromArray(j,Ne*8).sub(v);let Ze=E.cross(A).dot(P.fromArray(j,de*8+3))<0;$.push(pe+de,pe+(Ze?Ne:be),pe+(Ze?be:Ne))}}Ft(Ee===z*3)}let U=new Map,S=Vo(i),T=new Map;for(let F=Math.max(M,128);F+128<=i.length;F++){if((i[F]|32)!==97||i[F+1]||(i[F+2]|32)!==110)continue;let G=r(F,128),V=r(F-128,128);/^anrs\\[\w.-]+\.ani$/.test(G)&&/^[\w.-]+$/.test(V)&&(T.set(V,G),e||U.set(V,dm(i,F-128,S)))}e||Ft(T.has("wait_01")&&T.size<=220,"\u672A\u627E\u5230\u4EBA\u5F62\u5F85\u673A\u52A8\u4F5C\uFF0C\u8BF7\u9009\u62E9\u5176\u4ED6 MOD");let I=new Ot;for(let[F,G,V]of[["position",d,3],["normal",f,3],["uv",m,2],["skinWeight",x,4]])I.setAttribute(F,new vt(G,V));I.setAttribute("skinIndex",new hr(_,4));let O=0;return u.forEach((F,G)=>{F.length&&I.addGroup(O,F.length,G),O+=F.length}),Ft(O>0),I.setIndex(u.flat()),{geometry:I,materials:l,nodes:h,refs:T,events:U}}function vM(i,e){let{v:t,u:n,name:s,half:r}=Vo(i),o=n(5),a=n(9),c=[];Ft(n(0)===4280154&&i[4]===3&&a<1024&&o<=24e3);let l=new Map(e.map((u,d)=>[u.name,d])),h=13+a*256;for(let u=0;u<a;u++){let d=l.get(s(13+u*256)),f=[n(h+168),n(h+172),n(h+176)];h+=180;let m=[];for(let _=0;_<3;_++){let x=f[_],p=_===1?4:3;if(Ft(x<=24001&&h+x*(4+p*4)<=i.length),d===void 0||!x){h+=x*(4+p*4),m.push(null);continue}let M=new Uint16Array(x*2),b=new Float32Array(x*p);for(let v=0;v<x;v++,h+=4+p*4){M[v*2]=r(h),M[v*2+1]=r(h+2),Ft(M[v*2+1]>=M[v*2]&&M[v*2+1]<=24e3&&(!v||M[v*2]>=M[2*v-2])),o=Math.max(o,M[2*v+1]);for(let E=0;E<p;E++)b[v*p+E]=t.getFloat32(h+4+E*4,!0)}Ft(b.every(Number.isFinite)),m.push({time:M,data:b,k:p})}d!==void 0&&c.push({id:d,channels:m})}return Ft(h===i.length&&c.length>0),{end:Math.max(o,1),tracks:c}}function MM(i,e,t){Ft(e>0&&t>0&&e*t<=16777216&&128+Math.ceil(e/4)*Math.ceil(t/4)*16<=i.length);let n=new Uint8Array(e*t*4),s=new DataView(i.buffer,i.byteOffset,i.byteLength),r=new Uint8Array(8),o=new Uint8Array(12),a=128;for(let c=0;c<t;c+=4)for(let l=0;l<e;l+=4,a+=16){r[0]=i[a],r[1]=i[a+1];let h=r[0]>r[1]?7:5;for(let d=1;d<h;d++)r[d+1]=Math.round((r[0]*(h-d)+r[1]*d)/h);h===5&&(r[6]=0,r[7]=255);for(let d=0;d<2;d++){let f=s.getUint16(a+8+2*d,!0);o[d*3]=(f>>11)*255/31,o[d*3+1]=(f>>5&63)*255/63,o[d*3+2]=(f&31)*255/31}for(let d=0;d<3;d++)o[d+6]=(2*o[d]+o[d+3])/3,o[d+9]=(o[d]+2*o[d+3])/3;let u=s.getUint32(a+12,!0);for(let d=0;d<16;d++){let f=l+(d&3),m=c+(d>>2);if(f>=e||m>=t)continue;let _=4*(m*e+f),x=(u>>>2*d&3)*3;n[_]=o[x],n[_+1]=o[x+1],n[_+2]=o[x+2],n[_+3]=r[s.getUint16(a+2+(d*3>>3),!0)>>(d*3&7)&7]}}return n}async function Kh(i){if(i.length>=128&&i[0]===68&&i[1]===68&&i[2]===83&&i[3]===32){let{u:t}=Vo(i),n=t(16),s=t(12),r=n*s*4,o=t(84)===894720068,a;if(o)a=MM(i,n,s);else{Ft(n>0&&s>0&&r<=i.length-128&&t(84)===0&&t(88)===32&&t(92)===16711680,"DDS \u50CF\u7D20\u683C\u5F0F\u4E0D\u517C\u5BB9"),a=i.slice(128,128+r);for(let l=0;l<r;l+=4){let h=a[l+2];a[l+2]=a[l],a[l]=h,t(104)||(a[l+3]=255)}}let c=new yo(a,n,s);return c.colorSpace=mn,c.wrapS=c.wrapT=ar,c.magFilter=di,c.minFilter=ns,c.generateMipmaps=c.needsUpdate=!0,c}Ft(i[0]===137||i[0]===255||i[0]===66||i[0]===82&&i[8]===87&&i[9]===69&&i[10]===66&&i[11]===80,"\u8D34\u56FE\u683C\u5F0F\u6682\u4E0D\u652F\u6301");let e=URL.createObjectURL(new Blob([i],i[0]===82?{type:"image/webp"}:{}));try{let t=await new qa().loadAsync(e);return t.colorSpace=mn,t.wrapS=t.wrapT=ar,t.flipY=!1,t.anisotropy=4,t}finally{URL.revokeObjectURL(e)}}async function Ho(i,e,t,n){let{geometry:s,materials:r,nodes:o,refs:a,events:c}=$h(await i.read("mdrs\\"+e+".mod")),l=new Map,h=new Map,u=[],d,f=()=>{d?.dispose(),s.dispose(),u.forEach(m=>m.dispose()),h.forEach(m=>m.dispose())};try{for(let{color:p,emissive:M,path:b}of r)b&&!h.has(b)&&h.set(b,await Kh(await i.read(b))),u.push(new Ga({color:p,emissive:M,map:h.get(b)||null,roughness:.76,metalness:.03,alphaTest:.45,side:tn}));let m=[...a],_=0;for(let p=0;p<m.length;p+=5)await Promise.all(m.slice(p,p+5).map(async([M,b])=>{try{let v=await i.read(b);_+=v.length,Ft(_<8e7),l.set(M,vM(v,o))}catch(v){if(M==="wait_01")throw v}})),t(Math.min(p+5,m.length),m.length);if(n&&!l.has("atk02_stay")){let p=[n.gear[1]?.action,n.gear[0]?.action,"atk02_stay01","atk01_stay","atk01_stay01"].find(M=>l.has(M));p&&(l.set("atk02_stay",l.get(p)),c.has(p)&&c.set("atk02_stay",c.get(p)))}Ft(l.has("run_forward")&&l.has("atk02_stay"),"\u5F53\u524D\u673A\u4F53\u6CA1\u6709\u5339\u914D\u7684\u79FB\u52A8\u6216\u5C04\u51FB\u52A8\u4F5C");let x=n||i.catalog?.get(e);return d=await fm(i,c,Kh,$h,x),{nodes:o,geometry:s,surfaces:u,clips:l,id:e,dispose:f,refs:a,fx:d,card:x}}catch(m){throw f(),m}}var dl=new B;function Ai(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;dl.copy(e),dl[n]=0,dl.normalize();let l=.5*o/(o+a),h=1-dl.angleTo(i)/c;return Math.sign(dl[t])===1?h*l:a/(o+a)+l+l*(1-h)}var jh=class i extends Qi{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new B,l=new B,h=new B(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,_=new B,x=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:_.set(1,0,0),f[M+0]=Ai(_,l,"z","y",r,n),f[M+1]=1-Ai(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),f[M+0]=1-Ai(_,l,"z","y",r,n),f[M+1]=1-Ai(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),f[M+0]=1-Ai(_,l,"x","z",r,e),f[M+1]=Ai(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),f[M+0]=1-Ai(_,l,"x","z",r,e),f[M+1]=1-Ai(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),f[M+0]=1-Ai(_,l,"x","y",r,e),f[M+1]=1-Ai(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),f[M+0]=Ai(_,l,"x","y",r,e),f[M+1]=1-Ai(_,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function gm(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ot,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=mm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let m=mm(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function mm(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ht(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let _=h.getComponent(d,m);a.setComponent(d+u,m,_)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var bM=new Wa({vertexColors:!0,shininess:35,specular:2369846,flatShading:!0}),Wt=(i,e=0,t=0,n=0)=>{let s=new Jt;return i.add(s),s.position.set(e,t,n),s};function Ln(i,e,t,n,s,r,o=0,a=0,c=0){let l=new Pt(e,t.isMaterial?t:new on({color:t}));return l.position.set(n,s,r),l.rotation.set(o,a,c),i.add(l),l}var rs=class{constructor(e){this.root=e,this.list=[]}add(e,t,n,s,r,o=0,a=0,c=0){let l=e.index?e.toNonIndexed():e;l.rotateX(o),l.rotateY(a),l.rotateZ(c),l.translate(n,s,r);let h=new Float32Array(l.attributes.position.count*3),u=new qe(t);for(let d=0;d<h.length;d+=3)u.toArray(h,d);l.setAttribute("color",new Ht(h,3)),l.deleteAttribute("uv"),this.list.push(l)}box(e,t,n,s,r,o,a,c=0,l=0,h=0,u=0){this.add(c?new jh(r,o,a,1,c):new Qi(r,o,a),e,t,n,s,l,h,u)}cyl(e,t,n,s,r,o,a=0,c=0,l=12,h=r){this.add(new Ei(h,r,o,l),e,t,n,s,a,0,c)}finish(){let e=new Pt(gm(this.list),bM);return this.root.add(e),this.list=[],e}};function Qh(i,e,t,n,s,r,o,a,c=0){let l=document.createElement("canvas");l.width=256,l.height=128;let h=l.getContext("2d");h.fillStyle=t,h.font="italic 1000 116px Arial",h.textAlign="center",h.fillText(e,128,107,242);let u=new ki(l);return u.colorSpace=mn,Ln(i,new gi(o,a),new on({map:u,transparent:!0,depthWrite:!1}),n,s,r,0,c)}var $n=[{name:"\u75BE\u96BC",en:"FALCON",role:"\u6E38\u51FB\u578B",desc:"\u5FEB\u901F\u8FDE\u5C04\uFF0C\u63A8\u8FDB\u4E2D\u4FDD\u6301\u706B\u529B\u3002",hp:1200,speed:9,boost:100,damage:34,rate:.16,reach:34,melee:116,skill:225,paint:1532655,trim:16748576,light:3211250},{name:"\u8D64\u7360",en:"FANG",role:"\u7A81\u51FB\u578B",desc:"\u9AD8\u901F\u7A81\u8FDB\uFF0C\u8FD1\u8DDD\u79BB\u8FDE\u51FB\u66F4\u5F3A\u3002",hp:1420,speed:10.4,boost:120,damage:38,rate:.25,reach:24,melee:192,skill:255,paint:15216673,trim:16759586,light:16768840},{name:"\u78D0\u9CB8",en:"ORCA",role:"\u91CD\u88C5\u578B",desc:"\u8010\u4E45\u51FA\u4F17\uFF0C\u8FDC\u8DDD\u79BB\u91CD\u51FB\u538B\u5236\u3002",hp:1680,speed:7,boost:85,damage:114,rate:.54,reach:50,melee:108,skill:290,paint:491386,trim:11988260,light:12713782}],On=[{name:"\u4E91\u6E2F\u4E03\u53F7",en:"SKY DOCK",blocks:[[-9,-4,6,6,4],[9,4,6,6,4],[-11,11,7,4,2.6],[11,-11,7,4,2.6],[-19,-13,4,6,7],[19,13,4,6,7]],sky:8177911,fog:14020607,accent:1336492,base:8887987},{name:"\u843D\u65E5\u73AF\u7AD9",en:"SUNSET RING",blocks:[[-7,0,5,11,3],[7,0,5,11,3],[-16,0,4,5,6],[16,0,4,5,6],[-8,-15,5,5,3.8],[8,15,5,5,3.8]],sky:16750436,fog:16768944,accent:12868648,base:9536909}];function fl(i){return Math.floor(i/60)+":"+String(Math.floor(i%60)).padStart(2,"0")}function nu(i=!1){let e=new Ma,t=new Eo(16774367,i?1.97:2.17),n=new Eo(13757183,2.5);return t.position.set(-5,9,6),n.position.set(4,4,-5),e.add(new Za(15398399,11318735,1.91),t,n),e}var eu;function tu(i,e){if(!eu){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d"),s=n.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"#142540e8"),s.addColorStop(.48,"#1524428c"),s.addColorStop(1,"#15244200"),n.fillStyle=s,n.fillRect(0,0,128,128),eu=new ki(t),eu.colorSpace=mn}return Ln(i,new gi(e,e),new on({map:eu,transparent:!0,depthWrite:!1}),0,.015,0,-Math.PI/2)}function xm(){let i=nu(),e=Wt(i),t=new rs(e);e.scale.set(.835,.78,.835),tu(e,8).position.y=-.34;for(let[r,o,a,c]of[[5465210,-.234,2.59,.19],[1847366,-.132,2.63,.102],[15397887,-.065,2.68,.1],[9677247,-.021,2.49,.024],[13491176,-.012,2.438,.024]])t.cyl(r,0,o,0,a,c,0,0,96);let n=(r,o,a,c,l=0,h=Math.PI*2)=>Ln(e,new xi(r,r+o,144,1,l,h),c,0,a,0,-Math.PI/2);n(2.19,.018,.006,8492977),n(1.79,.008,.006,8691377);for(let r=0;r<8;r++)n(2.293,.068,.007,r%2?2244955:2456575,r*Math.PI/4+.028,Math.PI/4-.056);for(let r=0;r<96;r++){let o=r*Math.PI/48;t.box(4413814,Math.sin(o)*2.115,.004,Math.cos(o)*2.115,.014,.009,r%4?.066:.14,0,0,o),r%8===0&&(t.box(1604095,Math.sin(o)*2.635,-.141,Math.cos(o)*2.635,.535,.062,.017,0,0,o),t.box(9611710,Math.sin(o)*1.806,.006,Math.cos(o)*1.806,.016,.009,.588,0,0,o))}t.finish();let s=tu(e,3.97);return s.scale.y=.68,i}function _m(i){let e=On[i],t=nu(!0),n=new rs(t),s=64,r=()=>(s=s*16807%2147483647)/2147483647;t.fog=new ur(e.fog,28,116);let o=Ln(t,new pr(190,36,18),new Tn({side:En,uniforms:{top:{value:new qe(e.sky)},base:{value:new qe(e.fog)}},vertexShader:"varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 top;uniform vec3 base;
  void main(){vec3 d=normalize(v);float h=smoothstep(-.06,.49,d.y);vec3 col=mix(base,top,h);
  float s=max(0.,dot(d,normalize(vec3(.49,.22,-1.))));
  col+=vec3(1.,.86,.64)*(.5*pow(s,70.)+smoothstep(.997,.998,s));
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
  }`}),0,0,0);n.box(e.base,0,-.4,0,48,.8,48);for(let c=-23;c<=23;c+=4)n.box(5793144,c,.002,0,.04,.01,48),n.box(5793144,0,.002,c,48,.01,.04);for(let c=0;c<4;c++){let l=Wt(t);l.rotation.y=c*Math.PI/2;let h=new rs(l);h.box(4740970,0,.38,-24,48,.76,.54),h.box(e.accent,0,.786,-24,48,.081,.62),h.box(15331324,0,.014,-22.7,47,.012,.125);for(let u=-21;u<=21;u+=3)h.box(16755240,u,.011,-22.15,.88,.01,.294,0,0,.56),u%9===0&&(h.box(2241100,u,1.075,-24,.55,2.15,.69),h.box(16755500,u,2.19,-24,.55,.14,.69));h.box(13820135,0,.016,-12,4,.013,.14);for(let u of[-1,1])h.box(15199212,u*1.86,.015,-14,.14,.012,4);h.finish()}for(let c of[4,4.4,19])Ln(t,new xi(c,c+.103,80),16770469,0,.029,0,-Math.PI/2);for(let c=0;c<76;c++){let l=Math.PI*2*c/76,h=40+r()*54,u=Math.sin(l)*h,d=Math.cos(l)*h,f=2+r()**2*35,m=3+r()*6;n.box(c%2?8031655:10399164,u,f/2-8,d,m,f+16,m),n.box(14870506,u,f-.3,d,m+.16,.65,m+.16),n.box(5993099,u,f+.69,d,m*.68,1.32,m*.71);for(let _=f-1.67;_>0;_-=2.16)n.box(c%3?4742005:e.accent,u,_,d,m+.09,.697,m+.09);c%4===1&&(n.cyl(4216439,u,f+2,d,.122,6),n.box(16730145,u,f+5,d,.44,.42,.44))}for(let c=0;c<4;c++){let l=Wt(t);l.rotation.y=c*Math.PI/2;let h=new rs(l),u=i?3953004:15500838;h.box(u,-19,6,-32,1.5,28,1.5),h.box(u,-14,14,-32,24,1,1),h.box(3688024,-23,14,-32,5,2,2),h.box(3425377,-19,12,-32,3,2,3),h.box(u,-13,16.7,-32,13,.24,.24,0,0,-.413),h.box(3293526,-4,11,-32,.106,6,.106),h.box(u,-4,8,-32,.6,.7,.6),h.finish()}n.finish();let a=e.blocks.map(([c,l,h,u,d],f)=>{let m=Wt(t,c,0,l),_=new rs(m);_.box(3425884,0,d/2,0,h-.06,d,u-.06),_.box(12898264,0,d*.52,0,h,d*.793,u),_.box(e.accent,0,d*.74,0,h+.025,.45,u+.025),_.box(14215154,0,d-.095,0,h+.108,.19,u+.108);for(let x of[-1,1]){for(let p of[-1,1])_.box(5399928,x*(h/2-.114),d/2,p*(u/2-.112),.32,d,.32),_.box(16755490,x*(h/2-.114),d-.48,p*(u/2-.112),.35,.197,.35);for(let p=0;p<3;p++)_.box(5267574,x*(h/2+.024),d*.36+p*.178,0,.048,.088,u*.58);Qh(m,"0"+(f+1),"#44576b",0,d*.408,x*(u/2+.026),2,1,x>0?0:Math.PI)}return _.finish(),{g:m,x:c,z:l,w:h,d:u,h:d}});return{scene:t,blocks:a,sky:o}}var iu=[{name:"\u73AF\u5F62\u8981\u585E",id:"0005",scale:.0075,bounds:[26,26],sky:8624827,floor:1,solid:["1202"]},{name:"\u88C2\u8C37\u9AD8\u5730",id:"0043",scale:.015,bounds:[23,24],sky:12442602,floor:-62,terrain:!0,solid:["0851","0852","0853","0857","0858"]},{name:"\u8F68\u9053\u96A7\u9053",id:"0122",scale:.007,bounds:[14,32],sky:3691129,floor:0,solid:[]}],sf=[["0000","\u6781\u5730\u54E8\u6240",300,13164527],["0006","\u8D64\u7802\u5E9F\u57CE",-320,14858391],["0014","\u6708\u9762\u8239\u575E",-560,5663378],["0027","\u57CB\u6C99\u9057\u8FF9",-215,16767652],["0032","\u51B0\u5C01\u76C6\u5730",180,12048890],["0057","\u5C71\u95F4\u57FA\u5730",0,9219e3,.004],["0072","\u6EE8\u6D77\u8857\u533A",0,9617885],["0075","\u6D77\u519B\u6E2F\u533A",-396,8629958],["0098","\u6708\u9762\u8F68\u9053",273,5392501],["0127","\u4E2D\u592E\u5927\u9053",0,9750760],["0132","\u677E\u6797\u9632\u7EBF",0,10733251],["0136","\u524D\u7EBF\u4ED3\u5E93",0,9549789],["0280","\u66AE\u8272\u7A7A\u6E2F",0,14392200],["0374","\u98CE\u8680\u8352\u6F20",300,16240283]].map(([i,e,t,n,s=.006])=>({id:i,name:e,scale:s,floor:t,sky:n,bounds:[26,26],terrain:!0,bake:!0,solid:[]}));function ym(i,e){let t="";for(let n=e;n<e+64&&i[n];n+=2)t+=String.fromCharCode(i[n]);return t.toLowerCase()}function SM(i){let{geometry:e,materials:t,nodes:n}=$h(i,!0),{position:s,normal:r,skinIndex:o}=e.attributes,a=new B;for(let c=0;c<s.count;c++){let l=n[o.getX(c)].matrix;a.fromBufferAttribute(s,c).applyMatrix4(l),s.setXYZ(c,a.x,a.y,a.z),a.fromBufferAttribute(r,c).transformDirection(l),r.setXYZ(c,a.x,a.y,a.z)}return e.deleteAttribute("skinIndex"),e.deleteAttribute("skinWeight"),{geometry:e,materials:t}}async function wM(i,e,t,n){let s=new DataView(e.buffer),r=M=>s.getFloat32(M,!0),o=257,a=o*o,c=r(18),l=t.scale,h=r(1056814),u=r(1056818),d=new Float32Array(a),f=new gi(1,1,256,256),m=f.attributes.position,_=[];for(let M=0;M<2;M++){let b=1056826+M*66197,v=new Ht(new Float32Array(a*2),2),E=ym(e,b),A=await n(E);if(!A)throw Error("\u7F3A\u5C11\u5730\u8868\u8D34\u56FE");_.push({p:b,uv:v,map:A})}let x=new Float32Array(a);for(let M=0;M<a;M++){let b=h+M%o*c,v=u+Math.floor(M/o)*c;d[M]=(r(30+4*M)-t.floor)*l,m.setXYZ(M,b*l,d[M],-v*l);for(let{uv:E,p:A}of _)E.setXY(M,b*r(A+64)+v*r(A+68),b*r(A+80)+v*r(A+84));x[M]=e[_[1].p+148+M]/255}f.setAttribute("uv",_[0].uv),f.setAttribute("uvRock",_[1].uv),f.setAttribute("weight",new Ht(x,1)),f.computeVertexNormals();let p=new ks({map:_[0].map,side:tn});return p.onBeforeCompile=M=>{M.uniforms.rock={value:_[1].map},M.vertexShader=`attribute vec2 uvRock; attribute float weight; varying vec3 splat;
`+M.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 splat = vec3(uvRock,weight);`),M.fragmentShader=`uniform sampler2D rock; varying vec3 splat;
`+M.fragmentShader.replace("#include <map_fragment>","diffuseColor *= mix(texture2D(map, vMapUv), texture2D(rock, splat.xy), splat.z);")},i.add(new Pt(f,p)),(M,b)=>{let v=$t.clamp((M/l-h)/c,0,255.999),E=$t.clamp((-b/l-u)/c,0,255.999),A=Math.floor(v),P=Math.floor(E),U=P*o+A,S=v-A,T=E-P;return S+T<1?d[U]*(1-S-T)+d[U+1]*S+d[U+o]*T:d[U+o+1]*(S+T-1)+d[U+o]*(1-S)+d[U+1]*(1-T)}}async function rf(i,e){let t=await i.read("trns\\"+e.id+".trn"),n=new DataView(t.buffer),s=n.getFloat32(18,!0)*256,r=e.bounds.map((b,v)=>{let E=n.getFloat32(1056814+v*4,!0);return Math.min(46,Math.max(14,Math.round(b*.01/e.scale)),Math.floor(Math.min(-E,s+E)*.01)-2)});e={...e,scale:.01,bounds:r};let o=nu(!0),a=[],c=e.scale,l=new Map,h=new Map;o.background=new qe(e.sky),o.fog=new ur(e.sky,37,110);let u=b=>(l.has(b)||l.set(b,i.read(b).then(Kh).catch(()=>null)),l.get(b)),d=e.terrain?await wM(o,t,e,u):null,f=[],m=[];for(let b=1056814;b+112<=t.length;b++){if((t[b]|32)!==109||t[b+1]||(t[b+2]|32)!==100)continue;let v=ym(t,b);if(/^mdrs\\[\w.-]+\.mod$/.test(v)){if(m.push({path:v,data:Array.from({length:12},(E,A)=>n.getFloat32(b+64+4*A,!0))}),m.length>400)throw Error("\u573A\u666F\u8FC7\u5927");b+=111}}for(let{path:b,data:v}of m){if(b.endsWith("2137.mod")&&v[7]<.99||e.bake&&(Math.abs(v[0]*c)>85||Math.abs(v[2]*c)>85||v[1]*c<-12))continue;if(!h.has(b)){let j;try{j=SM(await i.read(b))}catch{h.set(b,null);continue}let{geometry:ve,materials:Ee}=j,Ue=await Promise.all(Ee.map(async Le=>new ks({map:Le.path?await u(Le.path):null,color:Le.color.clone().lerp(new qe(1,1,1),.6),emissive:Le.emissive,side:tn,alphaTest:.45})));h.set(b,new Pt(ve,Ue))}if(!h.get(b))continue;let E=h.get(b).clone(),[A,P,U,S,T,I,O,F,G,V,R,X]=v,z=new B(S,T,I).normalize(),se=new B(O,F,G).normalize(),pe=new B().crossVectors(se,z).normalize();if(E.matrix.makeBasis(pe,se,z).scale(new B(V,R,X)),E.matrix.setPosition(A,P-e.floor,U),E.matrix.premultiply(new _t().makeScale(c,c,-c)),E.matrixAutoUpdate=!1,E.name=b,o.add(E),b.endsWith("0825.mod"))f.push(E);else if(e.bake&&Math.abs(A*c)<60&&Math.abs(U*c)<60){let j=new ei().setFromObject(E),ve=j.getSize(new B);ve.x>.6&&ve.z>.6&&ve.y>.25&&ve.y<55&&j.min.y<18&&j.max.y>-8&&ve.x<100&&ve.z<100&&f.push(E)}if(e.solid.includes(b.slice(5,-4))){let j=new ei().setFromObject(E),ve=j.getSize(new B),Ee=j.getCenter(new B);j.max.y>.1&&Math.abs(Ee.x)<r[0]+ve.x&&Math.abs(Ee.z)<r[1]+ve.z&&a.push({g:E,x:Ee.x,z:Ee.z,w:ve.x,d:ve.z,h:j.max.y})}}if(f.length){let b=d,v=10,E=Math.max(...r)+14,A=E*2*v+1,P=new Float32Array(A*A);P.fill(-1/0);for(let U of f){let S=U.geometry.attributes.position,T=U.geometry.index,I=Array.from({length:S.count},(O,F)=>new B().fromBufferAttribute(S,F).applyMatrix4(U.matrix));for(let O=0;O<T.count;O+=3){let[F,G,V]=[0,1,2].map(se=>I[T.getX(O+se)]),R=(G.z-V.z)*(F.x-V.x)+(V.x-G.x)*(F.z-V.z);if(Math.abs(R)<1e-4)continue;let X=se=>Math.max(0,Math.floor((Math.min(F[se],G[se],V[se])+E)*v)),z=se=>Math.min(A-1,Math.ceil((Math.max(F[se],G[se],V[se])+E)*v));for(let se=X("z");se<=z("z");se++)for(let pe=X("x");pe<=z("x");pe++){let j=pe/v-E-V.x,ve=se/v-E-V.z,Ee=((G.z-V.z)*j+(V.x-G.x)*ve)/R,Ue=((V.z-F.z)*j+(F.x-V.x)*ve)/R;if(Ee<-1e-4||Ue<-1e-4||Ee+Ue>1.0001)continue;let Le=se*A+pe;P[Le]=Math.max(P[Le],Ee*F.y+Ue*G.y+(1-Ee-Ue)*V.y)}}}d=(U,S)=>Math.max(b(U,S),P[Math.round((S+E)*v)*A+Math.round((U+E)*v)]??-1/0)}if(!m.length)throw Error("\u6CA1\u6709\u53EF\u7528\u7684\u573A\u666F\u6A21\u578B");let[_,x]=r,p=new Ta(new Ot,new es({color:7139327})),M=[];for(let b=0;b<4;b++)for(let v=0;v<160;v++){let E=v/80-1,A=[E,1,-E,-1][b]*_,P=[-1,E,1,-E][b]*x;M.push(new B(A,(d?.(A,P)||0)+.06,P))}return p.geometry.setFromPoints(M),o.add(p),{scene:o,blocks:a,bounds:r,trnScale:c,corridor:e.id==="0122",groundAt:d||void 0,props:m.length}}function vm(i,e,t,n){let{fx:s,clips:r}=i,o=[...r.keys()].filter(b=>/^atk0_stay\d{1,2}$/.test(b)).sort((b,v)=>Number(b.slice(9))-Number(v.slice(9))),a=0,c=o.map((b,v)=>{let E=r.get(b).end,A=s.events.get(b),P=[...new Set(A?.fire)].filter(O=>O<=E).sort((O,F)=>O-F),S=(A?.lights||[]).filter(O=>t.has(O.bone)&&!/^(bip|null|t_node|sceneroot|sld$|[lr]_wing)/.test(O.bone)&&!O.path.endsWith("0195.zfx")),T=P.map(O=>({frame:O,charge:!1}));!P.length&&S.length&&T.push({frame:S[0].frame,charge:!0});for(let O of T){let F=[...new Set(S.filter(G=>G.frame===O.frame).map(G=>G.bone))].slice(0,6);if(!F.length&&!O.charge){let G=S[0]?.bone||["beam_rifle","bip01 r hand","bip01"].find(V=>t.has(V));G&&F.push(G)}O.origins=F.map(G=>{let V=s.profile(b,O.frame,!/rifle/.test(G),G);return/^cannon/.test(G)?V.color.set(6016767):/^bazooka/.test(G)?V.color.set(16759886):/rifle/.test(G)&&V.color.set(16737468),{bone:t.get(G),profile:V}})}if(!T.length&&v===o.length-1){let O=t.get("beam_rifle")||t.get("bip01 r hand")||t.values().next().value;O&&T.push({frame:E*.38,origins:[{bone:O,profile:s.profile(b,0,!0)}]})}let I={key:b,index:v,start:a,end:E,cues:T,audio:A?.audio||[]};return a+=E/60,I}),l=a?a/$t.clamp(a*1.68,7.5,11):1;a/=l;let h=b=>c.find(v=>b*l<v.start+v.end/60)||c.at(-1),u=[],d=null,f=null,m=-1,_=()=>u.length;function x(){for(let b of u)b.bolt?.dispose(),b.flash.dispose();u=[],d=null}function p(){x(),f=null,m=-1}function M(b,v,E,A,P,U,S){let T=P||e,I=P?E.position:e.worldToLocal(E.position.clone()),O=f===b&&m<=v?m:-1;if(A){let V=new Set;for(let R of b.audio)R.frame>O&&R.frame<=v&&V.size<3&&V.add(R.path);for(let R of V)A(s.sounds.get(R),.105)}f=b,m=v;let F=b.cues.findLast(V=>V.frame<=v);if(!F||!F.charge&&v-F.frame>23){x();return}d!==F&&(x(),d=F,u=F.origins.map(({bone:V,profile:R})=>({bone:V,profile:R,flash:ws(T,R,new B),bolt:F.charge?null:Tr(T,{...R,size:e.scale.x,salvo:!0})}))),!F.charge&&F.frame>O&&S?.(u[0]?.profile||s.melee);let G=v-F.frame;for(let V of u){let R=n(V.bone,new B);if(P&&e.localToWorld(R),V.flash.group.position.copy(R),F.charge){let X=.38+.92*G/Math.max(1,b.end-F.frame);V.flash.group.scale.setScalar(X*e.scale.x),V.flash.draw(.036+.024*Math.sin(v*.8))}else{V.flash.group.scale.setScalar(e.scale.x),V.flash.draw(G/118);let X=U||R.clone().add(new B(0,0,9));V.bolt.draw(R,X,I,.94*Math.min(1,(23-G)/9))}}}return{duration:a,stages:c,rate:l,at:h,draw:M,reset:p,emitters:_}}function Mm(i,e,t,n,s,r,o,a){let c=e.clone().add(new B(0,.35*o,0)),l=t.clone().sub(e).setY(0).normalize(),h=new B(-l.z,0,l.x),u,d,f,m=matchMedia("(prefers-reduced-motion: reduce)").matches;m?(u=2.54,d=9,f=2.8):n===s&&r>.53?(c.copy(t),u=3.8+.31*r,d=8.9-2*r,f=1.25):n===s?(u=1.51+.2*r,d=12.6+1.4*r,f=2.3+r,c.lerp(t,.5)):n===s-1&&n>0?(u=-.97+.67*r,d=9.5-2.4*r,f=.75-r):n%2===0?(u=.41+.8*r,d=7.6+r*.8,f=.45+r):(u=2.17+.57*r,d=8.6,f=1.7,c.lerp(t,.07));let _=!m&&n===s&&r>.53?a:o,x=m||n===s&&r<=.53;d*=Math.max(1,.98/i.aspect)*(x?Math.sqrt(_):_),!m&&n===s&&r<=.53&&(d=Math.max(d,(.5*e.distanceTo(t)+2.1)*1.16/(Math.tan(i.fov*Math.PI/360)*i.aspect))),f*=_;let p=i.position.copy(c).addScaledVector(l,d*Math.cos(u)).addScaledVector(h,d*Math.sin(u));p.y+=f,i.lookAt(c),i.updateMatrixWorld()}var Xs=$t.clamp,Sm=new B,TM=new Bi;function of(i,e,t){if(!i)return;let{time:n,data:s,k:r}=i,o=0,a=n.length/2;for(;o+1<a;){let h=o+a>>1;n[2*h]<=t?o=h:a=h}e.fromArray(s,r*o);let c=n[2*o+1];if(r===4&&e.normalize(),t<=c||a*2>=n.length)return;let l=(t-c)/(n[2*a]-c);r===4?e.slerp(TM.fromArray(s,r*a).normalize(),l):e.lerp(Sm.fromArray(s,r*a),l)}function bm(i,e){i.position.copy(e.position),i.quaternion.copy(e.quaternion),i.scale.copy(e.scale)}var su;function af(){if(!su){let i=document.createElement("canvas");i.width=i.height=96;let e=i.getContext("2d"),t=e.createRadialGradient(48,48,0,48,48,48);for(let[n,s]of[[0,"#ffffff"],[.18,"#dbffff"],[.39,"#47ddffcc"],[1,"#3555ff00"]])t.addColorStop(n,s);e.fillStyle=t,e.fillRect(0,0,96,96),su=new Ti({map:new ki(i),transparent:!0,blending:ti,depthWrite:!1})}return new zi(su)}function Go(i){let{nodes:e,geometry:t,surfaces:n,clips:s}=i,r=new Jt,o=new Jt,a=e.map(te=>new _o),c=e.map(te=>new dn),l=new Map;e.forEach(({name:te,parent:Ce},Me)=>{l.set(te,a[Me]),(a[Ce]||o).add(a[Me])});let h=new Sa(a,a.map(()=>new _t)),u=new xo(t,n),d=new on({side:En,color:792106}),f=new xo(t,d);d.onBeforeCompile=te=>{te.vertexShader=te.vertexShader.replace("#include <project_vertex>",`
 vec4 mvPosition = modelViewMatrix * vec4(transformed,1.0);
 vec3 n = mat3(boneMatX) * normal;
 mvPosition.xyz += normalize(normalMatrix * n) * .007;
 mvPosition.z -= .006;
 gl_Position = projectionMatrix * mvPosition;`)};for(let te of[u,f])te.bindMode=Jc,te.bind(h,new _t),te.frustumCulled=!1,r.add(te);let m=em(r),_=[...l].filter(([te])=>te.startsWith("booster")).slice(0,24).map(([,te])=>[te,af()]),x=l.get("beam_rifle")||l.get("beamrifle01")||l.get("rifle01")||l.get("bipr03"),p=af();r.add(p,..._.map(te=>te[1]));let M=p.material.clone();M.map=i.fx.image(22)||M.map,M.color.set(6413567),Wi(M);for(let[,te]of _)te.material=M;let b=[],v=new on({map:i.fx.image(767),color:4505599,transparent:!0,depthWrite:!1,side:tn,opacity:.93});v.forceSinglePass=!0,Wi(v);for(let[te,{geometry:Ce}]of i.fx.nozzles){let Me=l.get(te);if(!Me)continue;let Be=new Pt(Ce,v);Be.matrixAutoUpdate=!1,Be.frustumCulled=!1,Be.renderOrder=3,r.add(Be),b.push({obj:Be,bone:Me})}let E=new B,A=new _t,P=["r03_bs1","l03_bs","bsr","bsl","bs","bs01"].map(te=>l.get(te)).filter(Boolean),U=[...l].filter(([te,Ce])=>/^funnel[0-9]+$/.test(te)&&Ce.parent===a[0]),S=["03sr_bs","03sl_bs","br"].map(te=>l.get(te)).filter(Boolean),T=["beam_sword_01","beam_sword_02"].map(te=>l.get(te)).filter(Boolean).map(te=>{let Ce=new Jt;r.add(Ce);let Me=Array.from({length:18},(Be,ht)=>{let lt=af();return lt.material=su.clone(),lt.material.color.set(16728719),lt.scale.setScalar(.36-ht*.008),Ce.add(lt),lt});return{group:Ce,bone:te,sparks:Me}}),I=1,O="",F=0,G=.09,V=(...te)=>te.find(Ce=>s.has(Ce))||"wait_01",R=te=>s.get(V(te)).end,X=(te,Ce)=>(Ce.setFromMatrixPosition(te.matrixWorld).multiplyScalar(I),Ce.z*=-1,Ce),z=[],se=new Map;function pe(){let te=se.get(O);if(!te){let Me=i.fx.events.get(O)?.jets,Be=i.fx.events.get("boost_forward_02")?.jets;te=[...new Set((Me?.length?Me:Be||[]).map(ht=>l.get(ht.bone)).filter(Boolean))],te.length||(te=_.map(([ht])=>ht)),se.set(O,te)}let Ce=0;for(let Me of te){let Be=X(Me,z[Ce]||new B);Be.lengthSq()<.03||Be.lengthSq()>60||(z[Ce++]=Be.multiplyScalar(r.scale.x).applyQuaternion(r.quaternion))}return z.length=Ce,z}let j=vm(i,r,l,X),ve=new Map;function Ee(te){if(ve.has(te))return ve.get(te);let Ce=/^atk0[345]/.test(te),Me=i.fx.events.get(te),Be=s.get(te)?.end||30,ht=Math.min(Be,Me?.fire[0]??Me?.lights[0]?.frame??Me?.audio[0]?.frame??Math.round(Be*.31)),lt=[...new Set((Me?.lights||[]).filter(ft=>ft.frame===ht&&!/^(null|sceneroot|bipcore)$/.test(ft.bone)).map(ft=>l.get(ft.bone)).filter(Boolean))].slice(0,4);!lt.length&&x&&lt.push(x);let rt={frame:ht,anchors:lt,ratio:ht/Be,profile:i.fx.profile(te,ht,Ce)};return ve.set(te,rt),rt}let Ue=null,Le=0,k=0,$=-1,ue="",de=te=>{let Ce=te.anchors.map(Me=>X(Me,new B));return Ce.length?Ce:[new B(-.6,1.9,1.3)]},be=i.card?.gear[0],Ne=V(be?.action,"atk01_stay","atk02_stay"),Ze=be&&be.type!==1;function D(te=!1,Ce=te?2:1){if(Ce===0&&Ze){let lt=Ee(Ne);return{profile:i.fx.profile(Ne,lt.frame,!1,"",be),points:de(lt).map(ft=>r.localToWorld(ft)),ready:!0}}let Me=(te?/^atk0[345]/.test(O):O.startsWith("atk02"))?O:te?We:"atk02_stay",Be=Ee(Me);return{points:de(Be).map(lt=>r.localToWorld(lt)),profile:Be.profile,ready:Le>=Be.frame}}let ee=new B;function J(te,Ce){let Me=j.stages.find(lt=>lt.key===O);if(Me){m.clear(),ue="",j.draw(Me,Le,te,Ce);return}if(j.reset(),Ce&&ue===O&&Le>=$){let lt=i.fx.events.get(O)?.audio.find(rt=>rt.frame>$&&rt.frame<=Le);lt&&/^atk0[123]|^jump_01|^boost_.*_01/.test(O)&&Ce(i.fx.sounds.get(lt.path),.14)}if(ue=O,$=Le,!/^atk0[2345]/.test(O)){m.clear();return}let Be=Ee(O);r.worldToLocal(ee.copy(te.position));let ht=Ue??(Le-Be.frame)/60;if(!Be.origins){let lt=Le,rt=k;Q(O,Be.frame),Be.origins=de(Be),Q(O,lt,0,rt)}m.render(O,Be.profile,Be.origins,ht,ee,de(Be)),r.userData.fx=ht>=0&&ht<.29?Be.profile.path:""}function Q(te,Ce,Me=0,Be=0,ht=0){Le=Ce,k=Be;let lt=s.get(te);O!==te&&Me&&(a.forEach((st,pt)=>bm(c[pt],st)),F=1,G=te.startsWith("atk")?.049:.095),Me||(F=0),O=te,F=Math.max(0,F-Me/G);let rt=F*F*(3-2*F);a.forEach((st,pt)=>bm(st,e[pt].rest));for(let{id:st,channels:pt}of lt.tracks){let zt=a[st];of(pt[0],zt.scale,Ce),of(pt[1],zt.quaternion,Ce),of(pt[2],zt.position,Ce)}rt&&a.forEach((st,pt)=>{let zt=c[pt];st.position.lerp(zt.position,rt),st.quaternion.slerp(zt.quaternion,rt),st.scale.lerp(zt.scale,rt)});let ft=te.startsWith("atk01")&&!Ze;for(let st of ft?S:P)st.scale.setScalar(1e-6);for(let[,st]of U)st.position.lengthSq()<.01&&st.scale.setScalar(1e-6);l.get("r03_bs2")?.scale.setScalar(1e-6),o.updateMatrixWorld(!0);for(let{group:st,bone:pt,sparks:zt}of T){if(st.visible=ft,!ft)continue;X(pt,st.position);let nn=X(pt.parent,new B).sub(st.position).normalize();zt.forEach((Rt,xt)=>Rt.position.copy(nn).multiplyScalar(-.12*xt))}for(let[st,pt]of _)pt.visible=Be>0,pt.visible&&(X(st,pt.position),pt.scale.setScalar(Be*(.54+.08*Math.cos(Ce*2))));for(let{obj:st,bone:pt}of b){if(st.visible=Be>0,!st.visible)continue;let zt=pt.matrixWorld.elements,nn=.76*Be,Rt=Be*(1.08+.12*Math.sin(Ce*2+pt.id));if(E.set(nn/Math.hypot(zt[0],zt[1],zt[2]),Rt/Math.hypot(zt[4],zt[5],zt[6]),nn/Math.hypot(zt[8],zt[9],zt[10])),!Number.isFinite(E.lengthSq())){st.visible=!1;continue}st.matrix.copy(pt.matrixWorld).scale(E).premultiply(A.makeScale(I,I,-I)),st.matrixWorldNeedsUpdate=!0}r.userData.exhaust=b.length,p.visible=!i.fx.maps.size&&!!x&&ht>0,p.visible&&(X(x,p.position),p.scale.setScalar(ht*1.3)),r.userData.motion=te,r.userData.frame=Ce}Q("wait_01",0),h.update();let y=new ei;for(let te=0;te<t.attributes.position.count;te++)y.expandByPoint(u.getVertexPosition(te,Sm));let N=y.max.y;if(!Number.isFinite(N)||N<.1)throw Error("\u6A21\u578B\u5C3A\u5BF8\u65E0\u6548");let ae=3.77,ye=Xs(N*.1,1.55,2.55)/ae;I=ae/N;for(let te of[u,f])te.scale.set(I,I,-I);let je,tt,L,w,q,ne,he,re,Ge,Te,Ae,Oe,Se;function Fe(){m.clear(),ue="",j.reset(),je=Se=0,Ae=!0,Oe="forward",Te=0,tt=L=w=q=ne=he=re=Ge=10,Q("wait_01",0)}let et=te=>V("atk01_stay0"+te,"atk01_stay"+te,"atk01_stay01","atk01_dash02"),We=V("atk03_stay","atk03_stay01","atk03_dash_forward","atk04_stay","atk05_stay","atk02_stay"),De=We!=="atk02_stay";function ct(te){let Ce=j.at(te),Me=Xs((te*j.rate-Ce.start)*60,0,Ce.end);return Q(Ce.key,Me),{stage:Ce,f:Me}}function W(te){let Ce=V("hurt_special","hurt_melee");Q(Ce,Math.min(te*60,R(Ce)))}let xe=[R("wait_01")/60,R("run_forward")/60,1.1,1.45,1.47,1.36,1.6];j.duration&&xe.push(j.duration);function Ie(te,Ce,Me){if(Ue=null,!Me&&te!==2&&te!==6&&m.clear(),r.position.y=0,Me){let st=Ce*60;Q(Me,st,0,/boost|dash/.test(Me)?.84:0,Me.startsWith("atk02")?Math.max(0,1-Math.abs(st-9)/4):0);return}let Be=Ce%xe[te];if(te===7){ct(Be);return}let ht="wait_01",lt=Be/xe[te],rt=0,ft=0;if(te===1&&(ht="run_forward"),te===2){ht="atk02_stay";let st=Ee(ht).ratio,pt=Be-.13;Ue=pt-.67*st,lt=Xs((pt-Xs(Ue,0,.075))/.67,0,1),ft=Math.max(0,1-Math.abs(lt-.3)*10)}if(te===3||te===4){te===4&&(r.position.y=1.12*Math.sin(Math.PI*lt));let st=te===4,pt=Be<.29?1:Be<1?2:3;ht=V((st?"jump_0":"boost_forward_0")+pt,"run_forward"),lt=pt===1?Be/.29:pt===2?(Be-.29)*60/R(ht)%1:(Be-1)/(xe[te]-1),rt=Math.min(1,lt*6+(pt>1?1:0),pt===3?(1-lt)*1.3:1)}if(te===5){let st=Be<.35?1:Be<.99?2:3;ht=et(st),lt=st===1?Be/.35:st===2?(Be-.35)/.64:(Be-.99)/.37}if(te===6){ht=We;let st=Be-.1,pt=Ee(ht).ratio;Ue=st-1.23*pt,lt=Xs((st-Xs(Ue,0,.08))/1.23,0,1),rt=Math.sin(lt*Math.PI)}Q(ht,R(ht)*lt,0,rt,ft)}let ze=0,we=0,ge=.32;function Je(te,Ce,Me){if(Me.stun>0){if(q=he=re=Ge=w=10,Se=0,Me.down){let Rt=V("knockdown","knockdown_back","hurt_melee"),xt=1-Me.down/1.6,wt=xt<.23?xt/.23*.38:xt<.58?.38+(xt-.23)*.2:.45+(xt-.58)/.42*.55;Q(Rt,R(Rt)*Xs(wt,0,1),Ce);return}let nn=V("hurt_melee","hurt_special");Q(nn,R(nn)*Math.min(.96,1-Me.stun/Me.lockTime),Ce);return}ze=Me.dashStart?0:ze+Ce,tt+=Ce,L+=Ce,w+=Ce,q+=Ce,ne+=Ce,he+=Ce,re+=Ce,Ge+=Ce,Me.swap&&s.has("swap01")&&re>=.65&&he>=.32&&(Ge=0,q=10),(Me.shot||Me.trigger||Me.special||Me.punch||Me.hit||Me.boosting||!Me.ground)&&(Ge=10);let Be=Math.hypot(Me.x,Me.z),ht=Be>.06;je=ht?je+Ce*Xs(Be,.45,1):0;let lt=Math.abs(Me.x)>Math.abs(Me.z)?Me.x<0?"right":"left":Me.z<0?"backward":"forward";Me.dashStart&&(w=0,Oe=lt),!Me.ground&&Ae&&(tt=0),Me.ground&&!Ae&&(L=0),Ae=Me.ground,Me.shot&&(q=0),Se=Me.trigger?Math.min(.09,Se+Ce):0,Me.hit&&(ne=0),Me.punch&&(ge=Me.slashDuration||.32,we=Me.blade||0,Te=he>.9?1:Te%3+1,he=0),Me.special&&(re=0);let rt="wait_01",ft=te*60/R(rt)%1,st=0,pt=Me.boosting;if(pt?Oe=lt:w<.23&&(w=.23),ht&&(rt=V("run_"+lt,"run_forward"),ft=je*60/R(rt)%1),!Ae||L<.17){let nn=Ae?3:tt<.15?1:2;rt=V("jump_0"+nn,rt),ft=Ae?L/.17:nn===1?tt/.15:tt*60/R(rt)%1,st=Ae?0:Me.lift?1.12:.38}if(pt||w<.4){let nn=w<.09?1:pt?2:3;rt=V("boost_"+Oe+"_0"+nn,"boost_forward_0"+nn,rt),ft=nn===1?w/.09:nn===2?(ze-.09)*60/R(rt)%1:(w-.23)/.17,st=pt?1.28:1-ft}pt&&(w=Math.min(w,.229));let zt=pt?"dash_"+Oe:Ae?ht?"run_"+lt:"stay":"jump";if(Ge<.24)rt="swap01",ft=Ge/.24;else if(re<.65)rt=V("atk03_"+zt,We),ft=re/.65;else if(he<ge)rt=we?V("atk0"+(we+1)+"_stay","atk0"+(we+1)+"_stay01",et(Te)):et(Te),ft=he/ge;else if(q<.33||Me.trigger){rt=Me.firstRanged?Ne:V("atk02_"+zt,"atk02_stay");let nn=Ee(rt).ratio;ft=q<.33?Me.trigger?nn+Math.sin(q*19)*.007:nn+(1-nn)*Math.max(0,q-.04)/.29:nn*Se/.09}else ne<.16&&(rt=V("hurt_melee",rt),ft=ne/.16);Q(rt,R(rt)*ft,Me.shot&&re>=.65&&he>=.32?0:Ce,st,Math.max(0,1-q/.086))}return Fe(),{root:r,emitters:pe,combatScale:ye,rawHeight:N,change(te,Ce){Q(te,R(te)*Ce)},asset:i,discharge:D,finisher:j,perform:ct,react:W,auxiliary:De,weapons:[Ze?be.type===2?"shell":"beam":"melee",i.card&&!i.card.gear[1]?null:Ee("atk02_stay").profile.kind,...De&&(!i.card||i.card.gear[2])?[Ee(We).profile.kind]:[]],previewFX:J,periods:xe,preview:Ie,reset:Fe,advance:Je,origin:()=>r.localToWorld(x?X(x,new B):new B(-.6,1.9,1.3)),dispose(){r.removeFromParent(),m.clear(),j.reset(),M.dispose(),v.dispose(),h.dispose(),d.dispose();for(let{sparks:te}of T)for(let Ce of te)Ce.material.dispose();i.dispose()}}}var EM=new Tn({vertexColors:!0,vertexShader:`
 varying vec3 n,eye,paint;
 varying float occlusion;
 attribute float shade;
 void main(){
 vec4 p=modelViewMatrix*vec4(position,1.);
 n=normalize(normalMatrix*normal); eye=-p.xyz; paint=color;
 occlusion=shade;
 gl_Position=projectionMatrix*p;
 }`,fragmentShader:`
 varying vec3 n,eye,paint;
 varying float occlusion;
 void main(){
 vec3 N=normalize(n),V=normalize(eye);
 vec3 key=normalize(vec3(-.48,.83,.48));
 float s=dot(N,key);
 float k=smoothstep(-.14,.08,s);
 float spec=pow(max(0.,dot(N,normalize(key+V))),37.);
 float rim=pow(1.-max(0.,dot(V,N)),3.);
 float back=max(0.,dot(N,normalize(vec3(.7,.57,-.36))));
 vec3 base=mix(vec3(.37,.44,.59),vec3(.91,.94,1.),k)+s*.21+back*.37;
 vec3 clr=paint*base*occlusion;
 clr+=vec3(.74,.86,1.)*(rim*(.08+.24*back)+.22*spec+.08*pow(back,8.));
 gl_FragColor=vec4(clr,1.);
 #include <colorspace_fragment>
 }`}),AM=new es({color:463139,transparent:!0,opacity:.49,depthWrite:!1}),wm=new Map,ru=Math.PI/2,ou=16119804,Kn=12899558,Wo=8754863,_n=4742004,ln=2108737,vi=726053,cf=330775;function CM(i){let e=i.map(([o,a,c,l,h=.26,u=0])=>{let d=a*h,f=(c-l)*h*.64;return[[u-a+d,o,c],[u+a-d,o,c],[u+a,o,c-f],[u+a,o,l+f],[u+a-d,o,l],[u-a+d,o,l],[u-a,o,l+f],[u-a,o,c-f]]}),t=[],n=e[0],s=e.at(-1);for(let o=1;o<7;o++)t.push(...n[0],...n[o+1],...n[o],...s[0],...s[o],...s[o+1]);for(let o=1;o<e.length;o++){let a=e[o-1],c=e[o];for(let l=0;l<8;l++){let h=(l+1)%8;t.push(...a[l],...a[h],...c[h],...c[h],...c[l],...a[l])}}let r=new Ot;return r.setAttribute("position",new vt(t,3)),r.computeVertexNormals(),r}var Sn=class extends rs{constructor(e,t){super(e),this.key=t,this.cached=wm.get(t)}add(e,t,n=0,s=0,r=0,o=0,a=0,c=0){if(this.cached)return;super.add(e,t,n,s,r,o,a,c);let l=this.list.at(-1),h=l.attributes.position;l.computeBoundingBox();let u=l.boundingBox,d=new Float32Array(h.count),f=Math.max(.001,u.max.y-u.min.y);for(let m=0;m<h.count;m++)d[m]=.72+.28*(h.getY(m)-u.min.y)/f;l.setAttribute("shade",new Ht(d,1))}box(...e){this.cached||super.box(...e)}cyl(...e){this.cached||super.cyl(...e)}hull(e,t,n=0,s=0,r=0,o=0,a=0,c=0){this.cached||this.add(CM(t),e,n,s,r,o,a,c)}plate(e,t,n,s=.025,r=1,o=0,a=0){if(this.cached)return;let c=new So(t.map(([l,h])=>new Pe(l*r,h)));this.add(new ka(c,{depth:s,bevelEnabled:!1,steps:1}),e,o,a,n-s)}both(e,t,n,s){for(let r of[-1,1])this.plate(e,t,n,s,r)}axle(e,t,n,s,r,o){this.cyl(vi,e,t,n,s,r,0,ru),this.cyl(_n,e,t,n,s*.77,r+.026,0,ru),this.cyl(ln,e,t,n,s*.56,r+.04,0,ru,8),this.cyl(o,e,t,n,s*.28,r+.053,0,ru,6)}finish(){let e=this.cached;if(!e){let t=super.finish();t.removeFromParent();let n=t.geometry;e=[n,new Pa(n,44)],wm.set(this.key,e)}this.root.add(new Pt(e[0],EM),new dr(e[1],AM))}},lf=new Map;function Xo(i,e,t,n,s,r){if(!lf.has(e)){let a=document.createElement("canvas");a.width=a.height=128;let c=a.getContext("2d"),l=c.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,"#ffffff"),l.addColorStop(.14,"#ffffffbb"),l.addColorStop(.43,"#ffffff38"),l.addColorStop(1,"#ffffff00"),c.fillStyle=l,c.fillRect(0,0,128,128),lf.set(e,new Ti({map:new ki(a),color:e,depthWrite:!1,transparent:!0,blending:ti}))}let o=new zi(lf.get(e));return i.add(o),o.scale.setScalar(t),o.position.set(n,s,r),o}function Tm(i,e,t){let n=Wt(i),s=new Ei(t,t*.025,1,12,3);s.translate(0,-.5,0);let r=new Tn({transparent:!0,depthWrite:!1,blending:ti,uniforms:{tint:{value:new qe(e)}},vertexShader:"varying float f;void main(){f=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float f;uniform vec3 tint;void main(){gl_FragColor=vec4(mix(tint,vec3(1.),pow(f,5.)),pow(f,.65));
  #include <colorspace_fragment>
  }`});return Ln(n,s,r,0,0,0),Ln(n,s,new on({color:15597567,transparent:!0,opacity:.94,depthWrite:!1}),0,0,0).scale.set(.52,.71,.52),Xo(n,e,1.23,0,-.05,0),n}var Rr=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),hf=i=>(i=Rr(i),i*i*(3-2*i)),os=(i,e,t,n,s)=>hf((i-e)/(t-e))*(1-hf((i-n)/(s-n))),ii=(i,e,t)=>i+(e-i)*t,pl=Math.PI,uf=["\u5F85\u673A","\u884C\u8D70","\u5F00\u706B","\u63A8\u8FDB","\u8DF3\u8DC3","\u8FD1\u51FB","\u7206\u53D1"],au=[4,2,2.3,1.8,2.1,1.45,2.5],RM=[{step:1.88,stride:.343,lift:.223,angle:.43,kick:.111,fan:.304,bank:.19},{step:2.22,stride:.389,lift:.264,angle:.54,kick:.151,fan:.43,bank:.27},{step:1.46,stride:.296,lift:.187,angle:.29,kick:.223,fan:.132,bank:.11}];function Em(i,e){let{root:t,base:n,chest:s,head:r,sides:o,index:a}=i,c=RM[a],l=0,h=0,u=1,d=0,f=!0,m=10,_=10,x=10,p=10,M=10,b=10,v=1,E=0;function A(){l=h=E=d=0,u=v=1,f=!0,m=_=x=p=M=b=10,P(0)}function P(I,O={}){let{stride:F=0,cycle:G=0,x:V=0,z:R=1,jump:X=0,thrust:z=0,fire:se=0,blast:pe=10,punch:j=10,skill:ve=10,impact:Ee=10,landing:Ue=10,hand:Le=1,tilt:k=0,lift:$=0}=O,ue=Math.sin(I*2.58),de=Math.sin(G),be=Math.cos(G*2),Ne=Math.exp(-pe*14)*(1+.39*Math.sin(pe*43)),Ze=os(Ee,-.02,.03,.064,.26),D=os(j,0,.073,.08,.161),ee=os(j,.063,.154,.207,.458),J=os(ve,-.06,.1,.22,.644),Q=os(Ue,-.035,.043,.061,.232),y=Math.max(z,X),N=F*(1-y);n.position.set(-de*N*.059,1.103+.022*N*be-.055*N-.131*Q-.049*ee-.046*J+$+.352*z+.107*X,0),n.rotation.y=-.107*N*de*R,s.position.set(0,.679+.014*ue-.042*Ne,-.07*Ne),s.rotation.order="YXZ",s.rotation.set(.026+.11*N*R+.18*Q+c.angle*z*R+.104*X-.152*Ne-.164*Ze+.152*ee-.137*J,.216*N*de*R*(1-se)+(a===1?.095:.244)*se*Le+.61*D-.83*ee+.15*Ze,-.043*N*de-c.bank*V*z-.048*se*Le+.07*Ze),r.rotation.set(-s.rotation.x*.7+.031*Math.sin(I*1.92)-k*.48,-s.rotation.y*.76+.056*Math.sin(I*1.23),-s.rotation.z*.56);for(let ae of o){let ye=ae.s,je=(G/(pl*2)+(ye===1?0:.5))%1,tt=je>.5,L=je*2%1,w=tt?2*hf(L)-1:1-2*L,q=w*N*c.stride,ne=.282+(tt?c.lift*Math.sin(pl*L)*N:0),he=n.position.y-ne,re=.109+q*V*ye,Ge=q*R+.021*ye,Te=Math.acos(Rr(Math.hypot(he,re,Ge)/.9,0,1)),Ae=-Math.atan2(Ge,Math.hypot(he,re)),Oe=ii(Ae-Te,ye===1?-.62+.58*z*R:.143+.44*z*R,y),Se=ii(2*Te,ye===1?1.19-.42*z:.81+.04*z,y),Fe=ii(Math.atan2(re,he),.274+V*ye*.128,y);ae.thigh.rotation.order="ZXY",ae.thigh.rotation.set(Oe,0,Fe),ae.knee.rotation.x=Se,ae.ankle.rotation.order="XZY",ae.ankle.rotation.set(-Oe-Se+.867*y+(tt?.173*N*Math.sin(L*2*pl):0),.142,-Fe),ae.skirt.rotation.x=-Math.max(0,-Oe-.31)*.8-.17;let et=se*(ye===Le?1:a===2?.69:a===1?.81:.21),We=Ne*(ye===Le?1:.21),De=ye===-1?ee:0,ct=ye===-1?D:ee,W=-.32-.124*N-.093*ue,xe=.091+w*N*.52*R+.128*X+.72*z*R,Ie=-Math.PI/2-k-s.rotation.x-.069;W=ii(W,-.376-We*.306,et),xe=ii(xe,Ie-W-c.kick*We,et),xe=ii(xe,.613,ct),xe=ii(xe,-1.542,De),W=ii(W,-.115,De),xe=ii(xe,-1.18,J),W=ii(W,-.34,J);let ze=.193+.068*N+.28*y+.034*ue-.133*et+.561*J;ae.upper.rotation.order="YZX",ae.upper.rotation.set(xe,-ye*s.rotation.y*.92-.031*et+.339*J,ze),ae.cap.rotation.z=.024+.128*y+.05*N*de*ye+.114*et+.186*J,ae.cap.rotation.x=.045*xe,ae.elbow.rotation.x=W,ae.hand.rotation.x=.039-.064*We,ae.projector.position.y=-.066+c.kick*We,ae.prism.scale.y=.09+.91*Math.max(et,J),ae.trace.visible=O.demo&&(ye===Le&&pe<.112||ve<.243),ae.trace.scale.set(1,ve<.243?2.23:Math.max(0,2.12*(1-pe/.112)),1),ae.flash.visible=pe<.094&&ye===Le||ve<.212&&ae.projector.visible,ae.flash.scale.setScalar(ve<.212?1.65:.36+.78*(1-Rr(pe/.102))),ae.wing.rotation.order="YXZ",ae.wing.rotation.set(-.083+.061*ue+.21*z,ye*(.096+.413*z+.236*X),ye*(.057+.029*ue+c.fan*(y+J*.75))),ae.flap.rotation.z=a===2?0:-.48-.83*z-.32*X-.42*J+.052*ue,ae.pod.rotation.set(.26+z*.702+.14*X,.23*ye,-ye*(.137+.123*z));let we=Math.max(z,X*.72,J*.8);ae.jet.visible=we>.012,ae.jet.scale.y=(.82+.13*Math.sin(77*I+ye)+1.116*z)*we}}function U(I,O){let F=O%au[I],G={};if(I===1&&(G={stride:1,cycle:F*pl*2*[2,2.5,1.5][a]}),I===2){let R=e.rate,X=a===2?3:a===1?5:7,z=Rr(Math.floor((F-.36)/R),0,X-1);G={fire:os(F,.05,.345,1.68,2.17),blast:F<.36?10:F-.36-z*R,hand:a===1&&z%2?-1:1}}if(I===3&&(G={thrust:os(F,.18,.463,1.07,1.57),landing:F-1.55}),I===4){let V=Rr((F-.294)/1.156);G={jump:os(F,.228,.442,1.253,1.477),lift:.47*4*V*(1-V),landing:F-(F<.5?.096:1.449)}}I===5&&(G={punch:(F-.324)*.61}),I===6&&(G={skill:(F-.52)*.49}),P(O,{...G,demo:!0})}function S(I,O,F){m+=O,_+=O,x+=O,p+=O,M+=O,b+=O,!f&&F.ground&&(m=0),f=F.ground;let G=1-Math.exp(-O*18),V=Rr(Math.hypot(F.x,F.z));V>.03&&(d=ii(d,F.x/V,G),u=ii(u,F.z/V,G)),h=ii(h,V,G),l+=c.step*O*pl*2*h,F.dashStart&&(M=0),F.boosting&&(M=Math.min(.18,M)),F.shot&&(_=0,v=a===1?-v:1),F.punch&&(x=0),F.special&&(p=0),F.hit&&(b=0),E=ii(E,_<Math.max(.32,e.rate+.08)||F.trigger?1:0,G);let R=Math.max(E,os(_,-.05,0,.153,.304));P(I,{stride:h,cycle:l,x:d,z:u,jump:f?0:Rr((17.4-F.vy)/3+.28),thrust:os(M,-.023,.053,.196,.346),fire:R,blast:_,punch:x,skill:p,impact:b,landing:m,hand:v,tilt:F.pitch})}function T(){return o[v===1?1:0].port.getWorldPosition(new B)}return A(),{root:t,reset:A,advance:S,preview:U,origin:T}}var Sw=Math.PI/2,IM=[{C:1791966,B:1388419,F:ou,A:16751371,L:2228223},{C:15280933,B:8589095,F:16729138,A:16759579,L:16772410},{C:1148547,B:1067343,F:5731718,A:14216740,L:12255001}];function PM(i,e,{C:t,B:n,F:s,A:r,L:o}){let a=new Sn(i,"helmet"+e),c=e===1,l=e===2;if(a.hull(ln,[[-.58,.39,.44,-.39],[-.34,.67,.6,-.58],[-.04,.77,.66,-.68],[.37,.72,.51,-.6],[.55,.44,.34,-.38]]),a.hull(s,[[-.28,.76,.28,-.65,.46],[.12,.82,.49,-.76,.43],[.45,.7,.5,-.62,.35],[.62,.48,.34,-.45,.3],[.66,.25,.23,-.34]]),a.hull(cf,[[-.28,.5,.723,.28],[-.08,.703,.813,.24],[.23,.74,.756,.25]]),a.hull(s,[[.058,.69,.8,.31],[.252,.778,.837,.29],[.486,.62,.587,.25],[.62,.44,.331,.21]]),a.both(n,[[0,.08],[.635,.22],[.729,.14],[.56,.01],[.183,-.066],[0,-.065]],.838,.112),a.both(s,[[0,.143],[.618,.32],[.73,.24],[.618,.128],[.168,.012],[0,.028]],.865,.098),a.both(l?_n:s,[[.343,-.187],[.62,-.031],[.768,-.12],[.67,-.427],[.485,-.56],[.31,-.401]],.71,.49),a.both(Kn,[[.377,-.273],[.592,-.13],[.53,-.393],[.396,-.49]],.731,.16),a.both(t,[[.545,-.336],[.724,-.165],[.671,-.422],[.54,-.499]],.735,.09),a.both(vi,[[.389,-.304],[.494,-.24],[.469,-.319],[.37,-.384]],.742),l){a.plate(o,[[-.536,-.048],[.536,-.048],[.514,-.135],[-.514,-.135]],.824),a.box(ln,0,.205,.824,1.25,.165,.16,.025);for(let h of[-1,0,1])a.box(o,h*.156,.2,.912,.108,.044,.019)}else a.both(672847,[[.03,-.085],[.589,.051],[.469,-.141],[.147,-.213]],.819),a.both(o,[[.058,-.092],[.53,.022],[.425,-.109],[.135,-.169]],.83),a.both(15990783,[[.125,-.092],[.397,-.027],[.314,-.083],[.169,-.126]],.837);a.hull(l?ln:_n,[[-.554,.17,.699,.328],[-.356,.36,.822,.444],[-.166,.24,.855,.566]]),a.both(c?ln:l?t:ou,[[.004,-.17],[.135,-.19],[.352,-.296],[.247,-.494],[.09,-.568],[.005,-.499]],.858,.171);for(let h of[-1,1]){for(let u=0;u<3;u++)a.box(vi,h*(.168+u*.047),-.397+u*.029,.865,.022,.093,.013,0,0,0,-h*.41);a.box(Wo,h*.324,.312,.75,.018,.218,.038,0,-.8,0,-h*.29),a.axle(h*.807,-.014,-.068,.284,.178,r),a.hull(t,[[-.365,.131,.258,-.343],[-.117,.166,.296,-.383],[.23,.132,.173,-.354],[.366,.082,.016,-.291]],h*.778,0,0,-.14),a.axle(h*.923,-.024,-.046,.185,.094,r);for(let u=0;u<3;u++)a.box(_n,h*.767,-.02+u*.064,-.437,.087,.028,.231,0,0,0,-h*.19);c?(a.hull(n,[[0,.178,.091,-.254],[.479,.171,-.088,-.449],[.93,.026,-.429,-.513]],h*.707,.001,-.041,-.19,0,-h*.48),a.hull(r,[[0,.056,.096,-.063],[.38,.019,-.033,-.157]],h*.941,.413,-.282,-.2,0,-h*.51)):l?(a.box(n,h*.817,.034,0,.348,.715,.922,.084),a.box(t,h*.883,.062,0,.331,.601,.881,.061),a.box(r,h*.9,.204,.449,.18,.074,.026)):(a.hull(t,[[0,.123,.183,-.232],[.271,.087,-.04,-.4],[.572,.021,-.442,-.523]],h*.809,.154,-.112,-.33,0,-h*.246),a.hull(r,[[0,.052,.035,-.092],[.298,.019,-.198,-.27]],h*.933,.417,-.378,-.33,0,-h*.246)),Xo(i,o,.31,h*.277,-.096,.859)}a.hull(l?n:t,[[-.577,.063,.938,.744],[-.352,.108,.958,.751],[-.197,.079,.902,.806],[-.152,.03,.879,.81]]),l?a.box(n,0,.553,.014,.61,.29,1.03,.12):(a.hull(t,[[.123,.146,.903,.484],[.365,.212,.787,-.487],[.618,.139,.534,-.537],[.78,.082,.041,-.32],[.817,.055,-.14,-.255]]),a.hull(r,[[.207,.048,.91,.791],[.362,.081,.805,.717],[.614,.048,.561,.497],[.776,.041,.053,-.021]]),a.plate(ln,[[-.097,.252],[-.074,.137],[0,.073],[.074,.137],[.097,.252]],.918,.093),a.box(o,0,.188,.931,.083,.071,.028)),a.hull(Kn,[[-.365,.46,-.405,-.64],[-.108,.683,-.466,-.76],[.123,.659,-.469,-.775]]),a.box(ln,0,.088,-.762,.86,.193,.092,.033),a.box(t,0,.105,-.817,.634,.127,.025),a.box(o,0,.11,-.837,.391,.051,.017);for(let h of[-1,1])a.box(n,h*.338,-.16,-.747,.121,.235,.054,.013,.18),a.box(r,h*.337,-.139,-.783,.081,.037,.017),a.box(_n,h*.265,.362,-.643,.018,.426,.04,0,.534);a.finish()}function LM(i,e,{C:t,B:n,F:s,A:r,L:o}){let a=new Sn(i.chest,"chest"+e);a.hull(vi,[[-.367,.408,.345,-.344],[-.166,.609,.412,-.409],[.2,.731,.374,-.434],[.35,.554,.31,-.334]]),a.hull(n,[[-.29,.401,.537,-.347],[.043,.754,.595,-.393],[.29,.694,.486,-.38]]),a.hull(t,[[-.124,.657,.58,-.345],[.133,.832,.553,-.465],[.326,.673,.458,-.316]]),a.cyl(cf,0,.397,0,.324,.261);for(let l of[-1,1]){a.plate(s,[[.123,.155],[.742,.295],[.8,.162],[.451,.004],[.223,-.033]],.618,.203,l),a.plate(Kn,[[.148,.048],[.72,.182],[.461,.011],[.223,-.033]],.625,.018,l),a.plate(n,[[.341,-.035],[.695,.08],[.581,-.222],[.253,-.285]],.577,.15,l),a.plate(vi,[[.35,-.061],[.635,.024],[.555,-.173],[.315,-.223]],.592,.084,l);for(let h=0;h<3;h++)a.box(r,l*(.434+h*.017),-.171+h*.057,.613,.199,.028,.056,.22,0,.257*l);a.box(_n,l*.604,.287,-.076,.202,.139,.574,.032)}a.plate(ln,[[-.247,.236],[.247,.236],[.198,-.084],[0,-.291],[-.198,-.084]],.669,.164),a.plate(t,[[-.202,.202],[.202,.202],[.121,-.074],[0,-.169],[-.121,-.074]],.691,.047),a.plate(vi,[[-.174,.118],[.174,.118],[0,-.097]],.709),a.plate(o,[[-.119,.088],[.119,.088],[0,-.042]],.726),Xo(i.chest,o,.38,0,.049,.753),a.finish();let c=new Sn(i.base,"hip"+e);c.cyl(_n,0,.37,0,.35,.49,0,0,10);for(let l=0;l<3;l++)c.cyl(ln,0,.228+l*.095,0,.396,.051,0,0,10);c.hull(n,[[-.149,.488,.334,-.371],[.071,.637,.427,-.401],[.181,.546,.381,-.32]]),c.hull(t,[[-.161,.114,.563,.302],[.138,.196,.551,.303],[.213,.157,.477,.325]]),c.box(r,0,.083,.569,.202,.114,.034,.016);for(let l of[-1,1])c.hull(s,[[-.239,.156,.442,-.452],[-.046,.173,.393,-.371],[.126,.107,.302,-.289]],.666*l,.04,0,0,0,.312*l),c.box(n,l*.733,-.068,.428,.113,.081,.061);c.finish()}function DM(i,e,t,n,s){let{C:r,B:o,F:a,A:c,L:l}=n,h=new Sn(i,"wing"+t);if(t===0){h.plate(ln,[[-.1,-.25],[.046,.242],[1.599,1.393],[1.325,.63],[.391,-.22]],.062,.214),h.plate(r,[[.059,.162],[1.665,1.482],[1.315,.761],[.523,.13],[.394,.155],[.018,-.192]],.133,.16),h.plate(ou,[[.548,.613],[1.665,1.482],[1.467,1.072],[.709,.516]],.16,.193),h.plate(o,[[.365,.055],[1.35,.838],[1.196,.591],[.423,-.09]],.176,.159),h.plate(c,[[.665,.216],[.79,.314],[.712,.19],[.596,.103]],.184),h.plate(Kn,[[.024,-.194],[1.276,.56],[.938,.121],[.156,-.415]],-.018,.15),h.plate(r,[[.078,-.318],[.763,.001],[.619,-.179],[.075,-.463]],.071,.135),h.plate(o,[[.078,-.211],[1.144,.562],[.941,.179],[.323,-.315]],-.154,.038),h.plate(l,[[.309,-.199],[1.06,.359],[.941,.197],[.336,-.216]],-.197,.015),h.plate(r,[[.081,.076],[1.585,1.379],[1.42,.966],[.45,.171]],-.157,.036),h.plate(Kn,[[.711,.575],[1.585,1.379],[1.451,1.096],[.934,.544]],-.197,.022),h.plate(_n,[[.285,-.044],[1.427,1.009],[1.294,.657],[.641,.097]],-.168,.028),h.plate(ln,[[.817,.382],[1.219,.764],[1.131,.561],[.762,.277]],-.197,.024);for(let d=0;d<3;d++)h.plate(c,[[.774,.295],[.807,.324],[.807,.391],[.774,.364]],-.225,.016,1,.079*d,.069*d);h.plate(Kn,[[.117,-.119],[.59,-.521],[.704,-1.365],[.252,-.781]],-.003,.18),h.plate(r,[[.228,-.396],[.526,-.609],[.701,-1.36],[.326,-.824]],.012,.048),h.plate(o,[[.25,-.414],[.535,-.664],[.687,-1.299],[.429,-.938]],-.189,.02),h.plate(c,[[.4,-.683],[.484,-.756],[.517,-.928],[.448,-.851]],-.212,.014)}else if(t===1)for(let d=0;d<3;d++){let f=.13-.294*d,m=1.34-d*.107,_=f+1.208-d*.492;h.plate(o,[[0,f-.12],[.474,f+.323],[m,_],[m-.28,_-.601],[.267,f-.263]],.04,.13),h.plate(r,[[.16,f],[.474,f+.323],[m,_],[m-.489,_-.65]],.118,.104),h.plate(c,[[m-.403,_-.371],[m,_],[m-.176,_-.26]],.141),h.plate(r,[[.213,f+.056],[.476,f+.241],[m-.043,_-.07],[m-.231,_-.422]],-.098,.053),h.plate(c,[[m-.379,_-.397],[m-.055,_-.088],[m-.201,_-.339]],-.16,.016)}else{h.hull(ln,[[-.89,.227,.188,-.246],[-.59,.387,.305,-.361],[.813,.368,.274,-.394],[1.18,.265,.141,-.322]],.383),h.hull(r,[[.413,.356,.323,-.379],[.898,.406,.312,-.416],[1.14,.381,.213,-.382],[1.298,.241,.093,-.311]],.383),h.box(ln,.39,.796,.313,.57,.454,.075,.04);for(let d=0;d<3;d++)h.box(c,.39,.696+d*.102,.363,.387,.042,.023),h.box(Wo,.39,.573+d*.143,-.416,.514,.063,.066);h.box(Kn,.38,.136,-.037,.739,.195,.703,.041)}h.finish();let u=new Sn(e,"pod"+t);u.hull(o,[[-.281,.207,.257,-.268],[.116,.253,.304,-.322],[.529,.162,.16,-.259]]),u.box(r,0,.169,-.233,.382,.428,.211,.042);for(let d=0;d<3;d++)u.box(vi,0,.05+d*.086,-.345,.296,.051,.022);return u.cyl(_n,0,-.281,0,.276,.204,0,0,12,.19),u.cyl(ln,0,-.389,0,.226,.061),u.cyl(l,0,-.421,0,.187,.026),u.cyl(16449535,0,-.439,0,.115,.018),u.finish(),Xo(e,l,.58,0,-.464,0),Tm(Wt(e,0,-.452,0),l,.196)}function UM(i,e,{C:t,F:n,A:s,L:r,B:o},a){let c=e===2,l=e===1,h=new Sn(i.cap,"cap"+e);h.hull(o,[[-.243,.311,.289,-.344],[-.159,.477,.477,-.437],[.174,.446,.409,-.464],[.243,.211,.296,-.273]]),h.hull(c?t:n,[[-.14,.421,.485,-.493,.18,.031],[.129,.53,.514,-.491,.166,.116],[.345,.365,.27,-.377,.205,.076]]),h.plate(t,[[-.356,.169],[.012,.388],[.567,.437],[.784,.193],[.476,.078],[-.314,-.029]],.536,.638),h.plate(c?Kn:n,[[.023,.382],[.598,.49],[.859,.198],[.665,.227],[.506,.341],[-.117,.306]],.562,.717),h.plate(o,[[-.326,.005],[.497,.092],[.772,.185],[.582,.023],[.064,-.074],[-.257,-.084]],.553,.165),h.plate(s,[[.321,.278],[.425,.291],[.507,.155],[.403,.148]],.554),h.plate(ln,[[-.127,-.141],[.483,-.057],[.415,-.273],[-.192,-.264]],.494,.161);for(let p=0;p<4;p++)h.box(_n,p*.114-.048,-.168,.504,.061,.119,.028,0,0,-.27);h.box(o,.085,.13,-.456,.86,.193,.131,.027,0,0,.09),h.box(Kn,.056,.141,-.529,.61,.051,.027,0,0,.09),l&&h.plate(t,[[.094,.318],[.913,.966],[.654,.361],[.366,.244]],.091,.253),c&&(h.box(_n,.519,-.081,-.011,.337,.564,1.04,.06),h.box(s,.556,.038,.525,.156,.085,.039)),h.finish();let u=Qh(i.cap,"0"+(e+1),"#f9fcff",.022,.182,.56,.51,.196);u.scale.x=a;let d=new Sn(i.upper,"upper"+e);d.cyl(ln,0,-.284,0,.193,.561),d.hull(Kn,[[-.49,.139,.16,-.191],[-.391,.226,.219,-.249],[-.171,.19,.195,-.22]]),d.axle(0,-.526,0,.168,.457,s),d.finish();let f=new Sn(i.elbow,"elbow"+e);f.hull(vi,[[-.579,.18,.162,-.154],[-.082,.202,.161,-.209]]),f.hull(l?t:n,[[-.507,.239,.234,-.246],[-.376,.293,.296,-.312],[-.077,.243,.208,-.255],[.009,.197,.035,-.213]]),f.plate(o,[[-.204,-.394],[-.128,-.169],[.156,-.139],[.247,-.295],[.103,-.46]],.311,.091),f.box(s,.021,-.249,.324,.17,.049,.025),f.hull(t,[[-.56,.108,.18,-.203],[-.443,.134,.28,-.257],[-.057,.109,.211,-.267],[.142,.047,-.021,-.249]],.24),f.box(ln,.283,-.221,-.247,.169,.356,.138,.024);for(let p=0;p<3;p++)f.box(_n,.277,-.344+p*.091,-.321,.134,.042,.023);l&&f.plate(s,[[.313,-.12],[.489,.198],[.407,-.384],[.31,-.559]],.061,.244),f.finish();let m=new Sn(i.hand,"hand"+e);m.box(ln,0,-.118,0,.38,.333,.368,.052);for(let p=0;p<4;p++)m.box(_n,p*.088-.133,-.108,.152,.081,.171,.156,.018),m.box(vi,p*.087-.129,-.223,.152,.078,.098,.142,.018);m.box(_n,-.17,-.081,.07,.139,.19,.234,.029,-.44),m.finish();let _=new Sn(i.projector,"prism"+e);_.hull(ln,[[-.78,.123,.075,-.133],[-.654,.159,.115,-.172],[-.163,.204,.164,-.197],[.273,.131,.125,-.159]]),_.hull(c?t:Kn,[[-.59,.168,.119,-.137],[-.152,.207,.184,-.213],[.16,.16,.169,-.197]]),_.box(o,0,-.232,.179,.192,.429,.074,.024),_.box(r,0,-.25,.223,.044,.264,.023);for(let p=0;p<3;p++)_.box(_n,0,.057+p*.061,-.194,.236,.023,.033);_.cyl(_n,0,-.763,-.03,.176,.135,0,0,8,.164),_.cyl(vi,0,-.841,-.03,.149,.035),_.cyl(r,0,-.866,-.03,.117,.027),_.finish(),i.prism=Wt(i.projector,0,-.865,-.03);let x=new Sn(i.prism,"tip"+e);for(let p of[-1,1])x.hull(o,[[-.594,.024,.033,-.039],[-.371,.065,.115,-.116],[.081,.058,.151,-.139]],.134*p),x.hull(Kn,[[-.481,.015,.075,-.044],[-.072,.024,.124,-.11]],.186*p);x.cyl(r,0,-.232,0,.049,.49,0,0,8,.083),x.finish(),i.port=Wt(i.prism,0,-.512,0),i.flash=Wt(i.port),i.flash.scale.setScalar(.01),i.trace=Wt(i.port),Ln(i.trace,new Ei(.044,.015,1,8),r,0,-.5,0),Ln(i.trace,new Ei(.021,.009,1,8),16777215,0,-.5,.021),Xo(i.flash,r,1.38,0,-.154,0),Ln(i.flash,new zs(.142),16777215,0,-.149,0).scale.set(1,2.45,1);for(let p=0;p<5;p++){let M=p*Math.PI*2/5,b=Ln(i.flash,new zs(.038),r,0,-.085,0);b.scale.y=7,b.rotation.set(.25,M,.97,"YXZ")}}function FM(i,e,{F:t,C:n,A:s,B:r}){let o=new Sn(i.skirt,"tasset"+e);o.hull(t,[[-.356,.244,.144,-.071],[-.255,.269,.163,-.077],[.052,.208,.09,-.086]]),o.plate(Kn,[[-.19,-.136],[.218,-.088],[.248,-.268],[-.226,-.316]],.169,.06),o.box(ln,0,-.249,.174,.297,.042,.023,0,0,0,.08),o.box(s,.107,-.238,.192,.064,.044,.027),o.finish();let a=new Sn(i.thigh,"leg"+e);a.hull(Wo,[[-.391,.165,.154,-.159],[-.276,.213,.233,-.227],[-.051,.197,.187,-.21]]),a.axle(0,-.45,0,.157,.449,_n),a.finish();let c=new Sn(i.knee,"shin"+e);c.hull(ln,[[-.45,.164,.197,-.2],[-.347,.26,.24,-.271],[-.014,.21,.192,-.206]]),c.hull(t,[[-.441,.292,.342,-.349],[-.352,.328,.381,-.381],[-.107,.287,.24,-.304],[.014,.169,.17,-.232]]),c.hull(n,[[-.276,.095,.397,.234],[-.058,.2,.369,.136],[.078,.16,.267,.064],[.118,.086,.201,.05]]),c.box(r,0,-.084,.371,.201,.103,.039,.013),c.box(s,0,-.082,.399,.129,.035,.011),c.axle(.259,-.291,-.021,.154,.122,s),c.box(ln,.007,-.266,-.312,.383,.206,.132,.026),c.box(_n,.009,-.262,-.385,.283,.038,.022),c.finish();let l=new Sn(i.ankle,"foot"+e);l.hull(vi,[[-.28,.314,.564,-.311],[-.24,.383,.681,-.327],[-.142,.369,.657,-.34]]),l.hull(r,[[-.172,.382,.681,-.326],[-.066,.348,.636,-.322],[.04,.271,.325,-.242]]),l.hull(n,[[-.119,.348,.675,.052],[-.02,.326,.578,.034],[.08,.232,.331,.011]]),l.hull(t,[[.009,.243,.53,.079],[.102,.252,.374,-.207],[.139,.187,.28,-.142]]),l.box(s,.124,-.134,.682,.117,.041,.023),l.box(_n,.015,-.101,-.313,.464,.093,.063),l.box(ln,0,-.279,.149,.483,.021,.809);for(let h=0;h<6;h++)l.box(_n,0,-.288,-.199+h*.139,.41,.012,.046);l.finish()}function Am(i,e){let t=e?.colors??IM[i],n=new Jt,s=Wt(n,0,1.112,0),r=Wt(s,0,.67,0),o={index:i,root:n,base:s,chest:r,head:Wt(r,0,1.006,.037),sides:[]};e?e.helmet(o.head):PM(o.head,i,t),LM(o,i,t);let a=new Sn(r,"pack"+i);a.hull(ln,[[-.417,.396,-.361,-.733],[-.18,.547,-.369,-.873],[.427,.491,-.304,-.779]]),a.box(t.C,0,.057,-.815,.611,.672,.178,.047),a.box(vi,0,.089,-.911,.392,.376,.073,.027);for(let c=0;c<4;c++)a.box(Wo,0,-.051+c*.092,-.96,.281,.04,.039);a.box(t.A,0,-.212,-.912,.211,.061,.031),a.finish();for(let c of[-1,1]){let l=Wt(r,c*.946,.091,0);l.scale.x=c;let h=Wt(s,.466*c,0,0);h.scale.x=c;let u={s:c,anchor:l,upper:Wt(l),cap:Wt(l),hip:h,thigh:Wt(h),skirt:Wt(h,-.086,.1,.416)};u.elbow=Wt(u.upper,0,-.526,0),u.hand=Wt(u.elbow,0,-.559,0),u.projector=Wt(u.elbow,.433,-.066,.044),u.projector.visible=c===1||i===1,u.knee=Wt(u.thigh,0,-.45,0),u.ankle=Wt(u.knee,0,-.45,0),u.wing=Wt(r,.651*c,.153,-.826),u.wing.scale.x=c,u.pod=Wt(r,.527*c,-.094,-.849),u.jet=DM(u.wing,u.pod,i,t,c),u.flap=Wt(u.wing,.193,-.161,-.204);let d=new Sn(u.flap,"fin"+i);if(i!==2)d.plate(t.B,[[0,0],[.444,.157],[1.344,.184],[.687,-.133],[.115,-.24]],.061,.147),d.plate(t.C,[[.052,.034],[.439,.123],[1.29,.179],[.662,.002],[.194,-.153]],.079,.041),d.plate(Kn,[[.049,-.032],[1.12,.121],[.732,.007],[.098,-.123]],-.093,.031),d.plate(t.L,[[.204,-.088],[.889,.04],[.652,-.061],[.269,-.151]],-.126,.015);else{d.box(ln,.175,-.15,-.103,.522,.612,.179,.044);for(let f=0;f<4;f++)d.box(Wo,.169,-.331+.111*f,-.2,.406,.059,.073,.011)}d.finish(),UM(u,i,t,c),FM(u,i,t),o.sides.push(u)}return e?e.assemble(o):Em(o,$n[i])}function Cm(i,e){let t=2.5*e;return $t.clamp(i*(1-Math.exp(-15*e)),-t,t)}function Rm(i,e){let t=i.map(o=>({...o,w:o.w+.32,d:o.d+.32,h:o.h+.16})),n=new B,s=1;function r(o,a,c){let l=o.position,h=a.distanceTo(l),u=1;if(e){let d=Math.max(1,Math.ceil(h/.14));for(let f=1;f<=d;f++)if(n.lerpVectors(a,l,f/d),e(n.x,n.z)+.18>=n.y){u=Math.max(0,(f-1)/d-.16/h);break}}for(let d of t){if(!cl(a,n.lerpVectors(a,l,u),d))continue;let f=0,m=u;for(let _=0;_<10;_++){let x=(f+m)/2;cl(a,n.lerpVectors(a,l,x),d)?m=x:f=x}u=f}return s=Math.min(u,$t.lerp(s,u,1-Math.exp(-9*c))),l.lerpVectors(a,l,s),s}return{move:r,get fraction(){return s},reset(){s=1}}}function Im(){let i=null,e=new Map,t=[];function n(){for(let[o,a]of t)o.material=a;t.length=0;for(let o of e.values())o.dispose();e.clear(),i=null}function s(o){if(!e.has(o)){let a=o.clone();a.onBeforeCompile=o.onBeforeCompile,a.transparent=!0,a.depthWrite=!1,a.forceSinglePass=!0,e.set(o,a)}return e.get(o)}function r(o,a){if(i&&(o!==i||a>=1)&&n(),!(a>=1)){i||(i=o,o.traverse(c=>{let l=c.material;l&&(t.push([c,l]),c.material=Array.isArray(l)?l.map(s):s(l))}));for(let[c,l]of e)l.opacity=c.opacity*a,l.alphaTest=c.alphaTest*a}}return{set:r,restore:n}}var Pm=16777215,Ir=4447743,lu={transparent:!0,blending:ti,depthWrite:!1,fog:!1,toneMapped:!1},NM=matchMedia("(prefers-reduced-motion: reduce)").matches,ml=()=>new B,gl=i=>i-Math.floor(i);function cu(i,e){let n=e?.def(i.effect)[0]?.color?.clone()||new qe(i.hp<100?16763718:Ir);return(n.r+n.g+n.b<.08||Math.min(n.r,n.g,n.b)>.9)&&n.set(i.hp<100?16759366:Ir),n}function qo(i,e,t,n=!1){let s=new zi(new Ti({...lu,map:e,color:t}));return n&&Wi(s.material),s.renderOrder=n?2:4,i.add(s),s}function Lm(i,e,t){let n=new Pt(new xi(e,t,80),new on({...lu,side:tn}));return n.rotation.x=-Math.PI/2,i.add(n),n}function df(i,e){let t=new Jt;i.add(t);let n=new Jt;t.add(n);let s=qo(n,null,Ir,!0),r=qo(n,null,Pm),o=Lm(n,.98,1),a=Lm(n,.93,1),c=Array.from({length:10},()=>qo(n,null,Ir)),l=Array.from({length:8},()=>({glow:qo(t,null,Ir,!0),fire:qo(t,null,Pm),star:qo(t,null,Ir)})),h=new Ot,u=new Float32Array(72),d=new Float32Array(96);h.setAttribute("position",new Ht(u,3).setUsage(Po)),h.setAttribute("color",new Ht(d,4).setUsage(Po));let f=new Pt(h,new on({...lu,blending:Jn,side:tn,vertexColors:!0}));f.frustumCulled=!1,f.material.forceSinglePass=!0,t.add(f);let m=ml(),_=ml(),x=96,p=new Float32Array(x*3),M=new Float32Array(x*3),b=new Ot;b.setAttribute("position",new Ht(p,3).setUsage(Po)),b.setAttribute("color",new Ht(M,3).setUsage(Po));let v=new Ea(b,new Mo({...lu,vertexColors:!0,size:.13}));v.frustumCulled=!1,t.add(v);let E=ml(),A=ml(),P=ml(),U=[5499647,10195967,5636046,6601471,10024191],S=null,T="",I=10,O=0,F=new qe(Ir),G=new qe,V=[];function R(z,se){z.material.map=se,z.material.needsUpdate=!0}function X(z,se,pe){let j=e.model.asset?.fx;if(t.visible=!!j&&!pe&&e.hp>0&&!e.down,!t.visible)return;let ve=e.litSkills||[],Ee=ve.at(-1),Ue=S!==e.model;if(Ue){S=e.model,G.set(U[(e.u.card?.id||0)%U.length]);let D=j.jetColor;D&&G.lerp(D,.29);for(let ee of l)R(ee.glow,j.image(22)),ee.glow.material.color.copy(G),R(ee.fire,j.image(22)),R(ee.star,j.image(371)),ee.star.material.color.copy(G);R(s,j.image(22)),R(r,j.image(27)),R(v,j.image(22))}let Le=ve.map(D=>D.id).join("/");if(Ue||Le!==T){T=Le,I=Ee?0:3,V=ve.flatMap(D=>j.def(D.effect)).filter(D=>j.maps.has(D.tex)),F=Ee?cu(Ee,j):G.clone();for(let D of[s,r,a,o])D.material.color.copy(F);c.forEach((D,ee)=>{let J=V[ee%V.length];R(D,j.image(J?.tex||22)),D.material.color.copy(J?.color||F)})}I+=se;let k=e.size;t.position.copy(e.p),n.visible=!!Ee;let $=NM?0:Math.max(0,1-I/1.2),ue=e.ground?0:.18;O+=((e.powered||e.lift?1:ue)-O)*(1-Math.exp(-se*17));let de=Ee?.hp<100?1:.54;Ee&&(s.position.set(0,1.68*k,0),s.scale.setScalar((5.3+$*2)*k),s.material.opacity=(.24+.045*Math.sin(z*4))*de+$*.26,r.position.copy(s.position),r.scale.set(8*k,.72*k,1),r.material.opacity=$*1.12,a.position.y=k*.23,a.scale.setScalar((1.25+4*(1-$))*k),a.material.opacity=$*.98,o.scale.setScalar((1.45+Math.sin(z*3)*.12)*k),o.position.y=(.25+gl(z*.67)*3.2)*k,o.material.opacity=Math.sin(gl(z*.67)*Math.PI)*de*.35,c.forEach((D,ee)=>{let J=gl(z*.55+ee*.382),Q=(1.15+.59*Math.sin(J*Math.PI)+$*.8)*k,y=z*.85+ee*2.4,N=V[ee%V.length];D.position.set(Q*Math.cos(y),k*(.1+J*3.95),Q*Math.sin(y));let ae=Math.min(1.26,(N?.size||.5)*.78)*k*(1+$);D.scale.set(ae,ae*1.42,1),D.material.rotation=y*.22,D.material.opacity=(.64*de+$*.52)*Math.sin(J*Math.PI)}));let be=S.emitters(),Ne=Math.max(1,Math.min(be.length,l.length));E.set(0,1.65*k,0),A.copy(e.speed).setY(e.vy).multiplyScalar(-.13),A.lengthSq()<.01&&A.set(0,0,-.38).applyQuaternion(e.model.root.quaternion),m.set(1,0,0).applyQuaternion(e.model.root.quaternion),f.visible=O>.08,h.setDrawRange(0,Ne*3);for(let D=0;D<l.length;D++){let ee=l[D],J=be[Math.floor(D*be.length/Ne)]||E,Q=D<Ne&&O>.025;for(let je of[ee.fire,ee.glow,ee.star])je.visible=Q;if(!Q)continue;let y=(1+.08*Math.sin(z*36+D))*O*k*(Ne<4?1.32:1),N=J.dot(m);_.copy(J).addScaledVector(A,.53*O),_.addScaledVector(m,N*.88*O),_.y+=((J.y-1.9*k)*1.4-.48)*O;let ae=_.distanceTo(J);ae>3.5*k&&_.lerp(J,1-3.5*k/ae);let ye=.22*y;P.copy(J).addScaledVector(m,-ye),P.y-=ye,P.toArray(u,D*9),P.copy(J).addScaledVector(m,ye),P.y+=ye,P.toArray(u,D*9+3),_.toArray(u,D*9+6);for(let je=0;je<3;je++){let tt=D*12+je*4;d[tt]=G.r*.42,d[tt+1]=G.g*.9,d[tt+2]=G.b,d[tt+3]=je===2?.04:O*.88}ee.glow.position.copy(J),ee.fire.position.copy(J),ee.star.position.copy(J),ee.glow.scale.setScalar(y*3.2),ee.glow.material.opacity=.91,ee.fire.scale.setScalar(y*.92),ee.fire.material.opacity=1.55,ee.star.scale.setScalar(y*1.48),ee.star.material.opacity=.82}h.attributes.position.needsUpdate=h.attributes.color.needsUpdate=!0;let Ze=O>.02?x:Ee?32:12;if(v.visible=!!Ee||O>.02||Ne>0,!!v.visible){b.setDrawRange(0,Ze),v.material.size=k*(.31+$*.18);for(let D=0;D<Ze;D++){let ee=D>=32||!Ee,J=gl(D*.6180339+z*(ee?3.8:.82)),Q=D*2.39996+z*1.5;if(ee){let ae=be[D%Ne]||E;P.copy(ae).addScaledVector(A,J),P.x+=Math.cos(Q)*J*k,P.y+=Math.sin(Q)*J*k}else{let ae=k*(1.22+gl(D*.381)*.82+$*1.18);P.set(Math.cos(Q)*ae,(.16+4.25*J)*k,Math.sin(Q)*ae)}P.toArray(p,D*3);let y=ee?G:F,N=ee?Math.max(.14,O)*(1-J)*2.2:Math.sin(J*Math.PI)*(de+.5+$);M[D*3]=y.r*N,M[D*3+1]=y.g*N,M[D*3+2]=y.b*N}b.attributes.position.needsUpdate=b.attributes.color.needsUpdate=!0}}return{update:X,dispose(){t.removeFromParent(),t.traverse(z=>{z.isSprite||z.geometry?.dispose(),z.material?.dispose()})}}}var He=i=>document.querySelector(i),fn=(i,e,t)=>Math.min(t,Math.max(e,i)),si=(...i)=>new B(...i),Dm=new Va(1,1),OM=new Ei(1,1,1,8),BM=new Ha(1,.025,6,48),ff=new Map;function hu(i,e,t,n){return ff.has(t)||ff.set(t,new on({color:t})),Ln(i,e,ff.get(t),n.x,n.y,n.z)}function Nt(i){return i.p.clone().add(si(0,1.56*i.size,0))}function pf(i,e,t=0){return Math.abs(i.x-e.x)<e.w/2+t&&Math.abs(i.z-e.z)<e.d/2+t}function Um({models:i,loadOther:e,opponent:t,world:n,selected:s,mapIndex:r,camera:o,popup:a,beep:c,sample:l,silence:h,exit:u,finish:d}){let{scene:f}=n,m=i[s].asset?5:1,_=new Jt;for(let g of[...f.children])g.isLight||_.add(g);_.scale.setScalar(m),f.add(_);let x=f.fog,p=o.far;x&&(x.near*=m,x.far*=m),o.far=p*m,o.updateProjectionMatrix();let M=n.groundAt?(g,H)=>n.groundAt(g/m,H/m)*m:()=>0,b=(n.bounds||[22.93,22.93]).map(g=>g*m),v=n.blocks.map(({g,x:H,z:Z,w:me,d:_e,h:fe})=>({g,x:H*m,z:Z*m,w:me*m,d:_e*m,h:fe*m}));He("#field").dataset.terrainScale=m;function E(){if(m===1)return[0,0];let g=[0,0],H=1/0;for(let Z=-30;Z<=30;Z+=5)for(let me=-30;me<=30;me+=5){let _e=Math.hypot(me,Z)*.03;if(_e>=H)continue;let fe=M(me,Z);for(let Xe=-12;Xe<=20;Xe+=2)for(let nt of[-1,0,1]){let le=si(me+nt,0,Z+Xe),it=M(le.x,le.z);_e+=Math.min(5,Math.abs(it-fe))*.035,v.some(Ye=>pf(le,Ye,.5)&&Ye.h>it)&&(_e+=10)}_e<H&&(g=[me,Z],H=_e)}return g}let[A,P]=E();v.forEach(g=>g.g.visible=!0);function U(g,H){if(v.some(me=>cl(g,H,me)))return"wall";let Z=n.groundAt?Math.max(1,Math.ceil(g.distanceTo(H)/.45)):1;for(let me=1;me<=Z;me++){let _e=me/Z;if(M(g.x+(H.x-g.x)*_e,g.z+(H.z-g.z)*_e)>=g.y+(H.y-g.y)*_e)return"ground"}return null}let S=(g,H)=>!!U(g,H),T=new AbortController,I=(g,H,Z)=>g.addEventListener(H,Z,{signal:T.signal}),O=new Set,F=new Set,G=new Map,V=He("#pad"),R=["fire","boost","jump","strike","ult","assist"],X=!1,z=null,se=0,pe=0,j=0,ve=90,Ee=0,Ue=0,Le=0,k=0,$=!1,ue=0,de=0,be=[],Ne=[],Ze=si(0,0,-1),D=0,ee=0,J={u:s,m:r,shots:0,hits:0,damage:0,taken:0,dashes:0},Q=(g,H)=>{let Z=H?.model||i[g],me=Z.combatScale??1,_e=tu(f,3.83*me);return Z.root.scale.setScalar(me),f.add(Z.root),{i:g,model:Z,size:me,p:Z.root.position,base:H?.unit||$n[g],u:{...H?.unit||$n[g]},shade:_e}},y=Q(s),N=Q((s+1+r%2)%3,t),ae=[df(f,y),df(f,N)],ye=He("#boostGauge"),je=He("#perkAlert"),tt=He("#speedFX");ye.hidden=!y.model.asset,He("#hud").classList.toggle("localHUD",!!y.model.asset);let L=0,w,q=f.background;He("#target").classList.toggle("compact",!!N.model.asset);let ne=(y.size+N.size)*.5,he=null,re=0,Ge=He("#weapons"),Te=[...Ge.children],Ae=y.model.weapons,Oe=y.model.finisher,Se=He("#hud"),Fe=He("#sight"),et=He("#assist"),We=new Map,De=si(),ct=si(),W=0,xe=!1,Ie=!1,ze=!1;et.hidden=Fe.hidden=!Ae;let we=()=>!!(O.has("KeyF")||ze||[...G.values()].includes("assist")),ge=Rm(v,n.groundAt&&M),Je=Im(),te=g=>Math.atan2(Math.sin(g),Math.cos(g)),Ce=()=>y.u.card?.gear.map((g,H)=>g?.power===0?/修理/.test(g.name)?"\u4FEE\u7406":/增幅/.test(g.name)?"\u589E\u5E45":/突进/.test(g.name)?"\u7A81\u8FDB":"\u9690\u8EAB":g?.type===1?H?"\u683C\u6597":"\u8FD1\u51FB":/磁轨炮|电磁加农炮/.test(g?.name)?"\u78C1\u8F68\u70AE":g?.type===3?H===2?"\u91CD\u5149\u675F":"\u5149\u675F":null),Me=Ce(),Be=He("#transform"),ht={model:y.model,unit:y.base},lt=null,rt=!1,ft=null,st=0,pt=!1;Be.hidden=!y.u.card?.other,Be.disabled=!0,Be.classList.remove("alt","timed"),y.u.card?.other&&(Be.querySelector("span").textContent="\u88C5\u914D\u4E2D",e(y.u.card).then(g=>{if(pt){g.model.dispose();return}lt=g,Be.disabled=!1,Be.querySelector("span").textContent="\u53D8\u5F62"}).catch(g=>{pt||(console.warn("\u5F62\u6001\u88C5\u914D\u5931\u8D25",g.message),Be.querySelector("span").textContent="\u672A\u9002\u914D")})),I(Be,"click",()=>{!yn.paused&&!xt&&F.add("transform")});let zt=He("#cut"),nn={melee:"\u8FD1\u51FB",shell:"\u70AE\u5F39",rapid:"\u901F\u5C04",beam:"\u5149\u675F",heavy:"\u91CD\u5C04"},Rt=1,xt=null,wt=null,zr=0,kr="",Vr=0;Ge.hidden=!Ae,He("#strike").hidden=!!Ae,ke(),He("#fire span").textContent="\u5C04\u51FB";let us=He("#fire"),Hr=us.querySelector("i"),pu=Hr.innerHTML;function C(g,H){let Z=y.u.card?.gear[H];g.hidden=!Ae[H];let me=Me?.[H]||nn[Ae[H]]||"",_e=Z?.name||me;g.title=_e,g.querySelector("span").textContent=me,g.setAttribute("aria-label",H+1+"\u53F7 "+_e),g.hidden||ll(g.querySelector("i"),al(Z,H,Ae[H]))}function Y(g){He("#field").dataset.weapon=String(g+1),He("#fire span").textContent=Me?.[g]||nn[Ae[g]];let H=Te[g].title;us.title=H,us.setAttribute("aria-label","\u4F7F\u7528 "+H),ll(Hr,Te[g].querySelector("i").dataset.icon);for(let[Z,me]of Te.entries())me.setAttribute("aria-pressed",Z===g)}function ie(g){!Ae?.[g]||xt||wt||y.stun>0||ft||(Rt!==g&&(y.queuedMelee=null),Rt!==g&&y.auxWait&&(y.auxWait=0),Rt!==g&&y.action&&(y.action.swap=!0),Rt=g,Y(g),y.windup=null,y.heldFire=!1)}Ae?(Te.forEach((g,H)=>{C(g,H),I(g,"pointerdown",Z=>{Z.pointerType==="touch"&&!yn.paused&&!yn.waiting&&ie(H)}),I(g,"click",Z=>{!yn.paused&&!yn.waiting&&Z.pointerType!=="touch"&&ie(H)})}),ie(Ae[1]?1:Ae.findIndex(Boolean))):delete He("#field").dataset.weapon;function oe(g){if(rt===g)return;let H=rt?lt:ht,Z=g?lt:ht;H.rack=y.rack,H.slot=Rt,Je.restore();let me=H.model.root,{model:_e,unit:fe}=Z;me.removeFromParent(),me.scale.setScalar(1),_e.reset(),_e.root.position.copy(me.position),_e.root.rotation.copy(me.rotation),_e.root.visible=!0,f.add(_e.root),rt=g,y.model=_e,y.p=_e.root.position,y.size=fn(_e.rawHeight*.1,1.05,2.55)/3.77,rt||(y.size=_e.combatScale),_e.root.scale.setScalar(y.size),y.shade.scale.setScalar(y.size/ht.model.combatScale),ne=(y.size+N.size)*.5,y.queuedMelee=null,y.base=fe,y.u={...fe,hp:y.u.hp},y.rack=Z.rack||Qd(y.u.card);let Xe=y.en/y.cap;y.lastHP=null,Gr(y),y.en=Xe*y.cap,Ae=_e.weapons,Oe=_e.finisher,Me=Ce(),Rt=Z.slot??(Ae[1]?1:Ae.findIndex(Boolean)),Te.forEach(C),Y(Rt),ke(),Be.classList.toggle("alt",rt),Be.hidden=rt&&!ht.unit.card.reversible}function K(){if(!lt||wt||st||ft||y.stun||y.striking>0||y.auxWait||y.windup!==null||y.hp<=0||Be.hidden)return;let g=!rt,H=g?lt:ht,Z=H.unit.card.id>y.u.card.id?"change_ma":"change_ms";(H.model.asset.clips.has(Z)||!y.model.asset.clips.has(Z))&&oe(g);let _e=y.model.asset.clips.get(Z),fe=fn((_e?.end||23)/60,.32,.88);ft={next:g,age:0,key:_e?Z:null,duration:fe},st=fe+1.35,y.action={x:0,z:0},y.windup=null,y.heldFire=!1,y.cd=Math.max(y.cd,fe),js(y),l(y.model.asset.fx.sound(Z),.17)||c(270,.27,840)}function Re(g){if(!lt)return;st=Math.max(0,st-g);let H=rt?ht:lt;if(H.rack){let Z=H.unit.card,me=Kd(Z,y.hp*Z.hp/y.u.hp,y.sp,y.lastLife);ef({rack:H.rack,mods:me},g)}ft&&(ft.age+=g,(ft.age>=ft.duration||y.stun)&&(oe(ft.next),ft=null,xn(y.u.card.title+"\u3000\xB7\u3000"+y.u.name,.85))),F.has("transform")&&K(),Be.querySelector("span").textContent=ft?"\u53D8\u5F62\u4E2D":st?st.toFixed(1)+"s":rt?"\u8FD8\u539F":"\u53D8\u5F62",Be.classList.toggle("timed",!!(ft||st)),Be.disabled=!!(wt||st||y.stun||y.auxWait||y.striking>0||y.windup!==null)}function ke(){let g=y.model.asset?ol(y.u.card?.gear[3]).mode:"",H=rl[g]||"\u7206\u53D1";He("#ult").dataset.mode=g,He("#ult strong").textContent=H,He("#ult").title=H}function $e(g){wt&&(wt.mode==="area"&&(y.protected=0),wt.dispose(),wt=null,kr=g,y.cd=.26,y.speed.set(0,0,0),y.action={x:0,z:0},g==="miss"&&xn("\u5FC5\u6740\u672A\u547D\u4E2D",.7))}function Ke(){zr=ot(),kr="",Vr=0,y.windup=y.queuedMelee=null,y.dash=y.striking=y.auxWait=y.vy=0,y.powered=y.lift=y.heldFire=!1,y.speed.set(0,0,0),y.action={x:0,z:0},wt=nm({me:y,bot:N,aim:De,center:Nt,scene:f,camera:o,sample:l,localFx:Qt,blocked:S,pulse(g,H){let Z=Math.round(g*zr/H)-Math.round((g-1)*zr/H);Ps(N,Z,!1),Vr++,!(N.hp<=0)&&(g===H?Il(N,Gh):(N.stun=N.lockTime=.205,N.striking=N.dash=N.vy=0,N.speed.set(0,0,0),N.action={x:0,z:0,hit:!0}))}}),wt.mode==="area"&&(y.protected=wt.duration+.5),y.cd=wt.duration+.1,xn(rl[wt.mode],.64)}function ut(g){if(!wt)return;if(y.stun||!y.hp||!N.hp){$e("cancel");return}let H=wt.update(g);H&&($e(H),H==="hit"&&bt(zr))}function dt(){xt&&(xt=null,y.protected=N.protected=0,_.visible=!0,f.background=q,y.shade.visible=N.shade.visible=!0,Tt.visible=!!he,Oe.reset(),zt.hidden=!0,He("#hud").classList.remove("directing"),delete He("#field").dataset.stage,delete He("#field").dataset.sources,F.clear())}function ot(){let g=xu(y,N,y.u.skill,"special");return y.sp=0,L=0,Gr(y,!0),g}function bt(g){Je.restore(),y.protected=N.protected=1/0,y.cd=.24,y.windup=null,y.striking=y.auxWait=0,y.action={x:0,z:0},y.model.root.rotation.y=Math.atan2(N.p.x-y.p.x,N.p.z-y.p.z),y.model.reset(),Rn(),Ks(),xt={hit:g,time:0,react:0,lastHit:-1},_.visible=!1,f.background=new qe(198940);for(let H of ae)H.update(j,0,!0);y.shade.visible=N.shade.visible=Tt.visible=!1,zt.hidden=!1,He("#hud").classList.add("directing"),He("#cut strong").textContent=y.u.name+"  /  \u5FC5\u6740"}function kt(g){let H=Oe.duration||2.1;xt.time=Math.min(H,xt.time+g);let{stage:Z,f:me}=Oe.duration?y.model.perform(xt.time):{stage:{index:0,key:"fallback",end:H},f:xt.time},_e=Math.max(0,Oe.stages.length-1),fe=Nt(N);Mm(o,Nt(y),fe,Z.index,_e,me/Z.end,y.size,N.size),Qt.update(g),xt.react+=g,Oe.duration?Oe.draw(Z,me,o,l,f,fe,le=>{xt.time-xt.lastHit<.075||(xt.lastHit=xt.time,xt.react=0,Qt.push(Ts(f,le,fe,N.size*(Z.index===_e?1.18:.72))),l(le.impact,.064))}):(y.model.advance(xt.time,g,{x:0,z:0,ground:!0,shot:xt.time<g*2,trigger:!0}),xt.time>=.4&&xt.time<1.7&&(Rl(Nt(y),fe,7728383,.25),N.model.react?.(xt.time-.4))),xt.lastHit>=0&&N.model.react?.(xt.react);let Xe=Z.index+1,nt=y.model.asset.id==="fszy1"?["\u8D77\u624B","\u8FDE\u5C04","\u5C55\u5F00","\u84C4\u529B","\u9F50\u5C04"][Z.index]:null;if(He("#cut span").textContent=(nt||"\u8FDE\u6BB5")+"\u3000"+String(Xe).padStart(2,"0")+" / "+String(_e+1).padStart(2,"0"),He("#cut i").style.width=100*xt.time/Oe.duration+"%",He("#field").dataset.stage=Z.key,He("#field").dataset.sources=String(Oe.emitters()),F.clear(),xt.time>=H){let le=xt.hit;dt(),Qt.push(Ts(f,y.model.asset.fx.melee,fe,2.25*N.size)),Ps(N,le,!1),Il(N,y.u.card?.gear[3]?.stagger??0),Ue=.17,js(N)}}let Tt=new Jt,Xt=new on({color:16725529,transparent:!0,opacity:.29,depthWrite:!1,side:tn}),Vt=new Ra(3.45,48),at=new xi(3.28,3.45,48);Ln(Tt,Vt,Xt,0,0,0,-Math.PI/2);let sn=Ln(Tt,at,16723212,0,.02,0,-Math.PI/2);Tt.visible=!1,f.add(Tt);function It(g){if(ue&&(re-=g,!he&&re<=0&&(he={left:1.38,x:y.p.x,z:y.p.z,height:y.shade.position.y},Tt.position.set(he.x,he.height+.049,he.z),Tt.visible=!0,xn("\u7EA2\u5708\u9884\u8B66  \xB7  \u79FB\u52A8\u6216\u8DF3\u8DC3",.93),c(410,.39,850,.069)),!!he&&(he.left-=g,Xt.opacity=.23+.12*Math.sin(20*j),sn.scale.setScalar(Math.max(.1,he.left/1.38)),he.left<=0))){let H=Tt.position;Rl(H,H.clone().add(si(0,15,0)),16738347,2.98),Cl(H,16755747,24),c(161,.32,30,.11),Math.hypot(y.p.x-he.x,y.p.z-he.z)<3.45&&y.p.y-he.height<2.1&&Ps(y,555,!1),he=null,Tt.visible=!1,re=2.62}}let Et={time:He("#clock"),blue:He("#blue"),red:He("#red"),hp:He("#life b"),health:He("#life div span"),fuel:He("#life div:nth-of-type(2) span"),energy:He("#life small"),target:He("#target"),enemy:He("#target b"),bar:He("#target span"),dist:He("#target small"),notice:He("#notice"),flash:He("#flash"),sp:He("#ult span")};function xn(g,H=.9){Et.notice.textContent=g,Ee=H}let Qt=Q0(),ri=[],Lt=He("#blastNumber"),Fn=0,Wn=si(),Nn=[y,N];function Rn(){Lt.hidden=!0,Fn=0,Qt.clear();for(let g of ri)for(let H of g.trails)H.dispose();ri.length=0,He("#field").dataset.projectiles="0",h();for(let g of[...be,...Ne])g.obj.removeFromParent();be=[],Ne=[]}let ds=new Map;function qi(){$e("reset"),kr="",Vr=0,Je.restore(),ge.reset(),ft=null,st=0,rt&&oe(!1),L=0,je.hidden=!0,ht.rack=null,lt&&(lt.rack=null),Rn();for(let g of["meleeSlot","meleeDamage","meleePart","family","diameter","pellets","contacts","impact","blastDamage","blastRadius","blastScale","blastContact","blastPoint","fx","emitters","tracer","sfx","kind","body"])delete He("#field").dataset[g];for(let g of[y,N]){let H=g.base,Z=(g===y?de:ue)===2;g.u.hp=Math.round(H.hp*(Z&&H.card?.passives.some(me=>me.id===70020)?1.18:1)),Object.assign(g,{phaseLock:0,hp:g.u.hp,striking:0,auxWait:0,rack:Qd(g.u.card),down:0,protected:0,stagger:0,stealth:0,surge:0,windup:null,heldFire:!1,en:g.u.boost,sp:g.sp??0,swing:null,queuedMelee:null,vy:0,ground:!0,dash:0,speed:si(),powered:!1,depleted:!1,lift:!1,cd:g===y?0:1.45,action:{x:0,z:0},charge:0,stun:0,recover:0,cap:g.u.boost,lastHP:null,lastLife:Z,dir:si(),jumpCD:0,evade:0}),g.model.asset||(g.rack[1].delay=g.u.rate),g.litSkills=[],Gr(g,!0),g.p.set(A,0,P+(g===y?10:-10)),g.p.y=M(g.p.x,g.p.z),g.model.reset(),g.model.root.visible=g.shade.visible=!0}re=1.68,he=null,Tt.visible=!1,ee=W=0,D=0,Ze.set(0,0,-1),xn(ue?"\u907F\u5F00\u7EA2\u5708  \xB7  \u4F3A\u673A\u53CD\u51FB":y.u.card?"":"\u957F\u6309\u63A8\u8FDB\u52A0\u901F  \xB7  \u6309\u4F4F\u8DF3\u8DC3\u5347\u7A7A",1.65)}qi();function Ks(){y.queuedMelee=null,O.clear(),G.clear(),ds.clear(),We.clear(),Ie=ze=xe=!1,F.clear(),z=null,X=!1,V.classList.remove("sprint"),se=pe=0,V.firstChild.style.transform="",R.forEach(g=>He("#"+g).classList.remove("down"))}Ks();let yn={paused:!1,waiting:!1,waitForLandscape(g){yn.waiting!==g&&(yn.waiting=g,Ks(),g&&h())},update:tg,dispose(){$e("exit"),dt(),Je.restore(),pt=!0,ae.forEach(g=>g.dispose());for(let g of[..._.children])f.add(g);_.removeFromParent(),x&&(x.near/=m,x.far/=m),o.far=p,o.updateProjectionMatrix(),rt&&oe(!1),Hr.innerHTML=pu,delete Hr.dataset.icon,us.removeAttribute("aria-label"),us.removeAttribute("title"),us.style.removeProperty("--wait"),T.abort(),Ks(),Rn(),lt?.model.dispose(),Tt.removeFromParent(),Xt.dispose(),sn.material.dispose(),Vt.dispose(),at.dispose();for(let g of[y,N])g.model.root.removeFromParent(),g.model.root.scale.setScalar(1),g.p.set(0,0,0),g.model.root.visible=!0,g.model.reset(),g.shade.removeFromParent(),g.shade.geometry.dispose(),g.shade.material.dispose();v.forEach(g=>g.g.visible=!0)}};function mu(){yn.waiting||yn.paused||$||(yn.paused=!0,h(),Ks(),a("PAUSED","\u5BF9\u6218\u6682\u505C","<p>\u5148\u5F97 3 \u5206\u83B7\u80DC\u3002\u7528\u5DE6\u6447\u6746\u6216 WASD \u79FB\u52A8\uFF0C\u6309\u4F4F\u5C04\u51FB\u6216 J \u8FDE\u5C04\u3002\u957F\u6309\u63A8\u8FDB\u6216 Shift \u6301\u7EED\u52A0\u901F\uFF0C\u6309\u4F4F\u8DF3\u8DC3\u6216\u7A7A\u683C\u5347\u7A7A\u3002\u6309\u4F4F\u63A8\u8FDB\u5411\u4E0A\u6216\u5411\u4E0B\u6ED1\u53EF\u6539\u53D8\u9AD8\u5EA6\uFF0C\u7535\u8111\u6309 C \u4E0B\u964D\u3002\u5171\u7528\u84DD\u6761\uFF0C\u843D\u5730\u6062\u590D\u3002\u9000\u51FA\u672C\u5C40\u4E0D\u4F1A\u8BB0\u5F55\u6218\u62A5\u3002</p>",[["\u7EE7\u7EED\u5BF9\u6218",()=>{yn.paused=!1}],["\u9000\u51FA\u672C\u5C40",u]]))}I(He("#pause"),"click",mu),I(document,"visibilitychange",()=>{document.hidden&&mu()}),I(window,"blur",()=>{document.hidden||Ks()});let gu={KeyF:"assist",KeyR:"transform",KeyI:"aux",KeyJ:"fire",ShiftLeft:"boost",ShiftRight:"boost",KeyK:"strike",KeyL:"ult",Space:"jump"};I(window,"keydown",g=>{if(!(yn.waiting||yn.paused||$)){if(g.code==="Escape"){g.preventDefault(),mu();return}if((g.code in gu||["KeyW","KeyA","KeyS","KeyD","KeyC"].includes(g.code))&&g.preventDefault(),!g.repeat&&!xt){if(Ae&&!g.ctrlKey&&!g.altKey&&!g.metaKey&&/^(Digit[123]|Numpad[123]|KeyQ)$/.test(g.code)){if(g.preventDefault(),g.code==="KeyQ")for(let H=1;H<=Ae.length;H++){let Z=(Rt+H)%Ae.length;if(Ae[Z]){ie(Z);break}}else ie(Number(g.code.slice(-1))-1);return}O.add(g.code),gu[g.code]&&F.add(gu[g.code])}}}),I(window,"keyup",g=>O.delete(g.code)),I(Se,"contextmenu",g=>g.preventDefault()),I(Se,"pointerdown",g=>{if(!Ae||xt||yn.waiting||yn.paused||g.target.closest("#pad,button:not(#fire),#weapons"))return;let H=g.target.closest("#fire");H||Se.setPointerCapture(g.pointerId),g.pointerType==="mouse"&&(g.button===2?ze=!0:g.button===0&&!H&&(Ie=!0,F.add("fire"))),We.set(g.pointerId,[g.clientX,g.clientY])}),I(Se,"pointermove",g=>{let H=We.get(g.pointerId);if(!H||xt||yn.paused)return;g.pointerType==="mouse"&&(ze=!!(g.buttons&2),Ie=!!(g.buttons&1));let Z=(g.pointerType==="mouse"?1.65:2.45)/Math.max(300,innerHeight);!y.stun&&!wt&&(ee+=fn((g.clientX-H[0])*Z,-1,1),W=fn(W-(g.clientY-H[1])*Z,-1.05,.93)),H[0]=g.clientX,H[1]=g.clientY});for(let g of["pointerup","pointercancel","lostpointercapture"])I(Se,g,H=>{We.delete(H.pointerId),H.pointerType==="mouse"&&(Ie=ze=!1)});I(window,"mousedown",g=>{!Ae||xt||yn.waiting||yn.paused||g.target.closest?.("button,#pad")||(g.button===2&&(ze=!0),g.button===0&&(Ie=!0,F.add("fire")))}),I(window,"mouseup",g=>{g.button===2&&(ze=!1),g.button===0&&(Ie=!1)});function Df(g){if(g.pointerId!==z)return;let H=V.getBoundingClientRect(),Z=g.clientX-H.left-H.width/2,me=g.clientY-H.top-H.height/2,_e=H.width*.31,fe=Math.max(_e,Math.hypot(Z,me)),Xe=X;X=fe>_e*(X?1.29:1.66),!Xe&&X&&F.add("boost"),V.classList.toggle("sprint",X),se=Z/fe,pe=-me/fe,V.firstChild.style.transform="translate("+se*_e+"px,"+-pe*_e+"px)"}I(V,"pointerdown",g=>{z===null&&(z=g.pointerId,V.setPointerCapture(z),Df(g))}),I(V,"pointermove",Df),I(V,"lostpointercapture",g=>{z===g.pointerId&&(z=null,X=!1,V.classList.remove("sprint"),se=pe=0,V.firstChild.style.transform="")});for(let g of R){let H=He("#"+g);I(H,"pointerdown",me=>{me.pointerType==="mouse"&&me.button!==0||(H.setPointerCapture(me.pointerId),F.add(g),G.set(me.pointerId,g),g==="boost"&&ds.set(me.pointerId,{y:me.clientY,axis:0}),H.classList.add("down"))}),I(H,"pointermove",me=>{let _e=ds.get(me.pointerId);if(_e){let fe=_e.y-me.clientY;_e.axis=Math.abs(fe)<13?0:fn(fe/42,-1,1)}});let Z=me=>{G.delete(me.pointerId),ds.delete(me.pointerId),[...G.values()].includes(g)||H.classList.remove("down")};for(let me of["pointerup","pointercancel","lostpointercapture"])I(H,me,Z);I(H,"click",me=>{me.detail||F.add(g)})}function Cl(g,H,Z=8){for(let me=0;me<Z;me++){let _e=hu(f,Dm,H,g);_e.scale.setScalar(.04+Math.random()*.11),be.push({obj:_e,v:si(Math.random()-.5,Math.random()-.27,Math.random()-.5).multiplyScalar(10),life:.13+Math.random()*.18})}}function Rl(g,H,Z,me=.074){let _e=hu(f,OM,Z,g.clone().lerp(H,.5));_e.scale.set(me,g.distanceTo(H),me),_e.quaternion.setFromUnitVectors(si(0,1,0),H.clone().sub(g).normalize()),be.push({obj:_e,life:.108,beam:!0})}function Gr(g,H=!1){if(g.lastHP===g.hp&&g.lastSP===g.sp)return;g.lastSP=g.sp,g.lastHP=g.hp;let Z=g.cap||g.u.boost;g.mods=Kd(g.u.card,g.u.card?g.hp*g.u.card.hp/g.u.hp:g.hp,g.sp,g.lastLife),g.cap=Math.round(g.u.boost*g.mods.fuel),g.en=Math.min(g.cap,g.en+Math.max(0,g.cap-Z)),g.reach=g.u.reach*g.mods.range;let me=g.litSkills||[];g.litSkills=g.mods.active;let _e=g.litSkills.filter(fe=>!me.some(Xe=>fe.id===Xe.id));if(g===y){let fe=He("#perks");if(me.some(Xe=>!g.litSkills.some(nt=>nt.id===Xe.id))&&(L=0),!H&&_e.length&&g.hp>0){let Xe=cu(_e.at(-1),g.model.asset?.fx);je.style.setProperty("--skill","#"+Xe.getHexString()),je.querySelector("b").textContent=_e.map(nt=>nt.name).join(" + "),je.hidden=!1,L=2.1,w=je.getAnimations()[0],w?.pause(),c(670,.28,1330,.054),js(g)}fe.replaceChildren();for(let[Xe,nt]of(g.u.card?.passives||[]).entries()){let le=g.litSkills.includes(nt),it=document.createElement("span");it.style.setProperty("--skill","#"+cu(nt,g.model.asset?.fx).getHexString());let Ye=document.createElement("i"),At=document.createElement("b"),mt=document.createElement("em");Ye.textContent=String(Xe+1).padStart(2,"0"),At.textContent=nt.name,mt.textContent=le?"\u5DF2\u53D1\u52A8":hl(nt,Xe,100*g.hp/g.u.hp,g.sp,g.lastLife),it.append(Ye,At,mt),it.classList.toggle("on",le),it.dataset.skill=nt.id,fe.append(it)}fe.hidden=!g.u.card}}function xu(g,H,Z,me){let _e=g.mods,fe=H.mods;if(!g.u.card&&!H.u.card)return Z;if(fe.phase&&!H.phaseLock&&me!=="special")return H.phaseLock=4,H===y&&xn("\u4F24\u5BB3\u65E0\u6548\u5316"),0;let Xe=g.p.distanceTo(H.p),nt=fe.armor*(me==="melee"?fe.short:Xe<21?fe.mid:fe.long),le=me==="shell"||me==="rapid"?fe.solid:me==="beam"||me==="heavy"?fe.beam:1,it=me==="melee"?_e.melee:me==="special"?_e.special:1;return Math.max(1,Math.round(Z*_e.damage*it*nt*le))}function Uf(g,H,Z){let me=g.u.card?.gear[Z],_e=Oo(me,g.size),fe=H.p.clone().sub(g.p);return _e.heading=Math.atan2(fe.x,fe.z),_e.parts=Hh(me),_e.nextPart=0,_e.parts>1&&(_e.duration=.25+_e.parts*.085),g.swing=_e,g.striking=_e.duration,g.action.slashDuration=_e.duration,g.strikeSlot=Z,g.action.blade=Z,g.action.punch=!0,_e}function Ff(g,H,Z,me,_e){if(g.striking<=0)return;g.striking=Math.max(0,g.striking-Z);let fe=g.swing,Xe=1-g.striking/fe.duration;if(H.protected||g.stun||g.hp<=0||H.hp<=0||_e||!Vh(g,H,fe,fe.heading))return;let nt=fe.parts>1?.62/(fe.parts-1):0,le=fe.parts>1?.18:.31,it=nt?Math.floor((Xe-le)/nt):0;if(Xe<le||Xe>.94||it<fe.nextPart||it>=fe.parts)return;fe.nextPart=it+1;let Ye=g.strikePower||g.u.melee,At=xu(g,H,Ye,"melee");Ps(H,At),fe.nextPart===fe.parts&&(g.striking=0),g.dash=0;let mt=g.model.asset?.fx.melee;if(mt){let Ct=fe.nextPart===fe.parts;Qt.push(Ts(f,mt,Nt(H).lerp(Nt(g),.28),(Ct?.94:.56)*ne,!0)),l(mt.impact,.16)}if(At&&Il(H,g.rack[g.strikeSlot].stagger,!0),g===y){let Ct=He("#field").dataset;Ct.meleeSlot=String(g.strikeSlot+1),Ct.meleePart=String(fe.nextPart),Ct.meleeDamage=String(At)}H.down&&js(H),Ue=fe.nextPart===fe.parts?.09:.035}function Il(g,H,Z=!1){if(!g.hp||g.protected)return;if(K0(g,H))g.down=1.6,g.protected=2.2,g.stun=g.down,l(g.model.asset?.fx.sound("knockdown"),.16),xn(g===N?"\u51FB\u5012  \xB7  \u89E3\u9664\u9501\u5B9A":"\u88AB\u51FB\u5012  \xB7  \u6682\u65F6\u65E0\u654C",1.35);else if(Z||H>=300)g.stun=Math.max(g.stun,J0(g,H,Z));else return;g.queuedMelee=null,g.lockTime=g.stun,g.speed.set(0,0,0),g.vy=g.striking=g.auxWait=g.dash=0,g.windup=null,g.powered=g.lift=g.heldFire=!1,g.action={x:0,z:0,hit:!0};let me=g===N?y:N;g.down&&(me.queuedMelee=null,me.windup=null,me.striking=me.auxWait=0,me.heldFire=!1)}function Ps(g,H,Z=!0){if(g.protected||g.hp<=0||H<=0)return;let me=Math.min(g.hp,H);g.action.hit=!0,g.hp-=me,J[g===N?"damage":"taken"]+=me;let _e=g===N?y:N;tf(g,me,!0,g.hp<=0),tf(_e,me,!1,g.hp<=0,Z),Gr(g),Z&&Gr(_e),g===y&&(Le=.79,Ue=.064,c(149,.104,57,.055)),Cl(Nt(g),g===N?16755494:16733475)}function js(g){let H=hu(f,BM,1698559,Nt(g));H.rotation.x=Math.PI/2,H.scale.setScalar(g.size),be.push({obj:H,life:.44,wave:g.size})}function Nf(g){!g.ground||g.en<7||g.depleted||(g.vy=16.5,g.ground=!1,g.mods.freeLift||(g.en-=7),g.charge=.32,g===y&&!l(g.model.asset?.fx.sound("jump_01"),.115)&&c(240,.18,652))}function Pl(g,H){g.powered||g.dash>0||g.en<8||g.depleted||(g.dir.copy(H).normalize(),g.dash=.15,g.action.dashStart=!0,g.mods.free||(g.en-=8),g.charge=.32,g===y&&(J.dashes++,l(g.model.asset?.fx.sound("boost_forward_01"),.12)||c(396,.2,68)))}function Of(g,H,Z,me=!1,_e=0){let fe=g===y?wt:null;(g.stun>0||fe)&&(H.set(0,0,0),me=!1,_e=0);let Xe=g.p.clone();g.depleted&&g.en>=12&&!me&&_e<=0&&(g.depleted=!1);let nt=g.en>0&&!g.depleted,le=g.dash>0||me&&nt;le&&!g.powered&&(g.action.dashStart=!0),g.powered=le,g.lift=_e>0&&nt,le&&g.striking>0&&g===y?g.dir.subVectors(N.p,y.p).setY(0).normalize():le&&H.lengthSq()>.01?g.dir.copy(H).normalize():le&&g.dash<=0&&g.dir.copy(Ze);let it=(le&&g.dash<=0&&!g.mods.free?24:0)+(g.lift&&!g.mods.freeLift?18:0);it>0&&!g.surge&&(g.en=Math.max(0,g.en-it*Z),g.charge=.32,g.en||(g.depleted=!0,g===y&&xn("\u63A8\u8FDB\u8017\u5C3D \xB7 \u677E\u5F00\u5E76\u843D\u5730\u6062\u590D")));let Ye=le?g.dir:H,At=Ye.clone().multiplyScalar(g.u.speed*g.mods.speed*(le?g.mods.boost*(g.u.thrust||1)*(g.dash>0?2.95:2.36):1));if(g.speed.lerp(At,1-Math.exp(-Z*(le?32:24)*(g.u.response||1))),fe&&g.speed.copy(fe.direction).multiplyScalar(fe.stride(Z)/Math.max(Z,1e-5)),g.speed.lengthSq()<.001&&g.speed.set(0,0,0),g===y){let Dt=N.p.clone().sub(y.p);Dt.y=0;let Bt=Dt.length();Dt.normalize();let en=g.speed.dot(Dt),Xn=Math.max(0,Bt-2.7*ne)/Math.max(Z,.001);en>Xn&&g.speed.addScaledVector(Dt,Xn-en)}let mt=Math.max(1,Math.ceil(g.speed.length()*Z/.48));for(let Dt=0;Dt<mt;Dt++)for(let Bt of["x","z"]){let en=g.p[Bt],Xn=b[Bt==="x"?0:1];g.p[Bt]=fn(en+g.speed[Bt]*Z/mt,-Xn,Xn),(M(g.p.x,g.p.z)>Math.max(Xe.y,M(Xe.x,Xe.z))+.96*g.size||v.some(oi=>pf(g.p,oi,.74*g.size)&&Xe.y<oi.h-.001))&&(g.p[Bt]=en,g.speed[Bt]=0)}let Ct=M(g.p.x,g.p.z);for(let Dt of v)pf(g.p,Dt,.74*g.size)&&Xe.y>=Dt.h-.001&&(Ct=Math.max(Ct,Dt.h));fe?g.vy=0:_e<0&&!g.ground?g.vy=-14:g.lift?g.vy=$t.lerp(g.vy,_e*8.8,1-Math.exp(-Z*17)):le&&!g.ground&&nt?g.vy*=Math.exp(-Z*15):g.vy-=31*Z,g.p.y+=g.vy*Z,g.p.y>Math.max(14,Ct+4,M(A,P)+14)&&(g.p.y=Math.max(14,Ct+4,M(A,P)+14),g.vy=0),g.ground=g.p.y<=Ct+.001,g.ground&&(g.p.y=Ct,g.vy=0,g.charge<=0&&!it&&(g.en=Math.min(g.cap,g.en+32*Z*g.mods.charge))),ef(g,Z);for(let Dt of["stealth","surge","evade","cd","phaseLock","down","dash","charge","stun","recover","protected","jumpCD"])g[Dt]=Math.max(0,g[Dt]-Z);g.recover||(g.stagger=0),g.down>0&&!g.ground&&g.down<1.18&&(g.down=g.stun=1.18,g.protected=1.78),g.shade.position.set(g.p.x,Ct+.043,g.p.z),g.action.x=Ye.x,g.action.z=Ye.z,g.action.boosting=le,g.action.lift=g.lift}function Bf(g,H,Z){let _e=g===y&&Ae&&!g.action.punch&&!g.striking&&!g.rack[Rt].melee?De.clone().sub(Nt(g)):H.p.clone().sub(g.p),fe=Math.hypot(_e.x,_e.z);if(g===y&&ft?.key&&!g.stun){g.model.change(ft.key,ft.age/ft.duration),g.action={x:0,z:0};return}let Xe=g.action;Xe.punch&&g.model.asset&&Qt.push(Wh(f,g,g.reverse=!g.reverse));let nt=g.striking>0?g.swing.heading:H.protected||g.down?g.model.root.rotation.y:Math.atan2(_e.x,_e.z);g.model.root.rotation.y=nt,g.model.advance(j,Z,{...Xe,down:g.down,stun:g.stun,lockTime:g.lockTime,ground:g.ground,vy:g.vy,x:Xe.x*Math.cos(nt)-Xe.z*Math.sin(nt),z:Xe.z*Math.cos(nt)+Xe.x*Math.sin(nt),pitch:fn(Math.atan2(_e.y,fe),-.68,.68)}),g.action={x:0,z:0}}function _u(g,H,Z,me=!1,_e=me?2:1){let{profile:fe,points:Xe}=g.model.discharge(me,_e),nt=g.rack[_e],le={...fe,size:g.size,radius:nt.radius};nt.radius&&(le.kind="shell");let it=g.u.card?.gear[_e];le.family=ss(it,le.kind),le.family==="solid"&&le.kind!=="rapid"&&(le.kind="shell"),le.family==="cannon"&&(le.big=!0,le.kind="heavy"),le.family==="beam"&&(le.big=!1,le.kind="beam"),(le.family==="scatter"||le.family==="pods")&&(le.kind=it?.type===2&&!/光束/.test(it.name)?"rapid":"beam",le.rapid=le.kind==="rapid",le.big=!1,le.body=null),le.shape=zh(it,le.kind),le.edge=it?.extentB>0&&it.extentA>0?it.extentB/it.extentA:.7;let Ye=g===N,At=Ye?Nt(H):De.clone();Ye&&H.mods.jam&&!g.mods.radar&&At.distanceTo(g.p)>8&&At.addScaledVector(H.speed,-.6);let mt=Nt(g);Ye&&!H.mods.jam&&At.addScaledVector(H.speed,-.045);let Ct=mt.distanceTo(At)-.4;for(let Ii of Xe){let Pi=Ii.clone().sub(mt);Pi.length()>Ct&&Ii.copy(mt).add(Pi.setLength(Math.max(.1,Ct)))}let Dt=$0(le.family),Bt=le.family==="pods",en=le.family==="scatter",Xn={counted:!1,contacts:0},oi=At.clone().sub(mt).normalize(),ai=oi.clone().cross(si(0,1,0)).normalize(),qn=ai.clone().cross(oi).normalize(),li=le.kind==="shell"?5.8:le.rapid?2.6:le.family==="cannon"?24:Ye?4.2:11.5,wn=nt.shellSpeed||(Ye?25:le.kind==="shell"?45:le.rapid?103:le.big?160:175);l(le.sound,Ye?.074:me?.21:.155)||c(Ye?414:722,.07,135,.026);for(let[Ii,[Pi,ci]]of Dt.entries()){let Yn=Xe[0].clone();Bt&&(Yn.copy(mt).addScaledVector(ai,Pi*3.4*g.size).addScaledVector(qn,ci*3.2*g.size).addScaledVector(oi,1.25),S(mt,Yn)&&Yn.copy(mt).addScaledVector(qn,g.size)),S(mt,Yn)&&Yn.copy(mt);let Bn=Dt.length===1?Xe.map(Qs=>S(mt,Qs)?mt.clone():Qs):[Yn.clone()],Yi=At.clone().sub(Yn).normalize();en&&Yi.addScaledVector(ai,Pi*.086).addScaledVector(qn,ci*.086).normalize();let jo=Bt?.18+Ii*.13:0;Bt&&Qt.push(tm(f,mt,Yn,oi,jo,le));let Qo=Bn.map(Qs=>{!Bt&&Ii===0&&Qt.push(ws(f,le,Qs));let ea=Tr(f,le,Ye);return Bt&&(ea.group.visible=!1),ea});ri.push({source:Yn,current:Yn.clone(),dir:Yi,points:Bn,aim:At,profile:le,trails:Qo,target:H,damage:Z/Dt.length,attacker:g,stagger:nt.stagger,slot:_e,speed:wn,length:li,big:me,enemy:Ye,travel:0,limit:it?.range?it.range/100*g.mods.range:g.reach,fade:0,first:!0,volley:Xn,delay:jo})}let qt=He("#field");Ye||(delete qt.dataset.impact,qt.dataset.family=le.family,qt.dataset.pellets=String(Dt.length),qt.dataset.contacts="0",qt.dataset.kind=le.kind,qt.dataset.diameter=le.shape.width.toFixed(3),qt.dataset.body=le.body?.tex||"",qt.dataset.fx=le.path,qt.dataset.emitters=String(Xe.length),qt.dataset.tracer=le.trace?.tex||"",qt.dataset.sfx=le.sound?"zsd":"tone")}function yu(g,H,Z){if(g.current.copy(H),g.travel=H.distanceTo(g.source),g.fade=.14,!Z)return;let me=g.profile.radius,_e=Z==="unit"?g.target:null,fe=0,Xe=0;if(k<=0)for(let le of Nn){if(le===g.attacker)continue;let it=am(H,me,le,le===_e,S,g.profile.edge);if(!it)continue;!g.enemy&&!g.volley.counted&&J.hits++,g.volley.counted=!0,g.volley.contacts++,g.enemy||(He("#field").dataset.contacts=String(g.volley.contacts));let Ye=le.hp,At=xu(g.attacker,le,g.damage*it,g.profile.kind);Ps(le,At);let mt=Ye-le.hp;fe+=mt,Xe=Math.max(Xe,it),mt>0&&le.hp>0&&!g.volley.staggered&&(Il(le,g.stagger),g.volley.staggered=!0),mt&&g.big&&(Ue=Math.max(Ue,.17*it)),mt&&me&&!g.enemy&&(Wn.copy(Nt(le)),Fn=j+.72,Lt.querySelector("b").textContent="\u2212"+mt,Lt.classList.toggle("direct",le===_e))}let nt=me?fn(me*.28,.45,1.5):_e?g.target.size:g.attacker.size*.83;if((g.profile.family!=="scatter"||!g.volley.spark||Z==="unit"&&g.volley.contacts===1)&&(Qt.push(Ts(f,g.profile,H,nt)),g.volley.spark=!0),!g.enemy){let le=He("#field").dataset;le.impact=Z,me&&(le.blastContact=Z,le.blastRadius=String(me),le.blastPoint=H.toArray().map(it=>it.toFixed(2)).join(","),le.blastDamage=String(fe),le.blastScale=Xe.toFixed(3))}g.volley.sound||l(g.profile.impact,g.enemy?.065:g.big?.14:.068),g.volley.sound=!0}function jm(g){Qt.update(g);for(let H=ri.length-1;H>=0;H--){let Z=ri[H];if(Z.delay>0){if(Z.delay-=g,Z.delay>0)continue;Z.trails.forEach(Xe=>Xe.group.visible=!0),Qt.push(ws(f,Z.profile,Z.source))}if(Z.fade>0){if(Z.fade-=g,Z.fade<=0){for(let Xe of Z.trails)Xe.dispose();ri.splice(H,1);continue}}else{let Xe=Math.min(Z.limit,Z.travel+(Z.first?Math.min(g,.012):g)*Z.speed);Z.first=!1;let nt=Z.source.clone().addScaledVector(Z.dir,Xe),le=k<=0&&!Z.target.protected&&Z.target.hp>0?kh(Z.current,nt,Z.target,Z.profile.shape):1/0,it=Number.isFinite(le);it&&nt.lerpVectors(Z.current,nt,le);let Ye=U(Z.current,nt);if(Ye){let At=0,mt=1;for(let Dt=0;Dt<9;Dt++){let Bt=(At+mt)*.5,en=U(Z.current,Z.current.clone().lerp(nt,Bt));en?(mt=Bt,Ye=en):At=Bt}let Ct=Z.current.clone().lerp(nt,At).addScaledVector(Z.dir,-.006);Ye==="ground"&&(Ct.y=Math.max(Ct.y,M(Ct.x,Ct.z)+.012)),yu(Z,Ct,Ye)}else it?yu(Z,nt,"unit"):Xe===Z.limit?yu(Z,nt,Z.profile.radius?"range":null):(Z.travel=Xe,Z.current.copy(nt))}let me=Z.fade?Z.fade/.14:1,_e=Math.max(0,Z.travel-Z.length*me),fe=Math.max(.01,Z.source.distanceTo(Z.aim));for(let Xe=0;Xe<Z.trails.length;Xe++){let nt=Z.points[Xe],le=nt.clone().sub(Z.source),it=Z.source.clone().addScaledVector(Z.dir,_e).addScaledVector(le,Math.max(0,1-_e/fe)),Ye=Z.current.clone().addScaledVector(le,Math.max(0,1-Z.travel/fe));Z.trails[Xe].draw(it,Ye,o.position,me)}}He("#field").dataset.projectiles=String(ri.length)}function Qm(g){Re(g);let H=se+Number(O.has("KeyD"))-Number(O.has("KeyA")),Z=pe+Number(O.has("KeyW"))-Number(O.has("KeyS")),me=si(-Ze.z,0,Ze.x),_e=Ze.clone().multiplyScalar(Z).addScaledVector(me,H).clampLength(0,1),fe=N.p.clone().sub(y.p);fe.y=0;let Xe=fe.length();fe.normalize(),Xe<2.9*ne&&_e.dot(fe)>0&&_e.addScaledVector(fe,-_e.dot(fe));let nt=[...G.values()],le=X||O.has("ShiftLeft")||O.has("ShiftRight")||nt.includes("boost"),it=O.has("KeyC")?-1:O.has("Space")||nt.includes("jump")?1:[...ds.values()][0]?.axis||0,Ye=y.stun>0||!!ft||!!wt;if(Ye&&F.clear(),F.has("ult")&&y.model.asset&&(F.delete("ult"),y.sp<100?xn("\u5FC5\u6740\u80FD\u91CF\u4E0D\u8DB3"):y.protected||N.protected||!N.hp?xn("\u6682\u65F6\u65E0\u6CD5\u65BD\u653E"):y.striking||y.auxWait?xn("\u52A8\u4F5C\u672A\u7ED3\u675F"):(Ke(),Ye=!0,F.clear())),!Ye&&(F.has("jump")||it>0&&y.ground)&&Nf(y),F.has("boost")&&Pl(y,_e.length()>.1?_e:Ze),N.protected)for(let Bn of["strike","fire","aux","ult"])F.delete(Bn);let At=!N.protected&&!Ye&&(Ie||O.has("KeyJ")||F.has("fire")||nt.includes("fire")),mt=y.rack[Rt].melee,Ct=y.rack[2].utility;Ct&&(F.has("aux")||At&&Rt===2)&&(F.delete("aux"),!y.cd&&Ar(y.rack[2])&&(Cr(y.rack[2],y.mods.rate),y.cd=.45,Ct==="\u4FEE\u7406"&&(y.hp=Math.min(y.u.hp,y.hp+Math.round(y.u.hp*.22)),Gr(y)),Ct==="\u589E\u5E45"&&(y.en=y.cap,y.surge=3),Ct==="\u7A81\u8FDB"&&Pl(y,_e.lengthSq()?_e:Ze),Ct==="\u9690\u8EAB"&&(y.stealth=3),js(y),xn(Ct+"\u5DF2\u542F\u52A8")));let Dt=F.has("aux")&&y.u.card?.gear[2]?.type===1;Dt&&F.delete("aux"),y.rack[0].melee||F.delete("strike"),Ae?.[2]||F.delete("aux");let Bt=Dt?2:F.has("strike")?0:Rt;Ye||N.protected?y.queuedMelee=null:(Dt||F.has("strike")||F.has("fire")&&mt)&&y.rack[Bt].melee&&(y.queuedMelee={slot:Bt,expires:j+.36}),y.queuedMelee?.expires<j&&(y.queuedMelee=null);let en=y.queuedMelee?.slot??Rt;if((y.queuedMelee||At&&mt)&&!Ye&&!N.protected&&y.cd<=0&&y.striking<=0&&y.rack[en].melee&&!y.rack[en].utility&&Ar(y.rack[en])&&!y.auxWait){y.queuedMelee=null;let Bn=Uf(y,N,en);Xe>Bn.reach&&Xe<Bn.charge+Bn.reach&&(y.powered||Pl(y,fe),y.en>0&&!y.depleted&&(y.dash=Math.max(y.dash,.24+.1*(1-ne)),y.dir.copy(fe))),Cr(y.rack[en],y.mods.rate),y.strikePower=[y.u.melee,y.u.damage,y.u.aux][en],y.cd=Math.max(.43/y.mods.rate,Bn.duration),y.windup=null,l(y.model.asset?.fx.sound("atk01_stay01"),.15)||c(660,.14,117)}let Xn=S(Nt(y),Nt(N)),oi=Math.sin(j*1.34)>.1?-1:1,ai=fe.clone().multiplyScalar(Xe>(N.u.card?.gear[1]?.type===1?3.5*ne:15)||Xn?-.56:Xe<8?.48:0).addScaledVector(me,.39*oi);if(!N.stun&&(Xn||N.hp<N.u.hp*.48&&Xe<12)&&N.jumpCD<=0&&(Nf(N),N.jumpCD=3.6),N.model.asset&&!N.stun&&!N.striking&&!y.protected&&!Xn&&Xe>9&&N.ground&&j>2.5&&N.evade<=0&&(Pl(N,me.clone().multiplyScalar(oi)),N.evade=3.4),N.dash>0&&ai.copy(N.dir),(N.stun>0||N.striking>0)&&ai.set(0,0,0),Of(y,_e,g,!wt&&le,wt?0:it),Of(N,ai,g),It(g),y.hp<=0)return;let qn=Nt(y),li=Nt(N),wn=qn.distanceTo(li),qt=S(qn,li),Ii=N.u.card?.gear[1]?.type===1;N.model.asset&&N.rack[0].melee&&!N.stun&&!y.protected&&Ar(N.rack[0])&&!qt&&N.cd<=0&&wn<4.8*ne&&(Cr(N.rack[0],N.mods.rate),Uf(N,y,0),N.cd=.85/N.mods.rate),Ff(y,N,g,wn,qt),Ff(N,y,g,wn,qt),y.stun&&F.clear(),F.has("ult")&&!N.protected&&N.hp>0&&(y.sp<100?xn(Oe?.duration?"\u5FC5\u6740\u80FD\u91CF\u4E0D\u8DB3":"\u7206\u53D1\u80FD\u91CF\u4E0D\u8DB3"):qt?xn("\u63A9\u4F53\u906E\u6321"):(y.action.special=!0,Rl(qn,li,5898239,.61),js(y),js(N),Ps(N,ot(),!1),Ue=.17,c(820,.5,57,.14))),(F.has("aux")||At&&Rt===2&&!mt&&!y.stun)&&!Ct&&Ae?.[2]&&N.hp>0&&!N.protected&&Ar(y.rack[2])&&y.cd<=.16&&!y.action.punch&&(y.action.special=!0,y.auxWait=.65);let Pi=At&&!N.protected&&Ar(y.rack[Rt])&&Rt!==2&&!mt&&!y.stun,ci=Pi&&y.cd<=0&&N.hp>0;if(y.model.asset&&(y.action.special&&(y.windup=null,y.cd=.65,ci=!1),y.windup!==null&&(y.windup=Math.max(0,y.windup-g)),ci&&!y.heldFire&&y.windup===null&&(y.windup=.085),ci=y.windup===null?ci:y.windup===0&&N.hp>0,ci&&(y.windup=null),y.heldFire=Pi),y.action.trigger=(Pi||y.windup!==null)&&y.striking<=0,y.action.firstRanged=Rt===0&&!mt,y.action.shot=ci,wt||Bf(y,N,g),y.auxWait>0&&(y.auxWait=Math.max(0,y.auxWait-g),(y.model.discharge(!0).ready||y.auxWait<=g)&&(y.auxWait=0,Cr(y.rack[2],y.mods.rate),J.shots++,_u(y,N,Math.round((y.u.aux||y.u.skill*.54)*y.mods.aux),!0))),ci)if(J.shots++,Cr(y.rack[Rt],y.mods.rate),y.cd=y.model.asset?.1:y.u.rate/y.mods.rate,y.model.asset)_u(y,N,Rt===0?y.u.first:y.u.damage,!1,Rt);else{let Bn=y.model.origin(),Yi=li.clone(),jo=!qt&&wn<=y.u.reach;if(qt){let Qo=0,Qs=1;for(let ea=0;ea<8;ea++){let Mu=(Qo+Qs)/2;S(qn,qn.clone().lerp(li,Mu))?Qs=Mu:Qo=Mu}Yi=qn.clone().lerp(li,Qo)}else jo||(Yi=qn.clone().lerp(li,y.u.reach/wn));Rl(Bn,Yi,y.u.light,s===2?.17:.069),c(722,.1,138,.042),jo?(J.hits++,Ps(N,y.u.damage)):Cl(Yi,15400191,3)}let Yn=!y.stealth&&Ar(N.rack[1])&&!y.protected&&!Ii&&N.cd<=0&&!qt&&N.stun<=0&&N.hp>0&&wn<=N.reach;if(N.action.shot=Yn,N.action.trigger=!y.protected&&!Ii&&!N.stun&&!qt&&N.cd<.22,Bf(N,y,g),Yn)if(Cr(N.rack[1],N.mods.rate),N.cd=(N.i===2?1.06:.62)/N.mods.rate/N.mods.reload[1],N.model.asset)_u(N,y,N.u.card?N.u.damage:N.i===2?175:97);else{let Bn=N.model.origin(),Yi=hu(f,Dm,16728601,Bn);Yi.scale.setScalar(.32),Ne.push({obj:Yi,v:qn.clone().sub(Bn).normalize().multiplyScalar(23),life:2.5,damage:N.i===2?175:97})}F.clear()}function eg(g){jm(g);for(let H of be)H.life-=g,H.v&&(H.obj.position.addScaledVector(H.v,g),H.v.y-=15*g),H.beam&&(H.obj.scale.x=H.obj.scale.z*=Math.exp(-g*14)),H.wave&&H.obj.scale.addScalar(g*12*H.wave),H.life<=0&&H.obj.removeFromParent();be=be.filter(H=>H.life>0);for(let H of Ne){let Z=H.obj.position.clone();H.obj.position.addScaledVector(H.v,g),H.life-=g,S(Z,H.obj.position)?H.life=0:H.obj.position.distanceTo(Nt(y))<1.33*y.size&&k<=0&&(Ps(y,H.damage),H.life=0),H.life<=0&&H.obj.removeFromParent()}Ne=Ne.filter(H=>H.life>0)}function zf(g){let H=N.p.clone().sub(y.p);H.y=0;let Z=Math.atan2(H.x,-H.z)-ee,me=Nt(y).distanceTo(Nt(N)),_e=y.rack[Rt].melee||y.rack[Rt].utility,fe=!!Ae&&!_e,Xe=!N.protected&&!y.stun&&me<=(y.u.lockRange||38)*y.mods.range&&(!N.mods.jam||y.mods.radar)&&!S(Nt(y),Nt(N));xe=fe&&we()&&Xe,!fe&&!N.protected&&!wt&&(ee+=te(Z)*(1-Math.exp(-15*g)),W*=Math.exp(-g*8)),Ze.set(Math.sin(ee),0,-Math.cos(ee)),j===0&&(y.model.root.rotation.y=Math.PI);let nt=y.model.asset?y.powered?1:y.ground?0:.65:0;D+=(nt-D)*(1-Math.exp(-g*7));let le=y.model.asset&&!fe?fn(y.p.y-N.p.y,0,14):0,it=o.aspect<1,Ye=fn((10-H.length())/7,0,1),At=1.9*D+(y.model.asset?-.72:0)+(it?10.64:8.22)+Ye*.75,mt=(y.model.asset&&!it?-.85+D*.55:0)+(it?.75:2.08)+Ye*.43;if(xe&&!wt){let wn=Bn=>Cm(Bn,g),qt=ge.fraction,Ii=(H.length()+At*qt)/(20+At*qt),Pi=Math.asin(fn(mt*qt*(1-Ii)/Math.max(.1,H.length()),-.8,.8));ee+=wn(te(Z-Pi));let ci=$t.lerp(2.1*y.size,5.24-(1-y.size)*3.9+D*.78+Ye*2.83,qt),Yn=ci+(Nt(N).y-y.p.y-ci)/Ii-1.56*y.size;W=fn(W+wn(Math.atan2(Yn,20)-W),-1.05,.93),Ze.set(Math.sin(ee),0,-Math.cos(ee))}let Ct=si(-Ze.z,0,Ze.x);o.position.copy(y.p).addScaledVector(Ze,-At).addScaledVector(Ct,mt),n.corridor&&(o.position.x=fn(o.position.x,-17.5*m,17.5*m)),o.position.y+=5.24-(1-y.size)*3.9+le*.55+D*.78+Ye*2.83+Ue*(Math.random()-.5);let Dt=Nt(y);Dt.y+=.54*y.size;let Bt=ge.move(o,Dt,g),en=.045+.955*$t.smoothstep(Bt,.13,.72);Je.set(y.model.root,en);let Xn=He("#field").dataset;Xn.boom=Bt.toFixed(3),Xn.opacity=en.toFixed(3),Xn.cameraY=(o.position.y-y.p.y).toFixed(3);let oi=y.p.clone().addScaledVector(Ze,7).addScaledVector(Ct,mt*.39);if(oi.y=1.43*y.size+le*.29+y.p.y*.64+N.p.y*.26-Ye*1.05,fe){ct.copy(Nt(y)).addScaledVector(Ze,20),ct.y+=Math.tan(W)*20;let wn=ct.clone().sub(o.position).normalize(),qt=fn(Nt(N).sub(o.position).dot(wn),At*Bt+1,At*Bt+80);De.copy(o.position).addScaledVector(wn,qt),o.lookAt(ct),o.rotateX(-.089)}else De.copy(Nt(N)),o.lookAt(oi);if(o.updateMatrixWorld(),Fe.hidden=!fe||k>0,fe){let wn=ct.clone().project(o);Fe.style.top=50-wn.y*50+"%",Fe.style.left=50+wn.x*50+"%",Fe.classList.toggle("guided",xe),Fe.querySelector("span").textContent=xe?"\u8F85\u52A9":we()?"\u5931\u9501":"\u624B\u52A8",et.classList.toggle("active",xe),He("#field").dataset.aim=xe?"assist":"manual",He("#field").dataset.aimError=De.distanceTo(Nt(N)).toFixed(3)}else et.classList.remove("active"),He("#field").dataset.aim="melee";et.hidden=!fe;let ai=Nt(N).project(o);if(N.model.asset){let wn=Nt(N).applyMatrix4(o.matrixWorldInverse).z,qt=3.77*N.size*o.projectionMatrix.elements[5]*window.innerHeight/Math.max(2,-2*wn);Et.target.style.setProperty("--bracket",fn(qt+9,34,88).toFixed(1)+"px")}let qn=ai.z>1||Math.abs(ai.x)>1||Math.abs(ai.y)>1,li=He("#bearing");li.hidden=!fe||!qn||!!N.protected||k>0,li.textContent=te(Z)>0?"\u654C\u673A\u3000\u203A":"\u2039\u3000\u654C\u673A",li.style.left=te(Z)>0?"91%":"9%",Et.target.hidden=!!N.protected||k>0||qn,Et.target.classList.toggle("unlocked",fe&&!xe),Et.target.style.left=fn(50+ai.x*50,12,88)+"%",Et.target.style.top=fn(50-ai.y*50,16,82)+"%"}function vu(){let g=Nt(y),H=Nt(N),Z=g.distanceTo(H);Et.time.textContent=fl(Math.ceil(ve)),Et.blue.textContent=ue,Et.red.textContent=de,Et.hp.textContent=y.u.name+"\u3000"+y.hp+" / "+y.u.hp,Et.health.style.width=y.hp/y.u.hp*100+"%";let me=y.en/y.cap;if(ye.querySelector("i").style.width=me*100+"%",ye.dataset.state=y.depleted?"empty":me<.25?"low":y.lift||y.powered?"burn":"ready",ye.querySelector("b").textContent=(y.depleted?"\u8017\u5C3D  ":y.lift?"\u4E0A\u5347  ":y.powered?"\u63A8\u8FDB\u4E2D  ":"")+Math.floor(y.en)+" / "+y.cap,Lt.hidden=Fn<=j,!Lt.hidden){let le=Wn.clone().project(o),it=(Fn-j)/.72;Lt.hidden=le.z>1||Math.abs(le.x)>1||Math.abs(le.y)>1,Lt.style.left=fn(50+50*le.x+(le.x>.5?-1:1)*Math.max(11,11500/innerWidth),8,92)+"%",Lt.style.top=fn(50-50*le.y-5-(1-it)*9,10,85)+"%",Lt.style.opacity=fn(it*3,0,1)}je.hidden=L<=0,L>0&&w&&(w.currentTime=(2.1-L)*1e3),tt.hidden=!y.model.asset||!y.powered&&!y.lift,Et.fuel.style.width=y.en/y.cap*100+"%",Et.energy.textContent="\u63A8\u8FDB\u3000"+Math.floor(y.en)+" / "+y.cap;let _e=Math.max(0,y.p.y-M(y.p.x,y.p.z));He("#flight").textContent=(y.depleted?y.en>=12?"\u677E\u5F00\u91CD\u542F":"\u6062\u590D":y.lift?"\u4E0A\u5347":y.powered?"\u63A8\u8FDB\u4E2D":y.ground?"":"\u6ED1\u7FD4")+(y.ground?"":"  "+_e.toFixed(1)+" m"),Et.fuel.style.background=y.depleted?"#ff7d46":y.powered||y.lift?"#50edff":"",He("#boost").classList.toggle("active",y.powered),He("#jump").classList.toggle("active",y.lift);let fe=He("#field");fe.dataset.ultimate=He("#ult").dataset.mode,fe.dataset.cast=xt?"movie":wt?.mode||kr,fe.dataset.pulses=String(Vr),fe.dataset.form=y.model.asset?.id||"",fe.dataset.changing=ft?.key||(ft?"switch":""),fe.dataset.exhaust=String(y.model.root.userData.exhaust||0),fe.dataset.motion=y.model.root.userData.motion||"",fe.dataset.size=y.size.toFixed(3),fe.dataset.enemySize=N.size.toFixed(3),fe.dataset.meleeReach=String(y.swing?.reach||0),fe.dataset.stun=y.stun.toFixed(3),fe.dataset.enemyStun=N.stun.toFixed(3),fe.dataset.sp=String(y.sp),fe.dataset.enemySP=String(N.sp),fe.dataset.enemyPassives=N.mods.active.map(le=>le.id).join(","),fe.dataset.skillEffects=y.litSkills.map(le=>le.effect||"generic").join(","),fe.dataset.particles=String(y.model.emitters?.().length||0),fe.dataset.passives=y.mods.active.map(le=>le.id).join(","),fe.dataset.enemyMotion=N.model.root.userData.motion||"",fe.dataset.distance=Z.toFixed(2),fe.dataset.location=y.p.toArray().map(le=>le.toFixed(2)).join(","),fe.dataset.foe=N.p.toArray().map(le=>le.toFixed(2)).join(","),fe.dataset.down=y.down.toFixed(3),fe.dataset.enemyDown=N.down.toFixed(3),fe.dataset.protection=y.protected.toFixed(3),fe.dataset.enemyProtection=N.protected.toFixed(3),fe.dataset.stagger=N.stagger,fe.dataset.ammo=y.rack.map(le=>le.ammo).join(","),He("#lockout").classList.toggle("channeling",wt?.mode==="area"),He("#lockout").style.setProperty("--remaining",wt?.mode==="area"?Math.max(0,100*(1-wt.time/wt.duration))+"%":"0%"),He("#lockout").hidden=!(y.stun||y.protected||N.protected),He("#lockout").textContent=wt?.mode==="area"?"\u8303\u56F4\u5FC5\u6740 \xB7 "+Math.max(0,wt.duration-wt.time).toFixed(1)+" s":y.down?"\u5012\u5730  "+y.down.toFixed(1)+" s":y.protected?"\u8D77\u8EAB\u65E0\u654C  "+y.protected.toFixed(1)+" s":y.stun?"\u786C\u76F4  "+y.stun.toFixed(1)+" s":(N.down?"\u654C\u65B9\u5012\u5730":"\u654C\u65B9\u8D77\u8EAB\u65E0\u654C")+"  "+N.protected.toFixed(1)+" s",He("#radar").hidden=!y.mods.radar,He("#radar i").style.transform="translate("+fn((H.x-g.x)*.96,-27,27)+"px,"+fn((H.z-g.z)*.96,-27,27)+"px)",fe.dataset.height=_e.toFixed(2),fe.dataset.en=y.en.toFixed(2),fe.dataset.ground=String(y.ground),Et.target.classList.toggle("hasStagger",N.stagger>0),Et.target.style.setProperty("--knock",100*N.stagger/Gh+"%"),Et.enemy.textContent=N.u.name+"\u3000"+N.hp,Et.bar.style.width=100*N.hp/N.u.hp+"%",Et.dist.textContent=N.mods.jam&&!y.mods.radar?"\u9501\u5B9A\u5E72\u6270":N.stun?"\u786C\u76F4 "+N.stun.toFixed(1)+" s":S(g,H)?"\u63A9\u4F53\u906E\u6321":Z>y.reach?"\u8D85\u51FA\u5C04\u7A0B":Math.round(Z)+" m",Ae&&Te.forEach((le,it)=>{let Ye=y.rack[it],At=Ye.cap&&!Ye.ammo,mt=At?Ye.timer/y.mods.reload[it]:Ye.cd,Ct=At?Ye.timer/Ye.refill:Ye.cd/(Ye.cycle||1),Dt=Ye.cap?Ye.ammo+"/"+Ye.cap:"\u221E";le.dataset.stock!==Dt&&(le.dataset.stock=Dt,le.dataset.ammo=lm(Ye.ammo,Ye.cap),le.style.setProperty("--stock",Ye.cap?100*Ye.ammo/Ye.cap+"%":"100%")),le.style.setProperty("--ready",100*(1-Ct)+"%"),le.classList.toggle("waiting",!!mt),it===Rt&&us.style.setProperty("--wait",fn(Ct,0,1)*360+"deg");let Bt=le.querySelector("small"),en=(Ye.cap?Ye.ammo+"/"+Ye.cap:"")+(mt?(Ye.cap?" ":"")+Math.max(.1,mt).toFixed(1)+"s":Ye.cap?"":"\u221E");Bt.textContent!==en&&(Bt.textContent=en,Bt.dataset.infinite=String(en==="\u221E"),Bt.dataset.compact=String(en.length>9),le.setAttribute("aria-label",it+1+"\u53F7 "+le.title+" "+(en==="\u221E"?"\u5C31\u7EEA":en))),le.dataset.cooldown=mt.toFixed(3)});let Xe=k>0||wt||N.protected>0||y.stun>0||!!ft||!!xt;Et.sp.textContent=Xe&&y.sp>=100?"\u2014":Math.floor(y.sp)+"%";let nt=He("#spMeter");nt.dataset.value!==String(y.sp)&&(nt.dataset.value=String(y.sp),nt.querySelector("strong").textContent="SP "+Math.floor(y.sp)+"%",nt.querySelectorAll("i").forEach((le,it)=>{let Ye=fn(y.sp*3-it*100,0,100);le.style.setProperty("--fill",Ye+"%"),le.classList.toggle("full",Ye>=100)})),He("#ult").classList.toggle("ready",!Xe&&y.sp>=100),Et.flash.style.opacity=Le,Ee<=0&&(Et.notice.textContent="")}function tg(g){if(!$){if(xt||(ve=Math.max(0,ve-g),j+=g,Ee-=g,L-=g,Le=Math.max(0,Le-g*3),Ue=Math.max(0,Ue-g*.68),k>0?(k-=g,F.clear(),k<=0&&qi()):(Qm(g),ut(g))),xt&&(kt(g),xt)){vu();return}if(eg(g),k<=0&&(!y.hp||!N.hp)){let H=N.hp?y:N;N.hp||ue++,y.hp||de++,Tt.visible=!1,he=null,H.model.root.visible=H.shade.visible=!1,Cl(Nt(H),16738582,40),H.model.asset&&(Qt.push(Ts(f,H.model.asset.fx.melee,Nt(H),2.65*H.size)),l(H.model.asset.fx.sound("knockdown"),.16)),c(220,.43,34,.2),xn(N.hp?"\u673A\u4F53\u53D7\u635F  \xB7  \u91CD\u65B0\u51FA\u51FB":"\u51FB\u7834  +1",1.4),$e("cancel"),k=1.4}for(let H of ae)H.update(j,g,k>0);zf(g),vu(),(ue>=3||de>=3||ve<=0&&!wt)&&($=yn.paused=!0,Ks(),d({...J,date:new Date().toLocaleString("sv-SE"),score:ue+" : "+de,result:ue===de?"\u5E73\u5C40":ue>de?"\u80DC\u5229":"\u6218\u8D25",seconds:Math.ceil(90-ve)}))}}return zf(.1),vu(),yn}function Fm(i,e=!1,t=""){let n=new DataView(i.buffer,i.byteOffset,i.length),s=n.getUint32(0,!0),r=4280154,o=826364495,a=827150927;if(e){if(s!==(t==="mod"?50921:r))return i}else{if(s!==o&&s!==a)return i;t=s===o?"ani":"mod"}let c=d=>n.getUint32(d,!0),l=i.slice(),h=new DataView(l.buffer),u=(d,f,m,_,x)=>{for(let p=0;p<m;p++){let M=f*4,b=d+M*p,v=0,E=_[p];for(let A=0;A<f;A++){let P=d+4*(A*m+p),U=b+A;if(e){let S=E?n.getFloat32(P,!0):n.getInt32(P,!0),T=E?S*E|0:S;if(E&&T/E!==S)throw Error("non-grid");let I=T-v|0;x&&(v=T);let O=I<<1^I>>31;l[U]=O,l[U+f]=O>>>8,l[U+f*2]=O>>>16,l[U+f*3]=O>>>24}else{let S=i[U]|i[U+f]<<8|i[U+f*2]<<16|i[U+f*3]<<24,T=v+(S>>>1^-(S&1))|0;x&&(v=T),E?h.setFloat32(P,T/E,!0):h.setInt32(P,T,!0)}}}};if(t==="ani"&&i[4]===3){let d=c(9),f=13+d*256,m=[[128,128,128],[8192,8192,8192,8192],[4096,4096,4096]];for(let _=0;_<d;_++){let x=f+168;f+=180;for(let p=0;p<3;p++){let M=c(x+4*p),b=m[p].length;if(M>24001)throw Error("bad frame count");M>1&&u(f,M,b+1,[0,...m[p]],!0),f+=M*(b+1)*4}}if(f!==i.length)throw Error("extra");h.setUint32(0,e?o:r,!0)}else if(t==="mod"){let d=c(9),f=c(13),m=c(17),_=25+(f+m)*256+d*580;for(let x=0;x<f;x++){let p=n.getUint16(_,!0);if(_+=274,p===3||p===5)continue;let M=c(_),b=c(_+4),v=c(_+8);if(_+=16,p===257){_+=M*24+b*6;continue}if(p!==513)throw Error("mode");u(_,M,8,[128,128,128,512,512,512,4096,4096],!1),_+=M*32+b*6+v*12}h.setUint32(0,e?a:50921,!0)}return l}async function Nm(i=()=>{}){let e=await fetch("./hangar.bin",{cache:"no-cache"});if(!e.ok)throw Error("\u673A\u5E93\u7D22\u5F15\u672A\u5C31\u7EEA");let t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).json(),{names:n,rows:s,files:r,urls:o,fxTable:a,sizes:c,deps:l}=t,h=new Map;for(let M of s)h.has(M.code)||h.set(M.code,M);h.byId=new Map(s.map(M=>[M.id,M]));let u=new Map,d=new Map,f=0;async function m(M){let b=await fetch("./parts/"+o[M]);if(!b.ok)throw Error("\u4E0B\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5");let v=new Uint8Array(await b.arrayBuffer());if(v.length!==c[M])throw Error("\u672A\u4E0B\u8F7D\u5B8C\u6574\uFF0C\u8BF7\u91CD\u8BD5");for(f+=v.length,d.set(M,v);f>32*1024*1024&&d.size>1;){let E=d.keys().next().value;f-=d.get(E).length,d.delete(E)}return i(M,v.length),v}function _(M){if(d.has(M)){let b=d.get(M);return d.delete(M),d.set(M,b),b}return u.has(M)||u.set(M,m(M).finally(()=>u.delete(M))),u.get(M)}function x(M){if(!Object.hasOwn(l,M))throw Error("\u7F3A\u5C11\u8D44\u6E90 "+M);return Promise.all(l[M].map(_))}function p(M){return[...new Set(M.flatMap(b=>l[b]))].reduce((b,v)=>b+c[v],0)}return{online:!0,names:n,catalog:h,fxTable:a,preload:x,sizeOf:p,async read(M){if(!Object.hasOwn(r,M))throw Error("\u7F3A\u5C11 "+M);let[b,v,E]=r[M],A=(await _(b)).subarray(v,v+E),P=new Blob([A]).stream().pipeThrough(new DecompressionStream("gzip")),U=new Uint8Array(await new Response(P).arrayBuffer());return/\.(ani|mod)$/.test(M)?Fm(U):U}}}var ce=i=>document.querySelector(i),zM={nova:"M12 1l2.5 7 7-3-4 7 4 7-7-3-2.5 7-2.5-7-7 3 4-7-4-7 7 3zM11 12h2",cube:"M12 2 2 7v10l10 5 10-5V7L12 2Zm0 10L2 7m10 5 10-5M12 12v10M7 4.5l10 5",chart:"M3 3v18h18M8 16v-5m5 5V5m5 11V8",paper:"M5 3h10l4 4v14H5zM14 3v6h5M9 13h6m-6 4h4",help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 2.83L12 13v1m0 3h.01",sound:"M3 9h4l5-4v14l-5-4H3ZM16 9q3 3 0 6m3-9q6 6 0 12",mute:"M3 9h4l5-4v14l-5-4H3ZM16 10l5 5m0-5-5 5",swap:"M3 8h17l-4-4M21 16H4l4 4",rotate:"M5 7C-2 9 1 17 12 17s15-8 4-10M8 3l-4 4 5 3M9 14l4 3-4 4",fast:"M5 5l7 7-7 7m8-14 7 7-7 7",save:"M4 16v5h16v-5M12 2v14m-5-5 5 5 5-5",pause:"M8 5v14m8-14v14",aim:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 1v5m0 12v5M1 12h5m12 0h5m-11 0h.01",slash:"M3 21l6-6m-4-4 8 8M8 13l9-10 4-1-1 5-9 9",up:"M4 12l8-8 8 8M4 20l8-8 8 8"};function Bm(i){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(i==="fast"||i==="pause"?3:1.9)+'" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+zM[i]+'"/></svg>'}document.querySelectorAll("[data-i]").forEach(i=>i.innerHTML=Bm(i.dataset.i));var Gn,Ys=!0;function Is(i=520,e=.075,t=280,n=.03){if(!(!Ys||!window.AudioContext))try{Gn??(Gn=new AudioContext),Gn.state==="suspended"&&Gn.resume();let s=Gn.createOscillator(),r=Gn.createGain(),o=Gn.currentTime;s.type="triangle",s.frequency.value=i,s.frequency.exponentialRampToValueAtTime(t,o+e),r.gain.value=n,r.gain.exponentialRampToValueAtTime(1e-4,o+e),s.connect(r),r.connect(Gn.destination),s.start(),s.stop(o+e)}catch{}}var mf=new WeakMap,Pr=new Set,gf=0;function Sf(){gf++;for(let i of Pr)try{i.stop()}catch{}Pr.clear()}function zm(i,e=.16){if(!Ys||!window.AudioContext||!i)return!1;try{Gn??(Gn=new AudioContext),Gn.state==="suspended"&&Gn.resume(),mf.has(i)||mf.set(i,Gn.decodeAudioData(i.slice().buffer));let t=gf;return mf.get(i).then(n=>{if(t!==gf||!Ys)return;if(Pr.size>=14){let o=Pr.values().next().value;o.stop(),Pr.delete(o)}let s=Gn.createBufferSource(),r=Gn.createGain();s.buffer=n,s.connect(r),r.connect(Gn.destination),r.gain.value=e,Pr.add(s),s.onended=()=>{Pr.delete(s),s.disconnect(),r.disconnect()},s.start()}).catch(()=>{}),!0}catch{return!1}}function km(){ce("#audio").innerHTML=Bm(Ys?"sound":"mute"),ce("#audio").setAttribute("aria-pressed",Ys)}km();ce("#audio").onclick=()=>{Ys=!Ys,Ys||Sf(),km(),Is()};var Cs=[],wf=!1;try{Cs=JSON.parse(localStorage.getItem("orbitRush.rounds")||"[]")}catch{wf=!0}function Ml(i,e,t,n){let s=ce("#modal"),r=ce("#panel");r.innerHTML='<div class="kicker">'+i+"</div><h2>"+e+"</h2>"+t;for(let[a,[c,l]]of n.entries()){let h=document.createElement("button");h.textContent=c,h.onclick=()=>{s.close(),l?.()},a||(h.className="primary"),r.append(h)}s.oncancel=a=>{a.preventDefault(),r.querySelector("button").click()},s.showModal();let o=r.querySelector("h2");o.tabIndex=-1,o.focus({preventScroll:!0})}ce("#help").onclick=()=>Ml("FIELD MANUAL","\u64CD\u4F5C\u6307\u5357","<p>90 \u79D2\u5185\u5148\u5F97 3 \u5206\u83B7\u80DC\u3002\u8D85\u65F6\u6BD4\u8F83\u5F97\u5206\uFF0C\u540C\u5206\u5219\u5E73\u5C40\u3002\u6A2A\u5C4F\u66F4\u65B9\u4FBF\u53CC\u624B\u64CD\u4F5C\u3002</p><p>\u5DE6\u4FA7\u6447\u6746\u79FB\u52A8\uFF0C\u53F3\u4FA7\u957F\u6309\u5C04\u51FB\u3002\u62D6\u52A8\u753B\u9762\u6216\u653B\u51FB\u952E\u624B\u52A8\u7784\u51C6\u3002\u6309\u4F4F\u8F85\u52A9\u7784\u51C6\u3001\u9F20\u6807\u53F3\u952E\u6216 F \u8DDF\u8E2A\uFF0C\u677E\u5F00\u505C\u6B62\u3002\u5404\u5F39\u79CD\u8DDF\u8E2A\u5F3A\u5EA6\u76F8\u540C\uFF0C\u4E0D\u9884\u6D4B\u76EE\u6807\u79FB\u52A8\u3002\u9009\u62E9\u8FD1\u51FB\u540E\u6309\u4F4F\u653B\u51FB\uFF0C\u53EF\u4EE5\u7A81\u8FDB\u8FDE\u51FB\u3002\u5012\u5730\u503C\u7D2F\u8BA1\u5230 1000\uFF0C\u76EE\u6807\u5012\u5730\u5E76\u6682\u65F6\u65E0\u654C\u3002</p><p>\u70B9\u6309\u63A8\u8FDB\u77ED\u51B2\uFF0C\u957F\u6309\u6301\u7EED\u63A8\u8FDB\u3002\u5DE6\u6447\u6746\u53EF\u968F\u65F6\u8F6C\u5411\uFF0C\u63A8\u8FC7\u5916\u5708\u4E5F\u80FD\u52A0\u901F\u3002\u6309\u4F4F\u8DF3\u8DC3\u722C\u5347\uFF0C\u7A7A\u4E2D\u6309\u4F4F\u63A8\u8FDB\u5E73\u98DE\uFF0C\u6CBF\u63A8\u8FDB\u952E\u4E0A\u6ED1\u722C\u5347\u3001\u4E0B\u6ED1\u4FEF\u51B2\u3002\u5171\u7528\u84DD\u6761\uFF0C\u677E\u5F00\u540E\u843D\u5730\u6062\u590D\u3002\u62FF\u5230\u9996\u5206\u540E\uFF0C\u9047\u5230\u7EA2\u5708\u8981\u53CA\u65F6\u79FB\u5F00\u6216\u8DF3\u8D77\u3002\u547D\u4E2D\u6216\u53D7\u51FB\u79EF\u6512\u7206\u53D1\uFF0C\u6EE1\u69FD\u540E\u70B9\u51FB\u91CA\u653E\u3002</p><p>\u5BFC\u5165\u673A\u4F53\u540E\uFF0C\u70B9\u6B66\u5668\u680F\u6216\u6309 1 \u8FD1\u51FB\u30012 \u4E3B\u5C04\u30013 \u526F\u5C04\uFF0CQ \u8F6E\u6362\u3002\u53EF\u53D8\u5F62\u673A\u4F53\u6309 R \u5207\u6362\u5F62\u6001\u3002\u6309\u4F4F\u653B\u51FB\u952E\u6216 J \u4F7F\u7528\u6240\u9009\u6B66\u5668\uFF0CK \u5FEB\u901F\u8FD1\u51FB\uFF0CI \u5FEB\u901F\u526F\u5C04\uFF0CL \u91CA\u653E\u6EE1\u69FD\u5FC5\u6740\u3002\u8FD1\u6218\u7A81\u8FDB\u6216\u8FDC\u7A0B\u5F39\u547D\u4E2D\u540E\u8FDB\u5165\u6F14\u51FA\u3002\u8303\u56F4\u5FC5\u6740\u539F\u5730\u6301\u7EED\u653B\u51FB\uFF0C\u672B\u6BB5\u547D\u4E2D\u51FB\u5012\u3002\u7535\u8111\u7528 WASD \u79FB\u52A8\uFF0C\u6309\u4F4F Shift \u63A8\u8FDB\uFF0C\u7A7A\u683C\u5347\u7A7A\uFF0CC \u4E0B\u964D\uFF0CEsc \u6682\u505C\u3002\u70B9\u51FB\u5730\u56FE\u5207\u6362\u573A\u5730\u3002</p>",[["\u77E5\u9053\u4E86"]]);var Vm=["\u65F6\u95F4","\u673A\u4F53","\u5730\u56FE","\u7ED3\u679C","\u6BD4\u5206","\u7528\u65F6","\u5C04\u51FB\u547D\u4E2D","\u9020\u6210\u4F24\u5BB3","\u627F\u53D7\u4F24\u5BB3","\u63A8\u8FDB\u6B21\u6570"];function Hm(){return Cs.map(i=>[i.date,i.name||Fr[i.u].name,i.mapName||On[i.m]?.name||"\u672C\u5730\u5730\u56FE",i.result,i.score,fl(i.seconds),i.shots?Math.round(i.hits/i.shots*100)+"%":"\u2014",i.damage,i.taken,i.dashes])}function kM(){let i=Cs.length,e=Cs.filter(s=>s.result==="\u80DC\u5229").length,t=s=>Cs.reduce((r,o)=>r+o[s],0);ce("#summary").innerHTML=["\u5DF2\u5B8C\u6210\u5BF9\u5C40","\u80DC\u7387","\u573A\u5747\u4F24\u5BB3","\u5C04\u51FB\u547D\u4E2D\u7387"].map((s,r)=>"<div>"+s+"<b>"+[i,i?Math.round(100*e/i)+"%":"\u2014",i?Math.round(t("damage")/i):"\u2014",t("shots")?Math.round(t("hits")/t("shots")*100)+"%":"\u2014"][r]+"</b></div>").join("");let n=ce("#history");if(n.innerHTML=i?"<table></table>":"<p>\u8FD8\u6CA1\u6709\u6218\u62A5\u3002\u9009\u62E9\u673A\u4F53\u5E76\u5B8C\u6210\u9996\u573A\u5BF9\u6218\u540E\uFF0C\u8FD9\u91CC\u4F1A\u663E\u793A\u7ED3\u679C\u3002</p>",i)for(let[s,r]of[Vm,...Hm()].entries()){let o=n.firstChild.insertRow();for(let a of r){let c=document.createElement(s?"td":"th");c.textContent=a,o.append(c)}}ce("#export").disabled=!i,ce("#saveWarning").textContent=wf?" \u5B58\u50A8\u4E0D\u53EF\u7528\uFF0C\u5F53\u524D\u6570\u636E\u53EA\u4FDD\u7559\u81F3\u5173\u95ED\u9875\u9762\u3002":""}ce("#export").onclick=()=>{let i=URL.createObjectURL(new Blob(["\uFEFF"+[Vm,...Hm()].map(t=>t.join(",")).join(`\r
`)],{type:"text/csv;charset=utf-8"})),e=document.createElement("a");e.href=i,e.download="\u8F68\u9053\u7A81\u88AD-\u6218\u62A5.csv",e.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)};var pn;try{pn=new Oh({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{}var Mi="hangar",Kt=0,Ci=0,Si,Ri=-.48,qs=null,xf=0,Dn=new Mn(26,1,.1,300),Zs=xm(),jt=$n.map((i,e)=>Am(e)),cs=On.map((i,e)=>_m(e)),Nr=pn?.domElement,VM=ce("#studio"),_f=ce(".scrub input"),Js=!1,Or=!1,ls=0,As=0,$s=!1,Lr=1,Dr=!1,Br=.155,HM=()=>matchMedia("(orientation:portrait),(max-width:620px) and (min-height:480px)").matches,hs=!1,Un=ce("#raw");function Yo(){let i=jt[Kt];return Un.value&&!hs?i.asset.clips.get(Un.value).end/60:(i.periods||au)[ls]}Un.onchange=()=>{hs=Un.value==="show",!Js&&Un.value.startsWith("atk02")&&(Ri=-1.05),!Js&&Un.value.startsWith("atk03")&&(Ri=-.71),hs&&(ls=0,Js=!1,Ri=-.32),jn(),As=0,$s=!0,ce("#playClip").textContent="\u6682\u505C";for(let[i,e]of[...ce("#clips").children].entries())e.setAttribute("aria-pressed",(!Un.value||hs)&&i===ls)};function yf(i){hs=!1,Un.value="",ls=i,Or&&jn(),As=0,$s=!0,Js||(Ri=[-.48,-.86,-1.27,-2.37,-.75,-.91,-.96,-.68][i]),ce("#playClip").textContent="\u6682\u505C";for(let[e,t]of[...ce("#clips").children].entries())t.setAttribute("aria-pressed",e===i)}uf.forEach((i,e)=>{let t=document.createElement("button");t.textContent=i,t.onclick=()=>yf(e),ce("#clips").append(t)});function Tf(i){if(!pn)return;Js=!1,Or=i,i||Sf(),qs=null,Dr=!1,Lr=1,Br=.155,ce("#speed").textContent="1\xD7",ce("#zoom").setAttribute("aria-pressed","false"),ce("#hangar").classList.toggle("studio",i),ce("header").hidden=i,VM.hidden=!i,ce("#modelName").textContent=$n[Kt].name+"\u3000/\u30000"+(Kt+1),hs=!1;let e=jt[Kt].asset,t=ce("#clips");if(t.children[6].textContent=e?"\u526F\u5C04":uf[6],t.children.length>7&&t.lastChild.remove(),jt[Kt].finisher?.duration){let n=document.createElement("button");n.textContent="\u5FC5\u6740",n.onclick=()=>yf(7),t.append(n)}if(Un.replaceChildren(),Un.hidden=!e,ce("#modelName").hidden=!!e,e){Br=.045,Un.add(new Option("\u5168\u90E8\u52A8\u4F5C  /  "+e.clips.size,"")),Un.add(new Option(jt[Kt].finisher?.duration?"\u516B\u6BB5\u8FDE\u64AD":"\u4E03\u6BB5\u8FDE\u64AD","show"));for(let n of[...e.clips.keys()].sort())Un.add(new Option(n+"  \xB7  "+(e.clips.get(n).end+1)+" \u5E27",n))}i?yf(1):Ri=e?.19:-.48,jn()}ce("#review").onclick=()=>{Tf(!0),jt[Kt].asset&&(Un.value="show",Un.onchange())};ce("#return").onclick=()=>Tf(!1);ce("#playClip").onclick=()=>{$s=!$s,ce("#playClip").textContent=$s?"\u6682\u505C":"\u64AD\u653E"};ce("#speed").onclick=()=>{Lr=Lr===1?.5:Lr===.5?.25:1,ce("#speed").textContent=Lr+"\xD7"};ce("#zoom").onclick=()=>{Dr=!Dr,ce("#zoom").setAttribute("aria-pressed",Dr),jn()};ce("#viewReset").onclick=()=>{Js=!1,Ri=-.48,Br=.155,Dr=!1,ce("#zoom").setAttribute("aria-pressed",!1),jn()};_f.oninput=()=>{$s=!1,ce("#playClip").textContent="\u64AD\u653E",As=Number(_f.value)*Yo()/1e3};window.addEventListener("keydown",i=>{Or&&i.key==="Escape"&&Tf(!1)});function Gm(i,e){Dn.fov=24;let t=ce(".rail").getBoundingClientRect().bottom+6,n=ce("#deck").getBoundingClientRect().top-5,s=!!jt[Kt].asset,r=hs||s&&(Un.value?/boost|jump|dash|atk0_|^atk0$/.test(Un.value):[3,4,6].includes(ls)),o=Dr?s?2.69:2.38:r?3.03:s?2.28:2.02,a=Math.max((r?7.25:s?5.95:4.91)*e/Math.max(100,n-t),(r?9.9:s?8.8:5.68)*e/i)/(2*Math.tan(Math.PI/15)),c=Dr?a*(s?.46:.647):a;Dn.position.set(0,o+c*Math.sin(Br),c*Math.cos(Br)),Dn.lookAt(0,o,0),Dn.setViewOffset(i,e,0,(e-t-n)/2,i,e)}function jn(){if(!pn)return;let i=ce(Mi==="game"?"#field":"#viewer"),e=i.clientWidth,t=i.clientHeight;if(!(!e||!t)){if(pn.setPixelRatio(Math.min(devicePixelRatio,Mi==="game"?1.5:2)),pn.setSize(e,t,!1),Dn.aspect=e/t,Dn.clearViewOffset(),Or)Gm(e,t);else if(Mi==="hangar"){let n=HM();Dn.fov=25;let s=!!jt[Kt].asset,r=Math.max(n?21.6:13.7,(n?s?15:12.4:s?27:24.48)/Dn.aspect);Dn.position.set(0,1.744+r*(s?.065:.169),r),Dn.lookAt(0,1.744,0),Dn.setViewOffset(e,t,s&&!n?-e*.041:0,t*(n?.079:.054),e,t)}else Dn.fov=Dn.aspect<1?65:53;Dn.updateProjectionMatrix()}}window.addEventListener("resize",jn);function wl(i){Mi=i,document.querySelectorAll("main").forEach(e=>e.hidden=e.id!==Mi),ce("header").hidden=Mi==="game",document.querySelectorAll("nav button").forEach(e=>e.classList.toggle("on",e.dataset.to===Mi)),Mi==="report"&&kM(),Mi==="hangar"&&pn&&(ce("#viewer").append(Nr),Zs.add(jt[Kt].root),jn()),Mi==="game"&&(ce("#field").append(Nr),jn()),ce("#"+i).scrollTop=0}document.querySelectorAll("[data-to],[data-home]").forEach(i=>i.onclick=()=>{Is(),wl(i.dataset.to||"hangar")});function Tl(i){jt[Kt].root.removeFromParent(),Kt=i;let e=$n[i];xf=0,Ri=jt[i].asset?.19:-.48,ce("h1").classList.toggle("code",!!jt[i].asset),jn(),Zs.add(jt[i].root),ce(".ghost").textContent=e.en,ce(".serial b").textContent="OR\u20130"+(i+1),ce(".serial span").textContent=e.en,ce("h1").textContent=e.name,ce(".loadout strong").textContent=e.role,ce(".loadout span").textContent=e.desc,ce("#details").hidden=!e.card,ce("#roster small").textContent="0"+(i+1)+" / 03",ce("#bars").innerHTML=[["\u8010\u4E45",e.hp,e.card?19500:1800],["\u673A\u52A8",Math.round(e.speed*8),90],["\u63A8\u8FDB",e.boost,120],["\u5C04\u7A0B",e.reach,50]].map(([t,n,s])=>'<div class="stat"><label>'+t+'</label><div class="meter"><span style="width:'+Math.min(100,Math.round(n*100/s))+'%"></span></div><b>'+n+"</b></div>").join(""),document.querySelectorAll(".pick").forEach((t,n)=>t.setAttribute("aria-pressed",n===i))}ce("#details").onclick=()=>{let i=$n[Kt],e=i.card;if(!e)return;Ml("UNIT  /  "+e.id,"\u6280\u80FD\u4E0E\u6B66\u88C5",'<div id="spec"></div>',[["\u8FD4\u56DE\u673A\u5E93"]]);let t=(n,s,r)=>{let o=document.createElement("p"),a=document.createElement("b");if(a.textContent=n,o.append(a,document.createElement("br"),document.createTextNode(s)),r){let c=document.createElement("i");ll(c,r),o.classList.add("weaponRow"),o.prepend(c)}ce("#spec").append(o)};t(e.title,"\u8010\u4E45 "+i.hp+"\u3000\u653B\u51FB "+e.attack+"\u3000\u9632\u5FA1 "+e.defense),t("\u673A\u52A8\u4E0E\u7D22\u654C \xB7 \u8BD5\u73A9\u6362\u7B97","\u79FB\u52A8 "+e.mobility+"\u3000\u63A8\u8FDB\u69FD "+i.boost+"\u3000\u63A8\u8FDB\u500D\u7387 "+i.thrust.toFixed(2)+"\u3000\u54CD\u5E94 "+i.response.toFixed(2)+"\u3000\u8F85\u52A9\u7784\u51C6\u8DDD\u79BB "+i.lockRange+" m"),e.other&&t("\u5F62\u6001\u5207\u6362\u3000\xB7\u3000R",e.other.toUpperCase()+"\u3000"+(e.reversible?"\u53CC\u5411\u53D8\u5F62":"\u672C\u6B21\u51FA\u51FB\u4EC5\u53EF\u5207\u6362\u4E00\u6B21"));for(let[n,s]of e.passives.entries())t(s.name+"\u3000\xB7\u3000"+hl(s,n),s.desc);e.gear.forEach((n,s)=>{n||t(["\u8FD1\u51FB","\u4E3B\u5C04","\u526F\u5C04","\u5FC5\u6740"][s],"\u7F3A\u5C11\u5BF9\u5E94\u6B66\u5668\u8BB0\u5F55\uFF0C\u4F7F\u7528\u8BD5\u73A9\u9ED8\u8BA4\u503C",al(n,s));let r=jd(n,s),o=ss(n),a=o==="cannon"?"heavy":o==="solid"?"shell":"beam",c={cannon:"\u5149\u70AE",beam:"\u5149\u675F",solid:"\u5B9E\u5F39",scatter:"\u6563\u5F39 \xD77",pods:"\u6D6E\u6E38 \xD73",melee:"\u8FD1\u6218",utility:"\u8F85\u52A9"}[o],l=Oo(n,jt[Kt].combatScale),h=o==="melee"?"\u3000\u89E6\u53CA "+l.reach.toFixed(2)+" m\u3000"+Hh(n)+" \u6BB5":o==="utility"?"":"\u3000\u5224\u5B9A\u5BBD "+zh(n,a).width.toFixed(2)+" m";n&&t((s===3?rl[ol(n).mode]:s+1+" \u53F7 \xB7 "+c)+"\u3000"+n.name,"\u5A01\u529B "+n.power+"\u3000\u653B\u901F "+n.factor.toFixed(2)+(s===3?"":h)+"\u3000\u8DDD\u79BB "+n.range+(s===3?"":"\u3000\u95F4\u9694 "+r.delay.toFixed(2)+" \u79D2"+(r.cap?"\u3000\u5F39\u91CF "+r.cap+"\u3000"+(r.full?"\u6574\u4ED3":"\u5355\u53D1")+"\u88C5\u586B "+r.refill.toFixed(2)+" \u79D2":"")+(r.radius?"\u3000\u7206\u98CE\u534A\u5F84 "+Number(r.radius.toFixed(2))+" m\u3000\u5F39\u901F "+r.shellSpeed+" m/s":"")+(r.stagger?"\u3000"+(r.stagger>=1e3?"\u5F3A\u5236\u5012\u5730":"\u5012\u5730\u503C +"+r.stagger):"")),al(n,s,jt[Kt].weapons?.[s]))}),t("\u672C\u5730\u6570\u636E \xB7 \u8BD5\u73A9\u9002\u914D","\u6280\u80FD\u8BF4\u660E\u548C\u6B66\u5668\u53C2\u6570\u53D6\u81EA\u8D44\u6E90\u8868\u3002\u4F24\u5BB3\u3001\u8FDE\u51FB\u548C\u51B7\u5374\u6309\u672C\u4F5C\u6362\u7B97\u3002\u90E8\u5206\u53D8\u5F62\u3001\u50DA\u673A\u548C\u56E2\u961F\u6548\u679C\u4EC5\u6A21\u62DF\u81EA\u8EAB\u589E\u76CA\u3002")};var Ur=[];function Ef(){Ur.length&&(ce("#map img").src=Ur[Ci]),ce("#map b").textContent=On[Ci].name,ce("#map small").textContent=On[Ci].id?"TRN "+On[Ci].id+"  /  \u5207\u6362\u573A\u5730":"\u4EBA\u673A\u5BF9\u6218  /  1 VS 1"}var Rs=ce("#stageSelect");function Wm(i){i?.scene.traverse(e=>{e.geometry?.dispose();for(let t of[e.material].flat())t?.map?.dispose(),t?.dispose()})}var xl=-1;async function Xm(i){if(!Rs.disabled){if(!cs[i]){Rs.disabled=ce("#map").disabled=ce("#go").disabled=ce("#import").disabled=ce("#quick").disabled=ce("#review").disabled=!0,ce("#map b").textContent="\u6B63\u5728\u88C5\u914D\u573A\u5730\u2026";try{await uu.preload?.("map_"+On[i].id);let e=await rf(uu,On[i]),t=new Mn(50,612/232,.1,300);t.position.set(11,14+(e.groundAt?.(0,10)||0),22),t.lookAt(0,e.groundAt?.(0,0)||0,0),pn.setSize(612,232,!1),pn.render(e.scene,t),Ur[i]=Nr.toDataURL("image/jpeg",.87),xl>=0&&(Wm(cs[xl]),cs[xl]=null),xl=i,cs[i]=e}catch{GM(),i=Ci}finally{Rs.disabled=ce("#map").disabled=ce("#go").disabled=ce("#import").disabled=ce("#quick").disabled=ce("#review").disabled=!1,jn()}}Ci=i,Rs.value=String(i),Ef(),Is()}}function GM(){Ml("TRN","\u573A\u5730\u8BFB\u53D6\u5931\u8D25","<p>\u5F53\u524D\u8D44\u6E90\u5305\u7F3A\u5C11\u8FD9\u5F20\u5730\u56FE\u7684\u5730\u5F62\u6216\u8D34\u56FE\uFF0C\u5DF2\u4FDD\u7559\u539F\u573A\u5730\u3002</p>",[["\u8FD4\u56DE"]])}Rs.onchange=()=>Xm(Number(Rs.value));ce("#map").onclick=()=>Xm((Ci+1)%On.length);function qm(i){let e=new Mn(27,1,.1,300);if($n.forEach((t,n)=>{if(i!==void 0&&i!==n)return;let s=document.createElement("button");if(s.className="pick",s.setAttribute("aria-label",t.name),s.innerHTML="<span>"+t.name+"</span>",t.name.length>6&&s.classList.add("long"),pn){let r=jt[n].root;Zs.add(r),r.rotation.y=-.52,pn.setSize(246,246,!1),e.position.set(0,3,5.67),e.lookAt(0,2.58,0),pn.render(Zs,e);let o=new Image;o.src=Nr.toDataURL(),o.alt="",s.prepend(o),r.removeFromParent()}s.onclick=()=>{Is(380+n*110,.14,730),Tl(n)},i===void 0?ce("#choices").append(s):ce("#choices").children[n].replaceWith(s)}),pn&&i===void 0)for(let{scene:t}of cs)pn.setSize(612,232,!1),e.aspect=612/232,e.fov=40,e.position.set(22,11,22),e.lookAt(-8,4,-5),e.updateProjectionMatrix(),pn.render(t,e),Ur.push(Nr.toDataURL())}var Fr=$n.map(i=>({...i})),WM=jt.slice(),$o=ce("#library"),El=ce("#filter"),yl=ce("#codes"),Xi=ce("#feedback"),bl=ce("#install"),bi,Sl,Af=new Mn(27,1,.1,100);Af.position.set(0,3,6.1);Af.lookAt(0,2.6,0);async function XM(i){let e=jt.findIndex(r=>r.asset?.id===i);if(e>=0)return ce("#choices").children[e].querySelector("img").src;let t=gt;if(t.online)return"./portraits/"+i+".webp";let n=await Ho(t,i,()=>{}),s;try{if(!ce("#collection").open||t!==gt||Mi!=="hangar")throw Error("\u5DF2\u9000\u51FA");return s=Go(n),jt[Kt].root.removeFromParent(),Zs.add(s.root),s.root.rotation.y=-.47,pn.setSize(196,196,!1),pn.render(Zs,Af),Nr.toDataURL()}finally{s?(s.root.removeFromParent(),s.dispose(),Zs.add(jt[Kt].root),jn()):n.dispose()}}async function Ym(i,e){let t=new Map,n,s=async r=>{await gt.preload?.(r);let o=await Ho(gt,r,()=>{});try{return Go(o)}catch(a){throw o.dispose(),a}};try{for(let[o,a]of i.entries())jt[o].asset?.id!==a&&t.set(o,await s(a));let r=gt.pilots.find(o=>!i.includes(o)&&gt.catalog?.has(o)&&gt.catalog.get(o).gear[1]);if(r){let o=await s(r);n={model:o,unit:{...Yh(o.asset.card,Fr[1]),name:r.toUpperCase()}}}await Cf()}catch(r){for(let o of t.values())o.dispose();throw n?.model.dispose(),r}Sl?.model.dispose(),Sl=n;for(let[r,o]of t)fu(o,r,!1);Tl(e),ce("#hint span").hidden=!0}var uu,gt,Zm=!1;async function Cf(){if(!gt||uu===gt)return;let i=[];for(let t of gt.online?iu.slice(0,1):iu)try{Xi.textContent="\u52A0\u8F7D\u5730\u56FE \xB7 "+t.name;let n=await rf(gt,t),s=new Mn(50,612/232,.1,300);s.position.set(...t.id==="0122"?[8,13,28]:[14,15,23]),s.lookAt(0,2,0),pn.setSize(612,232,!1),pn.render(n.scene,s),i.push([n,t,Nr.toDataURL()])}catch(n){console.warn(t.id,n.message)}if(!i.length)return;let e=cs.splice(2);for(let t of e)Wm(t);xl=-1,Ur.length=On.length=2;for(let[t,n,s]of i)On.push(n),cs.push(t),Ur.push(s);for(let t of gt.online?[...iu.slice(1),...sf]:sf)On.push(t),cs.push(null),Ur.push("");Rs.hidden=!1,Rs.replaceChildren(...On.map((t,n)=>new Option((t.id||"OR")+" \xB7 "+t.name,n))),Ci=2,Rs.value="2",uu=gt,Ef(),jn()}function Rf(){let i=El.value.trim().toLowerCase().replace(/\.mod$/,""),e=s=>gt.catalog?.get(s)?.title||"",t=i?gt.names.filter(s=>s.includes(i)||e(s).toLowerCase().includes(i)):gt.pilots;t.sort((s,r)=>Number(gt.pilotSet.has(r))-Number(gt.pilotSet.has(s)));let n=t.filter(s=>s.startsWith(i)).concat(t.filter(s=>!s.startsWith(i)));yl.replaceChildren(...n.map(s=>new Option(s.toUpperCase()+"\u3000"+e(s),s))),bl.disabled=!t.length,Xi.textContent=t.length?(i?"\u5339\u914D ":"\u5DF2\u7B5B\u9009 ")+t.length+" \u4E2A\u6A21\u578B"+(gt.online?"\u3002\u9009\u597D\u540E\u70B9\u300C\u88C5\u914D\u5230\u673A\u5E93\u300D\u4E0B\u8F7D\u3002":"\u3002\u9009\u62E9\u542B\u5F85\u673A\u3001\u79FB\u52A8\u548C\u5C04\u51FB\u52A8\u4F5C\u7684\u4EBA\u5F62\u673A\u4F53\u3002"):"\u627E\u4E0D\u5230\u8FD9\u4E2A\u4EE3\u53F7\u3002"}function fu(i,e=Kt,t=!0){jt[Kt].root.removeFromParent(),jt[e].root.removeFromParent(),jt[e].dispose?.(),jt[e]=i;let n=i.asset;$n[e]=n?{...n.card?Yh(n.card,Fr[e]):Fr[e],name:n.id.toUpperCase(),en:gt?.online?"ORBIT":"LOCAL",desc:n.card?.title||n.clips.size+" \u6BB5\u52A8\u4F5C \xB7 "+n.nodes.length+" \u4E2A\u8282\u70B9"}:Fr[e],qm(e),t&&(Tl(Kt),$o.close(),Is())}function Ko(i){Zm=i;for(let e of["#dismiss","#pack","#filter","#codes","#restore","#install","#team","#squads"])ce(e).disabled=i;bl.disabled=i||!yl.value}$o.oncancel=i=>{Zm&&i.preventDefault()};ce("#import").onclick=()=>{ce("#slot").textContent="\u673A\u4F4D 0"+(Kt+1)+" \xB7 "+Fr[Kt].role,ce("#restore").hidden=!jt[Kt].asset,gt&&Rf(),$o.showModal(),gt&&El.select()};ce("#dismiss").onclick=()=>$o.close();ce("#restore").onclick=()=>fu(WM[Kt]);El.oninput=Rf;ce("#pack").onchange=async i=>{if(i.target.files.length){Ko(!0),Xi.textContent="\u6B63\u5728\u8BFB\u53D6\u672C\u5730\u7D22\u5F15\u2026";try{gt=i.target.files[0].online?i.target.files[0]:await pm(i.target.files);try{gt.catalog??(gt.catalog=await cm(gt))}catch(e){console.warn(e.message)}qM(),bi?.dispose(),bi=rm(gt,ul,{apply:Ym,portrait:XM,beep:Is,home:()=>{Mi!=="hangar"&&wl("hangar")}}),ce("#roomOpen").hidden=ce("#drawOpen").hidden=!bi,ce("#catalog").hidden=!1,ce("#team").hidden=!ul.every(e=>gt.names.includes(e)),ce("#squads").hidden=!0,ce("#squads").value="0",ce("#squads").onchange(),Rf()}catch(e){Xi.textContent=e.message}finally{i.target.value="",Ko(!1),gt&&El.focus()}}};bl.onclick=async()=>{Ko(!0),Xi.textContent="\u6B63\u5728\u8BFB\u53D6\u7F51\u683C\u548C\u8D34\u56FE\u2026";let i;try{gt.online&&(Xi.textContent="\u4E0B\u8F7D\u4E2D\u3000"+yl.value.toUpperCase(),await gt.preload(yl.value)),i=await Ho(gt,yl.value,(e,t)=>Xi.textContent="\u6B63\u5728\u7ED1\u5B9A\u9AA8\u9ABC\u52A8\u4F5C\u3000"+e+" / "+t),await Cf(),fu(Go(i))}catch(e){i?.dispose(),Xi.textContent=e.message||"\u5BFC\u5165\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8D44\u6E90\u5305\u662F\u5426\u5339\u914D\u3002"}finally{Ko(!1)}};var vl=[...Zh],as=ce("#quick");function qM(){vl.length=5,gt.pilots=gt.catalog?um(gt):gt.names;let i=gt.pilots.filter(e=>!Zh.flat().includes(e));gt.pilotSet=new Set(gt.pilots);for(let e=0;e<i.length;e+=3)vl.push([i[e],i[e+1]||i[0],i[e+2]||i[1]||i[0]]);as.replaceChildren(),ce("#squads").replaceChildren();for(let[e,t]of vl.entries()){let n=String(e+1).padStart(2,"0")+"\u3000"+t.join(" / ").toUpperCase();ce("#squads").add(new Option(n,e)),as.add(new Option("\u7F16\u961F "+n,e))}}as.onchange=()=>{ce("#import").click(),ce("#squads").value=as.value,ce("#squads").onchange(),ce("#team").click()};ce("#squads").onchange=()=>{ce("#team small").textContent=(bi&&ce("#squads").value==="0"?bi.team:vl[Number(ce("#squads").value)]).join(" / ").toUpperCase()};ce("#team").onclick=async()=>{Ko(!0);let i=[];try{if(bi&&ce("#squads").value==="0"&&bi.team.some((t,n)=>t!==ul[n])){await Ym(bi.team,bi.selected),$o.close();return}let e=vl[Number(ce("#squads").value)];gt.online&&await Promise.all(e.map(gt.preload));for(let t of e){let n=await Ho(gt,t,(s,r)=>Xi.textContent=t.toUpperCase()+"\u3000\u52A8\u4F5C "+s+" / "+r);try{i.push(Go(n))}catch(s){throw n.dispose(),s}}await Cf(),i.forEach((t,n)=>fu(t,n,!1)),Sl?.model.dispose(),Sl=null,Tl(bi?.selected||0),as.hidden=!0,as.value=ce("#squads").value,as.dataset.current=as.value,ce("#hint span").hidden=!0,$o.close(),Is()}catch(e){as.value=as.dataset.current||"0";for(let t of i)t.dispose();Xi.textContent=e.message||"\u5176\u4E2D\u4E00\u53F0\u6A21\u578B\u672A\u80FD\u8BFB\u53D6\uFF0C\u8BF7\u5355\u72EC\u9009\u62E9\u3002"}finally{Ko(!1)}};El.onkeydown=i=>{i.key==="Enter"&&!bl.disabled&&bl.click()};qm();Ef();Tl(0);wl("hangar");pn||(ce("#hint").textContent="\u9700\u8981\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668",ce("#go").disabled=!0);var Jo=ce("#viewer");Jo.onpointerdown=i=>{Jo.setPointerCapture(i.pointerId),qs={x:i.clientX,y:i.clientY,turn:Ri,elevation:Br}};Jo.onpointermove=i=>{qs&&(Ri=qs.turn+(i.clientX-qs.x)*.012,Or&&(Js=!0,Br=Math.max(-.16,Math.min(.84,qs.elevation+(i.clientY-qs.y)*.005)),Gm(Jo.clientWidth,Jo.clientHeight)))};Jo.onlostpointercapture=()=>qs=null;var YM=()=>!window.visualViewport||window.visualViewport.scale<=1.01,ZM=i=>i?.closest?.("#game,#viewer"),If=i=>{i.cancelable&&YM()&&ZM(i.target)&&i.preventDefault()};for(let i of["gesturestart","gesturechange","gestureend","dblclick"])document.addEventListener(i,If,{passive:!1,capture:!0});document.addEventListener("touchmove",i=>{i.touches.length>1&&If(i)},{passive:!1,capture:!0});document.addEventListener("touchend",i=>{(i.target.closest?.("#weapons,#pad,#game #actions button:not(#transform),#viewer")||i.target.id==="hud")&&If(i)},{passive:!1,capture:!0});var Zo=ce("#fullView");function Pf(){let i=!!document.fullscreenElement;Zo.hidden=!document.fullscreenEnabled||!document.documentElement.requestFullscreen,Zo.title=i?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F",Zo.setAttribute("aria-label",Zo.title),Zo.querySelector("path").setAttribute("d",i?"M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5":"M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"),jn()}Zo.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():(await document.documentElement.requestFullscreen(),du=!0)}catch{}Pf()};document.addEventListener("fullscreenchange",Pf);window.visualViewport?.addEventListener("resize",jn);Pf();var Jm=matchMedia("(pointer:coarse)"),Lf=!1,du=!1,vf=!1,Mf=0;function Al(){let i=!!Si&&Jm.matches&&!Lf&&innerHeight>innerWidth;ce("#turnPhone").hidden=!i,ce("#hud").inert=i,Si?.waitForLandscape(i)}window.addEventListener("resize",Al);ce("#keepPortrait").onclick=()=>{Lf=!0,Al()};ce("#turnBack").onclick=()=>_l();async function JM(){if(!Jm.matches)return;let i=++Mf,e=document.documentElement;if(!document.fullscreenElement&&document.fullscreenEnabled&&e.requestFullscreen)try{await e.requestFullscreen(),du=document.fullscreenElement===e}catch{}if(i!==Mf){Si||bf();return}try{screen.orientation?.lock&&(await screen.orientation.lock("landscape"),vf=!0)}catch{}Si?Al():bf()}function bf(){if(Mf++,vf)try{screen.orientation.unlock()}catch{}du&&document.fullscreenElement===document.documentElement&&document.exitFullscreen().catch(()=>{}),vf=du=!1}function _l(i="hangar"){Si?.dispose(),Si=null,Al(),bf(),wl(i)}function $m(){Si&&Si.dispose(),Lf=!1,wl("game"),Is(225,.34,890),Si=Um({models:jt,async loadOther(i){let e=gt.catalog.byId.get(i.nextId);await gt.preload?.(e.code);let t=await Ho(gt,e.code,()=>{},e);try{return{model:Go(t),unit:{...Yh(e,Fr[Kt]),name:e.code.toUpperCase()}}}catch(n){throw t.dispose(),n}},opponent:Sl,world:cs[Ci],selected:Kt,mapIndex:Ci,camera:Dn,beep:Is,sample:zm,silence:Sf,popup:Ml,exit:()=>_l(),finish(i){let e=bi?.reward(i.result==="\u80DC\u5229");i.name=$n[i.u].name,i.mapName=On[i.m].name,Cs.unshift(i),Cs=Cs.slice(0,30);try{localStorage.setItem("orbitRush.rounds",JSON.stringify(Cs))}catch{wf=!0}Ml("MISSION END",i.result+"\u3000"+i.score,"<p>"+$n[Kt].name+" \xB7 "+On[Ci].name+" \xB7 "+fl(i.seconds)+"</p><p>\u9020\u6210\u4F24\u5BB3 "+i.damage+"\u3000\u627F\u53D7\u4F24\u5BB3 "+i.taken+"</p><p>\u5C04\u51FB\u547D\u4E2D "+i.hits+" / "+i.shots+"\u3000\u63A8\u8FDB "+i.dashes+" \u6B21</p>"+(e?"<p>\u626D\u86CB\u5238\u3000+"+e+"</p>":""),[["\u518D\u6765\u4E00\u5C40",$m],["\u67E5\u770B\u6218\u62A5",()=>_l("report")],["\u8FD4\u56DE\u673A\u5E93",()=>_l()]]),ce("#modal").oncancel=t=>{t.preventDefault(),ce("#modal").close(),_l()}}}),Al(),JM()}ce("#go").onclick=$m;var Om=performance.now(),$M=matchMedia("(prefers-reduced-motion:reduce)").matches;function Km(i){let e=Math.max(0,Math.min(.08,(i-Om)/1e3));if(Om=i,Mi==="hangar"){$M||(xf+=e);let t=jt[Kt];if(Or){if($s){if(As+=e*Lr,As>=Yo()&&(As%=Yo(),hs)){ls=(ls+1)%(t.periods||au).length;for(let[n,s]of[...ce("#clips").children].entries())s.setAttribute("aria-pressed",n===ls)}if(hs&&!Js){let n=[.22,-.62,-.86,-2.33,-.64,-.82,-.83,-.69][ls];Ri+=(n-Ri)*(1-Math.exp(-e*Lr*4))}}t.preview(ls,Math.min(As,Yo()-1e-5),hs?"":Un.value),_f.value=Math.round(As/Yo()*1e3),ce(".scrub output").textContent=As.toFixed(2)+" / "+Yo().toFixed(2)+" s"}else t.preview(0,xf);t.root.rotation.y=Ri,Or&&t.previewFX?.(Dn,$s?zm:null),pn.render(Zs,Dn)}else Si&&!Si.paused&&!Si.waiting&&(Si.update(e),pn.render(cs[Ci].scene,Dn));requestAnimationFrame(Km)}pn&&requestAnimationFrame(Km);async function KM(){let i=ce("#boot"),e=ce("#bootLabel"),t=ce("#bootMeter"),n=0,s=0;try{if(!pn)throw Error("\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668");let r=await Nm((a,c)=>{if(!i.isConnected)return;n+=c;let l=Math.min(1,n/s);e.textContent="\u6B63\u5728\u88C5\u8F7D\u673A\u5E93\u3000"+Math.round(100*l)+"%",t.style.width=l*85+"%"});if(await ce("#pack").onchange({target:{files:[r],value:""}}),!bi)throw Error("\u5C0F\u961F\u8F7D\u5165\u5931\u8D25");let o=[...bi.team,"map_0005"];if(s=r.sizeOf(o),await Promise.all(o.map(r.preload)),e.textContent="\u6B63\u5728\u88C5\u914D\u673A\u4F53\u4E0E\u573A\u5730",t.style.width="92%",await ce("#team").onclick(),!jt.every(a=>a.asset))throw Error(Xi.textContent);t.style.width="100%",i.remove(),jn()}catch(r){console.warn(r.message),e.textContent=r.message,ce("#bootRetry").hidden=!1,ce("#bootRetry").onclick=()=>location.reload(),ce("#bootSkip").hidden=!1,ce("#bootSkip").onclick=()=>i.remove()}}KM();})();

/*
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/