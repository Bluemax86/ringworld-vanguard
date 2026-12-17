(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jr="170",Sc=0,fa=1,wc=2,Ol=1,zl=2,kn=3,ai=0,rn=1,Ce=2,oi=0,Yi=1,xe=2,pa=3,ma=4,Ec=5,vi=100,Tc=101,bc=102,Ac=103,Rc=104,Cc=200,Pc=201,Lc=202,Dc=203,hr=204,dr=205,Ic=206,Uc=207,Nc=208,Fc=209,Oc=210,zc=211,Bc=212,Gc=213,Hc=214,ur=0,fr=1,pr=2,$i=3,mr=4,gr=5,xr=6,_r=7,Bl=0,Vc=1,kc=2,ri=0,Wc=1,Xc=2,Yc=3,Gl=4,qc=5,Zc=6,$c=7,Hl=300,Ki=301,ji=302,xo=303,vr=304,Mo=306,Ts=1e3,Si=1001,Mr=1002,Cn=1003,Kc=1004,Is=1005,Fn=1006,Co=1007,wi=1008,$n=1009,Vl=1010,kl=1011,bs=1012,Jr=1013,Ei=1014,Xn=1015,Ps=1016,Qr=1017,ta=1018,Ji=1020,Wl=35902,Xl=1021,Yl=1022,Rn=1023,ql=1024,Zl=1025,qi=1026,Qi=1027,$l=1028,ea=1029,Kl=1030,na=1031,ia=1033,ho=33776,uo=33777,fo=33778,po=33779,yr=35840,Sr=35841,wr=35842,Er=35843,Tr=36196,br=37492,Ar=37496,Rr=37808,Cr=37809,Pr=37810,Lr=37811,Dr=37812,Ir=37813,Ur=37814,Nr=37815,Fr=37816,Or=37817,zr=37818,Br=37819,Gr=37820,Hr=37821,mo=36492,Vr=36494,kr=36495,jl=36283,Wr=36284,Xr=36285,Yr=36286,jc=3200,Jc=3201,Jl=0,Qc=1,si="",Ge="srgb",es="srgb-linear",yo="linear",Le="srgb",Ai=7680,ga=519,th=512,eh=513,nh=514,Ql=515,ih=516,sh=517,oh=518,rh=519,qr=35044,xa="300 es",Yn=2e3,_o=2001;class ns{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}}const Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _a=1234567;const Ss=Math.PI/180,As=180/Math.PI;function qn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function on(i,t,e){return Math.max(t,Math.min(e,i))}function sa(i,t){return(i%t+t)%t}function ah(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function lh(i,t,e){return i!==t?(e-i)/(t-i):0}function ws(i,t,e){return(1-e)*i+e*t}function ch(i,t,e,n){return ws(i,t,1-Math.exp(-e*n))}function hh(i,t=1){return t-Math.abs(sa(i,t*2)-t)}function dh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function uh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function fh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ph(i,t){return i+Math.random()*(t-i)}function mh(i){return i*(.5-Math.random())}function gh(i){i!==void 0&&(_a=i);let t=_a+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xh(i){return i*Ss}function _h(i){return i*As}function vh(i){return(i&i-1)===0&&i!==0}function Mh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sh(i,t,e,n,s){const o=Math.cos,a=Math.sin,r=o(e/2),l=a(e/2),c=o((t+n)/2),d=a((t+n)/2),u=o((t-n)/2),m=a((t-n)/2),x=o((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(r*d,l*u,l*m,r*c);break;case"YZY":i.set(l*m,r*d,l*u,r*c);break;case"ZXZ":i.set(l*u,l*m,r*d,r*c);break;case"XZX":i.set(r*d,l*_,l*x,r*c);break;case"YXY":i.set(l*x,r*d,l*_,r*c);break;case"ZYZ":i.set(l*_,l*x,r*d,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function An(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Me={DEG2RAD:Ss,RAD2DEG:As,generateUUID:qn,clamp:on,euclideanModulo:sa,mapLinear:ah,inverseLerp:lh,lerp:ws,damp:ch,pingpong:hh,smoothstep:dh,smootherstep:uh,randInt:fh,randFloat:ph,randFloatSpread:mh,seededRandom:gh,degToRad:xh,radToDeg:_h,isPowerOfTwo:vh,ceilPowerOfTwo:Mh,floorPowerOfTwo:yh,setQuaternionFromProperEuler:Sh,normalize:Pe,denormalize:An};class he{constructor(t=0,e=0){he.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(on(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*s+t.x,this.y=o*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pe{constructor(t,e,n,s,o,a,r,l,c){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,l,c)}set(t,e,n,s,o,a,r,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=r,d[3]=e,d[4]=o,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[3],l=n[6],c=n[1],d=n[4],u=n[7],m=n[2],x=n[5],_=n[8],M=s[0],f=s[3],h=s[6],T=s[1],y=s[4],p=s[7],F=s[2],C=s[5],L=s[8];return o[0]=a*M+r*T+l*F,o[3]=a*f+r*y+l*C,o[6]=a*h+r*p+l*L,o[1]=c*M+d*T+u*F,o[4]=c*f+d*y+u*C,o[7]=c*h+d*p+u*L,o[2]=m*M+x*T+_*F,o[5]=m*f+x*y+_*C,o[8]=m*h+x*p+_*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*r*c-n*o*d+n*r*l+s*o*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],d=t[8],u=d*a-r*c,m=r*l-d*o,x=c*o-a*l,_=e*u+n*m+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return t[0]=u*M,t[1]=(s*c-d*n)*M,t[2]=(r*n-s*a)*M,t[3]=m*M,t[4]=(d*e-s*l)*M,t[5]=(s*o-r*e)*M,t[6]=x*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*o)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,a,r){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*a+c*r)+a+t,-s*c,s*l,-s*(-c*a+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Po.makeScale(t,e)),this}rotate(t){return this.premultiply(Po.makeRotation(-t)),this}translate(t,e){return this.premultiply(Po.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Po=new pe;function tc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wh(){const i=Rs("canvas");return i.style.display="block",i}const va={};function Ms(i){i in va||(va[i]=!0,console.warn(i))}function Eh(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Th(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bh(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Te={enabled:!0,workingColorSpace:es,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Le&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Le&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?yo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Ma=[.64,.33,.3,.6,.15,.06],ya=[.2126,.7152,.0722],Sa=[.3127,.329],wa=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ea=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Te.define({[es]:{primaries:Ma,whitePoint:Sa,transfer:yo,toXYZ:wa,fromXYZ:Ea,luminanceCoefficients:ya,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:Ma,whitePoint:Sa,transfer:Le,toXYZ:wa,fromXYZ:Ea,luminanceCoefficients:ya,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}});let Ri;class Ah{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ri===void 0&&(Ri=Rs("canvas")),Ri.width=t.width,Ri.height=t.height;const n=Ri.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ri}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Rs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=Zn(o[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Rh=0;class ec{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(Lo(s[a].image)):o.push(Lo(s[a]))}else o=Lo(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Lo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ah.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ch=0;class tn extends ns{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,n=Si,s=Si,o=Fn,a=wi,r=Rn,l=$n,c=tn.DEFAULT_ANISOTROPY,d=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=qn(),this.name="",this.source=new ec(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ts:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Mr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ts:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Mr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Hl;tn.DEFAULT_ANISOTROPY=1;class De{constructor(t=0,e=0,n=0,s=1){De.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],d=l[4],u=l[8],m=l[1],x=l[5],_=l[9],M=l[2],f=l[6],h=l[10];if(Math.abs(d-m)<.01&&Math.abs(u-M)<.01&&Math.abs(_-f)<.01){if(Math.abs(d+m)<.1&&Math.abs(u+M)<.1&&Math.abs(_+f)<.1&&Math.abs(c+x+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,p=(x+1)/2,F=(h+1)/2,C=(d+m)/4,L=(u+M)/4,A=(_+f)/4;return y>p&&y>F?y<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(y),s=C/n,o=L/n):p>F?p<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(p),n=C/s,o=A/s):F<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(F),n=L/o,s=A/o),this.set(n,s,o,e),this}let T=Math.sqrt((f-_)*(f-_)+(u-M)*(u-M)+(m-d)*(m-d));return Math.abs(T)<.001&&(T=1),this.x=(f-_)/T,this.y=(u-M)/T,this.z=(m-d)/T,this.w=Math.acos((c+x+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ph extends ns{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new ec(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ti extends Ph{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class nc extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lh extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class is{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,a,r){let l=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3];const m=o[a+0],x=o[a+1],_=o[a+2],M=o[a+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u;return}if(r===1){t[e+0]=m,t[e+1]=x,t[e+2]=_,t[e+3]=M;return}if(u!==M||l!==m||c!==x||d!==_){let f=1-r;const h=l*m+c*x+d*_+u*M,T=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){const F=Math.sqrt(y),C=Math.atan2(F,h*T);f=Math.sin(f*C)/F,r=Math.sin(r*C)/F}const p=r*T;if(l=l*f+m*p,c=c*f+x*p,d=d*f+_*p,u=u*f+M*p,f===1-r){const F=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=F,c*=F,d*=F,u*=F}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,a){const r=n[s],l=n[s+1],c=n[s+2],d=n[s+3],u=o[a],m=o[a+1],x=o[a+2],_=o[a+3];return t[e]=r*_+d*u+l*x-c*m,t[e+1]=l*_+d*m+c*u-r*x,t[e+2]=c*_+d*x+r*m-l*u,t[e+3]=d*_-r*u-l*m-c*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,a=t._order,r=Math.cos,l=Math.sin,c=r(n/2),d=r(s/2),u=r(o/2),m=l(n/2),x=l(s/2),_=l(o/2);switch(a){case"XYZ":this._x=m*d*u+c*x*_,this._y=c*x*u-m*d*_,this._z=c*d*_+m*x*u,this._w=c*d*u-m*x*_;break;case"YXZ":this._x=m*d*u+c*x*_,this._y=c*x*u-m*d*_,this._z=c*d*_-m*x*u,this._w=c*d*u+m*x*_;break;case"ZXY":this._x=m*d*u-c*x*_,this._y=c*x*u+m*d*_,this._z=c*d*_+m*x*u,this._w=c*d*u-m*x*_;break;case"ZYX":this._x=m*d*u-c*x*_,this._y=c*x*u+m*d*_,this._z=c*d*_-m*x*u,this._w=c*d*u+m*x*_;break;case"YZX":this._x=m*d*u+c*x*_,this._y=c*x*u+m*d*_,this._z=c*d*_-m*x*u,this._w=c*d*u-m*x*_;break;case"XZY":this._x=m*d*u-c*x*_,this._y=c*x*u-m*d*_,this._z=c*d*_+m*x*u,this._w=c*d*u+m*x*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],a=e[1],r=e[5],l=e[9],c=e[2],d=e[6],u=e[10],m=n+r+u;if(m>0){const x=.5/Math.sqrt(m+1);this._w=.25/x,this._x=(d-l)*x,this._y=(o-c)*x,this._z=(a-s)*x}else if(n>r&&n>u){const x=2*Math.sqrt(1+n-r-u);this._w=(d-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(o+c)/x}else if(r>u){const x=2*Math.sqrt(1+r-n-u);this._w=(o-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+d)/x}else{const x=2*Math.sqrt(1+u-n-r);this._w=(a-s)/x,this._x=(o+c)/x,this._y=(l+d)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(on(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,a=t._w,r=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+a*r+s*c-o*l,this._y=s*d+a*l+o*r-n*c,this._z=o*d+a*c+n*l-s*r,this._w=a*d-n*r-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,a=this._w;let r=a*t._w+n*t._x+s*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=s,this._z=o,this;const l=1-r*r;if(l<=Number.EPSILON){const x=1-e;return this._w=x*a+e*this._w,this._x=x*n+e*this._x,this._y=x*s+e*this._y,this._z=x*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,r),u=Math.sin((1-e)*d)/c,m=Math.sin(e*d)/c;return this._w=a*u+this._w*m,this._x=n*u+this._x*m,this._y=s*u+this._y*m,this._z=o*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ta.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ta.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,a=t.y,r=t.z,l=t.w,c=2*(a*s-r*n),d=2*(r*e-o*s),u=2*(o*n-a*e);return this.x=e+l*c+a*u-r*d,this.y=n+l*d+r*c-o*u,this.z=s+l*u+o*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,a=e.x,r=e.y,l=e.z;return this.x=s*l-o*r,this.y=o*a-n*l,this.z=n*r-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Do.copy(this).projectOnVector(t),this.sub(Do)}reflect(t){return this.sub(Do.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(on(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Do=new B,Ta=new is;class Ls{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(o,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Us.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Us.copy(n.boundingBox)),Us.applyMatrix4(t.matrixWorld),this.union(Us)}const s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(os),Ns.subVectors(this.max,os),Ci.subVectors(t.a,os),Pi.subVectors(t.b,os),Li.subVectors(t.c,os),jn.subVectors(Pi,Ci),Jn.subVectors(Li,Pi),hi.subVectors(Ci,Li);let e=[0,-jn.z,jn.y,0,-Jn.z,Jn.y,0,-hi.z,hi.y,jn.z,0,-jn.x,Jn.z,0,-Jn.x,hi.z,0,-hi.x,-jn.y,jn.x,0,-Jn.y,Jn.x,0,-hi.y,hi.x,0];return!Io(e,Ci,Pi,Li,Ns)||(e=[1,0,0,0,1,0,0,0,1],!Io(e,Ci,Pi,Li,Ns))?!1:(Fs.crossVectors(jn,Jn),e=[Fs.x,Fs.y,Fs.z],Io(e,Ci,Pi,Li,Ns))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const zn=[new B,new B,new B,new B,new B,new B,new B,new B],wn=new B,Us=new Ls,Ci=new B,Pi=new B,Li=new B,jn=new B,Jn=new B,hi=new B,os=new B,Ns=new B,Fs=new B,di=new B;function Io(i,t,e,n,s){for(let o=0,a=i.length-3;o<=a;o+=3){di.fromArray(i,o);const r=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=t.dot(di),c=e.dot(di),d=n.dot(di);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>r)return!1}return!0}const Dh=new Ls,rs=new B,Uo=new B;class So{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Dh.setFromPoints(t).getCenter(n);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rs.subVectors(t,this.center);const e=rs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(rs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rs.copy(t.center).add(Uo)),this.expandByPoint(rs.copy(t.center).sub(Uo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new B,No=new B,Os=new B,Qn=new B,Fo=new B,zs=new B,Oo=new B;class oa{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){No.copy(t).add(e).multiplyScalar(.5),Os.copy(e).sub(t).normalize(),Qn.copy(this.origin).sub(No);const o=t.distanceTo(e)*.5,a=-this.direction.dot(Os),r=Qn.dot(this.direction),l=-Qn.dot(Os),c=Qn.lengthSq(),d=Math.abs(1-a*a);let u,m,x,_;if(d>0)if(u=a*l-r,m=a*r-l,_=o*d,u>=0)if(m>=-_)if(m<=_){const M=1/d;u*=M,m*=M,x=u*(u+a*m+2*r)+m*(a*u+m+2*l)+c}else m=o,u=Math.max(0,-(a*m+r)),x=-u*u+m*(m+2*l)+c;else m=-o,u=Math.max(0,-(a*m+r)),x=-u*u+m*(m+2*l)+c;else m<=-_?(u=Math.max(0,-(-a*o+r)),m=u>0?-o:Math.min(Math.max(-o,-l),o),x=-u*u+m*(m+2*l)+c):m<=_?(u=0,m=Math.min(Math.max(-o,-l),o),x=m*(m+2*l)+c):(u=Math.max(0,-(a*o+r)),m=u>0?o:Math.min(Math.max(-o,-l),o),x=-u*u+m*(m+2*l)+c);else m=a>0?-o:o,u=Math.max(0,-(a*m+r)),x=-u*u+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(No).addScaledVector(Os,m),x}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,o=t.radius*t.radius;if(s>o)return null;const a=Math.sqrt(o-s),r=n-a,l=n+a;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,a,r,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),d>=0?(o=(t.min.y-m.y)*d,a=(t.max.y-m.y)*d):(o=(t.max.y-m.y)*d,a=(t.min.y-m.y)*d),n>a||o>s||((o>n||isNaN(n))&&(n=o),(a<s||isNaN(s))&&(s=a),u>=0?(r=(t.min.z-m.z)*u,l=(t.max.z-m.z)*u):(r=(t.max.z-m.z)*u,l=(t.min.z-m.z)*u),n>l||r>s)||((r>n||n!==n)&&(n=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,o){Fo.subVectors(e,t),zs.subVectors(n,t),Oo.crossVectors(Fo,zs);let a=this.direction.dot(Oo),r;if(a>0){if(s)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Qn.subVectors(this.origin,t);const l=r*this.direction.dot(zs.crossVectors(Qn,zs));if(l<0)return null;const c=r*this.direction.dot(Fo.cross(Qn));if(c<0||l+c>a)return null;const d=-r*Qn.dot(Oo);return d<0?null:this.at(d/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ne{constructor(t,e,n,s,o,a,r,l,c,d,u,m,x,_,M,f){Ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,l,c,d,u,m,x,_,M,f)}set(t,e,n,s,o,a,r,l,c,d,u,m,x,_,M,f){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=o,h[5]=a,h[9]=r,h[13]=l,h[2]=c,h[6]=d,h[10]=u,h[14]=m,h[3]=x,h[7]=_,h[11]=M,h[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ne().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Di.setFromMatrixColumn(t,0).length(),o=1/Di.setFromMatrixColumn(t,1).length(),a=1/Di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,a=Math.cos(n),r=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const m=a*d,x=a*u,_=r*d,M=r*u;e[0]=l*d,e[4]=-l*u,e[8]=c,e[1]=x+_*c,e[5]=m-M*c,e[9]=-r*l,e[2]=M-m*c,e[6]=_+x*c,e[10]=a*l}else if(t.order==="YXZ"){const m=l*d,x=l*u,_=c*d,M=c*u;e[0]=m+M*r,e[4]=_*r-x,e[8]=a*c,e[1]=a*u,e[5]=a*d,e[9]=-r,e[2]=x*r-_,e[6]=M+m*r,e[10]=a*l}else if(t.order==="ZXY"){const m=l*d,x=l*u,_=c*d,M=c*u;e[0]=m-M*r,e[4]=-a*u,e[8]=_+x*r,e[1]=x+_*r,e[5]=a*d,e[9]=M-m*r,e[2]=-a*c,e[6]=r,e[10]=a*l}else if(t.order==="ZYX"){const m=a*d,x=a*u,_=r*d,M=r*u;e[0]=l*d,e[4]=_*c-x,e[8]=m*c+M,e[1]=l*u,e[5]=M*c+m,e[9]=x*c-_,e[2]=-c,e[6]=r*l,e[10]=a*l}else if(t.order==="YZX"){const m=a*l,x=a*c,_=r*l,M=r*c;e[0]=l*d,e[4]=M-m*u,e[8]=_*u+x,e[1]=u,e[5]=a*d,e[9]=-r*d,e[2]=-c*d,e[6]=x*u+_,e[10]=m-M*u}else if(t.order==="XZY"){const m=a*l,x=a*c,_=r*l,M=r*c;e[0]=l*d,e[4]=-u,e[8]=c*d,e[1]=m*u+M,e[5]=a*d,e[9]=x*u-_,e[2]=_*u-x,e[6]=r*d,e[10]=M*u+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ih,t,Uh)}lookAt(t,e,n){const s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ti.crossVectors(n,dn),ti.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ti.crossVectors(n,dn)),ti.normalize(),Bs.crossVectors(dn,ti),s[0]=ti.x,s[4]=Bs.x,s[8]=dn.x,s[1]=ti.y,s[5]=Bs.y,s[9]=dn.y,s[2]=ti.z,s[6]=Bs.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[4],l=n[8],c=n[12],d=n[1],u=n[5],m=n[9],x=n[13],_=n[2],M=n[6],f=n[10],h=n[14],T=n[3],y=n[7],p=n[11],F=n[15],C=s[0],L=s[4],A=s[8],S=s[12],w=s[1],D=s[5],V=s[9],z=s[13],N=s[2],O=s[6],q=s[10],ot=s[14],I=s[3],g=s[7],E=s[11],P=s[15];return o[0]=a*C+r*w+l*N+c*I,o[4]=a*L+r*D+l*O+c*g,o[8]=a*A+r*V+l*q+c*E,o[12]=a*S+r*z+l*ot+c*P,o[1]=d*C+u*w+m*N+x*I,o[5]=d*L+u*D+m*O+x*g,o[9]=d*A+u*V+m*q+x*E,o[13]=d*S+u*z+m*ot+x*P,o[2]=_*C+M*w+f*N+h*I,o[6]=_*L+M*D+f*O+h*g,o[10]=_*A+M*V+f*q+h*E,o[14]=_*S+M*z+f*ot+h*P,o[3]=T*C+y*w+p*N+F*I,o[7]=T*L+y*D+p*O+F*g,o[11]=T*A+y*V+p*q+F*E,o[15]=T*S+y*z+p*ot+F*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],a=t[1],r=t[5],l=t[9],c=t[13],d=t[2],u=t[6],m=t[10],x=t[14],_=t[3],M=t[7],f=t[11],h=t[15];return _*(+o*l*u-s*c*u-o*r*m+n*c*m+s*r*x-n*l*x)+M*(+e*l*x-e*c*m+o*a*m-s*a*x+s*c*d-o*l*d)+f*(+e*c*u-e*r*x-o*a*u+n*a*x+o*r*d-n*c*d)+h*(-s*r*d-e*l*u+e*r*m+s*a*u-n*a*m+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],d=t[8],u=t[9],m=t[10],x=t[11],_=t[12],M=t[13],f=t[14],h=t[15],T=u*f*c-M*m*c+M*l*x-r*f*x-u*l*h+r*m*h,y=_*m*c-d*f*c-_*l*x+a*f*x+d*l*h-a*m*h,p=d*M*c-_*u*c+_*r*x-a*M*x-d*r*h+a*u*h,F=_*u*l-d*M*l-_*r*m+a*M*m+d*r*f-a*u*f,C=e*T+n*y+s*p+o*F;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/C;return t[0]=T*L,t[1]=(M*m*o-u*f*o-M*s*x+n*f*x+u*s*h-n*m*h)*L,t[2]=(r*f*o-M*l*o+M*s*c-n*f*c-r*s*h+n*l*h)*L,t[3]=(u*l*o-r*m*o-u*s*c+n*m*c+r*s*x-n*l*x)*L,t[4]=y*L,t[5]=(d*f*o-_*m*o+_*s*x-e*f*x-d*s*h+e*m*h)*L,t[6]=(_*l*o-a*f*o-_*s*c+e*f*c+a*s*h-e*l*h)*L,t[7]=(a*m*o-d*l*o+d*s*c-e*m*c-a*s*x+e*l*x)*L,t[8]=p*L,t[9]=(_*u*o-d*M*o-_*n*x+e*M*x+d*n*h-e*u*h)*L,t[10]=(a*M*o-_*r*o+_*n*c-e*M*c-a*n*h+e*r*h)*L,t[11]=(d*r*o-a*u*o-d*n*c+e*u*c+a*n*x-e*r*x)*L,t[12]=F*L,t[13]=(d*M*s-_*u*s+_*n*m-e*M*m-d*n*f+e*u*f)*L,t[14]=(_*r*s-a*M*s-_*n*l+e*M*l+a*n*f-e*r*f)*L,t[15]=(a*u*s-d*r*s+d*n*l-e*u*l-a*n*m+e*r*m)*L,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,a=t.x,r=t.y,l=t.z,c=o*a,d=o*r;return this.set(c*a+n,c*r-s*l,c*l+s*r,0,c*r+s*l,d*r+n,d*l-s*a,0,c*l-s*r,d*l+s*a,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,a){return this.set(1,n,o,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,a=e._y,r=e._z,l=e._w,c=o+o,d=a+a,u=r+r,m=o*c,x=o*d,_=o*u,M=a*d,f=a*u,h=r*u,T=l*c,y=l*d,p=l*u,F=n.x,C=n.y,L=n.z;return s[0]=(1-(M+h))*F,s[1]=(x+p)*F,s[2]=(_-y)*F,s[3]=0,s[4]=(x-p)*C,s[5]=(1-(m+h))*C,s[6]=(f+T)*C,s[7]=0,s[8]=(_+y)*L,s[9]=(f-T)*L,s[10]=(1-(m+M))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Di.set(s[0],s[1],s[2]).length();const a=Di.set(s[4],s[5],s[6]).length(),r=Di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);const c=1/o,d=1/a,u=1/r;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=d,En.elements[5]*=d,En.elements[6]*=d,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,e.setFromRotationMatrix(En),n.x=o,n.y=a,n.z=r,this}makePerspective(t,e,n,s,o,a,r=Yn){const l=this.elements,c=2*o/(e-t),d=2*o/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s);let x,_;if(r===Yn)x=-(a+o)/(a-o),_=-2*a*o/(a-o);else if(r===_o)x=-a/(a-o),_=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,a,r=Yn){const l=this.elements,c=1/(e-t),d=1/(n-s),u=1/(a-o),m=(e+t)*c,x=(n+s)*d;let _,M;if(r===Yn)_=(a+o)*u,M=-2*u;else if(r===_o)_=o*u,M=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-m,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-x,l[2]=0,l[6]=0,l[10]=M,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Di=new B,En=new Ne,Ih=new B(0,0,0),Uh=new B(1,1,1),ti=new B,Bs=new B,dn=new B,ba=new Ne,Aa=new is;class On{constructor(t=0,e=0,n=0,s=On.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],a=s[4],r=s[8],l=s[1],c=s[5],d=s[9],u=s[2],m=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(on(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-d,x),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-on(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(r,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(on(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-on(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,x),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(on(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(r,x));break;case"XZY":this._z=Math.asin(-on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-d,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ba.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ba,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Aa.setFromEuler(this),this.setFromQuaternion(Aa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class ra{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Nh=0;const Ra=new B,Ii=new is,Gn=new Ne,Gs=new B,as=new B,Fh=new B,Oh=new is,Ca=new B(1,0,0),Pa=new B(0,1,0),La=new B(0,0,1),Da={type:"added"},zh={type:"removed"},Ui={type:"childadded",child:null},zo={type:"childremoved",child:null};class Ue extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ue.DEFAULT_UP.clone();const t=new B,e=new On,n=new is,s=new B(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new pe}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=Ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(Ca,t)}rotateY(t){return this.rotateOnAxis(Pa,t)}rotateZ(t){return this.rotateOnAxis(La,t)}translateOnAxis(t,e){return Ra.copy(t).applyQuaternion(this.quaternion),this.position.add(Ra.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ca,t)}translateY(t){return this.translateOnAxis(Pa,t)}translateZ(t){return this.translateOnAxis(La,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gs.copy(t):Gs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(as,Gs,this.up):Gn.lookAt(Gs,as,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(Gn),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Da),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zh),zo.child=t,this.dispatchEvent(zo),zo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Da),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,t,Fh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,Oh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(o(t.materials,this.material[l]));s.material=r}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(o(t.animations,l))}}if(e){const r=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),u=a(t.shapes),m=a(t.skeletons),x=a(t.animations),_=a(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),m.length>0&&(n.skeletons=m),x.length>0&&(n.animations=x),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(r){const l=[];for(const c in r){const d=r[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ue.DEFAULT_UP=new B(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new B,Hn=new B,Bo=new B,Vn=new B,Ni=new B,Fi=new B,Ia=new B,Go=new B,Ho=new B,Vo=new B,ko=new De,Wo=new De,Xo=new De;class yn{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Tn.subVectors(s,e),Hn.subVectors(n,e),Bo.subVectors(t,e);const a=Tn.dot(Tn),r=Tn.dot(Hn),l=Tn.dot(Bo),c=Hn.dot(Hn),d=Hn.dot(Bo),u=a*c-r*r;if(u===0)return o.set(0,0,0),null;const m=1/u,x=(c*l-r*d)*m,_=(a*d-r*l)*m;return o.set(1-x-_,_,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,o,a,r,l){return this.getBarycoord(t,e,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(r,Vn.z),l)}static getInterpolatedAttribute(t,e,n,s,o,a){return ko.setScalar(0),Wo.setScalar(0),Xo.setScalar(0),ko.fromBufferAttribute(t,e),Wo.fromBufferAttribute(t,n),Xo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ko,o.x),a.addScaledVector(Wo,o.y),a.addScaledVector(Xo,o.z),a}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),Hn.subVectors(t,e),Tn.cross(Hn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Tn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return yn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let a,r;Ni.subVectors(s,n),Fi.subVectors(o,n),Go.subVectors(t,n);const l=Ni.dot(Go),c=Fi.dot(Go);if(l<=0&&c<=0)return e.copy(n);Ho.subVectors(t,s);const d=Ni.dot(Ho),u=Fi.dot(Ho);if(d>=0&&u<=d)return e.copy(s);const m=l*u-d*c;if(m<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(n).addScaledVector(Ni,a);Vo.subVectors(t,o);const x=Ni.dot(Vo),_=Fi.dot(Vo);if(_>=0&&x<=_)return e.copy(o);const M=x*c-l*_;if(M<=0&&c>=0&&_<=0)return r=c/(c-_),e.copy(n).addScaledVector(Fi,r);const f=d*_-x*u;if(f<=0&&u-d>=0&&x-_>=0)return Ia.subVectors(o,s),r=(u-d)/(u-d+(x-_)),e.copy(s).addScaledVector(Ia,r);const h=1/(f+M+m);return a=M*h,r=m*h,e.copy(n).addScaledVector(Ni,a).addScaledVector(Fi,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ic={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},Hs={h:0,s:0,l:0};function Yo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ye{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=sa(t,1),e=on(e,0,1),n=on(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=Yo(a,o,t+1/3),this.g=Yo(a,o,t),this.b=Yo(a,o,t-1/3)}return Te.toWorkingColorSpace(this,s),this}setStyle(t,e=Ge){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=ic[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return Te.fromWorkingColorSpace(Qe.copy(this),t),Math.round(on(Qe.r*255,0,255))*65536+Math.round(on(Qe.g*255,0,255))*256+Math.round(on(Qe.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.fromWorkingColorSpace(Qe.copy(this),e);const n=Qe.r,s=Qe.g,o=Qe.b,a=Math.max(n,s,o),r=Math.min(n,s,o);let l,c;const d=(r+a)/2;if(r===a)l=0,c=0;else{const u=a-r;switch(c=d<=.5?u/(a+r):u/(2-a-r),a){case n:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-n)/u+2;break;case o:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Te.workingColorSpace){return Te.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Ge){Te.fromWorkingColorSpace(Qe.copy(this),t);const e=Qe.r,n=Qe.g,s=Qe.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(Hs);const n=ws(ei.h,Hs.h,e),s=ws(ei.s,Hs.s,e),o=ws(ei.l,Hs.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qe=new ye;ye.NAMES=ic;let Bh=0;class bi extends ns{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=qn(),this.name="",this.blending=Yi,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hr,this.blendDst=dr,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ga,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hr&&(n.blendSrc=this.blendSrc),this.blendDst!==dr&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ga&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const a=[];for(const r in o){const l=o[r];delete l.metadata,a.push(l)}return a}if(e){const o=s(t.textures),a=s(t.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ee extends bi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Be=new B,Vs=new he;class an{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qr,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vs.fromBufferAttribute(this,e),Vs.applyMatrix3(t),this.setXY(e,Vs.x,Vs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=An(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=An(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=An(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=An(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),o=Pe(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qr&&(t.usage=this.usage),t}}class sc extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class oc extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Oe extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Gh=0;const xn=new Ne,qo=new Ue,Oi=new B,un=new Ls,ls=new Ls,We=new B;class Ke extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tc(t)?oc:sc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new pe().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return qo.lookAt(t),qo.updateMatrix(),this.applyMatrix4(qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Oe(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ls);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];un.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new So);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const r=e[o];ls.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(un.min,ls.min),un.expandByPoint(We),We.addVectors(un.max,ls.max),un.expandByPoint(We)):(un.expandByPoint(ls.min),un.expandByPoint(ls.max))}un.getCenter(n);let s=0;for(let o=0,a=t.count;o<a;o++)We.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(We));if(e)for(let o=0,a=e.length;o<a;o++){const r=e[o],l=this.morphTargetsRelative;for(let c=0,d=r.count;c<d;c++)We.fromBufferAttribute(r,c),l&&(Oi.fromBufferAttribute(t,c),We.add(Oi)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let A=0;A<n.count;A++)r[A]=new B,l[A]=new B;const c=new B,d=new B,u=new B,m=new he,x=new he,_=new he,M=new B,f=new B;function h(A,S,w){c.fromBufferAttribute(n,A),d.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),m.fromBufferAttribute(o,A),x.fromBufferAttribute(o,S),_.fromBufferAttribute(o,w),d.sub(c),u.sub(c),x.sub(m),_.sub(m);const D=1/(x.x*_.y-_.x*x.y);isFinite(D)&&(M.copy(d).multiplyScalar(_.y).addScaledVector(u,-x.y).multiplyScalar(D),f.copy(u).multiplyScalar(x.x).addScaledVector(d,-_.x).multiplyScalar(D),r[A].add(M),r[S].add(M),r[w].add(M),l[A].add(f),l[S].add(f),l[w].add(f))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let A=0,S=T.length;A<S;++A){const w=T[A],D=w.start,V=w.count;for(let z=D,N=D+V;z<N;z+=3)h(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const y=new B,p=new B,F=new B,C=new B;function L(A){F.fromBufferAttribute(s,A),C.copy(F);const S=r[A];y.copy(S),y.sub(F.multiplyScalar(F.dot(S))).normalize(),p.crossVectors(C,S);const D=p.dot(l[A])<0?-1:1;a.setXYZW(A,y.x,y.y,y.z,D)}for(let A=0,S=T.length;A<S;++A){const w=T[A],D=w.start,V=w.count;for(let z=D,N=D+V;z<N;z+=3)L(t.getX(z+0)),L(t.getX(z+1)),L(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,x=n.count;m<x;m++)n.setXYZ(m,0,0,0);const s=new B,o=new B,a=new B,r=new B,l=new B,c=new B,d=new B,u=new B;if(t)for(let m=0,x=t.count;m<x;m+=3){const _=t.getX(m+0),M=t.getX(m+1),f=t.getX(m+2);s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,M),a.fromBufferAttribute(e,f),d.subVectors(a,o),u.subVectors(s,o),d.cross(u),r.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,f),r.add(d),l.add(d),c.add(d),n.setXYZ(_,r.x,r.y,r.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let m=0,x=e.count;m<x;m+=3)s.fromBufferAttribute(e,m+0),o.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),d.subVectors(a,o),u.subVectors(s,o),d.cross(u),n.setXYZ(m+0,d.x,d.y,d.z),n.setXYZ(m+1,d.x,d.y,d.z),n.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(r,l){const c=r.array,d=r.itemSize,u=r.normalized,m=new c.constructor(l.length*d);let x=0,_=0;for(let M=0,f=l.length;M<f;M++){r.isInterleavedBufferAttribute?x=l[M]*r.data.stride+r.offset:x=l[M]*d;for(let h=0;h<d;h++)m[_++]=c[x++]}return new an(m,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ke,n=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=t(l,n);e.setAttribute(r,c)}const o=this.morphAttributes;for(const r in o){const l=[],c=o[r];for(let d=0,u=c.length;d<u;d++){const m=c[d],x=t(m,n);l.push(x)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,m=c.length;u<m;u++){const x=c[u];d.push(x.toJSON(t.data))}d.length>0&&(s[l]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const o=t.morphAttributes;for(const c in o){const d=[],u=o[c];for(let m=0,x=u.length;m<x;m++)d.push(u[m].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ua=new Ne,ui=new oa,ks=new So,Na=new B,Ws=new B,Xs=new B,Ys=new B,Zo=new B,qs=new B,Fa=new B,Zs=new B;class X extends Ue{constructor(t=new Ke,e=new ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(o&&r){qs.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const d=r[l],u=o[l];d!==0&&(Zo.fromBufferAttribute(u,t),a?qs.addScaledVector(Zo,d):qs.addScaledVector(Zo.sub(e),d))}e.add(qs)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(o),ui.copy(t.ray).recast(t.near),!(ks.containsPoint(ui.origin)===!1&&(ui.intersectSphere(ks,Na)===null||ui.origin.distanceToSquared(Na)>(t.far-t.near)**2))&&(Ua.copy(o).invert(),ui.copy(t.ray).applyMatrix4(Ua),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let s;const o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,c=o.attributes.uv,d=o.attributes.uv1,u=o.attributes.normal,m=o.groups,x=o.drawRange;if(r!==null)if(Array.isArray(a))for(let _=0,M=m.length;_<M;_++){const f=m[_],h=a[f.materialIndex],T=Math.max(f.start,x.start),y=Math.min(r.count,Math.min(f.start+f.count,x.start+x.count));for(let p=T,F=y;p<F;p+=3){const C=r.getX(p),L=r.getX(p+1),A=r.getX(p+2);s=$s(this,h,t,n,c,d,u,C,L,A),s&&(s.faceIndex=Math.floor(p/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const _=Math.max(0,x.start),M=Math.min(r.count,x.start+x.count);for(let f=_,h=M;f<h;f+=3){const T=r.getX(f),y=r.getX(f+1),p=r.getX(f+2);s=$s(this,a,t,n,c,d,u,T,y,p),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=m.length;_<M;_++){const f=m[_],h=a[f.materialIndex],T=Math.max(f.start,x.start),y=Math.min(l.count,Math.min(f.start+f.count,x.start+x.count));for(let p=T,F=y;p<F;p+=3){const C=p,L=p+1,A=p+2;s=$s(this,h,t,n,c,d,u,C,L,A),s&&(s.faceIndex=Math.floor(p/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const _=Math.max(0,x.start),M=Math.min(l.count,x.start+x.count);for(let f=_,h=M;f<h;f+=3){const T=f,y=f+1,p=f+2;s=$s(this,a,t,n,c,d,u,T,y,p),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function Hh(i,t,e,n,s,o,a,r){let l;if(t.side===rn?l=n.intersectTriangle(a,o,s,!0,r):l=n.intersectTriangle(s,o,a,t.side===ai,r),l===null)return null;Zs.copy(r),Zs.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Zs);return c<e.near||c>e.far?null:{distance:c,point:Zs.clone(),object:i}}function $s(i,t,e,n,s,o,a,r,l,c){i.getVertexPosition(r,Ws),i.getVertexPosition(l,Xs),i.getVertexPosition(c,Ys);const d=Hh(i,t,e,n,Ws,Xs,Ys,Fa);if(d){const u=new B;yn.getBarycoord(Fa,Ws,Xs,Ys,u),s&&(d.uv=yn.getInterpolatedAttribute(s,r,l,c,u,new he)),o&&(d.uv1=yn.getInterpolatedAttribute(o,r,l,c,u,new he)),a&&(d.normal=yn.getInterpolatedAttribute(a,r,l,c,u,new B),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const m={a:r,b:l,c,normal:new B,materialIndex:0};yn.getNormal(Ws,Xs,Ys,m.normal),d.face=m,d.barycoord=u}return d}class st extends Ke{constructor(t=1,e=1,n=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:a};const r=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);const l=[],c=[],d=[],u=[];let m=0,x=0;_("z","y","x",-1,-1,n,e,t,a,o,0),_("z","y","x",1,-1,n,e,-t,a,o,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,o,4),_("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(u,2));function _(M,f,h,T,y,p,F,C,L,A,S){const w=p/L,D=F/A,V=p/2,z=F/2,N=C/2,O=L+1,q=A+1;let ot=0,I=0;const g=new B;for(let E=0;E<q;E++){const P=E*D-z;for(let nt=0;nt<O;nt++){const H=nt*w-V;g[M]=H*T,g[f]=P*y,g[h]=N,c.push(g.x,g.y,g.z),g[M]=0,g[f]=0,g[h]=C>0?1:-1,d.push(g.x,g.y,g.z),u.push(nt/L),u.push(1-E/A),ot+=1}}for(let E=0;E<A;E++)for(let P=0;P<L;P++){const nt=m+P+O*E,H=m+P+O*(E+1),G=m+(P+1)+O*(E+1),J=m+(P+1)+O*E;l.push(nt,H,J),l.push(H,G,J),I+=6}r.addGroup(x,I,S),x+=I,m+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new st(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ts(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function sn(i){const t={};for(let e=0;e<i.length;e++){const n=ts(i[e]);for(const s in n)t[s]=n[s]}return t}function Vh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}const kh={clone:ts,merge:sn};var Wh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class li extends bi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wh,this.fragmentShader=Xh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=Vh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ac extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new B,Oa=new he,za=new he;class pn extends ac{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=As*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return As*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,Oa,za),e.subVectors(za,Oa)}setViewOffset(t,e,n,s,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ss*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const r=this.filmOffset;r!==0&&(o+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const zi=-90,Bi=1;class Yh extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new pn(zi,Bi,t,e);s.layers=this.layers,this.add(s);const o=new pn(zi,Bi,t,e);o.layers=this.layers,this.add(o);const a=new pn(zi,Bi,t,e);a.layers=this.layers,this.add(a);const r=new pn(zi,Bi,t,e);r.layers=this.layers,this.add(r);const l=new pn(zi,Bi,t,e);l.layers=this.layers,this.add(l);const c=new pn(zi,Bi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,a,r,l]=e;for(const c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_o)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,l,c,d]=this.children,u=t.getRenderTarget(),m=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,r),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(u,m,x),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class lc extends tn{constructor(t,e,n,s,o,a,r,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:Ki,super(t,e,n,s,o,a,r,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qh extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new lc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new st(5,5,5),o=new li({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:oi});o.uniforms.tEquirect.value=e;const a=new X(s,o),r=e.minFilter;return e.minFilter===wi&&(e.minFilter=Fn),new Yh(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(o)}}const $o=new B,Zh=new B,$h=new pe;class xi{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=$o.subVectors(n,e).cross(Zh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta($o),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||$h.getNormalMatrix(t),s=this.coplanarPoint($o).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new So,Ks=new B;class aa{constructor(t=new xi,e=new xi,n=new xi,s=new xi,o=new xi,a=new xi){this.planes=[t,e,n,s,o,a]}set(t,e,n,s,o,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(s),r[4].copy(o),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){const n=this.planes,s=t.elements,o=s[0],a=s[1],r=s[2],l=s[3],c=s[4],d=s[5],u=s[6],m=s[7],x=s[8],_=s[9],M=s[10],f=s[11],h=s[12],T=s[13],y=s[14],p=s[15];if(n[0].setComponents(l-o,m-c,f-x,p-h).normalize(),n[1].setComponents(l+o,m+c,f+x,p+h).normalize(),n[2].setComponents(l+a,m+d,f+_,p+T).normalize(),n[3].setComponents(l-a,m-d,f-_,p-T).normalize(),n[4].setComponents(l-r,m-u,f-M,p-y).normalize(),e===Yn)n[5].setComponents(l+r,m+u,f+M,p+y).normalize();else if(e===_o)n[5].setComponents(r,u,M,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(t){return fi.center.set(0,0,0),fi.radius=.7071067811865476,fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ks.x=s.normal.x>0?t.max.x:t.min.x,Ks.y=s.normal.y>0?t.max.y:t.min.y,Ks.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ks)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function cc(){let i=null,t=!1,e=null,n=null;function s(o,a){e(o,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Kh(i){const t=new WeakMap;function e(r,l){const c=r.array,d=r.usage,u=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,d),r.onUploadCallback();let x;if(c instanceof Float32Array)x=i.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=i.SHORT;else if(c instanceof Uint32Array)x=i.UNSIGNED_INT;else if(c instanceof Int32Array)x=i.INT;else if(c instanceof Int8Array)x=i.BYTE;else if(c instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:u}}function n(r,l,c){const d=l.array,u=l.updateRanges;if(i.bindBuffer(c,r),u.length===0)i.bufferSubData(c,0,d);else{u.sort((x,_)=>x.start-_.start);let m=0;for(let x=1;x<u.length;x++){const _=u[m],M=u[x];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++m,u[m]=M)}u.length=m+1;for(let x=0,_=u.length;x<_;x++){const M=u[x];i.bufferSubData(c,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(i.deleteBuffer(l.buffer),t.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const d=t.get(r);(!d||d.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:s,remove:o,update:a}}class mn extends Ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,a=e/2,r=Math.floor(n),l=Math.floor(s),c=r+1,d=l+1,u=t/r,m=e/l,x=[],_=[],M=[],f=[];for(let h=0;h<d;h++){const T=h*m-a;for(let y=0;y<c;y++){const p=y*u-o;_.push(p,-T,0),M.push(0,0,1),f.push(y/r),f.push(1-h/l)}}for(let h=0;h<l;h++)for(let T=0;T<r;T++){const y=T+c*h,p=T+c*(h+1),F=T+1+c*(h+1),C=T+1+c*h;x.push(y,p,C),x.push(p,F,C)}this.setIndex(x),this.setAttribute("position",new Oe(_,3)),this.setAttribute("normal",new Oe(M,3)),this.setAttribute("uv",new Oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.width,t.height,t.widthSegments,t.heightSegments)}}var jh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jh=`#ifdef USE_ALPHAHASH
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
#endif`,Qh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,td=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ed=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,id=`#ifdef USE_AOMAP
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
#endif`,sd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,od=`#ifdef USE_BATCHING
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
#endif`,rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ad=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ld=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hd=`#ifdef USE_IRIDESCENCE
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
#endif`,dd=`#ifdef USE_BUMPMAP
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
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Md=`#define PI 3.141592653589793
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
} // validated`,yd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sd=`vec3 transformedNormal = objectNormal;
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
#endif`,wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ed=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Td=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ad="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Dd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Id=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Od=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zd=`#ifdef USE_GRADIENTMAP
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
}`,Bd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vd=`uniform bool receiveShadow;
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
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zd=`PhysicalMaterial material;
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
#endif`,$d=`struct PhysicalMaterial {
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
}`,Kd=`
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
#endif`,jd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,su=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ou=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ru=`#if defined( USE_POINTS_UV )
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
#endif`,au=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,du=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uu=`#ifdef USE_MORPHTARGETS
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
#endif`,fu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_u=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vu=`#ifdef USE_NORMALMAP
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
#endif`,Mu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Su=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Au=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ru=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Du=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Iu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nu=`float getShadowMask() {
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
}`,Fu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ou=`#ifdef USE_SKINNING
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
#endif`,zu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bu=`#ifdef USE_SKINNING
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
#endif`,Gu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ku=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wu=`#ifdef USE_TRANSMISSION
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
#endif`,Xu=`#ifdef USE_TRANSMISSION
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
#endif`,Yu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$u=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ku=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ju=`uniform sampler2D t2D;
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
}`,Ju=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ef=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nf=`#include <common>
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
}`,sf=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,of=`#define DISTANCE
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
}`,rf=`#define DISTANCE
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
}`,af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cf=`uniform float scale;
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
}`,hf=`uniform vec3 diffuse;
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
}`,df=`#include <common>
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
}`,uf=`uniform vec3 diffuse;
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
}`,ff=`#define LAMBERT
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
}`,pf=`#define LAMBERT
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
}`,mf=`#define MATCAP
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
}`,gf=`#define MATCAP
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
}`,xf=`#define NORMAL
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
}`,_f=`#define NORMAL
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
}`,vf=`#define PHONG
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
}`,Mf=`#define PHONG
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
}`,yf=`#define STANDARD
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
}`,Sf=`#define STANDARD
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
}`,wf=`#define TOON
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
}`,Ef=`#define TOON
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
}`,Tf=`uniform float size;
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
}`,bf=`uniform vec3 diffuse;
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
}`,Af=`#include <common>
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
}`,Rf=`uniform vec3 color;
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
}`,Cf=`uniform float rotation;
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
}`,Pf=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:jh,alphahash_pars_fragment:Jh,alphamap_fragment:Qh,alphamap_pars_fragment:td,alphatest_fragment:ed,alphatest_pars_fragment:nd,aomap_fragment:id,aomap_pars_fragment:sd,batching_pars_vertex:od,batching_vertex:rd,begin_vertex:ad,beginnormal_vertex:ld,bsdfs:cd,iridescence_fragment:hd,bumpmap_pars_fragment:dd,clipping_planes_fragment:ud,clipping_planes_pars_fragment:fd,clipping_planes_pars_vertex:pd,clipping_planes_vertex:md,color_fragment:gd,color_pars_fragment:xd,color_pars_vertex:_d,color_vertex:vd,common:Md,cube_uv_reflection_fragment:yd,defaultnormal_vertex:Sd,displacementmap_pars_vertex:wd,displacementmap_vertex:Ed,emissivemap_fragment:Td,emissivemap_pars_fragment:bd,colorspace_fragment:Ad,colorspace_pars_fragment:Rd,envmap_fragment:Cd,envmap_common_pars_fragment:Pd,envmap_pars_fragment:Ld,envmap_pars_vertex:Dd,envmap_physical_pars_fragment:kd,envmap_vertex:Id,fog_vertex:Ud,fog_pars_vertex:Nd,fog_fragment:Fd,fog_pars_fragment:Od,gradientmap_pars_fragment:zd,lightmap_pars_fragment:Bd,lights_lambert_fragment:Gd,lights_lambert_pars_fragment:Hd,lights_pars_begin:Vd,lights_toon_fragment:Wd,lights_toon_pars_fragment:Xd,lights_phong_fragment:Yd,lights_phong_pars_fragment:qd,lights_physical_fragment:Zd,lights_physical_pars_fragment:$d,lights_fragment_begin:Kd,lights_fragment_maps:jd,lights_fragment_end:Jd,logdepthbuf_fragment:Qd,logdepthbuf_pars_fragment:tu,logdepthbuf_pars_vertex:eu,logdepthbuf_vertex:nu,map_fragment:iu,map_pars_fragment:su,map_particle_fragment:ou,map_particle_pars_fragment:ru,metalnessmap_fragment:au,metalnessmap_pars_fragment:lu,morphinstance_vertex:cu,morphcolor_vertex:hu,morphnormal_vertex:du,morphtarget_pars_vertex:uu,morphtarget_vertex:fu,normal_fragment_begin:pu,normal_fragment_maps:mu,normal_pars_fragment:gu,normal_pars_vertex:xu,normal_vertex:_u,normalmap_pars_fragment:vu,clearcoat_normal_fragment_begin:Mu,clearcoat_normal_fragment_maps:yu,clearcoat_pars_fragment:Su,iridescence_pars_fragment:wu,opaque_fragment:Eu,packing:Tu,premultiplied_alpha_fragment:bu,project_vertex:Au,dithering_fragment:Ru,dithering_pars_fragment:Cu,roughnessmap_fragment:Pu,roughnessmap_pars_fragment:Lu,shadowmap_pars_fragment:Du,shadowmap_pars_vertex:Iu,shadowmap_vertex:Uu,shadowmask_pars_fragment:Nu,skinbase_vertex:Fu,skinning_pars_vertex:Ou,skinning_vertex:zu,skinnormal_vertex:Bu,specularmap_fragment:Gu,specularmap_pars_fragment:Hu,tonemapping_fragment:Vu,tonemapping_pars_fragment:ku,transmission_fragment:Wu,transmission_pars_fragment:Xu,uv_pars_fragment:Yu,uv_pars_vertex:qu,uv_vertex:Zu,worldpos_vertex:$u,background_vert:Ku,background_frag:ju,backgroundCube_vert:Ju,backgroundCube_frag:Qu,cube_vert:tf,cube_frag:ef,depth_vert:nf,depth_frag:sf,distanceRGBA_vert:of,distanceRGBA_frag:rf,equirect_vert:af,equirect_frag:lf,linedashed_vert:cf,linedashed_frag:hf,meshbasic_vert:df,meshbasic_frag:uf,meshlambert_vert:ff,meshlambert_frag:pf,meshmatcap_vert:mf,meshmatcap_frag:gf,meshnormal_vert:xf,meshnormal_frag:_f,meshphong_vert:vf,meshphong_frag:Mf,meshphysical_vert:yf,meshphysical_frag:Sf,meshtoon_vert:wf,meshtoon_frag:Ef,points_vert:Tf,points_frag:bf,shadow_vert:Af,shadow_frag:Rf,sprite_vert:Cf,sprite_frag:Pf},Bt={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Nn={basic:{uniforms:sn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:sn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new ye(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:sn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:sn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:sn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new ye(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:sn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:sn([Bt.points,Bt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:sn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:sn([Bt.common,Bt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:sn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:sn([Bt.sprite,Bt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:sn([Bt.common,Bt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:sn([Bt.lights,Bt.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Nn.physical={uniforms:sn([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const js={r:0,b:0,g:0},pi=new On,Lf=new Ne;function Df(i,t,e,n,s,o,a){const r=new ye(0);let l=o===!0?0:1,c,d,u=null,m=0,x=null;function _(T){let y=T.isScene===!0?T.background:null;return y&&y.isTexture&&(y=(T.backgroundBlurriness>0?e:t).get(y)),y}function M(T){let y=!1;const p=_(T);p===null?h(r,l):p&&p.isColor&&(h(p,1),y=!0);const F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,a):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(T,y){const p=_(y);p&&(p.isCubeTexture||p.mapping===Mo)?(d===void 0&&(d=new X(new st(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:ts(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(F,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),pi.copy(y.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,p.isCubeTexture&&p.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),d.material.uniforms.envMap.value=p,d.material.uniforms.flipEnvMap.value=p.isCubeTexture&&p.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Lf.makeRotationFromEuler(pi)),d.material.toneMapped=Te.getTransfer(p.colorSpace)!==Le,(u!==p||m!==p.version||x!==i.toneMapping)&&(d.material.needsUpdate=!0,u=p,m=p.version,x=i.toneMapping),d.layers.enableAll(),T.unshift(d,d.geometry,d.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new X(new mn(2,2),new li({name:"BackgroundMaterial",uniforms:ts(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Te.getTransfer(p.colorSpace)!==Le,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||m!==p.version||x!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,m=p.version,x=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function h(T,y){T.getRGB(js,rc(i)),n.buffers.color.setClear(js.r,js.g,js.b,y,a)}return{getClearColor:function(){return r},setClearColor:function(T,y=1){r.set(T),l=y,h(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,h(r,l)},render:M,addToRenderList:f}}function If(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null);let o=s,a=!1;function r(w,D,V,z,N){let O=!1;const q=u(z,V,D);o!==q&&(o=q,c(o.object)),O=x(w,z,V,N),O&&_(w,z,V,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,p(w,D,V,z),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function d(w){return i.deleteVertexArray(w)}function u(w,D,V){const z=V.wireframe===!0;let N=n[w.id];N===void 0&&(N={},n[w.id]=N);let O=N[D.id];O===void 0&&(O={},N[D.id]=O);let q=O[z];return q===void 0&&(q=m(l()),O[z]=q),q}function m(w){const D=[],V=[],z=[];for(let N=0;N<e;N++)D[N]=0,V[N]=0,z[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:V,attributeDivisors:z,object:w,attributes:{},index:null}}function x(w,D,V,z){const N=o.attributes,O=D.attributes;let q=0;const ot=V.getAttributes();for(const I in ot)if(ot[I].location>=0){const E=N[I];let P=O[I];if(P===void 0&&(I==="instanceMatrix"&&w.instanceMatrix&&(P=w.instanceMatrix),I==="instanceColor"&&w.instanceColor&&(P=w.instanceColor)),E===void 0||E.attribute!==P||P&&E.data!==P.data)return!0;q++}return o.attributesNum!==q||o.index!==z}function _(w,D,V,z){const N={},O=D.attributes;let q=0;const ot=V.getAttributes();for(const I in ot)if(ot[I].location>=0){let E=O[I];E===void 0&&(I==="instanceMatrix"&&w.instanceMatrix&&(E=w.instanceMatrix),I==="instanceColor"&&w.instanceColor&&(E=w.instanceColor));const P={};P.attribute=E,E&&E.data&&(P.data=E.data),N[I]=P,q++}o.attributes=N,o.attributesNum=q,o.index=z}function M(){const w=o.newAttributes;for(let D=0,V=w.length;D<V;D++)w[D]=0}function f(w){h(w,0)}function h(w,D){const V=o.newAttributes,z=o.enabledAttributes,N=o.attributeDivisors;V[w]=1,z[w]===0&&(i.enableVertexAttribArray(w),z[w]=1),N[w]!==D&&(i.vertexAttribDivisor(w,D),N[w]=D)}function T(){const w=o.newAttributes,D=o.enabledAttributes;for(let V=0,z=D.length;V<z;V++)D[V]!==w[V]&&(i.disableVertexAttribArray(V),D[V]=0)}function y(w,D,V,z,N,O,q){q===!0?i.vertexAttribIPointer(w,D,V,N,O):i.vertexAttribPointer(w,D,V,z,N,O)}function p(w,D,V,z){M();const N=z.attributes,O=V.getAttributes(),q=D.defaultAttributeValues;for(const ot in O){const I=O[ot];if(I.location>=0){let g=N[ot];if(g===void 0&&(ot==="instanceMatrix"&&w.instanceMatrix&&(g=w.instanceMatrix),ot==="instanceColor"&&w.instanceColor&&(g=w.instanceColor)),g!==void 0){const E=g.normalized,P=g.itemSize,nt=t.get(g);if(nt===void 0)continue;const H=nt.buffer,G=nt.type,J=nt.bytesPerElement,ut=G===i.INT||G===i.UNSIGNED_INT||g.gpuType===Jr;if(g.isInterleavedBufferAttribute){const j=g.data,Q=j.stride,ft=g.offset;if(j.isInstancedInterleavedBuffer){for(let pt=0;pt<I.locationSize;pt++)h(I.location+pt,j.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pt=0;pt<I.locationSize;pt++)f(I.location+pt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let pt=0;pt<I.locationSize;pt++)y(I.location+pt,P/I.locationSize,G,E,Q*J,(ft+P/I.locationSize*pt)*J,ut)}else{if(g.isInstancedBufferAttribute){for(let j=0;j<I.locationSize;j++)h(I.location+j,g.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=g.meshPerAttribute*g.count)}else for(let j=0;j<I.locationSize;j++)f(I.location+j);i.bindBuffer(i.ARRAY_BUFFER,H);for(let j=0;j<I.locationSize;j++)y(I.location+j,P/I.locationSize,G,E,P*J,P/I.locationSize*j*J,ut)}}else if(q!==void 0){const E=q[ot];if(E!==void 0)switch(E.length){case 2:i.vertexAttrib2fv(I.location,E);break;case 3:i.vertexAttrib3fv(I.location,E);break;case 4:i.vertexAttrib4fv(I.location,E);break;default:i.vertexAttrib1fv(I.location,E)}}}}T()}function F(){A();for(const w in n){const D=n[w];for(const V in D){const z=D[V];for(const N in z)d(z[N].object),delete z[N];delete D[V]}delete n[w]}}function C(w){if(n[w.id]===void 0)return;const D=n[w.id];for(const V in D){const z=D[V];for(const N in z)d(z[N].object),delete z[N];delete D[V]}delete n[w.id]}function L(w){for(const D in n){const V=n[D];if(V[w.id]===void 0)continue;const z=V[w.id];for(const N in z)d(z[N].object),delete z[N];delete V[w.id]}}function A(){S(),a=!0,o!==s&&(o=s,c(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:A,resetDefaultState:S,dispose:F,releaseStatesOfGeometry:C,releaseStatesOfProgram:L,initAttributes:M,enableAttribute:f,disableUnusedAttributes:T}}function Uf(i,t,e){let n;function s(c){n=c}function o(c,d){i.drawArrays(n,c,d),e.update(d,n,1)}function a(c,d,u){u!==0&&(i.drawArraysInstanced(n,c,d,u),e.update(d,n,u))}function r(c,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let x=0;for(let _=0;_<u;_++)x+=d[_];e.update(x,n,1)}function l(c,d,u,m){if(u===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let _=0;_<c.length;_++)a(c[_],d[_],m[_]);else{x.multiDrawArraysInstancedWEBGL(n,c,0,d,0,m,0,u);let _=0;for(let M=0;M<u;M++)_+=d[M]*m[M];e.update(_,n,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function Nf(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==Rn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(L){const A=L===Ps&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==$n&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Xn&&!A)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=e.logarithmicDepthBuffer===!0,m=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),p=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=_>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:m,maxTextures:x,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:f,maxAttributes:h,maxVertexUniforms:T,maxVaryings:y,maxFragmentUniforms:p,vertexTextures:F,maxSamples:C}}function Ff(i){const t=this;let e=null,n=0,s=!1,o=!1;const a=new xi,r=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){const x=u.length!==0||m||n!==0||s;return s=m,n=u.length,x},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,m){e=d(u,m,0)},this.setState=function(u,m,x){const _=u.clippingPlanes,M=u.clipIntersection,f=u.clipShadows,h=i.get(u);if(!s||_===null||_.length===0||o&&!f)o?d(null):c();else{const T=o?0:n,y=T*4;let p=h.clippingState||null;l.value=p,p=d(_,m,y,x);for(let F=0;F!==y;++F)p[F]=e[F];h.clippingState=p,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,m,x,_){const M=u!==null?u.length:0;let f=null;if(M!==0){if(f=l.value,_!==!0||f===null){const h=x+M*4,T=m.matrixWorldInverse;r.getNormalMatrix(T),(f===null||f.length<h)&&(f=new Float32Array(h));for(let y=0,p=x;y!==M;++y,p+=4)a.copy(u[y]).applyMatrix4(T,r),a.normal.toArray(f,p),f[p+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,f}}function Of(i){let t=new WeakMap;function e(a,r){return r===xo?a.mapping=Ki:r===vr&&(a.mapping=ji),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===xo||r===vr)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new qh(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const r=a.target;r.removeEventListener("dispose",s);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class hc extends ac{constructor(t=-1,e=1,n=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,a=n+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,r-=d*this.view.offsetY,l=r-d*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Xi=4,Ba=[.125,.215,.35,.446,.526,.582],Mi=20,Ko=new hc,Ga=new ye;let jo=null,Jo=0,Qo=0,tr=!1;const _i=(1+Math.sqrt(5))/2,Gi=1/_i,Ha=[new B(-_i,Gi,0),new B(_i,Gi,0),new B(-Gi,0,_i),new B(Gi,0,_i),new B(0,_i,-Gi),new B(0,_i,Gi),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];class Va{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){jo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),tr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jo,Jo,Qo),this._renderer.xr.enabled=tr,t.scissorTest=!1,Js(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ki||t.mapping===ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),tr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Ps,format:Rn,colorSpace:es,depthBuffer:!1},s=ka(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ka(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zf(o)),this._blurMaterial=Bf(o,t,e)}return s}_compileMaterial(t){const e=new X(this._lodPlanes[0],t);this._renderer.compile(e,Ko)}_sceneToCubeUV(t,e,n,s){const r=new pn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,m=d.toneMapping;d.getClearColor(Ga),d.toneMapping=ri,d.autoClear=!1;const x=new ee({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),_=new X(new st,x);let M=!1;const f=t.background;f?f.isColor&&(x.color.copy(f),t.background=null,M=!0):(x.color.copy(Ga),M=!0);for(let h=0;h<6;h++){const T=h%3;T===0?(r.up.set(0,l[h],0),r.lookAt(c[h],0,0)):T===1?(r.up.set(0,0,l[h]),r.lookAt(0,c[h],0)):(r.up.set(0,l[h],0),r.lookAt(0,0,c[h]));const y=this._cubeSize;Js(s,T*y,h>2?y:0,y,y),d.setRenderTarget(s),M&&d.render(_,r),d.render(t,r)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=m,d.autoClear=u,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ki||t.mapping===ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xa()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wa());const o=s?this._cubemapMaterial:this._equirectMaterial,a=new X(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=t;const l=this._cubeSize;Js(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ko)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=Ha[(s-o-1)%Ha.length];this._blur(t,o-1,o,a,r)}e.autoClear=n}_blur(t,e,n,s,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",o),this._halfBlur(a,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new X(this._lodPlanes[s],c),m=c.uniforms,x=this._sizeLods[n]-1,_=isFinite(o)?Math.PI/(2*x):2*Math.PI/(2*Mi-1),M=o/_,f=isFinite(o)?1+Math.floor(d*M):Mi;f>Mi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Mi}`);const h=[];let T=0;for(let L=0;L<Mi;++L){const A=L/M,S=Math.exp(-A*A/2);h.push(S),L===0?T+=S:L<f&&(T+=2*S)}for(let L=0;L<h.length;L++)h[L]=h[L]/T;m.envMap.value=t.texture,m.samples.value=f,m.weights.value=h,m.latitudinal.value=a==="latitudinal",r&&(m.poleAxis.value=r);const{_lodMax:y}=this;m.dTheta.value=_,m.mipInt.value=y-n;const p=this._sizeLods[s],F=3*p*(s>y-Xi?s-y+Xi:0),C=4*(this._cubeSize-p);Js(e,F,C,3*p,2*p),l.setRenderTarget(e),l.render(u,Ko)}}function zf(i){const t=[],e=[],n=[];let s=i;const o=i-Xi+1+Ba.length;for(let a=0;a<o;a++){const r=Math.pow(2,s);e.push(r);let l=1/r;a>i-Xi?l=Ba[a-i+Xi-1]:a===0&&(l=0),n.push(l);const c=1/(r-2),d=-c,u=1+c,m=[d,d,u,d,u,u,d,d,u,u,d,u],x=6,_=6,M=3,f=2,h=1,T=new Float32Array(M*_*x),y=new Float32Array(f*_*x),p=new Float32Array(h*_*x);for(let C=0;C<x;C++){const L=C%3*2/3-1,A=C>2?0:-1,S=[L,A,0,L+2/3,A,0,L+2/3,A+1,0,L,A,0,L+2/3,A+1,0,L,A+1,0];T.set(S,M*_*C),y.set(m,f*_*C);const w=[C,C,C,C,C,C];p.set(w,h*_*C)}const F=new Ke;F.setAttribute("position",new an(T,M)),F.setAttribute("uv",new an(y,f)),F.setAttribute("faceIndex",new an(p,h)),t.push(F),s>Xi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ka(i,t,e){const n=new Ti(i,t,e);return n.texture.mapping=Mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Js(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Bf(i,t,e){const n=new Float32Array(Mi),s=new B(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:la(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Wa(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:la(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Xa(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:la(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function la(){return`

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
	`}function Gf(i){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===xo||l===vr,d=l===Ki||l===ji;if(c||d){let u=t.get(r);const m=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==m)return e===null&&(e=new Va(i)),u=c?e.fromEquirectangular(r,u):e.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),u.texture;if(u!==void 0)return u.texture;{const x=r.image;return c&&x&&x.height>0||d&&x&&s(x)?(e===null&&(e=new Va(i)),u=c?e.fromEquirectangular(r):e.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),r.addEventListener("dispose",o),u.texture):null}}}return r}function s(r){let l=0;const c=6;for(let d=0;d<c;d++)r[d]!==void 0&&l++;return l===c}function o(r){const l=r.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Hf(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ms("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Vf(i,t,e,n){const s={},o=new WeakMap;function a(u){const m=u.target;m.index!==null&&t.remove(m.index);for(const _ in m.attributes)t.remove(m.attributes[_]);for(const _ in m.morphAttributes){const M=m.morphAttributes[_];for(let f=0,h=M.length;f<h;f++)t.remove(M[f])}m.removeEventListener("dispose",a),delete s[m.id];const x=o.get(m);x&&(t.remove(x),o.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function r(u,m){return s[m.id]===!0||(m.addEventListener("dispose",a),s[m.id]=!0,e.memory.geometries++),m}function l(u){const m=u.attributes;for(const _ in m)t.update(m[_],i.ARRAY_BUFFER);const x=u.morphAttributes;for(const _ in x){const M=x[_];for(let f=0,h=M.length;f<h;f++)t.update(M[f],i.ARRAY_BUFFER)}}function c(u){const m=[],x=u.index,_=u.attributes.position;let M=0;if(x!==null){const T=x.array;M=x.version;for(let y=0,p=T.length;y<p;y+=3){const F=T[y+0],C=T[y+1],L=T[y+2];m.push(F,C,C,L,L,F)}}else if(_!==void 0){const T=_.array;M=_.version;for(let y=0,p=T.length/3-1;y<p;y+=3){const F=y+0,C=y+1,L=y+2;m.push(F,C,C,L,L,F)}}else return;const f=new(tc(m)?oc:sc)(m,1);f.version=M;const h=o.get(u);h&&t.remove(h),o.set(u,f)}function d(u){const m=o.get(u);if(m){const x=u.index;x!==null&&m.version<x.version&&c(u)}else c(u);return o.get(u)}return{get:r,update:l,getWireframeAttribute:d}}function kf(i,t,e){let n;function s(m){n=m}let o,a;function r(m){o=m.type,a=m.bytesPerElement}function l(m,x){i.drawElements(n,x,o,m*a),e.update(x,n,1)}function c(m,x,_){_!==0&&(i.drawElementsInstanced(n,x,o,m*a,_),e.update(x,n,_))}function d(m,x,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,o,m,0,_);let f=0;for(let h=0;h<_;h++)f+=x[h];e.update(f,n,1)}function u(m,x,_,M){if(_===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let h=0;h<m.length;h++)c(m[h]/a,x[h],M[h]);else{f.multiDrawElementsInstancedWEBGL(n,x,0,o,m,0,M,0,_);let h=0;for(let T=0;T<_;T++)h+=x[T]*M[T];e.update(h,n,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Wf(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=r*(o/3);break;case i.LINES:e.lines+=r*(o/2);break;case i.LINE_STRIP:e.lines+=r*(o-1);break;case i.LINE_LOOP:e.lines+=r*o;break;case i.POINTS:e.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xf(i,t,e){const n=new WeakMap,s=new De;function o(a,r,l){const c=a.morphTargetInfluences,d=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=d!==void 0?d.length:0;let m=n.get(r);if(m===void 0||m.count!==u){let w=function(){A.dispose(),n.delete(r),r.removeEventListener("dispose",w)};var x=w;m!==void 0&&m.texture.dispose();const _=r.morphAttributes.position!==void 0,M=r.morphAttributes.normal!==void 0,f=r.morphAttributes.color!==void 0,h=r.morphAttributes.position||[],T=r.morphAttributes.normal||[],y=r.morphAttributes.color||[];let p=0;_===!0&&(p=1),M===!0&&(p=2),f===!0&&(p=3);let F=r.attributes.position.count*p,C=1;F>t.maxTextureSize&&(C=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);const L=new Float32Array(F*C*4*u),A=new nc(L,F,C,u);A.type=Xn,A.needsUpdate=!0;const S=p*4;for(let D=0;D<u;D++){const V=h[D],z=T[D],N=y[D],O=F*C*4*D;for(let q=0;q<V.count;q++){const ot=q*S;_===!0&&(s.fromBufferAttribute(V,q),L[O+ot+0]=s.x,L[O+ot+1]=s.y,L[O+ot+2]=s.z,L[O+ot+3]=0),M===!0&&(s.fromBufferAttribute(z,q),L[O+ot+4]=s.x,L[O+ot+5]=s.y,L[O+ot+6]=s.z,L[O+ot+7]=0),f===!0&&(s.fromBufferAttribute(N,q),L[O+ot+8]=s.x,L[O+ot+9]=s.y,L[O+ot+10]=s.z,L[O+ot+11]=N.itemSize===4?s.w:1)}}m={count:u,texture:A,size:new he(F,C)},n.set(r,m),r.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let _=0;for(let f=0;f<c.length;f++)_+=c[f];const M=r.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:o}}function Yf(i,t,e,n){let s=new WeakMap;function o(l){const c=n.render.frame,d=l.geometry,u=t.get(l,d);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const m=l.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return u}function a(){s=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}class dc extends tn{constructor(t,e,n,s,o,a,r,l,c,d=qi){if(d!==qi&&d!==Qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===qi&&(n=Ei),n===void 0&&d===Qi&&(n=Ji),super(null,s,o,a,r,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:Cn,this.minFilter=l!==void 0?l:Cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const uc=new tn,Ya=new dc(1,1),fc=new nc,pc=new Lh,mc=new lc,qa=[],Za=[],$a=new Float32Array(16),Ka=new Float32Array(9),ja=new Float32Array(4);function ss(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=qa[s];if(o===void 0&&(o=new Float32Array(s),qa[s]=o),t!==0){n.toArray(o,0);for(let a=1,r=0;a!==t;++a)r+=e,i[a].toArray(o,r)}return o}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wo(i,t){let e=Za[t];e===void 0&&(e=new Int32Array(t),Za[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function $f(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function Kf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function jf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Ve(e,n))return;ja.set(n),i.uniformMatrix2fv(this.addr,!1,ja),ke(e,n)}}function Jf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Ve(e,n))return;Ka.set(n),i.uniformMatrix3fv(this.addr,!1,Ka),ke(e,n)}}function Qf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Ve(e,n))return;$a.set(n),i.uniformMatrix4fv(this.addr,!1,$a),ke(e,n)}}function tp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ep(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function np(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function ip(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function sp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function op(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function rp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function ap(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function lp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Ya.compareFunction=Ql,o=Ya):o=uc,e.setTexture2D(t||o,s)}function cp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pc,s)}function hp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||mc,s)}function dp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fc,s)}function up(i){switch(i){case 5126:return qf;case 35664:return Zf;case 35665:return $f;case 35666:return Kf;case 35674:return jf;case 35675:return Jf;case 35676:return Qf;case 5124:case 35670:return tp;case 35667:case 35671:return ep;case 35668:case 35672:return np;case 35669:case 35673:return ip;case 5125:return sp;case 36294:return op;case 36295:return rp;case 36296:return ap;case 35678:case 36198:case 36298:case 36306:case 35682:return lp;case 35679:case 36299:case 36307:return cp;case 35680:case 36300:case 36308:case 36293:return hp;case 36289:case 36303:case 36311:case 36292:return dp}}function fp(i,t){i.uniform1fv(this.addr,t)}function pp(i,t){const e=ss(t,this.size,2);i.uniform2fv(this.addr,e)}function mp(i,t){const e=ss(t,this.size,3);i.uniform3fv(this.addr,e)}function gp(i,t){const e=ss(t,this.size,4);i.uniform4fv(this.addr,e)}function xp(i,t){const e=ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _p(i,t){const e=ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vp(i,t){const e=ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Mp(i,t){i.uniform1iv(this.addr,t)}function yp(i,t){i.uniform2iv(this.addr,t)}function Sp(i,t){i.uniform3iv(this.addr,t)}function wp(i,t){i.uniform4iv(this.addr,t)}function Ep(i,t){i.uniform1uiv(this.addr,t)}function Tp(i,t){i.uniform2uiv(this.addr,t)}function bp(i,t){i.uniform3uiv(this.addr,t)}function Ap(i,t){i.uniform4uiv(this.addr,t)}function Rp(i,t,e){const n=this.cache,s=t.length,o=wo(e,s);Ve(n,o)||(i.uniform1iv(this.addr,o),ke(n,o));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||uc,o[a])}function Cp(i,t,e){const n=this.cache,s=t.length,o=wo(e,s);Ve(n,o)||(i.uniform1iv(this.addr,o),ke(n,o));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pc,o[a])}function Pp(i,t,e){const n=this.cache,s=t.length,o=wo(e,s);Ve(n,o)||(i.uniform1iv(this.addr,o),ke(n,o));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||mc,o[a])}function Lp(i,t,e){const n=this.cache,s=t.length,o=wo(e,s);Ve(n,o)||(i.uniform1iv(this.addr,o),ke(n,o));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fc,o[a])}function Dp(i){switch(i){case 5126:return fp;case 35664:return pp;case 35665:return mp;case 35666:return gp;case 35674:return xp;case 35675:return _p;case 35676:return vp;case 5124:case 35670:return Mp;case 35667:case 35671:return yp;case 35668:case 35672:return Sp;case 35669:case 35673:return wp;case 5125:return Ep;case 36294:return Tp;case 36295:return bp;case 36296:return Ap;case 35678:case 36198:case 36298:case 36306:case 35682:return Rp;case 35679:case 36299:case 36307:return Cp;case 35680:case 36300:case 36308:case 36293:return Pp;case 36289:case 36303:case 36311:case 36292:return Lp}}class Ip{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=up(e.type)}}class Up{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dp(e.type)}}class Np{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,a=s.length;o!==a;++o){const r=s[o];r.setValue(t,e[r.id],n)}}}const er=/(\w+)(\])?(\[|\.)?/g;function Ja(i,t){i.seq.push(t),i.map[t.id]=t}function Fp(i,t,e){const n=i.name,s=n.length;for(er.lastIndex=0;;){const o=er.exec(n),a=er.lastIndex;let r=o[1];const l=o[2]==="]",c=o[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===s){Ja(e,c===void 0?new Ip(r,i,t):new Up(r,i,t));break}else{let u=e.map[r];u===void 0&&(u=new Np(r),Ja(e,u)),e=u}}}class go{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),a=t.getUniformLocation(e,o.name);Fp(o,a,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,a=e.length;o!==a;++o){const r=e[o],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Qa(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Op=37297;let zp=0;function Bp(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=s;a<o;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const tl=new pe;function Gp(i){Te._getMatrix(tl,Te.workingColorSpace,i);const t=`mat3( ${tl.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case yo:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function el(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Bp(i.getShaderSource(t),a)}else return s}function Hp(i,t){const e=Gp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Vp(i,t){let e;switch(t){case Wc:e="Linear";break;case Xc:e="Reinhard";break;case Yc:e="Cineon";break;case Gl:e="ACESFilmic";break;case Zc:e="AgX";break;case $c:e="Neutral";break;case qc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Qs=new B;function kp(){Te.getLuminanceCoefficients(Qs);const i=Qs.x.toFixed(4),t=Qs.y.toFixed(4),e=Qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function Xp(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yp(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),a=o.name;let r=1;o.type===i.FLOAT_MAT2&&(r=2),o.type===i.FLOAT_MAT3&&(r=3),o.type===i.FLOAT_MAT4&&(r=4),e[a]={type:o.type,location:i.getAttribLocation(t,a),locationSize:r}}return e}function ys(i){return i!==""}function nl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function il(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zr(i){return i.replace(qp,$p)}const Zp=new Map;function $p(i,t){let e=ge[t];if(e===void 0){const n=Zp.get(t);if(n!==void 0)e=ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zr(e)}const Kp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sl(i){return i.replace(Kp,jp)}function jp(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function ol(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Jp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ol?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===zl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===kn&&(t="SHADOWMAP_TYPE_VSM"),t}function Qp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ki:case ji:t="ENVMAP_TYPE_CUBE";break;case Mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ji:t="ENVMAP_MODE_REFRACTION";break}return t}function em(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bl:t="ENVMAP_BLENDING_MULTIPLY";break;case Vc:t="ENVMAP_BLENDING_MIX";break;case kc:t="ENVMAP_BLENDING_ADD";break}return t}function nm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function im(i,t,e,n){const s=i.getContext(),o=e.defines;let a=e.vertexShader,r=e.fragmentShader;const l=Jp(e),c=Qp(e),d=tm(e),u=em(e),m=nm(e),x=Wp(e),_=Xp(o),M=s.createProgram();let f,h,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ys).join(`
`),f.length>0&&(f+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ys).join(`
`),h.length>0&&(h+=`
`)):(f=[ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),h=[ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?ge.tonemapping_pars_fragment:"",e.toneMapping!==ri?Vp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,Hp("linearToOutputTexel",e.outputColorSpace),kp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ys).join(`
`)),a=Zr(a),a=nl(a,e),a=il(a,e),r=Zr(r),r=nl(r,e),r=il(r,e),a=sl(a),r=sl(r),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,f=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,h=["#define varying in",e.glslVersion===xa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const y=T+f+a,p=T+h+r,F=Qa(s,s.VERTEX_SHADER,y),C=Qa(s,s.FRAGMENT_SHADER,p);s.attachShader(M,F),s.attachShader(M,C),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function L(D){if(i.debug.checkShaderErrors){const V=s.getProgramInfoLog(M).trim(),z=s.getShaderInfoLog(F).trim(),N=s.getShaderInfoLog(C).trim();let O=!0,q=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,F,C);else{const ot=el(s,F,"vertex"),I=el(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+V+`
`+ot+`
`+I)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(z===""||N==="")&&(q=!1);q&&(D.diagnostics={runnable:O,programLog:V,vertexShader:{log:z,prefix:f},fragmentShader:{log:N,prefix:h}})}s.deleteShader(F),s.deleteShader(C),A=new go(s,M),S=Yp(s,M)}let A;this.getUniforms=function(){return A===void 0&&L(this),A};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(M,Op)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zp++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=F,this.fragmentShader=C,this}let sm=0;class om{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new rm(t),e.set(t,n)),n}}class rm{constructor(t){this.id=sm++,this.code=t,this.usedTimes=0}}function am(i,t,e,n,s,o,a){const r=new ra,l=new om,c=new Set,d=[],u=s.logarithmicDepthBuffer,m=s.vertexTextures;let x=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(S){return c.add(S),S===0?"uv":`uv${S}`}function f(S,w,D,V,z){const N=V.fog,O=z.geometry,q=S.isMeshStandardMaterial?V.environment:null,ot=(S.isMeshStandardMaterial?e:t).get(S.envMap||q),I=ot&&ot.mapping===Mo?ot.image.height:null,g=_[S.type];S.precision!==null&&(x=s.getMaxPrecision(S.precision),x!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",x,"instead."));const E=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,P=E!==void 0?E.length:0;let nt=0;O.morphAttributes.position!==void 0&&(nt=1),O.morphAttributes.normal!==void 0&&(nt=2),O.morphAttributes.color!==void 0&&(nt=3);let H,G,J,ut;if(g){const mt=Nn[g];H=mt.vertexShader,G=mt.fragmentShader}else H=S.vertexShader,G=S.fragmentShader,l.update(S),J=l.getVertexShaderID(S),ut=l.getFragmentShaderID(S);const j=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),ft=z.isInstancedMesh===!0,pt=z.isBatchedMesh===!0,Nt=!!S.map,zt=!!S.matcap,te=!!ot,$=!!S.aoMap,ie=!!S.lightMap,Zt=!!S.bumpMap,Xt=!!S.normalMap,St=!!S.displacementMap,Vt=!!S.emissiveMap,Tt=!!S.metalnessMap,R=!!S.roughnessMap,v=S.anisotropy>0,W=S.clearcoat>0,at=S.dispersion>0,dt=S.iridescence>0,lt=S.sheen>0,At=S.transmission>0,yt=v&&!!S.anisotropyMap,Ct=W&&!!S.clearcoatMap,Kt=W&&!!S.clearcoatNormalMap,Mt=W&&!!S.clearcoatRoughnessMap,Rt=dt&&!!S.iridescenceMap,$t=dt&&!!S.iridescenceThicknessMap,kt=lt&&!!S.sheenColorMap,Dt=lt&&!!S.sheenRoughnessMap,It=!!S.specularMap,Ut=!!S.specularColorMap,Yt=!!S.specularIntensityMap,K=At&&!!S.transmissionMap,U=At&&!!S.thicknessMap,k=!!S.gradientMap,it=!!S.alphaMap,ht=S.alphaTest>0,_t=!!S.alphaHash,bt=!!S.extensions;let Z=ri;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Z=i.toneMapping);const xt={shaderID:g,shaderType:S.type,shaderName:S.name,vertexShader:H,fragmentShader:G,defines:S.defines,customVertexShaderID:J,customFragmentShaderID:ut,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:x,batching:pt,batchingColor:pt&&z._colorsTexture!==null,instancing:ft,instancingColor:ft&&z.instanceColor!==null,instancingMorph:ft&&z.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:es,alphaToCoverage:!!S.alphaToCoverage,map:Nt,matcap:zt,envMap:te,envMapMode:te&&ot.mapping,envMapCubeUVHeight:I,aoMap:$,lightMap:ie,bumpMap:Zt,normalMap:Xt,displacementMap:m&&St,emissiveMap:Vt,normalMapObjectSpace:Xt&&S.normalMapType===Qc,normalMapTangentSpace:Xt&&S.normalMapType===Jl,metalnessMap:Tt,roughnessMap:R,anisotropy:v,anisotropyMap:yt,clearcoat:W,clearcoatMap:Ct,clearcoatNormalMap:Kt,clearcoatRoughnessMap:Mt,dispersion:at,iridescence:dt,iridescenceMap:Rt,iridescenceThicknessMap:$t,sheen:lt,sheenColorMap:kt,sheenRoughnessMap:Dt,specularMap:It,specularColorMap:Ut,specularIntensityMap:Yt,transmission:At,transmissionMap:K,thicknessMap:U,gradientMap:k,opaque:S.transparent===!1&&S.blending===Yi&&S.alphaToCoverage===!1,alphaMap:it,alphaTest:ht,alphaHash:_t,combine:S.combine,mapUv:Nt&&M(S.map.channel),aoMapUv:$&&M(S.aoMap.channel),lightMapUv:ie&&M(S.lightMap.channel),bumpMapUv:Zt&&M(S.bumpMap.channel),normalMapUv:Xt&&M(S.normalMap.channel),displacementMapUv:St&&M(S.displacementMap.channel),emissiveMapUv:Vt&&M(S.emissiveMap.channel),metalnessMapUv:Tt&&M(S.metalnessMap.channel),roughnessMapUv:R&&M(S.roughnessMap.channel),anisotropyMapUv:yt&&M(S.anisotropyMap.channel),clearcoatMapUv:Ct&&M(S.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&M(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&M(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&M(S.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&M(S.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&M(S.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&M(S.sheenRoughnessMap.channel),specularMapUv:It&&M(S.specularMap.channel),specularColorMapUv:Ut&&M(S.specularColorMap.channel),specularIntensityMapUv:Yt&&M(S.specularIntensityMap.channel),transmissionMapUv:K&&M(S.transmissionMap.channel),thicknessMapUv:U&&M(S.thicknessMap.channel),alphaMapUv:it&&M(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Xt||v),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!O.attributes.uv&&(Nt||it),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Q,skinning:z.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:nt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Z,decodeVideoTexture:Nt&&S.map.isVideoTexture===!0&&Te.getTransfer(S.map.colorSpace)===Le,decodeVideoTextureEmissive:Vt&&S.emissiveMap.isVideoTexture===!0&&Te.getTransfer(S.emissiveMap.colorSpace)===Le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ce,flipSided:S.side===rn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:bt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&S.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return xt.vertexUv1s=c.has(1),xt.vertexUv2s=c.has(2),xt.vertexUv3s=c.has(3),c.clear(),xt}function h(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)w.push(D),w.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(T(w,S),y(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function T(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function y(S,w){r.disableAll(),w.supportsVertexTextures&&r.enable(0),w.instancing&&r.enable(1),w.instancingColor&&r.enable(2),w.instancingMorph&&r.enable(3),w.matcap&&r.enable(4),w.envMap&&r.enable(5),w.normalMapObjectSpace&&r.enable(6),w.normalMapTangentSpace&&r.enable(7),w.clearcoat&&r.enable(8),w.iridescence&&r.enable(9),w.alphaTest&&r.enable(10),w.vertexColors&&r.enable(11),w.vertexAlphas&&r.enable(12),w.vertexUv1s&&r.enable(13),w.vertexUv2s&&r.enable(14),w.vertexUv3s&&r.enable(15),w.vertexTangents&&r.enable(16),w.anisotropy&&r.enable(17),w.alphaHash&&r.enable(18),w.batching&&r.enable(19),w.dispersion&&r.enable(20),w.batchingColor&&r.enable(21),S.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reverseDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),S.push(r.mask)}function p(S){const w=_[S.type];let D;if(w){const V=Nn[w];D=kh.clone(V.uniforms)}else D=S.uniforms;return D}function F(S,w){let D;for(let V=0,z=d.length;V<z;V++){const N=d[V];if(N.cacheKey===w){D=N,++D.usedTimes;break}}return D===void 0&&(D=new im(i,w,S,o),d.push(D)),D}function C(S){if(--S.usedTimes===0){const w=d.indexOf(S);d[w]=d[d.length-1],d.pop(),S.destroy()}}function L(S){l.remove(S)}function A(){l.dispose()}return{getParameters:f,getProgramCacheKey:h,getUniforms:p,acquireProgram:F,releaseProgram:C,releaseShaderCache:L,programs:d,dispose:A}}function lm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let r=i.get(a);return r===void 0&&(r={},i.set(a,r)),r}function n(a){i.delete(a)}function s(a,r,l){i.get(a)[r]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function cm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function rl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function al(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function a(u,m,x,_,M,f){let h=i[t];return h===void 0?(h={id:u.id,object:u,geometry:m,material:x,groupOrder:_,renderOrder:u.renderOrder,z:M,group:f},i[t]=h):(h.id=u.id,h.object=u,h.geometry=m,h.material=x,h.groupOrder=_,h.renderOrder=u.renderOrder,h.z=M,h.group=f),t++,h}function r(u,m,x,_,M,f){const h=a(u,m,x,_,M,f);x.transmission>0?n.push(h):x.transparent===!0?s.push(h):e.push(h)}function l(u,m,x,_,M,f){const h=a(u,m,x,_,M,f);x.transmission>0?n.unshift(h):x.transparent===!0?s.unshift(h):e.unshift(h)}function c(u,m){e.length>1&&e.sort(u||cm),n.length>1&&n.sort(m||rl),s.length>1&&s.sort(m||rl)}function d(){for(let u=t,m=i.length;u<m;u++){const x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:r,unshift:l,finish:d,sort:c}}function hm(){let i=new WeakMap;function t(n,s){const o=i.get(n);let a;return o===void 0?(a=new al,i.set(n,[a])):s>=o.length?(a=new al,o.push(a)):a=o[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function dm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ye};break;case"SpotLight":e={position:new B,direction:new B,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ye,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":e={color:new ye,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function um(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let fm=0;function pm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function mm(i){const t=new dm,e=um(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);const s=new B,o=new Ne,a=new Ne;function r(c){let d=0,u=0,m=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let x=0,_=0,M=0,f=0,h=0,T=0,y=0,p=0,F=0,C=0,L=0;c.sort(pm);for(let S=0,w=c.length;S<w;S++){const D=c[S],V=D.color,z=D.intensity,N=D.distance,O=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=V.r*z,u+=V.g*z,m+=V.b*z;else if(D.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(D.sh.coefficients[q],z);L++}else if(D.isDirectionalLight){const q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const ot=D.shadow,I=e.get(D);I.shadowIntensity=ot.intensity,I.shadowBias=ot.bias,I.shadowNormalBias=ot.normalBias,I.shadowRadius=ot.radius,I.shadowMapSize=ot.mapSize,n.directionalShadow[x]=I,n.directionalShadowMap[x]=O,n.directionalShadowMatrix[x]=D.shadow.matrix,T++}n.directional[x]=q,x++}else if(D.isSpotLight){const q=t.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(V).multiplyScalar(z),q.distance=N,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,n.spot[M]=q;const ot=D.shadow;if(D.map&&(n.spotLightMap[F]=D.map,F++,ot.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[M]=ot.matrix,D.castShadow){const I=e.get(D);I.shadowIntensity=ot.intensity,I.shadowBias=ot.bias,I.shadowNormalBias=ot.normalBias,I.shadowRadius=ot.radius,I.shadowMapSize=ot.mapSize,n.spotShadow[M]=I,n.spotShadowMap[M]=O,p++}M++}else if(D.isRectAreaLight){const q=t.get(D);q.color.copy(V).multiplyScalar(z),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),n.rectArea[f]=q,f++}else if(D.isPointLight){const q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){const ot=D.shadow,I=e.get(D);I.shadowIntensity=ot.intensity,I.shadowBias=ot.bias,I.shadowNormalBias=ot.normalBias,I.shadowRadius=ot.radius,I.shadowMapSize=ot.mapSize,I.shadowCameraNear=ot.camera.near,I.shadowCameraFar=ot.camera.far,n.pointShadow[_]=I,n.pointShadowMap[_]=O,n.pointShadowMatrix[_]=D.shadow.matrix,y++}n.point[_]=q,_++}else if(D.isHemisphereLight){const q=t.get(D);q.skyColor.copy(D.color).multiplyScalar(z),q.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[h]=q,h++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=m;const A=n.hash;(A.directionalLength!==x||A.pointLength!==_||A.spotLength!==M||A.rectAreaLength!==f||A.hemiLength!==h||A.numDirectionalShadows!==T||A.numPointShadows!==y||A.numSpotShadows!==p||A.numSpotMaps!==F||A.numLightProbes!==L)&&(n.directional.length=x,n.spot.length=M,n.rectArea.length=f,n.point.length=_,n.hemi.length=h,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=p,n.spotShadowMap.length=p,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=p+F-C,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=L,A.directionalLength=x,A.pointLength=_,A.spotLength=M,A.rectAreaLength=f,A.hemiLength=h,A.numDirectionalShadows=T,A.numPointShadows=y,A.numSpotShadows=p,A.numSpotMaps=F,A.numLightProbes=L,n.version=fm++)}function l(c,d){let u=0,m=0,x=0,_=0,M=0;const f=d.matrixWorldInverse;for(let h=0,T=c.length;h<T;h++){const y=c[h];if(y.isDirectionalLight){const p=n.directional[u];p.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),p.direction.sub(s),p.direction.transformDirection(f),u++}else if(y.isSpotLight){const p=n.spot[x];p.position.setFromMatrixPosition(y.matrixWorld),p.position.applyMatrix4(f),p.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),p.direction.sub(s),p.direction.transformDirection(f),x++}else if(y.isRectAreaLight){const p=n.rectArea[_];p.position.setFromMatrixPosition(y.matrixWorld),p.position.applyMatrix4(f),a.identity(),o.copy(y.matrixWorld),o.premultiply(f),a.extractRotation(o),p.halfWidth.set(y.width*.5,0,0),p.halfHeight.set(0,y.height*.5,0),p.halfWidth.applyMatrix4(a),p.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){const p=n.point[m];p.position.setFromMatrixPosition(y.matrixWorld),p.position.applyMatrix4(f),m++}else if(y.isHemisphereLight){const p=n.hemi[M];p.direction.setFromMatrixPosition(y.matrixWorld),p.direction.transformDirection(f),M++}}}return{setup:r,setupView:l,state:n}}function ll(i){const t=new mm(i),e=[],n=[];function s(d){c.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function a(d){n.push(d)}function r(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:o,pushShadow:a}}function gm(i){let t=new WeakMap;function e(s,o=0){const a=t.get(s);let r;return a===void 0?(r=new ll(i),t.set(s,[r])):o>=a.length?(r=new ll(i),a.push(r)):r=a[o],r}function n(){t=new WeakMap}return{get:e,dispose:n}}class xm extends bi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _m extends bi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const vm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mm=`uniform sampler2D shadow_pass;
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
}`;function ym(i,t,e){let n=new aa;const s=new he,o=new he,a=new De,r=new xm({depthPacking:Jc}),l=new _m,c={},d=e.maxTextureSize,u={[ai]:rn,[rn]:ai,[Ce]:Ce},m=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:vm,fragmentShader:Mm}),x=m.clone();x.defines.HORIZONTAL_PASS=1;const _=new Ke;_.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new X(_,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ol;let h=this.type;this.render=function(C,L,A){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||C.length===0)return;const S=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),V=i.state;V.setBlending(oi),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const z=h!==kn&&this.type===kn,N=h===kn&&this.type!==kn;for(let O=0,q=C.length;O<q;O++){const ot=C[O],I=ot.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);const g=I.getFrameExtents();if(s.multiply(g),o.copy(I.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/g.x),s.x=o.x*g.x,I.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/g.y),s.y=o.y*g.y,I.mapSize.y=o.y)),I.map===null||z===!0||N===!0){const P=this.type!==kn?{minFilter:Cn,magFilter:Cn}:{};I.map!==null&&I.map.dispose(),I.map=new Ti(s.x,s.y,P),I.map.texture.name=ot.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();const E=I.getViewportCount();for(let P=0;P<E;P++){const nt=I.getViewport(P);a.set(o.x*nt.x,o.y*nt.y,o.x*nt.z,o.y*nt.w),V.viewport(a),I.updateMatrices(ot,P),n=I.getFrustum(),p(L,A,I.camera,ot,this.type)}I.isPointLightShadow!==!0&&this.type===kn&&T(I,A),I.needsUpdate=!1}h=this.type,f.needsUpdate=!1,i.setRenderTarget(S,w,D)};function T(C,L){const A=t.update(M);m.defines.VSM_SAMPLES!==C.blurSamples&&(m.defines.VSM_SAMPLES=C.blurSamples,x.defines.VSM_SAMPLES=C.blurSamples,m.needsUpdate=!0,x.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ti(s.x,s.y)),m.uniforms.shadow_pass.value=C.map.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(L,null,A,m,M,null),x.uniforms.shadow_pass.value=C.mapPass.texture,x.uniforms.resolution.value=C.mapSize,x.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(L,null,A,x,M,null)}function y(C,L,A,S){let w=null;const D=A.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)w=D;else if(w=A.isPointLight===!0?l:r,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const V=w.uuid,z=L.uuid;let N=c[V];N===void 0&&(N={},c[V]=N);let O=N[z];O===void 0&&(O=w.clone(),N[z]=O,L.addEventListener("dispose",F)),w=O}if(w.visible=L.visible,w.wireframe=L.wireframe,S===kn?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:u[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const V=i.properties.get(w);V.light=A}return w}function p(C,L,A,S,w){if(C.visible===!1)return;if(C.layers.test(L.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&w===kn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,C.matrixWorld);const z=t.update(C),N=C.material;if(Array.isArray(N)){const O=z.groups;for(let q=0,ot=O.length;q<ot;q++){const I=O[q],g=N[I.materialIndex];if(g&&g.visible){const E=y(C,g,S,w);C.onBeforeShadow(i,C,L,A,z,E,I),i.renderBufferDirect(A,null,z,E,C,I),C.onAfterShadow(i,C,L,A,z,E,I)}}}else if(N.visible){const O=y(C,N,S,w);C.onBeforeShadow(i,C,L,A,z,O,null),i.renderBufferDirect(A,null,z,O,C,null),C.onAfterShadow(i,C,L,A,z,O,null)}}const V=C.children;for(let z=0,N=V.length;z<N;z++)p(V[z],L,A,S,w)}function F(C){C.target.removeEventListener("dispose",F);for(const A in c){const S=c[A],w=C.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const Sm={[ur]:fr,[pr]:xr,[mr]:_r,[$i]:gr,[fr]:ur,[xr]:pr,[_r]:mr,[gr]:$i};function wm(i,t){function e(){let K=!1;const U=new De;let k=null;const it=new De(0,0,0,0);return{setMask:function(ht){k!==ht&&!K&&(i.colorMask(ht,ht,ht,ht),k=ht)},setLocked:function(ht){K=ht},setClear:function(ht,_t,bt,Z,xt){xt===!0&&(ht*=Z,_t*=Z,bt*=Z),U.set(ht,_t,bt,Z),it.equals(U)===!1&&(i.clearColor(ht,_t,bt,Z),it.copy(U))},reset:function(){K=!1,k=null,it.set(-1,0,0,0)}}}function n(){let K=!1,U=!1,k=null,it=null,ht=null;return{setReversed:function(_t){if(U!==_t){const bt=t.get("EXT_clip_control");U?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT);const Z=ht;ht=null,this.setClear(Z)}U=_t},getReversed:function(){return U},setTest:function(_t){_t?j(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(_t){k!==_t&&!K&&(i.depthMask(_t),k=_t)},setFunc:function(_t){if(U&&(_t=Sm[_t]),it!==_t){switch(_t){case ur:i.depthFunc(i.NEVER);break;case fr:i.depthFunc(i.ALWAYS);break;case pr:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case mr:i.depthFunc(i.EQUAL);break;case gr:i.depthFunc(i.GEQUAL);break;case xr:i.depthFunc(i.GREATER);break;case _r:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=_t}},setLocked:function(_t){K=_t},setClear:function(_t){ht!==_t&&(U&&(_t=1-_t),i.clearDepth(_t),ht=_t)},reset:function(){K=!1,k=null,it=null,ht=null,U=!1}}}function s(){let K=!1,U=null,k=null,it=null,ht=null,_t=null,bt=null,Z=null,xt=null;return{setTest:function(mt){K||(mt?j(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(mt){U!==mt&&!K&&(i.stencilMask(mt),U=mt)},setFunc:function(mt,vt,ct){(k!==mt||it!==vt||ht!==ct)&&(i.stencilFunc(mt,vt,ct),k=mt,it=vt,ht=ct)},setOp:function(mt,vt,ct){(_t!==mt||bt!==vt||Z!==ct)&&(i.stencilOp(mt,vt,ct),_t=mt,bt=vt,Z=ct)},setLocked:function(mt){K=mt},setClear:function(mt){xt!==mt&&(i.clearStencil(mt),xt=mt)},reset:function(){K=!1,U=null,k=null,it=null,ht=null,_t=null,bt=null,Z=null,xt=null}}}const o=new e,a=new n,r=new s,l=new WeakMap,c=new WeakMap;let d={},u={},m=new WeakMap,x=[],_=null,M=!1,f=null,h=null,T=null,y=null,p=null,F=null,C=null,L=new ye(0,0,0),A=0,S=!1,w=null,D=null,V=null,z=null,N=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ot=0;const I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(I)[1]),q=ot>=1):I.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),q=ot>=2);let g=null,E={};const P=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),H=new De().fromArray(P),G=new De().fromArray(nt);function J(K,U,k,it){const ht=new Uint8Array(4),_t=i.createTexture();i.bindTexture(K,_t),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<k;bt++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(U,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(U+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return _t}const ut={};ut[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),j(i.DEPTH_TEST),a.setFunc($i),Zt(!1),Xt(fa),j(i.CULL_FACE),$(oi);function j(K){d[K]!==!0&&(i.enable(K),d[K]=!0)}function Q(K){d[K]!==!1&&(i.disable(K),d[K]=!1)}function ft(K,U){return u[K]!==U?(i.bindFramebuffer(K,U),u[K]=U,K===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=U),K===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=U),!0):!1}function pt(K,U){let k=x,it=!1;if(K){k=m.get(U),k===void 0&&(k=[],m.set(U,k));const ht=K.textures;if(k.length!==ht.length||k[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,bt=ht.length;_t<bt;_t++)k[_t]=i.COLOR_ATTACHMENT0+_t;k.length=ht.length,it=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,it=!0);it&&i.drawBuffers(k)}function Nt(K){return _!==K?(i.useProgram(K),_=K,!0):!1}const zt={[vi]:i.FUNC_ADD,[Tc]:i.FUNC_SUBTRACT,[bc]:i.FUNC_REVERSE_SUBTRACT};zt[Ac]=i.MIN,zt[Rc]=i.MAX;const te={[Cc]:i.ZERO,[Pc]:i.ONE,[Lc]:i.SRC_COLOR,[hr]:i.SRC_ALPHA,[Oc]:i.SRC_ALPHA_SATURATE,[Nc]:i.DST_COLOR,[Ic]:i.DST_ALPHA,[Dc]:i.ONE_MINUS_SRC_COLOR,[dr]:i.ONE_MINUS_SRC_ALPHA,[Fc]:i.ONE_MINUS_DST_COLOR,[Uc]:i.ONE_MINUS_DST_ALPHA,[zc]:i.CONSTANT_COLOR,[Bc]:i.ONE_MINUS_CONSTANT_COLOR,[Gc]:i.CONSTANT_ALPHA,[Hc]:i.ONE_MINUS_CONSTANT_ALPHA};function $(K,U,k,it,ht,_t,bt,Z,xt,mt){if(K===oi){M===!0&&(Q(i.BLEND),M=!1);return}if(M===!1&&(j(i.BLEND),M=!0),K!==Ec){if(K!==f||mt!==S){if((h!==vi||p!==vi)&&(i.blendEquation(i.FUNC_ADD),h=vi,p=vi),mt)switch(K){case Yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xe:i.blendFunc(i.ONE,i.ONE);break;case pa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ma:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xe:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case pa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ma:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}T=null,y=null,F=null,C=null,L.set(0,0,0),A=0,f=K,S=mt}return}ht=ht||U,_t=_t||k,bt=bt||it,(U!==h||ht!==p)&&(i.blendEquationSeparate(zt[U],zt[ht]),h=U,p=ht),(k!==T||it!==y||_t!==F||bt!==C)&&(i.blendFuncSeparate(te[k],te[it],te[_t],te[bt]),T=k,y=it,F=_t,C=bt),(Z.equals(L)===!1||xt!==A)&&(i.blendColor(Z.r,Z.g,Z.b,xt),L.copy(Z),A=xt),f=K,S=!1}function ie(K,U){K.side===Ce?Q(i.CULL_FACE):j(i.CULL_FACE);let k=K.side===rn;U&&(k=!k),Zt(k),K.blending===Yi&&K.transparent===!1?$(oi):$(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),a.setFunc(K.depthFunc),a.setTest(K.depthTest),a.setMask(K.depthWrite),o.setMask(K.colorWrite);const it=K.stencilWrite;r.setTest(it),it&&(r.setMask(K.stencilWriteMask),r.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),r.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Vt(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(K){w!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),w=K)}function Xt(K){K!==Sc?(j(i.CULL_FACE),K!==D&&(K===fa?i.cullFace(i.BACK):K===wc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),D=K}function St(K){K!==V&&(q&&i.lineWidth(K),V=K)}function Vt(K,U,k){K?(j(i.POLYGON_OFFSET_FILL),(z!==U||N!==k)&&(i.polygonOffset(U,k),z=U,N=k)):Q(i.POLYGON_OFFSET_FILL)}function Tt(K){K?j(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function R(K){K===void 0&&(K=i.TEXTURE0+O-1),g!==K&&(i.activeTexture(K),g=K)}function v(K,U,k){k===void 0&&(g===null?k=i.TEXTURE0+O-1:k=g);let it=E[k];it===void 0&&(it={type:void 0,texture:void 0},E[k]=it),(it.type!==K||it.texture!==U)&&(g!==k&&(i.activeTexture(k),g=k),i.bindTexture(K,U||ut[K]),it.type=K,it.texture=U)}function W(){const K=E[g];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function at(){try{i.compressedTexImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function lt(){try{i.texSubImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function At(){try{i.texSubImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Mt(){try{i.texStorage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Rt(){try{i.texImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function $t(){try{i.texImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function kt(K){H.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),H.copy(K))}function Dt(K){G.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),G.copy(K))}function It(K,U){let k=c.get(U);k===void 0&&(k=new WeakMap,c.set(U,k));let it=k.get(K);it===void 0&&(it=i.getUniformBlockIndex(U,K.name),k.set(K,it))}function Ut(K,U){const it=c.get(U).get(K);l.get(U)!==it&&(i.uniformBlockBinding(U,it,K.__bindingPointIndex),l.set(U,it))}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},g=null,E={},u={},m=new WeakMap,x=[],_=null,M=!1,f=null,h=null,T=null,y=null,p=null,F=null,C=null,L=new ye(0,0,0),A=0,S=!1,w=null,D=null,V=null,z=null,N=null,H.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:j,disable:Q,bindFramebuffer:ft,drawBuffers:pt,useProgram:Nt,setBlending:$,setMaterial:ie,setFlipSided:Zt,setCullFace:Xt,setLineWidth:St,setPolygonOffset:Vt,setScissorTest:Tt,activeTexture:R,bindTexture:v,unbindTexture:W,compressedTexImage2D:at,compressedTexImage3D:dt,texImage2D:Rt,texImage3D:$t,updateUBOMapping:It,uniformBlockBinding:Ut,texStorage2D:Kt,texStorage3D:Mt,texSubImage2D:lt,texSubImage3D:At,compressedTexSubImage2D:yt,compressedTexSubImage3D:Ct,scissor:kt,viewport:Dt,reset:Yt}}function cl(i,t,e,n){const s=Em(n);switch(e){case Xl:return i*t;case ql:return i*t;case Zl:return i*t*2;case $l:return i*t/s.components*s.byteLength;case ea:return i*t/s.components*s.byteLength;case Kl:return i*t*2/s.components*s.byteLength;case na:return i*t*2/s.components*s.byteLength;case Yl:return i*t*3/s.components*s.byteLength;case Rn:return i*t*4/s.components*s.byteLength;case ia:return i*t*4/s.components*s.byteLength;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sr:case Er:return Math.max(i,16)*Math.max(t,8)/4;case yr:case wr:return Math.max(i,8)*Math.max(t,8)/2;case Tr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ir:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ur:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Or:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Br:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mo:case Vr:case kr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jl:case Wr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xr:case Yr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Em(i){switch(i){case $n:case Vl:return{byteLength:1,components:1};case bs:case kl:case Ps:return{byteLength:2,components:1};case Qr:case ta:return{byteLength:2,components:4};case Ei:case Jr:case Xn:return{byteLength:4,components:1};case Wl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Tm(i,t,e,n,s,o,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,d=new WeakMap;let u;const m=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,v){return x?new OffscreenCanvas(R,v):Rs("canvas")}function M(R,v,W){let at=1;const dt=Tt(R);if((dt.width>W||dt.height>W)&&(at=W/Math.max(dt.width,dt.height)),at<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const lt=Math.floor(at*dt.width),At=Math.floor(at*dt.height);u===void 0&&(u=_(lt,At));const yt=v?_(lt,At):u;return yt.width=lt,yt.height=At,yt.getContext("2d").drawImage(R,0,0,lt,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+lt+"x"+At+")."),yt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),R;return R}function f(R){return R.generateMipmaps}function h(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,v,W,at,dt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let lt=v;if(v===i.RED&&(W===i.FLOAT&&(lt=i.R32F),W===i.HALF_FLOAT&&(lt=i.R16F),W===i.UNSIGNED_BYTE&&(lt=i.R8)),v===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.R8UI),W===i.UNSIGNED_SHORT&&(lt=i.R16UI),W===i.UNSIGNED_INT&&(lt=i.R32UI),W===i.BYTE&&(lt=i.R8I),W===i.SHORT&&(lt=i.R16I),W===i.INT&&(lt=i.R32I)),v===i.RG&&(W===i.FLOAT&&(lt=i.RG32F),W===i.HALF_FLOAT&&(lt=i.RG16F),W===i.UNSIGNED_BYTE&&(lt=i.RG8)),v===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.RG8UI),W===i.UNSIGNED_SHORT&&(lt=i.RG16UI),W===i.UNSIGNED_INT&&(lt=i.RG32UI),W===i.BYTE&&(lt=i.RG8I),W===i.SHORT&&(lt=i.RG16I),W===i.INT&&(lt=i.RG32I)),v===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),W===i.UNSIGNED_INT&&(lt=i.RGB32UI),W===i.BYTE&&(lt=i.RGB8I),W===i.SHORT&&(lt=i.RGB16I),W===i.INT&&(lt=i.RGB32I)),v===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),W===i.UNSIGNED_INT&&(lt=i.RGBA32UI),W===i.BYTE&&(lt=i.RGBA8I),W===i.SHORT&&(lt=i.RGBA16I),W===i.INT&&(lt=i.RGBA32I)),v===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),v===i.RGBA){const At=dt?yo:Te.getTransfer(at);W===i.FLOAT&&(lt=i.RGBA32F),W===i.HALF_FLOAT&&(lt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(lt=At===Le?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function p(R,v){let W;return R?v===null||v===Ei||v===Ji?W=i.DEPTH24_STENCIL8:v===Xn?W=i.DEPTH32F_STENCIL8:v===bs&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ei||v===Ji?W=i.DEPTH_COMPONENT24:v===Xn?W=i.DEPTH_COMPONENT32F:v===bs&&(W=i.DEPTH_COMPONENT16),W}function F(R,v){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==Cn&&R.minFilter!==Fn?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function C(R){const v=R.target;v.removeEventListener("dispose",C),A(v),v.isVideoTexture&&d.delete(v)}function L(R){const v=R.target;v.removeEventListener("dispose",L),w(v)}function A(R){const v=n.get(R);if(v.__webglInit===void 0)return;const W=R.source,at=m.get(W);if(at){const dt=at[v.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&S(R),Object.keys(at).length===0&&m.delete(W)}n.remove(R)}function S(R){const v=n.get(R);i.deleteTexture(v.__webglTexture);const W=R.source,at=m.get(W);delete at[v.__cacheKey],a.memory.textures--}function w(R){const v=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(v.__webglFramebuffer[at]))for(let dt=0;dt<v.__webglFramebuffer[at].length;dt++)i.deleteFramebuffer(v.__webglFramebuffer[at][dt]);else i.deleteFramebuffer(v.__webglFramebuffer[at]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[at])}else{if(Array.isArray(v.__webglFramebuffer))for(let at=0;at<v.__webglFramebuffer.length;at++)i.deleteFramebuffer(v.__webglFramebuffer[at]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let at=0;at<v.__webglColorRenderbuffer.length;at++)v.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[at]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const W=R.textures;for(let at=0,dt=W.length;at<dt;at++){const lt=n.get(W[at]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),a.memory.textures--),n.remove(W[at])}n.remove(R)}let D=0;function V(){D=0}function z(){const R=D;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function N(R){const v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function O(R,v){const W=n.get(R);if(R.isVideoTexture&&St(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){const at=R.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(W,R,v);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+v)}function q(R,v){const W=n.get(R);if(R.version>0&&W.__version!==R.version){G(W,R,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+v)}function ot(R,v){const W=n.get(R);if(R.version>0&&W.__version!==R.version){G(W,R,v);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+v)}function I(R,v){const W=n.get(R);if(R.version>0&&W.__version!==R.version){J(W,R,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+v)}const g={[Ts]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[Mr]:i.MIRRORED_REPEAT},E={[Cn]:i.NEAREST,[Kc]:i.NEAREST_MIPMAP_NEAREST,[Is]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[Co]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},P={[th]:i.NEVER,[rh]:i.ALWAYS,[eh]:i.LESS,[Ql]:i.LEQUAL,[nh]:i.EQUAL,[oh]:i.GEQUAL,[ih]:i.GREATER,[sh]:i.NOTEQUAL};function nt(R,v){if(v.type===Xn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Fn||v.magFilter===Co||v.magFilter===Is||v.magFilter===wi||v.minFilter===Fn||v.minFilter===Co||v.minFilter===Is||v.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,g[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,g[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,g[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,E[v.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,E[v.minFilter]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,P[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Cn||v.minFilter!==Is&&v.minFilter!==wi||v.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function H(R,v){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",C));const at=v.source;let dt=m.get(at);dt===void 0&&(dt={},m.set(at,dt));const lt=N(v);if(lt!==R.__cacheKey){dt[lt]===void 0&&(dt[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),dt[lt].usedTimes++;const At=dt[R.__cacheKey];At!==void 0&&(dt[R.__cacheKey].usedTimes--,At.usedTimes===0&&S(v)),R.__cacheKey=lt,R.__webglTexture=dt[lt].texture}return W}function G(R,v,W){let at=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(at=i.TEXTURE_3D);const dt=H(R,v),lt=v.source;e.bindTexture(at,R.__webglTexture,i.TEXTURE0+W);const At=n.get(lt);if(lt.version!==At.__version||dt===!0){e.activeTexture(i.TEXTURE0+W);const yt=Te.getPrimaries(Te.workingColorSpace),Ct=v.colorSpace===si?null:Te.getPrimaries(v.colorSpace),Kt=v.colorSpace===si||yt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let Mt=M(v.image,!1,s.maxTextureSize);Mt=Vt(v,Mt);const Rt=o.convert(v.format,v.colorSpace),$t=o.convert(v.type);let kt=y(v.internalFormat,Rt,$t,v.colorSpace,v.isVideoTexture);nt(at,v);let Dt;const It=v.mipmaps,Ut=v.isVideoTexture!==!0,Yt=At.__version===void 0||dt===!0,K=lt.dataReady,U=F(v,Mt);if(v.isDepthTexture)kt=p(v.format===Qi,v.type),Yt&&(Ut?e.texStorage2D(i.TEXTURE_2D,1,kt,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,kt,Mt.width,Mt.height,0,Rt,$t,null));else if(v.isDataTexture)if(It.length>0){Ut&&Yt&&e.texStorage2D(i.TEXTURE_2D,U,kt,It[0].width,It[0].height);for(let k=0,it=It.length;k<it;k++)Dt=It[k],Ut?K&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,Dt.width,Dt.height,Rt,$t,Dt.data):e.texImage2D(i.TEXTURE_2D,k,kt,Dt.width,Dt.height,0,Rt,$t,Dt.data);v.generateMipmaps=!1}else Ut?(Yt&&e.texStorage2D(i.TEXTURE_2D,U,kt,Mt.width,Mt.height),K&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Rt,$t,Mt.data)):e.texImage2D(i.TEXTURE_2D,0,kt,Mt.width,Mt.height,0,Rt,$t,Mt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ut&&Yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,U,kt,It[0].width,It[0].height,Mt.depth);for(let k=0,it=It.length;k<it;k++)if(Dt=It[k],v.format!==Rn)if(Rt!==null)if(Ut){if(K)if(v.layerUpdates.size>0){const ht=cl(Dt.width,Dt.height,v.format,v.type);for(const _t of v.layerUpdates){const bt=Dt.data.subarray(_t*ht/Dt.data.BYTES_PER_ELEMENT,(_t+1)*ht/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,_t,Dt.width,Dt.height,1,Rt,bt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,Dt.width,Dt.height,Mt.depth,Rt,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,k,kt,Dt.width,Dt.height,Mt.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?K&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,Dt.width,Dt.height,Mt.depth,Rt,$t,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,k,kt,Dt.width,Dt.height,Mt.depth,0,Rt,$t,Dt.data)}else{Ut&&Yt&&e.texStorage2D(i.TEXTURE_2D,U,kt,It[0].width,It[0].height);for(let k=0,it=It.length;k<it;k++)Dt=It[k],v.format!==Rn?Rt!==null?Ut?K&&e.compressedTexSubImage2D(i.TEXTURE_2D,k,0,0,Dt.width,Dt.height,Rt,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,k,kt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?K&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,Dt.width,Dt.height,Rt,$t,Dt.data):e.texImage2D(i.TEXTURE_2D,k,kt,Dt.width,Dt.height,0,Rt,$t,Dt.data)}else if(v.isDataArrayTexture)if(Ut){if(Yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,U,kt,Mt.width,Mt.height,Mt.depth),K)if(v.layerUpdates.size>0){const k=cl(Mt.width,Mt.height,v.format,v.type);for(const it of v.layerUpdates){const ht=Mt.data.subarray(it*k/Mt.data.BYTES_PER_ELEMENT,(it+1)*k/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,Mt.width,Mt.height,1,Rt,$t,ht)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Rt,$t,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,Mt.width,Mt.height,Mt.depth,0,Rt,$t,Mt.data);else if(v.isData3DTexture)Ut?(Yt&&e.texStorage3D(i.TEXTURE_3D,U,kt,Mt.width,Mt.height,Mt.depth),K&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Rt,$t,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,kt,Mt.width,Mt.height,Mt.depth,0,Rt,$t,Mt.data);else if(v.isFramebufferTexture){if(Yt)if(Ut)e.texStorage2D(i.TEXTURE_2D,U,kt,Mt.width,Mt.height);else{let k=Mt.width,it=Mt.height;for(let ht=0;ht<U;ht++)e.texImage2D(i.TEXTURE_2D,ht,kt,k,it,0,Rt,$t,null),k>>=1,it>>=1}}else if(It.length>0){if(Ut&&Yt){const k=Tt(It[0]);e.texStorage2D(i.TEXTURE_2D,U,kt,k.width,k.height)}for(let k=0,it=It.length;k<it;k++)Dt=It[k],Ut?K&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,Rt,$t,Dt):e.texImage2D(i.TEXTURE_2D,k,kt,Rt,$t,Dt);v.generateMipmaps=!1}else if(Ut){if(Yt){const k=Tt(Mt);e.texStorage2D(i.TEXTURE_2D,U,kt,k.width,k.height)}K&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,$t,Mt)}else e.texImage2D(i.TEXTURE_2D,0,kt,Rt,$t,Mt);f(v)&&h(at),At.__version=lt.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function J(R,v,W){if(v.image.length!==6)return;const at=H(R,v),dt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);const lt=n.get(dt);if(dt.version!==lt.__version||at===!0){e.activeTexture(i.TEXTURE0+W);const At=Te.getPrimaries(Te.workingColorSpace),yt=v.colorSpace===si?null:Te.getPrimaries(v.colorSpace),Ct=v.colorSpace===si||At===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const Kt=v.isCompressedTexture||v.image[0].isCompressedTexture,Mt=v.image[0]&&v.image[0].isDataTexture,Rt=[];for(let it=0;it<6;it++)!Kt&&!Mt?Rt[it]=M(v.image[it],!0,s.maxCubemapSize):Rt[it]=Mt?v.image[it].image:v.image[it],Rt[it]=Vt(v,Rt[it]);const $t=Rt[0],kt=o.convert(v.format,v.colorSpace),Dt=o.convert(v.type),It=y(v.internalFormat,kt,Dt,v.colorSpace),Ut=v.isVideoTexture!==!0,Yt=lt.__version===void 0||at===!0,K=dt.dataReady;let U=F(v,$t);nt(i.TEXTURE_CUBE_MAP,v);let k;if(Kt){Ut&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,U,It,$t.width,$t.height);for(let it=0;it<6;it++){k=Rt[it].mipmaps;for(let ht=0;ht<k.length;ht++){const _t=k[ht];v.format!==Rn?kt!==null?Ut?K&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ht,0,0,_t.width,_t.height,kt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ht,It,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ht,0,0,_t.width,_t.height,kt,Dt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ht,It,_t.width,_t.height,0,kt,Dt,_t.data)}}}else{if(k=v.mipmaps,Ut&&Yt){k.length>0&&U++;const it=Tt(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,U,It,it.width,it.height)}for(let it=0;it<6;it++)if(Mt){Ut?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Rt[it].width,Rt[it].height,kt,Dt,Rt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,It,Rt[it].width,Rt[it].height,0,kt,Dt,Rt[it].data);for(let ht=0;ht<k.length;ht++){const bt=k[ht].image[it].image;Ut?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ht+1,0,0,bt.width,bt.height,kt,Dt,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ht+1,It,bt.width,bt.height,0,kt,Dt,bt.data)}}else{Ut?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,kt,Dt,Rt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,It,kt,Dt,Rt[it]);for(let ht=0;ht<k.length;ht++){const _t=k[ht];Ut?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ht+1,0,0,kt,Dt,_t.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ht+1,It,kt,Dt,_t.image[it])}}}f(v)&&h(i.TEXTURE_CUBE_MAP),lt.__version=dt.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function ut(R,v,W,at,dt,lt){const At=o.convert(W.format,W.colorSpace),yt=o.convert(W.type),Ct=y(W.internalFormat,At,yt,W.colorSpace),Kt=n.get(v),Mt=n.get(W);if(Mt.__renderTarget=v,!Kt.__hasExternalTextures){const Rt=Math.max(1,v.width>>lt),$t=Math.max(1,v.height>>lt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,lt,Ct,Rt,$t,v.depth,0,At,yt,null):e.texImage2D(dt,lt,Ct,Rt,$t,0,At,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Xt(v)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,dt,Mt.__webglTexture,0,Zt(v)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,dt,Mt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(R,v,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){const at=v.depthTexture,dt=at&&at.isDepthTexture?at.type:null,lt=p(v.stencilBuffer,dt),At=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=Zt(v);Xt(v)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,lt,v.width,v.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,lt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,lt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,R)}else{const at=v.textures;for(let dt=0;dt<at.length;dt++){const lt=at[dt],At=o.convert(lt.format,lt.colorSpace),yt=o.convert(lt.type),Ct=y(lt.internalFormat,At,yt,lt.colorSpace),Kt=Zt(v);W&&Xt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Ct,v.width,v.height):Xt(v)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,Ct,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(R,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const at=n.get(v.depthTexture);at.__renderTarget=v,(!at.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),O(v.depthTexture,0);const dt=at.__webglTexture,lt=Zt(v);if(v.depthTexture.format===qi)Xt(v)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(v.depthTexture.format===Qi)Xt(v)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function ft(R){const v=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){const at=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),at){const dt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,at.removeEventListener("dispose",dt)};at.addEventListener("dispose",dt),v.__depthDisposeCallback=dt}v.__boundDepthTexture=at}if(R.depthTexture&&!v.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Q(v.__webglFramebuffer,R)}else if(W){v.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[at]),v.__webglDepthbuffer[at]===void 0)v.__webglDepthbuffer[at]=i.createRenderbuffer(),j(v.__webglDepthbuffer[at],R,!1);else{const dt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),j(v.__webglDepthbuffer,R,!1);else{const at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(R,v,W){const at=n.get(R);v!==void 0&&ut(at.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ft(R)}function Nt(R){const v=R.texture,W=n.get(R),at=n.get(v);R.addEventListener("dispose",L);const dt=R.textures,lt=R.isWebGLCubeRenderTarget===!0,At=dt.length>1;if(At||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=v.version,a.memory.textures++),lt){W.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(v.mipmaps&&v.mipmaps.length>0){W.__webglFramebuffer[yt]=[];for(let Ct=0;Ct<v.mipmaps.length;Ct++)W.__webglFramebuffer[yt][Ct]=i.createFramebuffer()}else W.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){W.__webglFramebuffer=[];for(let yt=0;yt<v.mipmaps.length;yt++)W.__webglFramebuffer[yt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(At)for(let yt=0,Ct=dt.length;yt<Ct;yt++){const Kt=n.get(dt[yt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Xt(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let yt=0;yt<dt.length;yt++){const Ct=dt[yt];W.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[yt]);const Kt=o.convert(Ct.format,Ct.colorSpace),Mt=o.convert(Ct.type),Rt=y(Ct.internalFormat,Kt,Mt,Ct.colorSpace,R.isXRRenderTarget===!0),$t=Zt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,Rt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,W.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),j(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),nt(i.TEXTURE_CUBE_MAP,v);for(let yt=0;yt<6;yt++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ct=0;Ct<v.mipmaps.length;Ct++)ut(W.__webglFramebuffer[yt][Ct],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ct);else ut(W.__webglFramebuffer[yt],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);f(v)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let yt=0,Ct=dt.length;yt<Ct;yt++){const Kt=dt[yt],Mt=n.get(Kt);e.bindTexture(i.TEXTURE_2D,Mt.__webglTexture),nt(i.TEXTURE_2D,Kt),ut(W.__webglFramebuffer,R,Kt,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),f(Kt)&&h(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(yt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,at.__webglTexture),nt(yt,v),v.mipmaps&&v.mipmaps.length>0)for(let Ct=0;Ct<v.mipmaps.length;Ct++)ut(W.__webglFramebuffer[Ct],R,v,i.COLOR_ATTACHMENT0,yt,Ct);else ut(W.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,yt,0);f(v)&&h(yt),e.unbindTexture()}R.depthBuffer&&ft(R)}function zt(R){const v=R.textures;for(let W=0,at=v.length;W<at;W++){const dt=v[W];if(f(dt)){const lt=T(R),At=n.get(dt).__webglTexture;e.bindTexture(lt,At),h(lt),e.unbindTexture()}}}const te=[],$=[];function ie(R){if(R.samples>0){if(Xt(R)===!1){const v=R.textures,W=R.width,at=R.height;let dt=i.COLOR_BUFFER_BIT;const lt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(R),yt=v.length>1;if(yt)for(let Ct=0;Ct<v.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Ct=0;Ct<v.length;Ct++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Ct]);const Kt=n.get(v[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,W,at,0,0,W,at,dt,i.NEAREST),l===!0&&(te.length=0,$.length=0,te.push(i.COLOR_ATTACHMENT0+Ct),R.depthBuffer&&R.resolveDepthBuffer===!1&&(te.push(lt),$.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Ct=0;Ct<v.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,At.__webglColorRenderbuffer[Ct]);const Kt=n.get(v[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Zt(R){return Math.min(s.maxSamples,R.samples)}function Xt(R){const v=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function St(R){const v=a.render.frame;d.get(R)!==v&&(d.set(R,v),R.update())}function Vt(R,v){const W=R.colorSpace,at=R.format,dt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==es&&W!==si&&(Te.getTransfer(W)===Le?(at!==Rn||dt!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),v}function Tt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=V,this.setTexture2D=O,this.setTexture2DArray=q,this.setTexture3D=ot,this.setTextureCube=I,this.rebindTextures=pt,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Xt}function bm(i,t){function e(n,s=si){let o;const a=Te.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===Qr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ta)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vl)return i.BYTE;if(n===kl)return i.SHORT;if(n===bs)return i.UNSIGNED_SHORT;if(n===Jr)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===Ps)return i.HALF_FLOAT;if(n===Xl)return i.ALPHA;if(n===Yl)return i.RGB;if(n===Rn)return i.RGBA;if(n===ql)return i.LUMINANCE;if(n===Zl)return i.LUMINANCE_ALPHA;if(n===qi)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===$l)return i.RED;if(n===ea)return i.RED_INTEGER;if(n===Kl)return i.RG;if(n===na)return i.RG_INTEGER;if(n===ia)return i.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(a===Le)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ho)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ho)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yr||n===Sr||n===wr||n===Er)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===yr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Er)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tr||n===br||n===Ar)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Tr||n===br)return a===Le?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Ar)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rr||n===Cr||n===Pr||n===Lr||n===Dr||n===Ir||n===Ur||n===Nr||n===Fr||n===Or||n===zr||n===Br||n===Gr||n===Hr)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Rr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ir)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ur)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Or)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Br)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mo||n===Vr||n===kr)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===mo)return a===Le?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vr)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jl||n===Wr||n===Xr||n===Yr)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===mo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Wr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Am extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Pt extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Rm={type:"move"};class nr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const M of t.hand.values()){const f=e.getJointPose(M,n),h=this._getHandJoint(c,M);f!==null&&(h.matrix.fromArray(f.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=f.radius),h.visible=f!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],m=d.position.distanceTo(u.position),x=.02,_=.005;c.inputState.pinching&&m>x+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=x-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Rm)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Cm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pm=`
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

}`;class Lm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new tn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new li({vertexShader:Cm,fragmentShader:Pm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new X(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dm extends ns{constructor(t,e){super();const n=this;let s=null,o=1,a=null,r="local-floor",l=1,c=null,d=null,u=null,m=null,x=null,_=null;const M=new Lm,f=e.getContextAttributes();let h=null,T=null;const y=[],p=[],F=new he;let C=null;const L=new pn;L.viewport=new De;const A=new pn;A.viewport=new De;const S=[L,A],w=new Am;let D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let J=y[G];return J===void 0&&(J=new nr,y[G]=J),J.getTargetRaySpace()},this.getControllerGrip=function(G){let J=y[G];return J===void 0&&(J=new nr,y[G]=J),J.getGripSpace()},this.getHand=function(G){let J=y[G];return J===void 0&&(J=new nr,y[G]=J),J.getHandSpace()};function z(G){const J=p.indexOf(G.inputSource);if(J===-1)return;const ut=y[J];ut!==void 0&&(ut.update(G.inputSource,G.frame,c||a),ut.dispatchEvent({type:G.type,data:G.inputSource}))}function N(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",O);for(let G=0;G<y.length;G++){const J=p[G];J!==null&&(p[G]=null,y[G].disconnect(J))}D=null,V=null,M.reset(),t.setRenderTarget(h),x=null,m=null,u=null,s=null,T=null,H.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return m!==null?m:x},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(h=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",N),s.addEventListener("inputsourceschange",O),f.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0){const J={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),T=new Ti(x.framebufferWidth,x.framebufferHeight,{format:Rn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let J=null,ut=null,j=null;f.depth&&(j=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=f.stencil?Qi:qi,ut=f.stencil?Ji:Ei);const Q={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:o};u=new XRWebGLBinding(s,e),m=u.createProjectionLayer(Q),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),T=new Ti(m.textureWidth,m.textureHeight,{format:Rn,type:$n,depthTexture:new dc(m.textureWidth,m.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(r),H.setContext(s),H.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function O(G){for(let J=0;J<G.removed.length;J++){const ut=G.removed[J],j=p.indexOf(ut);j>=0&&(p[j]=null,y[j].disconnect(ut))}for(let J=0;J<G.added.length;J++){const ut=G.added[J];let j=p.indexOf(ut);if(j===-1){for(let ft=0;ft<y.length;ft++)if(ft>=p.length){p.push(ut),j=ft;break}else if(p[ft]===null){p[ft]=ut,j=ft;break}if(j===-1)break}const Q=y[j];Q&&Q.connect(ut)}}const q=new B,ot=new B;function I(G,J,ut){q.setFromMatrixPosition(J.matrixWorld),ot.setFromMatrixPosition(ut.matrixWorld);const j=q.distanceTo(ot),Q=J.projectionMatrix.elements,ft=ut.projectionMatrix.elements,pt=Q[14]/(Q[10]-1),Nt=Q[14]/(Q[10]+1),zt=(Q[9]+1)/Q[5],te=(Q[9]-1)/Q[5],$=(Q[8]-1)/Q[0],ie=(ft[8]+1)/ft[0],Zt=pt*$,Xt=pt*ie,St=j/(-$+ie),Vt=St*-$;if(J.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Vt),G.translateZ(St),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Q[10]===-1)G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Tt=pt+St,R=Nt+St,v=Zt-Vt,W=Xt+(j-Vt),at=zt*Nt/R*Tt,dt=te*Nt/R*Tt;G.projectionMatrix.makePerspective(v,W,at,dt,Tt,R),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function g(G,J){J===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(J.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let J=G.near,ut=G.far;M.texture!==null&&(M.depthNear>0&&(J=M.depthNear),M.depthFar>0&&(ut=M.depthFar)),w.near=A.near=L.near=J,w.far=A.far=L.far=ut,(D!==w.near||V!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),D=w.near,V=w.far),L.layers.mask=G.layers.mask|2,A.layers.mask=G.layers.mask|4,w.layers.mask=L.layers.mask|A.layers.mask;const j=G.parent,Q=w.cameras;g(w,j);for(let ft=0;ft<Q.length;ft++)g(Q[ft],j);Q.length===2?I(w,L,A):w.projectionMatrix.copy(L.projectionMatrix),E(G,w,j)};function E(G,J,ut){ut===null?G.matrix.copy(J.matrixWorld):(G.matrix.copy(ut.matrixWorld),G.matrix.invert(),G.matrix.multiply(J.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=As*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(m===null&&x===null))return l},this.setFoveation=function(G){l=G,m!==null&&(m.fixedFoveation=G),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=G)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(w)};let P=null;function nt(G,J){if(d=J.getViewerPose(c||a),_=J,d!==null){const ut=d.views;x!==null&&(t.setRenderTargetFramebuffer(T,x.framebuffer),t.setRenderTarget(T));let j=!1;ut.length!==w.cameras.length&&(w.cameras.length=0,j=!0);for(let ft=0;ft<ut.length;ft++){const pt=ut[ft];let Nt=null;if(x!==null)Nt=x.getViewport(pt);else{const te=u.getViewSubImage(m,pt);Nt=te.viewport,ft===0&&(t.setRenderTargetTextures(T,te.colorTexture,m.ignoreDepthValues?void 0:te.depthStencilTexture),t.setRenderTarget(T))}let zt=S[ft];zt===void 0&&(zt=new pn,zt.layers.enable(ft),zt.viewport=new De,S[ft]=zt),zt.matrix.fromArray(pt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(pt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),ft===0&&(w.matrix.copy(zt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),j===!0&&w.cameras.push(zt)}const Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")){const ft=u.getDepthInformation(ut[0]);ft&&ft.isValid&&ft.texture&&M.init(t,ft,s.renderState)}}for(let ut=0;ut<y.length;ut++){const j=p[ut],Q=y[ut];j!==null&&Q!==void 0&&Q.update(j,J,c||a)}P&&P(G,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),_=null}const H=new cc;H.setAnimationLoop(nt),this.setAnimationLoop=function(G){P=G},this.dispose=function(){}}}const mi=new On,Im=new Ne;function Um(i,t){function e(f,h){f.matrixAutoUpdate===!0&&f.updateMatrix(),h.value.copy(f.matrix)}function n(f,h){h.color.getRGB(f.fogColor.value,rc(i)),h.isFog?(f.fogNear.value=h.near,f.fogFar.value=h.far):h.isFogExp2&&(f.fogDensity.value=h.density)}function s(f,h,T,y,p){h.isMeshBasicMaterial||h.isMeshLambertMaterial?o(f,h):h.isMeshToonMaterial?(o(f,h),u(f,h)):h.isMeshPhongMaterial?(o(f,h),d(f,h)):h.isMeshStandardMaterial?(o(f,h),m(f,h),h.isMeshPhysicalMaterial&&x(f,h,p)):h.isMeshMatcapMaterial?(o(f,h),_(f,h)):h.isMeshDepthMaterial?o(f,h):h.isMeshDistanceMaterial?(o(f,h),M(f,h)):h.isMeshNormalMaterial?o(f,h):h.isLineBasicMaterial?(a(f,h),h.isLineDashedMaterial&&r(f,h)):h.isPointsMaterial?l(f,h,T,y):h.isSpriteMaterial?c(f,h):h.isShadowMaterial?(f.color.value.copy(h.color),f.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function o(f,h){f.opacity.value=h.opacity,h.color&&f.diffuse.value.copy(h.color),h.emissive&&f.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(f.map.value=h.map,e(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.bumpMap&&(f.bumpMap.value=h.bumpMap,e(h.bumpMap,f.bumpMapTransform),f.bumpScale.value=h.bumpScale,h.side===rn&&(f.bumpScale.value*=-1)),h.normalMap&&(f.normalMap.value=h.normalMap,e(h.normalMap,f.normalMapTransform),f.normalScale.value.copy(h.normalScale),h.side===rn&&f.normalScale.value.negate()),h.displacementMap&&(f.displacementMap.value=h.displacementMap,e(h.displacementMap,f.displacementMapTransform),f.displacementScale.value=h.displacementScale,f.displacementBias.value=h.displacementBias),h.emissiveMap&&(f.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,f.emissiveMapTransform)),h.specularMap&&(f.specularMap.value=h.specularMap,e(h.specularMap,f.specularMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest);const T=t.get(h),y=T.envMap,p=T.envMapRotation;y&&(f.envMap.value=y,mi.copy(p),mi.x*=-1,mi.y*=-1,mi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),f.envMapRotation.value.setFromMatrix4(Im.makeRotationFromEuler(mi)),f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=h.reflectivity,f.ior.value=h.ior,f.refractionRatio.value=h.refractionRatio),h.lightMap&&(f.lightMap.value=h.lightMap,f.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,f.lightMapTransform)),h.aoMap&&(f.aoMap.value=h.aoMap,f.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,f.aoMapTransform))}function a(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,h.map&&(f.map.value=h.map,e(h.map,f.mapTransform))}function r(f,h){f.dashSize.value=h.dashSize,f.totalSize.value=h.dashSize+h.gapSize,f.scale.value=h.scale}function l(f,h,T,y){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.size.value=h.size*T,f.scale.value=y*.5,h.map&&(f.map.value=h.map,e(h.map,f.uvTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function c(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.rotation.value=h.rotation,h.map&&(f.map.value=h.map,e(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function d(f,h){f.specular.value.copy(h.specular),f.shininess.value=Math.max(h.shininess,1e-4)}function u(f,h){h.gradientMap&&(f.gradientMap.value=h.gradientMap)}function m(f,h){f.metalness.value=h.metalness,h.metalnessMap&&(f.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,f.metalnessMapTransform)),f.roughness.value=h.roughness,h.roughnessMap&&(f.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,f.roughnessMapTransform)),h.envMap&&(f.envMapIntensity.value=h.envMapIntensity)}function x(f,h,T){f.ior.value=h.ior,h.sheen>0&&(f.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),f.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(f.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,f.sheenColorMapTransform)),h.sheenRoughnessMap&&(f.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,f.sheenRoughnessMapTransform))),h.clearcoat>0&&(f.clearcoat.value=h.clearcoat,f.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(f.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,f.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(f.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===rn&&f.clearcoatNormalScale.value.negate())),h.dispersion>0&&(f.dispersion.value=h.dispersion),h.iridescence>0&&(f.iridescence.value=h.iridescence,f.iridescenceIOR.value=h.iridescenceIOR,f.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(f.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,f.iridescenceMapTransform)),h.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),h.transmission>0&&(f.transmission.value=h.transmission,f.transmissionSamplerMap.value=T.texture,f.transmissionSamplerSize.value.set(T.width,T.height),h.transmissionMap&&(f.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,f.transmissionMapTransform)),f.thickness.value=h.thickness,h.thicknessMap&&(f.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=h.attenuationDistance,f.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(f.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(f.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=h.specularIntensity,f.specularColor.value.copy(h.specularColor),h.specularColorMap&&(f.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,f.specularColorMapTransform)),h.specularIntensityMap&&(f.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,h){h.matcap&&(f.matcap.value=h.matcap)}function M(f,h){const T=t.get(h).light;f.referencePosition.value.setFromMatrixPosition(T.matrixWorld),f.nearDistance.value=T.shadow.camera.near,f.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Nm(i,t,e,n){let s={},o={},a=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,y){const p=y.program;n.uniformBlockBinding(T,p)}function c(T,y){let p=s[T.id];p===void 0&&(_(T),p=d(T),s[T.id]=p,T.addEventListener("dispose",f));const F=y.program;n.updateUBOMapping(T,F);const C=t.render.frame;o[T.id]!==C&&(m(T),o[T.id]=C)}function d(T){const y=u();T.__bindingPointIndex=y;const p=i.createBuffer(),F=T.__size,C=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,p),i.bufferData(i.UNIFORM_BUFFER,F,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,p),p}function u(){for(let T=0;T<r;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(T){const y=s[T.id],p=T.uniforms,F=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,L=p.length;C<L;C++){const A=Array.isArray(p[C])?p[C]:[p[C]];for(let S=0,w=A.length;S<w;S++){const D=A[S];if(x(D,C,S,F)===!0){const V=D.__offset,z=Array.isArray(D.value)?D.value:[D.value];let N=0;for(let O=0;O<z.length;O++){const q=z[O],ot=M(q);typeof q=="number"||typeof q=="boolean"?(D.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,V+N,D.__data)):q.isMatrix3?(D.__data[0]=q.elements[0],D.__data[1]=q.elements[1],D.__data[2]=q.elements[2],D.__data[3]=0,D.__data[4]=q.elements[3],D.__data[5]=q.elements[4],D.__data[6]=q.elements[5],D.__data[7]=0,D.__data[8]=q.elements[6],D.__data[9]=q.elements[7],D.__data[10]=q.elements[8],D.__data[11]=0):(q.toArray(D.__data,N),N+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function x(T,y,p,F){const C=T.value,L=y+"_"+p;if(F[L]===void 0)return typeof C=="number"||typeof C=="boolean"?F[L]=C:F[L]=C.clone(),!0;{const A=F[L];if(typeof C=="number"||typeof C=="boolean"){if(A!==C)return F[L]=C,!0}else if(A.equals(C)===!1)return A.copy(C),!0}return!1}function _(T){const y=T.uniforms;let p=0;const F=16;for(let L=0,A=y.length;L<A;L++){const S=Array.isArray(y[L])?y[L]:[y[L]];for(let w=0,D=S.length;w<D;w++){const V=S[w],z=Array.isArray(V.value)?V.value:[V.value];for(let N=0,O=z.length;N<O;N++){const q=z[N],ot=M(q),I=p%F,g=I%ot.boundary,E=I+g;p+=g,E!==0&&F-E<ot.storage&&(p+=F-E),V.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=p,p+=ot.storage}}}const C=p%F;return C>0&&(p+=F-C),T.__size=p,T.__cache={},this}function M(T){const y={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(y.boundary=4,y.storage=4):T.isVector2?(y.boundary=8,y.storage=8):T.isVector3||T.isColor?(y.boundary=16,y.storage=12):T.isVector4?(y.boundary=16,y.storage=16):T.isMatrix3?(y.boundary=48,y.storage=48):T.isMatrix4?(y.boundary=64,y.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),y}function f(T){const y=T.target;y.removeEventListener("dispose",f);const p=a.indexOf(y.__bindingPointIndex);a.splice(p,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete o[y.id]}function h(){for(const T in s)i.deleteBuffer(s[T]);a=[],s={},o={}}return{bind:l,update:c,dispose:h}}class Fm{constructor(t={}){const{canvas:e=wh(),context:n=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;const _=new Uint32Array(4),M=new Int32Array(4);let f=null,h=null;const T=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=ri,this.toneMappingExposure=1;const p=this;let F=!1,C=0,L=0,A=null,S=-1,w=null;const D=new De,V=new De;let z=null;const N=new ye(0);let O=0,q=e.width,ot=e.height,I=1,g=null,E=null;const P=new De(0,0,q,ot),nt=new De(0,0,q,ot);let H=!1;const G=new aa;let J=!1,ut=!1;const j=new Ne,Q=new Ne,ft=new B,pt=new De,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function te(){return A===null?I:1}let $=n;function ie(b,Y){return e.getContext(b,Y)}try{const b={alpha:!0,depth:s,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${jr}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",_t,!1),$===null){const Y="webgl2";if($=ie(Y,b),$===null)throw ie(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Zt,Xt,St,Vt,Tt,R,v,W,at,dt,lt,At,yt,Ct,Kt,Mt,Rt,$t,kt,Dt,It,Ut,Yt,K;function U(){Zt=new Hf($),Zt.init(),Ut=new bm($,Zt),Xt=new Nf($,Zt,t,Ut),St=new wm($,Zt),Xt.reverseDepthBuffer&&m&&St.buffers.depth.setReversed(!0),Vt=new Wf($),Tt=new lm,R=new Tm($,Zt,St,Tt,Xt,Ut,Vt),v=new Of(p),W=new Gf(p),at=new Kh($),Yt=new If($,at),dt=new Vf($,at,Vt,Yt),lt=new Yf($,dt,at,Vt),kt=new Xf($,Xt,R),Mt=new Ff(Tt),At=new am(p,v,W,Zt,Xt,Yt,Mt),yt=new Um(p,Tt),Ct=new hm,Kt=new gm(Zt),$t=new Df(p,v,W,St,lt,x,l),Rt=new ym(p,lt,Xt),K=new Nm($,Vt,Xt,St),Dt=new Uf($,Zt,Vt),It=new kf($,Zt,Vt),Vt.programs=At.programs,p.capabilities=Xt,p.extensions=Zt,p.properties=Tt,p.renderLists=Ct,p.shadowMap=Rt,p.state=St,p.info=Vt}U();const k=new Dm(p,$);this.xr=k,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){const b=Zt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Zt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(b){b!==void 0&&(I=b,this.setSize(q,ot,!1))},this.getSize=function(b){return b.set(q,ot)},this.setSize=function(b,Y,rt=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,ot=Y,e.width=Math.floor(b*I),e.height=Math.floor(Y*I),rt===!0&&(e.style.width=b+"px",e.style.height=Y+"px"),this.setViewport(0,0,b,Y)},this.getDrawingBufferSize=function(b){return b.set(q*I,ot*I).floor()},this.setDrawingBufferSize=function(b,Y,rt){q=b,ot=Y,I=rt,e.width=Math.floor(b*rt),e.height=Math.floor(Y*rt),this.setViewport(0,0,b,Y)},this.getCurrentViewport=function(b){return b.copy(D)},this.getViewport=function(b){return b.copy(P)},this.setViewport=function(b,Y,rt,et){b.isVector4?P.set(b.x,b.y,b.z,b.w):P.set(b,Y,rt,et),St.viewport(D.copy(P).multiplyScalar(I).round())},this.getScissor=function(b){return b.copy(nt)},this.setScissor=function(b,Y,rt,et){b.isVector4?nt.set(b.x,b.y,b.z,b.w):nt.set(b,Y,rt,et),St.scissor(V.copy(nt).multiplyScalar(I).round())},this.getScissorTest=function(){return H},this.setScissorTest=function(b){St.setScissorTest(H=b)},this.setOpaqueSort=function(b){g=b},this.setTransparentSort=function(b){E=b},this.getClearColor=function(b){return b.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor.apply($t,arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha.apply($t,arguments)},this.clear=function(b=!0,Y=!0,rt=!0){let et=0;if(b){let tt=!1;if(A!==null){const wt=A.texture.format;tt=wt===ia||wt===na||wt===ea}if(tt){const wt=A.texture.type,Et=wt===$n||wt===Ei||wt===bs||wt===Ji||wt===Qr||wt===ta,Wt=$t.getClearColor(),Ht=$t.getClearAlpha(),Jt=Wt.r,ne=Wt.g,Gt=Wt.b;Et?(_[0]=Jt,_[1]=ne,_[2]=Gt,_[3]=Ht,$.clearBufferuiv($.COLOR,0,_)):(M[0]=Jt,M[1]=ne,M[2]=Gt,M[3]=Ht,$.clearBufferiv($.COLOR,0,M))}else et|=$.COLOR_BUFFER_BIT}Y&&(et|=$.DEPTH_BUFFER_BIT),rt&&(et|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Ct.dispose(),Kt.dispose(),Tt.dispose(),v.dispose(),W.dispose(),lt.dispose(),Yt.dispose(),K.dispose(),At.dispose(),k.dispose(),k.removeEventListener("sessionstart",qt),k.removeEventListener("sessionend",Lt),re.stop()};function it(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const b=Vt.autoReset,Y=Rt.enabled,rt=Rt.autoUpdate,et=Rt.needsUpdate,tt=Rt.type;U(),Vt.autoReset=b,Rt.enabled=Y,Rt.autoUpdate=rt,Rt.needsUpdate=et,Rt.type=tt}function _t(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function bt(b){const Y=b.target;Y.removeEventListener("dispose",bt),Z(Y)}function Z(b){xt(b),Tt.remove(b)}function xt(b){const Y=Tt.get(b).programs;Y!==void 0&&(Y.forEach(function(rt){At.releaseProgram(rt)}),b.isShaderMaterial&&At.releaseShaderCache(b))}this.renderBufferDirect=function(b,Y,rt,et,tt,wt){Y===null&&(Y=Nt);const Et=tt.isMesh&&tt.matrixWorld.determinant()<0,Wt=fe(b,Y,rt,et,tt);St.setMaterial(et,Et);let Ht=rt.index,Jt=1;if(et.wireframe===!0){if(Ht=dt.getWireframeAttribute(rt),Ht===void 0)return;Jt=2}const ne=rt.drawRange,Gt=rt.attributes.position;let de=ne.start*Jt,Re=(ne.start+ne.count)*Jt;wt!==null&&(de=Math.max(de,wt.start*Jt),Re=Math.min(Re,(wt.start+wt.count)*Jt)),Ht!==null?(de=Math.max(de,0),Re=Math.min(Re,Ht.count)):Gt!=null&&(de=Math.max(de,0),Re=Math.min(Re,Gt.count));const Ae=Re-de;if(Ae<0||Ae===1/0)return;Yt.setup(tt,et,Wt,rt,Ht);let je,be=Dt;if(Ht!==null&&(je=at.get(Ht),be=It,be.setIndex(je)),tt.isMesh)et.wireframe===!0?(St.setLineWidth(et.wireframeLinewidth*te()),be.setMode($.LINES)):be.setMode($.TRIANGLES);else if(tt.isLine){let Qt=et.linewidth;Qt===void 0&&(Qt=1),St.setLineWidth(Qt*te()),tt.isLineSegments?be.setMode($.LINES):tt.isLineLoop?be.setMode($.LINE_LOOP):be.setMode($.LINE_STRIP)}else tt.isPoints?be.setMode($.POINTS):tt.isSprite&&be.setMode($.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)be.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))be.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const Qt=tt._multiDrawStarts,ln=tt._multiDrawCounts,_e=tt._multiDrawCount,hn=Ht?at.get(Ht).bytesPerElement:1,Ze=Tt.get(et).currentProgram.getUniforms();for(let He=0;He<_e;He++)Ze.setValue($,"_gl_DrawID",He),be.render(Qt[He]/hn,ln[He])}else if(tt.isInstancedMesh)be.renderInstances(de,Ae,tt.count);else if(rt.isInstancedBufferGeometry){const Qt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,ln=Math.min(rt.instanceCount,Qt);be.renderInstances(de,Ae,ln)}else be.render(de,Ae)};function mt(b,Y,rt){b.transparent===!0&&b.side===Ce&&b.forceSinglePass===!1?(b.side=rn,b.needsUpdate=!0,oe(b,Y,rt),b.side=ai,b.needsUpdate=!0,oe(b,Y,rt),b.side=Ce):oe(b,Y,rt)}this.compile=function(b,Y,rt=null){rt===null&&(rt=b),h=Kt.get(rt),h.init(Y),y.push(h),rt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Y.layers)&&(h.pushLight(tt),tt.castShadow&&h.pushShadow(tt))}),b!==rt&&b.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Y.layers)&&(h.pushLight(tt),tt.castShadow&&h.pushShadow(tt))}),h.setupLights();const et=new Set;return b.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const wt=tt.material;if(wt)if(Array.isArray(wt))for(let Et=0;Et<wt.length;Et++){const Wt=wt[Et];mt(Wt,rt,tt),et.add(Wt)}else mt(wt,rt,tt),et.add(wt)}),y.pop(),h=null,et},this.compileAsync=function(b,Y,rt=null){const et=this.compile(b,Y,rt);return new Promise(tt=>{function wt(){if(et.forEach(function(Et){Tt.get(Et).currentProgram.isReady()&&et.delete(Et)}),et.size===0){tt(b);return}setTimeout(wt,10)}Zt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let vt=null;function ct(b){vt&&vt(b)}function qt(){re.stop()}function Lt(){re.start()}const re=new cc;re.setAnimationLoop(ct),typeof self<"u"&&re.setContext(self),this.setAnimationLoop=function(b){vt=b,k.setAnimationLoop(b),b===null?re.stop():re.start()},k.addEventListener("sessionstart",qt),k.addEventListener("sessionend",Lt),this.render=function(b,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(Y),Y=k.getCamera()),b.isScene===!0&&b.onBeforeRender(p,b,Y,A),h=Kt.get(b,y.length),h.init(Y),y.push(h),Q.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G.setFromProjectionMatrix(Q),ut=this.localClippingEnabled,J=Mt.init(this.clippingPlanes,ut),f=Ct.get(b,T.length),f.init(),T.push(f),k.enabled===!0&&k.isPresenting===!0){const wt=p.xr.getDepthSensingMesh();wt!==null&&ae(wt,Y,-1/0,p.sortObjects)}ae(b,Y,0,p.sortObjects),f.finish(),p.sortObjects===!0&&f.sort(g,E),zt=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,zt&&$t.addToRenderList(f,b),this.info.render.frame++,J===!0&&Mt.beginShadows();const rt=h.state.shadowsArray;Rt.render(rt,b,Y),J===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=f.opaque,tt=f.transmissive;if(h.setupLights(),Y.isArrayCamera){const wt=Y.cameras;if(tt.length>0)for(let Et=0,Wt=wt.length;Et<Wt;Et++){const Ht=wt[Et];se(et,tt,b,Ht)}zt&&$t.render(b);for(let Et=0,Wt=wt.length;Et<Wt;Et++){const Ht=wt[Et];Se(f,b,Ht,Ht.viewport)}}else tt.length>0&&se(et,tt,b,Y),zt&&$t.render(b),Se(f,b,Y);A!==null&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),b.isScene===!0&&b.onAfterRender(p,b,Y),Yt.resetDefaultState(),S=-1,w=null,y.pop(),y.length>0?(h=y[y.length-1],J===!0&&Mt.setGlobalState(p.clippingPlanes,h.state.camera)):h=null,T.pop(),T.length>0?f=T[T.length-1]:f=null};function ae(b,Y,rt,et){if(b.visible===!1)return;if(b.layers.test(Y.layers)){if(b.isGroup)rt=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(Y);else if(b.isLight)h.pushLight(b),b.castShadow&&h.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||G.intersectsSprite(b)){et&&pt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Q);const Et=lt.update(b),Wt=b.material;Wt.visible&&f.push(b,Et,Wt,rt,pt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||G.intersectsObject(b))){const Et=lt.update(b),Wt=b.material;if(et&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),pt.copy(b.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),pt.copy(Et.boundingSphere.center)),pt.applyMatrix4(b.matrixWorld).applyMatrix4(Q)),Array.isArray(Wt)){const Ht=Et.groups;for(let Jt=0,ne=Ht.length;Jt<ne;Jt++){const Gt=Ht[Jt],de=Wt[Gt.materialIndex];de&&de.visible&&f.push(b,Et,de,rt,pt.z,Gt)}}else Wt.visible&&f.push(b,Et,Wt,rt,pt.z,null)}}const wt=b.children;for(let Et=0,Wt=wt.length;Et<Wt;Et++)ae(wt[Et],Y,rt,et)}function Se(b,Y,rt,et){const tt=b.opaque,wt=b.transmissive,Et=b.transparent;h.setupLightsView(rt),J===!0&&Mt.setGlobalState(p.clippingPlanes,rt),et&&St.viewport(D.copy(et)),tt.length>0&&ue(tt,Y,rt),wt.length>0&&ue(wt,Y,rt),Et.length>0&&ue(Et,Y,rt),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function se(b,Y,rt,et){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[et.id]===void 0&&(h.state.transmissionRenderTarget[et.id]=new Ti(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?Ps:$n,minFilter:wi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));const wt=h.state.transmissionRenderTarget[et.id],Et=et.viewport||D;wt.setSize(Et.z,Et.w);const Wt=p.getRenderTarget();p.setRenderTarget(wt),p.getClearColor(N),O=p.getClearAlpha(),O<1&&p.setClearColor(16777215,.5),p.clear(),zt&&$t.render(rt);const Ht=p.toneMapping;p.toneMapping=ri;const Jt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),h.setupLightsView(et),J===!0&&Mt.setGlobalState(p.clippingPlanes,et),ue(b,rt,et),R.updateMultisampleRenderTarget(wt),R.updateRenderTargetMipmap(wt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Gt=0,de=Y.length;Gt<de;Gt++){const Re=Y[Gt],Ae=Re.object,je=Re.geometry,be=Re.material,Qt=Re.group;if(be.side===Ce&&Ae.layers.test(et.layers)){const ln=be.side;be.side=rn,be.needsUpdate=!0,me(Ae,rt,et,je,be,Qt),be.side=ln,be.needsUpdate=!0,ne=!0}}ne===!0&&(R.updateMultisampleRenderTarget(wt),R.updateRenderTargetMipmap(wt))}p.setRenderTarget(Wt),p.setClearColor(N,O),Jt!==void 0&&(et.viewport=Jt),p.toneMapping=Ht}function ue(b,Y,rt){const et=Y.isScene===!0?Y.overrideMaterial:null;for(let tt=0,wt=b.length;tt<wt;tt++){const Et=b[tt],Wt=Et.object,Ht=Et.geometry,Jt=et===null?Et.material:et,ne=Et.group;Wt.layers.test(rt.layers)&&me(Wt,Y,rt,Ht,Jt,ne)}}function me(b,Y,rt,et,tt,wt){b.onBeforeRender(p,Y,rt,et,tt,wt),b.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),tt.onBeforeRender(p,Y,rt,et,b,wt),tt.transparent===!0&&tt.side===Ce&&tt.forceSinglePass===!1?(tt.side=rn,tt.needsUpdate=!0,p.renderBufferDirect(rt,Y,et,tt,b,wt),tt.side=ai,tt.needsUpdate=!0,p.renderBufferDirect(rt,Y,et,tt,b,wt),tt.side=Ce):p.renderBufferDirect(rt,Y,et,tt,b,wt),b.onAfterRender(p,Y,rt,et,tt,wt)}function oe(b,Y,rt){Y.isScene!==!0&&(Y=Nt);const et=Tt.get(b),tt=h.state.lights,wt=h.state.shadowsArray,Et=tt.state.version,Wt=At.getParameters(b,tt.state,wt,Y,rt),Ht=At.getProgramCacheKey(Wt);let Jt=et.programs;et.environment=b.isMeshStandardMaterial?Y.environment:null,et.fog=Y.fog,et.envMap=(b.isMeshStandardMaterial?W:v).get(b.envMap||et.environment),et.envMapRotation=et.environment!==null&&b.envMap===null?Y.environmentRotation:b.envMapRotation,Jt===void 0&&(b.addEventListener("dispose",bt),Jt=new Map,et.programs=Jt);let ne=Jt.get(Ht);if(ne!==void 0){if(et.currentProgram===ne&&et.lightsStateVersion===Et)return le(b,Wt),ne}else Wt.uniforms=At.getUniforms(b),b.onBeforeCompile(Wt,p),ne=At.acquireProgram(Wt,Ht),Jt.set(Ht,ne),et.uniforms=Wt.uniforms;const Gt=et.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Gt.clippingPlanes=Mt.uniform),le(b,Wt),et.needsLights=jt(b),et.lightsStateVersion=Et,et.needsLights&&(Gt.ambientLightColor.value=tt.state.ambient,Gt.lightProbe.value=tt.state.probe,Gt.directionalLights.value=tt.state.directional,Gt.directionalLightShadows.value=tt.state.directionalShadow,Gt.spotLights.value=tt.state.spot,Gt.spotLightShadows.value=tt.state.spotShadow,Gt.rectAreaLights.value=tt.state.rectArea,Gt.ltc_1.value=tt.state.rectAreaLTC1,Gt.ltc_2.value=tt.state.rectAreaLTC2,Gt.pointLights.value=tt.state.point,Gt.pointLightShadows.value=tt.state.pointShadow,Gt.hemisphereLights.value=tt.state.hemi,Gt.directionalShadowMap.value=tt.state.directionalShadowMap,Gt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Gt.spotShadowMap.value=tt.state.spotShadowMap,Gt.spotLightMatrix.value=tt.state.spotLightMatrix,Gt.spotLightMap.value=tt.state.spotLightMap,Gt.pointShadowMap.value=tt.state.pointShadowMap,Gt.pointShadowMatrix.value=tt.state.pointShadowMatrix),et.currentProgram=ne,et.uniformsList=null,ne}function Ee(b){if(b.uniformsList===null){const Y=b.currentProgram.getUniforms();b.uniformsList=go.seqWithValue(Y.seq,b.uniforms)}return b.uniformsList}function le(b,Y){const rt=Tt.get(b);rt.outputColorSpace=Y.outputColorSpace,rt.batching=Y.batching,rt.batchingColor=Y.batchingColor,rt.instancing=Y.instancing,rt.instancingColor=Y.instancingColor,rt.instancingMorph=Y.instancingMorph,rt.skinning=Y.skinning,rt.morphTargets=Y.morphTargets,rt.morphNormals=Y.morphNormals,rt.morphColors=Y.morphColors,rt.morphTargetsCount=Y.morphTargetsCount,rt.numClippingPlanes=Y.numClippingPlanes,rt.numIntersection=Y.numClipIntersection,rt.vertexAlphas=Y.vertexAlphas,rt.vertexTangents=Y.vertexTangents,rt.toneMapping=Y.toneMapping}function fe(b,Y,rt,et,tt){Y.isScene!==!0&&(Y=Nt),R.resetTextureUnits();const wt=Y.fog,Et=et.isMeshStandardMaterial?Y.environment:null,Wt=A===null?p.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:es,Ht=(et.isMeshStandardMaterial?W:v).get(et.envMap||Et),Jt=et.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ne=!!rt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Gt=!!rt.morphAttributes.position,de=!!rt.morphAttributes.normal,Re=!!rt.morphAttributes.color;let Ae=ri;et.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ae=p.toneMapping);const je=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,be=je!==void 0?je.length:0,Qt=Tt.get(et),ln=h.state.lights;if(J===!0&&(ut===!0||b!==w)){const we=b===w&&et.id===S;Mt.setState(et,b,we)}let _e=!1;et.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==ln.state.version||Qt.outputColorSpace!==Wt||tt.isBatchedMesh&&Qt.batching===!1||!tt.isBatchedMesh&&Qt.batching===!0||tt.isBatchedMesh&&Qt.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Qt.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Qt.instancing===!1||!tt.isInstancedMesh&&Qt.instancing===!0||tt.isSkinnedMesh&&Qt.skinning===!1||!tt.isSkinnedMesh&&Qt.skinning===!0||tt.isInstancedMesh&&Qt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Qt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Qt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Qt.instancingMorph===!1&&tt.morphTexture!==null||Qt.envMap!==Ht||et.fog===!0&&Qt.fog!==wt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==Mt.numPlanes||Qt.numIntersection!==Mt.numIntersection)||Qt.vertexAlphas!==Jt||Qt.vertexTangents!==ne||Qt.morphTargets!==Gt||Qt.morphNormals!==de||Qt.morphColors!==Re||Qt.toneMapping!==Ae||Qt.morphTargetsCount!==be)&&(_e=!0):(_e=!0,Qt.__version=et.version);let hn=Qt.currentProgram;_e===!0&&(hn=oe(et,Y,tt));let Ze=!1,He=!1,ci=!1;const Ie=hn.getUniforms(),gn=Qt.uniforms;if(St.useProgram(hn.program)&&(Ze=!0,He=!0,ci=!0),et.id!==S&&(S=et.id,He=!0),Ze||w!==b){St.buffers.depth.getReversed()?(j.copy(b.projectionMatrix),Th(j),bh(j),Ie.setValue($,"projectionMatrix",j)):Ie.setValue($,"projectionMatrix",b.projectionMatrix),Ie.setValue($,"viewMatrix",b.matrixWorldInverse);const $e=Ie.map.cameraPosition;$e!==void 0&&$e.setValue($,ft.setFromMatrixPosition(b.matrixWorld)),Xt.logarithmicDepthBuffer&&Ie.setValue($,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Ie.setValue($,"isOrthographic",b.isOrthographicCamera===!0),w!==b&&(w=b,He=!0,ci=!0)}if(tt.isSkinnedMesh){Ie.setOptional($,tt,"bindMatrix"),Ie.setOptional($,tt,"bindMatrixInverse");const we=tt.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),Ie.setValue($,"boneTexture",we.boneTexture,R))}tt.isBatchedMesh&&(Ie.setOptional($,tt,"batchingTexture"),Ie.setValue($,"batchingTexture",tt._matricesTexture,R),Ie.setOptional($,tt,"batchingIdTexture"),Ie.setValue($,"batchingIdTexture",tt._indirectTexture,R),Ie.setOptional($,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Ie.setValue($,"batchingColorTexture",tt._colorsTexture,R));const Dn=rt.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&kt.update(tt,rt,hn),(He||Qt.receiveShadow!==tt.receiveShadow)&&(Qt.receiveShadow=tt.receiveShadow,Ie.setValue($,"receiveShadow",tt.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(gn.envMap.value=Ht,gn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&Y.environment!==null&&(gn.envMapIntensity.value=Y.environmentIntensity),He&&(Ie.setValue($,"toneMappingExposure",p.toneMappingExposure),Qt.needsLights&&gt(gn,ci),wt&&et.fog===!0&&yt.refreshFogUniforms(gn,wt),yt.refreshMaterialUniforms(gn,et,I,ot,h.state.transmissionRenderTarget[b.id]),go.upload($,Ee(Qt),gn,R)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(go.upload($,Ee(Qt),gn,R),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Ie.setValue($,"center",tt.center),Ie.setValue($,"modelViewMatrix",tt.modelViewMatrix),Ie.setValue($,"normalMatrix",tt.normalMatrix),Ie.setValue($,"modelMatrix",tt.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const we=et.uniformsGroups;for(let $e=0,en=we.length;$e<en;$e++){const Ds=we[$e];K.update(Ds,hn),K.bind(Ds,hn)}}return hn}function gt(b,Y){b.ambientLightColor.needsUpdate=Y,b.lightProbe.needsUpdate=Y,b.directionalLights.needsUpdate=Y,b.directionalLightShadows.needsUpdate=Y,b.pointLights.needsUpdate=Y,b.pointLightShadows.needsUpdate=Y,b.spotLights.needsUpdate=Y,b.spotLightShadows.needsUpdate=Y,b.rectAreaLights.needsUpdate=Y,b.hemisphereLights.needsUpdate=Y}function jt(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(b,Y,rt){Tt.get(b.texture).__webglTexture=Y,Tt.get(b.depthTexture).__webglTexture=rt;const et=Tt.get(b);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=rt===void 0,et.__autoAllocateDepthBuffer||Zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,Y){const rt=Tt.get(b);rt.__webglFramebuffer=Y,rt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(b,Y=0,rt=0){A=b,C=Y,L=rt;let et=!0,tt=null,wt=!1,Et=!1;if(b){const Ht=Tt.get(b);if(Ht.__useDefaultFramebuffer!==void 0)St.bindFramebuffer($.FRAMEBUFFER,null),et=!1;else if(Ht.__webglFramebuffer===void 0)R.setupRenderTarget(b);else if(Ht.__hasExternalTextures)R.rebindTextures(b,Tt.get(b.texture).__webglTexture,Tt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Gt=b.depthTexture;if(Ht.__boundDepthTexture!==Gt){if(Gt!==null&&Tt.has(Gt)&&(b.width!==Gt.image.width||b.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(b)}}const Jt=b.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Et=!0);const ne=Tt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ne[Y])?tt=ne[Y][rt]:tt=ne[Y],wt=!0):b.samples>0&&R.useMultisampledRTT(b)===!1?tt=Tt.get(b).__webglMultisampledFramebuffer:Array.isArray(ne)?tt=ne[rt]:tt=ne,D.copy(b.viewport),V.copy(b.scissor),z=b.scissorTest}else D.copy(P).multiplyScalar(I).floor(),V.copy(nt).multiplyScalar(I).floor(),z=H;if(St.bindFramebuffer($.FRAMEBUFFER,tt)&&et&&St.drawBuffers(b,tt),St.viewport(D),St.scissor(V),St.setScissorTest(z),wt){const Ht=Tt.get(b.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ht.__webglTexture,rt)}else if(Et){const Ht=Tt.get(b.texture),Jt=Y||0;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ht.__webglTexture,rt||0,Jt)}S=-1},this.readRenderTargetPixels=function(b,Y,rt,et,tt,wt,Et){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Et!==void 0&&(Wt=Wt[Et]),Wt){St.bindFramebuffer($.FRAMEBUFFER,Wt);try{const Ht=b.texture,Jt=Ht.format,ne=Ht.type;if(!Xt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=b.width-et&&rt>=0&&rt<=b.height-tt&&$.readPixels(Y,rt,et,tt,Ut.convert(Jt),Ut.convert(ne),wt)}finally{const Ht=A!==null?Tt.get(A).__webglFramebuffer:null;St.bindFramebuffer($.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(b,Y,rt,et,tt,wt,Et){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=Tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Et!==void 0&&(Wt=Wt[Et]),Wt){const Ht=b.texture,Jt=Ht.format,ne=Ht.type;if(!Xt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=b.width-et&&rt>=0&&rt<=b.height-tt){St.bindFramebuffer($.FRAMEBUFFER,Wt);const Gt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Gt),$.bufferData($.PIXEL_PACK_BUFFER,wt.byteLength,$.STREAM_READ),$.readPixels(Y,rt,et,tt,Ut.convert(Jt),Ut.convert(ne),0);const de=A!==null?Tt.get(A).__webglFramebuffer:null;St.bindFramebuffer($.FRAMEBUFFER,de);const Re=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Eh($,Re,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Gt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,wt),$.deleteBuffer(Gt),$.deleteSync(Re),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,Y=null,rt=0){b.isTexture!==!0&&(Ms("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,b=arguments[1]);const et=Math.pow(2,-rt),tt=Math.floor(b.image.width*et),wt=Math.floor(b.image.height*et),Et=Y!==null?Y.x:0,Wt=Y!==null?Y.y:0;R.setTexture2D(b,0),$.copyTexSubImage2D($.TEXTURE_2D,rt,0,0,Et,Wt,tt,wt),St.unbindTexture()},this.copyTextureToTexture=function(b,Y,rt=null,et=null,tt=0){b.isTexture!==!0&&(Ms("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,b=arguments[1],Y=arguments[2],tt=arguments[3]||0,rt=null);let wt,Et,Wt,Ht,Jt,ne,Gt,de,Re;const Ae=b.isCompressedTexture?b.mipmaps[tt]:b.image;rt!==null?(wt=rt.max.x-rt.min.x,Et=rt.max.y-rt.min.y,Wt=rt.isBox3?rt.max.z-rt.min.z:1,Ht=rt.min.x,Jt=rt.min.y,ne=rt.isBox3?rt.min.z:0):(wt=Ae.width,Et=Ae.height,Wt=Ae.depth||1,Ht=0,Jt=0,ne=0),et!==null?(Gt=et.x,de=et.y,Re=et.z):(Gt=0,de=0,Re=0);const je=Ut.convert(Y.format),be=Ut.convert(Y.type);let Qt;Y.isData3DTexture?(R.setTexture3D(Y,0),Qt=$.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(R.setTexture2DArray(Y,0),Qt=$.TEXTURE_2D_ARRAY):(R.setTexture2D(Y,0),Qt=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,Y.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,Y.unpackAlignment);const ln=$.getParameter($.UNPACK_ROW_LENGTH),_e=$.getParameter($.UNPACK_IMAGE_HEIGHT),hn=$.getParameter($.UNPACK_SKIP_PIXELS),Ze=$.getParameter($.UNPACK_SKIP_ROWS),He=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,Ae.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ae.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,Ht),$.pixelStorei($.UNPACK_SKIP_ROWS,Jt),$.pixelStorei($.UNPACK_SKIP_IMAGES,ne);const ci=b.isDataArrayTexture||b.isData3DTexture,Ie=Y.isDataArrayTexture||Y.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const gn=Tt.get(b),Dn=Tt.get(Y),we=Tt.get(gn.__renderTarget),$e=Tt.get(Dn.__renderTarget);St.bindFramebuffer($.READ_FRAMEBUFFER,we.__webglFramebuffer),St.bindFramebuffer($.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let en=0;en<Wt;en++)ci&&$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Tt.get(b).__webglTexture,tt,ne+en),b.isDepthTexture?(Ie&&$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Tt.get(Y).__webglTexture,tt,Re+en),$.blitFramebuffer(Ht,Jt,wt,Et,Gt,de,wt,Et,$.DEPTH_BUFFER_BIT,$.NEAREST)):Ie?$.copyTexSubImage3D(Qt,tt,Gt,de,Re+en,Ht,Jt,wt,Et):$.copyTexSubImage2D(Qt,tt,Gt,de,Re+en,Ht,Jt,wt,Et);St.bindFramebuffer($.READ_FRAMEBUFFER,null),St.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Ie?b.isDataTexture||b.isData3DTexture?$.texSubImage3D(Qt,tt,Gt,de,Re,wt,Et,Wt,je,be,Ae.data):Y.isCompressedArrayTexture?$.compressedTexSubImage3D(Qt,tt,Gt,de,Re,wt,Et,Wt,je,Ae.data):$.texSubImage3D(Qt,tt,Gt,de,Re,wt,Et,Wt,je,be,Ae):b.isDataTexture?$.texSubImage2D($.TEXTURE_2D,tt,Gt,de,wt,Et,je,be,Ae.data):b.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,tt,Gt,de,Ae.width,Ae.height,je,Ae.data):$.texSubImage2D($.TEXTURE_2D,tt,Gt,de,wt,Et,je,be,Ae);$.pixelStorei($.UNPACK_ROW_LENGTH,ln),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,_e),$.pixelStorei($.UNPACK_SKIP_PIXELS,hn),$.pixelStorei($.UNPACK_SKIP_ROWS,Ze),$.pixelStorei($.UNPACK_SKIP_IMAGES,He),tt===0&&Y.generateMipmaps&&$.generateMipmap(Qt),St.unbindTexture()},this.copyTextureToTexture3D=function(b,Y,rt=null,et=null,tt=0){return b.isTexture!==!0&&(Ms("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,et=arguments[1]||null,b=arguments[2],Y=arguments[3],tt=arguments[4]||0),Ms('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,Y,rt,et,tt)},this.initRenderTarget=function(b){Tt.get(b).__webglFramebuffer===void 0&&R.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?R.setTextureCube(b,0):b.isData3DTexture?R.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?R.setTexture2DArray(b,0):R.setTexture2D(b,0),St.unbindTexture()},this.resetState=function(){C=0,L=0,A=null,St.reset(),Yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}}class Eo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ye(t),this.density=e}clone(){return new Eo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Om extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class zm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qr,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const nn=new B;class vo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=An(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=An(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=An(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=An(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),o=Pe(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new an(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new vo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class gc extends bi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Hi;const cs=new B,Vi=new B,ki=new B,Wi=new he,hs=new he,xc=new Ne,to=new B,ds=new B,eo=new B,hl=new he,ir=new he,dl=new he;class Bm extends Ue{constructor(t=new gc){if(super(),this.isSprite=!0,this.type="Sprite",Hi===void 0){Hi=new Ke;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zm(e,5);Hi.setIndex([0,1,2,0,2,3]),Hi.setAttribute("position",new vo(n,3,0,!1)),Hi.setAttribute("uv",new vo(n,2,3,!1))}this.geometry=Hi,this.material=t,this.center=new he(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vi.setFromMatrixScale(this.matrixWorld),xc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ki.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vi.multiplyScalar(-ki.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const a=this.center;no(to.set(-.5,-.5,0),ki,a,Vi,s,o),no(ds.set(.5,-.5,0),ki,a,Vi,s,o),no(eo.set(.5,.5,0),ki,a,Vi,s,o),hl.set(0,0),ir.set(1,0),dl.set(1,1);let r=t.ray.intersectTriangle(to,ds,eo,!1,cs);if(r===null&&(no(ds.set(-.5,.5,0),ki,a,Vi,s,o),ir.set(0,1),r=t.ray.intersectTriangle(to,eo,ds,!1,cs),r===null))return;const l=t.ray.origin.distanceTo(cs);l<t.near||l>t.far||e.push({distance:l,point:cs.clone(),uv:yn.getInterpolation(cs,to,ds,eo,hl,ir,dl,new he),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function no(i,t,e,n,s,o){Wi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(hs.x=o*Wi.x-s*Wi.y,hs.y=s*Wi.x+o*Wi.y):hs.copy(Wi),i.copy(t),i.x+=hs.x,i.y+=hs.y,i.applyMatrix4(xc)}class To extends bi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ul=new Ne,$r=new oa,io=new So,so=new B;class ca extends Ue{constructor(t=new Ke,e=new To){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(s),io.radius+=o,t.ray.intersectsSphere(io)===!1)return;ul.copy(s).invert(),$r.copy(t.ray).applyMatrix4(ul);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,u=n.attributes.position;if(c!==null){const m=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let _=m,M=x;_<M;_++){const f=c.getX(_);so.fromBufferAttribute(u,f),fl(so,f,l,s,t,e,this)}}else{const m=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let _=m,M=x;_<M;_++)so.fromBufferAttribute(u,_),fl(so,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function fl(i,t,e,n,s,o,a){const r=$r.distanceSqToPoint(i);if(r<e){const l=new B;$r.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Gm extends tn{constructor(t,e,n,s,o,a,r,l,c){super(t,e,n,s,o,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ce extends Ke{constructor(t=1,e=1,n=1,s=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const d=[],u=[],m=[],x=[];let _=0;const M=[],f=n/2;let h=0;T(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(m,3)),this.setAttribute("uv",new Oe(x,2));function T(){const p=new B,F=new B;let C=0;const L=(e-t)/n;for(let A=0;A<=o;A++){const S=[],w=A/o,D=w*(e-t)+t;for(let V=0;V<=s;V++){const z=V/s,N=z*l+r,O=Math.sin(N),q=Math.cos(N);F.x=D*O,F.y=-w*n+f,F.z=D*q,u.push(F.x,F.y,F.z),p.set(O,L,q).normalize(),m.push(p.x,p.y,p.z),x.push(z,1-w),S.push(_++)}M.push(S)}for(let A=0;A<s;A++)for(let S=0;S<o;S++){const w=M[S][A],D=M[S+1][A],V=M[S+1][A+1],z=M[S][A+1];(t>0||S!==0)&&(d.push(w,D,z),C+=3),(e>0||S!==o-1)&&(d.push(D,V,z),C+=3)}c.addGroup(h,C,0),h+=C}function y(p){const F=_,C=new he,L=new B;let A=0;const S=p===!0?t:e,w=p===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,f*w,0),m.push(0,w,0),x.push(.5,.5),_++;const D=_;for(let V=0;V<=s;V++){const N=V/s*l+r,O=Math.cos(N),q=Math.sin(N);L.x=S*q,L.y=f*w,L.z=S*O,u.push(L.x,L.y,L.z),m.push(0,w,0),C.x=O*.5+.5,C.y=q*.5*w+.5,x.push(C.x,C.y),_++}for(let V=0;V<s;V++){const z=F+V,N=D+V;p===!0?d.push(N,N+1,z):d.push(N+1,N,z),A+=3}c.addGroup(h,A,p===!0?1:2),h+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ce(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Sn extends ce{constructor(t=1,e=1,n=32,s=1,o=!1,a=0,r=Math.PI*2){super(0,t,e,n,s,o,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(t){return new Sn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bo extends Ke{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],a=[];r(s),c(n),d(),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(o.slice(),3)),this.setAttribute("uv",new Oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(T){const y=new B,p=new B,F=new B;for(let C=0;C<e.length;C+=3)x(e[C+0],y),x(e[C+1],p),x(e[C+2],F),l(y,p,F,T)}function l(T,y,p,F){const C=F+1,L=[];for(let A=0;A<=C;A++){L[A]=[];const S=T.clone().lerp(p,A/C),w=y.clone().lerp(p,A/C),D=C-A;for(let V=0;V<=D;V++)V===0&&A===C?L[A][V]=S:L[A][V]=S.clone().lerp(w,V/D)}for(let A=0;A<C;A++)for(let S=0;S<2*(C-A)-1;S++){const w=Math.floor(S/2);S%2===0?(m(L[A][w+1]),m(L[A+1][w]),m(L[A][w])):(m(L[A][w+1]),m(L[A+1][w+1]),m(L[A+1][w]))}}function c(T){const y=new B;for(let p=0;p<o.length;p+=3)y.x=o[p+0],y.y=o[p+1],y.z=o[p+2],y.normalize().multiplyScalar(T),o[p+0]=y.x,o[p+1]=y.y,o[p+2]=y.z}function d(){const T=new B;for(let y=0;y<o.length;y+=3){T.x=o[y+0],T.y=o[y+1],T.z=o[y+2];const p=f(T)/2/Math.PI+.5,F=h(T)/Math.PI+.5;a.push(p,1-F)}_(),u()}function u(){for(let T=0;T<a.length;T+=6){const y=a[T+0],p=a[T+2],F=a[T+4],C=Math.max(y,p,F),L=Math.min(y,p,F);C>.9&&L<.1&&(y<.2&&(a[T+0]+=1),p<.2&&(a[T+2]+=1),F<.2&&(a[T+4]+=1))}}function m(T){o.push(T.x,T.y,T.z)}function x(T,y){const p=T*3;y.x=t[p+0],y.y=t[p+1],y.z=t[p+2]}function _(){const T=new B,y=new B,p=new B,F=new B,C=new he,L=new he,A=new he;for(let S=0,w=0;S<o.length;S+=9,w+=6){T.set(o[S+0],o[S+1],o[S+2]),y.set(o[S+3],o[S+4],o[S+5]),p.set(o[S+6],o[S+7],o[S+8]),C.set(a[w+0],a[w+1]),L.set(a[w+2],a[w+3]),A.set(a[w+4],a[w+5]),F.copy(T).add(y).add(p).divideScalar(3);const D=f(F);M(C,w+0,T,D),M(L,w+2,y,D),M(A,w+4,p,D)}}function M(T,y,p,F){F<0&&T.x===1&&(a[y]=T.x-1),p.x===0&&p.z===0&&(a[y]=F/2/Math.PI+.5)}function f(T){return Math.atan2(T.z,-T.x)}function h(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bo(t.vertices,t.indices,t.radius,t.details)}}class Ao extends bo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ao(t.radius,t.detail)}}class Ln extends bo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ln(t.radius,t.detail)}}class Kn extends Ke{constructor(t=.5,e=1,n=32,s=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const r=[],l=[],c=[],d=[];let u=t;const m=(e-t)/s,x=new B,_=new he;for(let M=0;M<=s;M++){for(let f=0;f<=n;f++){const h=o+f/n*a;x.x=u*Math.cos(h),x.y=u*Math.sin(h),l.push(x.x,x.y,x.z),c.push(0,0,1),_.x=(x.x/e+1)/2,_.y=(x.y/e+1)/2,d.push(_.x,_.y)}u+=m}for(let M=0;M<s;M++){const f=M*(n+1);for(let h=0;h<n;h++){const T=h+f,y=T,p=T+n+1,F=T+n+2,C=T+1;r.push(y,p,C),r.push(p,F,C)}}this.setIndex(r),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class cn extends Ke{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+r,Math.PI);let c=0;const d=[],u=new B,m=new B,x=[],_=[],M=[],f=[];for(let h=0;h<=n;h++){const T=[],y=h/n;let p=0;h===0&&a===0?p=.5/e:h===n&&l===Math.PI&&(p=-.5/e);for(let F=0;F<=e;F++){const C=F/e;u.x=-t*Math.cos(s+C*o)*Math.sin(a+y*r),u.y=t*Math.cos(a+y*r),u.z=t*Math.sin(s+C*o)*Math.sin(a+y*r),_.push(u.x,u.y,u.z),m.copy(u).normalize(),M.push(m.x,m.y,m.z),f.push(C+p,1-y),T.push(c++)}d.push(T)}for(let h=0;h<n;h++)for(let T=0;T<e;T++){const y=d[h][T+1],p=d[h][T],F=d[h+1][T],C=d[h+1][T+1];(h!==0||a>0)&&x.push(y,p,C),(h!==n-1||l<Math.PI)&&x.push(p,F,C)}this.setIndex(x),this.setAttribute("position",new Oe(_,3)),this.setAttribute("normal",new Oe(M,3)),this.setAttribute("uv",new Oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ze extends Ke{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const a=[],r=[],l=[],c=[],d=new B,u=new B,m=new B;for(let x=0;x<=n;x++)for(let _=0;_<=s;_++){const M=_/s*o,f=x/n*Math.PI*2;u.x=(t+e*Math.cos(f))*Math.cos(M),u.y=(t+e*Math.cos(f))*Math.sin(M),u.z=e*Math.sin(f),r.push(u.x,u.y,u.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),m.subVectors(u,d).normalize(),l.push(m.x,m.y,m.z),c.push(_/s),c.push(x/n)}for(let x=1;x<=n;x++)for(let _=1;_<=s;_++){const M=(s+1)*x+_-1,f=(s+1)*(x-1)+_-1,h=(s+1)*(x-1)+_,T=(s+1)*x+_;a.push(M,f,T),a.push(f,h,T)}this.setIndex(a),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ot extends bi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const pl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Hm{constructor(t,e,n){const s=this;let o=!1,a=0,r=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){r++,o===!1&&s.onStart!==void 0&&s.onStart(d,a,r),o=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,r),a===r&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){const u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,m=c.length;u<m;u+=2){const x=c[u],_=c[u+1];if(x.global&&(x.lastIndex=0),x.test(d))return _}return null}}}const Vm=new Hm;class ha{constructor(t){this.manager=t!==void 0?t:Vm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ha.DEFAULT_MATERIAL_NAME="__DEFAULT";class km extends ha{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,a=pl.get(t);if(a!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(a),o.manager.itemEnd(t)},0),a;const r=Rs("img");function l(){d(),pl.add(t,this),e&&e(this),o.manager.itemEnd(t)}function c(u){d(),s&&s(u),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),o.manager.itemStart(t),r.src=t,r}}class Wm extends ha{constructor(t){super(t)}load(t,e,n,s){const o=new tn,a=new km(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(r){o.image=r,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class da extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Xm extends da{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const sr=new Ne,ml=new B,gl=new B;class _c{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new aa,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ml.setFromMatrixPosition(t.matrixWorld),e.position.copy(ml),gl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gl),e.updateMatrixWorld(),sr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const xl=new Ne,us=new B,or=new B;class Ym extends _c{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new De(2,1,1,1),new De(0,1,1,1),new De(3,1,1,1),new De(1,1,1,1),new De(3,0,1,1),new De(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),us.setFromMatrixPosition(t.matrixWorld),n.position.copy(us),or.copy(n.position),or.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(or),n.updateMatrixWorld(),s.makeTranslation(-us.x,-us.y,-us.z),xl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl)}}class Pn extends da{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ym}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class qm extends _c{constructor(){super(new hc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _l extends da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new qm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const vl=new Ne;class Ml{constructor(t,e,n=0,s=1/0){this.ray=new oa(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vl),this}intersectObject(t,e=!0,n=[]){return Kr(t,this,n,e),n.sort(yl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)Kr(t[s],this,n,e);return n.sort(yl),n}}function yl(i,t){return i.distance-t.distance}function Kr(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let a=0,r=o.length;a<r;a++)Kr(o[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jr);const _n="./",Mn={skybox:`${_n}assets/ringworld_skybox.png`,terrainColor:`${_n}assets/terrain_grass_moss.png`,terrainNormal:`${_n}assets/terrain_grass_moss_normal.png`,monolithColor:`${_n}assets/forerunner_metal.png`,monolithNormal:`${_n}assets/forerunner_metal_normal.png`,armorColor:`${_n}assets/armor_olive_drab.png`,glyphWallColor:`${_n}assets/alien_glyph_wall.png`,glyphWallNormal:`${_n}assets/alien_glyph_wall_normal.png`,chamberFloorColor:`${_n}assets/alien_chamber_floor.png`,hudReticle:`${_n}assets/hud_reticle.png`,hudShieldIcon:`${_n}assets/hud_shield_icon.png`,hudRifleIcon:`${_n}assets/hud_rifle_icon.png`},Cs=195,qe={x:0,z:38,yaw:0},In={x:8.5,z:31,yaw:-.38},Sl={x:15.5,z:33.5},Ft={entranceX:27.5,tunnelEndX:41.5,chamberMaxX:65.5,centerZ:16,tunnelHalfWidth:3.6,chamberHalfWidth:12,portalHoleMaxX:36,floorY:-7.8,ceilingY:-.5,tunnelClearance:4.8},Xe={x:41.15,z:16},Zm=[{id:"gren-spawn",x:-5.5,z:28,underground:!1,amount:2},{id:"gren-west-cover",x:-18,z:14,underground:!1,amount:2},{id:"gren-bridge",x:0,z:2,underground:!1,amount:2,onBridge:!0},{id:"gren-east-flank",x:19,z:6,underground:!1,amount:2},{id:"gren-mid-ruin",x:-10,z:-12,underground:!1,amount:2},{id:"gren-gate-plaza",x:11,z:-36,underground:!1,amount:2},{id:"gren-base-entry",x:44,z:16,underground:!0,zone:"valley",amount:2},{id:"gren-base-nw",x:47.5,z:9.5,underground:!0,zone:"valley",amount:2},{id:"gren-base-sw",x:47.5,z:22.5,underground:!0,zone:"valley",amount:2},{id:"gren-base-dais",x:53.5,z:16,underground:!0,zone:"valley",amount:2,onDais:!0},{id:"gren-base-east",x:61.5,z:16,underground:!0,zone:"valley",amount:2},{id:"gren-caldera-1",x:-16,z:6,underground:!1,zone:"caldera",amount:2},{id:"gren-caldera-2",x:14,z:-26,underground:!1,zone:"caldera",amount:2},{id:"gren-cryo-1",x:-14,z:4,underground:!1,zone:"cryo",amount:2},{id:"gren-cryo-2",x:14,z:-24,underground:!1,zone:"cryo",amount:2},{id:"gren-void-1",x:-16,z:2,underground:!1,zone:"void",amount:2},{id:"gren-void-2",x:16,z:-26,underground:!1,zone:"void",amount:2}],$m={x:0,z:-56},yi=[{id:"caldera",label:"CALDERA PORTAL",targetZone:"caldera",x:0,z:-56,color:16738850,requiredBeacons:["beacon-alpha","beacon-beta"]},{id:"cryo",label:"CRYO SPIRE PORTAL",targetZone:"cryo",x:-84,z:-66,color:6746367,requiredBeacons:["beacon-gamma","beacon-delta"]},{id:"void",label:"VOID CITADEL PORTAL",targetZone:"void",x:86,z:-62,color:12082431,requiredBeacons:["beacon-epsilon","beacon-zeta"]}],Km=[{id:"beacon-alpha",label:"ALPHA",portalId:"caldera",x:-26,z:10},{id:"beacon-beta",label:"BETA",portalId:"caldera",x:26,z:-6},{id:"beacon-gamma",label:"GAMMA",portalId:"cryo",x:-4,z:-26},{id:"beacon-delta",label:"DELTA",portalId:"cryo",x:-72,z:-48},{id:"beacon-epsilon",label:"EPSILON",portalId:"void",x:74,z:-44},{id:"beacon-zeta",label:"ZETA",portalId:"void",x:0,z:-96}],jm=[{id:"grunt-1",type:"grunt",zone:"valley",x:-16,z:12,patrolRadius:7},{id:"elite-1",type:"elite",zone:"valley",x:20,z:-4,patrolRadius:8},{id:"grunt-2",type:"grunt",zone:"valley",x:-12,z:-18,patrolRadius:7},{id:"elite-2",type:"elite",zone:"valley",x:8,z:-34,patrolRadius:9},{id:"grunt-3",type:"grunt",zone:"valley",x:-64,z:-40,patrolRadius:8},{id:"elite-3",type:"elite",zone:"valley",x:66,z:-38,patrolRadius:9},{id:"pyro-1",type:"pyro_brute",zone:"caldera",x:-14,z:-18,patrolRadius:6},{id:"pyro-2",type:"pyro_brute",zone:"caldera",x:16,z:-24,patrolRadius:6},{id:"skirm-1",type:"skirmisher",zone:"caldera",x:-22,z:-6,patrolRadius:9},{id:"skirm-2",type:"skirmisher",zone:"caldera",x:20,z:-10,patrolRadius:9},{id:"cryo-1",type:"cryo_drone",zone:"cryo",x:-16,z:-16,patrolRadius:8},{id:"cryo-2",type:"cryo_drone",zone:"cryo",x:18,z:-22,patrolRadius:8},{id:"stalker-1",type:"frost_stalker",zone:"cryo",x:-10,z:-28,patrolRadius:7},{id:"stalker-2",type:"frost_stalker",zone:"cryo",x:12,z:-14,patrolRadius:7},{id:"wraith-1",type:"void_wraith",zone:"void",x:-18,z:-14,patrolRadius:8},{id:"wraith-2",type:"void_wraith",zone:"void",x:18,z:-18,patrolRadius:8},{id:"warden-1",type:"warden",zone:"void",x:0,z:-32,patrolRadius:5}],vc=[{x:-9,z:22,rotY:.2,width:4.5,height:1.5,depth:1},{x:10,z:18,rotY:-.25,width:4.5,height:1.5,depth:1},{x:-20,z:16,rotY:.5,width:4,height:1.6,depth:1},{x:18,z:4,rotY:-.4,width:4.5,height:1.6,depth:1},{x:-13,z:-8,rotY:.15,width:5,height:1.6,depth:1},{x:13,z:-18,rotY:-.2,width:4.5,height:1.6,depth:1},{x:-7,z:-36,rotY:.1,width:5,height:1.7,depth:1.1},{x:9,z:-38,rotY:-.15,width:5,height:1.7,depth:1.1},{x:-58,z:-38,rotY:.35,width:5,height:1.6,depth:1},{x:-70,z:-56,rotY:-.2,width:5,height:1.6,depth:1},{x:58,z:-36,rotY:-.35,width:5,height:1.6,depth:1},{x:72,z:-52,rotY:.25,width:5,height:1.6,depth:1},{x:-10,z:-82,rotY:.12,width:5,height:1.6,depth:1},{x:10,z:-82,rotY:-.12,width:5,height:1.6,depth:1}],Jm=[{x:0,z:2,length:22,width:4.8,yOffset:2.2,rampLength:6.5}];function Un(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function fn(i,t){const e=Math.sin(i*.065)*Math.cos(t*.055)*1.15+Math.sin(i*.14+t*.09)*.45+Math.cos(t*.035)*.6,n=Math.abs(i),s=Un(98,178,n),o=s*s*28,a=Un(-115,-185,t),r=Un(64,145,t),l=(a*a+r*r)*24;let c=e+o+l;const d=Math.hypot(i-qe.x,t-qe.z),u=1-Un(4,14,d);c=c*(1-u*.85)+.35*(u*.85);for(const T of yi){const y=Math.hypot(i-T.x,t-T.z),p=1-Un(6,16,y);c=c*(1-p*.88)+.4*(p*.88)}const m=Math.hypot(i*.7,t-2),x=(1-Un(3,14,m))*1.1;c-=x;const _=Un(34.5,42,i)*(1-Un(63,72,i)),M=1-Un(10,19,Math.abs(t-Ft.centerZ));c+=_*M*3.4;const f=Math.hypot(i-Ft.entranceX,t-Ft.centerZ),h=1-Un(3.5,9,f);return c=c*(1-h*.75)+.45*(h*.75),c}function Qm(){const i=new Wm,t={loaded:[],failed:[]},e=[{key:"skybox",url:Mn.skybox,colorSpace:Ge,mapping:xo,repeat:null,anisotropy:4},{key:"terrainColor",url:Mn.terrainColor,colorSpace:Ge,mapping:null,repeat:[44,44],anisotropy:8},{key:"terrainNormal",url:Mn.terrainNormal,colorSpace:null,mapping:null,repeat:[44,44],anisotropy:8},{key:"monolithColor",url:Mn.monolithColor,colorSpace:Ge,mapping:null,repeat:[2,4],anisotropy:8},{key:"monolithNormal",url:Mn.monolithNormal,colorSpace:null,mapping:null,repeat:[2,4],anisotropy:8},{key:"armorColor",url:Mn.armorColor,colorSpace:Ge,mapping:null,repeat:[2,2],anisotropy:8},{key:"glyphWallColor",url:Mn.glyphWallColor,colorSpace:Ge,mapping:null,repeat:[3,2],anisotropy:8},{key:"glyphWallNormal",url:Mn.glyphWallNormal,colorSpace:null,mapping:null,repeat:[3,2],anisotropy:8},{key:"chamberFloorColor",url:Mn.chamberFloorColor,colorSpace:Ge,mapping:null,repeat:[6,6],anisotropy:8}],n={};for(const s of e){const o=i.load(s.url,()=>{t.loaded.includes(s.url)||t.loaded.push(s.url)},void 0,()=>{t.failed.includes(s.url)||t.failed.push(s.url)});s.colorSpace&&(o.colorSpace=s.colorSpace),s.mapping&&(o.mapping=s.mapping),s.repeat?(o.wrapS=Ts,o.wrapT=Ts,o.repeat.set(s.repeat[0],s.repeat[1]),o.anisotropy=s.anisotropy):s.anisotropy&&(o.anisotropy=s.anisotropy),n[s.key]=o}return{textures:n,assetReport:t}}function ii(i,{id:t,type:e,minX:n,maxX:s,minY:o,maxY:a,minZ:r,maxZ:l}){const c=(n+s)*.5,d=(o+a)*.5,u=(r+l)*.5,m=(s-n)*.5,x=(a-o)*.5,_=(l-r)*.5;i.push({id:t,type:e,minX:n,maxX:s,minY:o,maxY:a,minZ:r,maxZ:l,center:new B(c,d,u),radius:Math.hypot(m,x,_)})}function t0(i,t){const e=[],n=[];i.fog=new Eo(3826818,.0038),t.skybox&&(i.environment=t.skybox);const s=new cn(440,48,32),o=new ee({map:t.skybox||null,color:t.skybox?16777215:2377318,side:rn,fog:!1,depthWrite:!1}),a=new X(s,o);a.name="skybox",i.add(a);const r=new Xm(9357567,2504745,.85);i.add(r);const l=new _l(16773590,2.2);l.position.set(55,88,42),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),l.shadow.camera.near=10,l.shadow.camera.far=230,l.shadow.camera.left=-85,l.shadow.camera.right=85,l.shadow.camera.top=85,l.shadow.camera.bottom=-85,l.shadow.bias=-5e-4,l.shadow.normalBias=.02,i.add(l);const c=new _l(58879,.35);c.position.set(-48,34,-46),i.add(c);const d=new Pt;d.name="valley-root",i.add(d);const u=new Ot({map:t.monolithColor||null,normalMap:t.monolithNormal||null,color:7109256,metalness:.7,roughness:.32}),m=new Ot({map:t.monolithColor||null,normalMap:t.monolithNormal||null,color:3884626,metalness:.76,roughness:.28}),x=new Ot({color:58879,emissive:58879,emissiveIntensity:1.6,roughness:.2,metalness:.1}),_=new mn(440,440,160,160);_.rotateX(-Math.PI/2);const M=_.attributes.position;for(let U=0;U<M.count;U++){const k=M.getX(U),it=M.getZ(U);M.setY(U,fn(k,it))}_.computeVertexNormals();const f=_.getIndex();if(f){const U=[],k=Ft.entranceX+.4,it=Ft.portalHoleMaxX,ht=Ft.centerZ-Ft.tunnelHalfWidth,_t=Ft.centerZ+Ft.tunnelHalfWidth;for(let bt=0;bt<f.count;bt+=3){const Z=f.getX(bt),xt=f.getX(bt+1),mt=f.getX(bt+2),vt=(M.getX(Z)+M.getX(xt)+M.getX(mt))/3,ct=(M.getZ(Z)+M.getZ(xt)+M.getZ(mt))/3;vt>=k&&vt<=it&&ct>=ht&&ct<=_t||U.push(Z,xt,mt)}_.setIndex(U)}const h=new Ot({map:t.terrainColor||null,normalMap:t.terrainNormal||null,color:10072972,roughness:.9,metalness:.05}),T=new X(_,h);T.receiveShadow=!0,T.name="terrain",d.add(T),n.push(T);const y=[{id:"mono-start",x:Sl.x,z:Sl.z,w:4.8,d:4.8,h:24,tiltZ:.08,rotY:.32},{id:"mono-mid-w",x:-38,z:24,w:6.2,d:6.8,h:32,tiltZ:-.09,rotY:.12},{id:"mono-mid-e",x:38,z:-26,w:6.5,d:7,h:36,tiltZ:.09,rotY:-.18},{id:"mono-w1",x:-96,z:18,w:7.5,d:8.5,h:46,tiltZ:-.1,rotY:.14},{id:"mono-w2",x:-108,z:-32,w:8.5,d:9,h:52,tiltZ:-.11,rotY:-.08},{id:"mono-w3",x:-106,z:-86,w:8,d:8.5,h:50,tiltZ:-.09,rotY:.2},{id:"mono-e1",x:98,z:24,w:7.8,d:8.2,h:46,tiltZ:.1,rotY:-.14},{id:"mono-e2",x:110,z:-32,w:8.5,d:9,h:54,tiltZ:.11,rotY:.1},{id:"mono-e3",x:108,z:-86,w:8,d:8.5,h:50,tiltZ:.09,rotY:-.15},{id:"mono-n1",x:-42,z:-124,w:9.5,d:9.5,h:60,tiltZ:-.07,rotY:.06},{id:"mono-n2",x:42,z:-124,w:9.5,d:9.5,h:60,tiltZ:.07,rotY:-.06},{id:"mono-s1",x:-44,z:78,w:7.5,d:7.5,h:36,tiltZ:-.08,rotY:.25},{id:"mono-s2",x:44,z:78,w:7.5,d:7.5,h:36,tiltZ:.08,rotY:-.25}];function p(U){const k=new Pt,it=fn(U.x,U.z)-2;k.position.set(U.x,it,U.z),k.rotation.y=U.rotY;const ht=new ce(U.w*.36,U.w*.72,U.h,4);ht.rotateY(Math.PI/4);const _t=new X(ht,u);_t.position.y=U.h*.5,_t.rotation.z=U.tiltZ,_t.castShadow=!0,_t.receiveShadow=!0,k.add(_t),n.push(_t);const bt=new st(U.w*.9,U.h*.38,U.d*.65),Z=new X(bt,m);Z.position.set(U.x<0?U.w*.28:-U.w*.28,U.h*.19,0),Z.rotation.z=U.x<0?-.22:.22,Z.castShadow=!0,Z.receiveShadow=!0,k.add(Z),n.push(Z);const xt=new st(.28,U.h*.68,.28),mt=new X(xt,x);mt.position.set(U.x<0?U.w*.35:-U.w*.35,U.h*.48,0),mt.rotation.z=U.tiltZ,k.add(mt);const vt=new st(U.w*.8,.35,U.d*.8),ct=new X(vt,x);ct.position.set(0,U.h*.72,0),ct.rotation.z=U.tiltZ,k.add(ct),d.add(k);const qt=U.w*.75,Lt=U.d*.75;ii(e,{id:U.id,type:"monolith",minX:U.x-qt,maxX:U.x+qt,minY:it,maxY:it+U.h,minZ:U.z-Lt,maxZ:U.z+Lt})}for(const U of y)p(U);function F(U,k,it,ht){const _t=fn(U,k)-2,bt=new Pt;bt.position.set(U,_t,k);const Z=new st(it,3.8,6),xt=new X(Z,m);xt.position.y=ht,xt.castShadow=!0,xt.receiveShadow=!0,bt.add(xt),n.push(xt);const mt=new st(it*.92,.32,6.2),vt=new X(mt,x);vt.position.y=ht-1.5,bt.add(vt);const ct=new Sn(3.2,7.5,4);ct.rotateX(Math.PI),ct.rotateY(Math.PI/4);const qt=new X(ct,u);qt.position.y=ht-5.2,qt.castShadow=!0,bt.add(qt),n.push(qt),d.add(bt)}F(0,-84,52,46),F(0,8,86,42),vc.forEach((U,k)=>{const it=fn(U.x,U.z),ht=new Pt;ht.position.set(U.x,it,U.z),ht.rotation.y=U.rotY;const _t=U.height*.65,bt=U.height*.35,Z=new st(U.width,_t,U.depth),xt=new X(Z,m);xt.position.y=_t*.5-.12,xt.castShadow=!0,xt.receiveShadow=!0,ht.add(xt),n.push(xt);const mt=new st(U.width*.86,bt,U.depth*.72),vt=new X(mt,u);vt.position.y=_t+bt*.5-.14,vt.castShadow=!0,vt.receiveShadow=!0,ht.add(vt),n.push(vt);for(const me of[-1,1]){const oe=new st(.42,U.height*1.05,U.depth*1.12),Ee=new X(oe,u);Ee.position.set(me*(U.width*.5-.12),U.height*.48,0),Ee.rotation.z=me*-.14,Ee.castShadow=!0,Ee.receiveShadow=!0,ht.add(Ee),n.push(Ee)}const ct=new st(U.width*.78,.08,U.depth*.76),qt=new X(ct,x);qt.position.y=_t+.02,ht.add(qt),d.add(ht);const Lt=Math.abs(Math.cos(U.rotY)),re=Math.abs(Math.sin(U.rotY)),ae=U.width*.5,Se=U.depth*.5,se=ae*Lt+Se*re,ue=ae*re+Se*Lt;ii(e,{id:`cover-${k}`,type:"cover",minX:U.x-se,maxX:U.x+se,minY:it-.2,maxY:it+U.height,minZ:U.z-ue,maxZ:U.z+ue})});const C=[],L=[];Jm.forEach((U,k)=>{const ht=fn(U.x,U.z)+U.yOffset,_t=U.length*.5,bt=U.width*.5,Z=U.z-_t,xt=U.z+_t,mt=Z-U.rampLength,vt=xt+U.rampLength,ct=fn(U.x,mt)-.06,qt=fn(U.x,vt)-.06;C.push({x:U.x,halfW:bt,zNorth:Z,zSouth:xt,zNorthTip:mt,zSouthTip:vt,rampLength:U.rampLength,deckY:ht,northGroundY:ct,southGroundY:qt});const Lt=new Pt;d.add(Lt);const re=new Ot({color:2025727,emissive:47334,emissiveIntensity:.95,transparent:!0,opacity:.72,roughness:.15,metalness:.25,side:Ce});L.push(re);const ae=new Ot({color:5108479,emissive:58879,emissiveIntensity:1.3,transparent:!0,opacity:.34,roughness:.1,side:Ce,depthWrite:!1});L.push(ae);const Se=new st(U.width,.24,U.length),se=new X(Se,re);se.position.set(U.x,ht-.12,U.z),se.receiveShadow=!0,Lt.add(se),n.push(se);for(const oe of[-1,1]){const Ee=new st(.08,.95,U.length),le=new X(Ee,ae);le.position.set(U.x+oe*(bt-.04),ht+.48,U.z),Lt.add(le);const fe=new st(.12,.12,U.length),gt=new X(fe,x);gt.position.set(U.x+oe*(bt-.04),ht+.95,U.z),Lt.add(gt)}function ue(oe,Ee,le,fe){const gt=le-oe,jt=fe-Ee,b=Math.hypot(gt,jt),Y=Math.atan2(jt,Math.abs(gt)),rt=new st(U.width,.22,b),et=new X(rt,re);et.position.set(U.x,(Ee+fe)*.5-.11,(oe+le)*.5),et.rotation.x=oe<le?-Y:Y,et.receiveShadow=!0,Lt.add(et),n.push(et)}ue(mt,ct,Z,ht),ue(vt,qt,xt,ht),[{x:U.x-bt-.45,z:Z},{x:U.x+bt+.45,z:Z},{x:U.x-bt-.45,z:xt},{x:U.x+bt+.45,z:xt}].forEach((oe,Ee)=>{const le=fn(oe.x,oe.z)-.5,fe=ht-le+2.4,gt=new st(.85,fe,1.1),jt=new X(gt,m);jt.position.set(oe.x,le+fe*.5,oe.z),jt.castShadow=!0,jt.receiveShadow=!0,Lt.add(jt),n.push(jt);const b=new st(.32,1.5,.32),Y=new X(b,x);Y.position.set(oe.x,ht+1,oe.z),Lt.add(Y),ii(e,{id:`bridge-${k}-pylon-${Ee}`,type:"bridge-pylon",minX:oe.x-.45,maxX:oe.x+.45,minY:le,maxY:le+fe,minZ:oe.z-.55,maxZ:oe.z+.55})})});function A(U,k){let it=-1/0;for(const ht of C)if(!(Math.abs(U-ht.x)>ht.halfW+.15)){if(k>=ht.zNorth&&k<=ht.zSouth)ht.deckY>it&&(it=ht.deckY);else if(k>=ht.zNorthTip&&k<ht.zNorth){const _t=(k-ht.zNorthTip)/ht.rampLength,bt=ht.northGroundY+(ht.deckY-ht.northGroundY)*_t;bt>it&&(it=bt)}else if(k>ht.zSouth&&k<=ht.zSouthTip){const _t=(ht.zSouthTip-k)/ht.rampLength,bt=ht.southGroundY+(ht.deckY-ht.southGroundY)*_t;bt>it&&(it=bt)}}return it}const S=fn(Ft.entranceX,Ft.centerZ),w=Ft.tunnelEndX-Ft.entranceX;function D(U,k,it=1/0){const{entranceX:ht,tunnelEndX:_t,chamberMaxX:bt,centerZ:Z,tunnelHalfWidth:xt,chamberHalfWidth:mt,portalHoleMaxX:vt,floorY:ct,ceilingY:qt,tunnelClearance:Lt}=Ft;if(U>=ht-.5&&U<=_t&&Math.abs(k-Z)<=xt+.15){const re=Math.max(0,Math.min(1,(U-ht)/w)),ae=S+(ct-S)*re;if(U<=vt+.25||it<ae+Lt)return ae}if(U>_t&&U<=bt&&Math.abs(k-Z)<=mt&&it<qt+.4){const re=Math.hypot(U-53.5,k-Z);return re<3.4?ct+.8:re<4.7?ct+.4:ct}return Math.max(fn(U,k),A(U,k))}function V(U,k,it=1/0){const{tunnelEndX:ht,chamberMaxX:_t,centerZ:bt,tunnelHalfWidth:Z,chamberHalfWidth:xt,portalHoleMaxX:mt,ceilingY:vt}=Ft;return it>=vt+.4?1/0:U>=mt-1&&U<=ht&&Math.abs(k-bt)<=Z+.2||U>ht&&U<=_t&&Math.abs(k-bt)<=xt?vt:1/0}const z=new Pt;z.name="subterranean-sanctum",d.add(z);const N=new Ot({map:t.glyphWallColor||t.monolithColor||null,normalMap:t.glyphWallNormal||t.monolithNormal||null,emissiveMap:t.glyphWallColor||null,emissive:new ye(4909311),emissiveIntensity:.78,color:12113120,metalness:.68,roughness:.34}),O=new Ot({map:t.chamberFloorColor||t.monolithColor||null,normalMap:t.monolithNormal||null,emissiveMap:t.chamberFloorColor||null,emissive:new ye(1881556),emissiveIntensity:.38,color:11189446,metalness:.58,roughness:.4}),q=new Ot({color:16757504,emissive:16757504,emissiveIntensity:1.65,roughness:.2}),ot=Ft.entranceX,I=Ft.centerZ;for(const U of[-1,1]){const k=new X(new st(3.2,8.6,2.2),m);k.position.set(ot+.8,S+3.4,I+U*(Ft.tunnelHalfWidth+1)),k.rotation.z=-.1,k.castShadow=!0,k.receiveShadow=!0,z.add(k),n.push(k);const it=new X(new st(.28,6.8,.28),x);it.position.set(ot-.82,S+3.2,I+U*(Ft.tunnelHalfWidth+.5)),z.add(it);const ht=I+U*(Ft.tunnelHalfWidth+1);ii(e,{id:`sanctum-arch-${U<0?"n":"s"}`,type:"sanctum-arch",minX:ot-.9,maxX:ot+2.5,minY:S-2,maxY:S+8,minZ:ht-1.15,maxZ:ht+1.15})}const g=new X(new st(4.4,2.2,(Ft.tunnelHalfWidth+2.2)*2),u);g.position.set(ot+1.4,S+7.2,I),g.castShadow=!0,z.add(g),n.push(g);const E=new X(new st(.32,.34,Ft.tunnelHalfWidth*2+1.4),q);E.position.set(ot-.72,S+6.25,I),z.add(E);const P=S-Ft.floorY,nt=Math.hypot(w,P),H=Math.atan2(P,w),G=(Ft.entranceX+Ft.tunnelEndX)*.5,J=(S+Ft.floorY)*.5,ut=new X(new st(nt+1.2,.45,Ft.tunnelHalfWidth*2+.8),O);ut.position.set(G,J-.22,I),ut.rotation.z=-H,ut.receiveShadow=!0,z.add(ut),n.push(ut);for(const U of[-1,1]){const k=I+U*(Ft.tunnelHalfWidth+.45),it=new X(new st(w+2.4,9.6,.9),N);it.position.set(G,(S+Ft.floorY)*.5+2.4,k),it.receiveShadow=!0,z.add(it),n.push(it),ii(e,{id:`sanctum-tunnel-wall-${U<0?"n":"s"}`,type:"sanctum-wall",minX:Ft.entranceX,maxX:Ft.tunnelEndX+.4,minY:Ft.floorY-1,maxY:S+6,minZ:k-.5,maxZ:k+.5})}const j=Ft.tunnelEndX-Ft.portalHoleMaxX+2.2,Q=new X(new st(j,.6,Ft.tunnelHalfWidth*2+1.8),m);Q.position.set((Ft.portalHoleMaxX+Ft.tunnelEndX)*.5,Ft.ceilingY+.3,I),z.add(Q),n.push(Q);const ft=(Ft.tunnelEndX+Ft.chamberMaxX)*.5,pt=Ft.chamberMaxX-Ft.tunnelEndX,Nt=Ft.chamberHalfWidth*2,zt=Ft.ceilingY-Ft.floorY,te=(Ft.ceilingY+Ft.floorY)*.5,$=new X(new st(pt+1.2,.6,Nt+1.2),O);$.position.set(ft,Ft.floorY-.3,I),$.receiveShadow=!0,z.add($),n.push($);const ie=new X(new st(pt+1.2,.6,Nt+1.2),m);ie.position.set(ft,Ft.ceilingY+.3,I),z.add(ie),n.push(ie),[{id:"sanctum-north",x:ft,z:I-Ft.chamberHalfWidth-.45,w:pt+1.4,d:.9},{id:"sanctum-south",x:ft,z:I+Ft.chamberHalfWidth+.45,w:pt+1.4,d:.9},{id:"sanctum-east",x:Ft.chamberMaxX+.45,z:I,w:.9,d:Nt+1.4},{id:"sanctum-west-n",x:Ft.tunnelEndX-.35,z:I-(Ft.chamberHalfWidth+Ft.tunnelHalfWidth)*.5,w:.9,d:Ft.chamberHalfWidth-Ft.tunnelHalfWidth},{id:"sanctum-west-s",x:Ft.tunnelEndX-.35,z:I+(Ft.chamberHalfWidth+Ft.tunnelHalfWidth)*.5,w:.9,d:Ft.chamberHalfWidth-Ft.tunnelHalfWidth}].forEach(U=>{const k=new X(new st(U.w,zt+.6,U.d),N);k.position.set(U.x,te,U.z),k.receiveShadow=!0,z.add(k),n.push(k),ii(e,{id:U.id,type:"sanctum-wall",minX:U.x-U.w*.5,maxX:U.x+U.w*.5,minY:Ft.floorY-.5,maxY:Ft.ceilingY+1,minZ:U.z-U.d*.5,maxZ:U.z+U.d*.5})});for(const U of[-1,1])for(const k of[-1,1]){const it=ft+U*7.2,ht=I+k*7.2,_t=new X(new st(1.5,zt,1.5),N);_t.position.set(it,te,ht),_t.castShadow=!0,_t.receiveShadow=!0,z.add(_t),n.push(_t);const bt=new X(new st(1.62,.24,1.62),x);bt.position.set(it,Ft.floorY+1.1,ht),z.add(bt),ii(e,{id:`sanctum-pillar-${U}-${k}`,type:"sanctum-pillar",minX:it-.85,maxX:it+.85,minY:Ft.floorY-.5,maxY:Ft.ceilingY+.5,minZ:ht-.85,maxZ:ht+.85})}const Xt=new X(new ce(4.5,5,.4,8),m);Xt.position.set(ft,Ft.floorY+.2,I),Xt.receiveShadow=!0,z.add(Xt),n.push(Xt);const St=new X(new ce(3.2,3.6,.4,8),O);St.position.set(ft,Ft.floorY+.6,I),St.receiveShadow=!0,z.add(St),n.push(St);const Vt=new X(new ze(3.35,.06,8,8),x);Vt.rotation.x=Math.PI/2,Vt.position.set(ft,Ft.floorY+.82,I),z.add(Vt);const Tt=new Pt;Tt.position.set(ft,Ft.floorY+3.45,I),z.add(Tt);const R=new X(new ze(2.1,.07,10,48),x);R.rotation.x=Math.PI*.36,Tt.add(R);const v=new X(new ze(1.4,.055,10,40),q);v.rotation.y=Math.PI*.28,Tt.add(v);const W=new X(new Ln(.62,0),x);Tt.add(W);const at=new Pn(58879,14,34,1.3);at.position.set(ft,Ft.floorY+4.4,I),z.add(at);const dt=new Pn(16757504,7,22,1.4);dt.position.set(ft+4.5,Ft.floorY+2.8,I),z.add(dt);const lt=new Pn(58879,8,20,1.4);lt.position.set(G,J+3.2,I),z.add(lt);function At(U){const k=fn(U.x,U.z),it=new Pt;it.position.set(U.x,k,U.z),d.add(it);const ht=9,_t=10,bt=ht*.5+1.9,Z=U.color||58879,xt=new Ot({color:Z,emissive:Z,emissiveIntensity:1.5,roughness:.2});for(const fe of[-1,1]){const gt=new Pt;gt.position.set(fe*bt,0,0);const jt=new X(new st(3.8,17.5,4.4),u);jt.position.y=8.4,jt.rotation.z=fe*.08,jt.castShadow=!0,jt.receiveShadow=!0,gt.add(jt),n.push(jt);const b=new X(new st(5.2,3.2,5.8),m);b.position.y=1.3,b.castShadow=!0,b.receiveShadow=!0,gt.add(b),n.push(b);const Y=new X(new st(.32,13.5,.38),xt);Y.position.set(-fe*1.75,7.6,1.9),Y.rotation.z=fe*.08,gt.add(Y);const rt=Y.clone();rt.position.z=-1.9,gt.add(rt),it.add(gt);const et=U.x+fe*bt;ii(e,{id:`portal-${U.id}-pylon-${fe<0?"l":"r"}`,type:"gate-pylon",minX:et-2.4,maxX:et+2.4,minY:k-.5,maxY:k+18,minZ:U.z-2.7,maxZ:U.z+2.7})}const mt=new X(new st(ht+7.6,2.8,4.6),m);mt.position.set(0,_t+1.4,0),mt.castShadow=!0,mt.receiveShadow=!0,it.add(mt),n.push(mt);const vt=new X(new st(ht+3.2,1.2,3.2),u);vt.position.set(0,_t+3.2,0),vt.castShadow=!0,it.add(vt),n.push(vt);const ct=new X(new st(ht+4.4,.3,4.75),xt);ct.position.set(0,_t+.15,0),it.add(ct);const qt=new ee({color:Z,transparent:!0,opacity:.32,side:Ce,depthWrite:!1,blending:xe}),Lt=new X(new mn(ht,_t),qt);Lt.position.set(0,_t*.5,0),it.add(Lt);const re=new ee({color:16777215,transparent:!0,opacity:.5,side:Ce,depthWrite:!1,blending:xe}),ae=new X(new mn(ht,.32),re);ae.position.set(0,2,.04),it.add(ae);const Se=new ee({color:Z,transparent:!0,opacity:0,depthWrite:!1,blending:xe,side:Ce}),se=new X(new ce(1.1,2.4,140,20,1,!0),Se);se.position.set(0,72,0),se.visible=!1,it.add(se);const ue=new ee({color:Z,transparent:!0,opacity:.45,side:Ce,depthWrite:!1,blending:xe}),me=new Kn(2.6,3.8,48);me.rotateX(-Math.PI/2);const oe=new X(me,ue);oe.position.set(0,.14,0),it.add(oe);let Ee=!1,le=0;return{id:U.id,label:U.label,targetZone:U.targetZone,position:new B(U.x,k,U.z),setUnlocked(fe){Ee=!!fe,Ee&&(se.visible=!0)},isUnlocked(){return Ee},update(fe,gt){Ee?(le=Math.min(1,le+fe*1.25),Lt.visible=!0,Lt.scale.y=1,Lt.position.y=_t*.5,qt.opacity=.42+Math.sin(gt*5)*.12,ae.visible=!0,ae.position.y=gt*6.5%_t,re.opacity=.72,se.visible=!0,se.scale.set(1+Math.sin(gt*5.5)*.08,le,1),se.position.y=70*le+2,Se.opacity=.34*le,ue.opacity=.8+Math.sin(gt*4.5)*.18,oe.scale.setScalar(1+Math.sin(gt*3.5)*.08)):(le=Math.max(0,le-fe*2),Lt.visible=!0,qt.opacity=.16+Math.sin(gt*2.2)*.05,ae.visible=!1,se.visible=!1,ue.opacity=.25,oe.scale.setScalar(1))}}}const yt={};for(const U of yi)yt[U.id]=At(U);const Ct=yt.caldera||Object.values(yt)[0],Kt=new Pt;Kt.name="sanctum-blast-door",z.add(Kt);const Mt=new Ot({color:58879,emissive:58879,emissiveIntensity:1.5,roughness:.2});function Rt(U){const k=new Pt,it=new X(new st(.72,zt,3.7),N);it.castShadow=!0,it.receiveShadow=!0,k.add(it),n.push(it);const ht=new X(new st(.8,zt*.96,.24),m);ht.position.z=-U*1.75,k.add(ht),n.push(ht);const _t=new X(new st(.84,zt*.85,.14),Mt);return _t.position.z=-U*1.75,k.add(_t),k.position.set(Xe.x,te,Xe.z+U*5.65),Kt.add(k),k}const $t=Rt(-1),kt=Rt(1);[{x:Xe.x-2.1,z:Xe.z-3.15},{x:Xe.x+2.1,z:Xe.z-3.15}].forEach(U=>{const k=D(U.x,U.z,-2),it=new X(new st(.55,1.3,.55),m);it.position.set(U.x,k+.65,U.z),Kt.add(it),n.push(it);const ht=new X(new Ln(.18,0),Mt);ht.position.set(U.x,k+1.52,U.z),Kt.add(ht)});const It={id:"sanctum-blast-door",type:"sanctum-door",minX:Xe.x-.5,maxX:Xe.x+.5,minY:-999,maxY:-998,minZ:Xe.z-Ft.tunnelHalfWidth,maxZ:Xe.z+Ft.tunnelHalfWidth,center:new B(Xe.x,te,Xe.z),radius:3.8};e.push(It);let Ut=!1,Yt=0;const K={position:new B(Xe.x,Ft.floorY,Xe.z),isClosed(){return Ut},setClosed(U){Ut=!!U},toggle(){return Ut=!Ut,Ut},reset(){Ut=!1,Yt=0,It.minY=-999,It.maxY=-998},canInteract(U){return U?Math.hypot(U.x-Xe.x,U.z-Xe.z)<=5.5&&U.y<.8:!1},getPosition(){return this.position.clone()},update(U){const k=Ut?1:0;Yt=Me.lerp(Yt,k,Math.min(1,U*6.5)),Math.abs(Yt-k)<.005&&(Yt=k);const it=Me.lerp(5.65,1.85,Yt);$t.position.z=Xe.z-it,kt.position.z=Xe.z+it,Yt>.35?(It.minY=Ft.floorY-.5,It.maxY=Ft.ceilingY+.5,Mt.color.setHex(16733474),Mt.emissive.setHex(16729105)):(It.minY=-999,It.maxY=-998,Mt.color.setHex(58879),Mt.emissive.setHex(58879))}};return{valleyRoot:d,skyMesh:a,lights:{hemiLight:r,sunLight:l,cyanFill:c},colliders:e,solidHitMeshes:n,portalControllers:yt,gateController:Ct,sanctumDoorController:K,getWalkableHeight:D,getCeilingHeight:V,update(U,k){for(const it of L)it.emissiveIntensity!==void 0&&(it.emissiveIntensity=.95+Math.sin(k*2.8)*.15);for(const it of Object.values(yt))it.update(U,k);K.update(U,k),R.rotation.z=k*.55,R.rotation.y=k*.25,v.rotation.x=-k*.85,v.rotation.z=k*.4,W.rotation.y=k*1.1,W.position.y=Math.sin(k*2.1)*.22}}}function bn(i,{id:t,type:e,minX:n,maxX:s,minY:o,maxY:a,minZ:r,maxZ:l}){i.push({id:t,type:e,minX:n,maxX:s,minY:o,maxY:a,minZ:r,maxZ:l,center:new B((n+s)*.5,(o+a)*.5,(r+l)*.5),radius:Math.hypot((s-n)*.5,(a-o)*.5,(l-r)*.5)})}function e0(i,t,e){if(typeof document>"u")return new Ue;const n=document.createElement("canvas");n.width=512,n.height=140;const s=n.getContext("2d");s&&(s.fillStyle="rgba(6, 18, 30, 0.86)",s.strokeStyle=e,s.lineWidth=4,s.beginPath(),s.roundRect(12,12,488,116,14),s.fill(),s.stroke(),s.fillStyle=e,s.font="bold 42px system-ui, -apple-system, sans-serif",s.textAlign="center",s.fillText(i,256,66),s.fillStyle="#d8f4ff",s.font="bold 24px system-ui, -apple-system, sans-serif",s.fillText(t,256,104));const o=new Gm(n);o.colorSpace=Ge;const a=new gc({map:o,transparent:!0,depthTest:!1}),r=new Bm(a);return r.scale.set(2.4,.66,1),r}function Ro(i,t,e,{x:n,y:s,z:o,colorHex:a,label:r}){const l=new Pt;l.position.set(n,s,o),i.add(l);const c=new Ot({color:3358797,metalness:.78,roughness:.28}),d=new Ot({color:a,emissive:a,emissiveIntensity:1.6,roughness:.2});for(const f of[-1,1]){const h=new X(new st(1.4,7.5,1.8),c);h.position.set(f*3.8,3.75,0),h.castShadow=!0,l.add(h),e.push(h);const T=new X(new st(.2,6.2,.25),d);T.position.set(f*3.05,3.6,.8),l.add(T),bn(t,{id:`ext-pylon-${r}-${f}`,type:"portal-pylon",minX:n+f*3.8-.75,maxX:n+f*3.8+.75,minY:s,maxY:s+7.5,minZ:o-.95,maxZ:o+.95})}const u=new X(new st(9.4,1.2,2),c);u.position.set(0,7.6,0),l.add(u),e.push(u);const m=new ee({color:a,transparent:!0,opacity:.48,side:Ce,blending:xe,depthWrite:!1}),x=new X(new mn(6.2,6.8),m);x.position.set(0,3.5,0),l.add(x);const _=new ee({color:a,transparent:!0,opacity:.75,side:Ce,blending:xe,depthWrite:!1}),M=new X(new Kn(2.2,3.1,40),_);return M.rotation.x=-Math.PI/2,M.position.y=.1,l.add(M),{position:new B(n,s,o),vortexMat:m,padRingMat:_,padRing:M,vortex:x}}function n0(i){const t=new Pt;t.name="zone-caldera",t.visible=!1;const e=[],n=[],s=(y,p)=>{const F=Math.hypot(y,p),C=Math.max(0,(F-44)/24),L=Math.sin(y*.09)*Math.cos(p*.08)*1.1+Math.cos(y*.16-p*.11)*.5+C*C*18,A=Math.hypot(y,p-36),S=Math.hypot(y,p+42),w=Math.max(Math.max(0,1-A/12),Math.max(0,1-S/12));return L*(1-w*.85)+.4*(w*.85)},o=new mn(150,150,64,64);o.rotateX(-Math.PI/2);const a=o.attributes.position;for(let y=0;y<a.count;y++)a.setY(y,s(a.getX(y),a.getZ(y)));o.computeVertexNormals();const r=new Ot({map:i.monolithColor||null,normalMap:i.terrainNormal||null,color:3875872,roughness:.82,metalness:.22}),l=new X(o,r);l.receiveShadow=!0,t.add(l),n.push(l);const c=new ee({color:16730112,transparent:!0,opacity:.92}),d=new X(new mn(120,120),c);d.rotation.x=-Math.PI/2,d.position.y=-.55,t.add(d);const u=new Ot({color:2365723,metalness:.45,roughness:.65}),m=new Ot({color:16738816,emissive:16729344,emissiveIntensity:1.9});[{x:-12,z:16,w:4.5,h:1.8,d:2.2},{x:12,z:14,w:4.5,h:1.8,d:2.2},{x:-20,z:-4,w:4.8,h:2,d:2.4},{x:20,z:-6,w:4.8,h:2,d:2.4},{x:-8,z:-22,w:4.2,h:1.8,d:2},{x:9,z:-24,w:4.2,h:1.8,d:2}].forEach((y,p)=>{const F=s(y.x,y.z),C=new X(new Ao(y.w*.45,0),u);C.scale.set(1.2,y.h/(y.w*.45),.75),C.position.set(y.x,F+y.h*.4,y.z),C.castShadow=!0,t.add(C),n.push(C),bn(e,{id:`caldera-rock-${p}`,type:"cover",minX:y.x-y.w*.45,maxX:y.x+y.w*.45,minY:F-1,maxY:F+y.h+.5,minZ:y.z-y.d*.5,maxZ:y.z+y.d*.5})});for(let y=0;y<10;y++){const p=y/10*Math.PI*2,F=Math.cos(p)*44,C=Math.sin(p)*44,L=s(F,C)-1,A=22+y%3*8,S=new X(new Sn(3.8,A,5),u);S.position.set(F,L+A*.5,C),S.rotation.z=Math.cos(p)*.14,t.add(S);const w=new X(new st(.35,A*.6,.35),m);w.position.set(F*.94,L+A*.35,C*.94),t.add(w)}const _=[],M=new st(.14,.14,.14),f=new ee({color:16755234});for(let y=0;y<36;y++){const p=new X(M,f);p.position.set((Math.random()-.5)*65,Math.random()*14,(Math.random()-.5)*65),t.add(p),_.push({mesh:p,speed:1.8+Math.random()*2.5,phase:Math.random()*10})}const h=s(0,-42),T=Ro(t,e,n,{x:0,y:h,z:-42,colorHex:58879,label:"caldera-mothership"});return{id:"caldera",name:"OBSIDIAN LAVA CALDERA",subtitle:"SECTOR 04-A // PYRO CLADE STRONGHOLD",root:t,colliders:e,solidHitMeshes:n,spawnPoint:new B(0,s(0,36),36),spawnYaw:0,worldRadius:56,gravity:-24,fogColor:4463117,fogDensity:.011,skyColor:2493447,sunColor:16751964,hemiSky:16746564,hemiGround:3805704,extractionPortal:T,returnPortal:null,interactables:[],getWalkableHeight:(y,p)=>s(y,p),getCeilingHeight:()=>1/0,update(y,p){c.color.setRGB(1,.28+Math.sin(p*2.4)*.08,.02),T.vortexMat.opacity=.44+Math.sin(p*4.5)*.14,T.padRing.scale.setScalar(1+Math.sin(p*3)*.06);for(const F of _)F.mesh.position.y+=F.speed*y,F.mesh.position.x+=Math.sin(p*2+F.phase)*.6*y,F.mesh.position.y>16&&(F.mesh.position.y=.2)}}}function i0(i){const t=new Pt;t.name="zone-cryo",t.visible=!1;const e=[],n=[],s=(h,T)=>{const y=Math.hypot(h,T),p=Math.max(0,(y-44)/24),F=Math.sin(h*.08)*Math.cos(T*.07)*1.3+p*p*19,C=Math.max(0,1-Math.abs(T)/14)*Math.max(0,1-Math.abs(h)/22)*2.6,L=Math.hypot(h,T-36),A=Math.hypot(h,T+42),S=Math.max(Math.max(0,1-L/12),Math.max(0,1-A/12));return(F-C)*(1-S*.85)+.4*(S*.85)},o=(h,T)=>{const y=s(h,T);return Math.abs(h)<=2.6&&Math.abs(T)<=14?Math.max(y,1.4):y},a=new mn(150,150,64,64);a.rotateX(-Math.PI/2);const r=a.attributes.position;for(let h=0;h<r.count;h++)r.setY(h,s(r.getX(h),r.getZ(h)));a.computeVertexNormals();const l=new Ot({normalMap:i.terrainNormal||null,color:13364991,roughness:.42,metalness:.15}),c=new X(a,l);c.receiveShadow=!0,t.add(c),n.push(c);const d=new Ot({color:8319743,emissive:1467528,emissiveIntensity:.45,transparent:!0,opacity:.78,roughness:.12,metalness:.25}),u=new X(new st(5.2,.28,28),d);u.position.set(0,1.26,0),t.add(u),n.push(u),[{x:-12,z:16},{x:12,z:14},{x:-18,z:-8},{x:18,z:-10},{x:-10,z:-26},{x:11,z:-24}].forEach((h,T)=>{const y=s(h.x,h.z),p=new X(new Ln(2.1,0),d);p.scale.set(1.4,.9,.7),p.position.set(h.x,y+1,h.z),t.add(p),n.push(p),bn(e,{id:`cryo-ice-${T}`,type:"cover",minX:h.x-2.3,maxX:h.x+2.3,minY:y-1,maxY:y+2.8,minZ:h.z-1.3,maxZ:h.z+1.3})});for(let h=0;h<12;h++){const T=h/12*Math.PI*2,y=Math.cos(T)*46,p=Math.sin(T)*46,F=24+h%4*7,C=new X(new Sn(3.5,F,6),d);C.position.set(y,s(y,p)+F*.45,p),t.add(C)}const x=new ee({color:3735514,transparent:!0,opacity:.28,side:Ce,blending:xe,depthWrite:!1}),_=new X(new ze(42,3.2,8,48,Math.PI*1.15),x);_.position.set(0,34,-10),_.rotation.x=Math.PI*.35,t.add(_);const M=s(0,-42),f=Ro(t,e,n,{x:0,y:M,z:-42,colorHex:58879,label:"cryo-mothership"});return{id:"cryo",name:"CRYO GLACIER SPIRE",subtitle:"SECTOR 04-B // SUB-ZERO CRYOSPHERE",root:t,colliders:e,solidHitMeshes:n,spawnPoint:new B(0,o(0,36),36),spawnYaw:0,worldRadius:56,gravity:-24,fogColor:2511982,fogDensity:.0095,skyColor:1455693,sunColor:14677759,hemiSky:10086143,hemiGround:2508896,extractionPortal:f,returnPortal:null,interactables:[],getWalkableHeight:o,getCeilingHeight:()=>1/0,update(h,T){_.rotation.z=Math.sin(T*.35)*.14,x.opacity=.22+Math.sin(T*1.8)*.07,f.vortexMat.opacity=.44+Math.sin(T*4.5)*.14,f.padRing.scale.setScalar(1+Math.sin(T*3)*.06)}}}function s0(i){const t=new Pt;t.name="zone-void",t.visible=!1;const e=[],n=[],s=new Ot({map:i.glyphWallColor||i.monolithColor||null,normalMap:i.glyphWallNormal||null,color:6045058,metalness:.72,roughness:.3}),o=new Ot({color:12082431,emissive:9121535,emissiveIntensity:1,transparent:!0,opacity:.76,roughness:.15}),a=[{minX:-12,maxX:12,minZ:20,maxZ:42,y:0},{minX:-24,maxX:24,minZ:-20,maxZ:12,y:.6},{minX:-4,maxX:4,minZ:11,maxZ:21,y:.3},{minX:-4,maxX:4,minZ:-32,maxZ:-19,y:1},{minX:-14,maxX:14,minZ:-52,maxZ:-30,y:1.4},{minX:-36,maxX:-22,minZ:-14,maxZ:6,y:1.8},{minX:22,maxX:36,minZ:-14,maxZ:6,y:1.8}];a.forEach((h,T)=>{const y=h.maxX-h.minX,p=h.maxZ-h.minZ,F=(h.minX+h.maxX)*.5,C=(h.minZ+h.maxZ)*.5,L=T===2||T===3,A=new X(new st(y,L?.35:2.4,p),L?o:s);A.position.set(F,h.y-(L?.18:1.2),C),A.receiveShadow=!0,t.add(A),n.push(A)}),[{x:-12,z:2},{x:12,z:2},{x:-12,z:-12},{x:12,z:-12}].forEach((h,T)=>{const y=new X(new st(2.4,3.2,2.4),s);y.position.set(h.x,.6+1.6,h.z),t.add(y),n.push(y),bn(e,{id:`void-pil-${T}`,type:"cover",minX:h.x-1.25,maxX:h.x+1.25,minY:0,maxY:4,minZ:h.z-1.25,maxZ:h.z+1.25})});const l=new ee({color:13929215,transparent:!0,opacity:.48,blending:xe}),c=new X(new ze(46,.45,8,64),l);c.position.set(0,14,-10),c.rotation.x=Math.PI*.32,t.add(c);const d=new X(new ze(34,.35,8,56),l);d.position.set(0,14,-10),d.rotation.y=Math.PI*.4,t.add(d);const u=new Ke,m=450,x=new Float32Array(m*3);for(let h=0;h<m;h++)x[h*3]=(Math.random()-.5)*260,x[h*3+1]=(Math.random()-.5)*160,x[h*3+2]=(Math.random()-.5)*260;u.setAttribute("position",new an(x,3));const _=new ca(u,new To({color:15256831,size:.65}));t.add(_);const M=(h,T)=>{let y=-28;for(const p of a)h>=p.minX&&h<=p.maxX&&T>=p.minZ&&T<=p.maxZ&&p.y>y&&(y=p.y);return y},f=Ro(t,e,n,{x:0,y:1.4,z:-42,colorHex:58879,label:"void-mothership"});return{id:"void",name:"AETHER VOID CITADEL",subtitle:"SECTOR 04-C // LOW-GRAVITY ANOMALY",root:t,colliders:e,solidHitMeshes:n,spawnPoint:new B(0,0,34),spawnYaw:0,worldRadius:56,gravity:-13.5,fogColor:1773619,fogDensity:.008,skyColor:722202,sunColor:14264575,hemiSky:11960575,hemiGround:2100536,extractionPortal:f,returnPortal:null,interactables:[],getWalkableHeight:M,getCeilingHeight:()=>1/0,update(h,T){c.rotation.z=T*.18,d.rotation.x=-T*.24,f.vortexMat.opacity=.44+Math.sin(T*4.5)*.14,f.padRing.scale.setScalar(1+Math.sin(T*3)*.06)}}}function wl({id:i,name:t,role:e,primaryHex:n,accentHex:s,glowHexStr:o,homePos:a,patrolTarget:r,celebratePos:l,dialogueLines:c,congratulationLine:d}){const u=new Pt;u.position.copy(a);const m=new Ot({color:n,metalness:.68,roughness:.28}),x=new Ot({color:2765629,metalness:.78,roughness:.3}),_=new Ot({color:s,emissive:s,emissiveIntensity:1.9,roughness:.15}),M=new Pt;u.add(M);const f=new X(new st(.18,.78,.2),x);f.position.set(-.18,.39,0);const h=new X(new st(.18,.78,.2),x);h.position.set(.18,.39,0),M.add(f,h);const T=new X(new st(.58,.66,.36),m);T.position.set(0,1.12,0),M.add(T);const y=new X(new Ln(.12,0),_);y.position.set(0,1.15,.19),M.add(y);const p=new Pt;p.position.set(0,1.62,0);const F=new X(new st(.36,.3,.34),m),C=new X(new st(.28,.1,.06),_);C.position.set(0,.02,.17),p.add(F,C),M.add(p);const L=new Pt;L.position.set(-.38,1.38,0);const A=new X(new st(.14,.56,.16),x);A.position.set(0,-.25,.12),A.rotation.x=-.65,L.add(A),M.add(L);const S=new Pt;S.position.set(.38,1.38,0);const w=new X(new st(.14,.56,.16),x);w.position.set(0,-.25,.12),w.rotation.x=-.65,S.add(w),M.add(S);const D=e0(t,e,o);D.position.set(0,2.35,0),u.add(D);let V=0,z=!1;return{id:i,name:t,role:e,accentHexStr:o,root:u,homePos:a.clone(),patrolTarget:r.clone(),celebratePos:(l||r).clone(),phase:i==="robot-claude"?0:2.4,setCelebrationMode(N){z=!!N},getCongratulationLine(){return d||`${t}: Mission complete, Spartan!`},getNextDialogue(){const N=c[V%c.length];return V+=1,N},update(N,O){if(z){const nt=this.celebratePos.x-u.position.x,H=this.celebratePos.z-u.position.z,G=Math.hypot(nt,H);if(u.position.lerp(this.celebratePos,Math.min(1,N*3)),G>.15){u.rotation.y=Math.atan2(nt,H);const J=Math.sin(O*7.5)*.4;f.rotation.x=J,h.rotation.x=-J}else u.rotation.y=Me.lerp(u.rotation.y,0,N*5),f.rotation.x=0,h.rotation.x=0;L.rotation.x=-2.2+Math.sin(O*8+this.phase)*.45,S.rotation.x=-2.2+Math.cos(O*8+this.phase)*.45,p.rotation.y=Math.sin(O*2.2)*.2,y.rotation.y=O*4,_.emissiveIntensity=2.6+Math.sin(O*6)*.6;return}_.emissiveIntensity=1.9;const q=(Math.sin(O*.28+this.phase)+1)*.5,ot=Math.max(0,Math.min(1,(q-.35)/.3)),I=new B().lerpVectors(this.homePos,this.patrolTarget,ot),g=I.x-u.position.x,E=I.z-u.position.z,P=Math.hypot(g,E)>.08;if(u.position.lerp(I,Math.min(1,N*2.2)),P){const nt=Math.atan2(g,E);u.rotation.y=nt;const H=Math.sin(O*6.5)*.38;f.rotation.x=H,h.rotation.x=-H}else u.rotation.y=Me.lerp(u.rotation.y,ot>.5?0:Math.PI,N*4),f.rotation.x=0,h.rotation.x=0;L.rotation.x=Math.sin(O*9+this.phase)*.24,S.rotation.x=Math.cos(O*9+this.phase)*.24,p.rotation.y=Math.sin(O*1.4+this.phase)*.28,y.rotation.y=O*2.2}}}function o0(i){const t=new Pt;t.name="zone-mothership",t.visible=!1;const e=[],n=[],s=0,o=9.5,a=-24,r=24,l=-30,c=22,d=new Ot({map:i.monolithColor||null,normalMap:i.monolithNormal||null,color:11189452,metalness:.72,roughness:.28}),u=new Ot({color:2239542,metalness:.78,roughness:.32}),m=new Ot({map:i.chamberFloorColor||i.monolithColor||null,color:12111064,metalness:.55,roughness:.35}),x=new Ot({color:58879,emissive:58879,emissiveIntensity:1.5}),_=new Ot({color:16757504,emissive:16757504,emissiveIntensity:1.5}),M=r-a,f=c-l,h=(l+c)*.5,T=new X(new st(M+2,.6,f+2),m);T.position.set(0,-.3,h),T.receiveShadow=!0,t.add(T),n.push(T);const y=new X(new st(M+2,.6,f+2),u);y.position.set(0,o+.3,h),t.add(y),n.push(y);for(let j=-24;j<=18;j+=8){const Q=new X(new st(M,.6,.8),d);Q.position.set(0,o-.3,j),t.add(Q);const ft=new X(new st(M*.72,.12,.25),x);ft.position.set(0,o-.62,j),t.add(ft)}[{id:"ship-w",x:a-.5,z:h,w:1,d:f},{id:"ship-e",x:r+.5,z:h,w:1,d:f},{id:"ship-s",x:0,z:c+.5,w:M,d:1},{id:"ship-n-low",x:0,z:l-.5,w:M,d:1,h:2.2,y:1.1},{id:"ship-n-top",x:0,z:l-.5,w:M,d:1,h:2.5,y:8.25}].forEach(j=>{const Q=j.h||o,ft=j.y||Q*.5,pt=new X(new st(j.w,Q,j.d),d);pt.position.set(j.x,ft,j.z),t.add(pt),n.push(pt)}),bn(e,{id:"ship-col-w",type:"wall",minX:a-1.2,maxX:a,minY:0,maxY:o,minZ:l,maxZ:c}),bn(e,{id:"ship-col-e",type:"wall",minX:r,maxX:r+1.2,minY:0,maxY:o,minZ:l,maxZ:c}),bn(e,{id:"ship-col-s",type:"wall",minX:a,maxX:r,minY:0,maxY:o,minZ:c,maxZ:c+1.2}),bn(e,{id:"ship-col-n",type:"wall",minX:a,maxX:r,minY:0,maxY:o,minZ:l-1.2,maxZ:l});const F=new ee({color:1459302,transparent:!0,opacity:.22}),C=new X(new mn(M-2,5.2),F);C.position.set(0,4.7,l-.1),t.add(C);const L=new Pt;L.position.set(0,6,-95),t.add(L);const A=new X(new ze(42,3.6,12,64),new ee({color:6084863}));A.rotation.x=Math.PI*.34,A.rotation.y=.25,L.add(A);const S=new Ke,w=new Float32Array(300*3);for(let j=0;j<300;j++)w[j*3]=(Math.random()-.5)*180,w[j*3+1]=(Math.random()-.5)*90,w[j*3+2]=-15-Math.random()*60;S.setAttribute("position",new an(w,3)),L.add(new ca(S,new To({color:16777215,size:.65})));const D=new X(new ce(2.6,3,1,8),u);D.position.set(0,.5,-16),t.add(D),n.push(D),bn(e,{id:"ship-tactable",type:"prop",minX:-2.7,maxX:2.7,minY:0,maxY:2.5,minZ:-18.7,maxZ:-13.3});const V=new X(new ze(1.5,.06,8,36),x);V.position.set(0,2,-16),V.rotation.x=Math.PI*.38,t.add(V);const z=new X(new Ln(.45,0),_);z.position.set(0,2,-16),t.add(z);const N=new X(new st(2.4,1.1,4.4),u);N.position.set(-15,.55,-10),t.add(N),bn(e,{id:"ship-w-console",type:"prop",minX:-16.4,maxX:-13.6,minY:0,maxY:2.5,minZ:-12.4,maxZ:-7.6});const O=new X(new mn(3.2,1.8),new ee({color:16751172,transparent:!0,opacity:.45,side:Ce}));O.position.set(-14.2,2.2,-10),O.rotation.y=Math.PI/2,t.add(O);const q=new X(new st(2.4,1.1,4.4),u);q.position.set(15,.55,-10),t.add(q),bn(e,{id:"ship-e-console",type:"prop",minX:13.6,maxX:16.4,minY:0,maxY:2.5,minZ:-12.4,maxZ:-7.6});const ot=new X(new ze(1.75,.14,10,32),x);ot.position.set(18.5,4.2,-10),t.add(ot);const I=new X(new ce(.42,.42,o,16),new ee({color:7272191,transparent:!0,opacity:.65,blending:xe}));I.position.set(18.5,o*.5,-10),t.add(I);for(let j=-6;j<=10;j+=6)for(const Q of[-20.5,20.5]){const ft=new X(new st(1.6,3.8,2.6),u);ft.position.set(Q,1.9,j),t.add(ft);const pt=new X(new st(.1,2.8,.2),Q<0?_:x);pt.position.set(Q+(Q<0?.85:-.85),2,j),t.add(pt)}const g=new Pn(8974079,12,42,1.1);g.position.set(0,7.2,-14),t.add(g);const E=new Pn(58879,10,34,1.2);E.position.set(0,7,10),t.add(E);const P=new Pn(16755285,8,22,1.3);P.position.set(-12,5,-10),t.add(P);const nt=wl({id:"robot-claude",name:"CLAUDE",role:"ARCHITECT AI",primaryHex:14251845,accentHex:16757504,glowHexStr:"#ffb300",homePos:new B(-12.6,0,-10),patrolTarget:new B(-4.2,0,-15),celebratePos:new B(-2.6,0,1.5),dialogueLines:["CLAUDE: Refactoring Slipspace navigation heuristics across all three Ringworld sectors.","CLAUDE: Caldera, Cryo, and Void telemetry synced cleanly — zero anomalous regressions.","CLAUDE: Step onto the South Teleporter Pad whenever you are ready to redeploy to the Valley."],congratulationLine:"CLAUDE: Outstanding work, Spartan! All 6 beacons are online and every portal battlefield is cleared. Welcome home!"});t.add(nt.root);const H=wl({id:"robot-gemini",name:"GEMINI",role:"MULTIMODAL AI",primaryHex:12769518,accentHex:58879,glowHexStr:"#00e5ff",homePos:new B(12.6,0,-10),patrolTarget:new B(4.2,0,-15),celebratePos:new B(2.6,0,1.5),dialogueLines:["GEMINI: Warp Core harmonics stabilized at 99.4%. Analyzing Forerunner glyph resonance.","GEMINI: Cryo Spire & Void Citadel portal frequencies are locked into our tactical array.","GEMINI: Claude and I have mapped all six Ringworld beacons for your next sortie!"],congratulationLine:"GEMINI: Congratulations! Caldera, Cryo Spire, and Void Citadel are 100% secured — Ringworld Vanguard mission complete!"});t.add(H.root);const G=[];for(let j=0;j<2;j++){const Q=new Pt,ft=new X(new Ln(.32,1),d),pt=new X(new cn(.12,8,8),j===0?x:_);pt.position.z=.28,Q.add(ft,pt),t.add(Q),G.push({group:Q,offset:j*Math.PI,radiusX:11+j*3,zCenter:-2+j*6})}const J=Ro(t,e,n,{x:0,y:0,z:16.5,colorHex:58879,label:"mothership-return"}),ut=[nt,H];return{id:"mothership",name:"UNSC-AETHER MOTHERSHIP",subtitle:"ORBITAL COMMAND // CLAUDE & GEMINI AI DECK",root:t,colliders:e,solidHitMeshes:n,spawnPoint:new B(0,0,8),spawnYaw:0,worldRadius:23,gravity:-24,fogColor:726562,fogDensity:.005,skyColor:264464,sunColor:12118271,hemiSky:9236223,hemiGround:1713716,extractionPortal:null,returnPortal:J,interactables:ut,setCelebrationMode(j){nt.setCelebrationMode(j),H.setCelebrationMode(j)},getWalkableHeight:()=>s,getCeilingHeight:(j,Q)=>j>=a&&j<=r&&Q>=l&&Q<=c?o:1/0,update(j,Q){V.rotation.z=Q*.7,z.rotation.y=Q*1.2,ot.rotation.y=Q*1.1,ot.rotation.x=Math.sin(Q*.9)*.4,A.rotation.z=Q*.06,nt.update(j,Q),H.update(j,Q);for(const ft of G){const pt=Q*.8+ft.offset;ft.group.position.set(Math.cos(pt)*ft.radiusX,3.4+Math.sin(Q*2.5+ft.offset)*.35,ft.zCenter+Math.sin(pt)*6.5),ft.group.rotation.y=-pt}J.vortexMat.opacity=.48+Math.sin(Q*4.5)*.14,J.padRing.scale.setScalar(1+Math.sin(Q*3)*.06)}}}function r0(i){const t=new Pt;t.visible=!1;const e=1100,n=new Float32Array(e*3),s=new Float32Array(e*3);for(let g=0;g<e;g++){const E=(g*73+19)%997/997,P=(g*151+43)%991/991,nt=E*Math.PI*2,H=Math.acos(2*P-1),G=135+g*37%110;n[g*3]=G*Math.sin(H)*Math.cos(nt),n[g*3+1]=G*Math.cos(H),n[g*3+2]=G*Math.sin(H)*Math.sin(nt);const J=g%5;J===0?(s[g*3]=.65,s[g*3+1]=.9,s[g*3+2]=1):J===1?(s[g*3]=1,s[g*3+1]=.88,s[g*3+2]=.68):(s[g*3]=.94,s[g*3+1]=.97,s[g*3+2]=1)}const o=new Ke;o.setAttribute("position",new an(n,3)),o.setAttribute("color",new an(s,3));const a=new ca(o,new To({size:.9,vertexColors:!0,transparent:!0,opacity:.95,sizeAttenuation:!0}));t.add(a);const r=new Pt;r.position.set(-14,-26,48),r.rotation.set(Math.PI*.36,.24,-.32);const l=new X(new ze(62,3.4,18,96),new Ot({color:2841938,emissive:865860,emissiveIntensity:.65,roughness:.5,metalness:.35}));r.add(l);const c=new X(new ze(62,3.85,12,96),new ee({color:58879,transparent:!0,opacity:.16,wireframe:!1}));r.add(c),t.add(r);const d=new Pt;t.add(d);const u=new Ot({map:(i==null?void 0:i.forerunnerMetal)||null,normalMap:(i==null?void 0:i.forerunnerMetalNormal)||null,color:9347253,metalness:.78,roughness:.3}),m=new Ot({color:1976374,metalness:.85,roughness:.28}),x=new Ot({color:58879,emissive:58879,emissiveIntensity:2.2,roughness:.2}),_=new Ot({color:16757504,emissive:16757504,emissiveIntensity:1.4,roughness:.25}),M=new X(new st(4.4,2.5,18.5),u);d.add(M);const f=new X(new st(2.6,1.1,14.2),m);f.position.set(0,1.55,.4),d.add(f);const h=new X(new st(2.2,1,13),m);h.position.set(0,-1.45,.8),d.add(h);for(const g of[-1,1]){const E=new X(new st(1.35,1.35,9.2),u);E.position.set(g*1.45,.15,-10.4),d.add(E);const P=new X(new Sn(.75,2.6,4),m);P.rotation.x=-Math.PI/2,P.rotation.z=Math.PI/4,P.position.set(g*1.45,.15,-16.1),d.add(P);const nt=new X(new st(.18,.24,7.6),x);nt.position.set(g*1.45,.9,-9.8),d.add(nt)}const T=new X(new st(1.9,1.6,3.6),u);T.position.set(0,2.55,2.6),d.add(T);const y=new X(new st(3.2,.95,2.7),m);y.position.set(0,3.55,2.2),d.add(y);const p=new X(new st(2.7,.22,.18),_);p.position.set(0,3.55,.82),d.add(p);const F=[[-4.1,.55,8.6],[4.1,.55,8.6],[-1.4,-.35,9.5],[1.4,-.35,9.5]];for(const g of[-1,1]){const E=new X(new st(3.8,.9,7.4),u);E.position.set(g*3.1,.2,4.4),d.add(E);const P=new X(new st(1.9,1.85,8.8),m);P.position.set(g*4.1,.55,4.5),d.add(P)}const C=[],L=new ee({color:12122367,transparent:!0,opacity:.92}),A=new ee({color:58879,transparent:!0,opacity:.65});for(const[g,E,P]of F){const nt=new X(new ce(.62,.8,1.1,14),m);nt.rotation.x=Math.PI/2,nt.position.set(g,E,P-.35),d.add(nt);const H=new X(new cn(.58,12,12),L);H.position.set(g,E,P+.15),d.add(H);const G=new X(new Sn(.72,5.4,14),A);G.rotation.x=Math.PI/2,G.position.set(g,E,P+2.7),d.add(G),C.push(G)}const S=new Pn(58879,9,60);S.position.set(0,.3,12.2),d.add(S);const w=48,D=[],V=new st(.16,.16,1.8),z=new ee({color:5107967,transparent:!0,opacity:.72});for(let g=0;g<w;g++){const E=new X(V,z.clone());t.add(E),D.push({mesh:E,life:g/w,thrusterIdx:g%F.length,spreadX:(g*17%11-5)*.06,spreadY:(g*23%11-5)*.06})}const N=new ee({color:10418175,transparent:!0,opacity:0,side:Ce}),O=new X(new ze(6.5,.65,16,48),N);O.visible=!1,t.add(O);let q=0;function ot(){for(let g=0;g<D.length;g++){const E=D[g];E.life=g/D.length;const[P,nt,H]=F[E.thrusterIdx];E.mesh.position.set(d.position.x+P+E.spreadX,d.position.y+nt+E.spreadY,d.position.z+H+2+E.life*16),E.mesh.material.opacity=.7*(1-E.life)}}function I(){q=0,d.position.set(0,1.5,4),d.rotation.set(.03,0,-.02),O.visible=!1,O.scale.setScalar(.2),N.opacity=0,ot()}return I(),{id:"outro_space",name:"ORBITAL DEPARTURE",subtitle:"UNSC-AETHER // SLIPSPACE TRANSIT",root:t,colliders:[],solidHitMeshes:[],spawnPoint:new B(0,0,0),spawnYaw:0,worldRadius:240,gravity:0,fogColor:132623,fogDensity:.001,skyColor:132364,sunColor:14677247,hemiSky:6737151,hemiGround:791588,extractionPortal:null,returnPortal:null,interactables:[],getWalkableHeight:()=>0,getCeilingHeight:()=>1/0,resetCutscene:I,getCutsceneTime:()=>q,getShipPosition:()=>d.position.clone(),update(g,E,P){q+=g;const nt=3.5+Math.pow(q,1.65)*2.2;d.position.z-=nt*g,d.position.y=1.5+q*.72+Math.sin(q*1.3)*.14,d.rotation.z=-.05*Math.sin(q*.65),d.rotation.x=.03+Math.min(.07,q*.012);const H=.95+Math.min(1.6,q*.25)+Math.sin(E*28)*.14;for(const G of C)G.scale.set(1+Math.sin(E*22)*.08,H,1+Math.cos(E*22)*.08);S.intensity=8+Math.min(10,q*1.8)+Math.sin(E*24)*1.5;for(const G of D){if(G.life+=g*1.45,G.life>=1){G.life-=1;const[J,ut,j]=F[G.thrusterIdx];G.mesh.position.set(d.position.x+J+G.spreadX,d.position.y+ut+G.spreadY,d.position.z+j+1.5)}else G.mesh.position.z+=(14+nt*.35)*g;G.mesh.material.opacity=Math.max(0,.72*(1-G.life))}if(q>=4.9){const G=Math.min(1.5,q-4.9);O.visible=!0,O.position.set(d.position.x,d.position.y,d.position.z-12),O.scale.setScalar(.35+G*2.4),N.opacity=Math.max(0,Math.sin(Math.min(1,G/1.3)*Math.PI)*.95),O.rotation.z=E*2.2}P&&(P.position.set(15.5-q*.55,5.2+q*.32,15.5-q*1.6),P.lookAt(d.position.x,d.position.y+.4,d.position.z-2.5)),a.rotation.y=E*.004,r.rotation.z=-.32+Math.sin(E*.05)*.02}}}function a0(i,t){const e=n0(t),n=i0(t),s=s0(t),o=o0(t),a=r0(t),r={caldera:e,cryo:n,void:s,mothership:o,outro_space:a};for(const l of Object.values(r))i.add(l.root);return r}const El=7.5,l0=12.5,c0=9.5,h0=-24,gi=.46,d0=1.9;function u0(i,t,e,n,{getGravity:s=()=>h0,getWorldRadius:o=()=>Cs}={}){const a=new Pt;a.name="spartan-player",i.add(a);const r=new Ot({color:1778216,roughness:.72,metalness:.25}),l=new Ot({map:t.armorColor||null,color:6452048,metalness:.45,roughness:.48}),c=new Ot({map:t.armorColor||null,color:4543032,metalness:.5,roughness:.44}),d=new Ot({color:16757504,metalness:.92,roughness:.12,emissive:6699008,emissiveIntensity:.45}),u=new Ot({color:58879,emissive:58879,emissiveIntensity:1.4,roughness:.2}),m=new Ot({color:2436147,metalness:.68,roughness:.34}),x=new Ot({color:3884366,metalness:.55,roughness:.42});function _(gt,jt,b=!0){const Y=new X(gt,jt);return Y.castShadow=b,Y.receiveShadow=!0,Y}const M=new Pt;a.add(M);const f=new Pt;f.position.set(0,.96,0),M.add(f);const h=_(new st(.42,.18,.28),r);f.add(h);const T=_(new st(.46,.12,.31),c);T.position.y=.04,f.add(T);const y=new Pt;y.position.set(0,.1,0),f.add(y);const p=_(new st(.38,.24,.26),r);p.position.y=.14,y.add(p);const F=_(new st(.4,.18,.28),c);F.position.set(0,.15,-.01),y.add(F);const C=_(new st(.52,.34,.34),l);C.position.set(0,.4,0),y.add(C);const L=_(new st(.46,.24,.12),l);L.position.set(0,.42,-.15),L.rotation.x=.14,y.add(L);const A=_(new st(.42,.1,.28),c);A.position.set(0,.58,-.02),y.add(A);const S=_(new st(.36,.38,.18),c);S.position.set(0,.4,.22),y.add(S);const w=_(new st(.3,.1,.14),l);w.position.set(0,.58,.2),y.add(w);for(const gt of[-1,1]){const jt=_(new st(.05,.22,.04),u,!1);jt.position.set(gt*.1,.4,.31),y.add(jt)}const D=new Pt;D.position.set(0,.65,-.01),y.add(D);const V=_(new ce(.09,.11,.12,8),r);V.position.y=.04,D.add(V);const z=_(new st(.25,.26,.3),l);z.position.set(0,.19,0),D.add(z);const N=_(new st(.2,.08,.28),c);N.position.set(0,.33,.02),D.add(N);const O=_(new st(.27,.06,.14),l);O.position.set(0,.27,-.11),O.rotation.x=.22,D.add(O);const q=_(new st(.22,.11,.06),d,!1);q.position.set(0,.2,-.14),q.rotation.x=-.08,D.add(q);const ot=_(new st(.21,.09,.12),c);ot.position.set(0,.11,-.12),D.add(ot);function I(gt){const jt=new Pt;jt.position.set(gt*.33,.5,0),y.add(jt);const b=_(new st(.21,.2,.24),l);b.position.set(gt*.04,.02,0),b.rotation.z=gt*-.26,jt.add(b);const Y=_(new ce(.068,.065,.28,8),r);Y.position.set(gt*.02,-.14,0),jt.add(Y);const rt=_(new st(.14,.2,.15),c);rt.position.set(gt*.02,-.14,0),jt.add(rt);const et=new Pt;et.position.set(gt*.02,-.29,0),jt.add(et);const tt=_(new ce(.06,.052,.26,8),r);tt.position.set(0,-.13,0),et.add(tt);const wt=_(new st(.13,.22,.14),l);wt.position.set(0,-.13,0),et.add(wt);const Et=_(new st(.09,.1,.11),r);return Et.position.set(0,-.27,-.01),et.add(Et),{shoulderPivot:jt,elbowPivot:et,hand:Et}}const g=I(-1),E=I(1),P=new Pt;P.position.set(.24,.34,-.28),y.add(P);const nt=new Pt;P.add(nt);const H=_(new st(.075,.13,.56),m);H.position.set(0,0,-.08),nt.add(H);const G=_(new st(.068,.07,.44),x);G.position.set(0,.085,-.14),nt.add(G);const J=_(new st(.064,.05,.15),m);J.position.set(0,.125,-.02),J.rotation.x=.28,nt.add(J);const ut=_(new st(.044,.028,.015),u,!1);ut.position.set(0,.128,.05),nt.add(ut);const j=_(new ce(.018,.02,.24,8),x);j.rotation.x=Math.PI/2,j.position.set(0,.02,-.44),nt.add(j);const Q=_(new st(.05,.11,.06),m);Q.position.set(0,-.09,-.06),Q.rotation.x=.25,nt.add(Q);const ft=_(new st(.048,.12,.08),x);ft.position.set(0,-.09,.11),ft.rotation.x=-.16,nt.add(ft);const pt=new Ue;pt.position.set(0,.022,-.58),nt.add(pt);const Nt=new Pt;Nt.visible=!1,P.add(Nt);const zt=new Ot({color:6036862,metalness:.72,roughness:.28}),te=new Ot({color:9378376,metalness:.65,roughness:.32}),$=new Ot({color:65450,emissive:65450,emissiveIntensity:1.8,roughness:.15}),ie=_(new st(.052,.13,.068),te);ie.position.set(0,-.06,.02),ie.rotation.x=.28,Nt.add(ie);const Zt=_(new st(.074,.068,.34),zt);Zt.position.set(0,.065,-.1),Zt.rotation.x=.1,Nt.add(Zt);const Xt=_(new st(.07,.058,.3),zt);Xt.position.set(0,-.02,-.09),Xt.rotation.x=-.08,Nt.add(Xt);const St=_(new st(.055,.045,.2),$,!1);St.position.set(0,.025,-.08),Nt.add(St);const Vt=new Ue;Vt.position.set(0,.025,-.32),Nt.add(Vt);const Tt=new ee({color:2293691,transparent:!0,opacity:.9,blending:xe,depthWrite:!1}),R=new X(new cn(.09,12,12),Tt);R.position.set(0,.025,-.3),R.visible=!1,Nt.add(R);const v=new Pt;v.visible=!1,P.add(v);const W=new Ot({color:2765114,metalness:.82,roughness:.25}),at=new Ot({color:16757504,metalness:.85,roughness:.2,emissive:5579264,emissiveIntensity:.45}),dt=new ee({color:16774064}),lt=new Ot({color:16734720,emissive:16730112,emissiveIntensity:2.3,transparent:!0,opacity:.92,roughness:.15}),At=_(new ce(.026,.03,.26,8),W);At.rotation.x=Math.PI*.42,At.position.set(0,-.02,.04),v.add(At);const yt=_(new st(.24,.075,.09),at);yt.position.set(0,.04,-.08),v.add(yt);for(const gt of[-1,1]){const jt=new X(new st(.032,.09,1.18),lt);jt.position.set(gt*.07,.07,-.68),jt.rotation.x=-.06,jt.rotation.y=gt*.04,v.add(jt);const b=new X(new st(.015,.042,1.14),dt);b.position.set(gt*.07,.07,-.68),b.rotation.x=-.06,b.rotation.y=gt*.04,v.add(b);const Y=new Sn(.048,.28,4);Y.rotateX(-Math.PI/2);const rt=new X(Y,lt);rt.position.set(gt*.024,.105,-1.36),v.add(rt)}const Ct=[],Kt=new Sn(.065,.26,6);for(let gt=0;gt<14;gt++){const jt=gt%2===0,b=new ee({color:jt?16763938:16729344,transparent:!0,opacity:.85,blending:xe,depthWrite:!1}),Y=new X(Kt,b),rt=gt%2===0?-1:1,et=-.18-gt/14*1.15;Y.position.set(rt*.068,.14,et),v.add(Y),Ct.push({mesh:Y,mat:b,baseX:rt*.068,baseZ:et,phase:gt*1.37,speed:8+gt%4*2.2})}const Mt=new Pn(16738816,0,9.5);Mt.position.set(0,.15,-.72),v.add(Mt);const Rt=new Ue;Rt.position.set(0,.08,-1.28),v.add(Rt);function $t(gt){const jt=new Pt;jt.position.set(gt*.14,-.04,0),f.add(jt);const b=_(new ce(.082,.072,.42,8),r);b.position.set(0,-.21,0),jt.add(b);const Y=_(new st(.17,.32,.19),l);Y.position.set(0,-.2,0),jt.add(Y);const rt=new Pt;rt.position.set(0,-.43,0),jt.add(rt);const et=_(new st(.15,.12,.14),c);et.position.set(0,.01,-.05),rt.add(et);const tt=_(new ce(.068,.058,.4,8),r);tt.position.set(0,-.2,0),rt.add(tt);const wt=_(new st(.16,.32,.18),l);wt.position.set(0,-.19,.01),rt.add(wt);const Et=_(new st(.17,.12,.28),c);return Et.position.set(0,-.42,-.04),rt.add(Et),{hipPivot:jt,kneePivot:rt}}const kt=$t(-1),Dt=$t(1),It=new B(qe.x,n(qe.x,qe.z),qe.z),Ut=new B(0,0,0);let Yt=!0,K=!1,U=!1,k=!1,it=0,ht=0,_t=0,bt=qe.yaw,Z="rifle",xt=0,mt=null,vt=0,ct=.34,qt=0,Lt=0;a.position.copy(It),a.rotation.y=bt;function re(gt){const jt=gt.y+.25,b=gt.y+d0;for(const et of e){if(b<=et.minY||jt>=et.maxY)continue;const tt=Math.max(et.minX,Math.min(gt.x,et.maxX)),wt=Math.max(et.minZ,Math.min(gt.z,et.maxZ)),Et=gt.x-tt,Wt=gt.z-wt,Ht=Et*Et+Wt*Wt;if(Ht<gi*gi){const Jt=Math.sqrt(Ht);if(Jt>1e-4){const ne=gi-Jt;gt.x+=Et/Jt*ne,gt.z+=Wt/Jt*ne}else{const ne=Math.abs(gt.x-et.minX),Gt=Math.abs(et.maxX-gt.x),de=Math.abs(gt.z-et.minZ),Re=Math.abs(et.maxZ-gt.z),Ae=Math.min(ne,Gt,de,Re);Ae===ne?gt.x=et.minX-gi:Ae===Gt?gt.x=et.maxX+gi:Ae===de?gt.z=et.minZ-gi:gt.z=et.maxZ+gi}}}const Y=o(),rt=Math.hypot(gt.x,gt.z);if(rt>Y){const et=Y/rt;gt.x*=et,gt.z*=et}}function ae(gt=2.2){Lt=Math.max(Lt,gt)}function Se(gt,jt=0){mt&&(mt.setOccupied(!1),mt=null,P.visible=!0,a.quaternion.identity()),It.copy(gt),Ut.set(0,0,0),Yt=!0,Lt=0,bt=jt,a.position.copy(It),a.rotation.y=bt}function se(gt){if(gt!==mt){if(mt){const jt=mt.getExitPosition();mt.setOccupied(!1),mt=null,It.copy(jt),Ut.set(0,0,0),a.quaternion.identity(),a.position.copy(It),a.rotation.y=bt,f.position.y=.96,P.visible=!0}gt&&(mt=gt,mt.setOccupied(!0),Ut.set(0,0,0),P.visible=!1,R.visible=!1)}}function ue(gt){gt==="flame_sword"?Z="flame_sword":gt==="plasma_pistol"?Z="plasma_pistol":Z="rifle",nt.visible=Z==="rifle",Nt.visible=Z==="plasma_pistol",v.visible=Z==="flame_sword",Z!=="plasma_pistol"&&(R.visible=!1),Mt.intensity=Z==="flame_sword"?3.8:0}function me(gt=0){vt=ct,qt=gt%2}function oe(gt,jt,b=17.5){k||mt||(Ut.x=gt*b,Ut.z=jt*b,Yt&&(Ut.y=Math.max(Ut.y,3.6),Yt=!1))}function Ee(gt){if(xt=Math.max(0,Math.min(1,gt||0)),Z==="plasma_pistol"&&xt>.03&&!mt){R.visible=!0;const jt=.35+xt*1.15;R.scale.setScalar(jt),Tt.opacity=.45+xt*.55,$.emissiveIntensity=1.8+xt*2.8}else R.visible=!1,$.emissiveIntensity=1.8}function le(){mt&&(mt.setOccupied(!1),mt=null,P.visible=!0,a.quaternion.identity());const gt=n(qe.x,qe.z);It.set(qe.x,gt,qe.z),Ut.set(0,0,0),Yt=!0,K=!1,U=!1,k=!1,it=0,_t=0,bt=qe.yaw,M.rotation.set(0,0,0),M.position.set(0,0,0),f.position.y=.96,a.position.copy(It),a.rotation.y=bt}function fe(gt,jt,b={}){const Y=b.yaw??bt,rt=b.pitch??0,et=!!b.ads;if(bt=Y,mt&&!k){const we=mt.getDriverSeatWorldTransform(),$e=mt.getPosition();It.copy($e),Yt=!0,K=mt.getSpeed()>.5,U=!1,a.position.copy(we.position),a.quaternion.copy(we.quaternion),M.rotation.set(0,0,0),M.position.set(0,0,0),f.position.y=.34,y.rotation.x=-.14,D.rotation.x=.08,kt.hipPivot.rotation.x=1.25,Dt.hipPivot.rotation.x=1.25,kt.kneePivot.rotation.x=-1.35,Dt.kneePivot.rotation.x=-1.35,E.shoulderPivot.rotation.x=1.1,E.shoulderPivot.rotation.z=-.08,E.elbowPivot.rotation.x=.45,g.shoulderPivot.rotation.x=1.1,g.shoulderPivot.rotation.z=.08,g.shoulderPivot.rotation.y=0,g.elbowPivot.rotation.x=.45,P.visible=!1;return}if(a.rotation.y=bt,k){K=!1,U=!1,it=Math.min(1,it+gt*3.2),M.rotation.x=Me.lerp(0,Math.PI*.46,it),M.position.y=Me.lerp(0,.16,it);const we=n(It.x,It.z,It.y);It.y>we&&(Ut.y+=s()*gt,It.y=Math.max(we,It.y+Ut.y*gt)),a.position.copy(It);return}Lt>0&&(Lt=Math.max(0,Lt-gt));const tt=Lt>0?.58:1;it=0,M.rotation.set(0,0,0),M.position.set(0,0,0);let wt=(b.forward?1:0)-(b.backward?1:0),Et=(b.right?1:0)-(b.left?1:0);const Wt=wt!==0||Et!==0;K=Wt,U=!!b.sprint&&wt>0&&!et&&Lt<=0;const Ht=(U?l0:El)*tt;if(Wt){const we=Math.hypot(wt,Et);wt/=we,Et/=we;const $e=Math.sin(Y),en=Math.cos(Y),Ds=-$e*wt+en*Et,yc=-en*wt-$e*Et,ua=Yt?18:8;Ut.x=Me.lerp(Ut.x,Ds*Ht,Math.min(1,ua*gt)),Ut.z=Me.lerp(Ut.z,yc*Ht,Math.min(1,ua*gt))}else{const we=Yt?15:3;Ut.x=Me.lerp(Ut.x,0,Math.min(1,we*gt)),Ut.z=Me.lerp(Ut.z,0,Math.min(1,we*gt))}b.jump&&Yt&&(Ut.y=c0,Yt=!1),Ut.y+=s()*gt,It.x+=Ut.x*gt,It.z+=Ut.z*gt,re(It),It.y+=Ut.y*gt;const Jt=n(It.x,It.z,It.y);Jt<-20&&It.y<-14?(It.set(0,.2,34),Ut.set(0,0,0),Yt=!0):It.y<=Jt+.02&&Ut.y<=0?(It.y=Jt,Ut.y=0,Yt=!0):It.y>Jt+.08&&(Yt=!1),a.position.copy(It);const ne=Math.hypot(Ut.x,Ut.z);Yt&&ne>.4&&(ht+=gt*(U?13.5:9.2)),_t=Math.max(0,_t-gt*7.5);const Gt=Yt?Math.min(1,ne/El)*(U?.68:.48):0,de=Math.sin(ht)*Gt,Re=Yt?Math.max(0,-Math.sin(ht))*Gt*.85:.55,Ae=Yt?Math.max(0,Math.sin(ht))*Gt*.85:.35;Yt?(kt.hipPivot.rotation.x=de,Dt.hipPivot.rotation.x=-de,kt.kneePivot.rotation.x=-Re,Dt.kneePivot.rotation.x=-Ae):(kt.hipPivot.rotation.x=Me.lerp(kt.hipPivot.rotation.x,.35,gt*8),Dt.hipPivot.rotation.x=Me.lerp(Dt.hipPivot.rotation.x,-.25,gt*8),kt.kneePivot.rotation.x=Me.lerp(kt.kneePivot.rotation.x,-.6,gt*8),Dt.kneePivot.rotation.x=Me.lerp(Dt.kneePivot.rotation.x,-.35,gt*8));const je=Math.sin(jt*2.4)*.014,be=Yt?Math.abs(Math.cos(ht))*Gt*.07:0;f.position.y=.96+je+be;const Qt=U?-.14:-.04;y.rotation.x=rt*.62+Qt,D.rotation.x=rt*.38;const ln=et?1:0,_e=Z==="flame_sword";vt>0&&(vt=Math.max(0,vt-gt));const hn=vt>0?1-vt/ct:0,Ze=vt>0?Math.sin(hn*Math.PI):0,He=qt===0?1:-1;if(_e&&!mt){Mt.intensity=3.6+Math.sin(jt*26)*.8+Ze*2.2;for(const we of Ct){const $e=Math.sin(jt*we.speed+we.phase),en=.75+.55*Math.sin(jt*(we.speed*1.4)+we.phase*2);we.mesh.position.x=we.baseX+$e*.025,we.mesh.position.y=.14+Math.abs($e)*.11,we.mesh.scale.set(.85+.3*en,.8+.7*en,.9),we.mesh.rotation.z=$e*.25,we.mat.opacity=.55+.4*en}}else Mt.intensity=0;const ci=_e?.32-Ze*.42*He:Me.lerp(.23,.16,ln),Ie=_e?.36+Ze*.18:Me.lerp(.34,.4,ln),gn=_e?-.22-Ze*.28:Me.lerp(-.28,-.24,ln)+_t*.07;P.position.x=Me.lerp(P.position.x,ci,Math.min(1,gt*18)),P.position.y=Me.lerp(P.position.y,Ie,Math.min(1,gt*18)),P.position.z=Me.lerp(P.position.z,gn,Math.min(1,gt*18)),P.rotation.x=_e?-.12-Ze*.65:_t*.14,P.rotation.y=_e?.18+Ze*1.15*He:Me.lerp(.06,0,ln),P.rotation.z=_e?He*.35+Ze*.8*He:0;const Dn=Yt?Math.cos(ht)*Gt*.08:0;_e?(E.shoulderPivot.rotation.x=.85+Dn+Ze*1.1,E.shoulderPivot.rotation.z=-.25-Ze*.45*He,E.elbowPivot.rotation.x=.55-Ze*.35,g.shoulderPivot.rotation.x=.45-Dn,g.shoulderPivot.rotation.z=.35,g.shoulderPivot.rotation.y=.15,g.elbowPivot.rotation.x=.7):(E.shoulderPivot.rotation.x=1.05+Dn-_t*.16,E.shoulderPivot.rotation.z=-.16,E.elbowPivot.rotation.x=.72+_t*.12,g.shoulderPivot.rotation.x=1.12-Dn,g.shoulderPivot.rotation.z=.42,g.shoulderPivot.rotation.y=.45,g.elbowPivot.rotation.x=.85)}return{group:a,update:fe,getPosition(){return It.clone()},getAimOrigin(){return new B(It.x,It.y+1.48,It.z)},getMuzzlePosition(){return a.updateMatrixWorld(!0),(Z==="plasma_pistol"?Vt:Z==="flame_sword"?Rt:pt).getWorldPosition(new B)},setActiveWeapon:ue,setPlasmaChargeVisual:Ee,triggerSwordSlash:me,applyLungeImpulse:oe,setInVehicle:se,teleportTo:Se,applyCryoSlow:ae,isCryoSlowed(){return Lt>0},isInVehicle(){return!!mt},isGrounded(){return Yt},isMoving(){return K},isSprinting(){return U},resetToSpawn:le,setDead(gt){k=!!gt},isDead(){return k},triggerRecoil(){_t=1}}}const f0=24,Tl=28,p0=36,bl=11,m0=2.15,fs=1.42,g0=4.6;function x0(i,t,e,n){const s=new Pt;s.name="warthog-buggy",i.add(s);const o=new Ot({map:t.armorColor||null,color:6254668,metalness:.48,roughness:.44}),a=new Ot({color:2107182,metalness:.72,roughness:.36}),r=new Ot({color:3489866,metalness:.65,roughness:.38}),l=new Ot({color:1448221,metalness:.1,roughness:.88}),c=new Ot({color:7109206,metalness:.62,roughness:.34}),d=new Ot({color:1777701,metalness:.2,roughness:.72}),u=new Ot({color:6736104,metalness:.85,roughness:.12,transparent:!0,opacity:.44}),m=new Ot({color:15137791,emissive:12515071,emissiveIntensity:2,roughness:.1}),x=new Ot({color:16726831,emissive:16720408,emissiveIntensity:1.5,roughness:.2}),_=new Ot({color:58879,emissive:58879,emissiveIntensity:1.4,roughness:.2});function M(v,W,at=!0){const dt=new X(v,W);return dt.castShadow=at,dt.receiveShadow=!0,dt}const f=new Pt;s.add(f);const h=M(new st(1.75,.28,4.15),a);h.position.set(0,.54,0),f.add(h);const T=M(new st(1.88,.14,2.3),a);T.position.set(0,.68,.05),f.add(T);for(const v of[-1,1]){const W=M(new st(.18,.42,2.45),o);W.position.set(v*.92,.86,.15),f.add(W)}const y=M(new st(1.62,.36,1.42),o);y.position.set(0,1,-1.42),y.rotation.x=.12,f.add(y);const p=M(new st(1.42,.32,.52),o);p.position.set(0,.86,-2.14),p.rotation.x=.36,f.add(p);const F=M(new st(1.72,.24,.24),r);F.position.set(0,.72,-2.38),f.add(F);for(const v of[-1,1]){const W=M(new st(.12,.46,.14),r);W.position.set(v*.56,.94,-2.38),W.rotation.x=-.22,f.add(W);const at=M(new ze(.08,.025,6,12),r,!1);at.position.set(v*.42,.62,-2.48),f.add(at);const dt=M(new st(.24,.13,.08),m,!1);dt.position.set(v*.54,.92,-2.26),f.add(dt);const lt=M(new st(.42,.14,1.05),o);lt.position.set(v*1.04,1.15,-1.55),lt.rotation.z=v*-.14,f.add(lt);const At=M(new st(.44,.14,1.15),o);At.position.set(v*1.06,1.18,1.5),At.rotation.z=v*-.14,f.add(At);const yt=M(new st(.24,.12,.08),x,!1);yt.position.set(v*.66,.96,2.22),f.add(yt)}const C=M(new st(1.64,.34,.36),a);C.position.set(0,1.14,-.78),f.add(C);const L=M(new st(.55,.12,.04),_,!1);L.position.set(-.42,1.24,-.6),L.rotation.x=-.35,f.add(L);const A=new Pt;A.position.set(-.46,1.16,-.54),A.rotation.x=.48;const S=M(new ze(.16,.025,8,18),r,!1),w=M(new st(.28,.03,.02),r,!1);A.add(S,w),f.add(A);const D=M(new st(1.56,.56,.05),u,!1);D.position.set(0,1.52,-.68),D.rotation.x=.45,f.add(D);for(const v of[-1,1]){const W=M(new ce(.045,.045,.95,8),r);W.position.set(v*.82,1.54,-.62),W.rotation.x=.45,f.add(W);const at=M(new ce(.045,.045,1.5,8),r);at.rotation.x=Math.PI/2,at.position.set(v*.82,1.92,.25),f.add(at);const dt=M(new ce(.045,.045,.98,8),r);dt.position.set(v*.82,1.48,.96),dt.rotation.x=-.15,f.add(dt)}const V=M(new ce(.045,.045,1.72,8),r);V.rotation.z=Math.PI/2,V.position.set(0,1.92,-.2),f.add(V);const z=V.clone();z.position.z=.92,f.add(z);for(const v of[-1,1]){const W=M(new st(.52,.14,.52),d);W.position.set(v*.45,.78,-.02),f.add(W);const at=M(new st(.5,.68,.14),d);at.position.set(v*.45,1.12,.22),at.rotation.x=-.16,f.add(at)}const N=new Ue;N.position.set(-.45,.58,-.04),f.add(N);const O=M(new st(1.76,.46,1.65),o);O.position.set(0,.92,1.38),f.add(O);const q=M(new ce(.52,.58,.14,14),a);q.position.set(0,1.2,1.35),f.add(q);const ot=new Pt;ot.position.set(0,1.28,1.35),f.add(ot);const I=M(new ce(.11,.14,.95,10),r);I.position.set(0,.46,0),ot.add(I);const g=M(new st(.75,.08,.55),a);g.position.set(0,-.02,.42),ot.add(g);const E=new Pt;E.position.set(0,.95,0),ot.add(E);const P=M(new st(.28,.26,.68),r);P.position.set(0,0,-.05),E.add(P);const nt=M(new ce(.18,.18,.24,12),o);nt.rotation.z=Math.PI/2,nt.position.set(.24,-.06,0),E.add(nt);const H=M(new st(.76,.48,.06),o);H.position.set(0,.08,-.34),H.rotation.x=.18,E.add(H);const G=new Pt;G.position.set(0,.02,-.78),E.add(G);for(let v=0;v<3;v++){const W=v*Math.PI*2/3,at=M(new ce(.032,.032,1.05,8),a);at.rotation.x=Math.PI/2,at.position.set(Math.cos(W)*.065,Math.sin(W)*.065,0),G.add(at)}const J=M(new ce(.11,.11,.08,10),r);J.rotation.x=Math.PI/2,J.position.z=-.36,G.add(J);const j=[{x:-1.16,z:-1.55,isFront:!0},{x:1.16,z:-1.55,isFront:!0},{x:-1.18,z:1.5,isFront:!1},{x:1.18,z:1.5,isFront:!1}].map(v=>{const W=new Pt;W.position.set(v.x,.56,v.z),s.add(W);const at=M(new st(.48,.1,.14),r);at.position.set(v.x<0?.24:-.24,.08,0),at.rotation.z=v.x<0?-.22:.22,W.add(at);const dt=new Pt;W.add(dt);const lt=M(new ce(.56,.56,.44,18),l);lt.rotation.z=Math.PI/2,dt.add(lt);const At=M(new ce(.32,.32,.46,10),c);At.rotation.z=Math.PI/2,dt.add(At);const yt=M(new ce(.13,.13,.49,8),a,!1);return yt.rotation.z=Math.PI/2,dt.add(yt),{steerPivot:W,spinPivot:dt,isFront:v.isFront,localX:v.x,localZ:v.z}}),Q=new B(In.x,n(In.x,In.z),In.z);let ft=In.yaw,pt=0,Nt=0,zt=!1,te=0;const $=new B;s.position.copy(Q),s.rotation.y=ft;function ie(v){const W=v.y+.35,at=v.y+2.1;for(const lt of e){if(at<=lt.minY||W>=lt.maxY)continue;const At=Math.max(lt.minX,Math.min(v.x,lt.maxX)),yt=Math.max(lt.minZ,Math.min(v.z,lt.maxZ)),Ct=v.x-At,Kt=v.z-yt,Mt=Ct*Ct+Kt*Kt;if(Mt<fs*fs){const Rt=Math.sqrt(Mt);if(Rt>1e-4){const $t=Ct/Rt,kt=Kt/Rt;v.x+=$t*(fs-Rt),v.z+=kt*(fs-Rt),pt*=.68}else v.x+=fs,pt=0}}const dt=Math.hypot(v.x,v.z);if(dt>Cs-1.5){const lt=(Cs-1.5)/dt;v.x*=lt,v.z*=lt,pt*=.5}}function Zt(v,W,at,dt,lt){const At=Q.x+v*dt+W*at,yt=Q.z-v*at+W*dt;return n(At,yt,lt+1.6)}function Xt(v){const W=Math.sin(ft),at=Math.cos(ft),dt=Zt(-1.1,-1.5,W,at,Q.y),lt=Zt(1.1,-1.5,W,at,Q.y),At=Zt(-1.1,1.5,W,at,Q.y),yt=Zt(1.1,1.5,W,at,Q.y),Ct=(dt+lt+At+yt)*.25;Q.y>Ct+.12?(te-=22*v,Q.y=Math.max(Ct,Q.y+te*v)):(te=0,Q.y=Me.lerp(Q.y,Ct,Math.min(1,v*16)));const Kt=(dt+lt)*.5,Mt=(At+yt)*.5,Rt=(dt+At)*.5,$t=(lt+yt)*.5,kt=Math.atan2(Kt-Mt,3),Dt=Math.atan2(Rt-$t,2.2);f.rotation.x=Me.lerp(f.rotation.x,kt,Math.min(1,v*10)),f.rotation.z=Me.lerp(f.rotation.z,Dt,Math.min(1,v*10))}function St(){Q.set(In.x,n(In.x,In.z),In.z),ft=In.yaw,pt=0,Nt=0,te=0,zt=!1,$.set(0,0,0),f.rotation.set(0,0,0),s.position.copy(Q),s.rotation.y=ft}function Vt(v,W,at={}){const dt=(at.forward?1:0)-(at.backward?1:0),lt=(at.left?1:0)-(at.right?1:0),At=!!at.handbrake;if(zt){if(dt>0)pt=Math.min(f0,pt+Tl*v);else if(dt<0)pt>.5?pt=Math.max(0,pt-p0*v):pt=Math.max(-10,pt-Tl*.72*v);else{const Dt=bl*v;Math.abs(pt)<=Dt?pt=0:pt-=Math.sign(pt)*Dt}At&&(pt*=Math.max(0,1-v*2.4));const Mt=lt*.48;Nt=Me.lerp(Nt,Mt,Math.min(1,v*11));const Rt=Math.min(1,Math.abs(pt)/4.5),$t=pt>=-.1?1:-1,kt=At&&Math.abs(pt)>5?1.45:1;ft+=lt*m0*Rt*$t*kt*v}else{const Mt=bl*1.8*v;Math.abs(pt)<=Mt?pt=0:pt-=Math.sign(pt)*Mt,Nt=Me.lerp(Nt,0,Math.min(1,v*6))}const yt=Math.sin(ft),Ct=Math.cos(ft);$.set(-yt*pt,0,-Ct*pt),Q.x+=$.x*v,Q.z+=$.z*v,ie(Q),Xt(v),s.position.copy(Q),s.rotation.y=ft;const Kt=pt/.56*v;for(const Mt of j)Mt.isFront&&(Mt.steerPivot.rotation.y=Nt),Mt.spinPivot.rotation.x-=Kt;A.rotation.z=Nt*1.8,ot.rotation.y=zt?Math.sin(W*.7)*.12:Math.sin(W*.45)*.25}function Tt(){return s.updateMatrixWorld(!0),{position:N.getWorldPosition(new B),quaternion:s.getWorldQuaternion(new is)}}function R(){const v=Math.sin(ft),W=Math.cos(ft),at=[-2.25,2.25];for(const dt of at){const lt=Q.x+W*dt,At=Q.z-v*dt,yt=n(lt,At,Q.y+1.5);let Ct=!1;for(const Kt of e)if(lt>=Kt.minX-.5&&lt<=Kt.maxX+.5&&At>=Kt.minZ-.5&&At<=Kt.maxZ+.5&&yt+1.5>Kt.minY&&yt+.2<Kt.maxY){Ct=!0;break}if(!Ct)return new B(lt,yt,At)}return new B(Q.x,Q.y+.5,Q.z-2.4)}return{group:s,update:Vt,resetToSpawn:St,getPosition(){return Q.clone()},getVelocity(){return $.clone()},getSpeed(){return Math.abs(pt)},getYaw(){return ft},isOccupied(){return zt},setOccupied(v){zt=!!v},getDriverSeatWorldTransform:Tt,getExitPosition:R,getDistanceTo(v){return v?Math.hypot(v.x-Q.x,v.z-Q.z):1/0},canEnter(v){return zt||!v?!1:Math.hypot(v.x-Q.x,v.z-Q.z)<=g0&&Math.abs(v.y-Q.y)<3.5}}}const ps={right:.85,up:1.95,back:3.8,fov:60},oo={right:.58,up:1.82,back:1.95,fov:40},ro={right:0,up:3.1,back:7.4,fov:68},ms=-.65,gs=.72,Al=.0022,ao=1.85,xs=32,Rl=128,Cl=1.5,_0=3,Pl=.072,Ll=.22,v0=.45,Dl=.4;function M0(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function y0({scene:i,camera:t,domElement:e,player:n,vehicle:s=null,colliders:o=[],solidHitMeshes:a=[],getWalkableHeight:r,getCeilingHeight:l=()=>1/0,callbacks:c={}}){let d=qe.yaw,u=-.04,m=0,x=!1,_=ps.back,M=0;const f=new Set;let h=!1,T=!1,y="rifle",p=xs,F=Rl,C=!1,L=0,A=0,S=0,w=0,D=0,V=100,z=0,N=!1,O=0,q=0,ot=!1,I=[],g=null;const E=new Ml,P=new Ml,nt=new he(0,0),H=[],G=[],J=[],ut=[],j=[],Q=new Ln(.11,0),ft=new ee({color:16769674,transparent:!0,opacity:.95,blending:xe,depthWrite:!1}),pt=new X(Q,ft);pt.visible=!1,i.add(pt);const Nt=new Pn(16764774,0,8);i.add(Nt);let zt=0;const te=new ee({color:8320767,transparent:!0,opacity:.95,blending:xe,depthWrite:!1}),$=new ee({color:16767357,transparent:!0,opacity:.95,blending:xe,depthWrite:!1}),ie=new st(.055,.055,.055),Zt=new cn(1,10,10),Xt=new Kn(.35,.65,24),St=new ze(1.45,.075,6,18,Math.PI*.72);function Vt(){var Z,xt;return{activeWeapon:y,ammoInMag:p,magSize:xs,reserveAmmo:F,isReloading:C,reloadProgress:C?Math.min(1,L/Cl):0,plasmaBattery:Math.round(V),plasmaCharge:Number(z.toFixed(3)),isOvercharged:z>=Dl,swordTargetInRange:ot,isADS:x&&!((Z=n.isDead)!=null&&Z.call(n))&&!((xt=s==null?void 0:s.isOccupied)!=null&&xt.call(s))&&y!=="flame_sword",recoilBloom:Number(D.toFixed(3))}}function Tt(){var Z;(Z=c.onWeaponStateChange)==null||Z.call(c,Vt())}function R(Z){var mt,vt,ct;let xt="rifle";Z==="plasma_pistol"?xt="plasma_pistol":Z==="flame_sword"&&(xt="flame_sword"),xt!==y&&(y=xt,C=!1,L=0,A=0,N=!1,z=0,(mt=n.setPlasmaChargeVisual)==null||mt.call(n,0),(vt=n.setActiveWeapon)==null||vt.call(n,y),(ct=c.onWeaponSwitch)==null||ct.call(c,y),Tt())}function v(){var Z,xt,mt,vt;if(!((Z=n.isDead)!=null&&Z.call(n)||(xt=s==null?void 0:s.isOccupied)!=null&&xt.call(s))){if(y==="plasma_pistol"){V<100&&(V=Math.min(100,V+35),(mt=c.onReloadStart)==null||mt.call(c),Tt());return}C||p>=xs||F<=0||(C=!0,L=0,A=0,(vt=c.onReloadStart)==null||vt.call(c),Tt())}}function W(){var Z;p=xs,F=Rl,V=100,z=0,N=!1,(Z=n.setPlasmaChargeVisual)==null||Z.call(n,0),C=!1,L=0,A=0,S=0,w=0,D=0,Tt()}function at(Z,xt){const mt=new B().subVectors(xt,Z),vt=mt.length();if(vt<.05)return;mt.normalize();const ct=Math.min(vt,4.5),qt=new ce(.018,.024,ct,6);qt.rotateX(Math.PI/2);const Lt=new X(qt,Math.random()>.35?te:$);Lt.position.copy(Z).addScaledVector(mt,Math.min(vt*.35,1.5)),Lt.lookAt(xt),i.add(Lt),H.push({mesh:Lt,dir:mt,speed:220,distRemaining:Math.max(.1,vt-Math.min(vt*.35,1.5)),life:.14,maxLife:.14})}function dt(Z,xt){const mt=xt?7:5;for(let vt=0;vt<mt;vt++){const ct=new ee({color:xt?58879:16763989,transparent:!0,opacity:1,blending:xe,depthWrite:!1}),qt=new X(ie,ct);qt.position.copy(Z),i.add(qt);const Lt=new B((Math.random()-.5)*6.5,Math.random()*4.5+1,(Math.random()-.5)*6.5);G.push({mesh:qt,vel:Lt,life:.22+Math.random()*.12,maxLife:.34})}}function lt(Z){let xt=Z;for(;xt;){if(xt.userData&&xt.userData.enemyId)return xt.userData.enemyId;xt=xt.parent}return null}function At(){var ae,Se;if(p<=0){A=0,v();return}p-=1,(ae=n.triggerRecoil)==null||ae.call(n),D=Math.min(1,D+.24),M=Math.min(.035,M+(x?.005:.009)),t.updateMatrixWorld(!0),E.setFromCamera(nt,t);const Z=[...I,...a],xt=E.intersectObjects(Z,!0),mt=n.getAimOrigin(),vt=new B;t.getWorldDirection(vt);let ct=null;for(const se of xt)if(new B().subVectors(se.point,mt).dot(vt)>.35){ct=se;break}const qt=n.getMuzzlePosition(),Lt=ct?ct.point.clone():E.ray.origin.clone().addScaledVector(E.ray.direction,160);let re=null;if(ct){const se=lt(ct.object);se&&(re={object:ct.object,point:ct.point.clone(),distance:ct.distance,enemyId:se}),dt(Lt,!!se)}pt.position.copy(qt),pt.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),pt.scale.setScalar(.85+Math.random()*.5),pt.visible=!0,Nt.position.copy(qt),Nt.intensity=3.5,zt=.05,at(qt,Lt),(Se=c.onPlayerFire)==null||Se.call(c,{weapon:"rifle",overcharged:!1,phase:"fire",origin:qt,targetPoint:Lt,enemyHit:re}),Tt(),p===0&&F>0&&(A=0,v())}function yt(Z){const xt=new ee({color:2293691,transparent:!0,opacity:.95,side:Ce,blending:xe,depthWrite:!1}),mt=new X(Xt,xt);mt.position.copy(Z),mt.rotation.x=Math.PI/2,i.add(mt),ut.push({mesh:mt,mat:xt,life:0,maxLife:.38})}function Ct(Z,xt){const mt=(g==null?void 0:g())||[];let vt=null,ct=-1/0;for(const qt of mt){const Lt=new B().subVectors(qt.position,Z),re=Lt.length();if(re>80||re<1)continue;const ae=Lt.normalize().dot(xt);if(ae<.72)continue;const Se=ae*10+(qt.hasShield?1.5:0)-re*.025;Se>ct&&(ct=Se,vt=qt)}return vt}function Kt(Z){var le,fe;const xt=Z?18:3;if(V<xt)return;V=Math.max(0,V-xt),(le=n.triggerRecoil)==null||le.call(n),D=Math.min(1,D+(Z?.45:.16)),M=Math.min(.035,M+(Z?.014:.004)),t.updateMatrixWorld(!0),E.setFromCamera(nt,t);const mt=E.ray.origin.clone(),vt=E.ray.direction.clone().normalize(),ct=E.intersectObjects([...I,...a],!0),qt=ct.length>0?ct[0].point.clone():mt.clone().addScaledVector(vt,120),Lt=n.getMuzzlePosition(),re=new B().subVectors(qt,Lt).normalize(),ae=Z?34:52,Se=Z?Ct(mt,vt):null,se=new ee({color:Z?7077844:2293674}),ue=new ee({color:Z?65450:58879,transparent:!0,opacity:Z?.72:.45,blending:xe,depthWrite:!1}),me=new Pt;me.position.copy(Lt);const oe=new X(Zt,se);oe.scale.setScalar(Z?.22:.095);const Ee=new X(Zt,ue);Ee.scale.setScalar(Z?.44:.19),me.add(oe,Ee),i.add(me),pt.position.copy(Lt),pt.scale.setScalar(Z?1.45:.8),pt.visible=!0,Nt.position.copy(Lt),Nt.intensity=Z?5:2.2,zt=.07,J.push({mesh:me,coreMat:se,auraMat:ue,origin:Lt.clone(),pos:me.position,vel:re.multiplyScalar(ae),speed:ae,overcharged:Z,targetId:(Se==null?void 0:Se.id)||null,life:0,maxLife:Z?3.2:2}),(fe=c.onPlayerFire)==null||fe.call(c,{weapon:"plasma_pistol",overcharged:Z,phase:"fire",origin:Lt,targetPoint:qt,enemyHit:null}),Tt()}function Mt(Z,xt=12){for(let mt=0;mt<xt;mt++){const vt=new ee({color:mt%2===0?16734720:16763938,transparent:!0,opacity:1,blending:xe,depthWrite:!1}),ct=new X(ie,vt);ct.position.copy(Z),i.add(ct),G.push({mesh:ct,vel:new B((Math.random()-.5)*8.5,Math.random()*6+1.5,(Math.random()-.5)*8.5),life:.28+Math.random()*.16,maxLife:.44})}}function Rt(Z,xt){const mt=(g==null?void 0:g())||[];let vt=null,ct=5.4;for(const qt of mt){const Lt=new B().subVectors(qt.position,Z);Lt.y=0;const re=Lt.length();if(re>ct||re<.2)continue;Lt.normalize().dot(new B(xt.x,0,xt.z).normalize())>.68&&(ct=re,vt=qt)}return vt}function $t(){var Se,se,ue;if(O>0)return;O=.42;const Z=q;q=(q+1)%2,(Se=n.triggerSwordSlash)==null||Se.call(n,Z),D=Math.min(1,D+.42);const xt=n.getPosition(),mt=n.getAimOrigin(),vt=new B(-Math.sin(d),0,-Math.cos(d)).normalize(),ct=Rt(xt,vt);if(ct){const me=new B(ct.position.x-xt.x,0,ct.position.z-xt.z);me.length()>1.3&&(me.normalize(),(se=n.applyLungeImpulse)==null||se.call(n,me.x,me.z,17.5))}const qt=new ee({color:Z===0?16738816:16755200,transparent:!0,opacity:.92,blending:xe,depthWrite:!1,side:Ce}),Lt=new X(St,qt);Lt.position.copy(mt).addScaledVector(vt,.85),Lt.rotation.y=d+Math.PI*.14,Lt.rotation.x=Math.PI*.5+(Z===0?.35:-.35),Lt.rotation.z=Z===0?-.45:.45,i.add(Lt),j.push({mesh:Lt,mat:qt,life:0,maxLife:.24}),Mt(mt.clone().addScaledVector(vt,1.45),10);const re=(g==null?void 0:g())||[],ae=[];for(const me of re){const oe=new B().subVectors(me.position,mt),Ee=oe.length();if(Ee>3.95)continue;const le=new B(oe.x,0,oe.z),fe=le.length(),gt=fe>.01?le.divideScalar(fe).dot(vt):1;(Ee<=1.9||gt>=.32)&&(ae.push({enemyId:me.id,point:me.position.clone()}),Mt(me.position,14))}(ue=c.onPlayerFire)==null||ue.call(c,{weapon:"flame_sword",overcharged:!1,phase:"fire",origin:mt,targetPoint:mt.clone().addScaledVector(vt,2.5),swordHits:ae,enemyHit:ae[0]||null}),Tt()}function kt(){var Z,xt;if(!((Z=n.isDead)!=null&&Z.call(n)||(xt=s==null?void 0:s.isOccupied)!=null&&xt.call(s))){if(y==="flame_sword"){$t();return}if(y==="plasma_pistol"){V>=3&&(N=!0);return}if(!C&&!(A>0||w>0)){if(p<=0){v();return}A=Math.min(_0,p),S=0,At(),A-=1,S=Pl,A===0&&(w=Ll)}}}function Dt(Z){var xt,mt,vt,ct;if((xt=n.isDead)!=null&&xt.call(n)){(Z.code==="Space"||Z.code==="Enter")&&(Z.preventDefault(),(mt=c.onRespawnPressed)==null||mt.call(c));return}f.add(Z.code),Z.code==="Space"&&!Z.repeat&&(T=!0),Z.code==="Digit1"&&!Z.repeat&&R("rifle"),Z.code==="Digit2"&&!Z.repeat&&R("plasma_pistol"),Z.code==="Digit3"&&!Z.repeat&&R("flame_sword"),(Z.code==="KeyG"||Z.code==="KeyQ")&&!Z.repeat&&((vt=c.onThrowGrenadePressed)==null||vt.call(c)),Z.code==="KeyR"&&!Z.repeat&&v(),Z.code==="KeyE"&&!Z.repeat&&((ct=c.onInteractPressed)==null||ct.call(c))}function It(Z){f.delete(Z.code)}function Ut(Z){var mt;(mt=n.isDead)!=null&&mt.call(n)||!(document.pointerLockElement===e)||(d-=Z.movementX*Al,u=Me.clamp(u-Z.movementY*Al,ms,gs))}function Yt(Z){var xt;(xt=n.isDead)!=null&&xt.call(n)||document.pointerLockElement!==e&&Z.target!==e||(Z.button===0?(h=!0,kt()):Z.button===2&&(x=!0,Tt()))}function K(Z){var xt,mt,vt;if(Z.button===0){if(h=!1,y==="plasma_pistol"&&N){const ct=z>=Dl&&V>=15;N=!1,z=0,(xt=n.setPlasmaChargeVisual)==null||xt.call(n,0),!((mt=n.isDead)!=null&&mt.call(n))&&!((vt=s==null?void 0:s.isOccupied)!=null&&vt.call(s))?Kt(ct):Tt()}}else Z.button===2&&(x=!1,Tt())}function U(){var Z;document.pointerLockElement!==e&&((Z=e.requestPointerLock)==null||Z.call(e))}function k(Z){Z.preventDefault()}function it(){f.clear(),h=!1,x=!1}window.addEventListener("keydown",Dt),window.addEventListener("keyup",It),window.addEventListener("mousemove",Ut),window.addEventListener("mousedown",Yt),window.addEventListener("mouseup",K),window.addEventListener("blur",it),e.addEventListener("click",U),e.addEventListener("contextmenu",k),Tt();function ht(Z){var mt;zt>0&&(zt-=Z,zt<=0&&(pt.visible=!1,Nt.intensity=0));for(let vt=H.length-1;vt>=0;vt--){const ct=H[vt];ct.life-=Z;const qt=Math.min(ct.distRemaining,ct.speed*Z);ct.mesh.position.addScaledVector(ct.dir,qt),ct.distRemaining-=qt,ct.mesh.material.opacity=Math.max(0,ct.life/ct.maxLife),(ct.life<=0||ct.distRemaining<=.05)&&(i.remove(ct.mesh),ct.mesh.geometry.dispose(),H.splice(vt,1))}for(let vt=G.length-1;vt>=0;vt--){const ct=G[vt];ct.life-=Z,ct.vel.y-=18*Z,ct.mesh.position.addScaledVector(ct.vel,Z),ct.mesh.material.opacity=Math.max(0,ct.life/ct.maxLife),ct.life<=0&&(i.remove(ct.mesh),ct.mesh.material.dispose(),G.splice(vt,1))}const xt=(g==null?void 0:g())||[];for(let vt=J.length-1;vt>=0;vt--){const ct=J[vt];if(ct.life+=Z,ct.overcharged){let se=xt.find(ue=>ue.id===ct.targetId);if(!se&&xt.length>0){let ue=16;for(const me of xt){const oe=me.position.distanceTo(ct.pos);oe<ue&&(ue=oe,se=me)}}if(se){const ue=new B().subVectors(se.position,ct.pos).normalize(),me=ct.vel.clone().normalize();me.lerp(ue,Math.min(1,Z*7.5)).normalize(),ct.vel.copy(me.multiplyScalar(ct.speed))}}const qt=ct.vel.clone().multiplyScalar(Z),Lt=ct.pos.clone().add(qt),re=ct.overcharged?1.38:.92;let ae=null;for(const se of xt)if(Lt.distanceTo(se.position)<=re){ae=se;break}let Se=!1;if(!ae){const se=r(Lt.x,Lt.z,ct.pos.y+.8);if(Lt.y<=se+.1)Se=!0;else for(const ue of o)if(Lt.x>=ue.minX-.18&&Lt.x<=ue.maxX+.18&&Lt.y>=ue.minY-.18&&Lt.y<=ue.maxY+.18&&Lt.z>=ue.minZ-.18&&Lt.z<=ue.maxZ+.18){Se=!0;break}}ct.pos.copy(Lt),ct.mesh.scale.setScalar(1+Math.sin(ct.life*28)*.12),(ae||Se||ct.life>=ct.maxLife)&&(ae?(dt(ct.pos,!0),ct.overcharged&&yt(ct.pos),(mt=c.onPlayerFire)==null||mt.call(c,{weapon:"plasma_pistol",overcharged:ct.overcharged,phase:"impact",origin:ct.origin,targetPoint:ct.pos.clone(),enemyHit:{enemyId:ae.id,point:ct.pos.clone()}})):Se&&(dt(ct.pos,!0),ct.overcharged&&yt(ct.pos)),i.remove(ct.mesh),ct.coreMat.dispose(),ct.auraMat.dispose(),J.splice(vt,1))}for(let vt=ut.length-1;vt>=0;vt--){const ct=ut[vt];ct.life+=Z;const qt=ct.life/ct.maxLife;ct.mesh.scale.setScalar(1+qt*5.2),ct.mat.opacity=Math.max(0,.95*(1-qt)),ct.life>=ct.maxLife&&(i.remove(ct.mesh),ct.mat.dispose(),ut.splice(vt,1))}for(let vt=j.length-1;vt>=0;vt--){const ct=j[vt];ct.life+=Z;const qt=ct.life/ct.maxLife;ct.mesh.scale.setScalar(.85+qt*.65),ct.mat.opacity=Math.max(0,.92*(1-qt)),ct.life>=ct.maxLife&&(i.remove(ct.mesh),ct.mat.dispose(),j.splice(vt,1))}}function _t(Z){var tt,wt;const xt=!!((tt=s==null?void 0:s.isOccupied)!=null&&tt.call(s)),mt=x&&!((wt=n.isDead)!=null&&wt.call(n))&&!xt&&y!=="flame_sword"?1:0;m=Me.lerp(m,mt,Math.min(1,Z*12));let vt=Me.lerp(ps.right,oo.right,m),ct=Me.lerp(ps.up,oo.up,m),qt=Me.lerp(ps.back,oo.back,m),Lt=Me.lerp(ps.fov,oo.fov,m);xt&&(vt=ro.right,ct=ro.up,qt=ro.back,Lt=ro.fov,s.getSpeed()>2&&!f.has("ArrowLeft")&&!f.has("ArrowRight")&&(d=M0(d,s.getYaw(),Math.min(1,Z*2.2)))),Math.abs(t.fov-Lt)>.02&&(t.fov=Lt,t.updateProjectionMatrix());const re=Me.clamp(u+M,ms,gs+.05),ae=Math.sin(d),Se=Math.cos(d),se=Math.cos(re),ue=Math.sin(re),me=new B(Se,0,-ae),oe=new B(-ae*se,ue,-Se*se).normalize(),Ee=n.getPosition(),le=new B(Ee.x+me.x*vt,Ee.y+ct,Ee.z+me.z*vt);let fe=qt;const gt=oe.clone().negate();if(a.length>0&&!xt){P.set(le,gt),P.far=qt+.35;const Et=P.intersectObjects(a,!0);Et.length>0&&Et[0].distance<fe+.28&&(fe=Math.max(.65,Et[0].distance-.3))}for(const Et of o)for(let Ht=1;Ht<=4;Ht++){const Jt=fe*Ht/4,ne=le.x+gt.x*Jt,Gt=le.y+gt.y*Jt,de=le.z+gt.z*Jt;if(ne>=Et.minX-.22&&ne<=Et.maxX+.22&&Gt>=Et.minY-.22&&Gt<=Et.maxY+.22&&de>=Et.minZ-.22&&de<=Et.maxZ+.22){fe=Math.max(.65,fe*(Ht-1)/4);break}}for(let Et=1;Et<=4;Et++){const Wt=fe*Et/4,Ht=le.x+gt.x*Wt,Jt=le.y+gt.y*Wt,ne=le.z+gt.z*Wt,Gt=r(Ht,ne,le.y)+.38;if(Jt<Gt&&gt.y<-.05){const de=(le.y-Gt)/Math.max(.05,-gt.y);fe=Math.max(.65,Math.min(fe,de))}}const jt=fe<_?24:10;_=Me.lerp(_,fe,Math.min(1,Z*jt));const b=le.clone().addScaledVector(gt,_),Y=r(b.x,b.z,le.y)+.35;b.y<Y&&(b.y=Y);const rt=l(b.x,b.z,le.y)-.35;b.y>rt&&(b.y=rt),t.position.copy(b);const et=le.clone().addScaledVector(oe,30);t.lookAt(et)}function bt(Z,xt){var ae,Se,se,ue;const mt=!!((ae=n.isDead)!=null&&ae.call(n)),vt=!!((Se=s==null?void 0:s.isOccupied)!=null&&Se.call(s));mt||(f.has("ArrowLeft")&&(d+=ao*Z),f.has("ArrowRight")&&(d-=ao*Z),f.has("ArrowUp")&&(u=Me.clamp(u+ao*.7*Z,ms,gs)),f.has("ArrowDown")&&(u=Me.clamp(u-ao*.7*Z,ms,gs)));const ct=D>0;D=Math.max(0,D-Z*2.4),M=Math.max(0,M-Z*.14),O>0&&(O=Math.max(0,O-Z));let qt=!1;if(y==="flame_sword"&&!mt&&!vt){const me=new B(-Math.sin(d),0,-Math.cos(d)).normalize();qt=!!Rt(n.getPosition(),me)}const Lt=qt!==ot;if(ot=qt,(ct||Lt)&&!C&&Tt(),y==="plasma_pistol"&&!mt&&!vt?N&&h&&V>=3?(z=Math.min(1,z+Z/v0),(se=n.setPlasmaChargeVisual)==null||se.call(n,z),Tt()):!N&&V<100&&(V=Math.min(100,V+Z*7.5)):(N&&(N=!1,z=0,(ue=n.setPlasmaChargeVisual)==null||ue.call(n,0)),V<100&&(V=Math.min(100,V+Z*9))),y==="rifle"&&C&&!mt&&!vt){if(L+=Z,L>=Cl){const me=xs-p,oe=Math.min(me,F);p+=oe,F-=oe,C=!1,L=0}Tt()}y==="rifle"&&!mt&&!vt&&!C&&(w>0&&(w=Math.max(0,w-Z)),A>0?(S-=Z,S<=0&&(At(),A-=1,S=Pl,A===0&&(w=Ll))):h&&w<=0&&kt()),s&&(vt&&!mt?s.update(Z,xt,{forward:f.has("KeyW"),backward:f.has("KeyS"),left:f.has("KeyA"),right:f.has("KeyD"),handbrake:f.has("Space")}):s.update(Z,xt,{}));const re={forward:f.has("KeyW"),backward:f.has("KeyS"),left:f.has("KeyA"),right:f.has("KeyD"),sprint:f.has("ShiftLeft")||f.has("ShiftRight"),jump:T,yaw:d,pitch:u,ads:x&&!mt&&!vt};T=!1,n.update(Z,xt,re),_t(Z),ht(Z)}return{update:bt,cameraController:{getYaw(){return d},getPitch(){return u},setYawPitch(Z,xt=-.04){d=Z,u=Me.clamp(xt,ms,gs)},isADS(){var Z,xt;return x&&!((Z=n.isDead)!=null&&Z.call(n))&&!((xt=s==null?void 0:s.isOccupied)!=null&&xt.call(s))&&y!=="flame_sword"},getAimRay(){return t.updateMatrixWorld(!0),E.setFromCamera(nt,t),{origin:n.getAimOrigin(),direction:E.ray.direction.clone().normalize()}},isPointerLocked(){return document.pointerLockElement===e},requestPointerLock(){var Z;(Z=e.requestPointerLock)==null||Z.call(e)}},weapon:{getState:Vt,switchWeapon:R,setEnemyHitTargets(Z){I=Array.isArray(Z)?Z:[]},setEnemyLockTargetsProvider(Z){g=typeof Z=="function"?Z:null},resetAmmo:W}}}function S0(i,t={}){const e=(i==null?void 0:i.clientWidth)||window.innerWidth||1280,n=(i==null?void 0:i.clientHeight)||window.innerHeight||720,s=new Fm({antialias:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),s.setSize(e,n),s.shadowMap.enabled=!0,s.shadowMap.type=zl,s.toneMapping=Gl,s.toneMappingExposure=1.08,s.outputColorSpace=Ge,i&&(i.innerHTML="",i.appendChild(s.domElement));const o=new Om,a=new pn(60,e/n,.1,900),{textures:r,assetReport:l}=Qm(),c=t0(o,r),d=a0(o,r),u=[...c.colliders],m=[...c.solidHitMeshes];let x="valley";const _={id:"valley",name:"RINGWORLD VALLEY",subtitle:"SECTOR 04 // MONOLITH BASIN",gravity:-24,worldRadius:Cs,fogColor:3826818,fogDensity:.0038,skyColor:null,sunColor:16773590,hemiSky:9357567,hemiGround:2504745,extractionPortal:null,returnPortal:null,interactables:[],getWalkableHeight:c.getWalkableHeight,getCeilingHeight:c.getCeilingHeight};function M(){return x==="valley"?_:d[x]}function f(S,w,D=1/0){return M().getWalkableHeight(S,w,D)}function h(S,w,D=1/0){return M().getCeilingHeight(S,w,D)}const T=u0(o,r,u,f,{getGravity:()=>M().gravity,getWorldRadius:()=>M().worldRadius}),y=x0(o,r,u,f),p=y0({scene:o,camera:a,domElement:s.domElement,player:T,vehicle:y,colliders:u,solidHitMeshes:m,getWalkableHeight:f,getCeilingHeight:h,callbacks:t});function F(S,w=null){var N,O,q;const D=S==="valley"?_:d[S];if(!D)return!1;x=S,c.valleyRoot.visible=x==="valley",y.group.visible=x==="valley",c.skyMesh.visible=x==="valley";for(const[ot,I]of Object.entries(d))I.root.visible=ot===x;T.group.visible=x!=="outro_space",x==="outro_space"&&((O=(N=d.outro_space).resetCutscene)==null||O.call(N)),u.length=0,m.length=0,x==="valley"?(u.push(...c.colliders),m.push(...c.solidHitMeshes)):(u.push(...D.colliders),m.push(...D.solidHitMeshes)),o.fog=new Eo(D.fogColor,D.fogDensity),o.background=D.skyColor!==null?new ye(D.skyColor):null,c.lights.sunLight.color.setHex(D.sunColor),c.lights.hemiLight.color.setHex(D.hemiSky),c.lights.hemiLight.groundColor.setHex(D.hemiGround),c.lights.sunLight.castShadow=x!=="mothership";const V=w||(x==="valley"?new B(qe.x,c.getWalkableHeight(qe.x,qe.z),qe.z):D.spawnPoint.clone()),z=x==="valley"?qe.yaw:D.spawnYaw;return T.teleportTo(V,z),p.cameraController.setYawPitch(z,-.04),(q=t.onZoneChange)==null||q.call(t,D),!0}const C={switchZone:F,getActiveZoneId:()=>x,getActiveZone:M,getZoneById:S=>S==="valley"?_:d[S]||null,getZoneList:()=>["valley",...Object.keys(d)]};function L(){const S=(i==null?void 0:i.clientWidth)||window.innerWidth,w=(i==null?void 0:i.clientHeight)||window.innerHeight;S<=0||w<=0||(a.aspect=S/w,a.updateProjectionMatrix(),s.setSize(S,w))}window.addEventListener("resize",L),p.update(.016,0);function A(S,w){if(x==="outro_space"){d.outro_space.update(S,w,a),s.render(o,a);return}x==="valley"?c.update(S,w):d[x].update(S,w),p.update(S,w),s.render(o,a)}return{scene:o,camera:a,renderer:s,player:T,vehicle:y,weapon:p.weapon,cameraController:p.cameraController,colliders:u,portalControllers:c.portalControllers,gateController:c.gateController,sanctumDoorController:c.sanctumDoorController,zoneManager:C,getWalkableHeight:f,getCeilingHeight:h,assetReport:l,update:A}}class w0{constructor(){this.ctx=null,this.masterGain=null,this.noiseBuffer=null,this.unlocked=!1,this.engineOsc=null,this.engineSubOsc=null,this.engineGain=null,this.engineFilter=null,this._setupAutoUnlock()}_setupAutoUnlock(){if(typeof window>"u")return;const t=()=>{this.unlock()};window.addEventListener("pointerdown",t,{passive:!0}),window.addEventListener("keydown",t,{passive:!0})}_ensureContext(){if(typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.55,this.masterGain.connect(this.ctx.destination),this.noiseBuffer=this._createNoiseBuffer(this.ctx)}return this.ctx}_createNoiseBuffer(t){const e=t.sampleRate*1.5,n=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0);for(let o=0;o<e;o++)s[o]=Math.random()*2-1;return n}unlock(){const t=this._ensureContext();t&&(t.state==="suspended"&&t.resume().catch(()=>{}),this.unlocked=!0)}_ready(){const t=this._ensureContext();return t?(t.state==="suspended"&&t.resume().catch(()=>{}),t):null}playRifleShot(){const t=this._ready();if(!t)return;const e=t.currentTime,n=t.createOscillator(),s=t.createGain();if(n.type="sawtooth",n.frequency.setValueAtTime(210+Math.random()*25,e),n.frequency.exponentialRampToValueAtTime(48,e+.085),s.gain.setValueAtTime(.38,e),s.gain.exponentialRampToValueAtTime(.001,e+.095),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.1),this.noiseBuffer){const o=t.createBufferSource();o.buffer=this.noiseBuffer;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1900,e),a.frequency.exponentialRampToValueAtTime(420,e+.11),a.Q.value=1.1;const r=t.createGain();r.gain.setValueAtTime(.45,e),r.gain.exponentialRampToValueAtTime(.001,e+.115),o.connect(a),a.connect(r),r.connect(this.masterGain),o.start(e),o.stop(e+.12)}}playPlasmaShot(){const t=this._ready();if(!t)return;const e=t.currentTime,n=t.createOscillator(),s=t.createOscillator(),o=t.createGain(),a=t.createGain(),r=t.createBiquadFilter();n.type="triangle",n.frequency.setValueAtTime(980+Math.random()*120,e),n.frequency.exponentialRampToValueAtTime(210,e+.18),s.type="sine",s.frequency.setValueAtTime(48,e),o.gain.setValueAtTime(160,e),s.connect(o),o.connect(n.frequency),r.type="lowpass",r.frequency.setValueAtTime(3400,e),r.frequency.exponentialRampToValueAtTime(650,e+.18),r.Q.value=4.5,a.gain.setValueAtTime(.24,e),a.gain.exponentialRampToValueAtTime(.001,e+.19),n.connect(r),r.connect(a),a.connect(this.masterGain),n.start(e),s.start(e),n.stop(e+.2),s.stop(e+.2)}playHitmarker(t=!1){const e=this._ready();if(!e)return;const n=e.currentTime,s=e.createOscillator(),o=e.createGain();if(s.type="triangle",s.frequency.setValueAtTime(t?2100:1650,n),s.frequency.exponentialRampToValueAtTime(900,n+.045),o.gain.setValueAtTime(.28,n),o.gain.exponentialRampToValueAtTime(.001,n+.05),s.connect(o),o.connect(this.masterGain),s.start(n),s.stop(n+.055),t){const a=e.createOscillator(),r=e.createGain();a.type="sine",a.frequency.setValueAtTime(1320,n+.03),a.frequency.setValueAtTime(1760,n+.08),r.gain.setValueAtTime(.001,n),r.gain.linearRampToValueAtTime(.26,n+.035),r.gain.exponentialRampToValueAtTime(.001,n+.22),a.connect(r),r.connect(this.masterGain),a.start(n+.025),a.stop(n+.23)}}playShieldHit(){const t=this._ready();if(!t)return;const e=t.currentTime,n=t.createOscillator(),s=t.createGain();if(n.type="sawtooth",n.frequency.setValueAtTime(640,e),n.frequency.exponentialRampToValueAtTime(140,e+.14),s.gain.setValueAtTime(.24,e),s.gain.exponentialRampToValueAtTime(.001,e+.15),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.16),this.noiseBuffer){const o=t.createBufferSource();o.buffer=this.noiseBuffer;const a=t.createBiquadFilter();a.type="highpass",a.frequency.setValueAtTime(2400,e);const r=t.createGain();r.gain.setValueAtTime(.28,e),r.gain.exponentialRampToValueAtTime(.001,e+.12),o.connect(a),a.connect(r),r.connect(this.masterGain),o.start(e),o.stop(e+.13)}}playLowShieldBeep(){const t=this._ready();if(!t)return;const e=t.currentTime,n=t.createOscillator(),s=t.createGain();n.type="square",n.frequency.setValueAtTime(980,e),n.frequency.setValueAtTime(740,e+.075);const o=t.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(2200,e),s.gain.setValueAtTime(.14,e),s.gain.setValueAtTime(.14,e+.12),s.gain.exponentialRampToValueAtTime(.001,e+.18),n.connect(o),o.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.19)}playShieldRecharge(){const t=this._ready();if(!t)return;const e=t.currentTime;[220,330,440].forEach((s,o)=>{const a=t.createOscillator(),r=t.createGain();a.type=o===0?"sine":"triangle",a.frequency.setValueAtTime(s,e),a.frequency.exponentialRampToValueAtTime(s*2.1,e+.58),r.gain.setValueAtTime(.001,e),r.gain.linearRampToValueAtTime(.12/(o+1),e+.14),r.gain.exponentialRampToValueAtTime(.001,e+.65),a.connect(r),r.connect(this.masterGain),a.start(e),a.stop(e+.68)})}playBeaconActivate(){const t=this._ready();if(!t)return;const e=t.currentTime;[293.66,440,587.33,880,1174.66].forEach((s,o)=>{const a=t.createOscillator(),r=t.createGain();a.type=o%2===0?"sine":"triangle";const l=e+o*.055;a.frequency.setValueAtTime(s,l),a.frequency.exponentialRampToValueAtTime(s*1.015,l+.9),r.gain.setValueAtTime(.001,l),r.gain.linearRampToValueAtTime(.14/(1+o*.25),l+.08),r.gain.exponentialRampToValueAtTime(.001,l+1.15),a.connect(r),r.connect(this.masterGain),a.start(l),a.stop(l+1.2)})}playGateUnlock(){const t=this._ready();if(!t)return;const e=t.currentTime,n=t.createOscillator(),s=t.createGain();n.type="sawtooth",n.frequency.setValueAtTime(55,e),n.frequency.exponentialRampToValueAtTime(110,e+1.2);const o=t.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(160,e),o.frequency.exponentialRampToValueAtTime(520,e+1.1),s.gain.setValueAtTime(.001,e),s.gain.linearRampToValueAtTime(.35,e+.35),s.gain.exponentialRampToValueAtTime(.001,e+1.7),n.connect(o),o.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+1.75),[523.25,659.25,783.99,1046.5,1318.5].forEach((r,l)=>{const c=t.createOscillator(),d=t.createGain();c.type="sine";const u=e+.18+l*.09;c.frequency.setValueAtTime(r,u),d.gain.setValueAtTime(.001,u),d.gain.linearRampToValueAtTime(.11,u+.12),d.gain.exponentialRampToValueAtTime(.001,u+1.3),c.connect(d),d.connect(this.masterGain),c.start(u),c.stop(u+1.35)})}playReload(){const t=this._ready();if(!t)return;const e=t.currentTime;[{t:.05,f0:520,f1:240,dur:.06,amp:.2},{t:.62,f0:420,f1:720,dur:.065,amp:.22},{t:1.18,f0:880,f1:420,dur:.075,amp:.26}].forEach(({t:s,f0:o,f1:a,dur:r,amp:l})=>{const c=t.createOscillator(),d=t.createGain();c.type="square";const u=e+s;c.frequency.setValueAtTime(o,u),c.frequency.exponentialRampToValueAtTime(a,u+r);const m=t.createBiquadFilter();m.type="bandpass",m.frequency.value=1400,d.gain.setValueAtTime(l,u),d.gain.exponentialRampToValueAtTime(.001,u+r),c.connect(m),m.connect(d),d.connect(this.masterGain),c.start(u),c.stop(u+r+.01)})}playPlasmaOverchargeFire(){const t=this._ready();if(!t)return;const e=t.currentTime,n=t.createOscillator(),s=t.createGain();n.type="sawtooth",n.frequency.setValueAtTime(1420,e),n.frequency.exponentialRampToValueAtTime(150,e+.34);const o=t.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1900,e),o.frequency.exponentialRampToValueAtTime(420,e+.34),o.Q.value=3,s.gain.setValueAtTime(.32,e),s.gain.exponentialRampToValueAtTime(.001,e+.36),n.connect(o),o.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.38)}playEmpShieldStrip(){const t=this._ready();if(!t)return;const e=t.currentTime,n=t.createOscillator(),s=t.createGain();if(n.type="sawtooth",n.frequency.setValueAtTime(880,e),n.frequency.exponentialRampToValueAtTime(62,e+.36),s.gain.setValueAtTime(.34,e),s.gain.exponentialRampToValueAtTime(.001,e+.38),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.4),this.noiseBuffer){const o=t.createBufferSource();o.buffer=this.noiseBuffer;const a=t.createBiquadFilter();a.type="highpass",a.frequency.setValueAtTime(1800,e);const r=t.createGain();r.gain.setValueAtTime(.32,e),r.gain.exponentialRampToValueAtTime(.001,e+.28),o.connect(a),a.connect(r),r.connect(this.masterGain),o.start(e),o.stop(e+.3)}}playWeaponSwitch(){const t=this._ready();if(!t)return;const e=t.currentTime,n=t.createOscillator(),s=t.createGain();n.type="triangle",n.frequency.setValueAtTime(760,e),n.frequency.exponentialRampToValueAtTime(1180,e+.055),s.gain.setValueAtTime(.18,e),s.gain.exponentialRampToValueAtTime(.001,e+.065),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.07)}playVehicleEnterExit(){const t=this._ready();if(!t)return;const e=t.currentTime,n=t.createOscillator(),s=t.createGain();n.type="triangle",n.frequency.setValueAtTime(180,e),n.frequency.exponentialRampToValueAtTime(340,e+.14),s.gain.setValueAtTime(.24,e),s.gain.exponentialRampToValueAtTime(.001,e+.18),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.19)}updateEngineHum(t,e=0){if(!t){this.engineGain&&this.ctx&&this.engineGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.08);return}const n=this._ready();if(!n)return;this.engineOsc||(this.engineOsc=n.createOscillator(),this.engineSubOsc=n.createOscillator(),this.engineFilter=n.createBiquadFilter(),this.engineGain=n.createGain(),this.engineOsc.type="sawtooth",this.engineSubOsc.type="triangle",this.engineFilter.type="lowpass",this.engineFilter.frequency.value=180,this.engineGain.gain.value=1e-4,this.engineOsc.connect(this.engineFilter),this.engineSubOsc.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.masterGain),this.engineOsc.start(),this.engineSubOsc.start());const s=Math.max(0,Math.min(1,e)),o=n.currentTime;this.engineOsc.frequency.setTargetAtTime(52+s*86,o,.06),this.engineSubOsc.frequency.setTargetAtTime(26+s*43,o,.06),this.engineFilter.frequency.setTargetAtTime(160+s*420,o,.06),this.engineGain.gain.setTargetAtTime(.065+s*.075,o,.08)}playSwordSwing(){const t=this._ready();if(!t)return;const e=t.currentTime,n=t.createOscillator(),s=t.createGain();if(n.type="sawtooth",n.frequency.setValueAtTime(520,e),n.frequency.exponentialRampToValueAtTime(140,e+.24),s.gain.setValueAtTime(.24,e),s.gain.exponentialRampToValueAtTime(.001,e+.25),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.26),this.noiseBuffer){const o=t.createBufferSource();o.buffer=this.noiseBuffer;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1200,e),a.frequency.exponentialRampToValueAtTime(320,e+.24);const r=t.createGain();r.gain.setValueAtTime(.32,e),r.gain.exponentialRampToValueAtTime(.001,e+.25),o.connect(a),a.connect(r),r.connect(this.masterGain),o.start(e),o.stop(e+.26)}}playSwordHit(){const t=this._ready();if(!t)return;const e=t.currentTime,n=t.createOscillator(),s=t.createGain();n.type="square",n.frequency.setValueAtTime(360,e),n.frequency.exponentialRampToValueAtTime(75,e+.22),s.gain.setValueAtTime(.32,e),s.gain.exponentialRampToValueAtTime(.001,e+.23),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.24)}playGrenadePickup(){const t=this._ready();if(!t)return;const e=t.currentTime;[660,990].forEach((n,s)=>{const o=t.createOscillator(),a=t.createGain();o.type="triangle";const r=e+s*.055;o.frequency.setValueAtTime(n,r),a.gain.setValueAtTime(.22,r),a.gain.exponentialRampToValueAtTime(.001,r+.14),o.connect(a),a.connect(this.masterGain),o.start(r),o.stop(r+.15)})}playGrenadeThrow(){const t=this._ready();if(!t)return;const e=t.currentTime,n=t.createOscillator(),s=t.createGain();n.type="sine",n.frequency.setValueAtTime(420,e),n.frequency.exponentialRampToValueAtTime(160,e+.12),s.gain.setValueAtTime(.2,e),s.gain.exponentialRampToValueAtTime(.001,e+.13),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.14)}playGrenadeBounce(){const t=this._ready();if(!t)return;const e=t.currentTime,n=t.createOscillator(),s=t.createGain();n.type="triangle",n.frequency.setValueAtTime(840,e),n.frequency.exponentialRampToValueAtTime(340,e+.055),s.gain.setValueAtTime(.16,e),s.gain.exponentialRampToValueAtTime(.001,e+.06),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.065)}playGrenadeExplosion(){const t=this._ready();if(!t)return;const e=t.currentTime,n=t.createOscillator(),s=t.createGain();if(n.type="sawtooth",n.frequency.setValueAtTime(125,e),n.frequency.exponentialRampToValueAtTime(34,e+.55),s.gain.setValueAtTime(.45,e),s.gain.exponentialRampToValueAtTime(.001,e+.6),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.62),this.noiseBuffer){const o=t.createBufferSource();o.buffer=this.noiseBuffer;const a=t.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1800,e),a.frequency.exponentialRampToValueAtTime(180,e+.65);const r=t.createGain();r.gain.setValueAtTime(.5,e),r.gain.exponentialRampToValueAtTime(.001,e+.68),o.connect(a),a.connect(r),r.connect(this.masterGain),o.start(e),o.stop(e+.7)}}playBlastDoor(t=!0){const e=this._ready();if(!e)return;const n=e.currentTime,s=e.createOscillator(),o=e.createGain();s.type="sawtooth",s.frequency.setValueAtTime(t?130:75,n),s.frequency.exponentialRampToValueAtTime(t?52:145,n+.52);const a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=280,o.gain.setValueAtTime(.32,n),o.gain.exponentialRampToValueAtTime(.001,n+.58),s.connect(a),a.connect(o),o.connect(this.masterGain),s.start(n),s.stop(n+.6)}playPortalWarp(){const t=this._ready();if(!t)return;const e=t.currentTime;[220,440,660,880].forEach((n,s)=>{const o=t.createOscillator(),a=t.createGain();o.type=s%2===0?"sine":"triangle";const r=e+s*.04;o.frequency.setValueAtTime(n,r),o.frequency.exponentialRampToValueAtTime(n*1.8,r+.52),a.gain.setValueAtTime(.001,r),a.gain.linearRampToValueAtTime(.14/(1+s*.25),r+.08),a.gain.exponentialRampToValueAtTime(.001,r+.62),o.connect(a),a.connect(this.masterGain),o.start(r),o.stop(r+.65)})}playRobotChirp(t="claude"){const e=this._ready();if(!e)return;const n=e.currentTime;(t==="gemini"?[587.33,880,1174.66]:[392,493.88,587.33]).forEach((o,a)=>{const r=e.createOscillator(),l=e.createGain();r.type=t==="gemini"?"sine":"triangle";const c=n+a*.055;r.frequency.setValueAtTime(o,c),l.gain.setValueAtTime(.14,c),l.gain.exponentialRampToValueAtTime(.001,c+.24),r.connect(l),l.connect(this.masterGain),r.start(c),r.stop(c+.25)})}playVoidBlink(){const t=this._ready();if(!t)return;const e=t.currentTime,n=t.createOscillator(),s=t.createGain();n.type="sine",n.frequency.setValueAtTime(1250,e),n.frequency.exponentialRampToValueAtTime(180,e+.16),s.gain.setValueAtTime(.24,e),s.gain.exponentialRampToValueAtTime(.001,e+.18),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.19)}playShipDeparture(){if(!this.ctx||!this.enabled)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(52,t),e.frequency.exponentialRampToValueAtTime(108,t+2.6),e.frequency.exponentialRampToValueAtTime(74,t+4.8);const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(190,t),s.frequency.linearRampToValueAtTime(420,t+2.8),n.gain.setValueAtTime(.001,t),n.gain.linearRampToValueAtTime(.28,t+.45),n.gain.exponentialRampToValueAtTime(.001,t+5.1),e.connect(s),s.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+5.2),[220,329.63,440,659.25].forEach((a,r)=>{const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=r%2===0?"triangle":"sine",l.frequency.setValueAtTime(a*.85,t+.35),l.frequency.exponentialRampToValueAtTime(a*1.45,t+4.8),c.gain.setValueAtTime(.001,t+.35),c.gain.linearRampToValueAtTime(.055,t+1.8),c.gain.exponentialRampToValueAtTime(.001,t+5.2),l.connect(c),c.connect(this.masterGain),l.start(t+.35),l.stop(t+5.25)})}}const ve=new w0;function E0(i){const t={maxShield:100,shield:100,regenDelay:4,regenRate:28,maxHealth:100,health:100,isDead:!1,invulnerable:!0,isRecharging:!1,timeSinceHit:99,damageFlash:0,shieldBreakFlash:0,lowShieldBeepTimer:0,wasBelowLowThreshold:!1};function e(r){t.invulnerable=!!r}function n(r){var d,u;if(t.isDead||t.invulnerable||r<=0)return;const l=t.shield;t.timeSinceHit=0,t.isRecharging=!1,t.damageFlash=Math.min(1,t.damageFlash+Math.min(.95,r/24));let c=r;if(t.shield>0){const m=Math.min(t.shield,c);t.shield-=m,c-=m,ve.playShieldHit(),l>0&&t.shield<=0&&(t.shieldBreakFlash=1),t.shield<28&&!t.wasBelowLowThreshold&&(t.wasBelowLowThreshold=!0,t.lowShieldBeepTimer=.75,ve.playLowShieldBeep())}else ve.playShieldHit();c>0&&(t.health=Math.max(0,t.health-c),t.health<=0&&(t.health=0,t.isDead=!0,t.isRecharging=!1,(u=(d=i.player).setInVehicle)==null||u.call(d,null),i.player.setDead(!0)))}function s(r){t.damageFlash=Math.max(0,t.damageFlash-r*2.6),t.shieldBreakFlash=Math.max(0,t.shieldBreakFlash-r*2.2),!t.isDead&&(t.timeSinceHit+=r,t.shield<28&&!t.isRecharging?(t.lowShieldBeepTimer-=r,t.lowShieldBeepTimer<=0&&(t.lowShieldBeepTimer=.85,ve.playLowShieldBeep())):t.shield>=28&&(t.wasBelowLowThreshold=!1),t.shield<t.maxShield&&t.timeSinceHit>=t.regenDelay&&(t.isRecharging||(t.isRecharging=!0,ve.playShieldRecharge()),t.shield=Math.min(t.maxShield,t.shield+t.regenRate*r),t.shield>=t.maxShield&&(t.shield=t.maxShield,t.isRecharging=!1,t.wasBelowLowThreshold=!1)))}function o(){var r,l;(l=(r=i.player).setInVehicle)==null||l.call(r,null),i.player.resetToSpawn(),t.shield=t.maxShield,t.health=t.maxHealth,t.isDead=!1,t.isRecharging=!1,t.timeSinceHit=99,t.damageFlash=0,t.shieldBreakFlash=0,t.lowShieldBeepTimer=0,t.wasBelowLowThreshold=!1,i.weapon.resetAmmo(),i.player.setDead(!1)}function a(){return{maxShield:t.maxShield,shield:t.shield,maxHealth:t.maxHealth,health:t.health,isDead:t.isDead,invulnerable:t.invulnerable,isRecharging:t.isRecharging,damageFlash:t.damageFlash,shieldBreakFlash:t.shieldBreakFlash}}return{setInvulnerable:e,takeDamage:n,update:s,respawn:o,getState:a}}const Fe=16757504,vn=58879,Il=4.8,_s=3.2,lo=1.2,T0=4.5;function b0(i){const{scene:t,gateController:e,portalControllers:n={}}=i,s=new Map(yi.map(p=>[p.id,p])),o=new Pt;o.name="ForerunnerBeacons",t.add(o);const a=new Ot({color:2503230,metalness:.78,roughness:.3}),r=new Ot({color:1383718,metalness:.72,roughness:.38});let l="valley",c=!1,d=!1;const u=new Set,m=Km.map(p=>{const F=fn(p.x,p.z),C=s.get(p.portalId)||$m,L=fn(C.x,C.z),A=new B(C.x,L+6.2,C.z),S=new Pt;S.position.set(p.x,F,p.z),o.add(S);const w=new X(new ce(1.35,1.65,.42,8),r);w.position.y=.21,w.castShadow=!0,w.receiveShadow=!0,S.add(w);const D=new X(new ce(.78,1.08,1.15,8),a);D.position.y=.92,D.castShadow=!0,D.receiveShadow=!0,S.add(D);for(let St=0;St<4;St++){const Vt=St*Math.PI/2+Math.PI/4,Tt=new X(new st(.24,1.35,.52),a);Tt.position.set(Math.cos(Vt)*.92,.85,Math.sin(Vt)*.92),Tt.rotation.y=-Vt,Tt.rotation.z=.16,Tt.castShadow=!0,S.add(Tt)}const V=new Ot({color:Fe,emissive:Fe,emissiveIntensity:1.5,metalness:.4,roughness:.2}),z=new X(new ze(.84,.05,8,8),V);z.rotation.x=Math.PI/2,z.position.y=1.48,S.add(z);const N=new Ot({color:Fe,emissive:Fe,emissiveIntensity:1.85,metalness:.35,roughness:.15,transparent:!0,opacity:.92}),O=new X(new Ln(.58,0),N);O.position.y=2.55,O.scale.set(.85,1.35,.85),S.add(O);const q=new ee({color:Fe,transparent:!0,opacity:.78,blending:xe,depthWrite:!1}),ot=new X(new ze(.95,.032,8,36),q);ot.position.y=2.55,ot.rotation.x=Math.PI*.35,S.add(ot);const I=new Pn(Fe,3.2,16,1.6);I.position.y=2.75,S.add(I);const g=new ee({color:Fe,side:Ce,transparent:!0,opacity:.65,blending:xe,depthWrite:!1}),E=new X(new Kn(_s-.22,_s,48),g);E.rotation.x=-Math.PI/2,E.position.y=.1,S.add(E);const P=new ee({color:Fe,side:Ce,transparent:!0,opacity:.35,blending:xe,depthWrite:!1}),nt=new X(new Kn(1.7,1.85,48),P);nt.rotation.x=-Math.PI/2,nt.position.y=.11,S.add(nt);const H=new ee({color:Fe,side:Ce,transparent:!0,opacity:.14,blending:xe,depthWrite:!1}),G=new X(new ce(_s,_s,.5,40,1,!0),H);G.position.y=.26,S.add(G);const J=new ee({color:Fe,transparent:!0,opacity:.22,side:Ce,blending:xe,depthWrite:!1}),ut=new X(new ce(.22,.62,90,16,1,!0),J);ut.position.y=47,S.add(ut);const j=new ee({color:Fe,transparent:!0,opacity:.42,blending:xe,depthWrite:!1}),Q=new X(new ce(.08,.18,90,12,1,!0),j);Q.position.y=47,S.add(Q);const ft=new B(p.x,F+2.55,p.z),pt=new B().subVectors(A,ft),Nt=pt.length(),zt=new B().addVectors(ft,A).multiplyScalar(.5),te=new ee({color:vn,transparent:!0,opacity:.38,blending:xe,depthWrite:!1}),$=new ee({color:12122367,transparent:!0,opacity:.85,blending:xe,depthWrite:!1}),ie=new Pt;ie.position.copy(zt),ie.quaternion.setFromUnitVectors(new B(0,1,0),pt.clone().normalize()),ie.visible=!1;const Zt=new X(new ce(.14,.14,Nt,10,1,!0),te),Xt=new X(new ce(.05,.05,Nt,8,1,!0),$);return ie.add(Zt,Xt),o.add(ie),Array.isArray(i.colliders)&&i.colliders.push({id:p.id,type:"beacon-plinth",minX:p.x-.88,maxX:p.x+.88,minY:F-.5,maxY:F+2.2,minZ:p.z-.88,maxZ:p.z+.88,center:new B(p.x,F+1,p.z),radius:1.05}),{id:p.id,label:p.label,portalId:p.portalId,x:p.x,z:p.z,groundY:F,active:!1,holdTimer:0,holdProgress:0,pulsePhase:Math.random()*Math.PI*2,group:S,crystal:O,halo:ot,light:I,outerRing:E,innerRing:nt,ringWall:G,skyBeam:ut,coreBeam:Q,conduitGroup:ie,conduitOuterMat:te,materials:{trimMat:V,crystalMat:N,haloMat:q,ringMat:g,innerRingMat:P,ringWallMat:H,beamMat:J,coreBeamMat:j}}});function x(p){var C;if(p.active)return;p.active=!0,p.holdTimer=lo,p.holdProgress=1,p.materials.trimMat.color.setHex(vn),p.materials.trimMat.emissive.setHex(vn),p.materials.crystalMat.color.setHex(vn),p.materials.crystalMat.emissive.setHex(vn),p.materials.haloMat.color.setHex(vn),p.materials.ringMat.color.setHex(vn),p.materials.innerRingMat.color.setHex(vn),p.materials.ringWallMat.color.setHex(vn),p.materials.beamMat.color.setHex(vn),p.materials.beamMat.opacity=.3,p.materials.coreBeamMat.color.setHex(vn),p.materials.coreBeamMat.opacity=.58,p.light.color.setHex(vn),p.light.intensity=4.5,p.conduitGroup.visible=!0,ve.playBeaconActivate();const F=new Map(m.map(L=>[L.id,L.active]));for(const L of yi){if(u.has(L.id))continue;L.requiredBeacons.every(S=>F.get(S))&&(u.add(L.id),(C=n[L.id])==null||C.setUnlocked(!0),L.id==="caldera"&&(c=!0,e==null||e.setUnlocked(!0)),ve.playGateUnlock())}}function _(p){l=p||"valley",o.visible=l==="valley"}function M(p){if(!p||d||l!=="valley")return!1;for(const F of m){if(F.active)continue;if(Math.hypot(p.x-F.x,p.z-F.z)<=Il&&Math.abs(p.y-F.groundY)<6)return x(F),!0}return!1}function f(p){if(l!=="valley"||!p)return null;for(const F of yi){if(!u.has(F.id))continue;if(Math.hypot(p.x-F.x,p.z-F.z)<=T0)return F.targetZone}return null}function h(p,F,C,L){if(l==="valley")for(const A of m){const S=Math.sin(F*2.2+A.pulsePhase)*.16;A.crystal.position.y=2.55+S,A.crystal.rotation.y+=p*(A.active?2.4:1.1),A.halo.position.y=2.55+S,A.halo.rotation.z+=p*(A.active?2.8:1.2),A.halo.rotation.y+=p*.9;const w=.55+.2*Math.sin(F*3.4+A.pulsePhase);if(A.materials.ringMat.opacity=A.active?.85:w,A.active){A.conduitOuterMat.opacity=.34+.16*Math.sin(F*5.2+A.pulsePhase);continue}if(!L&&C)if(Math.hypot(C.x-A.x,C.z-A.z)<=_s&&Math.abs(C.y-A.groundY)<5.5){A.holdTimer+=p,A.holdProgress=Math.min(1,A.holdTimer/lo);const V=1+A.holdProgress*.65;A.innerRing.scale.set(V,V,1),A.holdTimer>=lo&&x(A)}else A.holdTimer=Math.max(0,A.holdTimer-p*1.8),A.holdProgress=A.holdTimer/lo,A.innerRing.scale.set(1,1,1)}}function T(){c=!1,d=!1,u.clear(),e==null||e.setUnlocked(!1);for(const p of Object.values(n))p.setUnlocked(!1);for(const p of m)p.active=!1,p.holdTimer=0,p.holdProgress=0,p.innerRing.scale.set(1,1,1),p.conduitGroup.visible=!1,p.materials.trimMat.color.setHex(Fe),p.materials.trimMat.emissive.setHex(Fe),p.materials.crystalMat.color.setHex(Fe),p.materials.crystalMat.emissive.setHex(Fe),p.materials.haloMat.color.setHex(Fe),p.materials.ringMat.color.setHex(Fe),p.materials.innerRingMat.color.setHex(Fe),p.materials.ringWallMat.color.setHex(Fe),p.materials.beamMat.color.setHex(Fe),p.materials.beamMat.opacity=.22,p.materials.coreBeamMat.color.setHex(Fe),p.materials.coreBeamMat.opacity=.42,p.light.color.setHex(Fe),p.light.intensity=3.2}function y(p){let F=null,C=null,L=1/0;if(l==="valley"){for(const A of m){const S=p?Math.hypot(p.x-A.x,p.z-A.z):999;A.active||(S<=Il&&(!F||S<F.distance)&&(F={id:A.id,label:A.label,distance:S,holdProgress:A.holdProgress}),S<L&&(L=S,C={label:`BEACON ${A.label}`,distance:S}))}if(u.size>0)for(const A of yi){if(!u.has(A.id))continue;const S=p?Math.hypot(p.x-A.x,p.z-A.z):999;(!C||S<L)&&(L=S,C={label:A.label,distance:S})}}return{activeBeacons:m.filter(A=>A.active).length,totalBeacons:m.length,beacons:m.map(A=>({id:A.id,label:A.label,portalId:A.portalId,active:A.active,x:A.x,z:A.z,holdProgress:Number(A.holdProgress.toFixed(2))})),portals:yi.map(A=>({id:A.id,label:A.label,targetZone:A.targetZone,unlocked:u.has(A.id)})),gateUnlocked:c,unlockedPortalsCount:u.size,missionComplete:d,nearbyBeacon:F,nearestObjective:C}}return{update:h,setActiveZone:_,checkPortalTrigger:f,handleInteractPressed:M,resetAll:T,getState:y}}const co=42,A0=0;function R0(i,t,e,n,s){const o=Math.max(e,Math.min(n,i.y)),a=i.x-t,r=i.y-o,l=i.z-s;return Math.hypot(a,r,l)}function rr(i,t,e){if(e)for(let n=0;n<e.length;n++){const s=e[n];if(i.y>s.maxY+.2||i.y+1.8<s.minY)continue;const o=Math.max(s.minX,Math.min(i.x,s.maxX)),a=Math.max(s.minZ,Math.min(i.z,s.maxZ)),r=i.x-o,l=i.z-a,c=r*r+l*l;if(c<t*t){const d=Math.sqrt(c);if(d>1e-4){const u=t-d;i.x+=r/d*u,i.z+=l/d*u}else{const u=Math.abs(i.x-s.minX),m=Math.abs(s.maxX-i.x),x=Math.abs(i.z-s.minZ),_=Math.abs(s.maxZ-i.z),M=Math.min(u,m,x,_);M===u?i.x=s.minX-t:M===m?i.x=s.maxX+t:M===x?i.z=s.minZ-t:i.z=s.maxZ+t}}}}function C0(i,t,e=.14){if(!t)return!1;for(let n=0;n<t.length;n++){const s=t[n];if(i.x>=s.minX-e&&i.x<=s.maxX+e&&i.y>=s.minY-e&&i.y<=s.maxY+e&&i.z>=s.minZ-e&&i.z<=s.maxZ+e)return!0}return!1}function P0(i){const t=new Pt,e=new Pt;t.add(e);const n=new Ot({color:12068904,metalness:.62,roughness:.34}),s=new Ot({color:4526616,metalness:.55,roughness:.45}),o=new Ot({color:2827306,metalness:.15,roughness:.78}),a=new Ot({color:58879,emissive:51455,emissiveIntensity:1.5,metalness:.4,roughness:.2}),r=new Ot({color:16738842,emissive:16729344,emissiveIntensity:1.1,metalness:.3,roughness:.3}),l=new X(new st(.62,.56,.48),n);l.position.set(0,.92,.06),l.rotation.x=.28,l.castShadow=!0,l.receiveShadow=!0,e.add(l);const c=new X(new st(.54,.36,.2),s);c.position.set(0,.96,.24),c.rotation.x=.28,c.castShadow=!0,e.add(c);const d=new Pt;d.position.set(0,1.08,-.3),d.rotation.x=.2;const u=new X(new Sn(.36,.74,3),n);u.rotation.y=Math.PI,u.rotation.x=-.15,u.castShadow=!0,d.add(u);const m=new X(new ce(.11,.14,.26,6),r);m.position.set(0,-.05,-.18),d.add(m),e.add(d);const x=new Pt;x.position.set(0,1.24,.26);const _=new X(new Ao(.24,0),s);_.scale.set(1.05,.95,1.15),_.castShadow=!0,x.add(_);const M=new X(new st(.28,.09,.16),a);M.position.set(0,.04,.18),x.add(M);const f=new X(new ce(.08,.11,.18,6),n);f.rotation.x=Math.PI*.42,f.position.set(0,-.09,.2),x.add(f),e.add(x);const h=new Pt;h.position.set(-.4,1.05,.12);const T=new X(new st(.16,.36,.16),o);T.position.set(0,-.18,.06),T.rotation.x=-.35,T.castShadow=!0;const y=new X(new st(.17,.3,.18),n);y.position.set(0,-.4,.2),y.rotation.x=-.7,y.castShadow=!0,h.add(T,y),e.add(h);const p=new Pt;p.position.set(.4,1.05,.12);const F=new X(new st(.16,.36,.16),o);F.position.set(0,-.18,.06),F.rotation.x=-.45,F.castShadow=!0;const C=new X(new st(.17,.3,.18),n);C.position.set(0,-.36,.24),C.rotation.x=-1.05,C.castShadow=!0;const L=new Pt;L.position.set(0,-.34,.44);const A=new X(new st(.1,.12,.34),s);A.position.set(0,.06,.05);const S=new X(new st(.09,.1,.28),n);S.position.set(0,-.05,.02);const w=new X(new st(.07,.05,.18),r);w.position.set(0,.01,.06);const D=new Ue;D.position.set(0,.02,.25),L.add(A,S,w,D),p.add(F,C,L),e.add(p);const V=new Pt;V.position.set(-.2,.66,0);const z=new X(new st(.2,.36,.22),o);z.position.set(0,-.18,.03),z.castShadow=!0;const N=new X(new st(.21,.36,.24),s);N.position.set(0,-.48,0),N.castShadow=!0,V.add(z,N),e.add(V);const O=new Pt;O.position.set(.2,.66,0);const q=new X(new st(.2,.36,.22),o);q.position.set(0,-.18,.03),q.castShadow=!0;const ot=new X(new st(.21,.36,.24),s);ot.position.set(0,-.48,0),ot.castShadow=!0,O.add(q,ot),e.add(O);const I=[];return e.traverse(g=>{g.isMesh&&(g.userData.enemyId=i,I.push(g))}),{root:t,bodyPivot:e,headGroup:x,leftArmPivot:h,rightArmPivot:p,leftLegPivot:V,rightLegPivot:O,muzzleNode:D,shieldShell:null,shieldMat:null,visorMat:a,armorMaterials:[n,s],hitMeshes:I}}function L0(i){const t=new Pt,e=new Pt;t.add(e);const n=new Ot({color:7020684,metalness:.72,roughness:.26}),s=new Ot({color:10165058,metalness:.68,roughness:.3}),o=new Ot({color:1840932,metalness:.35,roughness:.62}),a=new Ot({color:16757504,emissive:16742144,emissiveIntensity:1.4,metalness:.6,roughness:.2}),r=new Ot({color:13648127,emissive:12066559,emissiveIntensity:1.5,metalness:.2,roughness:.2}),l=new X(new ce(.24,.2,.44,8),o);l.position.set(0,1.16,0),l.castShadow=!0,e.add(l);const c=new X(new st(.68,.56,.42),n);c.position.set(0,1.54,.04),c.castShadow=!0,c.receiveShadow=!0,e.add(c);const d=new X(new st(.36,.48,.48),s);d.position.set(0,1.56,.07),d.castShadow=!0,e.add(d);const u=new X(new st(.16,.56,.28),s);u.position.set(0,1.62,-.22),u.rotation.x=-.22,u.castShadow=!0,e.add(u);const m=new X(new st(.28,.24,.34),s);m.position.set(-.46,1.72,.02),m.rotation.z=.28,m.castShadow=!0;const x=new X(new st(.28,.24,.34),s);x.position.set(.46,1.72,.02),x.rotation.z=-.28,x.castShadow=!0,e.add(m,x);const _=new Pt;_.position.set(0,1.98,.14);const M=new X(new st(.28,.26,.42),n);M.position.set(0,.02,.02),M.castShadow=!0,_.add(M);const f=new X(new Sn(.18,.46,4),s);f.rotation.x=-Math.PI*.42,f.position.set(0,.14,-.18),f.castShadow=!0,_.add(f);const h=new Sn(.055,.34,4),T=new X(h,s);T.position.set(-.14,.14,-.06),T.rotation.x=-.95,T.rotation.z=.22;const y=new X(h,s);y.position.set(.14,.14,-.06),y.rotation.x=-.95,y.rotation.z=-.22,_.add(T,y);const p=new X(new st(.24,.08,.14),a);p.position.set(0,.01,.2),_.add(p),e.add(_);const F=new Pt;F.position.set(-.46,1.62,.04);const C=new X(new st(.16,.38,.18),o);C.position.set(0,-.19,.05),C.rotation.x=-.25,C.castShadow=!0;const L=new X(new st(.18,.38,.2),n);L.position.set(.04,-.44,.22),L.rotation.x=-.85,L.castShadow=!0,F.add(C,L),e.add(F);const A=new Pt;A.position.set(.46,1.62,.04);const S=new X(new st(.16,.38,.18),o);S.position.set(0,-.19,.06),S.rotation.x=-.4,S.castShadow=!0;const w=new X(new st(.18,.38,.2),n);w.position.set(-.04,-.4,.26),w.rotation.x=-1.15,w.castShadow=!0;const D=new Pt;D.position.set(-.04,-.38,.56);const V=new X(new st(.12,.12,.68),n);V.position.set(0,.09,.1);const z=new X(new st(.12,.1,.58),s);z.position.set(0,-.07,.08);const N=new X(new st(.09,.08,.36),r);N.position.set(0,.01,.12);const O=new Ue;O.position.set(0,.01,.48),D.add(V,z,N,O),A.add(S,w,D),e.add(A);const q=new Pt;q.position.set(-.22,.98,0);const ot=new X(new st(.22,.48,.24),n);ot.position.set(0,-.22,.06),ot.rotation.x=-.18,ot.castShadow=!0;const I=new X(new st(.19,.54,.22),s);I.position.set(0,-.68,0),I.rotation.x=.12,I.castShadow=!0,q.add(ot,I),e.add(q);const g=new Pt;g.position.set(.22,.98,0);const E=new X(new st(.22,.48,.24),n);E.position.set(0,-.22,.06),E.rotation.x=-.18,E.castShadow=!0;const P=new X(new st(.19,.54,.22),s);P.position.set(0,-.68,0),P.rotation.x=.12,P.castShadow=!0,g.add(E,P),e.add(g);const nt=[];e.traverse(J=>{J.isMesh&&(J.userData.enemyId=i,nt.push(J))});const H=new ee({color:58879,transparent:!0,opacity:.24,wireframe:!1,blending:xe,depthWrite:!1,side:Ce}),G=new X(new cn(.95,18,14),H);return G.position.set(0,1.15,.04),G.scale.set(.84,1.28,.84),t.add(G),{root:t,bodyPivot:e,headGroup:_,leftArmPivot:F,rightArmPivot:A,leftLegPivot:q,rightLegPivot:g,muzzleNode:O,shieldShell:G,shieldMat:H,visorMat:a,armorMaterials:[n,s],hitMeshes:nt}}function D0(i,t){const e=new Pt,n=new Pt;e.add(n);const s={pyro_brute:{primary:3150868,secondary:10035722,visor:16746496,shield:16738816,scale:1.25},skirmisher:{primary:8144924,secondary:3810836,visor:16763938,shield:16755234,scale:.92},cryo_drone:{primary:3964318,secondary:10415871,visor:6746367,shield:6746367,scale:.85},frost_stalker:{primary:5940936,secondary:1985382,visor:10942719,shield:8319743,scale:1.04},void_wraith:{primary:4528750,secondary:12082431,visor:16765286,shield:12606719,scale:1.1},warden:{primary:2496571,secondary:13934628,visor:16729440,shield:12082431,scale:1.38}},o=s[t]||s.skirmisher,a=t==="frost_stalker",r=new Ot({color:o.primary,metalness:.72,roughness:.28,transparent:a,opacity:1}),l=new Ot({color:o.secondary,metalness:.68,roughness:.3,transparent:a,opacity:1}),c=new Ot({color:o.visor,emissive:o.visor,emissiveIntensity:1.65}),d=new Pt,u=new Pt,m=new Pt,x=new Pt,_=new Pt,M=new Ue;if(t==="cryo_drone"){const p=new X(new Ln(.58,0),r);p.position.y=.2;const F=new X(new ze(.86,.08,8,20),l);F.rotation.x=Math.PI/2,F.position.y=.2;const C=new X(new cn(.24,10,10),c);C.position.set(0,.2,.48),M.position.set(0,.15,.75),_.add(C),n.add(p,F,_,M)}else{const p=o.scale,F=new X(new st(t==="pyro_brute"?.92:.64*p,.66*p,.46*p),r);F.position.y=1.25*p,F.castShadow=!0,n.add(F);const C=new X(new st(.52*p,.44*p,.52*p),t==="pyro_brute"?c:l);if(C.position.set(0,1.28*p,.04),n.add(C),t==="warden"){const N=new X(new ze(.95,.07,8,24),l);N.position.set(0,1.7*p,-.2),n.add(N)}_.position.set(0,1.76*p,.08);const L=new X(new st(.32*p,.3*p,.36*p),r),A=new X(new st(.26*p,.1*p,.12),c);A.position.set(0,.02,.18*p),_.add(L,A),n.add(_),m.position.set(-.48*p,1.44*p,0);const S=new X(new st(.18*p,.58*p,.2*p),l);S.position.y=-.28*p,m.add(S),x.position.set(.48*p,1.44*p,0);const w=new X(new st(.18*p,.58*p,.2*p),l);w.position.y=-.28*p;const D=new X(new st(.16*p,.18*p,.72*p),r);D.position.set(0,-.42*p,.36*p),M.position.set(0,-.42*p,.76*p),x.add(w,D,M),d.position.set(-.22*p,.9*p,0);const V=new X(new st(.22*p,.88*p,.24*p),r);V.position.y=-.44*p,d.add(V),u.position.set(.22*p,.9*p,0);const z=new X(new st(.22*p,.88*p,.24*p),r);z.position.y=-.44*p,u.add(z),n.add(m,x,d,u)}const f=[];n.traverse(p=>{p.isMesh&&(p.userData.enemyId=i,f.push(p))});const h=["pyro_brute","cryo_drone","frost_stalker","void_wraith","warden"].includes(t);let T=null,y=null;return h&&(y=new ee({color:o.shield,transparent:!0,opacity:.22,blending:xe,depthWrite:!1,side:Ce}),T=new X(new cn(1.05*o.scale,16,12),y),T.position.set(0,t==="cryo_drone"?.2:1.15*o.scale,0),e.add(T)),{root:e,bodyPivot:n,headGroup:_,leftArmPivot:m,rightArmPivot:x,leftLegPivot:d,rightLegPivot:u,muzzleNode:M,shieldShell:T,shieldMat:y,visorMat:c,armorMaterials:[r,l],hitMeshes:f}}const Ul={grunt:{health:75,shield:0,speed:4.2,prefDist:14,dmg:9,boltSpd:31,boltColor:16729382},elite:{health:100,shield:80,speed:5.6,prefDist:17,dmg:14,boltSpd:37,boltColor:14236671},pyro_brute:{health:180,shield:60,speed:3.6,prefDist:16,dmg:20,boltSpd:26,boltColor:16738816,fireImmune:!0,splashRadius:3.2},skirmisher:{health:65,shield:0,speed:7.4,prefDist:11,dmg:7,boltSpd:36,boltColor:16755234},cryo_drone:{health:70,shield:95,speed:5.8,prefDist:18,dmg:10,boltSpd:34,boltColor:6746367,hoverHeight:3,cryoSlow:!0},frost_stalker:{health:95,shield:65,speed:6.4,prefDist:13,dmg:13,boltSpd:40,boltColor:9369599,cloaking:!0},void_wraith:{health:110,shield:110,speed:5.4,prefDist:16,dmg:13,boltSpd:30,boltColor:12606719,blinks:!0,homingBolt:!0},warden:{health:220,shield:120,speed:4.4,prefDist:19,dmg:12,boltSpd:32,boltColor:16765286,spreadCount:3}};function I0(i,t){const{scene:e,weapon:n,colliders:s,getWalkableHeight:o}=i,a=new Pt;a.name="EnemiesRoot",e.add(a);const r=new Pt;r.name="EnemyPlasmaFX",e.add(r);const l=[],c=[];new ee({color:16729382}),new ee({color:16743239,transparent:!0,opacity:.55,blending:xe,depthWrite:!1}),new ee({color:14236671}),new ee({color:10898943,transparent:!0,opacity:.62,blending:xe,depthWrite:!1});const d=new cn(.14,8,8),u=new ce(.03,.11,1.35,6);u.rotateX(Math.PI/2);const m=new st(.1,.1,.1),x=new B;new B;const _=new B;function M(g,E,P=10,nt=6.5){for(let H=0;H<P;H++){const G=new ee({color:E,transparent:!0,opacity:.95,blending:xe,depthWrite:!1}),J=new X(m,G);J.position.copy(g);const ut=.7+Math.random()*1.1;J.scale.setScalar(ut),r.add(J);const j=Math.random()*Math.PI*2,Q=Math.random()*Math.PI,ft=(.35+Math.random()*.85)*nt;c.push({mesh:J,mat:G,vel:new B(Math.sin(Q)*Math.cos(j)*ft,Math.abs(Math.cos(Q))*ft*.8+1.4,Math.sin(Q)*Math.sin(j)*ft),life:0,maxLife:.28+Math.random()*.28})}}function f(g){M(g,58879,20,8.8);const E=new ee({color:58879,transparent:!0,opacity:.9,side:Ce,blending:xe,depthWrite:!1}),P=new X(new Kn(.4,.75,24),E);P.position.copy(g),P.rotation.x=Math.PI/2,r.add(P),c.push({mesh:P,mat:E,vel:new B(0,.3,0),life:0,maxLife:.42,expandRate:7.5})}let h="valley";function T(){const g=[];for(const E of p)E.alive&&E.zone===h&&g.push(...E.rig.hitMeshes);n.setEnemyHitTargets(g)}function y(g,E){const P=Ul[g.type]||Ul.grunt,nt=g.type==="elite"?L0(g.id):g.type==="grunt"?P0(g.id):D0(g.id,g.type),H=g.zone||"valley",G=H==="valley"?o(g.x,g.z):0;return nt.root.position.set(g.x,G+(P.hoverHeight||0),g.z),nt.root.visible=H===h,a.add(nt.root),{id:g.id,type:g.type,zone:H,stats:P,spawn:new B(g.x,G,g.z),patrolRadius:g.patrolRadius||7,maxHealth:P.health,health:P.health,maxShield:P.shield,shield:P.shield,alive:!0,state:"PATROL",alerted:!1,rig:nt,pos:nt.root.position,yaw:E*Math.PI/2,patrolAngle:E*1.6,patrolPause:0,strafeDir:E%2===0?1:-1,strafeTimer:1.5+Math.random(),coverPos:null,coverTimer:0,coverCooldown:0,fireCooldown:.8+Math.random()*.6,burstRemaining:0,burstDelay:0,hitFlashTimer:0,shieldHitFlash:0,empStunTimer:0,burnTimer:0,burnTickAccum:0,blinkCooldown:0,decloakTimer:0,collapseProgress:0,walkPhase:Math.random()*Math.PI*2,moveSpeed:P.speed,preferredDist:P.prefDist,damagePerBolt:P.dmg,boltSpeed:P.boltSpd,animSpeed:0}}const p=jm.map((g,E)=>y(g,E)),F=new Map(p.map(g=>[g.id,g]));T();function C(g){h=g||"valley";for(const E of l)r.remove(E.mesh);l.length=0;for(const E of p){const P=E.zone===h;if(E.rig.root.visible=P,P&&E.alive){const nt=o(E.pos.x,E.pos.z,20);E.pos.y=nt+(E.stats.hoverHeight||0)}}T()}function L(g,E){let P=null,nt=1/0;for(const H of vc){const G=Math.hypot(H.x-g.pos.x,H.z-g.pos.z),J=H.x-E.x,ut=H.z-E.z,j=Math.hypot(J,ut)||1,Q=H.x+J/j*1.55,ft=H.z+ut/j*1.55,pt=G;pt<nt&&(nt=pt,P=new B(Q,o(Q,ft),ft))}return P}function A(g,E){g.rig.muzzleNode.getWorldPosition(_);const P=new B().subVectors(E,_);if(P.length()<.1)return;P.normalize();const H=g.type==="elite"?.032:.048;P.x+=(Math.random()-.5)*H,P.y+=(Math.random()-.5)*H*.6,P.z+=(Math.random()-.5)*H,P.normalize();const G=g.stats.spreadCount||1,J=g.stats.boltColor||16729382;g.decloakTimer=1.4;for(let ut=0;ut<G;ut++){const j=P.clone(),Q=g.type==="elite"?.032:.048,ft=G>1?(ut-(G-1)*.5)*.12:0;j.applyAxisAngle(new B(0,1,0),ft),j.x+=(Math.random()-.5)*Q,j.y+=(Math.random()-.5)*Q*.6,j.z+=(Math.random()-.5)*Q,j.normalize();const pt=new Pt;pt.position.copy(_);const Nt=new ee({color:J}),zt=new ee({color:J,transparent:!0,opacity:.55,blending:xe,depthWrite:!1}),te=new X(d,Nt);g.stats.splashRadius&&te.scale.setScalar(1.65);const $=new X(u,zt);$.position.z=-.65,pt.add(te,$),pt.quaternion.setFromUnitVectors(new B(0,0,1),j),r.add(pt),l.push({mesh:pt,pos:pt.position,vel:j.multiplyScalar(g.boltSpeed),damage:g.damagePerBolt,colorHex:J,cryoSlow:!!g.stats.cryoSlow,splashRadius:g.stats.splashRadius||0,homingBolt:!!g.stats.homingBolt,life:0,maxLife:2.8})}ve.playPlasmaShot()}function S(g,E,P,nt={}){const H=F.get(g);if(!H||!H.alive||E<=0)return{hit:!1,killed:!1,shieldStripped:!1};H.alerted=!0,H.hitFlashTimer=.1,H.decloakTimer=2;let G=E,J=!1,ut=!1;if(nt.stripShields)H.shield>0&&(H.shield=0,J=!0,ut=!0,H.rig.shieldShell&&(H.rig.shieldShell.visible=!1),x.copy(H.pos).add(new B(0,1.3,0)),f(x)),H.empStunTimer=1,P&&M(P,2293691,12,7.2),G=E;else if(H.shield>0){const j=Math.min(H.shield,G);H.shield-=j,G-=j,H.shieldHitFlash=.22,P&&M(P,58879,8,5.5),H.shield<=0&&(H.shield=0,J=!0,H.rig.shieldShell&&(H.rig.shieldShell.visible=!1),x.copy(H.pos).add(new B(0,1.25,0)),f(x))}else P&&M(P,16755251,6,4.8);if(G>0&&(H.health=Math.max(0,H.health-G)),nt.ignite&&H.alive&&!H.stats.fireImmune&&(H.burnTimer=3.2,P&&M(P,16738816,12,6.8)),H.alive&&H.stats.blinks&&H.blinkCooldown<=0){H.blinkCooldown=4.2,M(H.pos.clone().add(new B(0,1.1,0)),12606719,16,7.5);const j=Math.random()*Math.PI*2,Q=9+Math.random()*4,ft=H.pos.x+Math.cos(j)*Q,pt=H.pos.z+Math.sin(j)*Q,Nt=o(ft,pt,20);Nt>-15&&(H.pos.set(ft,Nt,pt),rr(H.pos,.7,s),M(H.pos.clone().add(new B(0,1.1,0)),12606719,16,7.5),ve.playVoidBlink())}return H.alive&&H.health>0&&(J||H.health<H.maxHealth*.45)&&H.coverCooldown<=0&&H.state!=="SEEK_COVER"&&(H.state="SEEK_COVER",H.coverPos=null,H.coverTimer=0,H.coverCooldown=7.5),H.health<=0?(H.health=0,H.alive=!1,H.state="DEFEATED",H.collapseProgress=0,H.rig.shieldShell&&(H.rig.shieldShell.visible=!1),H.rig.visorMat.emissiveIntensity=.05,x.copy(H.pos).add(new B(0,1,0)),M(x,H.type==="elite"?14236671:16733474,14,6.2),T(),{hit:!0,killed:!0,shieldStripped:ut}):{hit:!0,killed:!1,shieldStripped:ut}}function w(g,E,P,nt,H,G){if(!g.alive){if(g.collapseProgress<1){g.collapseProgress=Math.min(1,g.collapseProgress+E*2.1);const St=1-Math.pow(1-g.collapseProgress,2);g.rig.bodyPivot.rotation.x=St*(Math.PI*.46),g.rig.bodyPivot.position.y=-St*.25}return}if(g.burnTimer>0){if(g.burnTimer=Math.max(0,g.burnTimer-E),g.burnTickAccum+=E,g.burnTickAccum>=.14){g.burnTickAccum=0;const St=g.pos.clone().add(new B(0,1.05,0));M(St,Math.random()>.4?16734720:16763938,3,4)}if(g.health=Math.max(0,g.health-12*E),g.health<=0){S(g.id,1,g.pos.clone().add(new B(0,1,0)));return}}if(g.empStunTimer>0){g.empStunTimer=Math.max(0,g.empStunTimer-E);const St=.35+.35*Math.sin(P*32);g.rig.armorMaterials.forEach(Vt=>Vt.emissive.setRGB(0,St,St*.85))}else if(g.burnTimer>0){const St=.35+.25*Math.sin(P*22);g.rig.armorMaterials.forEach(Vt=>Vt.emissive.setRGB(St,St*.35,0))}else if(g.hitFlashTimer>0){g.hitFlashTimer=Math.max(0,g.hitFlashTimer-E);const St=g.hitFlashTimer>0?.55:0;g.rig.armorMaterials.forEach(Vt=>Vt.emissive.setRGB(St,St*.75,St*.4))}if(g.rig.shieldShell&&g.shield>0){g.rig.shieldShell.visible=!0,g.shieldHitFlash=Math.max(0,g.shieldHitFlash-E);const St=.16+.08*Math.sin(P*4.2+g.walkPhase),Vt=g.shield/g.maxShield;g.rig.shieldMat.opacity=Math.min(.85,St*(.5+.5*Vt)+g.shieldHitFlash*2.2)}g.coverCooldown>0&&(g.coverCooldown=Math.max(0,g.coverCooldown-E));const J=nt.x-g.pos.x,ut=nt.z-g.pos.z,j=Math.hypot(J,ut);G?(g.state="PATROL",g.alerted=!1):g.state==="PATROL"?(j<=co||g.alerted)&&(g.state="ENGAGE"):g.state==="SEEK_COVER"?g.coverPos||(g.coverPos=L(g,nt)):g.state==="ENGAGE"?j<=g.preferredDist+3.5?(g.state="STRAFE_ATTACK",g.strafeTimer=1.8+Math.random()*1.4):j>co+14&&!g.alerted&&(g.state="PATROL"):g.state==="STRAFE_ATTACK"&&j>g.preferredDist+9&&(g.state="ENGAGE");let Q=0,ft=0,pt=g.yaw,Nt=0,zt=!1;if(g.state==="PATROL"){g.patrolAngle+=E*.48;const St=g.spawn.x+Math.cos(g.patrolAngle)*g.patrolRadius,Vt=g.spawn.z+Math.sin(g.patrolAngle)*g.patrolRadius,Tt=St-g.pos.x,R=Vt-g.pos.z,v=Math.hypot(Tt,R);v>.4&&(Q=Tt/v,ft=R/v,Nt=.55,pt=Math.atan2(Q,ft))}else if(g.state==="ENGAGE")pt=Math.atan2(J,ut),j>g.preferredDist&&(Q=J/(j||1),ft=ut/(j||1),Nt=.95),zt=j<=co+4;else if(g.state==="SEEK_COVER")if(g.coverPos){const St=g.coverPos.x-g.pos.x,Vt=g.coverPos.z-g.pos.z,Tt=Math.hypot(St,Vt);Tt>1?(Q=St/Tt,ft=Vt/Tt,Nt=1.15,pt=Math.atan2(Q,ft)):(pt=Math.atan2(J,ut),g.coverTimer+=E,g.coverTimer>2&&(g.state="STRAFE_ATTACK",g.strafeTimer=2))}else g.state="STRAFE_ATTACK";else if(g.state==="STRAFE_ATTACK"){pt=Math.atan2(J,ut),g.strafeTimer-=E,g.strafeTimer<=0&&(g.strafeDir*=-1,g.strafeTimer=1.5+Math.random()*1.6);const St=1/(j||1),Vt=J*St,Tt=ut*St,R=-Tt*g.strafeDir,v=Vt*g.strafeDir;let W=0;j<8.5?W=-.65:j>g.preferredDist+2&&(W=.5),Q=R+Vt*W,ft=v+Tt*W;const at=Math.hypot(Q,ft)||1;Q/=at,ft/=at,Nt=.85,zt=j<=co+6}let te=pt-g.yaw;for(;te>Math.PI;)te-=Math.PI*2;for(;te<-Math.PI;)te+=Math.PI*2;g.yaw+=te*Math.min(1,E*8.5),g.rig.root.rotation.y=g.yaw;const $=g.empStunTimer>0?0:g.moveSpeed*Nt;$>.05&&(g.pos.x+=Q*$*E,g.pos.z+=ft*$*E,rr(g.pos,g.type==="elite"?.65:.55,s));const ie=Math.hypot(g.pos.x,g.pos.z),Zt=Cs-4;if(ie>Zt&&(g.pos.x=g.pos.x/ie*Zt,g.pos.z=g.pos.z/ie*Zt),g.pos.y=o(g.pos.x,g.pos.z,g.pos.y+.8)+(g.stats.hoverHeight||0),g.blinkCooldown>0&&(g.blinkCooldown=Math.max(0,g.blinkCooldown-E)),g.decloakTimer>0&&(g.decloakTimer=Math.max(0,g.decloakTimer-E)),g.stats.cloaking){const St=g.decloakTimer>0||g.empStunTimer>0?1:.22;g.rig.armorMaterials.forEach(Vt=>{Vt.opacity=Me.lerp(Vt.opacity,St,Math.min(1,E*8))})}if(g.animSpeed+=(($>.2?$:0)-g.animSpeed)*Math.min(1,E*10),g.animSpeed>.15){g.walkPhase+=E*g.animSpeed*1.9;const St=Math.sin(g.walkPhase)*.55;g.rig.leftLegPivot.rotation.x=St,g.rig.rightLegPivot.rotation.x=-St,g.rig.leftArmPivot.rotation.x=-St*.45,g.rig.bodyPivot.position.y=Math.abs(Math.cos(g.walkPhase))*.045}else g.rig.leftLegPivot.rotation.x*=.85,g.rig.rightLegPivot.rotation.x*=.85,g.rig.leftArmPivot.rotation.x*=.85,g.rig.bodyPivot.position.y=Math.sin(P*2.5+g.walkPhase)*.015;const Xt=zt?-.32:.05;g.rig.rightArmPivot.rotation.x+=(Xt-g.rig.rightArmPivot.rotation.x)*Math.min(1,E*8),zt&&!G&&g.empStunTimer<=0?g.burstRemaining>0?(g.burstDelay-=E,g.burstDelay<=0&&(A(g,H),g.burstRemaining-=1,g.burstDelay=g.type==="elite"?.13:.2)):(g.fireCooldown-=E,g.fireCooldown<=0&&(g.burstRemaining=g.type==="elite"?3:2,g.burstDelay=0,g.fireCooldown=g.type==="elite"?1.55+Math.random()*.55:1.95+Math.random()*.7)):g.burstRemaining=0}function D(g,E,P){for(let nt=l.length-1;nt>=0;nt--){const H=l[nt];if(H.life+=g,H.homingBolt&&!P&&E){const ut=new B(E.x,E.y+1.2,E.z).sub(H.pos).normalize(),j=H.vel.length();H.vel.normalize().lerp(ut,Math.min(1,g*1.4)).normalize().multiplyScalar(j)}H.vel.y-=A0*g,H.pos.addScaledVector(H.vel,g);let G=H.life>=H.maxLife;if(!G&&!P&&E&&R0(H.pos,E.x,E.y+.15,E.y+1.75,E.z)<=.62&&(M(H.pos,H.colorHex,9,5.2),t==null||t(H.damage,{cryoSlow:H.cryoSlow}),G=!0),!G&&C0(H.pos,s,.14)&&(M(H.pos,H.colorHex,7,4.4),G=!0),!G){const J=o(H.pos.x,H.pos.z,H.pos.y+.6);if(H.pos.y<=J+.08){if(M(H.pos,H.colorHex,7,4.2),H.splashRadius>0&&!P&&E){const ut=H.pos.distanceTo(new B(E.x,E.y+.9,E.z));ut<=H.splashRadius&&(t==null||t(Math.round(H.damage*(1-ut/(H.splashRadius*1.4)))))}G=!0}}G&&(r.remove(H.mesh),l.splice(nt,1))}}function V(g){for(let E=c.length-1;E>=0;E--){const P=c[E];P.life+=g;const nt=P.life/P.maxLife;if(nt>=1){r.remove(P.mesh),P.mat.dispose(),c.splice(E,1);continue}if(P.expandRate){const H=1+P.life*P.expandRate;P.mesh.scale.set(H,H,1)}else P.vel.y-=14*g,P.mesh.position.addScaledVector(P.vel,g),P.mesh.rotation.x+=g*7,P.mesh.rotation.y+=g*5;P.mat.opacity=1-nt}}function z(g,E,P,nt,H){var j;const G=i.vehicle,J=!!(h==="valley"&&((j=G==null?void 0:G.isOccupied)!=null&&j.call(G))&&G.getSpeed()>8.5),ut=J?G.getPosition():null;for(const Q of p)if(Q.zone===h){if(J&&Q.alive&&ut){const ft=Math.hypot(Q.pos.x-ut.x,Q.pos.z-ut.z);if(ft<2.45&&Math.abs(Q.pos.y-ut.y)<2.5){const pt=(Q.pos.x-ut.x)/(ft||1),Nt=(Q.pos.z-ut.z)/(ft||1);Q.pos.x+=pt*2.2,Q.pos.z+=Nt*2.2,S(Q.id,85,Q.pos.clone().add(new B(0,1,0))),ve.playHitmarker(!Q.alive)}}w(Q,g,E,P,nt,H)}D(g,P,H),V(g)}function N(){const g=[];for(const E of p)!E.alive||E.zone!==h||g.push({id:E.id,position:new B(E.pos.x,E.pos.y+(E.type==="cryo_drone"?.2:E.type==="elite"||E.type==="warden"?1.35:.95),E.pos.z),hasShield:E.shield>0});return g}function O(g,E=130,P=7.5){let nt=!1,H=!1;for(const G of p){if(!G.alive||G.zone!==h)continue;const J=G.pos.clone().add(new B(0,1,0)),ut=J.distanceTo(g);if(ut>P)continue;const j=Math.max(.25,1-ut/P),Q=Math.round(E*j),ft=J.x-g.x,pt=J.z-g.z,Nt=Math.hypot(ft,pt)||1;G.pos.x+=ft/Nt*j*1.4,G.pos.z+=pt/Nt*j*1.4,rr(G.pos,G.type==="elite"?.65:.55,s);const zt=S(G.id,Q,J,{stripShields:!0});zt.hit&&(nt=!0),zt.killed&&(H=!0)}return{hit:nt,killed:H}}function q(){for(const g of l)r.remove(g.mesh);l.length=0;for(const g of c)r.remove(g.mesh),g.mat.dispose();c.length=0,p.forEach((g,E)=>{const P=g.type==="elite";g.health=g.maxHealth,g.shield=g.maxShield,g.alive=!0,g.state="PATROL",g.alerted=!1,g.coverPos=null,g.coverTimer=0,g.coverCooldown=0,g.fireCooldown=.8+Math.random()*.5,g.burstRemaining=0,g.hitFlashTimer=0,g.shieldHitFlash=0,g.empStunTimer=0,g.burnTimer=0,g.burnTickAccum=0,g.collapseProgress=0,g.yaw=E*Math.PI/2,g.pos.copy(g.spawn),g.rig.root.rotation.y=g.yaw,g.rig.bodyPivot.rotation.set(0,0,0),g.rig.bodyPivot.position.set(0,0,0),g.rig.visorMat.emissiveIntensity=P?1.4:1.5,g.rig.armorMaterials.forEach(nt=>nt.emissive.setRGB(0,0,0)),g.rig.shieldShell&&(g.rig.shieldShell.visible=!0)}),T()}function ot(g=h){const E=p.filter(P=>P.zone===g);return{total:E.length,alive:E.filter(P=>P.alive).length}}function I(){const g=p.filter(E=>E.zone===h);return{activeZone:h,total:g.length,alive:g.filter(E=>E.alive).length,totalAllZones:p.length,aliveAllZones:p.filter(E=>E.alive).length,list:p.map(E=>({id:E.id,type:E.type,zone:E.zone,health:Math.round(E.health),shield:Math.round(E.shield),state:E.state,alive:E.alive,x:Number(E.pos.x.toFixed(2)),y:Number(E.pos.y.toFixed(2)),z:Number(E.pos.z.toFixed(2))}))}}return{applyDamage:S,applyBlastDamage:O,getAliveTargetCenters:N,setActiveZone:C,getZoneEnemyCounts:ot,update:z,resetAll:q,getState:I}}const U0=1.65,N0=3.6,vs=8,Nl=2,F0=1.55,O0=7.5,z0=130;function B0(i,{onEnemyBlast:t,onLootToast:e}={}){const{scene:n,colliders:s,getWalkableHeight:o,getCeilingHeight:a=()=>1/0}=i,r=new Pt;r.name="GrenadesSystem",n.add(r);const l=new Ot({color:2897988,metalness:.78,roughness:.28}),c=new Ot({color:58879,emissive:58879,emissiveIntensity:1.7,roughness:.18}),d=new Ot({color:16757504,emissive:16757504,emissiveIntensity:1.6,roughness:.2});function u(){const N=new Pt;for(const O of[{x:-.14,z:.06,ry:.35},{x:.14,z:-.06,ry:-.4}]){const q=new Pt;q.position.set(O.x,0,O.z),q.rotation.y=O.ry,q.rotation.z=.22;const ot=new X(new ce(.11,.11,.28,8),l),I=new X(new ce(.12,.12,.08,8),c),g=new X(new ce(.07,.1,.06,8),d);g.position.y=.16,q.add(ot,I,g),N.add(q)}return N}let m="valley";const x=Zm.map((N,O)=>{const q=N.zone||"valley",ot=N.underground?-2:1/0,I=q==="valley"?o(N.x,N.z,ot):0,g=new Pt;g.position.set(N.x,I,N.z),g.visible=q===m,r.add(g);const E=new ee({color:58879,transparent:!0,opacity:.58,side:Ce,blending:xe,depthWrite:!1}),P=new X(new Kn(.55,.78,24),E);P.rotation.x=-Math.PI/2,P.position.y=.08,g.add(P);const nt=u();return nt.position.y=.52,g.add(nt),{id:N.id,zone:N.zone||"valley",x:N.x,y:I,z:N.z,underground:!!N.underground,amount:N.amount||2,collected:!1,phase:O*.9,group:g,cluster:nt,ringMat:E}});function _(N){m=N||"valley";for(const O of h)r.remove(O.mesh),O.mat.dispose();h.length=0;for(const O of x){const q=O.zone===m;if(O.group.visible=q&&!O.collected,q&&!O.collected){const ot=O.underground?-2:1/0;O.y=o(O.x,O.z,ot),O.group.position.y=O.y}}}let M=Nl,f=0;const h=[],T=[],y=new cn(.14,10,10),p=new st(.12,.12,.12);function F(N){const O=new ee({color:58879,transparent:!0,opacity:.85,blending:xe,depthWrite:!1}),q=new X(new cn(.65,16,12),O);q.position.copy(N),r.add(q);const ot=new ee({color:16757504,transparent:!0,opacity:.95,blending:xe,depthWrite:!1}),I=new X(new cn(.45,14,10),ot);I.position.copy(N),r.add(I);const g=new Pn(4517631,12,18,1.5);g.position.copy(N),r.add(g),T.push({type:"sphere",mesh:q,mat:O,light:g,life:0,maxLife:.38,expandRate:15}),T.push({type:"sphere",mesh:I,mat:ot,life:0,maxLife:.26,expandRate:12});for(let E=0;E<24;E++){const P=new ee({color:E%2===0?58879:16755234,transparent:!0,opacity:1,blending:xe,depthWrite:!1}),nt=new X(p,P);nt.position.copy(N),r.add(nt);const H=Math.random()*Math.PI*2,G=Math.random()*Math.PI*.7,J=6+Math.random()*11;T.push({type:"spark",mesh:nt,mat:P,vel:new B(Math.sin(G)*Math.cos(H)*J,Math.cos(G)*J+2.5,Math.sin(G)*Math.sin(H)*J),life:0,maxLife:.35+Math.random()*.25})}}function C(N){if(N.collected||M>=vs)return!1;N.collected=!0,N.group.visible=!1;const O=M;M=Math.min(vs,M+N.amount);const q=M-O;return ve.playGrenadePickup(),e==null||e(`+${q} GRENADE${q>1?"S":""} LOOTED`),!0}function L(N){if(!N)return null;let O=null,q=1/0;for(const ot of x){if(ot.collected||ot.zone!==m||Math.abs(N.y-ot.y)>3.2)continue;const I=Math.hypot(N.x-ot.x,N.z-ot.z);I<=N0&&I<q&&(q=I,O={id:ot.id,amount:ot.amount,distance:I,pickup:ot})}return O}function A(N){const O=L(N);return O?M>=vs?(e==null||e("GRENADES FULL"),!1):C(O.pickup):!1}function S(N,O){if(M<=0||f>0)return!1;M-=1,f=.45;const q=O.clone().normalize(),ot=N.clone().addScaledVector(q,.75);ot.y+=.15;const I=new Ot({color:58879,emissive:58879,emissiveIntensity:2,roughness:.2}),g=new X(y,I);g.position.copy(ot),r.add(g);const E=q.multiplyScalar(21);return E.y+=5.2,h.push({mesh:g,mat:I,pos:g.position,vel:E,fuse:F0,bounceCount:0}),ve.playGrenadeThrow(),!0}function w(N){const O=N.pos.clone();F(O),ve.playGrenadeExplosion(),t==null||t(O,z0,O0),r.remove(N.mesh),N.mat.dispose()}function D(N,O,q,ot,I=[]){f>0&&(f=Math.max(0,f-N));for(const g of x)g.collected||g.zone!==m||(g.cluster.position.y=.52+Math.sin(O*2.6+g.phase)*.1,g.cluster.rotation.y+=N*1.6,g.ringMat.opacity=.45+.2*Math.sin(O*3.5+g.phase),!ot&&q&&M<vs&&Math.abs(q.y-g.y)<2.6&&Math.hypot(q.x-g.x,q.z-g.z)<=U0&&C(g));for(let g=h.length-1;g>=0;g--){const E=h[g];E.fuse-=N,E.vel.y-=22*N;const P=E.pos.clone().addScaledVector(E.vel,N),nt=o(P.x,P.z,E.pos.y+.8)+.15;P.y<=nt&&E.vel.y<0&&(P.y=nt,E.vel.y=-E.vel.y*.48,E.vel.x*=.78,E.vel.z*=.78,Math.abs(E.vel.y)>1.8&&ve.playGrenadeBounce());const H=a(P.x,P.z,E.pos.y)-.18;if(P.y>=H&&E.vel.y>0&&(P.y=H,E.vel.y=-E.vel.y*.45),s){for(const J of s)if(P.x>=J.minX-.16&&P.x<=J.maxX+.16&&P.y>=J.minY-.16&&P.y<=J.maxY+.16&&P.z>=J.minZ-.16&&P.z<=J.maxZ+.16){const ut=Math.abs(P.x-J.minX),j=Math.abs(J.maxX-P.x),Q=Math.abs(P.z-J.minZ),ft=Math.abs(J.maxZ-P.z),pt=Math.min(ut,j,Q,ft);pt===ut?(P.x=J.minX-.18,E.vel.x=-Math.abs(E.vel.x)*.5):pt===j?(P.x=J.maxX+.18,E.vel.x=Math.abs(E.vel.x)*.5):pt===Q?(P.z=J.minZ-.18,E.vel.z=-Math.abs(E.vel.z)*.5):(P.z=J.maxZ+.18,E.vel.z=Math.abs(E.vel.z)*.5),E.bounceCount<3&&(ve.playGrenadeBounce(),E.bounceCount+=1);break}}E.pos.copy(P),E.mesh.rotation.x+=N*10,E.mesh.rotation.z+=N*7;let G=!1;for(const J of I)if(E.pos.distanceTo(J.position)<=1.15){G=!0;break}(G||E.fuse<=0)&&(h.splice(g,1),w(E))}for(let g=T.length-1;g>=0;g--){const E=T[g];E.life+=N;const P=E.life/E.maxLife;if(P>=1){r.remove(E.mesh),E.light&&r.remove(E.light),E.mat.dispose(),T.splice(g,1);continue}if(E.type==="sphere"){const nt=1+E.life*E.expandRate;E.mesh.scale.setScalar(nt),E.mat.opacity=Math.max(0,.9*(1-P)),E.light&&(E.light.intensity=Math.max(0,12*(1-P)))}else E.vel.y-=18*N,E.mesh.position.addScaledVector(E.vel,N),E.mat.opacity=Math.max(0,1-P)}}function V(){M=Nl,f=0;for(const N of h)r.remove(N.mesh),N.mat.dispose();h.length=0;for(const N of T)r.remove(N.mesh),N.light&&r.remove(N.light),N.mat.dispose();T.length=0;for(const N of x)N.collected=!1,N.group.visible=N.zone===m}function z(){return{count:M,max:vs,remainingPickups:x.filter(N=>!N.collected).length,totalPickups:x.length,activeThrown:h.length}}return{update:D,setActiveZone:_,tryLootNearby:A,getNearbyPickup:L,throwGrenade:S,resetAll:V,getState:z}}const ar=10,lr=8;function G0(i,t,{onDeploy:e,onRespawn:n,onPlayAgain:s}){i.innerHTML="";const o=document.createElement("div");o.className="hud-shell",o.innerHTML=`
    <div class="hud-visor-frame"></div>
    <div class="hud-damage-vignette" data-el="vignette"></div>
    <div class="hud-cryo-vignette" data-el="cryoVignette"></div>
    <div class="hud-warp-flash" data-el="warpFlash">
      <div class="hud-warp-label" data-el="warpLabel">SLIPSPACE TRANSIT</div>
    </div>
    <div class="hud-cutscene-caption" data-el="cutsceneCaption">UNSC-AETHER // DEPARTING RINGWORLD ORBIT</div>

    <!-- Top-Center Shield & Health -->
    <div class="hud-vitals" data-el="vitals">
      <img src="${Mn.hudShieldIcon}" alt="Shield" class="hud-shield-icon" />
      <div class="hud-vitals-bars">
        <div class="hud-vitals-header">
          <span data-el="shieldLabel">ENERGY SHIELD</span>
          <span data-el="shieldPct">100%</span>
        </div>
        <div class="hud-shield-segments" data-el="shieldSegs"></div>
        <div class="hud-health-segments" data-el="healthSegs"></div>
      </div>
    </div>

    <!-- Top-Left Objective Tracker -->
    <div class="hud-objectives" data-el="objectivesBox">
      <div class="hud-zone-badge" data-el="zoneBadge">RINGWORLD VALLEY</div>
      <div class="hud-obj-kicker" data-el="objKicker">MISSION DIRECTIVE</div>
      <div class="hud-obj-title" data-el="objTitle">ACTIVATE MONOLITH BEACONS (0 / 6)</div>
      <div class="hud-obj-pips" data-el="objPips"></div>
      <div class="hud-portal-pills" data-el="portalPills"></div>
      <div class="hud-obj-distance">
        <span data-el="objTargetLabel">NEAREST: BEACON ALPHA</span>
        <strong data-el="objTargetDist">0m</strong>
      </div>
    </div>

    <!-- AI Robot Dialogue Box (Mothership CLAUDE & GEMINI) -->
    <div class="hud-robot-dialog" data-el="robotDialog">
      <div class="hud-robot-header">
        <strong data-el="robotSpeaker">CLAUDE</strong>
        <span data-el="robotRole">ARCHITECT AI</span>
      </div>
      <div class="hud-robot-text" data-el="robotText"></div>
    </div>

    <!-- Center Reticle & Hitmarker -->
    <div class="hud-reticle-wrap" data-el="reticleWrap">
      <div class="hud-plasma-ring" data-el="plasmaRing"></div>
      <img src="${Mn.hudReticle}" alt="Reticle" class="hud-reticle-img" />
    </div>
    <div class="hud-hitmarker" data-el="hitmarker">
      <span class="hud-hitmarker-tick tl"></span>
      <span class="hud-hitmarker-tick tr"></span>
      <span class="hud-hitmarker-tick bl"></span>
      <span class="hud-hitmarker-tick br"></span>
    </div>

    <!-- Center-Bottom Interaction Prompt -->
    <div class="hud-interact-prompt" data-el="interactPrompt">
      <div class="hud-interact-text" data-el="interactText">
        <span class="hud-interact-key">E</span>ACTIVATE BEACON ALPHA
      </div>
      <div class="hud-interact-bar" data-el="interactBar">
        <div class="hud-interact-bar-fill" data-el="interactBarFill"></div>
      </div>
    </div>

    <!-- Vehicle Telemetry Bar -->
    <div class="hud-vehicle-bar" data-el="vehicleBar">
      <div class="hud-vehicle-title">M12 WARTHOG SCOUT</div>
      <div class="hud-vehicle-speed"><span data-el="vehicleSpeed">0</span> <small>KM/H</small></div>
      <div class="hud-vehicle-hints">WASD DRIVE · SPACE DRIFT · [E] EXIT</div>
    </div>

    <!-- Loot / Door Toast -->
    <div class="hud-toast" data-el="toast"></div>

    <!-- Bottom-Right Weapon Panel -->
    <div class="hud-weapon" data-el="weaponPanel">
      <div class="hud-weapon-tabs">
        <span class="hud-weapon-tab is-active" data-el="tabRifle">[1] MA5-RV</span>
        <span class="hud-weapon-tab" data-el="tabPlasma">[2] PLASMA</span>
        <span class="hud-weapon-tab" data-el="tabSword">[3] FLAME SWORD</span>
      </div>
      <div class="hud-weapon-top">
        <img src="${Mn.hudRifleIcon}" alt="Weapon" class="hud-rifle-icon" />
        <div class="hud-ammo-readout">
          <span class="hud-ammo-mag" data-el="ammoMag">32</span>
          <span class="hud-ammo-sep" data-el="ammoSep">/</span>
          <span class="hud-ammo-reserve" data-el="ammoReserve">128</span>
        </div>
      </div>
      <div class="hud-reload-track" data-el="reloadTrack">
        <div class="hud-reload-fill" data-el="reloadFill"></div>
      </div>
      <div class="hud-weapon-footer">
        <span data-el="weaponName">MA5-RV BURST</span>
        <span data-el="weaponStatus">READY</span>
      </div>
      <div class="hud-grenade-row">
        <span>[G] GRENADES</span>
        <strong data-el="grenadeCount">2 / 8</strong>
      </div>
    </div>

    <!-- Start Deploy Banner -->
    <div class="hud-overlay is-visible" data-el="startOverlay">
      <div class="hud-banner">
        <div class="hud-banner-kicker">RINGWORLD VANGUARD // SECTOR 04</div>
        <h1 class="hud-banner-title">CLICK TO DEPLOY</h1>
        <p class="hud-banner-sub">
          Activate all 3 Forerunner Beacons to unlock the Central Monolith Gate. Drive the 3-seater Warthog, loot grenades across the valley &amp; inside the East Cliff Alien Base, and seal the blast door behind you.
        </p>
        <div class="hud-controls-grid">
          <span><strong>WASD</strong> Move/Drive · <strong>SHIFT</strong> Sprint</span>
          <span><strong>MOUSE</strong> Aim · <strong>LMB</strong> Fire / Overcharge / Slash</span>
          <span><strong>1 / 2 / 3</strong> Rifle / Plasma / Flame Sword</span>
          <span><strong>G / Q</strong> Throw Grenade · <strong>R</strong> Reload</span>
          <span><strong>E</strong> Loot / Door / Warthog / Beacon</span>
          <span><strong>RMB</strong> Zoom ADS · <strong>SPACE</strong> Jump/Drift</span>
        </div>
        <button type="button" class="hud-action-btn" data-el="deployBtn">CLICK TO DEPLOY</button>
      </div>
    </div>

    <!-- Respawn Overlay -->
    <div class="hud-overlay" data-el="respawnOverlay">
      <div class="hud-banner is-amber">
        <div class="hud-banner-kicker">ARMOR INTEGRITY CRITICAL</div>
        <h1 class="hud-banner-title">SPARTAN DOWN</h1>
        <p class="hud-banner-sub">Neural link severed. Ready for immediate orbital reinsertion at rally point.</p>
        <button type="button" class="hud-action-btn" data-el="respawnBtn">[SPACE] REDEPLOY</button>
      </div>
    </div>

    <!-- Mission Complete Overlay -->
    <div class="hud-overlay" data-el="victoryOverlay">
      <div class="hud-banner">
        <div class="hud-banner-kicker">CLAUDE &amp; GEMINI // MISSION COMMENDATION</div>
        <h1 class="hud-banner-title">RINGWORLD LIBERATED</h1>
        <p class="hud-banner-sub">
          Congratulations, Spartan! All 6 Forerunner Beacons are online, Caldera, Cryo Spire, and Void Citadel are cleared, and the Mothership AI crew salutes your victory.
        </p>
        <button type="button" class="hud-action-btn" data-el="playAgainBtn">PLAY AGAIN</button>
      </div>
    </div>
  `,i.appendChild(o);const a=V=>o.querySelector(`[data-el="${V}"]`),r={vignette:a("vignette"),cryoVignette:a("cryoVignette"),warpFlash:a("warpFlash"),warpLabel:a("warpLabel"),vitals:a("vitals"),shieldLabel:a("shieldLabel"),shieldPct:a("shieldPct"),shieldSegs:a("shieldSegs"),healthSegs:a("healthSegs"),objectivesBox:a("objectivesBox"),zoneBadge:a("zoneBadge"),objKicker:a("objKicker"),objTitle:a("objTitle"),objPips:a("objPips"),portalPills:a("portalPills"),objTargetLabel:a("objTargetLabel"),objTargetDist:a("objTargetDist"),robotDialog:a("robotDialog"),robotSpeaker:a("robotSpeaker"),robotRole:a("robotRole"),robotText:a("robotText"),reticleWrap:a("reticleWrap"),plasmaRing:a("plasmaRing"),hitmarker:a("hitmarker"),interactPrompt:a("interactPrompt"),interactText:a("interactText"),interactBar:a("interactBar"),interactBarFill:a("interactBarFill"),vehicleBar:a("vehicleBar"),vehicleSpeed:a("vehicleSpeed"),toast:a("toast"),weaponPanel:a("weaponPanel"),tabRifle:a("tabRifle"),tabPlasma:a("tabPlasma"),tabSword:a("tabSword"),ammoMag:a("ammoMag"),ammoSep:a("ammoSep"),ammoReserve:a("ammoReserve"),reloadTrack:a("reloadTrack"),reloadFill:a("reloadFill"),weaponName:a("weaponName"),weaponStatus:a("weaponStatus"),grenadeCount:a("grenadeCount"),startOverlay:a("startOverlay"),deployBtn:a("deployBtn"),respawnOverlay:a("respawnOverlay"),respawnBtn:a("respawnBtn"),victoryOverlay:a("victoryOverlay"),playAgainBtn:a("playAgainBtn")},l=[];for(let V=0;V<ar;V++){const z=document.createElement("div");z.className="hud-shield-seg";const N=document.createElement("div");N.className="hud-shield-seg-fill",z.appendChild(N),r.shieldSegs.appendChild(z),l.push(N)}const c=[];for(let V=0;V<lr;V++){const z=document.createElement("div");z.className="hud-health-seg";const N=document.createElement("div");N.className="hud-health-seg-fill",z.appendChild(N),r.healthSegs.appendChild(z),c.push(N)}const d=new Map;["ALPHA","BETA","GAMMA","DELTA","EPSILON","ZETA"].forEach(V=>{const z=document.createElement("div");z.className="hud-obj-pip",z.innerHTML=`<span class="hud-obj-pip-dot"></span><span>${V}</span>`,r.objPips.appendChild(z),d.set(V,z)});const u=new Map;[{id:"caldera",short:"CALDERA"},{id:"cryo",short:"CRYO"},{id:"void",short:"VOID"}].forEach(V=>{const z=document.createElement("div");z.className="hud-portal-pill",z.textContent=`${V.short}: LOCKED`,r.portalPills.appendChild(z),u.set(V.id,z)});let m=!1,x=0,_=0,M=!1,f=!1,h=0,T=0,y=0;const p=V=>{var z,N;V&&V.stopPropagation(),m=!0,r.startOverlay.classList.remove("is-visible"),e==null||e(),ve.unlock(),(N=(z=t.cameraController)==null?void 0:z.requestPointerLock)==null||N.call(z)};r.startOverlay.addEventListener("click",p),r.deployBtn.addEventListener("click",p),r.respawnBtn.addEventListener("click",V=>{var z,N;V.stopPropagation(),ve.unlock(),n==null||n(),(N=(z=t.cameraController)==null?void 0:z.requestPointerLock)==null||N.call(z)}),r.playAgainBtn.addEventListener("click",V=>{var z,N;V.stopPropagation(),ve.unlock(),s==null||s(),(N=(z=t.cameraController)==null?void 0:z.requestPointerLock)==null||N.call(z)});function F(){x=Math.min(.45,x+.14)}function C(V=!1){_=V?.24:.14,M=V}function L(V){r.toast.textContent=V,r.toast.classList.add("is-visible"),h=2.1}function A(V){r.warpLabel.textContent=`ENTERING ${V}`,r.warpFlash.classList.add("is-visible"),T=1.25}function S({speaker:V,role:z,accent:N,text:O}){r.robotSpeaker.textContent=V,r.robotRole.textContent=z,r.robotText.textContent=O,r.robotDialog.style.borderColor=N||"#00e5ff",r.robotSpeaker.style.color=N||"#00e5ff",r.robotDialog.classList.add("is-visible"),y=6.5}function w(){y=0,r.robotDialog.classList.remove("is-visible")}function D(V,{combatState:z,objectivesState:N,weaponState:O,vehicleState:q,grenadeState:ot,nearbyGrenade:I,doorPrompt:g,customPrompt:E,zoneInfo:P,cryoSlowed:nt,isADS:H}){var Tt;const G=!!(P!=null&&P.isCutscene);o.classList.toggle("is-cutscene",G),o.classList.toggle("is-victory",!!(P!=null&&P.missionComplete)),x=Math.max(0,x-V*1.45);const ut=(H?.76:1)+x;r.reticleWrap.style.transform=`translate(-50%, -50%) scale(${ut.toFixed(3)})`,h>0&&(h=Math.max(0,h-V),h<=0&&r.toast.classList.remove("is-visible")),T>0&&(T=Math.max(0,T-V),T<=0&&r.warpFlash.classList.remove("is-visible")),y>0&&(y=Math.max(0,y-V),y<=0&&r.robotDialog.classList.remove("is-visible")),r.cryoVignette.style.opacity=nt?"0.68":"0";const j=(O==null?void 0:O.activeWeapon)==="plasma_pistol",Q=(O==null?void 0:O.activeWeapon)==="flame_sword",ft=Math.max(0,Math.min(1,(O==null?void 0:O.plasmaCharge)??0));r.reticleWrap.classList.toggle("is-plasma",j),r.reticleWrap.classList.toggle("is-sword",Q),r.reticleWrap.classList.toggle("is-lunge",Q&&!!(O!=null&&O.swordTargetInRange)),r.plasmaRing.style.opacity=j&&ft>.04?(.3+ft*.7).toFixed(2):"0",r.plasmaRing.style.transform=`scale(${(.75+ft*.55).toFixed(2)})`,r.plasmaRing.classList.toggle("is-overcharged",!!(O!=null&&O.isOvercharged)),_>0?(_=Math.max(0,_-V),r.hitmarker.classList.add("is-visible"),r.hitmarker.classList.toggle("is-kill",M)):r.hitmarker.classList.remove("is-visible","is-kill");const pt=Math.max(z.damageFlash*.85,z.isDead?.55:0);r.vignette.style.opacity=pt.toFixed(2);const Nt=Math.max(0,Math.min(1,z.shield/z.maxShield)),zt=Math.max(0,Math.min(1,z.health/z.maxHealth));r.shieldPct.textContent=`${Math.round(Nt*100)}%`,r.vitals.classList.toggle("is-recharging",z.isRecharging),r.vitals.classList.toggle("is-depleted",z.shield<=0&&!z.isRecharging),r.shieldLabel.textContent=z.isRecharging?"RECHARGING":z.shield<=0?"SHIELD DEPLETED":"ENERGY SHIELD",l.forEach((R,v)=>{const W=v/ar,at=(v+1)/ar,dt=Math.max(0,Math.min(1,(Nt-W)/(at-W)));R.style.transform=`scaleX(${dt.toFixed(3)})`});const te=zt<.35;c.forEach((R,v)=>{const W=v/lr,at=(v+1)/lr,dt=Math.max(0,Math.min(1,(zt-W)/(at-W)));R.style.transform=`scaleX(${dt.toFixed(3)})`,R.classList.toggle("is-low",te)});const $=(P==null?void 0:P.id)||"valley";r.zoneBadge.textContent=(P==null?void 0:P.name)||"RINGWORLD VALLEY";const ie=$==="valley";if(r.objPips.style.display=ie?"grid":"none",r.portalPills.style.display=ie?"flex":"none",$==="mothership")r.objectivesBox.classList.add("is-unlocked"),P!=null&&P.missionComplete||P!=null&&P.finaleActive?(r.objKicker.textContent="MISSION COMPLETE",r.objTitle.textContent="CLAUDE & GEMINI COMMENDATION",r.objTargetLabel.textContent="AI BRIDGE CREW",r.objTargetDist.textContent="VICTORY"):(r.objKicker.textContent="ORBITAL COMMAND",r.objTitle.textContent="EXPLORE MOTHERSHIP",r.objTargetLabel.textContent="AI CREW: CLAUDE & GEMINI",r.objTargetDist.textContent="SOUTH PAD -> VALLEY");else if(ie){const R=N.activeBeacons,v=N.totalBeacons;r.objectivesBox.classList.toggle("is-unlocked",(N.unlockedPortalsCount||0)>0),r.objKicker.textContent=P!=null&&P.allTasksFinished?"ALL TASKS COMPLETE":(N.unlockedPortalsCount||0)>0?"PORTAL NETWORK ONLINE":"MISSION DIRECTIVE",r.objTitle.textContent=P!=null&&P.allTasksFinished?"ENTER ANY PORTAL TO MOTHERSHIP":`ACTIVATE BEACONS (${R} / ${v})`,N.nearestObjective&&(r.objTargetLabel.textContent=`NEAREST: ${N.nearestObjective.label}`,r.objTargetDist.textContent=`${Math.round(N.nearestObjective.distance)}m`),N.beacons.forEach(W=>{const at=d.get(W.label);at&&at.classList.toggle("is-active",W.active)}),(N.portals||[]).forEach(W=>{const at=u.get(W.id);if(at){at.classList.toggle("is-open",W.unlocked);const dt=W.id.toUpperCase();at.textContent=`${dt}: ${W.unlocked?"OPEN":"LOCKED"}`}})}else{const R=(P==null?void 0:P.enemyAlive)??0,v=(P==null?void 0:P.enemyTotal)??0;r.objectivesBox.classList.toggle("is-unlocked",R===0),r.objKicker.textContent="BATTLEFIELD SECTOR",r.objTitle.textContent=R===0?P!=null&&P.allTasksFinished?"ALL TASKS COMPLETE — VISIT MOTHERSHIP":"EXTRACTION PORTAL ONLINE":`ELIMINATE HOSTILES (${v-R} / ${v})`,r.objTargetLabel.textContent=R===0?"NORTH PORTAL":"HOSTILES ACTIVE",r.objTargetDist.textContent=R===0?"MOTHERSHIP":`${R} LEFT`}const Zt=N.nearbyBeacon;if(Zt&&!z.isDead&&!N.missionComplete){r.interactPrompt.classList.add("is-visible"),r.interactText.innerHTML=`<span class="hud-interact-key">E</span>ACTIVATE BEACON ${Zt.label}`;const R=Zt.holdProgress>.02;r.interactBar.classList.toggle("is-active",R),r.interactBarFill.style.width=`${Math.round(Zt.holdProgress*100)}%`}else if(E&&!z.isDead&&!N.missionComplete)r.interactPrompt.classList.add("is-visible"),r.interactText.innerHTML=`<span class="hud-interact-key">E</span>${E}`,r.interactBar.classList.remove("is-active");else if(I&&!z.isDead&&!N.missionComplete)r.interactPrompt.classList.add("is-visible"),r.interactText.innerHTML=`<span class="hud-interact-key">E</span>LOOT GRENADES (+${I.amount})`,r.interactBar.classList.remove("is-active");else if(g&&!z.isDead&&!N.missionComplete){r.interactPrompt.classList.add("is-visible");const R=g.closed?"OPEN ALIEN BASE DOOR":"CLOSE ALIEN BASE DOOR";r.interactText.innerHTML=`<span class="hud-interact-key">E</span>${R}`,r.interactBar.classList.remove("is-active")}else q!=null&&q.canEnter&&!q.occupied&&!z.isDead&&!N.missionComplete?(r.interactPrompt.classList.add("is-visible"),r.interactText.innerHTML='<span class="hud-interact-key">E</span>DRIVE M12 WARTHOG',r.interactBar.classList.remove("is-active")):r.interactPrompt.classList.remove("is-visible");const Xt=!!(q!=null&&q.occupied)&&!z.isDead;if(r.vehicleBar.classList.toggle("is-visible",Xt),Xt&&(r.vehicleSpeed.textContent=String(q.speedKmh??0)),ot&&(r.grenadeCount.textContent=`${ot.count} / ${ot.max}`),r.weaponPanel.classList.toggle("is-plasma",j),r.weaponPanel.classList.toggle("is-sword",Q),r.tabRifle.classList.toggle("is-active",!j&&!Q),r.tabPlasma.classList.toggle("is-active",j),r.tabSword.classList.toggle("is-active",Q),Q)r.ammoMag.textContent="∞",r.ammoMag.classList.remove("is-low"),r.ammoSep.textContent="",r.ammoReserve.textContent="FIRE",r.weaponName.textContent="SOLAR FLAME SWORD",r.reloadTrack.classList.remove("is-reloading"),r.weaponStatus.textContent=O!=null&&O.swordTargetInRange?"LUNGE READY":"IGNITED · SLASH";else if(j){const R=Math.round((O==null?void 0:O.plasmaBattery)??100),v=!!(O!=null&&O.isOvercharged);r.ammoMag.textContent=String(R),r.ammoMag.classList.toggle("is-low",R<=20),r.ammoSep.textContent="",r.ammoReserve.textContent="%",r.weaponName.textContent="TYPE-25 PLASMA PISTOL",r.reloadTrack.classList.toggle("is-reloading",ft>.02),r.reloadFill.style.width=`${Math.round(ft*100)}%`,r.weaponStatus.textContent=v?"OVERCHARGED · RELEASE":ft>.02?"CHARGING TRACKER":R<18?"LOW CHARGE":"HOLD LMB TO TRACK"}else{const R=(O==null?void 0:O.ammoInMag)??(O==null?void 0:O.ammo)??(O==null?void 0:O.mag)??(O==null?void 0:O.magazine)??(O==null?void 0:O.currentAmmo)??32,v=(O==null?void 0:O.reserveAmmo)??(O==null?void 0:O.reserve)??128,W=!!((O==null?void 0:O.isReloading)??(O==null?void 0:O.reloading)),at=Math.max(0,Math.min(1,(O==null?void 0:O.reloadProgress)??0));r.ammoMag.textContent=String(R),r.ammoMag.classList.toggle("is-low",R<=8),r.ammoSep.textContent="/",r.ammoReserve.textContent=String(v),r.weaponName.textContent="MA5-RV BURST",r.reloadTrack.classList.toggle("is-reloading",W),r.reloadFill.style.width=`${Math.round(at*100)}%`,r.weaponStatus.textContent=W?"RELOADING":R===0?"EMPTY":"READY"}m||r.startOverlay.classList.add("is-visible");const St=!!(N.missionComplete||P!=null&&P.missionComplete);r.respawnOverlay.classList.toggle("is-visible",z.isDead&&!St);const Vt=St;r.victoryOverlay.classList.toggle("is-visible",Vt),Vt&&!f&&typeof document<"u"&&document.pointerLockElement&&((Tt=document.exitPointerLock)==null||Tt.call(document)),f=Vt}return{triggerRecoilBloom:F,triggerHitmarker:C,showToast:L,triggerWarpFlash:A,showRobotDialog:S,hideRobotDialog:w,update:D}}const H0=25,V0=110;function k0(i,t){var N,O,q,ot;const e=E0(i),n=b0(i),s=I0(i,(I,g)=>{var P,nt;e.takeDamage(I);const E=e.getState();g!=null&&g.cryoSlow&&!E.invulnerable&&!E.isDead&&((nt=(P=i.player).applyCryoSlow)==null||nt.call(P,2.2))});let o=null,a=!1,r=0,l=0,c=0,d=!1;const u=B0(i,{onEnemyBlast:(I,g,E)=>{const P=s.applyBlastDamage(I,g,E);P.hit&&(ve.playHitmarker(P.killed),o==null||o.triggerHitmarker(P.killed))},onLootToast:I=>{var g;(g=o==null?void 0:o.showToast)==null||g.call(o,I)}});(O=(N=i.weapon)==null?void 0:N.setEnemyLockTargetsProvider)==null||O.call(N,()=>s.getAliveTargetCenters());let m=((ot=(q=i.weapon)==null?void 0:q.getState)==null?void 0:ot.call(q))||{activeWeapon:"rifle",ammoInMag:32,magSize:32,reserveAmmo:128,plasmaBattery:100,plasmaCharge:0,isOvercharged:!1,swordTargetInRange:!1,isReloading:!1,reloadProgress:0};const x=()=>{a=!0,e.setInvulnerable(!1)},_=()=>{var I,g;if(e.getState().isDead){const E=((g=(I=i.zoneManager)==null?void 0:I.getActiveZoneId)==null?void 0:g.call(I))||"valley";e.respawn(),E!=="valley"&&i.zoneManager.switchZone(E)}},f=G0(t,i,{onDeploy:x,onRespawn:_,onPlayAgain:()=>{var I,g,E,P,nt,H,G,J,ut,j;l=0,c=0,d=!1,(P=(E=(g=(I=i.zoneManager)==null?void 0:I.getZoneById)==null?void 0:g.call(I,"mothership"))==null?void 0:E.setCelebrationMode)==null||P.call(E,!1),e.respawn(),(H=(nt=i.zoneManager)==null?void 0:nt.switchZone)==null||H.call(nt,"valley"),(J=(G=i.vehicle)==null?void 0:G.resetToSpawn)==null||J.call(G),(j=(ut=i.sanctumDoorController)==null?void 0:ut.reset)==null||j.call(ut),n.resetAll(),s.resetAll(),u.resetAll()}});o=f;function h(I){const g=I.activeBeacons>=I.totalBeacons,E=["caldera","cryo","void"].every(P=>s.getZoneEnemyCounts(P).alive===0);return g&&E}function T(I){var E,P,nt;const g=(I==null?void 0:I.id)||"valley";if(r=1.6,s.setActiveZone(g),n.setActiveZone(g),u.setActiveZone(g),g!=="outro_space"&&(ve.playPortalWarp(),(E=f.triggerWarpFlash)==null||E.call(f,(I==null?void 0:I.name)||g.toUpperCase())),(P=f.hideRobotDialog)==null||P.call(f),g==="mothership"){const H=n.getState(i.player.getPosition());h(H)&&l===0&&(l=1,c=0,(nt=I==null?void 0:I.setCelebrationMode)==null||nt.call(I,!0))}}function y(I){var H,G;const g=(G=(H=i.zoneManager)==null?void 0:H.getActiveZone)==null?void 0:G.call(H),E=(g==null?void 0:g.interactables)||[];if(!I||E.length===0)return null;let P=null,nt=1/0;for(const J of E){const ut=J.root.position,j=Math.hypot(I.x-ut.x,I.z-ut.z);j<=4.5&&j<nt&&(nt=j,P=J)}return P}function p(I){var H,G;const g=(I==null?void 0:I.weapon)||"rifle",E=(I==null?void 0:I.phase)||"fire";if(g==="flame_sword"){ve.playSwordSwing(),f.triggerRecoilBloom();const J=(I==null?void 0:I.swordHits)||[];let ut=!1,j=!1;for(const Q of J){const ft=s.applyDamage(Q.enemyId,V0,Q.point,{ignite:!0});ft.hit&&(ut=!0),ft.killed&&(j=!0)}ut&&(ve.playSwordHit(),ve.playHitmarker(j),f.triggerHitmarker(j));return}const P=g==="plasma_pistol";E==="fire"&&(P?I.overcharged?ve.playPlasmaOverchargeFire():ve.playPlasmaShot():ve.playRifleShot(),f.triggerRecoilBloom());const nt=I==null?void 0:I.enemyHit;if(nt){const J=nt.enemyId??((G=(H=nt.object)==null?void 0:H.userData)==null?void 0:G.enemyId),ut=nt.point??(I==null?void 0:I.targetPoint);if(J){const j=P?I.overcharged?20:16:H0,Q=s.applyDamage(J,j,ut,{stripShields:!!(P&&I.overcharged)});Q.hit&&(Q.shieldStripped?ve.playEmpShieldStrip():ve.playHitmarker(Q.killed),f.triggerHitmarker(Q.killed||Q.shieldStripped))}}}function F(I){I&&(m=I)}function C(){ve.playWeaponSwitch()}function L(){ve.playReload()}function A(){var g,E,P,nt;if(!a||e.getState().isDead||(E=(g=i.vehicle)==null?void 0:g.isOccupied)!=null&&E.call(g))return;const I=(nt=(P=i.cameraController)==null?void 0:P.getAimRay)==null?void 0:nt.call(P);I&&u.throwGrenade(I.origin,I.direction)}function S(){var P,nt,H,G,J,ut,j,Q,ft,pt,Nt,zt,te,$,ie,Zt;if(!a||e.getState().isDead)return;const I=((nt=(P=i.zoneManager)==null?void 0:P.getActiveZoneId)==null?void 0:nt.call(P))||"valley",g=(G=(H=i.zoneManager)==null?void 0:H.getActiveZone)==null?void 0:G.call(H);if(I==="valley"&&((ut=(J=i.vehicle)==null?void 0:J.isOccupied)!=null&&ut.call(J))){(Q=(j=i.player).setInVehicle)==null||Q.call(j,null),ve.playVehicleEnterExit();return}const E=i.player.getPosition();if(I==="mothership"){const Xt=y(E);if(Xt){const Vt=h(n.getState(E))?Xt.getCongratulationLine():Xt.getNextDialogue();ve.playRobotChirp(Xt.id==="robot-gemini"?"gemini":"claude"),(ft=f.showRobotDialog)==null||ft.call(f,{speaker:Xt.name,role:Xt.role,accent:Xt.accentHexStr,text:Vt});return}if(g!=null&&g.returnPortal&&Math.hypot(E.x-g.returnPortal.position.x,E.z-g.returnPortal.position.z)<=5.2){i.zoneManager.switchZone("valley");return}}if(g!=null&&g.extractionPortal&&r<=0&&Math.hypot(E.x-g.extractionPortal.position.x,E.z-g.extractionPortal.position.z)<=5.2){i.zoneManager.switchZone("mothership");return}if(!n.handleInteractPressed(E)&&!u.tryLootNearby(E)){if(I==="valley"&&((Nt=(pt=i.sanctumDoorController)==null?void 0:pt.canInteract)!=null&&Nt.call(pt,E))){const Xt=i.sanctumDoorController.toggle();ve.playBlastDoor(Xt),(zt=f.showToast)==null||zt.call(f,Xt?"ALIEN BASE DOOR SEALED":"ALIEN BASE DOOR OPENED");return}I==="valley"&&(($=(te=i.vehicle)==null?void 0:te.canEnter)!=null&&$.call(te,E))&&((Zt=(ie=i.player).setInVehicle)==null||Zt.call(ie,i.vehicle),ve.playVehicleEnterExit())}}function w(){_()}function D(I,g){const E=i.vehicle;if(!E||g!=="valley")return{occupied:!1,canEnter:!1,speedKmh:0,speedRatio:0,distance:999};const P=!!E.isOccupied(),nt=E.getSpeed();return{occupied:P,canEnter:E.canEnter(I),speedKmh:Math.round(nt*3.6),speedRatio:Math.min(1,nt/24),distance:Number(E.getDistanceTo(I).toFixed(1))}}function V(I,g){var Zt,Xt,St,Vt,Tt,R,v,W,at,dt,lt,At,yt,Ct,Kt,Mt,Rt,$t,kt,Dt,It,Ut;r>0&&(r=Math.max(0,r-I));const E=i.player.getPosition(),P=i.player.getAimOrigin(),nt=((Xt=(Zt=i.zoneManager)==null?void 0:Zt.getActiveZoneId)==null?void 0:Xt.call(Zt))||"valley",H=(Vt=(St=i.zoneManager)==null?void 0:St.getActiveZone)==null?void 0:Vt.call(St);e.update(I);const G=e.getState(),J=!a||G.isDead;n.update(I,g,E,J);const ut=n.getState(E),j=h(ut);if(s.update(I,g,E,P,J||d),u.update(I,g,E,J||d,s.getAliveTargetCenters()),j&&!d&&!J)if(nt==="mothership"){l===0&&(l=1,c=0,(Tt=H==null?void 0:H.setCelebrationMode)==null||Tt.call(H,!0)),c+=I;const Yt=(H==null?void 0:H.interactables)||[],K=Yt.find(k=>k.id==="robot-claude"),U=Yt.find(k=>k.id==="robot-gemini");l===1&&c>=.8?(l=2,ve.playRobotChirp("claude"),ve.playGateUnlock(),K&&((R=f.showRobotDialog)==null||R.call(f,{speaker:K.name,role:K.role,accent:K.accentHexStr,text:K.getCongratulationLine()}))):l===2&&c>=4.4?(l=3,ve.playRobotChirp("gemini"),U&&((v=f.showRobotDialog)==null||v.call(f,{speaker:U.name,role:U.role,accent:U.accentHexStr,text:U.getCongratulationLine()}))):l===3&&c>=7.8&&(l=4,(W=f.hideRobotDialog)==null||W.call(f),ve.playShipDeparture(),i.zoneManager.switchZone("outro_space"))}else nt==="outro_space"&&l===4&&(((at=H==null?void 0:H.getCutsceneTime)==null?void 0:at.call(H))||0)>=5.2&&(l=5,d=!0);let Q=null;if(!J&&r<=0){if(nt==="valley"){const Yt=n.checkPortalTrigger(E);if(Yt){i.zoneManager.switchZone(Yt);return}}else if(H!=null&&H.extractionPortal){const Yt=Math.hypot(E.x-H.extractionPortal.position.x,E.z-H.extractionPortal.position.z),K=s.getZoneEnemyCounts(nt);if(Yt<=3.8&&K.alive===0){i.zoneManager.switchZone("mothership");return}Yt<=5.2&&(Q="WARP TO MOTHERSHIP")}else if(nt==="mothership"){const Yt=y(E);if(Yt)Q=`TALK TO ${Yt.name}`;else if(H!=null&&H.returnPortal){const K=Math.hypot(E.x-H.returnPortal.position.x,E.z-H.returnPortal.position.z);if(K<=3.4){i.zoneManager.switchZone("valley");return}K<=5.2&&(Q="RETURN TO RINGWORLD VALLEY")}}}(dt=i.weapon)!=null&&dt.getState&&(m=i.weapon.getState());const ft=D(E,nt);ve.updateEngineHum(ft.occupied&&!G.isDead,ft.speedRatio);const pt=nt==="valley"&&(((At=(lt=i.sanctumDoorController)==null?void 0:lt.canInteract)==null?void 0:At.call(lt,E))||!1),Nt=!!((Ct=(yt=i.sanctumDoorController)==null?void 0:yt.isClosed)!=null&&Ct.call(yt)),zt=u.getNearbyPickup(E),te=s.getZoneEnemyCounts(nt),$=((Mt=(Kt=i.zoneManager)==null?void 0:Kt.getActiveZoneId)==null?void 0:Mt.call(Kt))||nt,ie=(($t=(Rt=i.zoneManager)==null?void 0:Rt.getActiveZone)==null?void 0:$t.call(Rt))||H;f.update(I,{combatState:G,objectivesState:ut,weaponState:m,vehicleState:ft,grenadeState:u.getState(),nearbyGrenade:zt,doorPrompt:pt?{closed:Nt}:null,customPrompt:Q,zoneInfo:{id:$,name:(ie==null?void 0:ie.name)||"RINGWORLD VALLEY",subtitle:(ie==null?void 0:ie.subtitle)||"",enemyAlive:te.alive,enemyTotal:te.total,allTasksFinished:j,finaleActive:l>0&&!d,isCutscene:$==="outro_space",missionComplete:d},cryoSlowed:!!((Dt=(kt=i.player)==null?void 0:kt.isCryoSlowed)!=null&&Dt.call(kt)),isADS:((Ut=(It=i.cameraController)==null?void 0:It.isADS)==null?void 0:Ut.call(It))||!1})}function z(){var nt,H,G,J,ut,j;const I=(H=(nt=i.player)==null?void 0:nt.getPosition)==null?void 0:H.call(nt),g=((J=(G=i.zoneManager)==null?void 0:G.getActiveZoneId)==null?void 0:J.call(G))||"valley",E=(j=(ut=i.zoneManager)==null?void 0:ut.getActiveZone)==null?void 0:j.call(ut),P=n.getState(I);return{deployed:a,allTasksFinished:h(P),missionComplete:d,finaleStage:l,zone:{id:g,name:(E==null?void 0:E.name)||"RINGWORLD VALLEY"},combat:e.getState(),objectives:P,enemies:s.getState(),vehicle:D(I,g),grenades:u.getState()}}return{onPlayerFire:p,onWeaponStateChange:F,onWeaponSwitch:C,onReloadStart:L,onThrowGrenadePressed:A,onZoneChange:T,onInteractPressed:S,onRespawnPressed:w,update:V,getState:z}}const W0=document.getElementById("game-container"),X0=document.getElementById("hud-root"),Wn={current:null},Ye=S0(W0,{onPlayerFire:i=>{var t,e;return(e=(t=Wn.current)==null?void 0:t.onPlayerFire)==null?void 0:e.call(t,i)},onWeaponStateChange:i=>{var t,e;return(e=(t=Wn.current)==null?void 0:t.onWeaponStateChange)==null?void 0:e.call(t,i)},onWeaponSwitch:i=>{var t,e;return(e=(t=Wn.current)==null?void 0:t.onWeaponSwitch)==null?void 0:e.call(t,i)},onReloadStart:()=>{var i,t;return(t=(i=Wn.current)==null?void 0:i.onReloadStart)==null?void 0:t.call(i)},onInteractPressed:()=>{var i,t;return(t=(i=Wn.current)==null?void 0:i.onInteractPressed)==null?void 0:t.call(i)},onThrowGrenadePressed:()=>{var i,t;return(t=(i=Wn.current)==null?void 0:i.onThrowGrenadePressed)==null?void 0:t.call(i)},onZoneChange:i=>{var t,e;return(e=(t=Wn.current)==null?void 0:t.onZoneChange)==null?void 0:e.call(t,i)},onRespawnPressed:()=>{var i,t;return(t=(i=Wn.current)==null?void 0:i.onRespawnPressed)==null?void 0:t.call(i)}}),Es=k0(Ye,X0);Wn.current=Es;let Fl=performance.now(),cr=0;function Mc(i){requestAnimationFrame(Mc);const t=Math.min(.05,Math.max(1e-4,(i-Fl)/1e3));Fl=i,cr+=t,Es.update(t,cr),Ye.update(t,cr)}requestAnimationFrame(Mc);window.__GAME__={engine:Ye,gameplay:Es,assets:Ye.assetReport,getDebugState(){var s,o,a,r,l,c,d,u,m,x,_,M;const i=Ye.player.getPosition(),t=Ye.weapon.getState(),e=(o=(s=Ye.vehicle)==null?void 0:s.getPosition)==null?void 0:o.call(s),n=Es.getState?Es.getState():{};return{player:{x:Number(i.x.toFixed(2)),y:Number(i.y.toFixed(2)),z:Number(i.z.toFixed(2)),grounded:Ye.player.isGrounded(),inVehicle:!!((r=(a=Ye.vehicle)==null?void 0:a.isOccupied)!=null&&r.call(a)),yaw:Number(Ye.cameraController.getYaw().toFixed(3)),pitch:Number(Ye.cameraController.getPitch().toFixed(3)),ads:Ye.cameraController.isADS()},vehicle:e?{x:Number(e.x.toFixed(2)),y:Number(e.y.toFixed(2)),z:Number(e.z.toFixed(2)),speed:Number((((c=(l=Ye.vehicle).getSpeed)==null?void 0:c.call(l))||0).toFixed(2)),occupied:!!((u=(d=Ye.vehicle).isOccupied)!=null&&u.call(d))}:null,weapon:t,zone:((x=(m=Ye.zoneManager)==null?void 0:m.getActiveZoneId)==null?void 0:x.call(m))||"valley",sanctumDoorClosed:!!((M=(_=Ye.sanctumDoorController)==null?void 0:_.isClosed)!=null&&M.call(_)),assets:{loaded:[...Ye.assetReport.loaded],failed:[...Ye.assetReport.failed]},...n}}};
