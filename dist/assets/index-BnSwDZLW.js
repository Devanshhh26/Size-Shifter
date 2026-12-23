var ml=Object.defineProperty;var gl=(s,t,e)=>t in s?ml(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var b=(s,t,e)=>gl(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=e(n);fetch(n.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yr="170",vl=0,_a=1,_l=2,Ao=1,Co=2,li=3,Ti=0,Ce=1,ci=2,Ei=0,cn=1,Ma=2,Sa=3,xa=4,Ml=5,Fi=100,Sl=101,xl=102,yl=103,El=104,bl=200,Tl=201,wl=202,Al=203,ar=204,or=205,Cl=206,Rl=207,Ll=208,Pl=209,Dl=210,Il=211,Nl=212,Ul=213,Ol=214,lr=0,cr=1,hr=2,fn=3,ur=4,dr=5,fr=6,pr=7,Ro=0,Fl=1,Bl=2,bi=0,zl=1,kl=2,Gl=3,Lo=4,Hl=5,Vl=6,Wl=7,Po=300,pn=301,mn=302,mr=303,gr=304,bs=306,Gi=1e3,zi=1001,vr=1002,Ye=1003,Xl=1004,Xn=1005,Je=1006,Cs=1007,ki=1008,fi=1009,Do=1010,Io=1011,On=1012,Zr=1013,Hi=1014,hi=1015,zn=1016,Kr=1017,$r=1018,gn=1020,No=35902,Uo=1021,Oo=1022,qe=1023,Fo=1024,Bo=1025,hn=1026,vn=1027,zo=1028,Jr=1029,ko=1030,jr=1031,Qr=1033,ms=33776,gs=33777,vs=33778,_s=33779,_r=35840,Mr=35841,Sr=35842,xr=35843,yr=36196,Er=37492,br=37496,Tr=37808,wr=37809,Ar=37810,Cr=37811,Rr=37812,Lr=37813,Pr=37814,Dr=37815,Ir=37816,Nr=37817,Ur=37818,Or=37819,Fr=37820,Br=37821,Ms=36492,zr=36494,kr=36495,Go=36283,Gr=36284,Hr=36285,Vr=36286,ql=3200,Yl=3201,Ho=0,Zl=1,yi="",Ue="srgb",Mn="srgb-linear",Ts="linear",Qt="srgb",Xi=7680,ya=519,Kl=512,$l=513,Jl=514,Vo=515,jl=516,Ql=517,tc=518,ec=519,Ea=35044,ba="300 es",ui=2e3,xs=2001;class Sn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}}const xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ta=1234567;const Dn=Math.PI/180,Fn=180/Math.PI;function xn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xe[s&255]+xe[s>>8&255]+xe[s>>16&255]+xe[s>>24&255]+"-"+xe[t&255]+xe[t>>8&255]+"-"+xe[t>>16&15|64]+xe[t>>24&255]+"-"+xe[e&63|128]+xe[e>>8&255]+"-"+xe[e>>16&255]+xe[e>>24&255]+xe[i&255]+xe[i>>8&255]+xe[i>>16&255]+xe[i>>24&255]).toLowerCase()}function _e(s,t,e){return Math.max(t,Math.min(e,s))}function ta(s,t){return(s%t+t)%t}function ic(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function nc(s,t,e){return s!==t?(e-s)/(t-s):0}function In(s,t,e){return(1-e)*s+e*t}function sc(s,t,e,i){return In(s,t,1-Math.exp(-e*i))}function rc(s,t=1){return t-Math.abs(ta(s,t*2)-t)}function ac(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function oc(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function lc(s,t){return s+Math.floor(Math.random()*(t-s+1))}function cc(s,t){return s+Math.random()*(t-s)}function hc(s){return s*(.5-Math.random())}function uc(s){s!==void 0&&(Ta=s);let t=Ta+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dc(s){return s*Dn}function fc(s){return s*Fn}function pc(s){return(s&s-1)===0&&s!==0}function mc(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function gc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function vc(s,t,e,i,n){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),p=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(n){case"XYX":s.set(o*h,l*u,l*p,o*c);break;case"YZY":s.set(l*p,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*p,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function on(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function be(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const _c={DEG2RAD:Dn,RAD2DEG:Fn,generateUUID:xn,clamp:_e,euclideanModulo:ta,mapLinear:ic,inverseLerp:nc,lerp:In,damp:sc,pingpong:rc,smoothstep:ac,smootherstep:oc,randInt:lc,randFloat:cc,randFloatSpread:hc,seededRandom:uc,degToRad:dc,radToDeg:fc,isPowerOfTwo:pc,ceilPowerOfTwo:mc,floorPowerOfTwo:gc,setQuaternionFromProperEuler:vc,normalize:be,denormalize:on};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,i,n,r,a,o,l,c){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],f=i[5],g=i[8],v=n[0],m=n[3],d=n[6],y=n[1],T=n[4],x=n[7],O=n[2],A=n[5],C=n[8];return r[0]=a*v+o*y+l*O,r[3]=a*m+o*T+l*A,r[6]=a*d+o*x+l*C,r[1]=c*v+h*y+u*O,r[4]=c*m+h*T+u*A,r[7]=c*d+h*x+u*C,r[2]=p*v+f*y+g*O,r[5]=p*m+f*T+g*A,r[8]=p*d+f*x+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*r,f=c*r-a*l,g=e*u+i*p+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*a)*v,t[3]=p*v,t[4]=(h*e-n*l)*v,t[5]=(n*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Rs.makeScale(t,e)),this}rotate(t){return this.premultiply(Rs.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Rs=new Ot;function Wo(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ys(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Mc(){const s=ys("canvas");return s.style.display="block",s}const wa={};function Ln(s){s in wa||(wa[s]=!0,console.warn(s))}function Sc(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function xc(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function yc(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Yt={enabled:!0,workingColorSpace:Mn,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Qt&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Qt&&(s.r=un(s.r),s.g=un(s.g),s.b=un(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?Ts:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function di(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function un(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Aa=[.64,.33,.3,.6,.15,.06],Ca=[.2126,.7152,.0722],Ra=[.3127,.329],La=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pa=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[Mn]:{primaries:Aa,whitePoint:Ra,transfer:Ts,toXYZ:La,fromXYZ:Pa,luminanceCoefficients:Ca,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:Aa,whitePoint:Ra,transfer:Qt,toXYZ:La,fromXYZ:Pa,luminanceCoefficients:Ca,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}});let qi;class Ec{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qi===void 0&&(qi=ys("canvas")),qi.width=t.width,qi.height=t.height;const i=qi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=qi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ys("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(di(e[i]/255)*255):e[i]=di(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let bc=0;class Xo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bc++}),this.uuid=xn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Ls(n[a].image)):r.push(Ls(n[a]))}else r=Ls(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function Ls(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ec.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Tc=0;class we extends Sn{constructor(t=we.DEFAULT_IMAGE,e=we.DEFAULT_MAPPING,i=zi,n=zi,r=Je,a=ki,o=qe,l=fi,c=we.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tc++}),this.uuid=xn(),this.name="",this.source=new Xo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Po)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gi:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case vr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gi:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case vr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}we.DEFAULT_IMAGE=null;we.DEFAULT_MAPPING=Po;we.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,i=0,n=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r;const l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,x=(f+1)/2,O=(d+1)/2,A=(h+p)/4,C=(u+v)/4,D=(g+m)/4;return T>x&&T>O?T<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(T),n=A/i,r=C/i):x>O?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=A/n,r=D/n):O<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(O),i=C/r,n=D/r),this.set(i,n,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(p-h)/y,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wc extends Sn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new we(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Xo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vi extends wc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class qo extends we{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ac extends we{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kn{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3];const p=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==p||c!==f||h!==g){let m=1-o;const d=l*p+c*f+h*g+u*v,y=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){const O=Math.sqrt(T),A=Math.atan2(O,d*y);m=Math.sin(m*A)/O,o=Math.sin(o*A)/O}const x=o*y;if(l=l*m+p*x,c=c*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-o){const O=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=O,c*=O,h*=O,u*=O}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],p=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*p,t[e+1]=l*g+h*p+c*u-o*f,t[e+2]=c*g+h*f+o*p-l*u,t[e+3]=h*g-o*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),p=l(i/2),f=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"YZX":this._x=p*h*u+c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u-p*f*g;break;case"XZY":this._x=p*h*u-c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=i+o+u;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*u+this._w*p,this._x=i*u+this._x*p,this._y=n*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,i=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Da.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Da.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ps.copy(this).projectOnVector(t),this.sub(Ps)}reflect(t){return this.sub(Ps.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ps=new L,Da=new kn;class Gn{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ge.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ge.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ge.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ge):Ge.fromBufferAttribute(r,a),Ge.applyMatrix4(t.matrixWorld),this.expandByPoint(Ge);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qn.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qn.copy(i.boundingBox)),qn.applyMatrix4(t.matrixWorld),this.union(qn)}const n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ge),Ge.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Tn),Yn.subVectors(this.max,Tn),Yi.subVectors(t.a,Tn),Zi.subVectors(t.b,Tn),Ki.subVectors(t.c,Tn),gi.subVectors(Zi,Yi),vi.subVectors(Ki,Zi),Ci.subVectors(Yi,Ki);let e=[0,-gi.z,gi.y,0,-vi.z,vi.y,0,-Ci.z,Ci.y,gi.z,0,-gi.x,vi.z,0,-vi.x,Ci.z,0,-Ci.x,-gi.y,gi.x,0,-vi.y,vi.x,0,-Ci.y,Ci.x,0];return!Ds(e,Yi,Zi,Ki,Yn)||(e=[1,0,0,0,1,0,0,0,1],!Ds(e,Yi,Zi,Ki,Yn))?!1:(Zn.crossVectors(gi,vi),e=[Zn.x,Zn.y,Zn.z],Ds(e,Yi,Zi,Ki,Yn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ge).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ge).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ni=[new L,new L,new L,new L,new L,new L,new L,new L],Ge=new L,qn=new Gn,Yi=new L,Zi=new L,Ki=new L,gi=new L,vi=new L,Ci=new L,Tn=new L,Yn=new L,Zn=new L,Ri=new L;function Ds(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Ri.fromArray(s,r);const o=n.x*Math.abs(Ri.x)+n.y*Math.abs(Ri.y)+n.z*Math.abs(Ri.z),l=t.dot(Ri),c=e.dot(Ri),h=i.dot(Ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Cc=new Gn,wn=new L,Is=new L;class ea{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Cc.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wn.subVectors(t,this.center);const e=wn.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(wn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Is.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wn.copy(t.center).add(Is)),this.expandByPoint(wn.copy(t.center).sub(Is))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const si=new L,Ns=new L,Kn=new L,_i=new L,Us=new L,$n=new L,Os=new L;class Rc{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ns.copy(t).add(e).multiplyScalar(.5),Kn.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(Ns);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Kn),o=_i.dot(this.direction),l=-_i.dot(Kn),c=_i.lengthSq(),h=Math.abs(1-a*a);let u,p,f,g;if(h>0)if(u=a*l-o,p=a*o-l,g=r*h,u>=0)if(p>=-g)if(p<=g){const v=1/h;u*=v,p*=v,f=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ns).addScaledVector(Kn,p),f}intersectSphere(t,e){si.subVectors(t.center,this.origin);const i=si.dot(this.direction),n=si.dot(si)-i*i,r=t.radius*t.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,n=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,n=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,i,n,r){Us.subVectors(e,t),$n.subVectors(i,t),Os.crossVectors(Us,$n);let a=this.direction.dot(Os),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;_i.subVectors(this.origin,t);const l=o*this.direction.dot($n.crossVectors(_i,$n));if(l<0)return null;const c=o*this.direction.dot(Us.cross(_i));if(c<0||l+c>a)return null;const h=-o*_i.dot(Os);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ae{constructor(t,e,i,n,r,a,o,l,c,h,u,p,f,g,v,m){ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,p,f,g,v,m)}set(t,e,i,n,r,a,o,l,c,h,u,p,f,g,v,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=n,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/$i.setFromMatrixColumn(t,0).length(),r=1/$i.setFromMatrixColumn(t,1).length(),a=1/$i.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const p=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=p-v*c,e[9]=-o*l,e[2]=v-p*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const p=l*h,f=l*u,g=c*h,v=c*u;e[0]=p+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=v+p*o,e[10]=a*l}else if(t.order==="ZXY"){const p=l*h,f=l*u,g=c*h,v=c*u;e[0]=p-v*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=v-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const p=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=p*c+v,e[1]=l*u,e[5]=v*c+p,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const p=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-p*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=p-v*u}else if(t.order==="XZY"){const p=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+v,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lc,t,Pc)}lookAt(t,e,i){const n=this.elements;return Le.subVectors(t,e),Le.lengthSq()===0&&(Le.z=1),Le.normalize(),Mi.crossVectors(i,Le),Mi.lengthSq()===0&&(Math.abs(i.z)===1?Le.x+=1e-4:Le.z+=1e-4,Le.normalize(),Mi.crossVectors(i,Le)),Mi.normalize(),Jn.crossVectors(Le,Mi),n[0]=Mi.x,n[4]=Jn.x,n[8]=Le.x,n[1]=Mi.y,n[5]=Jn.y,n[9]=Le.y,n[2]=Mi.z,n[6]=Jn.z,n[10]=Le.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],f=i[13],g=i[2],v=i[6],m=i[10],d=i[14],y=i[3],T=i[7],x=i[11],O=i[15],A=n[0],C=n[4],D=n[8],E=n[12],S=n[1],R=n[5],G=n[9],B=n[13],q=n[2],K=n[6],X=n[10],j=n[14],H=n[3],nt=n[7],ht=n[11],xt=n[15];return r[0]=a*A+o*S+l*q+c*H,r[4]=a*C+o*R+l*K+c*nt,r[8]=a*D+o*G+l*X+c*ht,r[12]=a*E+o*B+l*j+c*xt,r[1]=h*A+u*S+p*q+f*H,r[5]=h*C+u*R+p*K+f*nt,r[9]=h*D+u*G+p*X+f*ht,r[13]=h*E+u*B+p*j+f*xt,r[2]=g*A+v*S+m*q+d*H,r[6]=g*C+v*R+m*K+d*nt,r[10]=g*D+v*G+m*X+d*ht,r[14]=g*E+v*B+m*j+d*xt,r[3]=y*A+T*S+x*q+O*H,r[7]=y*C+T*R+x*K+O*nt,r[11]=y*D+T*G+x*X+O*ht,r[15]=y*E+T*B+x*j+O*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+r*l*u-n*c*u-r*o*p+i*c*p+n*o*f-i*l*f)+v*(+e*l*f-e*c*p+r*a*p-n*a*f+n*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+d*(-n*o*h-e*l*u+e*o*p+n*a*u-i*a*p+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],g=t[12],v=t[13],m=t[14],d=t[15],y=u*m*c-v*p*c+v*l*f-o*m*f-u*l*d+o*p*d,T=g*p*c-h*m*c-g*l*f+a*m*f+h*l*d-a*p*d,x=h*v*c-g*u*c+g*o*f-a*v*f-h*o*d+a*u*d,O=g*u*l-h*v*l-g*o*p+a*v*p+h*o*m-a*u*m,A=e*y+i*T+n*x+r*O;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=y*C,t[1]=(v*p*r-u*m*r-v*n*f+i*m*f+u*n*d-i*p*d)*C,t[2]=(o*m*r-v*l*r+v*n*c-i*m*c-o*n*d+i*l*d)*C,t[3]=(u*l*r-o*p*r-u*n*c+i*p*c+o*n*f-i*l*f)*C,t[4]=T*C,t[5]=(h*m*r-g*p*r+g*n*f-e*m*f-h*n*d+e*p*d)*C,t[6]=(g*l*r-a*m*r-g*n*c+e*m*c+a*n*d-e*l*d)*C,t[7]=(a*p*r-h*l*r+h*n*c-e*p*c-a*n*f+e*l*f)*C,t[8]=x*C,t[9]=(g*u*r-h*v*r-g*i*f+e*v*f+h*i*d-e*u*d)*C,t[10]=(a*v*r-g*o*r+g*i*c-e*v*c-a*i*d+e*o*d)*C,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*C,t[12]=O*C,t[13]=(h*v*n-g*u*n+g*i*p-e*v*p-h*i*m+e*u*m)*C,t[14]=(g*o*n-a*v*n-g*i*l+e*v*l+a*i*m-e*o*m)*C,t[15]=(a*u*n-h*o*n+h*i*l-e*u*l-a*i*p+e*o*p)*C,this}scale(t){const e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,p=r*c,f=r*h,g=r*u,v=a*h,m=a*u,d=o*u,y=l*c,T=l*h,x=l*u,O=i.x,A=i.y,C=i.z;return n[0]=(1-(v+d))*O,n[1]=(f+x)*O,n[2]=(g-T)*O,n[3]=0,n[4]=(f-x)*A,n[5]=(1-(p+d))*A,n[6]=(m+y)*A,n[7]=0,n[8]=(g+T)*C,n[9]=(m-y)*C,n[10]=(1-(p+v))*C,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let r=$i.set(n[0],n[1],n[2]).length();const a=$i.set(n[4],n[5],n[6]).length(),o=$i.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],He.copy(this);const c=1/r,h=1/a,u=1/o;return He.elements[0]*=c,He.elements[1]*=c,He.elements[2]*=c,He.elements[4]*=h,He.elements[5]*=h,He.elements[6]*=h,He.elements[8]*=u,He.elements[9]*=u,He.elements[10]*=u,e.setFromRotationMatrix(He),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=ui){const l=this.elements,c=2*r/(e-t),h=2*r/(i-n),u=(e+t)/(e-t),p=(i+n)/(i-n);let f,g;if(o===ui)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===xs)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=ui){const l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(a-r),p=(e+t)*c,f=(i+n)*h;let g,v;if(o===ui)g=(a+r)*u,v=-2*u;else if(o===xs)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const $i=new L,He=new ae,Lc=new L(0,0,0),Pc=new L(1,1,1),Mi=new L,Jn=new L,Le=new L,Ia=new ae,Na=new kn;class Qe{constructor(t=0,e=0,i=0,n=Qe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],p=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ia.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ia,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Na.setFromEuler(this),this.setFromQuaternion(Na,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qe.DEFAULT_ORDER="XYZ";class Yo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Dc=0;const Ua=new L,Ji=new kn,ri=new ae,jn=new L,An=new L,Ic=new L,Nc=new kn,Oa=new L(1,0,0),Fa=new L(0,1,0),Ba=new L(0,0,1),za={type:"added"},Uc={type:"removed"},ji={type:"childadded",child:null},Fs={type:"childremoved",child:null};class Me extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dc++}),this.uuid=xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new L,e=new Qe,i=new kn,n=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ae},normalMatrix:{value:new Ot}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(Oa,t)}rotateY(t){return this.rotateOnAxis(Fa,t)}rotateZ(t){return this.rotateOnAxis(Ba,t)}translateOnAxis(t,e){return Ua.copy(t).applyQuaternion(this.quaternion),this.position.add(Ua.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oa,t)}translateY(t){return this.translateOnAxis(Fa,t)}translateZ(t){return this.translateOnAxis(Ba,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?jn.copy(t):jn.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),An.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(An,jn,this.up):ri.lookAt(jn,An,this.up),this.quaternion.setFromRotationMatrix(ri),n&&(ri.extractRotation(n.matrixWorld),Ji.setFromRotationMatrix(ri),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(za),ji.child=t,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Uc),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(za),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(An,t,Ic),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(An,Nc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}Me.DEFAULT_UP=new L(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ve=new L,ai=new L,Bs=new L,oi=new L,Qi=new L,tn=new L,ka=new L,zs=new L,ks=new L,Gs=new L,Hs=new le,Vs=new le,Ws=new le;class Xe{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ve.subVectors(t,e),n.cross(Ve);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ve.subVectors(n,e),ai.subVectors(i,e),Bs.subVectors(t,e);const a=Ve.dot(Ve),o=Ve.dot(ai),l=Ve.dot(Bs),c=ai.dot(ai),h=ai.dot(Bs),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const p=1/u,f=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Hs.setScalar(0),Vs.setScalar(0),Ws.setScalar(0),Hs.fromBufferAttribute(t,e),Vs.fromBufferAttribute(t,i),Ws.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Hs,r.x),a.addScaledVector(Vs,r.y),a.addScaledVector(Ws,r.z),a}static isFrontFacing(t,e,i,n){return Ve.subVectors(i,e),ai.subVectors(t,e),Ve.cross(ai).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ve.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Ve.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Xe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Xe.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return Xe.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return Xe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,r=this.c;let a,o;Qi.subVectors(n,i),tn.subVectors(r,i),zs.subVectors(t,i);const l=Qi.dot(zs),c=tn.dot(zs);if(l<=0&&c<=0)return e.copy(i);ks.subVectors(t,n);const h=Qi.dot(ks),u=tn.dot(ks);if(h>=0&&u<=h)return e.copy(n);const p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Qi,a);Gs.subVectors(t,r);const f=Qi.dot(Gs),g=tn.dot(Gs);if(g>=0&&f<=g)return e.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(tn,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return ka.subVectors(r,n),o=(u-h)/(u-h+(f-g)),e.copy(n).addScaledVector(ka,o);const d=1/(m+v+p);return a=v*d,o=p*d,e.copy(i).addScaledVector(Qi,a).addScaledVector(tn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Zo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Qn={h:0,s:0,l:0};function Xs(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class kt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Yt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Yt.workingColorSpace){if(t=ta(t,1),e=_e(e,0,1),i=_e(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Xs(a,r,t+1/3),this.g=Xs(a,r,t),this.b=Xs(a,r,t-1/3)}return Yt.toWorkingColorSpace(this,n),this}setStyle(t,e=Ue){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){const i=Zo[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=un(t.r),this.g=un(t.g),this.b=un(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return Yt.fromWorkingColorSpace(ye.copy(this),t),Math.round(_e(ye.r*255,0,255))*65536+Math.round(_e(ye.g*255,0,255))*256+Math.round(_e(ye.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(ye.copy(this),e);const i=ye.r,n=ye.g,r=ye.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(ye.copy(this),e),t.r=ye.r,t.g=ye.g,t.b=ye.b,t}getStyle(t=Ue){Yt.fromWorkingColorSpace(ye.copy(this),t);const e=ye.r,i=ye.g,n=ye.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(Qn);const i=In(Si.h,Qn.h,e),n=In(Si.s,Qn.s,e),r=In(Si.l,Qn.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ye=new kt;kt.NAMES=Zo;let Oc=0;class Hn extends Sn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Oc++}),this.uuid=xn(),this.name="",this.blending=cn,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ar,this.blendDst=or,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=fn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ya,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==cn&&(i.blending=this.blending),this.side!==Ti&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ar&&(i.blendSrc=this.blendSrc),this.blendDst!==or&&(i.blendDst=this.blendDst),this.blendEquation!==Fi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ya&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class $e extends Hn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const de=new L,ts=new gt;class je{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ea,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ts.fromBufferAttribute(this,e),ts.applyMatrix3(t),this.setXY(e,ts.x,ts.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)de.fromBufferAttribute(this,e),de.applyMatrix3(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)de.fromBufferAttribute(this,e),de.applyMatrix4(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)de.fromBufferAttribute(this,e),de.applyNormalMatrix(t),this.setXYZ(e,de.x,de.y,de.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)de.fromBufferAttribute(this,e),de.transformDirection(t),this.setXYZ(e,de.x,de.y,de.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=on(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=be(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=on(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=on(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=on(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=on(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),n=be(n,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ea&&(t.usage=this.usage),t}}class Ko extends je{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class $o extends je{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ce extends je{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Fc=0;const Ne=new ae,qs=new Me,en=new L,Pe=new Gn,Cn=new Gn,me=new L;class Be extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fc++}),this.uuid=xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wo(t)?$o:Ko)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ne.makeRotationFromQuaternion(t),this.applyMatrix4(Ne),this}rotateX(t){return Ne.makeRotationX(t),this.applyMatrix4(Ne),this}rotateY(t){return Ne.makeRotationY(t),this.applyMatrix4(Ne),this}rotateZ(t){return Ne.makeRotationZ(t),this.applyMatrix4(Ne),this}translate(t,e,i){return Ne.makeTranslation(t,e,i),this.applyMatrix4(Ne),this}scale(t,e,i){return Ne.makeScale(t,e,i),this.applyMatrix4(Ne),this}lookAt(t){return qs.lookAt(t),qs.updateMatrix(),this.applyMatrix4(qs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(en).negate(),this.translate(en.x,en.y,en.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,r=t.length;n<r;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(i,3))}else{for(let i=0,n=e.count;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const r=e[i];Pe.setFromBufferAttribute(r),this.morphTargetsRelative?(me.addVectors(this.boundingBox.min,Pe.min),this.boundingBox.expandByPoint(me),me.addVectors(this.boundingBox.max,Pe.max),this.boundingBox.expandByPoint(me)):(this.boundingBox.expandByPoint(Pe.min),this.boundingBox.expandByPoint(Pe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ea);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const i=this.boundingSphere.center;if(Pe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Cn.setFromBufferAttribute(o),this.morphTargetsRelative?(me.addVectors(Pe.min,Cn.min),Pe.expandByPoint(me),me.addVectors(Pe.max,Cn.max),Pe.expandByPoint(me)):(Pe.expandByPoint(Cn.min),Pe.expandByPoint(Cn.max))}Pe.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)me.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(me));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)me.fromBufferAttribute(o,c),l&&(en.fromBufferAttribute(t,c),me.add(en)),n=Math.max(n,i.distanceToSquared(me))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<i.count;D++)o[D]=new L,l[D]=new L;const c=new L,h=new L,u=new L,p=new gt,f=new gt,g=new gt,v=new L,m=new L;function d(D,E,S){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,S),p.fromBufferAttribute(r,D),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(p),g.sub(p);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),o[D].add(v),o[E].add(v),o[S].add(v),l[D].add(m),l[E].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,E=y.length;D<E;++D){const S=y[D],R=S.start,G=S.count;for(let B=R,q=R+G;B<q;B+=3)d(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const T=new L,x=new L,O=new L,A=new L;function C(D){O.fromBufferAttribute(n,D),A.copy(O);const E=o[D];T.copy(E),T.sub(O.multiplyScalar(O.dot(E))).normalize(),x.crossVectors(A,E);const R=x.dot(l[D])<0?-1:1;a.setXYZW(D,T.x,T.y,T.z,R)}for(let D=0,E=y.length;D<E;++D){const S=y[D],R=S.start,G=S.count;for(let B=R,q=R+G;B<q;B+=3)C(t.getX(B+0)),C(t.getX(B+1)),C(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);const n=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let p=0,f=t.count;p<f;p+=3){const g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)n.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)me.fromBufferAttribute(t,e),me.normalize(),t.setXYZ(e,me.x,me.y,me.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let d=0;d<h;d++)p[g++]=c[f++]}return new je(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Be,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const p=c[h],f=t(p,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ga=new ae,Li=new Rc,es=new ea,Ha=new L,is=new L,ns=new L,ss=new L,Ys=new L,rs=new L,Va=new L,as=new L;class W extends Me{constructor(t=new Be,e=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(r&&o){rs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Ys.fromBufferAttribute(u,t),a?rs.addScaledVector(Ys,h):rs.addScaledVector(Ys.sub(e),h))}e.add(rs)}return e}raycast(t,e){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),es.copy(i.boundingSphere),es.applyMatrix4(r),Li.copy(t.ray).recast(t.near),!(es.containsPoint(Li.origin)===!1&&(Li.intersectSphere(es,Ha)===null||Li.origin.distanceToSquared(Ha)>(t.far-t.near)**2))&&(Ga.copy(r).invert(),Li.copy(t.ray).applyMatrix4(Ga),!(i.boundingBox!==null&&Li.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,i){let n;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const m=p[g],d=a[m.materialIndex],y=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,O=T;x<O;x+=3){const A=o.getX(x),C=o.getX(x+1),D=o.getX(x+2);n=os(this,d,t,i,c,h,u,A,C,D),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){const y=o.getX(m),T=o.getX(m+1),x=o.getX(m+2);n=os(this,a,t,i,c,h,u,y,T,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const m=p[g],d=a[m.materialIndex],y=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,O=T;x<O;x+=3){const A=x,C=x+1,D=x+2;n=os(this,d,t,i,c,h,u,A,C,D),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){const y=m,T=m+1,x=m+2;n=os(this,a,t,i,c,h,u,y,T,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function Bc(s,t,e,i,n,r,a,o){let l;if(t.side===Ce?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Ti,o),l===null)return null;as.copy(o),as.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(as);return c<e.near||c>e.far?null:{distance:c,point:as.clone(),object:s}}function os(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,is),s.getVertexPosition(l,ns),s.getVertexPosition(c,ss);const h=Bc(s,t,e,i,is,ns,ss,Va);if(h){const u=new L;Xe.getBarycoord(Va,is,ns,ss,u),n&&(h.uv=Xe.getInterpolatedAttribute(n,o,l,c,u,new gt)),r&&(h.uv1=Xe.getInterpolatedAttribute(r,o,l,c,u,new gt)),a&&(h.normal=Xe.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new L,materialIndex:0};Xe.getNormal(is,ns,ss,p.normal),h.face=p,h.barycoord=u}return h}class mt extends Be{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let p=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function g(v,m,d,y,T,x,O,A,C,D,E){const S=x/C,R=O/D,G=x/2,B=O/2,q=A/2,K=C+1,X=D+1;let j=0,H=0;const nt=new L;for(let ht=0;ht<X;ht++){const xt=ht*R-B;for(let It=0;It<K;It++){const Kt=It*S-G;nt[v]=Kt*y,nt[m]=xt*T,nt[d]=q,c.push(nt.x,nt.y,nt.z),nt[v]=0,nt[m]=0,nt[d]=A>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(It/C),u.push(1-ht/D),j+=1}}for(let ht=0;ht<D;ht++)for(let xt=0;xt<C;xt++){const It=p+xt+K*ht,Kt=p+xt+K*(ht+1),Y=p+(xt+1)+K*(ht+1),et=p+(xt+1)+K*ht;l.push(It,Kt,et),l.push(Kt,Y,et),H+=6}o.addGroup(f,H,E),f+=H,p+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function _n(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Te(s){const t={};for(let e=0;e<s.length;e++){const i=_n(s[e]);for(const n in i)t[n]=i[n]}return t}function zc(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Jo(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}const kc={clone:_n,merge:Te};var Gc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wi extends Hn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gc,this.fragmentShader=Hc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_n(t.uniforms),this.uniformsGroups=zc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class jo extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xi=new L,Wa=new gt,Xa=new gt;class Fe extends jo{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Fn*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Dn*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fn*2*Math.atan(Math.tan(Dn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,Wa,Xa),e.subVectors(Xa,Wa)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Dn*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const nn=-90,sn=1;class Vc extends Me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Fe(nn,sn,t,e);n.layers=this.layers,this.add(n);const r=new Fe(nn,sn,t,e);r.layers=this.layers,this.add(r);const a=new Fe(nn,sn,t,e);a.layers=this.layers,this.add(a);const o=new Fe(nn,sn,t,e);o.layers=this.layers,this.add(o);const l=new Fe(nn,sn,t,e);l.layers=this.layers,this.add(l);const c=new Fe(nn,sn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===ui)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Qo extends we{constructor(t,e,i,n,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:pn,super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wc extends Vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Qo(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new mt(5,5,5),r=new wi({name:"CubemapFromEquirect",uniforms:_n(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ce,blending:Ei});r.uniforms.tEquirect.value=e;const a=new W(n,r),o=e.minFilter;return e.minFilter===ki&&(e.minFilter=Je),new Vc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}}const Zs=new L,Xc=new L,qc=new Ot;class Ui{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Zs.subVectors(i,e).cross(Xc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Zs),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||qc.getNormalMatrix(t),n=this.coplanarPoint(Zs).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pi=new ea,ls=new L;class ia{constructor(t=new Ui,e=new Ui,i=new Ui,n=new Ui,r=new Ui,a=new Ui){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ui){const i=this.planes,n=t.elements,r=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],p=n[7],f=n[8],g=n[9],v=n[10],m=n[11],d=n[12],y=n[13],T=n[14],x=n[15];if(i[0].setComponents(l-r,p-c,m-f,x-d).normalize(),i[1].setComponents(l+r,p+c,m+f,x+d).normalize(),i[2].setComponents(l+a,p+h,m+g,x+y).normalize(),i[3].setComponents(l-a,p-h,m-g,x-y).normalize(),i[4].setComponents(l-o,p-u,m-v,x-T).normalize(),e===ui)i[5].setComponents(l+o,p+u,m+v,x+T).normalize();else if(e===xs)i[5].setComponents(o,u,v,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(t){return Pi.center.set(0,0,0),Pi.radius=.7071067811865476,Pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(ls.x=n.normal.x>0?t.max.x:t.min.x,ls.y=n.normal.y>0?t.max.y:t.min.y,ls.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ls)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function tl(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Yc(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<u.length;f++){const g=u[p],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,u[p]=v)}u.length=p+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}class Oe extends Be{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,p=e/l,f=[],g=[],v=[],m=[];for(let d=0;d<h;d++){const y=d*p-a;for(let T=0;T<c;T++){const x=T*u-r;g.push(x,-y,0),v.push(0,0,1),m.push(T/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){const T=y+c*d,x=y+c*(d+1),O=y+1+c*(d+1),A=y+1+c*d;f.push(T,x,A),f.push(x,O,A)}this.setIndex(f),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.width,t.height,t.widthSegments,t.heightSegments)}}var Zc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kc=`#ifdef USE_ALPHAHASH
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
#endif`,$c=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,th=`#ifdef USE_AOMAP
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
#endif`,eh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ih=`#ifdef USE_BATCHING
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
#endif`,nh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ah=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oh=`#ifdef USE_IRIDESCENCE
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
#endif`,lh=`#ifdef USE_BUMPMAP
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
#endif`,ch=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ph=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vh=`#define PI 3.141592653589793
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
} // validated`,_h=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mh=`vec3 transformedNormal = objectNormal;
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
#endif`,Sh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Th=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wh=`#ifdef USE_ENVMAP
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
#endif`,Ah=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ch=`#ifdef USE_ENVMAP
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
#endif`,Rh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lh=`#ifdef USE_ENVMAP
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
#endif`,Ph=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ih=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uh=`#ifdef USE_GRADIENTMAP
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
}`,Oh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zh=`uniform bool receiveShadow;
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
#endif`,kh=`#ifdef USE_ENVMAP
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
#endif`,Gh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xh=`PhysicalMaterial material;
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
#endif`,qh=`struct PhysicalMaterial {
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
}`,Yh=`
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
#endif`,Zh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$h=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nu=`#if defined( USE_POINTS_UV )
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
#endif`,su=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ru=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,au=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ou=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cu=`#ifdef USE_MORPHTARGETS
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
#endif`,hu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,du=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gu=`#ifdef USE_NORMALMAP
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
#endif`,vu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_u=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Su=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Au=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ru=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Du=`float getShadowMask() {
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
}`,Iu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nu=`#ifdef USE_SKINNING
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
#endif`,Uu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ou=`#ifdef USE_SKINNING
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
#endif`,Fu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zu=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gu=`#ifdef USE_TRANSMISSION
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
#endif`,Hu=`#ifdef USE_TRANSMISSION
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
#endif`,Vu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zu=`uniform sampler2D t2D;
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
}`,Ku=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$u=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ju=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ju=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qu=`#include <common>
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
}`,td=`#if DEPTH_PACKING == 3200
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
}`,ed=`#define DISTANCE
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
}`,id=`#define DISTANCE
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
}`,nd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rd=`uniform float scale;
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
}`,ad=`uniform vec3 diffuse;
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
}`,od=`#include <common>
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
}`,ld=`uniform vec3 diffuse;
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
}`,cd=`#define LAMBERT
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
}`,hd=`#define LAMBERT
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
}`,ud=`#define MATCAP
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
}`,dd=`#define MATCAP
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
}`,fd=`#define NORMAL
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
}`,pd=`#define NORMAL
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
}`,md=`#define PHONG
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
}`,gd=`#define PHONG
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
}`,vd=`#define STANDARD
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
}`,_d=`#define STANDARD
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
}`,Md=`#define TOON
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
}`,Sd=`#define TOON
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
}`,xd=`uniform float size;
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
}`,yd=`uniform vec3 diffuse;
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
}`,Ed=`#include <common>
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
}`,bd=`uniform vec3 color;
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
}`,Td=`uniform float rotation;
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
}`,wd=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:Zc,alphahash_pars_fragment:Kc,alphamap_fragment:$c,alphamap_pars_fragment:Jc,alphatest_fragment:jc,alphatest_pars_fragment:Qc,aomap_fragment:th,aomap_pars_fragment:eh,batching_pars_vertex:ih,batching_vertex:nh,begin_vertex:sh,beginnormal_vertex:rh,bsdfs:ah,iridescence_fragment:oh,bumpmap_pars_fragment:lh,clipping_planes_fragment:ch,clipping_planes_pars_fragment:hh,clipping_planes_pars_vertex:uh,clipping_planes_vertex:dh,color_fragment:fh,color_pars_fragment:ph,color_pars_vertex:mh,color_vertex:gh,common:vh,cube_uv_reflection_fragment:_h,defaultnormal_vertex:Mh,displacementmap_pars_vertex:Sh,displacementmap_vertex:xh,emissivemap_fragment:yh,emissivemap_pars_fragment:Eh,colorspace_fragment:bh,colorspace_pars_fragment:Th,envmap_fragment:wh,envmap_common_pars_fragment:Ah,envmap_pars_fragment:Ch,envmap_pars_vertex:Rh,envmap_physical_pars_fragment:kh,envmap_vertex:Lh,fog_vertex:Ph,fog_pars_vertex:Dh,fog_fragment:Ih,fog_pars_fragment:Nh,gradientmap_pars_fragment:Uh,lightmap_pars_fragment:Oh,lights_lambert_fragment:Fh,lights_lambert_pars_fragment:Bh,lights_pars_begin:zh,lights_toon_fragment:Gh,lights_toon_pars_fragment:Hh,lights_phong_fragment:Vh,lights_phong_pars_fragment:Wh,lights_physical_fragment:Xh,lights_physical_pars_fragment:qh,lights_fragment_begin:Yh,lights_fragment_maps:Zh,lights_fragment_end:Kh,logdepthbuf_fragment:$h,logdepthbuf_pars_fragment:Jh,logdepthbuf_pars_vertex:jh,logdepthbuf_vertex:Qh,map_fragment:tu,map_pars_fragment:eu,map_particle_fragment:iu,map_particle_pars_fragment:nu,metalnessmap_fragment:su,metalnessmap_pars_fragment:ru,morphinstance_vertex:au,morphcolor_vertex:ou,morphnormal_vertex:lu,morphtarget_pars_vertex:cu,morphtarget_vertex:hu,normal_fragment_begin:uu,normal_fragment_maps:du,normal_pars_fragment:fu,normal_pars_vertex:pu,normal_vertex:mu,normalmap_pars_fragment:gu,clearcoat_normal_fragment_begin:vu,clearcoat_normal_fragment_maps:_u,clearcoat_pars_fragment:Mu,iridescence_pars_fragment:Su,opaque_fragment:xu,packing:yu,premultiplied_alpha_fragment:Eu,project_vertex:bu,dithering_fragment:Tu,dithering_pars_fragment:wu,roughnessmap_fragment:Au,roughnessmap_pars_fragment:Cu,shadowmap_pars_fragment:Ru,shadowmap_pars_vertex:Lu,shadowmap_vertex:Pu,shadowmask_pars_fragment:Du,skinbase_vertex:Iu,skinning_pars_vertex:Nu,skinning_vertex:Uu,skinnormal_vertex:Ou,specularmap_fragment:Fu,specularmap_pars_fragment:Bu,tonemapping_fragment:zu,tonemapping_pars_fragment:ku,transmission_fragment:Gu,transmission_pars_fragment:Hu,uv_pars_fragment:Vu,uv_pars_vertex:Wu,uv_vertex:Xu,worldpos_vertex:qu,background_vert:Yu,background_frag:Zu,backgroundCube_vert:Ku,backgroundCube_frag:$u,cube_vert:Ju,cube_frag:ju,depth_vert:Qu,depth_frag:td,distanceRGBA_vert:ed,distanceRGBA_frag:id,equirect_vert:nd,equirect_frag:sd,linedashed_vert:rd,linedashed_frag:ad,meshbasic_vert:od,meshbasic_frag:ld,meshlambert_vert:cd,meshlambert_frag:hd,meshmatcap_vert:ud,meshmatcap_frag:dd,meshnormal_vert:fd,meshnormal_frag:pd,meshphong_vert:md,meshphong_frag:gd,meshphysical_vert:vd,meshphysical_frag:_d,meshtoon_vert:Md,meshtoon_frag:Sd,points_vert:xd,points_frag:yd,shadow_vert:Ed,shadow_frag:bd,sprite_vert:Td,sprite_frag:wd},st={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Ke={basic:{uniforms:Te([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Te([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new kt(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Te([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Te([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Te([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new kt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Te([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Te([st.points,st.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Te([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Te([st.common,st.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Te([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Te([st.sprite,st.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:Te([st.common,st.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:Te([st.lights,st.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Ke.physical={uniforms:Te([Ke.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const cs={r:0,b:0,g:0},Di=new Qe,Ad=new ae;function Cd(s,t,e,i,n,r,a){const o=new kt(0);let l=r===!0?0:1,c,h,u=null,p=0,f=null;function g(y){let T=y.isScene===!0?y.background:null;return T&&T.isTexture&&(T=(y.backgroundBlurriness>0?e:t).get(T)),T}function v(y){let T=!1;const x=g(y);x===null?d(o,l):x&&x.isColor&&(d(x,1),T=!0);const O=s.xr.getEnvironmentBlendMode();O==="additive"?i.buffers.color.setClear(0,0,0,1,a):O==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,T){const x=g(T);x&&(x.isCubeTexture||x.mapping===bs)?(h===void 0&&(h=new W(new mt(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:_n(Ke.backgroundCube.uniforms),vertexShader:Ke.backgroundCube.vertexShader,fragmentShader:Ke.backgroundCube.fragmentShader,side:Ce,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Di.copy(T.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ad.makeRotationFromEuler(Di)),h.material.toneMapped=Yt.getTransfer(x.colorSpace)!==Qt,(u!==x||p!==x.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,p=x.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new W(new Oe(2,2),new wi({name:"BackgroundMaterial",uniforms:_n(Ke.background.uniforms),vertexShader:Ke.background.vertexShader,fragmentShader:Ke.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(x.colorSpace)!==Qt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||p!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,p=x.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,T){y.getRGB(cs,Jo(s)),i.buffers.color.setClear(cs.r,cs.g,cs.b,T,a)}return{getClearColor:function(){return o},setClearColor:function(y,T=1){o.set(y),l=T,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(o,l)},render:v,addToRenderList:m}}function Rd(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=p(null);let r=n,a=!1;function o(S,R,G,B,q){let K=!1;const X=u(B,G,R);r!==X&&(r=X,c(r.object)),K=f(S,B,G,q),K&&g(S,B,G,q),q!==null&&t.update(q,s.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,x(S,R,G,B),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,R,G){const B=G.wireframe===!0;let q=i[S.id];q===void 0&&(q={},i[S.id]=q);let K=q[R.id];K===void 0&&(K={},q[R.id]=K);let X=K[B];return X===void 0&&(X=p(l()),K[B]=X),X}function p(S){const R=[],G=[],B=[];for(let q=0;q<e;q++)R[q]=0,G[q]=0,B[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:G,attributeDivisors:B,object:S,attributes:{},index:null}}function f(S,R,G,B){const q=r.attributes,K=R.attributes;let X=0;const j=G.getAttributes();for(const H in j)if(j[H].location>=0){const ht=q[H];let xt=K[H];if(xt===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(xt=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(xt=S.instanceColor)),ht===void 0||ht.attribute!==xt||xt&&ht.data!==xt.data)return!0;X++}return r.attributesNum!==X||r.index!==B}function g(S,R,G,B){const q={},K=R.attributes;let X=0;const j=G.getAttributes();for(const H in j)if(j[H].location>=0){let ht=K[H];ht===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(ht=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(ht=S.instanceColor));const xt={};xt.attribute=ht,ht&&ht.data&&(xt.data=ht.data),q[H]=xt,X++}r.attributes=q,r.attributesNum=X,r.index=B}function v(){const S=r.newAttributes;for(let R=0,G=S.length;R<G;R++)S[R]=0}function m(S){d(S,0)}function d(S,R){const G=r.newAttributes,B=r.enabledAttributes,q=r.attributeDivisors;G[S]=1,B[S]===0&&(s.enableVertexAttribArray(S),B[S]=1),q[S]!==R&&(s.vertexAttribDivisor(S,R),q[S]=R)}function y(){const S=r.newAttributes,R=r.enabledAttributes;for(let G=0,B=R.length;G<B;G++)R[G]!==S[G]&&(s.disableVertexAttribArray(G),R[G]=0)}function T(S,R,G,B,q,K,X){X===!0?s.vertexAttribIPointer(S,R,G,q,K):s.vertexAttribPointer(S,R,G,B,q,K)}function x(S,R,G,B){v();const q=B.attributes,K=G.getAttributes(),X=R.defaultAttributeValues;for(const j in K){const H=K[j];if(H.location>=0){let nt=q[j];if(nt===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),nt!==void 0){const ht=nt.normalized,xt=nt.itemSize,It=t.get(nt);if(It===void 0)continue;const Kt=It.buffer,Y=It.type,et=It.bytesPerElement,vt=Y===s.INT||Y===s.UNSIGNED_INT||nt.gpuType===Zr;if(nt.isInterleavedBufferAttribute){const at=nt.data,Ct=at.stride,Dt=nt.offset;if(at.isInstancedInterleavedBuffer){for(let zt=0;zt<H.locationSize;zt++)d(H.location+zt,at.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let zt=0;zt<H.locationSize;zt++)m(H.location+zt);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let zt=0;zt<H.locationSize;zt++)T(H.location+zt,xt/H.locationSize,Y,ht,Ct*et,(Dt+xt/H.locationSize*zt)*et,vt)}else{if(nt.isInstancedBufferAttribute){for(let at=0;at<H.locationSize;at++)d(H.location+at,nt.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let at=0;at<H.locationSize;at++)m(H.location+at);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let at=0;at<H.locationSize;at++)T(H.location+at,xt/H.locationSize,Y,ht,xt*et,xt/H.locationSize*at*et,vt)}}else if(X!==void 0){const ht=X[j];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(H.location,ht);break;case 3:s.vertexAttrib3fv(H.location,ht);break;case 4:s.vertexAttrib4fv(H.location,ht);break;default:s.vertexAttrib1fv(H.location,ht)}}}}y()}function O(){D();for(const S in i){const R=i[S];for(const G in R){const B=R[G];for(const q in B)h(B[q].object),delete B[q];delete R[G]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;const R=i[S.id];for(const G in R){const B=R[G];for(const q in B)h(B[q].object),delete B[q];delete R[G]}delete i[S.id]}function C(S){for(const R in i){const G=i[R];if(G[S.id]===void 0)continue;const B=G[S.id];for(const q in B)h(B[q].object),delete B[q];delete G[S.id]}}function D(){E(),a=!0,r!==n&&(r=n,c(r.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:D,resetDefaultState:E,dispose:O,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Ld(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,p){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*p[v];e.update(g,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Pd(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(C){return!(C!==qe&&i.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const D=C===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==fi&&i.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==hi&&!D)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),O=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:x,vertexTextures:O,maxSamples:A}}function Dd(s){const t=this;let e=null,i=0,n=!1,r=!1;const a=new Ui,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const f=u.length!==0||p||i!==0||n;return n=p,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=s.get(u);if(!n||g===null||g.length===0||r&&!m)r?h(null):c();else{const y=r?0:i,T=y*4;let x=d.clippingState||null;l.value=x,x=h(g,p,T,f);for(let O=0;O!==T;++O)x[O]=e[O];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const d=f+v*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,x=f;T!==v;++T,x+=4)a.copy(u[T]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Id(s){let t=new WeakMap;function e(a,o){return o===mr?a.mapping=pn:o===gr&&(a.mapping=mn),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===mr||o===gr)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Wc(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",n),e(c.texture,a.mapping)}else return null}}return a}function n(a){const o=a.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class el extends jo{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ln=4,qa=[.125,.215,.35,.446,.526,.582],Bi=20,Ks=new el,Ya=new kt;let $s=null,Js=0,js=0,Qs=!1;const Oi=(1+Math.sqrt(5))/2,rn=1/Oi,Za=[new L(-Oi,rn,0),new L(Oi,rn,0),new L(-rn,0,Oi),new L(rn,0,Oi),new L(0,Oi,-rn),new L(0,Oi,rn),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Ka{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){$s=this._renderer.getRenderTarget(),Js=this._renderer.getActiveCubeFace(),js=this._renderer.getActiveMipmapLevel(),Qs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ja(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ja(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($s,Js,js),this._renderer.xr.enabled=Qs,t.scissorTest=!1,hs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===pn||t.mapping===mn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$s=this._renderer.getRenderTarget(),Js=this._renderer.getActiveCubeFace(),js=this._renderer.getActiveMipmapLevel(),Qs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:zn,format:qe,colorSpace:Mn,depthBuffer:!1},n=$a(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$a(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nd(r)),this._blurMaterial=Ud(r,t,e)}return n}_compileMaterial(t){const e=new W(this._lodPlanes[0],t);this._renderer.compile(e,Ks)}_sceneToCubeUV(t,e,i,n){const o=new Fe(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Ya),h.toneMapping=bi,h.autoClear=!1;const f=new $e({name:"PMREM.Background",side:Ce,depthWrite:!1,depthTest:!1}),g=new W(new mt,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(Ya),v=!0);for(let d=0;d<6;d++){const y=d%3;y===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):y===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));const T=this._cubeSize;hs(n,y*T,d>2?T:0,T,T),h.setRenderTarget(n),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===pn||t.mapping===mn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=ja()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ja());const r=n?this._cubemapMaterial:this._equirectMaterial,a=new W(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;hs(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Ks)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let r=1;r<n;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Za[(n-r-1)%Za.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,n,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new W(this._lodPlanes[n],c),p=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Bi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Bi;m>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bi}`);const d=[];let y=0;for(let C=0;C<Bi;++C){const D=C/v,E=Math.exp(-D*D/2);d.push(E),C===0?y+=E:C<m&&(y+=2*E)}for(let C=0;C<d.length;C++)d[C]=d[C]/y;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:T}=this;p.dTheta.value=g,p.mipInt.value=T-i;const x=this._sizeLods[n],O=3*x*(n>T-ln?n-T+ln:0),A=4*(this._cubeSize-x);hs(e,O,A,3*x,2*x),l.setRenderTarget(e),l.render(u,Ks)}}function Nd(s){const t=[],e=[],i=[];let n=s;const r=s-ln+1+qa.length;for(let a=0;a<r;a++){const o=Math.pow(2,n);e.push(o);let l=1/o;a>s-ln?l=qa[a-s+ln-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,d=1,y=new Float32Array(v*g*f),T=new Float32Array(m*g*f),x=new Float32Array(d*g*f);for(let A=0;A<f;A++){const C=A%3*2/3-1,D=A>2?0:-1,E=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];y.set(E,v*g*A),T.set(p,m*g*A);const S=[A,A,A,A,A,A];x.set(S,d*g*A)}const O=new Be;O.setAttribute("position",new je(y,v)),O.setAttribute("uv",new je(T,m)),O.setAttribute("faceIndex",new je(x,d)),t.push(O),n>ln&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function $a(s,t,e){const i=new Vi(s,t,e);return i.texture.mapping=bs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function hs(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Ud(s,t,e){const i=new Float32Array(Bi),n=new L(0,1,0);return new wi({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:na(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Ja(){return new wi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:na(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function ja(){return new wi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:na(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function na(){return`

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
	`}function Od(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===mr||l===gr,h=l===pn||l===mn;if(c||h){let u=t.get(o);const p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Ka(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new Ka(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function n(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Fd(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Ln("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Bd(s,t,e,i){const n={},r=new WeakMap;function a(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);for(const g in p.morphAttributes){const v=p.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)t.remove(v[m])}p.removeEventListener("dispose",a),delete n[p.id];const f=r.get(p);f&&(t.remove(f),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(u,p){return n[p.id]===!0||(p.addEventListener("dispose",a),n[p.id]=!0,e.memory.geometries++),p}function l(u){const p=u.attributes;for(const g in p)t.update(p[g],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let m=0,d=v.length;m<d;m++)t.update(v[m],s.ARRAY_BUFFER)}}function c(u){const p=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let T=0,x=y.length;T<x;T+=3){const O=y[T+0],A=y[T+1],C=y[T+2];p.push(O,A,A,C,C,O)}}else if(g!==void 0){const y=g.array;v=g.version;for(let T=0,x=y.length/3-1;T<x;T+=3){const O=T+0,A=T+1,C=T+2;p.push(O,A,A,C,C,O)}}else return;const m=new(Wo(p)?$o:Ko)(p,1);m.version=v;const d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){const p=r.get(u);if(p){const f=u.index;f!==null&&p.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function zd(s,t,e){let i;function n(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){s.drawElements(i,f,r,p*a),e.update(f,i,1)}function c(p,f,g){g!==0&&(s.drawElementsInstanced(i,f,r,p*a,g),e.update(f,i,g))}function h(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];e.update(m,i,1)}function u(p,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/a,f[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,p,0,v,0,g);let d=0;for(let y=0;y<g;y++)d+=f[y]*v[y];e.update(d,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function kd(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Gd(s,t,e){const i=new WeakMap,n=new le;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let p=i.get(o);if(p===void 0||p.count!==u){let S=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var f=S;p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let O=o.attributes.position.count*x,A=1;O>t.maxTextureSize&&(A=Math.ceil(O/t.maxTextureSize),O=t.maxTextureSize);const C=new Float32Array(O*A*4*u),D=new qo(C,O,A,u);D.type=hi,D.needsUpdate=!0;const E=x*4;for(let R=0;R<u;R++){const G=d[R],B=y[R],q=T[R],K=O*A*4*R;for(let X=0;X<G.count;X++){const j=X*E;g===!0&&(n.fromBufferAttribute(G,X),C[K+j+0]=n.x,C[K+j+1]=n.y,C[K+j+2]=n.z,C[K+j+3]=0),v===!0&&(n.fromBufferAttribute(B,X),C[K+j+4]=n.x,C[K+j+5]=n.y,C[K+j+6]=n.z,C[K+j+7]=0),m===!0&&(n.fromBufferAttribute(q,X),C[K+j+8]=n.x,C[K+j+9]=n.y,C[K+j+10]=n.z,C[K+j+11]=q.itemSize===4?n.w:1)}}p={count:u,texture:D,size:new gt(O,A)},i.set(o,p),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function Hd(s,t,e,i){let n=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;n.get(p)!==c&&(p.update(),n.set(p,c))}return u}function a(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class il extends we{constructor(t,e,i,n,r,a,o,l,c,h=hn){if(h!==hn&&h!==vn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===hn&&(i=Hi),i===void 0&&h===vn&&(i=gn),super(null,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ye,this.minFilter=l!==void 0?l:Ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const nl=new we,Qa=new il(1,1),sl=new qo,rl=new Ac,al=new Qo,to=[],eo=[],io=new Float32Array(16),no=new Float32Array(9),so=new Float32Array(4);function yn(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let r=to[n];if(r===void 0&&(r=new Float32Array(n),to[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function fe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function pe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function ws(s,t){let e=eo[t];e===void 0&&(e=new Int32Array(t),eo[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Vd(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Wd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;s.uniform2fv(this.addr,t),pe(e,t)}}function Xd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fe(e,t))return;s.uniform3fv(this.addr,t),pe(e,t)}}function qd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;s.uniform4fv(this.addr,t),pe(e,t)}}function Yd(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(fe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,i))return;so.set(i),s.uniformMatrix2fv(this.addr,!1,so),pe(e,i)}}function Zd(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(fe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,i))return;no.set(i),s.uniformMatrix3fv(this.addr,!1,no),pe(e,i)}}function Kd(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(fe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,i))return;io.set(i),s.uniformMatrix4fv(this.addr,!1,io),pe(e,i)}}function $d(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Jd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;s.uniform2iv(this.addr,t),pe(e,t)}}function jd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fe(e,t))return;s.uniform3iv(this.addr,t),pe(e,t)}}function Qd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;s.uniform4iv(this.addr,t),pe(e,t)}}function tf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ef(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;s.uniform2uiv(this.addr,t),pe(e,t)}}function nf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fe(e,t))return;s.uniform3uiv(this.addr,t),pe(e,t)}}function sf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;s.uniform4uiv(this.addr,t),pe(e,t)}}function rf(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Qa.compareFunction=Vo,r=Qa):r=nl,e.setTexture2D(t||r,n)}function af(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||rl,n)}function of(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||al,n)}function lf(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||sl,n)}function cf(s){switch(s){case 5126:return Vd;case 35664:return Wd;case 35665:return Xd;case 35666:return qd;case 35674:return Yd;case 35675:return Zd;case 35676:return Kd;case 5124:case 35670:return $d;case 35667:case 35671:return Jd;case 35668:case 35672:return jd;case 35669:case 35673:return Qd;case 5125:return tf;case 36294:return ef;case 36295:return nf;case 36296:return sf;case 35678:case 36198:case 36298:case 36306:case 35682:return rf;case 35679:case 36299:case 36307:return af;case 35680:case 36300:case 36308:case 36293:return of;case 36289:case 36303:case 36311:case 36292:return lf}}function hf(s,t){s.uniform1fv(this.addr,t)}function uf(s,t){const e=yn(t,this.size,2);s.uniform2fv(this.addr,e)}function df(s,t){const e=yn(t,this.size,3);s.uniform3fv(this.addr,e)}function ff(s,t){const e=yn(t,this.size,4);s.uniform4fv(this.addr,e)}function pf(s,t){const e=yn(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function mf(s,t){const e=yn(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function gf(s,t){const e=yn(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function vf(s,t){s.uniform1iv(this.addr,t)}function _f(s,t){s.uniform2iv(this.addr,t)}function Mf(s,t){s.uniform3iv(this.addr,t)}function Sf(s,t){s.uniform4iv(this.addr,t)}function xf(s,t){s.uniform1uiv(this.addr,t)}function yf(s,t){s.uniform2uiv(this.addr,t)}function Ef(s,t){s.uniform3uiv(this.addr,t)}function bf(s,t){s.uniform4uiv(this.addr,t)}function Tf(s,t,e){const i=this.cache,n=t.length,r=ws(e,n);fe(i,r)||(s.uniform1iv(this.addr,r),pe(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||nl,r[a])}function wf(s,t,e){const i=this.cache,n=t.length,r=ws(e,n);fe(i,r)||(s.uniform1iv(this.addr,r),pe(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||rl,r[a])}function Af(s,t,e){const i=this.cache,n=t.length,r=ws(e,n);fe(i,r)||(s.uniform1iv(this.addr,r),pe(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||al,r[a])}function Cf(s,t,e){const i=this.cache,n=t.length,r=ws(e,n);fe(i,r)||(s.uniform1iv(this.addr,r),pe(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||sl,r[a])}function Rf(s){switch(s){case 5126:return hf;case 35664:return uf;case 35665:return df;case 35666:return ff;case 35674:return pf;case 35675:return mf;case 35676:return gf;case 5124:case 35670:return vf;case 35667:case 35671:return _f;case 35668:case 35672:return Mf;case 35669:case 35673:return Sf;case 5125:return xf;case 36294:return yf;case 36295:return Ef;case 36296:return bf;case 35678:case 36198:case 36298:case 36306:case 35682:return Tf;case 35679:case 36299:case 36307:return wf;case 35680:case 36300:case 36308:case 36293:return Af;case 36289:case 36303:case 36311:case 36292:return Cf}}class Lf{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=cf(e.type)}}class Pf{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rf(e.type)}}class Df{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(t,e[o.id],i)}}}const tr=/(\w+)(\])?(\[|\.)?/g;function ro(s,t){s.seq.push(t),s.map[t.id]=t}function If(s,t,e){const i=s.name,n=i.length;for(tr.lastIndex=0;;){const r=tr.exec(i),a=tr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){ro(e,c===void 0?new Lf(o,s,t):new Pf(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Df(o),ro(e,u)),e=u}}}class Ss{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const r=t.getActiveUniform(e,n),a=t.getUniformLocation(e,r.name);If(r,a,this)}}setValue(t,e,i,n){const r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,r=t.length;n!==r;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function ao(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const Nf=37297;let Uf=0;function Of(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const oo=new Ot;function Ff(s){Yt._getMatrix(oo,Yt.workingColorSpace,s);const t=`mat3( ${oo.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(s)){case Ts:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function lo(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const r=/ERROR: 0:(\d+)/.exec(n);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+Of(s.getShaderSource(t),a)}else return n}function Bf(s,t){const e=Ff(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function zf(s,t){let e;switch(t){case zl:e="Linear";break;case kl:e="Reinhard";break;case Gl:e="Cineon";break;case Lo:e="ACESFilmic";break;case Vl:e="AgX";break;case Wl:e="Neutral";break;case Hl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const us=new L;function kf(){Yt.getLuminanceCoefficients(us);const s=us.x.toFixed(4),t=us.y.toFixed(4),e=us.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gf(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pn).join(`
`)}function Hf(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Vf(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(t,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Pn(s){return s!==""}function co(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ho(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Wf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wr(s){return s.replace(Wf,qf)}const Xf=new Map;function qf(s,t){let e=Bt[t];if(e===void 0){const i=Xf.get(t);if(i!==void 0)e=Bt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Wr(e)}const Yf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uo(s){return s.replace(Yf,Zf)}function Zf(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function fo(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Kf(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ao?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Co?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function $f(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case pn:case mn:t="ENVMAP_TYPE_CUBE";break;case bs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jf(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case mn:t="ENVMAP_MODE_REFRACTION";break}return t}function jf(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ro:t="ENVMAP_BLENDING_MULTIPLY";break;case Fl:t="ENVMAP_BLENDING_MIX";break;case Bl:t="ENVMAP_BLENDING_ADD";break}return t}function Qf(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function tp(s,t,e,i){const n=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Kf(e),c=$f(e),h=Jf(e),u=jf(e),p=Qf(e),f=Gf(e),g=Hf(r),v=n.createProgram();let m,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pn).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pn).join(`
`),d.length>0&&(d+=`
`)):(m=[fo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pn).join(`
`),d=[fo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?Bt.tonemapping_pars_fragment:"",e.toneMapping!==bi?zf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,Bf("linearToOutputTexel",e.outputColorSpace),kf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pn).join(`
`)),a=Wr(a),a=co(a,e),a=ho(a,e),o=Wr(o),o=co(o,e),o=ho(o,e),a=uo(a),o=uo(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===ba?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ba?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const T=y+m+a,x=y+d+o,O=ao(n,n.VERTEX_SHADER,T),A=ao(n,n.FRAGMENT_SHADER,x);n.attachShader(v,O),n.attachShader(v,A),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function C(R){if(s.debug.checkShaderErrors){const G=n.getProgramInfoLog(v).trim(),B=n.getShaderInfoLog(O).trim(),q=n.getShaderInfoLog(A).trim();let K=!0,X=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,O,A);else{const j=lo(n,O,"vertex"),H=lo(n,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+j+`
`+H)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(B===""||q==="")&&(X=!1);X&&(R.diagnostics={runnable:K,programLog:G,vertexShader:{log:B,prefix:m},fragmentShader:{log:q,prefix:d}})}n.deleteShader(O),n.deleteShader(A),D=new Ss(n,v),E=Vf(n,v)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(v,Nf)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Uf++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=O,this.fragmentShader=A,this}let ep=0;class ip{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new np(t),e.set(t,i)),i}}class np{constructor(t){this.id=ep++,this.code=t,this.usedTimes=0}}function sp(s,t,e,i,n,r,a){const o=new Yo,l=new ip,c=new Set,h=[],u=n.logarithmicDepthBuffer,p=n.vertexTextures;let f=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,S,R,G,B){const q=G.fog,K=B.geometry,X=E.isMeshStandardMaterial?G.environment:null,j=(E.isMeshStandardMaterial?e:t).get(E.envMap||X),H=j&&j.mapping===bs?j.image.height:null,nt=g[E.type];E.precision!==null&&(f=n.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const ht=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,xt=ht!==void 0?ht.length:0;let It=0;K.morphAttributes.position!==void 0&&(It=1),K.morphAttributes.normal!==void 0&&(It=2),K.morphAttributes.color!==void 0&&(It=3);let Kt,Y,et,vt;if(nt){const jt=Ke[nt];Kt=jt.vertexShader,Y=jt.fragmentShader}else Kt=E.vertexShader,Y=E.fragmentShader,l.update(E),et=l.getVertexShaderID(E),vt=l.getFragmentShaderID(E);const at=s.getRenderTarget(),Ct=s.state.buffers.depth.getReversed(),Dt=B.isInstancedMesh===!0,zt=B.isBatchedMesh===!0,re=!!E.map,Xt=!!E.matcap,he=!!j,U=!!E.aoMap,De=!!E.lightMap,Gt=!!E.bumpMap,Ht=!!E.normalMap,wt=!!E.displacementMap,ie=!!E.emissiveMap,Tt=!!E.metalnessMap,w=!!E.roughnessMap,_=E.anisotropy>0,F=E.clearcoat>0,$=E.dispersion>0,Q=E.iridescence>0,Z=E.sheen>0,yt=E.transmission>0,ot=_&&!!E.anisotropyMap,dt=F&&!!E.clearcoatMap,qt=F&&!!E.clearcoatNormalMap,tt=F&&!!E.clearcoatRoughnessMap,ft=Q&&!!E.iridescenceMap,At=Q&&!!E.iridescenceThicknessMap,Lt=Z&&!!E.sheenColorMap,pt=Z&&!!E.sheenRoughnessMap,Vt=!!E.specularMap,Ft=!!E.specularColorMap,te=!!E.specularIntensityMap,P=yt&&!!E.transmissionMap,rt=yt&&!!E.thicknessMap,V=!!E.gradientMap,J=!!E.alphaMap,ut=E.alphaTest>0,lt=!!E.alphaHash,Nt=!!E.extensions;let oe=bi;E.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(oe=s.toneMapping);const Se={shaderID:nt,shaderType:E.type,shaderName:E.name,vertexShader:Kt,fragmentShader:Y,defines:E.defines,customVertexShaderID:et,customFragmentShaderID:vt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:zt,batchingColor:zt&&B._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&B.instanceColor!==null,instancingMorph:Dt&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:at===null?s.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Mn,alphaToCoverage:!!E.alphaToCoverage,map:re,matcap:Xt,envMap:he,envMapMode:he&&j.mapping,envMapCubeUVHeight:H,aoMap:U,lightMap:De,bumpMap:Gt,normalMap:Ht,displacementMap:p&&wt,emissiveMap:ie,normalMapObjectSpace:Ht&&E.normalMapType===Zl,normalMapTangentSpace:Ht&&E.normalMapType===Ho,metalnessMap:Tt,roughnessMap:w,anisotropy:_,anisotropyMap:ot,clearcoat:F,clearcoatMap:dt,clearcoatNormalMap:qt,clearcoatRoughnessMap:tt,dispersion:$,iridescence:Q,iridescenceMap:ft,iridescenceThicknessMap:At,sheen:Z,sheenColorMap:Lt,sheenRoughnessMap:pt,specularMap:Vt,specularColorMap:Ft,specularIntensityMap:te,transmission:yt,transmissionMap:P,thicknessMap:rt,gradientMap:V,opaque:E.transparent===!1&&E.blending===cn&&E.alphaToCoverage===!1,alphaMap:J,alphaTest:ut,alphaHash:lt,combine:E.combine,mapUv:re&&v(E.map.channel),aoMapUv:U&&v(E.aoMap.channel),lightMapUv:De&&v(E.lightMap.channel),bumpMapUv:Gt&&v(E.bumpMap.channel),normalMapUv:Ht&&v(E.normalMap.channel),displacementMapUv:wt&&v(E.displacementMap.channel),emissiveMapUv:ie&&v(E.emissiveMap.channel),metalnessMapUv:Tt&&v(E.metalnessMap.channel),roughnessMapUv:w&&v(E.roughnessMap.channel),anisotropyMapUv:ot&&v(E.anisotropyMap.channel),clearcoatMapUv:dt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:qt&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:At&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:pt&&v(E.sheenRoughnessMap.channel),specularMapUv:Vt&&v(E.specularMap.channel),specularColorMapUv:Ft&&v(E.specularColorMap.channel),specularIntensityMapUv:te&&v(E.specularIntensityMap.channel),transmissionMapUv:P&&v(E.transmissionMap.channel),thicknessMapUv:rt&&v(E.thicknessMap.channel),alphaMapUv:J&&v(E.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ht||_),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!K.attributes.uv&&(re||J),fog:!!q,useFog:E.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:B.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:It,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:oe,decodeVideoTexture:re&&E.map.isVideoTexture===!0&&Yt.getTransfer(E.map.colorSpace)===Qt,decodeVideoTextureEmissive:ie&&E.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(E.emissiveMap.colorSpace)===Qt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ci,flipSided:E.side===Ce,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Nt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&E.extensions.multiDraw===!0||zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function d(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const R in E.defines)S.push(R),S.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(y(S,E),T(S,E),S.push(s.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function y(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function T(E,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),E.push(o.mask)}function x(E){const S=g[E.type];let R;if(S){const G=Ke[S];R=kc.clone(G.uniforms)}else R=E.uniforms;return R}function O(E,S){let R;for(let G=0,B=h.length;G<B;G++){const q=h[G];if(q.cacheKey===S){R=q,++R.usedTimes;break}}return R===void 0&&(R=new tp(s,S,E,r),h.push(R)),R}function A(E){if(--E.usedTimes===0){const S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function C(E){l.remove(E)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:O,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:D}}function rp(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function ap(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function po(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function mo(){const s=[];let t=0;const e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u,p,f,g,v,m){let d=s[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),t++,d}function o(u,p,f,g,v,m){const d=a(u,p,f,g,v,m);f.transmission>0?i.push(d):f.transparent===!0?n.push(d):e.push(d)}function l(u,p,f,g,v,m){const d=a(u,p,f,g,v,m);f.transmission>0?i.unshift(d):f.transparent===!0?n.unshift(d):e.unshift(d)}function c(u,p){e.length>1&&e.sort(u||ap),i.length>1&&i.sort(p||po),n.length>1&&n.sort(p||po)}function h(){for(let u=t,p=s.length;u<p;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:h,sort:c}}function op(){let s=new WeakMap;function t(i,n){const r=s.get(i);let a;return r===void 0?(a=new mo,s.set(i,[a])):n>=r.length?(a=new mo,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function lp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new kt};break;case"SpotLight":e={position:new L,direction:new L,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function cp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let hp=0;function up(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function dp(s){const t=new lp,e=cp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const n=new L,r=new ae,a=new ae;function o(c){let h=0,u=0,p=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let f=0,g=0,v=0,m=0,d=0,y=0,T=0,x=0,O=0,A=0,C=0;c.sort(up);for(let E=0,S=c.length;E<S;E++){const R=c[E],G=R.color,B=R.intensity,q=R.distance,K=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=G.r*B,u+=G.g*B,p+=G.b*B;else if(R.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(R.sh.coefficients[X],B);C++}else if(R.isDirectionalLight){const X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const j=R.shadow,H=e.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=K,i.directionalShadowMatrix[f]=R.shadow.matrix,y++}i.directional[f]=X,f++}else if(R.isSpotLight){const X=t.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(G).multiplyScalar(B),X.distance=q,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,i.spot[v]=X;const j=R.shadow;if(R.map&&(i.spotLightMap[O]=R.map,O++,j.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[v]=j.matrix,R.castShadow){const H=e.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=K,x++}v++}else if(R.isRectAreaLight){const X=t.get(R);X.color.copy(G).multiplyScalar(B),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=X,m++}else if(R.isPointLight){const X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){const j=R.shadow,H=e.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=R.shadow.matrix,T++}i.point[g]=X,g++}else if(R.isHemisphereLight){const X=t.get(R);X.skyColor.copy(R.color).multiplyScalar(B),X.groundColor.copy(R.groundColor).multiplyScalar(B),i.hemi[d]=X,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=st.LTC_FLOAT_1,i.rectAreaLTC2=st.LTC_FLOAT_2):(i.rectAreaLTC1=st.LTC_HALF_1,i.rectAreaLTC2=st.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;const D=i.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==d||D.numDirectionalShadows!==y||D.numPointShadows!==T||D.numSpotShadows!==x||D.numSpotMaps!==O||D.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=x+O-A,i.spotLightMap.length=O,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,D.directionalLength=f,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=d,D.numDirectionalShadows=y,D.numPointShadows=T,D.numSpotShadows=x,D.numSpotMaps=O,D.numLightProbes=C,i.version=hp++)}function l(c,h){let u=0,p=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){const T=c[d];if(T.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(T.matrixWorld),n.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),u++}else if(T.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(T.matrixWorld),n.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),f++}else if(T.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(T.width*.5,0,0),x.halfHeight.set(0,T.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){const x=i.point[p];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),p++}else if(T.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(T.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function go(s){const t=new dp(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function fp(s){let t=new WeakMap;function e(n,r=0){const a=t.get(n);let o;return a===void 0?(o=new go(s),t.set(n,[o])):r>=a.length?(o=new go(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class pp extends Hn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ql,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class mp extends Hn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const gp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vp=`uniform sampler2D shadow_pass;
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
}`;function _p(s,t,e){let i=new ia;const n=new gt,r=new gt,a=new le,o=new pp({depthPacking:Yl}),l=new mp,c={},h=e.maxTextureSize,u={[Ti]:Ce,[Ce]:Ti,[ci]:ci},p=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:gp,fragmentShader:vp}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const g=new Be;g.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new W(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ao;let d=this.type;this.render=function(A,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const E=s.getRenderTarget(),S=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),G=s.state;G.setBlending(Ei),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const B=d!==li&&this.type===li,q=d===li&&this.type!==li;for(let K=0,X=A.length;K<X;K++){const j=A[K],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);const nt=H.getFrameExtents();if(n.multiply(nt),r.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/nt.x),n.x=r.x*nt.x,H.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/nt.y),n.y=r.y*nt.y,H.mapSize.y=r.y)),H.map===null||B===!0||q===!0){const xt=this.type!==li?{minFilter:Ye,magFilter:Ye}:{};H.map!==null&&H.map.dispose(),H.map=new Vi(n.x,n.y,xt),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const ht=H.getViewportCount();for(let xt=0;xt<ht;xt++){const It=H.getViewport(xt);a.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),G.viewport(a),H.updateMatrices(j,xt),i=H.getFrustum(),x(C,D,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===li&&y(H,D),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(E,S,R)};function y(A,C){const D=t.update(v);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Vi(n.x,n.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,D,p,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,D,f,v,null)}function T(A,C,D,E){let S=null;const R=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)S=R;else if(S=D.isPointLight===!0?l:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const G=S.uuid,B=C.uuid;let q=c[G];q===void 0&&(q={},c[G]=q);let K=q[B];K===void 0&&(K=S.clone(),q[B]=K,C.addEventListener("dispose",O)),S=K}if(S.visible=C.visible,S.wireframe=C.wireframe,E===li?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const G=s.properties.get(S);G.light=D}return S}function x(A,C,D,E,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===li)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);const B=t.update(A),q=A.material;if(Array.isArray(q)){const K=B.groups;for(let X=0,j=K.length;X<j;X++){const H=K[X],nt=q[H.materialIndex];if(nt&&nt.visible){const ht=T(A,nt,E,S);A.onBeforeShadow(s,A,C,D,B,ht,H),s.renderBufferDirect(D,null,B,ht,A,H),A.onAfterShadow(s,A,C,D,B,ht,H)}}}else if(q.visible){const K=T(A,q,E,S);A.onBeforeShadow(s,A,C,D,B,K,null),s.renderBufferDirect(D,null,B,K,A,null),A.onAfterShadow(s,A,C,D,B,K,null)}}const G=A.children;for(let B=0,q=G.length;B<q;B++)x(G[B],C,D,E,S)}function O(A){A.target.removeEventListener("dispose",O);for(const D in c){const E=c[D],S=A.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const Mp={[lr]:cr,[hr]:fr,[ur]:pr,[fn]:dr,[cr]:lr,[fr]:hr,[pr]:ur,[dr]:fn};function Sp(s,t){function e(){let P=!1;const rt=new le;let V=null;const J=new le(0,0,0,0);return{setMask:function(ut){V!==ut&&!P&&(s.colorMask(ut,ut,ut,ut),V=ut)},setLocked:function(ut){P=ut},setClear:function(ut,lt,Nt,oe,Se){Se===!0&&(ut*=oe,lt*=oe,Nt*=oe),rt.set(ut,lt,Nt,oe),J.equals(rt)===!1&&(s.clearColor(ut,lt,Nt,oe),J.copy(rt))},reset:function(){P=!1,V=null,J.set(-1,0,0,0)}}}function i(){let P=!1,rt=!1,V=null,J=null,ut=null;return{setReversed:function(lt){if(rt!==lt){const Nt=t.get("EXT_clip_control");rt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);const oe=ut;ut=null,this.setClear(oe)}rt=lt},getReversed:function(){return rt},setTest:function(lt){lt?at(s.DEPTH_TEST):Ct(s.DEPTH_TEST)},setMask:function(lt){V!==lt&&!P&&(s.depthMask(lt),V=lt)},setFunc:function(lt){if(rt&&(lt=Mp[lt]),J!==lt){switch(lt){case lr:s.depthFunc(s.NEVER);break;case cr:s.depthFunc(s.ALWAYS);break;case hr:s.depthFunc(s.LESS);break;case fn:s.depthFunc(s.LEQUAL);break;case ur:s.depthFunc(s.EQUAL);break;case dr:s.depthFunc(s.GEQUAL);break;case fr:s.depthFunc(s.GREATER);break;case pr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=lt}},setLocked:function(lt){P=lt},setClear:function(lt){ut!==lt&&(rt&&(lt=1-lt),s.clearDepth(lt),ut=lt)},reset:function(){P=!1,V=null,J=null,ut=null,rt=!1}}}function n(){let P=!1,rt=null,V=null,J=null,ut=null,lt=null,Nt=null,oe=null,Se=null;return{setTest:function(jt){P||(jt?at(s.STENCIL_TEST):Ct(s.STENCIL_TEST))},setMask:function(jt){rt!==jt&&!P&&(s.stencilMask(jt),rt=jt)},setFunc:function(jt,ze,ei){(V!==jt||J!==ze||ut!==ei)&&(s.stencilFunc(jt,ze,ei),V=jt,J=ze,ut=ei)},setOp:function(jt,ze,ei){(lt!==jt||Nt!==ze||oe!==ei)&&(s.stencilOp(jt,ze,ei),lt=jt,Nt=ze,oe=ei)},setLocked:function(jt){P=jt},setClear:function(jt){Se!==jt&&(s.clearStencil(jt),Se=jt)},reset:function(){P=!1,rt=null,V=null,J=null,ut=null,lt=null,Nt=null,oe=null,Se=null}}}const r=new e,a=new i,o=new n,l=new WeakMap,c=new WeakMap;let h={},u={},p=new WeakMap,f=[],g=null,v=!1,m=null,d=null,y=null,T=null,x=null,O=null,A=null,C=new kt(0,0,0),D=0,E=!1,S=null,R=null,G=null,B=null,q=null;const K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,j=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=j>=2);let nt=null,ht={};const xt=s.getParameter(s.SCISSOR_BOX),It=s.getParameter(s.VIEWPORT),Kt=new le().fromArray(xt),Y=new le().fromArray(It);function et(P,rt,V,J){const ut=new Uint8Array(4),lt=s.createTexture();s.bindTexture(P,lt),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Nt=0;Nt<V;Nt++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(rt,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(rt+Nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return lt}const vt={};vt[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),vt[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),vt[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(s.DEPTH_TEST),a.setFunc(fn),Gt(!1),Ht(_a),at(s.CULL_FACE),U(Ei);function at(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Ct(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function Dt(P,rt){return u[P]!==rt?(s.bindFramebuffer(P,rt),u[P]=rt,P===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=rt),P===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=rt),!0):!1}function zt(P,rt){let V=f,J=!1;if(P){V=p.get(rt),V===void 0&&(V=[],p.set(rt,V));const ut=P.textures;if(V.length!==ut.length||V[0]!==s.COLOR_ATTACHMENT0){for(let lt=0,Nt=ut.length;lt<Nt;lt++)V[lt]=s.COLOR_ATTACHMENT0+lt;V.length=ut.length,J=!0}}else V[0]!==s.BACK&&(V[0]=s.BACK,J=!0);J&&s.drawBuffers(V)}function re(P){return g!==P?(s.useProgram(P),g=P,!0):!1}const Xt={[Fi]:s.FUNC_ADD,[Sl]:s.FUNC_SUBTRACT,[xl]:s.FUNC_REVERSE_SUBTRACT};Xt[yl]=s.MIN,Xt[El]=s.MAX;const he={[bl]:s.ZERO,[Tl]:s.ONE,[wl]:s.SRC_COLOR,[ar]:s.SRC_ALPHA,[Dl]:s.SRC_ALPHA_SATURATE,[Ll]:s.DST_COLOR,[Cl]:s.DST_ALPHA,[Al]:s.ONE_MINUS_SRC_COLOR,[or]:s.ONE_MINUS_SRC_ALPHA,[Pl]:s.ONE_MINUS_DST_COLOR,[Rl]:s.ONE_MINUS_DST_ALPHA,[Il]:s.CONSTANT_COLOR,[Nl]:s.ONE_MINUS_CONSTANT_COLOR,[Ul]:s.CONSTANT_ALPHA,[Ol]:s.ONE_MINUS_CONSTANT_ALPHA};function U(P,rt,V,J,ut,lt,Nt,oe,Se,jt){if(P===Ei){v===!0&&(Ct(s.BLEND),v=!1);return}if(v===!1&&(at(s.BLEND),v=!0),P!==Ml){if(P!==m||jt!==E){if((d!==Fi||x!==Fi)&&(s.blendEquation(s.FUNC_ADD),d=Fi,x=Fi),jt)switch(P){case cn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ma:s.blendFunc(s.ONE,s.ONE);break;case Sa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xa:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case cn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ma:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Sa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xa:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}y=null,T=null,O=null,A=null,C.set(0,0,0),D=0,m=P,E=jt}return}ut=ut||rt,lt=lt||V,Nt=Nt||J,(rt!==d||ut!==x)&&(s.blendEquationSeparate(Xt[rt],Xt[ut]),d=rt,x=ut),(V!==y||J!==T||lt!==O||Nt!==A)&&(s.blendFuncSeparate(he[V],he[J],he[lt],he[Nt]),y=V,T=J,O=lt,A=Nt),(oe.equals(C)===!1||Se!==D)&&(s.blendColor(oe.r,oe.g,oe.b,Se),C.copy(oe),D=Se),m=P,E=!1}function De(P,rt){P.side===ci?Ct(s.CULL_FACE):at(s.CULL_FACE);let V=P.side===Ce;rt&&(V=!V),Gt(V),P.blending===cn&&P.transparent===!1?U(Ei):U(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const J=P.stencilWrite;o.setTest(J),J&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ie(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):Ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(P){S!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),S=P)}function Ht(P){P!==vl?(at(s.CULL_FACE),P!==R&&(P===_a?s.cullFace(s.BACK):P===_l?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ct(s.CULL_FACE),R=P}function wt(P){P!==G&&(X&&s.lineWidth(P),G=P)}function ie(P,rt,V){P?(at(s.POLYGON_OFFSET_FILL),(B!==rt||q!==V)&&(s.polygonOffset(rt,V),B=rt,q=V)):Ct(s.POLYGON_OFFSET_FILL)}function Tt(P){P?at(s.SCISSOR_TEST):Ct(s.SCISSOR_TEST)}function w(P){P===void 0&&(P=s.TEXTURE0+K-1),nt!==P&&(s.activeTexture(P),nt=P)}function _(P,rt,V){V===void 0&&(nt===null?V=s.TEXTURE0+K-1:V=nt);let J=ht[V];J===void 0&&(J={type:void 0,texture:void 0},ht[V]=J),(J.type!==P||J.texture!==rt)&&(nt!==V&&(s.activeTexture(V),nt=V),s.bindTexture(P,rt||vt[P]),J.type=P,J.texture=rt)}function F(){const P=ht[nt];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function yt(){try{s.texSubImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ot(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function dt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function qt(){try{s.texStorage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function tt(){try{s.texStorage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ft(){try{s.texImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function At(){try{s.texImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Lt(P){Kt.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),Kt.copy(P))}function pt(P){Y.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),Y.copy(P))}function Vt(P,rt){let V=c.get(rt);V===void 0&&(V=new WeakMap,c.set(rt,V));let J=V.get(P);J===void 0&&(J=s.getUniformBlockIndex(rt,P.name),V.set(P,J))}function Ft(P,rt){const J=c.get(rt).get(P);l.get(rt)!==J&&(s.uniformBlockBinding(rt,J,P.__bindingPointIndex),l.set(rt,J))}function te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},nt=null,ht={},u={},p=new WeakMap,f=[],g=null,v=!1,m=null,d=null,y=null,T=null,x=null,O=null,A=null,C=new kt(0,0,0),D=0,E=!1,S=null,R=null,G=null,B=null,q=null,Kt.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:Ct,bindFramebuffer:Dt,drawBuffers:zt,useProgram:re,setBlending:U,setMaterial:De,setFlipSided:Gt,setCullFace:Ht,setLineWidth:wt,setPolygonOffset:ie,setScissorTest:Tt,activeTexture:w,bindTexture:_,unbindTexture:F,compressedTexImage2D:$,compressedTexImage3D:Q,texImage2D:ft,texImage3D:At,updateUBOMapping:Vt,uniformBlockBinding:Ft,texStorage2D:qt,texStorage3D:tt,texSubImage2D:Z,texSubImage3D:yt,compressedTexSubImage2D:ot,compressedTexSubImage3D:dt,scissor:Lt,viewport:pt,reset:te}}function vo(s,t,e,i){const n=xp(i);switch(e){case Uo:return s*t;case Fo:return s*t;case Bo:return s*t*2;case zo:return s*t/n.components*n.byteLength;case Jr:return s*t/n.components*n.byteLength;case ko:return s*t*2/n.components*n.byteLength;case jr:return s*t*2/n.components*n.byteLength;case Oo:return s*t*3/n.components*n.byteLength;case qe:return s*t*4/n.components*n.byteLength;case Qr:return s*t*4/n.components*n.byteLength;case ms:case gs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case vs:case _s:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Mr:case xr:return Math.max(s,16)*Math.max(t,8)/4;case _r:case Sr:return Math.max(s,8)*Math.max(t,8)/2;case yr:case Er:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case br:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Tr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wr:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ar:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Cr:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Rr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Lr:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Pr:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Dr:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ir:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Nr:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ur:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Or:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Fr:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Br:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ms:case zr:case kr:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Go:case Gr:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Hr:case Vr:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xp(s){switch(s){case fi:case Do:return{byteLength:1,components:1};case On:case Io:case zn:return{byteLength:2,components:1};case Kr:case $r:return{byteLength:2,components:4};case Hi:case Zr:case hi:return{byteLength:4,components:1};case No:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function yp(s,t,e,i,n,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap;let u;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,_){return f?new OffscreenCanvas(w,_):ys("canvas")}function v(w,_,F){let $=1;const Q=Tt(w);if((Q.width>F||Q.height>F)&&($=F/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Z=Math.floor($*Q.width),yt=Math.floor($*Q.height);u===void 0&&(u=g(Z,yt));const ot=_?g(Z,yt):u;return ot.width=Z,ot.height=yt,ot.getContext("2d").drawImage(w,0,0,Z,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+yt+")."),ot}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function m(w){return w.generateMipmaps}function d(w){s.generateMipmap(w)}function y(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(w,_,F,$,Q=!1){if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Z=_;if(_===s.RED&&(F===s.FLOAT&&(Z=s.R32F),F===s.HALF_FLOAT&&(Z=s.R16F),F===s.UNSIGNED_BYTE&&(Z=s.R8)),_===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(Z=s.R8UI),F===s.UNSIGNED_SHORT&&(Z=s.R16UI),F===s.UNSIGNED_INT&&(Z=s.R32UI),F===s.BYTE&&(Z=s.R8I),F===s.SHORT&&(Z=s.R16I),F===s.INT&&(Z=s.R32I)),_===s.RG&&(F===s.FLOAT&&(Z=s.RG32F),F===s.HALF_FLOAT&&(Z=s.RG16F),F===s.UNSIGNED_BYTE&&(Z=s.RG8)),_===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(Z=s.RG8UI),F===s.UNSIGNED_SHORT&&(Z=s.RG16UI),F===s.UNSIGNED_INT&&(Z=s.RG32UI),F===s.BYTE&&(Z=s.RG8I),F===s.SHORT&&(Z=s.RG16I),F===s.INT&&(Z=s.RG32I)),_===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),F===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),F===s.UNSIGNED_INT&&(Z=s.RGB32UI),F===s.BYTE&&(Z=s.RGB8I),F===s.SHORT&&(Z=s.RGB16I),F===s.INT&&(Z=s.RGB32I)),_===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),F===s.UNSIGNED_INT&&(Z=s.RGBA32UI),F===s.BYTE&&(Z=s.RGBA8I),F===s.SHORT&&(Z=s.RGBA16I),F===s.INT&&(Z=s.RGBA32I)),_===s.RGB&&F===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),_===s.RGBA){const yt=Q?Ts:Yt.getTransfer($);F===s.FLOAT&&(Z=s.RGBA32F),F===s.HALF_FLOAT&&(Z=s.RGBA16F),F===s.UNSIGNED_BYTE&&(Z=yt===Qt?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(w,_){let F;return w?_===null||_===Hi||_===gn?F=s.DEPTH24_STENCIL8:_===hi?F=s.DEPTH32F_STENCIL8:_===On&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Hi||_===gn?F=s.DEPTH_COMPONENT24:_===hi?F=s.DEPTH_COMPONENT32F:_===On&&(F=s.DEPTH_COMPONENT16),F}function O(w,_){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ye&&w.minFilter!==Je?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function A(w){const _=w.target;_.removeEventListener("dispose",A),D(_),_.isVideoTexture&&h.delete(_)}function C(w){const _=w.target;_.removeEventListener("dispose",C),S(_)}function D(w){const _=i.get(w);if(_.__webglInit===void 0)return;const F=w.source,$=p.get(F);if($){const Q=$[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(w),Object.keys($).length===0&&p.delete(F)}i.remove(w)}function E(w){const _=i.get(w);s.deleteTexture(_.__webglTexture);const F=w.source,$=p.get(F);delete $[_.__cacheKey],a.memory.textures--}function S(w){const _=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let Q=0;Q<_.__webglFramebuffer[$].length;Q++)s.deleteFramebuffer(_.__webglFramebuffer[$][Q]);else s.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)s.deleteFramebuffer(_.__webglFramebuffer[$]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const F=w.textures;for(let $=0,Q=F.length;$<Q;$++){const Z=i.get(F[$]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(F[$])}i.remove(w)}let R=0;function G(){R=0}function B(){const w=R;return w>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+n.maxTextures),R+=1,w}function q(w){const _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function K(w,_){const F=i.get(w);if(w.isVideoTexture&&wt(w),w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){const $=w.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(F,w,_);return}}e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+_)}function X(w,_){const F=i.get(w);if(w.version>0&&F.__version!==w.version){Y(F,w,_);return}e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+_)}function j(w,_){const F=i.get(w);if(w.version>0&&F.__version!==w.version){Y(F,w,_);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+_)}function H(w,_){const F=i.get(w);if(w.version>0&&F.__version!==w.version){et(F,w,_);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+_)}const nt={[Gi]:s.REPEAT,[zi]:s.CLAMP_TO_EDGE,[vr]:s.MIRRORED_REPEAT},ht={[Ye]:s.NEAREST,[Xl]:s.NEAREST_MIPMAP_NEAREST,[Xn]:s.NEAREST_MIPMAP_LINEAR,[Je]:s.LINEAR,[Cs]:s.LINEAR_MIPMAP_NEAREST,[ki]:s.LINEAR_MIPMAP_LINEAR},xt={[Kl]:s.NEVER,[ec]:s.ALWAYS,[$l]:s.LESS,[Vo]:s.LEQUAL,[Jl]:s.EQUAL,[tc]:s.GEQUAL,[jl]:s.GREATER,[Ql]:s.NOTEQUAL};function It(w,_){if(_.type===hi&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Je||_.magFilter===Cs||_.magFilter===Xn||_.magFilter===ki||_.minFilter===Je||_.minFilter===Cs||_.minFilter===Xn||_.minFilter===ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,nt[_.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,nt[_.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,nt[_.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,ht[_.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,ht[_.minFilter]),_.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,xt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ye||_.minFilter!==Xn&&_.minFilter!==ki||_.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");s.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,n.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Kt(w,_){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",A));const $=_.source;let Q=p.get($);Q===void 0&&(Q={},p.set($,Q));const Z=q(_);if(Z!==w.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Q[Z].usedTimes++;const yt=Q[w.__cacheKey];yt!==void 0&&(Q[w.__cacheKey].usedTimes--,yt.usedTimes===0&&E(_)),w.__cacheKey=Z,w.__webglTexture=Q[Z].texture}return F}function Y(w,_,F){let $=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&($=s.TEXTURE_3D);const Q=Kt(w,_),Z=_.source;e.bindTexture($,w.__webglTexture,s.TEXTURE0+F);const yt=i.get(Z);if(Z.version!==yt.__version||Q===!0){e.activeTexture(s.TEXTURE0+F);const ot=Yt.getPrimaries(Yt.workingColorSpace),dt=_.colorSpace===yi?null:Yt.getPrimaries(_.colorSpace),qt=_.colorSpace===yi||ot===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let tt=v(_.image,!1,n.maxTextureSize);tt=ie(_,tt);const ft=r.convert(_.format,_.colorSpace),At=r.convert(_.type);let Lt=T(_.internalFormat,ft,At,_.colorSpace,_.isVideoTexture);It($,_);let pt;const Vt=_.mipmaps,Ft=_.isVideoTexture!==!0,te=yt.__version===void 0||Q===!0,P=Z.dataReady,rt=O(_,tt);if(_.isDepthTexture)Lt=x(_.format===vn,_.type),te&&(Ft?e.texStorage2D(s.TEXTURE_2D,1,Lt,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,Lt,tt.width,tt.height,0,ft,At,null));else if(_.isDataTexture)if(Vt.length>0){Ft&&te&&e.texStorage2D(s.TEXTURE_2D,rt,Lt,Vt[0].width,Vt[0].height);for(let V=0,J=Vt.length;V<J;V++)pt=Vt[V],Ft?P&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,pt.width,pt.height,ft,At,pt.data):e.texImage2D(s.TEXTURE_2D,V,Lt,pt.width,pt.height,0,ft,At,pt.data);_.generateMipmaps=!1}else Ft?(te&&e.texStorage2D(s.TEXTURE_2D,rt,Lt,tt.width,tt.height),P&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,tt.width,tt.height,ft,At,tt.data)):e.texImage2D(s.TEXTURE_2D,0,Lt,tt.width,tt.height,0,ft,At,tt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ft&&te&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,Lt,Vt[0].width,Vt[0].height,tt.depth);for(let V=0,J=Vt.length;V<J;V++)if(pt=Vt[V],_.format!==qe)if(ft!==null)if(Ft){if(P)if(_.layerUpdates.size>0){const ut=vo(pt.width,pt.height,_.format,_.type);for(const lt of _.layerUpdates){const Nt=pt.data.subarray(lt*ut/pt.data.BYTES_PER_ELEMENT,(lt+1)*ut/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,lt,pt.width,pt.height,1,ft,Nt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,pt.width,pt.height,tt.depth,ft,pt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,V,Lt,pt.width,pt.height,tt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?P&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,pt.width,pt.height,tt.depth,ft,At,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,V,Lt,pt.width,pt.height,tt.depth,0,ft,At,pt.data)}else{Ft&&te&&e.texStorage2D(s.TEXTURE_2D,rt,Lt,Vt[0].width,Vt[0].height);for(let V=0,J=Vt.length;V<J;V++)pt=Vt[V],_.format!==qe?ft!==null?Ft?P&&e.compressedTexSubImage2D(s.TEXTURE_2D,V,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,V,Lt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?P&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,pt.width,pt.height,ft,At,pt.data):e.texImage2D(s.TEXTURE_2D,V,Lt,pt.width,pt.height,0,ft,At,pt.data)}else if(_.isDataArrayTexture)if(Ft){if(te&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,Lt,tt.width,tt.height,tt.depth),P)if(_.layerUpdates.size>0){const V=vo(tt.width,tt.height,_.format,_.type);for(const J of _.layerUpdates){const ut=tt.data.subarray(J*V/tt.data.BYTES_PER_ELEMENT,(J+1)*V/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,tt.width,tt.height,1,ft,At,ut)}_.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ft,At,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Lt,tt.width,tt.height,tt.depth,0,ft,At,tt.data);else if(_.isData3DTexture)Ft?(te&&e.texStorage3D(s.TEXTURE_3D,rt,Lt,tt.width,tt.height,tt.depth),P&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ft,At,tt.data)):e.texImage3D(s.TEXTURE_3D,0,Lt,tt.width,tt.height,tt.depth,0,ft,At,tt.data);else if(_.isFramebufferTexture){if(te)if(Ft)e.texStorage2D(s.TEXTURE_2D,rt,Lt,tt.width,tt.height);else{let V=tt.width,J=tt.height;for(let ut=0;ut<rt;ut++)e.texImage2D(s.TEXTURE_2D,ut,Lt,V,J,0,ft,At,null),V>>=1,J>>=1}}else if(Vt.length>0){if(Ft&&te){const V=Tt(Vt[0]);e.texStorage2D(s.TEXTURE_2D,rt,Lt,V.width,V.height)}for(let V=0,J=Vt.length;V<J;V++)pt=Vt[V],Ft?P&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,ft,At,pt):e.texImage2D(s.TEXTURE_2D,V,Lt,ft,At,pt);_.generateMipmaps=!1}else if(Ft){if(te){const V=Tt(tt);e.texStorage2D(s.TEXTURE_2D,rt,Lt,V.width,V.height)}P&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,At,tt)}else e.texImage2D(s.TEXTURE_2D,0,Lt,ft,At,tt);m(_)&&d($),yt.__version=Z.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function et(w,_,F){if(_.image.length!==6)return;const $=Kt(w,_),Q=_.source;e.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+F);const Z=i.get(Q);if(Q.version!==Z.__version||$===!0){e.activeTexture(s.TEXTURE0+F);const yt=Yt.getPrimaries(Yt.workingColorSpace),ot=_.colorSpace===yi?null:Yt.getPrimaries(_.colorSpace),dt=_.colorSpace===yi||yt===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const qt=_.isCompressedTexture||_.image[0].isCompressedTexture,tt=_.image[0]&&_.image[0].isDataTexture,ft=[];for(let J=0;J<6;J++)!qt&&!tt?ft[J]=v(_.image[J],!0,n.maxCubemapSize):ft[J]=tt?_.image[J].image:_.image[J],ft[J]=ie(_,ft[J]);const At=ft[0],Lt=r.convert(_.format,_.colorSpace),pt=r.convert(_.type),Vt=T(_.internalFormat,Lt,pt,_.colorSpace),Ft=_.isVideoTexture!==!0,te=Z.__version===void 0||$===!0,P=Q.dataReady;let rt=O(_,At);It(s.TEXTURE_CUBE_MAP,_);let V;if(qt){Ft&&te&&e.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Vt,At.width,At.height);for(let J=0;J<6;J++){V=ft[J].mipmaps;for(let ut=0;ut<V.length;ut++){const lt=V[ut];_.format!==qe?Lt!==null?Ft?P&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,lt.width,lt.height,Lt,lt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,Vt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,lt.width,lt.height,Lt,pt,lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,Vt,lt.width,lt.height,0,Lt,pt,lt.data)}}}else{if(V=_.mipmaps,Ft&&te){V.length>0&&rt++;const J=Tt(ft[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Vt,J.width,J.height)}for(let J=0;J<6;J++)if(tt){Ft?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ft[J].width,ft[J].height,Lt,pt,ft[J].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Vt,ft[J].width,ft[J].height,0,Lt,pt,ft[J].data);for(let ut=0;ut<V.length;ut++){const Nt=V[ut].image[J].image;Ft?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,Nt.width,Nt.height,Lt,pt,Nt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,Vt,Nt.width,Nt.height,0,Lt,pt,Nt.data)}}else{Ft?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Lt,pt,ft[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Vt,Lt,pt,ft[J]);for(let ut=0;ut<V.length;ut++){const lt=V[ut];Ft?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,Lt,pt,lt.image[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,Vt,Lt,pt,lt.image[J])}}}m(_)&&d(s.TEXTURE_CUBE_MAP),Z.__version=Q.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function vt(w,_,F,$,Q,Z){const yt=r.convert(F.format,F.colorSpace),ot=r.convert(F.type),dt=T(F.internalFormat,yt,ot,F.colorSpace),qt=i.get(_),tt=i.get(F);if(tt.__renderTarget=_,!qt.__hasExternalTextures){const ft=Math.max(1,_.width>>Z),At=Math.max(1,_.height>>Z);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,Z,dt,ft,At,_.depth,0,yt,ot,null):e.texImage2D(Q,Z,dt,ft,At,0,yt,ot,null)}e.bindFramebuffer(s.FRAMEBUFFER,w),Ht(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,Q,tt.__webglTexture,0,Gt(_)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,Q,tt.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(w,_,F){if(s.bindRenderbuffer(s.RENDERBUFFER,w),_.depthBuffer){const $=_.depthTexture,Q=$&&$.isDepthTexture?$.type:null,Z=x(_.stencilBuffer,Q),yt=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=Gt(_);Ht(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot,Z,_.width,_.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,Z,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,Z,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,w)}else{const $=_.textures;for(let Q=0;Q<$.length;Q++){const Z=$[Q],yt=r.convert(Z.format,Z.colorSpace),ot=r.convert(Z.type),dt=T(Z.internalFormat,yt,ot,Z.colorSpace),qt=Gt(_);F&&Ht(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,dt,_.width,_.height):Ht(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qt,dt,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,dt,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(w,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(_.depthTexture);$.__renderTarget=_,(!$.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),K(_.depthTexture,0);const Q=$.__webglTexture,Z=Gt(_);if(_.depthTexture.format===hn)Ht(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(_.depthTexture.format===vn)Ht(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Dt(w){const _=i.get(w),F=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){const $=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),$){const Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=$}if(w.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ct(_.__webglFramebuffer,w)}else if(F){_.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[$]),_.__webglDepthbuffer[$]===void 0)_.__webglDepthbuffer[$]=s.createRenderbuffer(),at(_.__webglDepthbuffer[$],w,!1);else{const Q=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),at(_.__webglDepthbuffer,w,!1);else{const $=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function zt(w,_,F){const $=i.get(w);_!==void 0&&vt($.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Dt(w)}function re(w){const _=w.texture,F=i.get(w),$=i.get(_);w.addEventListener("dispose",C);const Q=w.textures,Z=w.isWebGLCubeRenderTarget===!0,yt=Q.length>1;if(yt||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=_.version,a.memory.textures++),Z){F.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[ot]=[];for(let dt=0;dt<_.mipmaps.length;dt++)F.__webglFramebuffer[ot][dt]=s.createFramebuffer()}else F.__webglFramebuffer[ot]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let ot=0;ot<_.mipmaps.length;ot++)F.__webglFramebuffer[ot]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(yt)for(let ot=0,dt=Q.length;ot<dt;ot++){const qt=i.get(Q[ot]);qt.__webglTexture===void 0&&(qt.__webglTexture=s.createTexture(),a.memory.textures++)}if(w.samples>0&&Ht(w)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ot=0;ot<Q.length;ot++){const dt=Q[ot];F.__webglColorRenderbuffer[ot]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ot]);const qt=r.convert(dt.format,dt.colorSpace),tt=r.convert(dt.type),ft=T(dt.internalFormat,qt,tt,dt.colorSpace,w.isXRRenderTarget===!0),At=Gt(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,At,ft,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,F.__webglColorRenderbuffer[ot])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),at(F.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),It(s.TEXTURE_CUBE_MAP,_);for(let ot=0;ot<6;ot++)if(_.mipmaps&&_.mipmaps.length>0)for(let dt=0;dt<_.mipmaps.length;dt++)vt(F.__webglFramebuffer[ot][dt],w,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,dt);else vt(F.__webglFramebuffer[ot],w,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(_)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let ot=0,dt=Q.length;ot<dt;ot++){const qt=Q[ot],tt=i.get(qt);e.bindTexture(s.TEXTURE_2D,tt.__webglTexture),It(s.TEXTURE_2D,qt),vt(F.__webglFramebuffer,w,qt,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,0),m(qt)&&d(s.TEXTURE_2D)}e.unbindTexture()}else{let ot=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ot=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ot,$.__webglTexture),It(ot,_),_.mipmaps&&_.mipmaps.length>0)for(let dt=0;dt<_.mipmaps.length;dt++)vt(F.__webglFramebuffer[dt],w,_,s.COLOR_ATTACHMENT0,ot,dt);else vt(F.__webglFramebuffer,w,_,s.COLOR_ATTACHMENT0,ot,0);m(_)&&d(ot),e.unbindTexture()}w.depthBuffer&&Dt(w)}function Xt(w){const _=w.textures;for(let F=0,$=_.length;F<$;F++){const Q=_[F];if(m(Q)){const Z=y(w),yt=i.get(Q).__webglTexture;e.bindTexture(Z,yt),d(Z),e.unbindTexture()}}}const he=[],U=[];function De(w){if(w.samples>0){if(Ht(w)===!1){const _=w.textures,F=w.width,$=w.height;let Q=s.COLOR_BUFFER_BIT;const Z=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=i.get(w),ot=_.length>1;if(ot)for(let dt=0;dt<_.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let dt=0;dt<_.length;dt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ot){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[dt]);const qt=i.get(_[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qt,0)}s.blitFramebuffer(0,0,F,$,0,0,F,$,Q,s.NEAREST),l===!0&&(he.length=0,U.length=0,he.push(s.COLOR_ATTACHMENT0+dt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(he.push(Z),U.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,U)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ot)for(let dt=0;dt<_.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,yt.__webglColorRenderbuffer[dt]);const qt=i.get(_[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const _=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function Gt(w){return Math.min(n.maxSamples,w.samples)}function Ht(w){const _=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function wt(w){const _=a.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function ie(w,_){const F=w.colorSpace,$=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==Mn&&F!==yi&&(Yt.getTransfer(F)===Qt?($!==qe||Q!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function Tt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=G,this.setTexture2D=K,this.setTexture2DArray=X,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=zt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Ht}function Ep(s,t){function e(i,n=yi){let r;const a=Yt.getTransfer(n);if(i===fi)return s.UNSIGNED_BYTE;if(i===Kr)return s.UNSIGNED_SHORT_4_4_4_4;if(i===$r)return s.UNSIGNED_SHORT_5_5_5_1;if(i===No)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Do)return s.BYTE;if(i===Io)return s.SHORT;if(i===On)return s.UNSIGNED_SHORT;if(i===Zr)return s.INT;if(i===Hi)return s.UNSIGNED_INT;if(i===hi)return s.FLOAT;if(i===zn)return s.HALF_FLOAT;if(i===Uo)return s.ALPHA;if(i===Oo)return s.RGB;if(i===qe)return s.RGBA;if(i===Fo)return s.LUMINANCE;if(i===Bo)return s.LUMINANCE_ALPHA;if(i===hn)return s.DEPTH_COMPONENT;if(i===vn)return s.DEPTH_STENCIL;if(i===zo)return s.RED;if(i===Jr)return s.RED_INTEGER;if(i===ko)return s.RG;if(i===jr)return s.RG_INTEGER;if(i===Qr)return s.RGBA_INTEGER;if(i===ms||i===gs||i===vs||i===_s)if(a===Qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ms)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ms)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_s)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_r||i===Mr||i===Sr||i===xr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_r)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yr||i===Er||i===br)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yr||i===Er)return a===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===br)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Tr||i===wr||i===Ar||i===Cr||i===Rr||i===Lr||i===Pr||i===Dr||i===Ir||i===Nr||i===Ur||i===Or||i===Fr||i===Br)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tr)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wr)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ar)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cr)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rr)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lr)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pr)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dr)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ir)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nr)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ur)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Or)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fr)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Br)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ms||i===zr||i===kr)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ms)return a===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Go||i===Gr||i===Hr||i===Vr)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ms)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}class bp extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Wt extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tp={type:"move"};class er{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tp)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Wt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const wp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ap=`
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

}`;class Cp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new we,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new wi({vertexShader:wp,fragmentShader:Ap,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new W(new Oe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rp extends Sn{constructor(t,e){super();const i=this;let n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,g=null;const v=new Cp,m=e.getContextAttributes();let d=null,y=null;const T=[],x=[],O=new gt;let A=null;const C=new Fe;C.viewport=new le;const D=new Fe;D.viewport=new le;const E=[C,D],S=new bp;let R=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let et=T[Y];return et===void 0&&(et=new er,T[Y]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Y){let et=T[Y];return et===void 0&&(et=new er,T[Y]=et),et.getGripSpace()},this.getHand=function(Y){let et=T[Y];return et===void 0&&(et=new er,T[Y]=et),et.getHandSpace()};function B(Y){const et=x.indexOf(Y.inputSource);if(et===-1)return;const vt=T[et];vt!==void 0&&(vt.update(Y.inputSource,Y.frame,c||a),vt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function q(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",q),n.removeEventListener("inputsourceschange",K);for(let Y=0;Y<T.length;Y++){const et=x[Y];et!==null&&(x[Y]=null,T[Y].disconnect(et))}R=null,G=null,v.reset(),t.setRenderTarget(d),f=null,p=null,u=null,n=null,y=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(O.width,O.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(d=t.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",q),n.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(O),n.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,et),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Vi(f.framebufferWidth,f.framebufferHeight,{format:qe,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,vt=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?vn:hn,vt=m.stencil?gn:Hi);const Ct={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(n,e),p=u.createProjectionLayer(Ct),n.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new Vi(p.textureWidth,p.textureHeight,{format:qe,type:fi,depthTexture:new il(p.textureWidth,p.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Kt.setContext(n),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(Y){for(let et=0;et<Y.removed.length;et++){const vt=Y.removed[et],at=x.indexOf(vt);at>=0&&(x[at]=null,T[at].disconnect(vt))}for(let et=0;et<Y.added.length;et++){const vt=Y.added[et];let at=x.indexOf(vt);if(at===-1){for(let Dt=0;Dt<T.length;Dt++)if(Dt>=x.length){x.push(vt),at=Dt;break}else if(x[Dt]===null){x[Dt]=vt,at=Dt;break}if(at===-1)break}const Ct=T[at];Ct&&Ct.connect(vt)}}const X=new L,j=new L;function H(Y,et,vt){X.setFromMatrixPosition(et.matrixWorld),j.setFromMatrixPosition(vt.matrixWorld);const at=X.distanceTo(j),Ct=et.projectionMatrix.elements,Dt=vt.projectionMatrix.elements,zt=Ct[14]/(Ct[10]-1),re=Ct[14]/(Ct[10]+1),Xt=(Ct[9]+1)/Ct[5],he=(Ct[9]-1)/Ct[5],U=(Ct[8]-1)/Ct[0],De=(Dt[8]+1)/Dt[0],Gt=zt*U,Ht=zt*De,wt=at/(-U+De),ie=wt*-U;if(et.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ie),Y.translateZ(wt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ct[10]===-1)Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Tt=zt+wt,w=re+wt,_=Gt-ie,F=Ht+(at-ie),$=Xt*re/w*Tt,Q=he*re/w*Tt;Y.projectionMatrix.makePerspective(_,F,$,Q,Tt,w),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function nt(Y,et){et===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(et.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let et=Y.near,vt=Y.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(vt=v.depthFar)),S.near=D.near=C.near=et,S.far=D.far=C.far=vt,(R!==S.near||G!==S.far)&&(n.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,G=S.far),C.layers.mask=Y.layers.mask|2,D.layers.mask=Y.layers.mask|4,S.layers.mask=C.layers.mask|D.layers.mask;const at=Y.parent,Ct=S.cameras;nt(S,at);for(let Dt=0;Dt<Ct.length;Dt++)nt(Ct[Dt],at);Ct.length===2?H(S,C,D):S.projectionMatrix.copy(C.projectionMatrix),ht(Y,S,at)};function ht(Y,et,vt){vt===null?Y.matrix.copy(et.matrixWorld):(Y.matrix.copy(vt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(et.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Fn*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(Y){l=Y,p!==null&&(p.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let xt=null;function It(Y,et){if(h=et.getViewerPose(c||a),g=et,h!==null){const vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let at=!1;vt.length!==S.cameras.length&&(S.cameras.length=0,at=!0);for(let Dt=0;Dt<vt.length;Dt++){const zt=vt[Dt];let re=null;if(f!==null)re=f.getViewport(zt);else{const he=u.getViewSubImage(p,zt);re=he.viewport,Dt===0&&(t.setRenderTargetTextures(y,he.colorTexture,p.ignoreDepthValues?void 0:he.depthStencilTexture),t.setRenderTarget(y))}let Xt=E[Dt];Xt===void 0&&(Xt=new Fe,Xt.layers.enable(Dt),Xt.viewport=new le,E[Dt]=Xt),Xt.matrix.fromArray(zt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(zt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(re.x,re.y,re.width,re.height),Dt===0&&(S.matrix.copy(Xt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),at===!0&&S.cameras.push(Xt)}const Ct=n.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const Dt=u.getDepthInformation(vt[0]);Dt&&Dt.isValid&&Dt.texture&&v.init(t,Dt,n.renderState)}}for(let vt=0;vt<T.length;vt++){const at=x[vt],Ct=T[vt];at!==null&&Ct!==void 0&&Ct.update(at,et,c||a)}xt&&xt(Y,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}const Kt=new tl;Kt.setAnimationLoop(It),this.setAnimationLoop=function(Y){xt=Y},this.dispose=function(){}}}const Ii=new Qe,Lp=new ae;function Pp(s,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Jo(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function n(m,d,y,T,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,y,T):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ce&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ce&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const y=t.get(d),T=y.envMap,x=y.envMapRotation;T&&(m.envMap.value=T,Ii.copy(x),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),m.envMapRotation.value.setFromMatrix4(Lp.makeRotationFromEuler(Ii)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=T*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ce&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Dp(s,t,e,i){let n={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,T){const x=T.program;i.uniformBlockBinding(y,x)}function c(y,T){let x=n[y.id];x===void 0&&(g(y),x=h(y),n[y.id]=x,y.addEventListener("dispose",m));const O=T.program;i.updateUBOMapping(y,O);const A=t.render.frame;r[y.id]!==A&&(p(y),r[y.id]=A)}function h(y){const T=u();y.__bindingPointIndex=T;const x=s.createBuffer(),O=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,O,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,x),x}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const T=n[y.id],x=y.uniforms,O=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let A=0,C=x.length;A<C;A++){const D=Array.isArray(x[A])?x[A]:[x[A]];for(let E=0,S=D.length;E<S;E++){const R=D[E];if(f(R,A,E,O)===!0){const G=R.__offset,B=Array.isArray(R.value)?R.value:[R.value];let q=0;for(let K=0;K<B.length;K++){const X=B[K],j=v(X);typeof X=="number"||typeof X=="boolean"?(R.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,G+q,R.__data)):X.isMatrix3?(R.__data[0]=X.elements[0],R.__data[1]=X.elements[1],R.__data[2]=X.elements[2],R.__data[3]=0,R.__data[4]=X.elements[3],R.__data[5]=X.elements[4],R.__data[6]=X.elements[5],R.__data[7]=0,R.__data[8]=X.elements[6],R.__data[9]=X.elements[7],R.__data[10]=X.elements[8],R.__data[11]=0):(X.toArray(R.__data,q),q+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,G,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,T,x,O){const A=y.value,C=T+"_"+x;if(O[C]===void 0)return typeof A=="number"||typeof A=="boolean"?O[C]=A:O[C]=A.clone(),!0;{const D=O[C];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return O[C]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function g(y){const T=y.uniforms;let x=0;const O=16;for(let C=0,D=T.length;C<D;C++){const E=Array.isArray(T[C])?T[C]:[T[C]];for(let S=0,R=E.length;S<R;S++){const G=E[S],B=Array.isArray(G.value)?G.value:[G.value];for(let q=0,K=B.length;q<K;q++){const X=B[q],j=v(X),H=x%O,nt=H%j.boundary,ht=H+nt;x+=nt,ht!==0&&O-ht<j.storage&&(x+=O-ht),G.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=x,x+=j.storage}}}const A=x%O;return A>0&&(x+=O-A),y.__size=x,y.__cache={},this}function v(y){const T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=48,T.storage=48):y.isMatrix4?(T.boundary=64,T.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),T}function m(y){const T=y.target;T.removeEventListener("dispose",m);const x=a.indexOf(T.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(n[T.id]),delete n[T.id],delete r[T.id]}function d(){for(const y in n)s.deleteBuffer(n[y]);a=[],n={},r={}}return{bind:l,update:c,dispose:d}}class Ip{constructor(t={}){const{canvas:e=Mc(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,d=null;const y=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ue,this.toneMapping=bi,this.toneMappingExposure=1;const x=this;let O=!1,A=0,C=0,D=null,E=-1,S=null;const R=new le,G=new le;let B=null;const q=new kt(0);let K=0,X=e.width,j=e.height,H=1,nt=null,ht=null;const xt=new le(0,0,X,j),It=new le(0,0,X,j);let Kt=!1;const Y=new ia;let et=!1,vt=!1;const at=new ae,Ct=new ae,Dt=new L,zt=new le,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function he(){return D===null?H:1}let U=i;function De(M,I){return e.getContext(M,I)}try{const M={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yr}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",lt,!1),U===null){const I="webgl2";if(U=De(I,M),U===null)throw De(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Gt,Ht,wt,ie,Tt,w,_,F,$,Q,Z,yt,ot,dt,qt,tt,ft,At,Lt,pt,Vt,Ft,te,P;function rt(){Gt=new Fd(U),Gt.init(),Ft=new Ep(U,Gt),Ht=new Pd(U,Gt,t,Ft),wt=new Sp(U,Gt),Ht.reverseDepthBuffer&&p&&wt.buffers.depth.setReversed(!0),ie=new kd(U),Tt=new rp,w=new yp(U,Gt,wt,Tt,Ht,Ft,ie),_=new Id(x),F=new Od(x),$=new Yc(U),te=new Rd(U,$),Q=new Bd(U,$,ie,te),Z=new Hd(U,Q,$,ie),Lt=new Gd(U,Ht,w),tt=new Dd(Tt),yt=new sp(x,_,F,Gt,Ht,te,tt),ot=new Pp(x,Tt),dt=new op,qt=new fp(Gt),At=new Cd(x,_,F,wt,Z,f,l),ft=new _p(x,Z,Ht),P=new Dp(U,ie,Ht,wt),pt=new Ld(U,Gt,ie),Vt=new zd(U,Gt,ie),ie.programs=yt.programs,x.capabilities=Ht,x.extensions=Gt,x.properties=Tt,x.renderLists=dt,x.shadowMap=ft,x.state=wt,x.info=ie}rt();const V=new Rp(x,U);this.xr=V,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const M=Gt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Gt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(M){M!==void 0&&(H=M,this.setSize(X,j,!1))},this.getSize=function(M){return M.set(X,j)},this.setSize=function(M,I,z=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=M,j=I,e.width=Math.floor(M*H),e.height=Math.floor(I*H),z===!0&&(e.style.width=M+"px",e.style.height=I+"px"),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(X*H,j*H).floor()},this.setDrawingBufferSize=function(M,I,z){X=M,j=I,H=z,e.width=Math.floor(M*z),e.height=Math.floor(I*z),this.setViewport(0,0,M,I)},this.getCurrentViewport=function(M){return M.copy(R)},this.getViewport=function(M){return M.copy(xt)},this.setViewport=function(M,I,z,k){M.isVector4?xt.set(M.x,M.y,M.z,M.w):xt.set(M,I,z,k),wt.viewport(R.copy(xt).multiplyScalar(H).round())},this.getScissor=function(M){return M.copy(It)},this.setScissor=function(M,I,z,k){M.isVector4?It.set(M.x,M.y,M.z,M.w):It.set(M,I,z,k),wt.scissor(G.copy(It).multiplyScalar(H).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(M){wt.setScissorTest(Kt=M)},this.setOpaqueSort=function(M){nt=M},this.setTransparentSort=function(M){ht=M},this.getClearColor=function(M){return M.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(M=!0,I=!0,z=!0){let k=0;if(M){let N=!1;if(D!==null){const it=D.texture.format;N=it===Qr||it===jr||it===Jr}if(N){const it=D.texture.type,ct=it===fi||it===Hi||it===On||it===gn||it===Kr||it===$r,_t=At.getClearColor(),Mt=At.getClearAlpha(),Pt=_t.r,Ut=_t.g,St=_t.b;ct?(g[0]=Pt,g[1]=Ut,g[2]=St,g[3]=Mt,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Pt,v[1]=Ut,v[2]=St,v[3]=Mt,U.clearBufferiv(U.COLOR,0,v))}else k|=U.COLOR_BUFFER_BIT}I&&(k|=U.DEPTH_BUFFER_BIT),z&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),dt.dispose(),qt.dispose(),Tt.dispose(),_.dispose(),F.dispose(),Z.dispose(),te.dispose(),P.dispose(),yt.dispose(),V.dispose(),V.removeEventListener("sessionstart",ha),V.removeEventListener("sessionend",ua),Ai.stop()};function J(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const M=ie.autoReset,I=ft.enabled,z=ft.autoUpdate,k=ft.needsUpdate,N=ft.type;rt(),ie.autoReset=M,ft.enabled=I,ft.autoUpdate=z,ft.needsUpdate=k,ft.type=N}function lt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Nt(M){const I=M.target;I.removeEventListener("dispose",Nt),oe(I)}function oe(M){Se(M),Tt.remove(M)}function Se(M){const I=Tt.get(M).programs;I!==void 0&&(I.forEach(function(z){yt.releaseProgram(z)}),M.isShaderMaterial&&yt.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,z,k,N,it){I===null&&(I=re);const ct=N.isMesh&&N.matrixWorld.determinant()<0,_t=dl(M,I,z,k,N);wt.setMaterial(k,ct);let Mt=z.index,Pt=1;if(k.wireframe===!0){if(Mt=Q.getWireframeAttribute(z),Mt===void 0)return;Pt=2}const Ut=z.drawRange,St=z.attributes.position;let Zt=Ut.start*Pt,ee=(Ut.start+Ut.count)*Pt;it!==null&&(Zt=Math.max(Zt,it.start*Pt),ee=Math.min(ee,(it.start+it.count)*Pt)),Mt!==null?(Zt=Math.max(Zt,0),ee=Math.min(ee,Mt.count)):St!=null&&(Zt=Math.max(Zt,0),ee=Math.min(ee,St.count));const ne=ee-Zt;if(ne<0||ne===1/0)return;te.setup(N,k,_t,z,Mt);let Ae,$t=pt;if(Mt!==null&&(Ae=$.get(Mt),$t=Vt,$t.setIndex(Ae)),N.isMesh)k.wireframe===!0?(wt.setLineWidth(k.wireframeLinewidth*he()),$t.setMode(U.LINES)):$t.setMode(U.TRIANGLES);else if(N.isLine){let Et=k.linewidth;Et===void 0&&(Et=1),wt.setLineWidth(Et*he()),N.isLineSegments?$t.setMode(U.LINES):N.isLineLoop?$t.setMode(U.LINE_LOOP):$t.setMode(U.LINE_STRIP)}else N.isPoints?$t.setMode(U.POINTS):N.isSprite&&$t.setMode(U.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)$t.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))$t.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Et=N._multiDrawStarts,ii=N._multiDrawCounts,Jt=N._multiDrawCount,ke=Mt?$.get(Mt).bytesPerElement:1,Wi=Tt.get(k).currentProgram.getUniforms();for(let Re=0;Re<Jt;Re++)Wi.setValue(U,"_gl_DrawID",Re),$t.render(Et[Re]/ke,ii[Re])}else if(N.isInstancedMesh)$t.renderInstances(Zt,ne,N.count);else if(z.isInstancedBufferGeometry){const Et=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,ii=Math.min(z.instanceCount,Et);$t.renderInstances(Zt,ne,ii)}else $t.render(Zt,ne)};function jt(M,I,z){M.transparent===!0&&M.side===ci&&M.forceSinglePass===!1?(M.side=Ce,M.needsUpdate=!0,Wn(M,I,z),M.side=Ti,M.needsUpdate=!0,Wn(M,I,z),M.side=ci):Wn(M,I,z)}this.compile=function(M,I,z=null){z===null&&(z=M),d=qt.get(z),d.init(I),T.push(d),z.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),M!==z&&M.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();const k=new Set;return M.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const it=N.material;if(it)if(Array.isArray(it))for(let ct=0;ct<it.length;ct++){const _t=it[ct];jt(_t,z,N),k.add(_t)}else jt(it,z,N),k.add(it)}),T.pop(),d=null,k},this.compileAsync=function(M,I,z=null){const k=this.compile(M,I,z);return new Promise(N=>{function it(){if(k.forEach(function(ct){Tt.get(ct).currentProgram.isReady()&&k.delete(ct)}),k.size===0){N(M);return}setTimeout(it,10)}Gt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let ze=null;function ei(M){ze&&ze(M)}function ha(){Ai.stop()}function ua(){Ai.start()}const Ai=new tl;Ai.setAnimationLoop(ei),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(M){ze=M,V.setAnimationLoop(M),M===null?Ai.stop():Ai.start()},V.addEventListener("sessionstart",ha),V.addEventListener("sessionend",ua),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(I),I=V.getCamera()),M.isScene===!0&&M.onBeforeRender(x,M,I,D),d=qt.get(M,T.length),d.init(I),T.push(d),Ct.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Y.setFromProjectionMatrix(Ct),vt=this.localClippingEnabled,et=tt.init(this.clippingPlanes,vt),m=dt.get(M,y.length),m.init(),y.push(m),V.enabled===!0&&V.isPresenting===!0){const it=x.xr.getDepthSensingMesh();it!==null&&As(it,I,-1/0,x.sortObjects)}As(M,I,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(nt,ht),Xt=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Xt&&At.addToRenderList(m,M),this.info.render.frame++,et===!0&&tt.beginShadows();const z=d.state.shadowsArray;ft.render(z,M,I),et===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=m.opaque,N=m.transmissive;if(d.setupLights(),I.isArrayCamera){const it=I.cameras;if(N.length>0)for(let ct=0,_t=it.length;ct<_t;ct++){const Mt=it[ct];fa(k,N,M,Mt)}Xt&&At.render(M);for(let ct=0,_t=it.length;ct<_t;ct++){const Mt=it[ct];da(m,M,Mt,Mt.viewport)}}else N.length>0&&fa(k,N,M,I),Xt&&At.render(M),da(m,M,I);D!==null&&(w.updateMultisampleRenderTarget(D),w.updateRenderTargetMipmap(D)),M.isScene===!0&&M.onAfterRender(x,M,I),te.resetDefaultState(),E=-1,S=null,T.pop(),T.length>0?(d=T[T.length-1],et===!0&&tt.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function As(M,I,z,k){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)d.pushLight(M),M.castShadow&&d.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Y.intersectsSprite(M)){k&&zt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ct);const ct=Z.update(M),_t=M.material;_t.visible&&m.push(M,ct,_t,z,zt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Y.intersectsObject(M))){const ct=Z.update(M),_t=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),zt.copy(M.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),zt.copy(ct.boundingSphere.center)),zt.applyMatrix4(M.matrixWorld).applyMatrix4(Ct)),Array.isArray(_t)){const Mt=ct.groups;for(let Pt=0,Ut=Mt.length;Pt<Ut;Pt++){const St=Mt[Pt],Zt=_t[St.materialIndex];Zt&&Zt.visible&&m.push(M,ct,Zt,z,zt.z,St)}}else _t.visible&&m.push(M,ct,_t,z,zt.z,null)}}const it=M.children;for(let ct=0,_t=it.length;ct<_t;ct++)As(it[ct],I,z,k)}function da(M,I,z,k){const N=M.opaque,it=M.transmissive,ct=M.transparent;d.setupLightsView(z),et===!0&&tt.setGlobalState(x.clippingPlanes,z),k&&wt.viewport(R.copy(k)),N.length>0&&Vn(N,I,z),it.length>0&&Vn(it,I,z),ct.length>0&&Vn(ct,I,z),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function fa(M,I,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[k.id]===void 0&&(d.state.transmissionRenderTarget[k.id]=new Vi(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?zn:fi,minFilter:ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));const it=d.state.transmissionRenderTarget[k.id],ct=k.viewport||R;it.setSize(ct.z,ct.w);const _t=x.getRenderTarget();x.setRenderTarget(it),x.getClearColor(q),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),Xt&&At.render(z);const Mt=x.toneMapping;x.toneMapping=bi;const Pt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),d.setupLightsView(k),et===!0&&tt.setGlobalState(x.clippingPlanes,k),Vn(M,z,k),w.updateMultisampleRenderTarget(it),w.updateRenderTargetMipmap(it),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let St=0,Zt=I.length;St<Zt;St++){const ee=I[St],ne=ee.object,Ae=ee.geometry,$t=ee.material,Et=ee.group;if($t.side===ci&&ne.layers.test(k.layers)){const ii=$t.side;$t.side=Ce,$t.needsUpdate=!0,pa(ne,z,k,Ae,$t,Et),$t.side=ii,$t.needsUpdate=!0,Ut=!0}}Ut===!0&&(w.updateMultisampleRenderTarget(it),w.updateRenderTargetMipmap(it))}x.setRenderTarget(_t),x.setClearColor(q,K),Pt!==void 0&&(k.viewport=Pt),x.toneMapping=Mt}function Vn(M,I,z){const k=I.isScene===!0?I.overrideMaterial:null;for(let N=0,it=M.length;N<it;N++){const ct=M[N],_t=ct.object,Mt=ct.geometry,Pt=k===null?ct.material:k,Ut=ct.group;_t.layers.test(z.layers)&&pa(_t,I,z,Mt,Pt,Ut)}}function pa(M,I,z,k,N,it){M.onBeforeRender(x,I,z,k,N,it),M.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),N.onBeforeRender(x,I,z,k,M,it),N.transparent===!0&&N.side===ci&&N.forceSinglePass===!1?(N.side=Ce,N.needsUpdate=!0,x.renderBufferDirect(z,I,k,N,M,it),N.side=Ti,N.needsUpdate=!0,x.renderBufferDirect(z,I,k,N,M,it),N.side=ci):x.renderBufferDirect(z,I,k,N,M,it),M.onAfterRender(x,I,z,k,N,it)}function Wn(M,I,z){I.isScene!==!0&&(I=re);const k=Tt.get(M),N=d.state.lights,it=d.state.shadowsArray,ct=N.state.version,_t=yt.getParameters(M,N.state,it,I,z),Mt=yt.getProgramCacheKey(_t);let Pt=k.programs;k.environment=M.isMeshStandardMaterial?I.environment:null,k.fog=I.fog,k.envMap=(M.isMeshStandardMaterial?F:_).get(M.envMap||k.environment),k.envMapRotation=k.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,Pt===void 0&&(M.addEventListener("dispose",Nt),Pt=new Map,k.programs=Pt);let Ut=Pt.get(Mt);if(Ut!==void 0){if(k.currentProgram===Ut&&k.lightsStateVersion===ct)return ga(M,_t),Ut}else _t.uniforms=yt.getUniforms(M),M.onBeforeCompile(_t,x),Ut=yt.acquireProgram(_t,Mt),Pt.set(Mt,Ut),k.uniforms=_t.uniforms;const St=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(St.clippingPlanes=tt.uniform),ga(M,_t),k.needsLights=pl(M),k.lightsStateVersion=ct,k.needsLights&&(St.ambientLightColor.value=N.state.ambient,St.lightProbe.value=N.state.probe,St.directionalLights.value=N.state.directional,St.directionalLightShadows.value=N.state.directionalShadow,St.spotLights.value=N.state.spot,St.spotLightShadows.value=N.state.spotShadow,St.rectAreaLights.value=N.state.rectArea,St.ltc_1.value=N.state.rectAreaLTC1,St.ltc_2.value=N.state.rectAreaLTC2,St.pointLights.value=N.state.point,St.pointLightShadows.value=N.state.pointShadow,St.hemisphereLights.value=N.state.hemi,St.directionalShadowMap.value=N.state.directionalShadowMap,St.directionalShadowMatrix.value=N.state.directionalShadowMatrix,St.spotShadowMap.value=N.state.spotShadowMap,St.spotLightMatrix.value=N.state.spotLightMatrix,St.spotLightMap.value=N.state.spotLightMap,St.pointShadowMap.value=N.state.pointShadowMap,St.pointShadowMatrix.value=N.state.pointShadowMatrix),k.currentProgram=Ut,k.uniformsList=null,Ut}function ma(M){if(M.uniformsList===null){const I=M.currentProgram.getUniforms();M.uniformsList=Ss.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function ga(M,I){const z=Tt.get(M);z.outputColorSpace=I.outputColorSpace,z.batching=I.batching,z.batchingColor=I.batchingColor,z.instancing=I.instancing,z.instancingColor=I.instancingColor,z.instancingMorph=I.instancingMorph,z.skinning=I.skinning,z.morphTargets=I.morphTargets,z.morphNormals=I.morphNormals,z.morphColors=I.morphColors,z.morphTargetsCount=I.morphTargetsCount,z.numClippingPlanes=I.numClippingPlanes,z.numIntersection=I.numClipIntersection,z.vertexAlphas=I.vertexAlphas,z.vertexTangents=I.vertexTangents,z.toneMapping=I.toneMapping}function dl(M,I,z,k,N){I.isScene!==!0&&(I=re),w.resetTextureUnits();const it=I.fog,ct=k.isMeshStandardMaterial?I.environment:null,_t=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Mn,Mt=(k.isMeshStandardMaterial?F:_).get(k.envMap||ct),Pt=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ut=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),St=!!z.morphAttributes.position,Zt=!!z.morphAttributes.normal,ee=!!z.morphAttributes.color;let ne=bi;k.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ne=x.toneMapping);const Ae=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,$t=Ae!==void 0?Ae.length:0,Et=Tt.get(k),ii=d.state.lights;if(et===!0&&(vt===!0||M!==S)){const Ie=M===S&&k.id===E;tt.setState(k,M,Ie)}let Jt=!1;k.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==ii.state.version||Et.outputColorSpace!==_t||N.isBatchedMesh&&Et.batching===!1||!N.isBatchedMesh&&Et.batching===!0||N.isBatchedMesh&&Et.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Et.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Et.instancing===!1||!N.isInstancedMesh&&Et.instancing===!0||N.isSkinnedMesh&&Et.skinning===!1||!N.isSkinnedMesh&&Et.skinning===!0||N.isInstancedMesh&&Et.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Et.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Et.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Et.instancingMorph===!1&&N.morphTexture!==null||Et.envMap!==Mt||k.fog===!0&&Et.fog!==it||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==tt.numPlanes||Et.numIntersection!==tt.numIntersection)||Et.vertexAlphas!==Pt||Et.vertexTangents!==Ut||Et.morphTargets!==St||Et.morphNormals!==Zt||Et.morphColors!==ee||Et.toneMapping!==ne||Et.morphTargetsCount!==$t)&&(Jt=!0):(Jt=!0,Et.__version=k.version);let ke=Et.currentProgram;Jt===!0&&(ke=Wn(k,I,N));let Wi=!1,Re=!1,En=!1;const se=ke.getUniforms(),Ze=Et.uniforms;if(wt.useProgram(ke.program)&&(Wi=!0,Re=!0,En=!0),k.id!==E&&(E=k.id,Re=!0),Wi||S!==M){wt.buffers.depth.getReversed()?(at.copy(M.projectionMatrix),xc(at),yc(at),se.setValue(U,"projectionMatrix",at)):se.setValue(U,"projectionMatrix",M.projectionMatrix),se.setValue(U,"viewMatrix",M.matrixWorldInverse);const pi=se.map.cameraPosition;pi!==void 0&&pi.setValue(U,Dt.setFromMatrixPosition(M.matrixWorld)),Ht.logarithmicDepthBuffer&&se.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&se.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),S!==M&&(S=M,Re=!0,En=!0)}if(N.isSkinnedMesh){se.setOptional(U,N,"bindMatrix"),se.setOptional(U,N,"bindMatrixInverse");const Ie=N.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),se.setValue(U,"boneTexture",Ie.boneTexture,w))}N.isBatchedMesh&&(se.setOptional(U,N,"batchingTexture"),se.setValue(U,"batchingTexture",N._matricesTexture,w),se.setOptional(U,N,"batchingIdTexture"),se.setValue(U,"batchingIdTexture",N._indirectTexture,w),se.setOptional(U,N,"batchingColorTexture"),N._colorsTexture!==null&&se.setValue(U,"batchingColorTexture",N._colorsTexture,w));const bn=z.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&Lt.update(N,z,ke),(Re||Et.receiveShadow!==N.receiveShadow)&&(Et.receiveShadow=N.receiveShadow,se.setValue(U,"receiveShadow",N.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Ze.envMap.value=Mt,Ze.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&I.environment!==null&&(Ze.envMapIntensity.value=I.environmentIntensity),Re&&(se.setValue(U,"toneMappingExposure",x.toneMappingExposure),Et.needsLights&&fl(Ze,En),it&&k.fog===!0&&ot.refreshFogUniforms(Ze,it),ot.refreshMaterialUniforms(Ze,k,H,j,d.state.transmissionRenderTarget[M.id]),Ss.upload(U,ma(Et),Ze,w)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ss.upload(U,ma(Et),Ze,w),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&se.setValue(U,"center",N.center),se.setValue(U,"modelViewMatrix",N.modelViewMatrix),se.setValue(U,"normalMatrix",N.normalMatrix),se.setValue(U,"modelMatrix",N.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Ie=k.uniformsGroups;for(let pi=0,mi=Ie.length;pi<mi;pi++){const va=Ie[pi];P.update(va,ke),P.bind(va,ke)}}return ke}function fl(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function pl(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(M,I,z){Tt.get(M.texture).__webglTexture=I,Tt.get(M.depthTexture).__webglTexture=z;const k=Tt.get(M);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=z===void 0,k.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,I){const z=Tt.get(M);z.__webglFramebuffer=I,z.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,z=0){D=M,A=I,C=z;let k=!0,N=null,it=!1,ct=!1;if(M){const Mt=Tt.get(M);if(Mt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(U.FRAMEBUFFER,null),k=!1;else if(Mt.__webglFramebuffer===void 0)w.setupRenderTarget(M);else if(Mt.__hasExternalTextures)w.rebindTextures(M,Tt.get(M.texture).__webglTexture,Tt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const St=M.depthTexture;if(Mt.__boundDepthTexture!==St){if(St!==null&&Tt.has(St)&&(M.width!==St.image.width||M.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(M)}}const Pt=M.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ct=!0);const Ut=Tt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ut[I])?N=Ut[I][z]:N=Ut[I],it=!0):M.samples>0&&w.useMultisampledRTT(M)===!1?N=Tt.get(M).__webglMultisampledFramebuffer:Array.isArray(Ut)?N=Ut[z]:N=Ut,R.copy(M.viewport),G.copy(M.scissor),B=M.scissorTest}else R.copy(xt).multiplyScalar(H).floor(),G.copy(It).multiplyScalar(H).floor(),B=Kt;if(wt.bindFramebuffer(U.FRAMEBUFFER,N)&&k&&wt.drawBuffers(M,N),wt.viewport(R),wt.scissor(G),wt.setScissorTest(B),it){const Mt=Tt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+I,Mt.__webglTexture,z)}else if(ct){const Mt=Tt.get(M.texture),Pt=I||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.__webglTexture,z||0,Pt)}E=-1},this.readRenderTargetPixels=function(M,I,z,k,N,it,ct){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Tt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ct!==void 0&&(_t=_t[ct]),_t){wt.bindFramebuffer(U.FRAMEBUFFER,_t);try{const Mt=M.texture,Pt=Mt.format,Ut=Mt.type;if(!Ht.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-k&&z>=0&&z<=M.height-N&&U.readPixels(I,z,k,N,Ft.convert(Pt),Ft.convert(Ut),it)}finally{const Mt=D!==null?Tt.get(D).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(M,I,z,k,N,it,ct){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Tt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ct!==void 0&&(_t=_t[ct]),_t){const Mt=M.texture,Pt=Mt.format,Ut=Mt.type;if(!Ht.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=M.width-k&&z>=0&&z<=M.height-N){wt.bindFramebuffer(U.FRAMEBUFFER,_t);const St=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,St),U.bufferData(U.PIXEL_PACK_BUFFER,it.byteLength,U.STREAM_READ),U.readPixels(I,z,k,N,Ft.convert(Pt),Ft.convert(Ut),0);const Zt=D!==null?Tt.get(D).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,Zt);const ee=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Sc(U,ee,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,St),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,it),U.deleteBuffer(St),U.deleteSync(ee),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,I=null,z=0){M.isTexture!==!0&&(Ln("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,M=arguments[1]);const k=Math.pow(2,-z),N=Math.floor(M.image.width*k),it=Math.floor(M.image.height*k),ct=I!==null?I.x:0,_t=I!==null?I.y:0;w.setTexture2D(M,0),U.copyTexSubImage2D(U.TEXTURE_2D,z,0,0,ct,_t,N,it),wt.unbindTexture()},this.copyTextureToTexture=function(M,I,z=null,k=null,N=0){M.isTexture!==!0&&(Ln("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,M=arguments[1],I=arguments[2],N=arguments[3]||0,z=null);let it,ct,_t,Mt,Pt,Ut,St,Zt,ee;const ne=M.isCompressedTexture?M.mipmaps[N]:M.image;z!==null?(it=z.max.x-z.min.x,ct=z.max.y-z.min.y,_t=z.isBox3?z.max.z-z.min.z:1,Mt=z.min.x,Pt=z.min.y,Ut=z.isBox3?z.min.z:0):(it=ne.width,ct=ne.height,_t=ne.depth||1,Mt=0,Pt=0,Ut=0),k!==null?(St=k.x,Zt=k.y,ee=k.z):(St=0,Zt=0,ee=0);const Ae=Ft.convert(I.format),$t=Ft.convert(I.type);let Et;I.isData3DTexture?(w.setTexture3D(I,0),Et=U.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(w.setTexture2DArray(I,0),Et=U.TEXTURE_2D_ARRAY):(w.setTexture2D(I,0),Et=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,I.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,I.unpackAlignment);const ii=U.getParameter(U.UNPACK_ROW_LENGTH),Jt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ke=U.getParameter(U.UNPACK_SKIP_PIXELS),Wi=U.getParameter(U.UNPACK_SKIP_ROWS),Re=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ne.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ne.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Mt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Pt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ut);const En=M.isDataArrayTexture||M.isData3DTexture,se=I.isDataArrayTexture||I.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){const Ze=Tt.get(M),bn=Tt.get(I),Ie=Tt.get(Ze.__renderTarget),pi=Tt.get(bn.__renderTarget);wt.bindFramebuffer(U.READ_FRAMEBUFFER,Ie.__webglFramebuffer),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,pi.__webglFramebuffer);for(let mi=0;mi<_t;mi++)En&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Tt.get(M).__webglTexture,N,Ut+mi),M.isDepthTexture?(se&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Tt.get(I).__webglTexture,N,ee+mi),U.blitFramebuffer(Mt,Pt,it,ct,St,Zt,it,ct,U.DEPTH_BUFFER_BIT,U.NEAREST)):se?U.copyTexSubImage3D(Et,N,St,Zt,ee+mi,Mt,Pt,it,ct):U.copyTexSubImage2D(Et,N,St,Zt,ee+mi,Mt,Pt,it,ct);wt.bindFramebuffer(U.READ_FRAMEBUFFER,null),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else se?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Et,N,St,Zt,ee,it,ct,_t,Ae,$t,ne.data):I.isCompressedArrayTexture?U.compressedTexSubImage3D(Et,N,St,Zt,ee,it,ct,_t,Ae,ne.data):U.texSubImage3D(Et,N,St,Zt,ee,it,ct,_t,Ae,$t,ne):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,N,St,Zt,it,ct,Ae,$t,ne.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,N,St,Zt,ne.width,ne.height,Ae,ne.data):U.texSubImage2D(U.TEXTURE_2D,N,St,Zt,it,ct,Ae,$t,ne);U.pixelStorei(U.UNPACK_ROW_LENGTH,ii),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Jt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ke),U.pixelStorei(U.UNPACK_SKIP_ROWS,Wi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Re),N===0&&I.generateMipmaps&&U.generateMipmap(Et),wt.unbindTexture()},this.copyTextureToTexture3D=function(M,I,z=null,k=null,N=0){return M.isTexture!==!0&&(Ln("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,k=arguments[1]||null,M=arguments[2],I=arguments[3],N=arguments[4]||0),Ln('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,I,z,k,N)},this.initRenderTarget=function(M){Tt.get(M).__webglFramebuffer===void 0&&w.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?w.setTextureCube(M,0):M.isData3DTexture?w.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?w.setTexture2DArray(M,0):w.setTexture2D(M,0),wt.unbindTexture()},this.resetState=function(){A=0,C=0,D=null,wt.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}}class sa{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=i}clone(){return new sa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Np extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class dn extends we{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ti{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);const h=i[n],p=i[n+1]-h,f=(a-h)/p;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);const a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new gt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new L,n=[],r=[],a=[],o=new L,l=new ae;for(let f=0;f<=t;f++){const g=f/t;n[f]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),p=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(_e(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(_e(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(n[g],f*g)),a[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ra extends ti{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){const i=e,n=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Up extends ra{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function aa(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,f*=h,n(a,o,p,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+i*o}}}const ds=new L,ir=new aa,nr=new aa,sr=new aa;class Op extends ti{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new L){const i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(ds.subVectors(n[0],n[1]).add(n[0]),c=ds);const u=n[o%r],p=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(ds.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=ds),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ir.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,g,v,m),nr.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,g,v,m),sr.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(ir.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),nr.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),sr.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return i.set(ir.calc(l),nr.calc(l),sr.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new L().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function _o(s,t,e,i,n){const r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function Fp(s,t){const e=1-s;return e*e*t}function Bp(s,t){return 2*(1-s)*s*t}function zp(s,t){return s*s*t}function Nn(s,t,e,i){return Fp(s,t)+Bp(s,e)+zp(s,i)}function kp(s,t){const e=1-s;return e*e*e*t}function Gp(s,t){const e=1-s;return 3*e*e*s*t}function Hp(s,t){return 3*(1-s)*s*s*t}function Vp(s,t){return s*s*s*t}function Un(s,t,e,i,n){return kp(s,t)+Gp(s,e)+Hp(s,i)+Vp(s,n)}class ol extends ti{constructor(t=new gt,e=new gt,i=new gt,n=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new gt){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Un(t,n.x,r.x,a.x,o.x),Un(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wp extends ti{constructor(t=new L,e=new L,i=new L,n=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new L){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Un(t,n.x,r.x,a.x,o.x),Un(t,n.y,r.y,a.y,o.y),Un(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ll extends ti{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xp extends ti{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cl extends ti{constructor(t=new gt,e=new gt,i=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new gt){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Nn(t,n.x,r.x,a.x),Nn(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qp extends ti{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Nn(t,n.x,r.x,a.x),Nn(t,n.y,r.y,a.y),Nn(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hl extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(_o(o,l.x,c.x,h.x,u.x),_o(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new gt().fromArray(n))}return this}}var Mo=Object.freeze({__proto__:null,ArcCurve:Up,CatmullRomCurve3:Op,CubicBezierCurve:ol,CubicBezierCurve3:Wp,EllipseCurve:ra,LineCurve:ll,LineCurve3:Xp,QuadraticBezierCurve:cl,QuadraticBezierCurve3:qp,SplineCurve:hl});class Yp extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mo[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let r=0;for(;r<n.length;){if(n[r]>=i){const a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,r=this.curves;n<r.length;n++){const a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new Mo[n.type]().fromJSON(n))}return this}}class Zp extends Yp{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new ll(this.currentPoint.clone(),new gt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const r=new cl(this.currentPoint.clone(),new gt(t,e),new gt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){const o=new ol(this.currentPoint.clone(),new gt(t,e),new gt(i,n),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new hl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){const c=new ra(t,e,i,n,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class oa extends Be{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=_e(n,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new L,p=new gt,f=new L,g=new L,v=new L;let m=0,d=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,f.x=d*1,f.y=-m,f.z=d*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,f.x=d*1,f.y=-m,f.z=d*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=e;y++){const T=i+y*h*n,x=Math.sin(T),O=Math.cos(T);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*x,u.y=t[A].y,u.z=t[A].x*O,a.push(u.x,u.y,u.z),p.x=y/e,p.y=A/(t.length-1),o.push(p.x,p.y);const C=l[3*A+0]*x,D=l[3*A+1],E=l[3*A+0]*O;c.push(C,D,E)}}for(let y=0;y<e;y++)for(let T=0;T<t.length-1;T++){const x=T+y*t.length,O=x,A=x+t.length,C=x+t.length+1,D=x+1;r.push(O,A,D),r.push(C,D,A)}this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("uv",new ce(o,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oa(t.points,t.segments,t.phiStart,t.phiLength)}}class Es extends oa{constructor(t=1,e=1,i=4,n=8){const r=new Zp;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:n}}static fromJSON(t){return new Es(t.radius,t.length,t.capSegments,t.radialSegments)}}class la extends Be{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new L,h=new gt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){const f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new la(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ee extends Be{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),r=Math.floor(r);const h=[],u=[],p=[],f=[];let g=0;const v=[],m=i/2;let d=0;y(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(p,3)),this.setAttribute("uv",new ce(f,2));function y(){const x=new L,O=new L;let A=0;const C=(e-t)/i;for(let D=0;D<=r;D++){const E=[],S=D/r,R=S*(e-t)+t;for(let G=0;G<=n;G++){const B=G/n,q=B*l+o,K=Math.sin(q),X=Math.cos(q);O.x=R*K,O.y=-S*i+m,O.z=R*X,u.push(O.x,O.y,O.z),x.set(K,C,X).normalize(),p.push(x.x,x.y,x.z),f.push(B,1-S),E.push(g++)}v.push(E)}for(let D=0;D<n;D++)for(let E=0;E<r;E++){const S=v[E][D],R=v[E+1][D],G=v[E+1][D+1],B=v[E][D+1];(t>0||E!==0)&&(h.push(S,R,B),A+=3),(e>0||E!==r-1)&&(h.push(R,G,B),A+=3)}c.addGroup(d,A,0),d+=A}function T(x){const O=g,A=new gt,C=new L;let D=0;const E=x===!0?t:e,S=x===!0?1:-1;for(let G=1;G<=n;G++)u.push(0,m*S,0),p.push(0,S,0),f.push(.5,.5),g++;const R=g;for(let G=0;G<=n;G++){const q=G/n*l+o,K=Math.cos(q),X=Math.sin(q);C.x=E*X,C.y=m*S,C.z=E*K,u.push(C.x,C.y,C.z),p.push(0,S,0),A.x=K*.5+.5,A.y=X*.5*S+.5,f.push(A.x,A.y),g++}for(let G=0;G<n;G++){const B=O+G,q=R+G;x===!0?h.push(q,q+1,B):h.push(q+1,q,B),D+=3}c.addGroup(d,D,x===!0?1:2),d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ve extends Be{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new L,p=new L,f=[],g=[],v=[],m=[];for(let d=0;d<=i;d++){const y=[],T=d/i;let x=0;d===0&&a===0?x=.5/e:d===i&&l===Math.PI&&(x=-.5/e);for(let O=0;O<=e;O++){const A=O/e;u.x=-t*Math.cos(n+A*r)*Math.sin(a+T*o),u.y=t*Math.cos(a+T*o),u.z=t*Math.sin(n+A*r)*Math.sin(a+T*o),g.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(A+x,1-T),y.push(c++)}h.push(y)}for(let d=0;d<i;d++)for(let y=0;y<e;y++){const T=h[d][y+1],x=h[d][y],O=h[d+1][y],A=h[d+1][y+1];(d!==0||a>0)&&f.push(T,x,A),(d!==i-1||l<Math.PI)&&f.push(x,O,A)}this.setIndex(f),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ve(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ca extends Be{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);const a=[],o=[],l=[],c=[],h=new L,u=new L,p=new L;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){const v=g/n*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){const v=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,d=(n+1)*(f-1)+g,y=(n+1)*f+g;a.push(v,m,y),a.push(m,d,y)}this.setIndex(a),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ca(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class bt extends Hn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ul extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Kp extends ul{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const rr=new ae,So=new L,xo=new L;class $p{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ia,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;So.setFromMatrixPosition(t.matrixWorld),e.position.copy(So),xo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xo),e.updateMatrixWorld(),rr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(rr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Jp extends $p{constructor(){super(new el(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jp extends ul{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new Jp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yr);const ge={SMALL:{mode:"SMALL",scale:.5,height:.9,radius:.28,weight:.42,jumpVelocity:8.6,launchSpeedMult:.85,bounceMult:.82,label:"TINY"},NORMAL:{mode:"NORMAL",scale:1,height:1.8,radius:.54,weight:1,jumpVelocity:11.4,launchSpeedMult:1,bounceMult:1,label:"NORMAL"},GIANT:{mode:"GIANT",scale:1.5,height:2.7,radius:.82,weight:2.45,jumpVelocity:16,launchSpeedMult:1.28,bounceMult:1.32,label:"GIANT"}},Rt=7.2,Ni=11.6,yo=23.2,Qp=34,ue=6.2,an={low_gravity:{id:"low_gravity",title:"LOW GRAVITY",shortDesc:"FLOATY JUMPS!",color:"#38bdf8",skyTop:3874191,skyBottom:8246268,fogColor:6797559,duration:8.5,gravityMult:.56,bounceMult:1.15,frictionMult:1,lavaActive:!1,worldScale:1,reverseGravity:!1,rotationAmplitude:0},high_gravity:{id:"high_gravity",title:"HIGH GRAVITY",shortDesc:"HEAVY! WATCH BRIDGES!",color:"#f97316",skyTop:10105874,skyBottom:16628340,fogColor:16096854,duration:7.5,gravityMult:1.48,bounceMult:.72,frictionMult:1.18,lavaActive:!1,worldScale:1,reverseGravity:!1,rotationAmplitude:0},bounce_world:{id:"bounce_world",title:"BOUNCE WORLD",shortDesc:"SUPER BOUNCY FLOORS!",color:"#ec4899",skyTop:8788367,skyBottom:16361684,fogColor:15764672,duration:8,gravityMult:.94,bounceMult:1.95,frictionMult:.9,lavaActive:!1,worldScale:1,reverseGravity:!1,rotationAmplitude:0},slippery_world:{id:"slippery_world",title:"SLIPPERY WORLD",shortDesc:"ICY! GIANT SLIDES!",color:"#22d3ee",skyTop:947344,skyBottom:13630206,fogColor:10875900,duration:8,gravityMult:1,bounceMult:1,frictionMult:.24,lavaActive:!1,worldScale:1,reverseGravity:!1,rotationAmplitude:0},lava_rising:{id:"lava_rising",title:"LAVA RISING!",shortDesc:"FLOOR IS LAVA!",color:"#ef4444",skyTop:8330525,skyBottom:16486972,fogColor:14242616,duration:8.5,gravityMult:1,bounceMult:1,frictionMult:1,lavaActive:!0,worldScale:1,reverseGravity:!1,rotationAmplitude:0},giant_world:{id:"giant_world",title:"GIANT WORLD",shortDesc:"MEGA OBSTACLES!",color:"#a855f7",skyTop:5774471,skyBottom:14202110,fogColor:12616956,duration:8,gravityMult:1,bounceMult:1,frictionMult:1,lavaActive:!1,worldScale:1.24,reverseGravity:!1,rotationAmplitude:0},reverse_gravity:{id:"reverse_gravity",title:"REVERSE GRAVITY",shortDesc:"UPSIDE-DOWN RUN!",color:"#10b981",skyTop:413243,skyBottom:7268279,fogColor:3462041,duration:7.5,gravityMult:.92,bounceMult:1,frictionMult:1,lavaActive:!1,worldScale:1,reverseGravity:!0,rotationAmplitude:0},chaos_rotation:{id:"chaos_rotation",title:"CHAOS ROTATION",shortDesc:"WHOA! SPINNING WORLD!",color:"#eab308",skyTop:1981066,skyBottom:16707722,fogColor:6333946,duration:8,gravityMult:1,bounceMult:1,frictionMult:.72,lavaActive:!1,worldScale:1,reverseGravity:!1,rotationAmplitude:.2}},Xr=[{id:"coral",name:"BLOOP",cost:0,body:16734815,limb:16728136,accent:16765286,belly:16771286,sprout:4906624,swatch:"linear-gradient(135deg,#ff5a5f 60%,#ffd166 100%)"},{id:"mint",name:"MOCHI",cost:50,body:3003583,limb:889992,accent:16707722,belly:15793658,sprout:16478597,swatch:"linear-gradient(135deg,#2dd4bf 60%,#f0fdfa 100%)"},{id:"berry",name:"BUBBLES",cost:100,body:16731533,limb:14753140,accent:3729663,belly:16773366,sprout:16638023,swatch:"linear-gradient(135deg,#ff4d8d 60%,#38e8ff 100%)"},{id:"grape",name:"JELLY",cost:160,body:9133302,limb:7153881,accent:10741301,belly:15591934,sprout:3718648,swatch:"linear-gradient(135deg,#8b5cf6 60%,#a3e635 100%)"},{id:"gold",name:"TROPHY",cost:250,body:16498468,limb:14251782,accent:16734815,belly:16710083,sprout:4906624,swatch:"linear-gradient(135deg,#fbbf24 50%,#fff7ae 100%)"}],tm=[{id:"classic",name:"CLASSIC",cost:0,icon:"😄"},{id:"cool",name:"SHADES",cost:80,icon:"😎"},{id:"derpy",name:"DERPY",cost:120,icon:"🤪"},{id:"ninja",name:"FIERCE",cost:180,icon:"😤"}],qr=[{id:"none",name:"CLEAN",cost:0,icon:"💨",colors:[]},{id:"confetti",name:"SPARKLE",cost:60,icon:"✨",colors:[16766011,16731533,3718648,4906624]},{id:"bubble",name:"BUBBLES",cost:110,icon:"🫧",colors:[6809849,14742270,16777215]},{id:"fire",name:"TURBO",cost:190,icon:"🔥",colors:[16734751,16758531,16774064]}],Bn=["tiny_tunnel","giant_wall","fragile_bridge","low_ceiling","moving_crusher","heavy_push_block","bouncy_platform","large_gap","rotating_hammer","narrow_platform"],em=[{id:1,name:"SHRINK & SMASH",targetDistance:110,speedMult:1,bufferLen:13.5,comboChance:0,extraSpeed:0,obstacles:["tiny_tunnel","giant_wall","low_ceiling"],chaosMode:"none",clearBonus:30,starCoinTarget:12,badge:"WARMUP",accent:"#22c55e"},{id:2,name:"MIND THE GAP",targetDistance:125,speedMult:1.05,bufferLen:13,comboChance:0,extraSpeed:0,obstacles:["tiny_tunnel","giant_wall","large_gap","bouncy_platform"],chaosMode:"none",clearBonus:35,starCoinTarget:14,badge:"JUMPS",accent:"#38bdf8"},{id:3,name:"TIPPY CROSSING",targetDistance:140,speedMult:1.1,bufferLen:12.6,comboChance:.15,extraSpeed:0,obstacles:["fragile_bridge","narrow_platform","tiny_tunnel","giant_wall"],chaosMode:"none",clearBonus:40,starCoinTarget:16,badge:"BALANCE",accent:"#84cc16"},{id:4,name:"MOON RUN",targetDistance:155,speedMult:1.15,bufferLen:12.4,comboChance:.2,extraSpeed:.2,obstacles:["heavy_push_block","moving_crusher","large_gap","bouncy_platform","tiny_tunnel"],chaosMode:"single",chaosEvent:"low_gravity",chaosInterval:5,clearBonus:45,starCoinTarget:18,badge:"LOW G",accent:"#6366f1"},{id:5,name:"HAMMER TIME",targetDistance:170,speedMult:1.2,bufferLen:12,comboChance:.28,extraSpeed:.5,obstacles:["rotating_hammer","fragile_bridge","narrow_platform","giant_wall","low_ceiling"],chaosMode:"single",chaosEvent:"high_gravity",chaosInterval:5,clearBonus:55,starCoinTarget:20,badge:"HIGH G",accent:"#f97316"},{id:6,name:"BOUNCE PARTY",targetDistance:185,speedMult:1.25,bufferLen:11.8,comboChance:.32,extraSpeed:.6,obstacles:["bouncy_platform","large_gap","giant_wall","tiny_tunnel","moving_crusher","rotating_hammer"],chaosMode:"single",chaosEvent:"bounce_world",chaosInterval:4.5,clearBonus:65,starCoinTarget:22,badge:"BOUNCE",accent:"#ec4899"},{id:7,name:"ICE DASH",targetDistance:200,speedMult:1.3,bufferLen:11.6,comboChance:.36,extraSpeed:.7,obstacles:["tiny_tunnel","giant_wall","heavy_push_block","narrow_platform","fragile_bridge","rotating_hammer"],chaosMode:"single",chaosEvent:"slippery_world",chaosInterval:4.5,clearBonus:75,starCoinTarget:24,badge:"ICY",accent:"#06b6d4"},{id:8,name:"FLOOR IS LAVA",targetDistance:215,speedMult:1.35,bufferLen:11.4,comboChance:.4,extraSpeed:.8,obstacles:["fragile_bridge","large_gap","tiny_tunnel","bouncy_platform","narrow_platform"],chaosMode:"single",chaosEvent:"lava_rising",chaosInterval:4,clearBonus:85,starCoinTarget:25,badge:"LAVA",accent:"#ef4444"},{id:9,name:"MEGA KINGDOM",targetDistance:230,speedMult:1.42,bufferLen:11.4,comboChance:.44,extraSpeed:1,obstacles:["giant_wall","heavy_push_block","rotating_hammer","moving_crusher","tiny_tunnel"],chaosMode:"single",chaosEvent:"giant_world",chaosInterval:4,clearBonus:95,starCoinTarget:26,badge:"MEGA",accent:"#a855f7"},{id:10,name:"UPSIDE DOWN",targetDistance:245,speedMult:1.48,bufferLen:11.4,comboChance:.45,extraSpeed:1.1,obstacles:["tiny_tunnel","giant_wall","low_ceiling","moving_crusher","large_gap","heavy_push_block"],chaosMode:"single",chaosEvent:"reverse_gravity",chaosInterval:4,clearBonus:110,starCoinTarget:28,badge:"FLIP",accent:"#10b981"},{id:11,name:"SPIN CYCLE",targetDistance:265,speedMult:1.56,bufferLen:11.6,comboChance:.52,extraSpeed:1.3,obstacles:Bn,chaosMode:"double",chaosEvent:"chaos_rotation",chaosInterval:5,clearBonus:125,starCoinTarget:30,badge:"DOUBLE",accent:"#eab308"},{id:12,name:"CHAOS FINALE",targetDistance:300,speedMult:1.68,bufferLen:11.8,comboChance:.62,extraSpeed:1.5,obstacles:Bn,chaosMode:"double",chaosInterval:4.2,clearBonus:150,starCoinTarget:34,badge:"BOSS 12",accent:"#f43f5e"}],Eo=[{badge:"SPEED",accent:"#38bdf8",names:["SKY SPRINT","TURBO LANE","WIND TUNNEL","JET STREAM","CLOUD RUSH"],obstacles:["tiny_tunnel","giant_wall","low_ceiling","large_gap","bouncy_platform"]},{badge:"LOW G",accent:"#6366f1",event:"low_gravity",names:["MOON WALK","FLOAT PARTY","ORBIT HOP","ZERO WEIGHT","STAR LEAP"],obstacles:["large_gap","bouncy_platform","tiny_tunnel","giant_wall","moving_crusher"]},{badge:"HIGH G",accent:"#f97316",event:"high_gravity",names:["HEAVY DROP","IRON TRACK","CRUSH ZONE","LEAD BOOTS","GRAVITY SLAM"],obstacles:["fragile_bridge","narrow_platform","rotating_hammer","giant_wall","low_ceiling"]},{badge:"BOUNCE",accent:"#ec4899",event:"bounce_world",names:["BOING PARK","SPRING FEST","JELLY JUMP","RUBBER RUN","HYPER BOUNCE"],obstacles:["bouncy_platform","large_gap","giant_wall","tiny_tunnel","rotating_hammer"]},{badge:"ICY",accent:"#06b6d4",event:"slippery_world",names:["FROST RUSH","SLIP SLIDE","GLACIER RUN","ICE SKATE","CHILL DASH"],obstacles:["narrow_platform","fragile_bridge","heavy_push_block","tiny_tunnel","giant_wall"]},{badge:"LAVA",accent:"#ef4444",event:"lava_rising",names:["MAGMA CHASE","EMBER RUN","VOLCANO ESCAPE","INFERNO DASH","FIRE WAVE"],obstacles:["fragile_bridge","large_gap","tiny_tunnel","bouncy_platform","narrow_platform"]},{badge:"MEGA",accent:"#a855f7",event:"giant_world",names:["TITAN WALLS","MEGA SMASH","COLOSSUS RUN","GIANT TOYS","SUPER CRATE"],obstacles:["giant_wall","heavy_push_block","rotating_hammer","moving_crusher","tiny_tunnel"]},{badge:"FLIP",accent:"#10b981",event:"reverse_gravity",names:["SKY CEILING","FLIP WORLD","INVERT RUN","ROOF DASH","GRAV FLIP"],obstacles:Bn},{badge:"SPIN",accent:"#eab308",event:"chaos_rotation",names:["TILT TOWER","TWIST RUN","DIZZY TRACK","CARNIVAL SPIN","ROLL COASTER"],obstacles:Bn}],im={20:"SKY GATE",30:"GRAVITY CORE",40:"FROST TITAN",50:"HALFWAY BOSS",60:"MAGMA LORD",70:"MEGA CHAOS",80:"DOUBLE STORM",90:"MASTER GAUNTLET",100:"GRAND FINALE"};function nm(){const s=[...em];for(let t=13;t<=100;t++){const e=(t-13)/87,i=t%10===0,n=t===100,r=(t*3+Math.floor(t/7))%Eo.length,a=Eo[r],o=im[t]??`${a.names[t*5%a.names.length]}`,l=t%10===1?-.05:0,c=Math.sin(t*.9)*.03,h=1.34+e*.66+l+c+(i?.04:0),u=n?2:Number(Math.max(1.28,Math.min(1.98,h)).toFixed(2)),p=195+e*225+(i?35:0)+t%3*10,f=n?480:Math.round(p/5)*5,g=Number(Math.max(10.8,11.4+Math.max(0,u-1.38)*3.8-(i?.35:0)).toFixed(2)),v=n?.78:Number(Math.min(.74,.28+e*.44+(i?.06:0)).toFixed(2)),m=Number((.6+e*1.4).toFixed(2));let d="single",y=a.event;n||t>=71||t>=51&&t%2===0||i?(d="double",(n||t>=85||t%4===0)&&(y=void 0)):y||(y="chaos_rotation");const T=Number(Math.max(3.2,5.2-e*1.8).toFixed(1)),x=n?500:Math.round((75+e*225+(i?70:0))/5)*5,O=n?48:Math.min(44,Math.round(20+e*22+(i?3:0)));s.push({id:t,name:o,targetDistance:f,speedMult:u,bufferLen:g,comboChance:v,extraSpeed:m,obstacles:t>=40||i?Bn:a.obstacles,chaosMode:d,chaosEvent:y,chaosInterval:T,clearBonus:x,starCoinTarget:O,badge:n?"👑 100":i?`BOSS ${t}`:d==="double"?"2× CHAOS":a.badge,accent:n?"#f59e0b":i?"#f43f5e":a.accent})}return s}const We=nm(),bo="size_matters_chaos_run_v2",fs={bestScore:0,bestDistance:0,totalCoins:0,sfxMuted:!1,musicMuted:!1,unlockedSkins:["coral"],unlockedFaces:["classic"],unlockedTrails:["none"],equippedSkin:"coral",equippedFace:"classic",equippedTrail:"none",highestUnlockedLevel:1,levelStars:{}};class sm{constructor(){b(this,"data");this.data=this.load()}load(){try{const t=window.localStorage.getItem(bo)||window.localStorage.getItem("size_matters_chaos_run_v1");if(!t)return this.cloneDefault();const e=JSON.parse(t),i=Array.isArray(e.unlockedSkins)?Array.from(new Set(["coral",...e.unlockedSkins])):["coral"],n=Array.isArray(e.unlockedFaces)?Array.from(new Set(["classic",...e.unlockedFaces])):["classic"],r=Array.isArray(e.unlockedTrails)?Array.from(new Set(["none",...e.unlockedTrails])):["none"],a=e.equippedSkin&&i.includes(e.equippedSkin)?e.equippedSkin:"coral",o=e.equippedFace&&n.includes(e.equippedFace)?e.equippedFace:"classic",l=e.equippedTrail&&r.includes(e.equippedTrail)?e.equippedTrail:"none",c=Number.isFinite(e.highestUnlockedLevel)&&e.highestUnlockedLevel>=1?Math.floor(e.highestUnlockedLevel):1,h={};if(e.levelStars&&typeof e.levelStars=="object")for(const[u,p]of Object.entries(e.levelStars)){const f=Number(u),g=Number(p);Number.isInteger(f)&&f>=1&&Number.isFinite(g)&&g>=1&&(h[f]=Math.min(3,Math.floor(g)))}return{bestScore:Number.isFinite(e.bestScore)?Math.max(0,Math.floor(e.bestScore)):0,bestDistance:Number.isFinite(e.bestDistance)?Math.max(0,Math.floor(e.bestDistance)):0,totalCoins:Number.isFinite(e.totalCoins)?Math.max(0,Math.floor(e.totalCoins)):0,sfxMuted:!!e.sfxMuted,musicMuted:!!e.musicMuted,unlockedSkins:i,unlockedFaces:n,unlockedTrails:r,equippedSkin:a,equippedFace:o,equippedTrail:l,highestUnlockedLevel:c,levelStars:h}}catch{return this.cloneDefault()}}cloneDefault(){return{...fs,unlockedSkins:[...fs.unlockedSkins],unlockedFaces:[...fs.unlockedFaces],unlockedTrails:[...fs.unlockedTrails],levelStars:{}}}persist(){try{window.localStorage.setItem(bo,JSON.stringify(this.data))}catch{}}getData(){return this.data}addCoins(t){return t<=0?this.data.totalCoins:(this.data.totalCoins+=Math.floor(t),this.persist(),this.data.totalCoins)}updateBest(t,e){let i=!1;const n=Math.floor(t),r=Math.floor(e);return n>this.data.bestScore&&(this.data.bestScore=n,i=!0),r>this.data.bestDistance&&(this.data.bestDistance=r),this.persist(),i}setSfxMuted(t){this.data.sfxMuted=t,this.persist()}setMusicMuted(t){this.data.musicMuted=t,this.persist()}buyOrEquipSkin(t,e){return this.data.unlockedSkins.includes(t)?(this.data.equippedSkin=t,this.persist(),"equipped"):this.data.totalCoins<e?"insufficient":(this.data.totalCoins-=e,this.data.unlockedSkins.push(t),this.data.equippedSkin=t,this.persist(),"bought")}buyOrEquipFace(t,e){return this.data.unlockedFaces.includes(t)?(this.data.equippedFace=t,this.persist(),"equipped"):this.data.totalCoins<e?"insufficient":(this.data.totalCoins-=e,this.data.unlockedFaces.push(t),this.data.equippedFace=t,this.persist(),"bought")}buyOrEquipTrail(t,e){return this.data.unlockedTrails.includes(t)?(this.data.equippedTrail=t,this.persist(),"equipped"):this.data.totalCoins<e?"insufficient":(this.data.totalCoins-=e,this.data.unlockedTrails.push(t),this.data.equippedTrail=t,this.persist(),"bought")}recordLevelClear(t,e,i){const n=this.data.levelStars[t]??0;let r=!1;return e>n&&(this.data.levelStars[t]=Math.min(3,Math.max(1,Math.floor(e))),r=!0),t>=this.data.highestUnlockedLevel&&t<i&&(this.data.highestUnlockedLevel=t+1),this.persist(),r}getTotalStars(){return Object.values(this.data.levelStars).reduce((t,e)=>t+e,0)}}class rm{constructor(t=!1,e=!1){b(this,"ctx",null);b(this,"sfxMuted");b(this,"musicMuted");b(this,"musicTimer",null);b(this,"musicStep",0);b(this,"musicPlaying",!1);b(this,"lastFootstepTime",0);b(this,"melody",[523.25,0,659.25,783.99,659.25,0,587.33,523.25,440,0,523.25,659.25,587.33,0,783.99,0,523.25,659.25,783.99,880,783.99,659.25,587.33,0,523.25,0,392,440,523.25,0,0,0]);b(this,"bass",[130.81,0,196,0,146.83,0,196,0,110,0,164.81,0,146.83,0,196,0,130.81,0,196,0,174.61,0,196,0,130.81,0,196,0,130.81,0,196,0]);this.sfxMuted=t,this.musicMuted=e}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setSfxMuted(t){this.sfxMuted=t}setMusicMuted(t){this.musicMuted=t,t?this.stopMusicLoop():this.musicPlaying&&this.startMusicLoop()}isSfxMuted(){return this.sfxMuted}isMusicMuted(){return this.musicMuted}startMusic(){this.musicPlaying=!0,this.musicMuted||this.startMusicLoop()}stopMusic(){this.musicPlaying=!1,this.stopMusicLoop()}startMusicLoop(){this.musicTimer===null&&(this.musicTimer=window.setInterval(()=>{if(this.musicMuted||!this.ctx||this.ctx.state!=="running")return;const t=this.ctx.currentTime,e=this.musicStep%this.melody.length,i=this.melody[e],n=this.bass[e];i>0&&this.playTone(i,"triangle",.11,.045,t,i*1.01),n>0&&this.playTone(n,"sine",.16,.06,t,n*.99),e%4===2&&this.playNoise(.03,.014,3800),this.musicStep++},155))}stopMusicLoop(){this.musicTimer!==null&&(window.clearInterval(this.musicTimer),this.musicTimer=null)}playTone(t,e,i,n,r,a){if(!this.ctx||this.ctx.state!=="running")return;const o=r??this.ctx.currentTime,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=e,l.frequency.setValueAtTime(t,o),a!==void 0&&l.frequency.exponentialRampToValueAtTime(Math.max(40,a),o+i),c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(n,o+.012),c.gain.exponentialRampToValueAtTime(1e-4,o+i),l.connect(c),c.connect(this.ctx.destination),l.start(o),l.stop(o+i+.02)}playNoise(t,e,i=1200){if(!this.ctx||this.ctx.state!=="running")return;const n=Math.floor(this.ctx.sampleRate*t),r=this.ctx.createBuffer(1,n,this.ctx.sampleRate),a=r.getChannelData(0);for(let u=0;u<n;u++)a[u]=Math.random()*2-1;const o=this.ctx.createBufferSource();o.buffer=r;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=i,l.Q.value=1.2;const c=this.ctx.createGain(),h=this.ctx.currentTime;c.gain.setValueAtTime(e,h),c.gain.exponentialRampToValueAtTime(1e-4,h+t),o.connect(l),l.connect(c),c.connect(this.ctx.destination),o.start(h)}playClick(){this.sfxMuted||(this.unlock(),this.playTone(540,"triangle",.08,.14,void 0,760))}playShrink(){this.sfxMuted||(this.unlock(),this.playTone(680,"sine",.16,.16,void 0,250),this.playTone(1020,"triangle",.09,.07,void 0,420))}playGrow(){this.sfxMuted||(this.unlock(),this.playTone(190,"sawtooth",.2,.09,void 0,540),this.playTone(260,"sine",.22,.15,void 0,620))}playCoin(t=1){if(this.sfxMuted)return;this.unlock();const e=Math.min(1.5,1+(t-1)*.05),i=this.ctx?.currentTime??0;this.playTone(880*e,"sine",.09,.13,i,1180*e),this.playTone(1320*e,"triangle",.14,.11,i+.05,1560*e)}playFootstep(t,e=!1){if(this.sfxMuted||!this.ctx||this.ctx.state!=="running")return;const i=performance.now(),n=t<.7?e?115:130:t>1.2?250:185;if(i-this.lastFootstepTime<n)return;this.lastFootstepTime=i;const r=t<.7?e?390:290:t>1.2?e?68:95:165,a=t>1.2?e?.17:.11:.05;this.playTone(r,"sine",t>1.2&&e?.11:.06,a,void 0,r*.5)}playJump(t){if(this.sfxMuted)return;this.unlock();const e=t<.7?360:t>1.2?170:250;this.playTone(e,"sine",.2,.14,void 0,e*2.2)}playBounce(t=1){if(this.sfxMuted)return;this.unlock();const e=560+t*160;this.playTone(190,"sine",.26,.18,void 0,e),this.playTone(280,"triangle",.18,.09,void 0,e*1.15)}playLand(t){if(this.sfxMuted)return;const e=t<.7?210:t>1.2?78:125;this.playTone(e,"triangle",.1,t>1.2?.16:.08,void 0,48),t>1.2&&this.playNoise(.11,.08,420)}playSmash(){this.sfxMuted||(this.unlock(),this.playNoise(.28,.24,650),this.playTone(140,"sawtooth",.22,.18,void 0,48),this.playTone(320,"square",.1,.08,void 0,90))}playPush(){this.sfxMuted||(this.unlock(),this.playNoise(.22,.13,360),this.playTone(120,"triangle",.18,.14,void 0,82))}playBump(){this.sfxMuted||(this.unlock(),this.playTone(180,"square",.09,.08,void 0,110))}playCrack(){this.sfxMuted||(this.playNoise(.1,.09,1800),this.playTone(210,"triangle",.08,.08,void 0,100))}playChaosWarning(){if(this.sfxMuted)return;this.unlock();const t=this.ctx?.currentTime??0;this.playTone(520,"square",.1,.07,t,620),this.playTone(520,"square",.1,.07,t+.18,660)}playChaosStart(){if(this.sfxMuted)return;this.unlock();const t=this.ctx?.currentTime??0;this.playTone(320,"sawtooth",.22,.09,t,780),this.playTone(480,"triangle",.28,.11,t+.08,980)}playPurchase(){if(this.sfxMuted)return;this.unlock();const t=this.ctx?.currentTime??0;this.playTone(523.25,"triangle",.09,.14,t,659.25),this.playTone(659.25,"triangle",.1,.14,t+.08,783.99),this.playTone(1046.5,"sine",.2,.16,t+.16,1174.6)}playFlip(){if(this.sfxMuted)return;this.unlock();const t=this.ctx?.currentTime??0;this.playTone(260,"sine",.28,.14,t,780),this.playTone(620,"triangle",.24,.09,t+.06,220)}playGameOver(){if(this.sfxMuted)return;this.unlock();const t=this.ctx?.currentTime??0;this.playTone(440,"triangle",.18,.16,t,320),this.playTone(320,"triangle",.2,.15,t+.14,210),this.playTone(200,"sawtooth",.38,.12,t+.28,95),this.playNoise(.2,.12,500)}}class am{constructor(){b(this,"modifiers",{gravityMult:1,bounceMult:1,frictionMult:1,lavaActive:!1,worldScale:1,reverseGravity:!1,rotationAmplitude:0})}reset(){this.modifiers.gravityMult=1,this.modifiers.bounceMult=1,this.modifiers.frictionMult=1,this.modifiers.lavaActive=!1,this.modifiers.worldScale=1,this.modifiers.reverseGravity=!1,this.modifiers.rotationAmplitude=0}applyChaosEvents(t){if(this.reset(),t.length!==0){for(const e of t)this.modifiers.gravityMult*=e.gravityMult,this.modifiers.bounceMult*=e.bounceMult,this.modifiers.frictionMult*=e.frictionMult,this.modifiers.lavaActive=this.modifiers.lavaActive||e.lavaActive,this.modifiers.worldScale=Math.max(this.modifiers.worldScale,e.worldScale),this.modifiers.reverseGravity=this.modifiers.reverseGravity||e.reverseGravity,this.modifiers.rotationAmplitude=Math.max(this.modifiers.rotationAmplitude,e.rotationAmplitude);this.modifiers.gravityMult=Math.max(.5,Math.min(1.65,this.modifiers.gravityMult)),this.modifiers.bounceMult=Math.max(.68,Math.min(2.15,this.modifiers.bounceMult)),this.modifiers.frictionMult=Math.max(.22,Math.min(1.25,this.modifiers.frictionMult))}}getModifiers(){return this.modifiers}getEffectiveGravity(t){const e=.88+Math.min(t,2.6)*.085;return Qp*this.modifiers.gravityMult*e}getJumpVelocity(t,e=!1){const i=this.modifiers.gravityMult;if(e){const n=i>1.2?1.08:i<.7?.9:1;return t*n*Math.min(1.35,.78+this.modifiers.bounceMult*.22)}return t}getLandingBounceVelocity(t,e){return this.modifiers.bounceMult<=1.08?0:Math.min(19.5,Math.max(7.2,Math.abs(t)*.78))*(this.modifiers.bounceMult*.56)*e}getSlipFactor(t){return this.modifiers.frictionMult>=.8?0:(1-this.modifiers.frictionMult)*(t?1.45:.72)}}class om{constructor(t,e){b(this,"distance",0);b(this,"bonusPoints",0);b(this,"coinsRun",0);b(this,"coinCombo",0);b(this,"coinComboTimer",0);b(this,"bestScore");b(this,"bestDistance");this.bestScore=t,this.bestDistance=e}reset(t,e){this.distance=0,this.bonusPoints=0,this.coinsRun=0,this.coinCombo=0,this.coinComboTimer=0,this.bestScore=t,this.bestDistance=e}update(t,e){this.distance=Math.max(this.distance,e),this.coinComboTimer>0&&(this.coinComboTimer-=t,this.coinComboTimer<=0&&(this.coinCombo=0))}addCoin(){this.coinsRun+=1,this.coinCombo+=1,this.coinComboTimer=1.6;const t=10+Math.min(20,(this.coinCombo-1)*2);return this.bonusPoints+=t,this.coinCombo}addBonus(t){this.bonusPoints+=Math.floor(t)}getDistance(){return Math.floor(this.distance)}getScore(){return Math.floor(this.distance*10+this.bonusPoints)}getCoinsRun(){return this.coinsRun}getBestScore(){return Math.max(this.bestScore,this.getScore())}getBestDistance(){return Math.max(this.bestDistance,this.getDistance())}}class lm{constructor(t){b(this,"group",new Wt);b(this,"pool",[]);b(this,"boxGeo",new mt(.32,.32,.32));b(this,"sphereGeo",new ve(.18,7,7));b(this,"matCache",new Map);b(this,"maxParticles",140);t.add(this.group);for(let e=0;e<this.maxParticles;e++){const i=this.getMaterial(16777215),n=new W(this.boxGeo,i);n.visible=!1,this.group.add(n),this.pool.push({mesh:n,vx:0,vy:0,vz:0,rotX:0,rotY:0,rotZ:0,life:0,maxLife:1,gravity:22,scale0:1,shrink:!0,active:!1})}}getMaterial(t){let e=this.matCache.get(t);return e||(e=new bt({color:t,roughness:.45,metalness:.05}),this.matCache.set(t,e)),e}spawn(t,e,i,n,r,a,o,l,c,h,u=!1,p=!0){const f=this.pool.find(g=>!g.active);f&&(f.active=!0,f.mesh.visible=!0,f.mesh.geometry=u?this.sphereGeo:this.boxGeo,f.mesh.material=this.getMaterial(o),f.mesh.position.set(t,e,i),f.mesh.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),f.mesh.scale.setScalar(l),f.vx=n,f.vy=r,f.vz=a,f.rotX=(Math.random()-.5)*14,f.rotY=(Math.random()-.5)*14,f.rotZ=(Math.random()-.5)*14,f.life=c,f.maxLife=c,f.gravity=h,f.scale0=l,f.shrink=p)}burstSmash(t,e,i,n=16739146,r=!1){const a=[n,16765286,16777215,16748459],o=r?34:24;for(let l=0;l<o;l++){const c=a[l%a.length];this.spawn(t+(Math.random()-.5)*(r?5.2:3.8),e+Math.random()*(r?3.2:2.4),i+(Math.random()-.5)*.9,(Math.random()-.5)*(r?18:14),(r?6:4)+Math.random()*(r?14:11),-6-Math.random()*(r?18:14),c,(r?1.15:.75)+Math.random()*(r?1.55:1.15),(r?.85:.7)+Math.random()*.55,28,!1,!0)}}burstCoin(t,e,i){for(let n=0;n<8;n++){const r=n/8*Math.PI*2;this.spawn(t,e,i,Math.cos(r)*(2.5+Math.random()*2.2),2.5+Math.random()*3.2,Math.sin(r)*(2.5+Math.random()*2.2),n%2===0?16766011:16777215,.48+Math.random()*.35,.35+Math.random()*.18,12,!0,!0)}}burstSizeShift(t,e,i,n){const r=n?16749099:2282478,a=12;for(let o=0;o<a;o++){const l=o/a*Math.PI*2,c=n?5.2:3.2;this.spawn(t+Math.cos(l)*(n?.5:.9),e+.5+Math.random()*.8,i+Math.sin(l)*(n?.5:.9),Math.cos(l)*c,1.5+Math.random()*2.6,Math.sin(l)*c,o%3===0?16777215:r,n?.72:.44,.32+Math.random()*.18,5,!0,!0)}}burstLandDust(t,e,i,n){const r=Math.min(12,Math.max(4,Math.floor(n*7)));for(let a=0;a<r;a++){const o=a/r*Math.PI*2+Math.random()*.4;this.spawn(t+Math.cos(o)*.4*n,e+.12,i+Math.sin(o)*.4*n,Math.cos(o)*(2.2+Math.random()*2.6)*Math.max(.7,n*.8),.8+Math.random()*2.1,Math.sin(o)*(1.8+Math.random()*2),16775149,.5+Math.random()*.45*n,.28+Math.random()*.16,4,!0,!0)}}burstBonk(t,e,i){for(let n=0;n<16;n++){const r=n/16*Math.PI*2;this.spawn(t,e+.7,i,Math.cos(r)*(4+Math.random()*5),3+Math.random()*6,Math.sin(r)*(3+Math.random()*5)+3,n%2===0?16731501:16769126,.65+Math.random()*.45,.48+Math.random()*.28,18,!1,!0)}}burstBridgeCrumb(t,e,i){for(let n=0;n<7;n++)this.spawn(t+(Math.random()-.5)*3,e,i+(Math.random()-.5)*1.4,(Math.random()-.5)*4,1.5+Math.random()*3.2,(Math.random()-.5)*3,n%2===0?14262363:10249796,.5+Math.random()*.5,.55+Math.random()*.35,24,!1,!0)}spawnTrailDot(t,e,i,n,r,a=1.6){this.spawn(t+(Math.random()-.5)*.65*Math.max(.7,r),e+.18+Math.random()*.55*r,i+.35+Math.random()*.3,(Math.random()-.5)*1.4,a+Math.random()*1.6,1.2+Math.random()*1.2,n,.34+Math.random()*.25*Math.min(1.4,r),.42+Math.random()*.18,a>2?-2:3,!0,!0)}spawnLavaEmber(t){const e=[16729344,16747520,16766011,16739146],i=e[Math.floor(Math.random()*e.length)],n=Math.random()>.5?1:-1,r=Math.random()<.45,a=r?n*(2.2+Math.random()*4.5):n*(3.6+Math.random()*6.5),o=r?.4+Math.random()*1.4:-1.2+Math.random()*1.4,l=r?t+4.4+Math.random()*2:t-Math.random()*34;this.spawn(a,o,l,(Math.random()-.5)*2.4,3.5+Math.random()*4.2,r?-4.5-Math.random()*4:(Math.random()-.5)*1.8,i,.32+Math.random()*.36,.7+Math.random()*.55,-2.2,!0,!0)}spawnHeavyGravityStreak(t){const e=this.pool.find(a=>!a.active);if(!e)return;const i=[16347926,16486972,16638023],n=i[Math.floor(Math.random()*i.length)],r=Math.random()>.5?1:-1;e.active=!0,e.mesh.visible=!0,e.mesh.geometry=this.boxGeo,e.mesh.material=this.getMaterial(n),e.mesh.position.set(r*(3.2+Math.random()*5.2),6.5+Math.random()*2.5,t-Math.random()*26),e.mesh.rotation.set(0,0,0),e.mesh.scale.set(.22,2.8+Math.random()*2.2,.22),e.vx=0,e.vy=-18-Math.random()*8,e.vz=0,e.rotX=0,e.rotY=0,e.rotZ=0,e.life=.48,e.maxLife=.48,e.gravity=16,e.scale0=1,e.shrink=!1}update(t){for(let e=0;e<this.pool.length;e++){const i=this.pool[e];if(i.active){if(i.life-=t,i.life<=0){i.active=!1,i.mesh.visible=!1;continue}if(i.vy-=i.gravity*t,i.mesh.position.x+=i.vx*t,i.mesh.position.y+=i.vy*t,i.mesh.position.z+=i.vz*t,i.mesh.rotation.x+=i.rotX*t,i.mesh.rotation.y+=i.rotY*t,i.mesh.rotation.z+=i.rotZ*t,i.shrink){const n=Math.max(.01,i.life/i.maxLife);i.mesh.scale.setScalar(i.scale0*n)}}}}clear(){for(const t of this.pool)t.active=!1,t.mesh.visible=!1}}class cm{constructor(){b(this,"targetMode","NORMAL");b(this,"currentScale",1);b(this,"scaleVelocity",0);b(this,"squash",0);b(this,"squashVelocity",0);b(this,"heavySquash",0);b(this,"heavySquashTarget",0);b(this,"ceilingBlockedFeedbackCooldown",0)}reset(){this.targetMode="NORMAL",this.currentScale=1,this.scaleVelocity=0,this.squash=0,this.squashVelocity=0,this.heavySquash=0,this.heavySquashTarget=0,this.ceilingBlockedFeedbackCooldown=0}setHeavySquash(t){this.heavySquashTarget=t}setTargetSize(t){if(this.targetMode===t)return!1;const e=this.currentScale;return this.targetMode=t,ge[t].scale>e?this.squashVelocity+=6.2:this.squashVelocity-=7,!0}addSquashImpulse(t){this.squashVelocity+=t}update(t,e,i){this.ceilingBlockedFeedbackCooldown>0&&(this.ceilingBlockedFeedbackCooldown-=t);const n=ge.NORMAL.height;let r=ge[this.targetMode].scale;if(e!==null){const c=Math.max(.42,(e-.08)/n);r>c&&(r=c,this.ceilingBlockedFeedbackCooldown<=0&&this.targetMode!=="SMALL"&&(this.squash=.28,this.ceilingBlockedFeedbackCooldown=.38,i?.()))}const o=(r-this.currentScale)*175;this.scaleVelocity+=o*t,this.scaleVelocity*=Math.exp(-16.5*t),this.currentScale=Math.max(.4,Math.min(1.68,this.currentScale+this.scaleVelocity*t));const l=-this.squash*145;this.squashVelocity+=l*t,this.squashVelocity*=Math.exp(-12.5*t),this.squash=Math.max(-.34,Math.min(.42,this.squash+this.squashVelocity*t)),this.heavySquash+=(this.heavySquashTarget-this.heavySquash)*(1-Math.exp(-7.5*t))}getTargetMode(){return this.targetMode}getCurrentScale(){return this.currentScale}getEffectiveMode(){return this.currentScale<=.72?"SMALL":this.currentScale>=1.22?"GIANT":"NORMAL"}getCollisionHeight(){const t=1-this.squash*.45;return Math.max(.75,ge.NORMAL.height*this.currentScale*Math.min(1.15,Math.max(.78,t)))}getCollisionRadius(){return ge.NORMAL.radius*this.currentScale}getWeight(){return Math.pow(this.currentScale,2.2)}getJumpVelocity(){const t=this.currentScale;if(t<=1){const i=(t-.5)/.5;return ge.SMALL.jumpVelocity+(ge.NORMAL.jumpVelocity-ge.SMALL.jumpVelocity)*Math.max(0,i)}const e=(t-1)/.5;return ge.NORMAL.jumpVelocity+(ge.GIANT.jumpVelocity-ge.NORMAL.jumpVelocity)*Math.min(1.15,e)}getLaunchSpeedMult(){const t=this.currentScale;if(t<=1){const i=(t-.5)/.5;return ge.SMALL.launchSpeedMult+(ge.NORMAL.launchSpeedMult-ge.SMALL.launchSpeedMult)*Math.max(0,i)}const e=(t-1)/.5;return ge.NORMAL.launchSpeedMult+(ge.GIANT.launchSpeedMult-ge.NORMAL.launchSpeedMult)*Math.min(1.15,e)}getBounceMult(){return .72+this.currentScale*.4}getTargetSpec(){return ge[this.targetMode]}getVisualScale(){const t=this.currentScale,e=Math.max(.56,1-(this.squash+this.heavySquash)),i=1/Math.sqrt(e);return{x:t*i,y:t*e,z:t*i}}isSmallEnoughForTunnel(){return this.currentScale<=.74||this.targetMode==="SMALL"&&this.currentScale<=.92}isGiantEnoughToSmash(){return this.currentScale>=1.24||this.targetMode==="GIANT"&&this.currentScale>=1.08}}class hm{constructor(t){b(this,"group",new Wt);b(this,"bodyRoot",new Wt);b(this,"torso",new Wt);b(this,"head",new Wt);b(this,"leftArm",new Wt);b(this,"rightArm",new Wt);b(this,"leftLeg",new Wt);b(this,"rightLeg",new Wt);b(this,"leftEye");b(this,"rightEye");b(this,"leftPupil");b(this,"rightPupil");b(this,"leftBrow");b(this,"rightBrow");b(this,"mouth");b(this,"shadowBlob");b(this,"shadesGroup",new Wt);b(this,"headbandGroup",new Wt);b(this,"tongueMesh");b(this,"size",new cm);b(this,"position",new L(0,0,0));b(this,"velocity",new L(0,0,0));b(this,"grounded",!0);b(this,"upsideDown",!1);b(this,"flipVisual",0);b(this,"runPhase",0);b(this,"idlePhase",0);b(this,"blinkTimer",2.4);b(this,"blinkAmount",0);b(this,"hurtShakeTimer",0);b(this,"isRagdoll",!1);b(this,"ragdollSpin",new L);b(this,"bodyMat");b(this,"limbMat");b(this,"accentMat");b(this,"bellyMat");b(this,"sproutMat");b(this,"cheekMat");b(this,"faceId","classic");b(this,"menuDemoTimer",0);b(this,"menuDemoState","NORMAL");b(this,"shopPreviewActive",!1);this.bodyMat=new bt({color:16734815,roughness:.32,metalness:.04}),this.limbMat=new bt({color:16728136,roughness:.34,metalness:.04}),this.accentMat=new bt({color:16765286,roughness:.36,metalness:.08}),this.bellyMat=new bt({color:16771286,roughness:.45,metalness:.02});const e=new bt({color:16777215,roughness:.18,metalness:.02}),i=new bt({color:1712696,roughness:.2,metalness:.1});this.sproutMat=new bt({color:4906624,roughness:.38,metalness:.02}),this.cheekMat=new bt({color:16748459,roughness:.5,transparent:!0,opacity:.78}),this.group.add(this.bodyRoot);const n=new Es(.145,.22,6,10),r=new ve(.19,10,8);this.leftLeg.position.set(-.22,.56,0);const a=new W(n,this.limbMat);a.position.set(0,-.18,0),a.castShadow=!0;const o=new W(r,this.accentMat);o.scale.set(1.05,.72,1.38),o.position.set(0,-.44,-.07),o.castShadow=!0,this.leftLeg.add(a,o),this.rightLeg.position.set(.22,.56,0);const l=new W(n,this.limbMat);l.position.set(0,-.18,0),l.castShadow=!0;const c=new W(r,this.accentMat);c.scale.set(1.05,.72,1.38),c.position.set(0,-.44,-.07),c.castShadow=!0,this.rightLeg.add(l,c),this.bodyRoot.add(this.leftLeg,this.rightLeg),this.torso.position.set(0,.92,0);const h=new W(new ve(.46,16,14),this.bodyMat);h.scale.set(1.04,1.06,.94),h.castShadow=!0,h.receiveShadow=!0;const u=new W(new ve(.32,12,10),this.bellyMat);u.scale.set(.95,1,.52),u.position.set(0,-.04,-.31),this.torso.add(h,u);const p=new Es(.115,.28,6,8),f=new ve(.165,10,8);this.leftArm.position.set(-.48,.16,0);const g=new W(p,this.limbMat);g.position.set(-.1,-.18,0),g.rotation.z=-.32,g.castShadow=!0;const v=new W(f,this.accentMat);v.position.set(-.17,-.42,-.03),v.castShadow=!0,this.leftArm.add(g,v),this.rightArm.position.set(.48,.16,0);const m=new W(p,this.limbMat);m.position.set(.1,-.18,0),m.rotation.z=.32,m.castShadow=!0;const d=new W(f,this.accentMat);d.position.set(.17,-.42,-.03),d.castShadow=!0,this.rightArm.add(m,d),this.torso.add(this.leftArm,this.rightArm),this.head.position.set(0,.62,-.02);const y=new W(new ve(.42,16,14),this.bodyMat);y.scale.set(1.12,.96,1),y.castShadow=!0,this.head.add(y);const T=new W(new Ee(.032,.045,.24,6),this.sproutMat);T.position.set(0,.45,0),T.rotation.z=.18;const x=new W(new ve(.11,8,6),this.sproutMat);x.scale.set(1.3,.38,.65),x.position.set(-.11,.56,0),x.rotation.z=.52;const O=new W(new ve(.095,8,6),this.sproutMat);O.scale.set(1.2,.36,.65),O.position.set(.11,.54,0),O.rotation.z=-.46,this.head.add(T,x,O);const A=new ve(.115,10,10),C=new ve(.058,8,8),D=new mt(.17,.048,.045);this.leftEye=new W(A,e),this.leftEye.scale.set(1,1.12,.55),this.leftEye.position.set(-.165,.06,-.37),this.leftPupil=new W(C,i),this.leftPupil.position.set(-.16,.055,-.425),this.rightEye=new W(A,e),this.rightEye.scale.set(1,1.12,.55),this.rightEye.position.set(.165,.06,-.37),this.rightPupil=new W(C,i),this.rightPupil.position.set(.16,.055,-.425),this.leftBrow=new W(D,i),this.leftBrow.position.set(-.17,.21,-.38),this.rightBrow=new W(D,i),this.rightBrow.position.set(.17,.21,-.38);const E=new ve(.078,8,6),S=new W(E,this.cheekMat);S.scale.set(1.2,.72,.38),S.position.set(-.27,-.05,-.34);const R=new W(E,this.cheekMat);R.scale.set(1.2,.72,.38),R.position.set(.27,-.05,-.34),this.mouth=new W(new ve(.085,8,8),i),this.mouth.scale.set(1.15,.55,.45),this.mouth.position.set(0,-.13,-.385),this.tongueMesh=new W(new ve(.065,8,6),new bt({color:16735370,roughness:.4})),this.tongueMesh.scale.set(.95,.55,.6),this.tongueMesh.position.set(.03,-.18,-.43),this.tongueMesh.visible=!1;const G=new bt({color:988970,roughness:.12,metalness:.55}),B=new bt({color:3718648,roughness:.25,metalness:.2}),q=new W(new mt(.22,.15,.06),G);q.position.set(-.17,.07,-.43);const K=new W(new mt(.22,.15,.06),G);K.position.set(.17,.07,-.43);const X=new W(new mt(.12,.04,.05),B);X.position.set(0,.11,-.435);const j=new W(new mt(.04,.04,.36),B);j.position.set(-.3,.11,-.26);const H=new W(new mt(.04,.04,.36),B);H.position.set(.3,.11,-.26),this.shadesGroup.add(q,K,X,j,H),this.shadesGroup.visible=!1;const nt=new bt({color:15680580,roughness:.45}),ht=new W(new ca(.425,.055,8,20),nt);ht.rotation.x=Math.PI/2,ht.scale.set(1.12,1,1),ht.position.set(0,.2,0);const xt=new W(new mt(.08,.28,.04),nt);xt.position.set(-.08,.06,.44),xt.rotation.set(.5,0,.42);const It=new W(new mt(.08,.24,.04),nt);It.position.set(.08,.08,.44),It.rotation.set(.5,0,-.36),this.headbandGroup.add(ht,xt,It),this.headbandGroup.visible=!1;const Kt=new W(new mt(.46,.42,.22),this.accentMat);Kt.position.set(0,.06,.38),Kt.castShadow=!0;const Y=new W(new Ee(.06,.06,.3,8),e);Y.rotation.z=Math.PI/2,Y.position.set(0,.09,.48),this.torso.add(Kt,Y),this.head.add(this.leftEye,this.rightEye,this.leftPupil,this.rightPupil,this.leftBrow,this.rightBrow,S,R,this.mouth,this.tongueMesh,this.shadesGroup,this.headbandGroup),this.torso.add(this.head),this.bodyRoot.add(this.torso);const et=new la(.75,20),vt=new $e({color:988970,transparent:!0,opacity:.28,depthWrite:!1});this.shadowBlob=new W(et,vt),this.shadowBlob.rotation.x=-Math.PI/2,this.shadowBlob.position.y=.04,t.add(this.shadowBlob),t.add(this.group)}applySkin(t){const e=Xr.find(i=>i.id===t)??Xr[0];this.bodyMat.color.setHex(e.body),this.limbMat.color.setHex(e.limb),this.accentMat.color.setHex(e.accent),this.bellyMat.color.setHex(e.belly),this.sproutMat.color.setHex(e.sprout),this.bodyMat.metalness=t==="gold"?.55:.04,this.bodyMat.roughness=t==="gold"?.22:.32}applyFace(t){this.faceId=t,this.shadesGroup.visible=t==="cool",this.headbandGroup.visible=t==="ninja",this.tongueMesh.visible=t==="derpy",t==="derpy"?(this.leftEye.scale.set(1.22,1.32,.55),this.rightEye.scale.set(.86,.92,.55),this.leftPupil.position.set(-.14,.09,-.43),this.rightPupil.position.set(.19,.02,-.425)):(this.leftEye.scale.set(1,1.12,.55),this.rightEye.scale.set(1,1.12,.55),this.leftPupil.position.set(-.16,.055,-.425),this.rightPupil.position.set(.16,.055,-.425))}setShopPreview(t){this.shopPreviewActive=t,t&&this.size.setTargetSize("NORMAL")}setUpsideDown(t){this.upsideDown=t}reset(){this.size.reset(),this.position.set(0,0,0),this.velocity.set(0,0,0),this.grounded=!0,this.upsideDown=!1,this.flipVisual=0,this.runPhase=0,this.idlePhase=0,this.hurtShakeTimer=0,this.isRagdoll=!1,this.shopPreviewActive=!1,this.group.position.set(0,0,0),this.group.rotation.set(0,0,0),this.bodyRoot.rotation.set(0,0,0),this.bodyRoot.position.set(0,0,0),this.bodyRoot.scale.set(1,1,1),this.bodyMat.emissive.setHex(0),this.shadowBlob.visible=!0}triggerHurtShake(){this.hurtShakeTimer=.28,this.bodyMat.emissive.setHex(16758531)}triggerRagdoll(t,e,i){this.isRagdoll=!0,this.grounded=!1,this.velocity.set(t,e,i),this.ragdollSpin.set((Math.random()>.5?1:-1)*(8+Math.random()*6),(Math.random()-.5)*10,(Math.random()>.5?1:-1)*(6+Math.random()*6)),this.size.addSquashImpulse(5.5)}reviveAt(t,e){this.isRagdoll=!1,this.upsideDown=e,this.flipVisual=e?1:0,this.position.set(0,t,this.position.z),this.velocity.set(0,0,0),this.grounded=!0,this.hurtShakeTimer=0,this.bodyRoot.rotation.set(0,0,0),this.bodyRoot.position.set(0,0,0),this.group.rotation.set(0,0,this.flipVisual*Math.PI),this.bodyMat.emissive.setHex(0),this.shadowBlob.visible=!0,this.size.addSquashImpulse(-4.5)}setShieldBlink(t,e){if(!t){this.group.visible=!0;return}this.group.visible=Math.floor(e*14)%2===0}updateMenuShowcase(t){this.idlePhase+=t*3.4,this.shopPreviewActive||(this.menuDemoTimer+=t,this.menuDemoTimer>2.3&&(this.menuDemoTimer=0,this.menuDemoState==="NORMAL"?this.menuDemoState="GIANT":this.menuDemoState==="GIANT"?this.menuDemoState="SMALL":this.menuDemoState="NORMAL",this.size.setTargetSize(this.menuDemoState))),this.size.update(t,null);const e=this.size.getVisualScale();this.bodyRoot.scale.set(e.x,e.y,e.z),this.group.position.set(0,this.shopPreviewActive?.45:0,0),this.group.rotation.y=Math.PI+Math.sin(this.idlePhase*(this.shopPreviewActive?.65:.45))*(this.shopPreviewActive?.55:.35),this.bodyRoot.rotation.set(0,0,Math.sin(this.idlePhase*.8)*.05),this.torso.position.y=.92+Math.abs(Math.sin(this.idlePhase))*.07,this.torso.rotation.x=Math.sin(this.idlePhase*.7)*.06,this.head.rotation.z=Math.sin(this.idlePhase*.9)*.09,this.leftArm.rotation.x=-.35+Math.sin(this.idlePhase)*.3,this.rightArm.rotation.x=-.35-Math.sin(this.idlePhase)*.3,this.leftLeg.rotation.x=Math.sin(this.idlePhase)*.14,this.rightLeg.rotation.x=-Math.sin(this.idlePhase)*.14,this.updateFace(t),this.updateShadow(0)}updateVisuals(t,e,i){this.group.position.copy(this.position);const n=this.size.getVisualScale();if(this.bodyRoot.scale.set(n.x,n.y,n.z),this.isRagdoll){this.bodyRoot.rotation.x+=this.ragdollSpin.x*t,this.bodyRoot.rotation.y+=this.ragdollSpin.y*t,this.bodyRoot.rotation.z+=this.ragdollSpin.z*t,this.leftArm.rotation.x=Math.sin(this.runPhase*3.5)*2.1,this.rightArm.rotation.x=-Math.sin(this.runPhase*3.5)*2.1,this.leftLeg.rotation.x=Math.cos(this.runPhase*3.5)*1.6,this.rightLeg.rotation.x=-Math.cos(this.runPhase*3.5)*1.6,this.runPhase+=t*7,this.shadowBlob.visible=!1;return}const r=this.upsideDown?1:0;this.flipVisual+=(r-this.flipVisual)*(1-Math.exp(-10*t)),this.group.rotation.y=0,this.group.rotation.z=this.flipVisual*Math.PI;const a=this.size.getCollisionHeight()*this.flipVisual;if(this.bodyRoot.position.y=-this.flipVisual*.02,this.group.position.y=this.position.y+a,this.hurtShakeTimer>0){this.hurtShakeTimer-=t;const l=this.hurtShakeTimer/.28*.18;this.bodyRoot.position.x=(Math.random()-.5)*l,this.hurtShakeTimer<=0&&(this.bodyMat.emissive.setHex(0),this.bodyRoot.position.x=0)}const o=1.25/Math.pow(this.size.getCurrentScale(),.42);if(this.runPhase+=t*e*.92*o,this.grounded){const l=Math.sin(this.runPhase),c=Math.cos(this.runPhase),h=.08+i*.14;this.torso.position.y=.92+Math.abs(c)*.11,this.torso.rotation.x=.2+(this.size.getEffectiveMode()==="GIANT"?.06:0),this.torso.rotation.z=l*h,this.head.rotation.z=-l*.1,this.head.rotation.x=-.14+Math.sin(this.runPhase*2)*.05;const u=.95;this.leftLeg.rotation.x=l*u,this.rightLeg.rotation.x=-l*u,this.leftArm.rotation.x=-l*1.05,this.rightArm.rotation.x=l*1.05,this.leftArm.rotation.z=-.12-Math.abs(l)*.1,this.rightArm.rotation.z=.12+Math.abs(l)*.1,i>.05?this.bodyRoot.rotation.z=Math.sin(this.runPhase*.55)*.18*i:this.bodyRoot.rotation.z*=Math.exp(-12*t)}else{const l=this.runPhase*.7;this.torso.position.y=.94,this.torso.rotation.x=_c.clamp(-this.velocity.y*.028,-.35,.35),this.torso.rotation.z=Math.sin(l)*.08,this.leftArm.rotation.x=-1.75+Math.sin(l*2.2)*.38,this.rightArm.rotation.x=-1.75-Math.sin(l*2.2)*.38,this.leftLeg.rotation.x=.45+Math.sin(l*2.5)*.32,this.rightLeg.rotation.x=-.45-Math.sin(l*2.5)*.32,this.head.rotation.x=-.18}this.updateFace(t),this.updateShadow(this.upsideDown?6.18:0)}updateFace(t){this.blinkTimer-=t,this.blinkTimer<=0&&(this.blinkAmount=1,this.blinkTimer=2+Math.random()*2.8),this.blinkAmount=Math.max(0,this.blinkAmount-t*9);const e=this.size.getEffectiveMode();this.faceId==="ninja"?(this.leftBrow.rotation.z=-.34,this.rightBrow.rotation.z=.34,this.leftBrow.position.y=.19,this.rightBrow.position.y=.19,this.mouth.scale.set(1.2,.48,.45)):e==="GIANT"?(this.leftBrow.rotation.z=-.28,this.rightBrow.rotation.z=.28,this.leftBrow.position.y=.19,this.rightBrow.position.y=.19,this.mouth.scale.set(1.35,.85,.45)):e==="SMALL"?(this.leftBrow.rotation.z=.22,this.rightBrow.rotation.z=-.22,this.leftBrow.position.y=.23,this.rightBrow.position.y=.23,this.mouth.scale.set(.82,.95,.45)):(this.leftBrow.rotation.z=.05,this.rightBrow.rotation.z=-.05,this.leftBrow.position.y=.21,this.rightBrow.position.y=.21,this.mouth.scale.set(1.12,.56,.45));const i=Math.max(.12,1-this.blinkAmount*.9);this.leftPupil.scale.set(1,i,1),this.rightPupil.scale.set(1,i,1)}updateShadow(t){const e=Math.abs(this.position.y-t),i=this.size.getCurrentScale(),n=Math.max(.22,1-e*.11);this.shadowBlob.position.set(this.position.x,t+(this.upsideDown?-.04:.04),this.position.z),this.shadowBlob.rotation.x=this.upsideDown?Math.PI/2:-Math.PI/2,this.shadowBlob.scale.setScalar(i*(.85+e*.04)*n),this.shadowBlob.material.opacity=.3*n}getRunPhase(){return this.runPhase}isInRagdoll(){return this.isRagdoll}}class um{constructor(t){b(this,"camera");b(this,"currentPos",new L(0,6.2,10.5));b(this,"currentLook",new L(0,1.4,-4));b(this,"shakeIntensity",0);b(this,"menuAngle",0);this.camera=t}reset(){this.currentPos.set(0,6,9.8),this.currentLook.set(0,1.5,-5),this.shakeIntensity=0,this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook)}addShake(t){this.shakeIntensity=Math.min(1.1,Math.max(this.shakeIntensity,t))}updateMenu(t,e){this.menuAngle+=t*.42;const n=(this.camera.aspect<.85?8.8:7)+(e-1)*1.45,r=new L(Math.sin(this.menuAngle)*2.2,2.2+e*.55,n),a=new L(0,1.15*Math.max(.82,e*.88)+.35,0),o=1-Math.exp(-5*t);this.currentPos.lerp(r,o),this.currentLook.lerp(a,o),this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook)}updatePlaying(t,e,i,n,r=!1,a=1){const o=this.camera.aspect<.85,l=o?12.2:9.8,c=(i-1)*2.2,h=a>1.08,u=(a-1)*7.5,p=h&&i<.78?-.55:0;let f,g;if(r&&!n)f=new L(e.x*.55+(o?0:.6),o?2.4:2.75,e.z+l+c*.9),g=new L(e.x*.35,4.65-c*.18,e.z+(o?-11.5:-12.8));else{const O=o?6.6:5.3;f=new L(e.x*.55+(o?0:.6),Math.max(2.6,e.y*.48+O+c*.62+p),e.z+l+c*1.05+u);const A=o?-11:-12.5;g=new L(e.x*.35,Math.max(.6,e.y*.35+1.2+c*.28+(a-1)*1.5),e.z+A)}const m=1-Math.exp(-(n?3.2:8.5)*t);this.currentPos.lerp(f,m),this.currentLook.lerp(g,m);let d=0,y=0;this.shakeIntensity>.005?(d=(Math.random()-.5)*this.shakeIntensity*1.15,y=(Math.random()-.5)*this.shakeIntensity*.95,this.shakeIntensity*=Math.exp(-10*t)):this.shakeIntensity=0,this.camera.position.set(this.currentPos.x+d,this.currentPos.y+y,this.currentPos.z),this.camera.lookAt(this.currentLook);const x=(o?62:56)+(i-1)*3.5+(a-1)*24;Math.abs(this.camera.fov-x)>.05&&(this.camera.fov+=(x-this.camera.fov)*(1-Math.exp(-6*t)),this.camera.updateProjectionMatrix())}}class dm{constructor(t){b(this,"group",new Wt);b(this,"pool",[]);b(this,"maxCoins",110);b(this,"elapsed",0);b(this,"hideLowerCoins",!1);t.add(this.group);const e=new Ee(.46,.46,.14,16);e.rotateZ(Math.PI/2);const i=new bt({color:16766011,emissive:14251782,emissiveIntensity:.24,metalness:.55,roughness:.22});for(let n=0;n<this.maxCoins;n++){const r=new W(e,i);r.visible=!1,r.castShadow=!1,this.group.add(r),this.pool.push({mesh:r,active:!1,baseY:1,phase:Math.random()*Math.PI*2})}}setHideLowerCoins(t){this.hideLowerCoins=t;for(const e of this.pool)e.active&&(e.mesh.visible=!(t&&e.baseY<3.5))}spawnCoin(t,e,i){const n=this.pool.find(r=>!r.active);n&&(n.active=!0,n.baseY=e,n.phase=i*.4,n.mesh.visible=!(this.hideLowerCoins&&e<3.5),n.mesh.position.set(t,e,i),n.mesh.rotation.set(0,n.phase,0))}spawnLine(t,e,i,n,r=2){for(let a=0;a<n;a++)this.spawnCoin(t,e,i-a*r)}spawnArc(t,e,i,n,r=5){for(let a=0;a<r;a++){const o=r===1?.5:a/(r-1),l=1+Math.sin(o*Math.PI)*n;this.spawnCoin(t,l,e-o*i)}}update(t,e,i,n,r){this.elapsed+=t;const a=e.y+i*.5,o=Math.max(.95,n+.85);for(let l=0;l<this.pool.length;l++){const c=this.pool[l];if(!c.active)continue;if(c.mesh.position.z>e.z+18){c.active=!1,c.mesh.visible=!1;continue}c.mesh.rotation.y+=t*3.8,c.mesh.position.y=c.baseY+Math.sin(this.elapsed*3.8+c.phase)*.16;const h=c.mesh.position.x-e.x,u=c.mesh.position.z-e.z,p=Math.abs(c.mesh.position.y-a),f=Math.max(1.2,i*.65+.55);if(p<=f&&h*h+u*u<=o*o){const g=c.mesh.position.x,v=c.mesh.position.y,m=c.mesh.position.z;c.active=!1,c.mesh.visible=!1,r(g,v,m)}}}clearAheadOf(t){for(const e of this.pool)e.active&&e.mesh.position.z<t&&(e.active=!1,e.mesh.visible=!1)}clear(){this.hideLowerCoins=!1;for(const t of this.pool)t.active=!1,t.mesh.visible=!1}}class fm{constructor(t){b(this,"group",new Wt);b(this,"items",[]);b(this,"nextId",1);b(this,"elapsed",0);b(this,"worldScaleCurrent",1);b(this,"worldScaleTarget",1);b(this,"signTextures",new Map);b(this,"matCyan",new bt({color:440020,roughness:.38,metalness:.06}));b(this,"matCyanDark",new bt({color:947344,roughness:.42}));b(this,"matOrange",new bt({color:16747567,roughness:.35,metalness:.05}));b(this,"matYellow",new bt({color:16766011,roughness:.34,metalness:.08}));b(this,"matPurple",new bt({color:8141549,roughness:.34,metalness:.1}));b(this,"matLime",new bt({color:4906624,roughness:.38,metalness:.04}));b(this,"matWood",new bt({color:14261074,roughness:.68}));b(this,"matWoodDark",new bt({color:10249796,roughness:.75}));b(this,"matSlate",new bt({color:3359061,roughness:.46,metalness:.18}));b(this,"matSteel",new bt({color:4674921,roughness:.35,metalness:.35}));b(this,"matMagenta",new bt({color:15485081,roughness:.28,metalness:.06}));b(this,"matDark",new bt({color:1712696,roughness:.4}));b(this,"matStripe");b(this,"matCrackedWall");t.add(this.group),this.matStripe=new bt({map:this.createStripeTexture("#ffd43b","#1a2238"),roughness:.42}),this.matCrackedWall=new bt({map:this.createCrackedWallTexture(),roughness:.48})}createStripeTexture(t,e){const i=document.createElement("canvas");i.width=256,i.height=64;const n=i.getContext("2d");n.fillStyle=t,n.fillRect(0,0,256,64),n.fillStyle=e;for(let a=-64;a<320;a+=48)n.beginPath(),n.moveTo(a,0),n.lineTo(a+24,0),n.lineTo(a-8,64),n.lineTo(a-32,64),n.closePath(),n.fill();const r=new dn(i);return r.wrapS=Gi,r.wrapT=Gi,r.repeat.set(3,1),r}createCrackedWallTexture(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#ff6b4a",e.fillRect(0,0,256,256),e.strokeStyle="#c2410c",e.lineWidth=6;for(let i=0;i<256;i+=64){e.beginPath(),e.moveTo(0,i),e.lineTo(256,i),e.stroke();const n=i/64%2===0?0:42;for(let r=n;r<256;r+=84)e.beginPath(),e.moveTo(r,i),e.lineTo(r,i+64),e.stroke()}return e.strokeStyle="#fff3b0",e.lineWidth=9,e.lineCap="round",e.beginPath(),e.moveTo(128,128),e.lineTo(94,72),e.lineTo(120,22),e.moveTo(128,128),e.lineTo(176,86),e.lineTo(222,64),e.moveTo(128,128),e.lineTo(78,174),e.lineTo(44,232),e.moveTo(128,128),e.lineTo(166,180),e.lineTo(192,234),e.stroke(),e.strokeStyle="#1a2238",e.lineWidth=4,e.stroke(),new dn(t)}getSignTexture(t,e,i){const n=`${t}_${e}_${i}`;let r=this.signTextures.get(n);if(r)return r;const a=document.createElement("canvas");a.width=512,a.height=160;const o=a.getContext("2d");return o.fillStyle=e,o.strokeStyle="#1a2238",o.lineWidth=14,o.beginPath(),o.roundRect(10,10,492,140,32),o.fill(),o.stroke(),o.font='900 72px "Trebuchet MS", "Arial Rounded MT Bold", sans-serif',o.textAlign="center",o.textBaseline="middle",o.lineWidth=10,o.strokeStyle="#1a2238",o.strokeText(t,256,84),o.fillStyle=i,o.fillText(t,256,84),r=new dn(a),this.signTextures.set(n,r),r}makeSignMesh(t,e,i,n=3.2,r=1){const a=new $e({map:this.getSignTexture(t,e,i),transparent:!0,fog:!1});return new W(new Oe(n,r),a)}setWorldScaleTarget(t){this.worldScaleTarget=t}spawn(t,e,i,n=0){const r=e-i,a=(e+r)*.5,o=new Wt,l={id:this.nextId++,kind:t,group:o,zStart:e,zEnd:r,active:!0,triggered:!1,smashed:!1,pushOffsetZ:0,pushVelocity:0};switch(t){case"tiny_tunnel":{l.clearanceY=1.28;const h=1.55,u=2.15,p=this.matCyan.clone();p.transparent=!0,p.opacity=1,l.roofMat=p;const f=new W(new mt(h,u,i),this.matCyanDark);f.position.set(-Rt*.5+h*.5,u*.5,a),f.castShadow=!0,f.receiveShadow=!0;const g=new W(new mt(h,u,i),this.matCyanDark);g.position.set(Rt*.5-h*.5,u*.5,a),g.castShadow=!0,g.receiveShadow=!0;const v=1.02,m=new W(new mt(Rt,v,i),p);m.position.set(0,1.28+v*.5,a),m.castShadow=!0,m.receiveShadow=!0;const d=new W(new mt(Rt+.16,.34,.42),this.matStripe);d.position.set(0,1.28+.17,e+.08),l.lipMesh=d;const y=new W(new mt(Rt-h*2-.1,.06,i+2.4),this.matYellow);y.position.set(0,.03,a+.8);const T=this.makeSignMesh("TINY ↓","#06b6d4","#ffffff",3.1,.96);T.position.set(0,1.28+.62,e+.14),l.signMesh=T,o.add(f,g,m,d,y,T);break}case"low_ceiling":{l.clearanceY=1.28;const h=new mt(.75,4.4,.8),u=new W(h,this.matSlate);u.position.set(-Rt*.5+.38,2.2,a),u.castShadow=!0;const p=new W(h,this.matSlate);p.position.set(Rt*.5-.38,2.2,a),p.castShadow=!0;const f=1.55,g=new W(new mt(Rt-.6,f,Math.max(1.2,i)),this.matYellow);g.position.set(0,1.28+f*.5,a),g.castShadow=!0;const v=new W(new mt(Rt-.5,.38,Math.max(1.3,i+.1)),this.matStripe);v.position.set(0,1.28+.19,a);const m=this.makeSignMesh("SHRINK ↓","#0ea5e9","#fff",3,.92);m.position.set(0,1.28+.95,e+.12),o.add(u,p,g,v,m);break}case"giant_wall":{const h=new W(new mt(Rt-.5,3.9,1.15),this.matCrackedWall);h.position.set(0,3.9*.5,a),h.castShadow=!0,h.receiveShadow=!0;const u=new W(new mt(Rt-.3,.35,1.3),this.matOrange);u.position.set(0,3.9+.1,a);const p=this.makeSignMesh("SMASH! ↑","#ff595e","#fff",3.25,1);p.position.set(0,2.8,a+.65),o.add(h,u,p);break}case"fragile_bridge":{const c=Math.max(4,Math.floor(i/1.35)),h=i/c-.12,u=[],p=new mt(.28,.55,i),f=new W(p,this.matWoodDark);f.position.set(-2.55,.25,a);const g=new W(p,this.matWoodDark);g.position.set(2.55,.25,a),o.add(f,g);for(let d=0;d<c;d++){const y=e-(d+.5)*(i/c),T=new W(new mt(4.8,.34,h),d%2===0?this.matWood:this.matWoodDark);T.position.set(0,-.17,y),T.receiveShadow=!0,T.castShadow=!0,o.add(T),u.push({mesh:T,yVel:0,cracked:!1,delay:d*.04})}const v=new W(new mt(.22,1.9,.22),this.matWoodDark);v.position.set(-2.75,.95,e+.3);const m=this.makeSignMesh("FRAGILE!","#f59e0b","#fff",2.45,.78);m.position.set(-2,2,e+.45),o.add(v,m),l.planks=u,l.collapseTimer=0;break}case"moving_crusher":{l.clearanceY=1.24,l.crusherPhase=Math.random()*Math.PI*2,l.crusherSpeed=2.6+n*.25;const c=new W(new mt(Rt,.65,2.1),this.matSlate);c.position.set(0,5.4,a);const h=new W(new mt(.65,5.4,1.1),this.matSlate);h.position.set(-Rt*.5+.32,2.7,a);const u=new W(new mt(.65,5.4,1.1),this.matSlate);u.position.set(Rt*.5-.32,2.7,a);const p=new Wt,f=new W(new mt(Rt-1.5,2.2,2.2),this.matPurple);f.position.y=1.1,f.castShadow=!0;const g=new W(new mt(Rt-1.4,.36,2.3),this.matStripe);g.position.y=.18;const v=new W(new Ee(.32,.32,3.8,10),this.matSteel);v.position.y=3.8;const m=this.makeSignMesh("CRUSHER!","#7c3aed","#fff",2.8,.88);m.position.set(0,1.2,1.16),p.add(f,g,v,m),p.position.set(0,2.2,a),l.crusherHead=p,o.add(c,h,u,p);break}case"heavy_push_block":{const h=new W(new mt(Rt-1.7,2.65,2.1),this.matSteel);h.position.set(0,2.65*.5+.25,a),h.castShadow=!0,h.receiveShadow=!0;const u=new W(new mt(Rt-1.55,.38,2.25),this.matOrange);u.position.set(0,2.65+.2,a);const p=new Ee(.34,.34,.55,12);p.rotateZ(Math.PI/2);for(const g of[-2.1,2.1]){const v=new W(p,this.matDark);v.position.set(g,.34,a),o.add(v)}const f=this.makeSignMesh("PUSH! ↑","#f97316","#fff",3.1,.96);f.position.set(0,1.65,a+1.1),o.add(h,u,f);break}case"bouncy_platform":{const c=new W(new Ee(2.3,2.55,.36,18),this.matDark);c.position.set(0,.12,a);const h=new Wt,u=new W(new Ee(2.15,2.15,.38,18),this.matMagenta);u.position.set(0,.44,0),u.receiveShadow=!0;const p=new W(new Ee(1.15,1.15,.42,16),this.matYellow);p.position.set(0,.45,0),h.add(u,p),h.position.set(0,0,a),l.springTop=h,l.springBounce=0,o.add(c,h);break}case"large_gap":{const c=new W(new mt(Rt-.6,.34,2.2),this.matOrange);c.position.set(0,.17,e+.9),c.rotation.x=.16,c.receiveShadow=!0;const h=new W(new mt(Rt-.5,.16,.6),this.matStripe);h.position.set(0,.36,e+.05);const u=this.makeSignMesh("GROW! JUMP!","#ea580c","#fff",3.4,.98);u.position.set(0,2.2,e+.25),o.add(c,h,u);break}case"rotating_hammer":{l.clearanceY=1.24,l.hammerPhase=Math.random()*Math.PI*2,l.hammerSpeed=2.4+n*.28,l.hammerAngle=0;const c=new W(new mt(Rt,.6,1.2),this.matSlate);c.position.set(0,5.1,a);const h=new W(new mt(.65,5.1,.9),this.matSlate);h.position.set(-Rt*.5+.32,2.55,a);const u=new W(new mt(.65,5.1,.9),this.matSlate);u.position.set(Rt*.5-.32,2.55,a);const p=new Wt;p.position.set(0,4.95,a);const f=new W(new Ee(.45,.45,1,12),this.matYellow);f.rotation.x=Math.PI/2;const g=new W(new Ee(.18,.18,3.05,10),this.matSteel);g.position.set(0,-1.52,0);const v=new W(new Ee(.76,.76,2.35,14),this.matMagenta);v.rotation.z=Math.PI/2,v.position.set(0,-3.02,0),v.castShadow=!0;const m=new W(new Ee(.82,.82,.28,14),this.matYellow);m.rotation.z=Math.PI/2,m.position.set(-1.12,-3.02,0);const d=new W(new Ee(.82,.82,.28,14),this.matYellow);d.rotation.z=Math.PI/2,d.position.set(1.12,-3.02,0),p.add(f,g,v,m,d);const y=this.makeSignMesh("HAMMER ↓","#ec4899","#fff",3,.9);y.position.set(0,5.75,e+.15),l.hammerPivot=p,o.add(c,h,u,p,y);break}case"narrow_platform":{const c=new Wt,h=new W(new mt(1.75,.56,i),this.matLime);h.position.set(0,-.28,a),h.receiveShadow=!0,h.castShadow=!0;const u=new W(new mt(.32,.06,i-.4),this.matYellow);u.position.set(0,.02,a);const p=new W(new mt(1.1,.65,i-.2),this.matCyanDark);p.position.set(0,-.82,a),c.add(h,u,p),l.beamMesh=c,l.wobbleTimer=0;const f=new W(new mt(.2,1.9,.2),this.matSlate);f.position.set(2.2,.95,e+.35);const g=this.makeSignMesh("TINY BEAM!","#22c55e","#fff",2.9,.85);g.position.set(1.9,2,e+.5),o.add(c,f,g);break}}return this.group.add(o),this.items.push(l),l}update(t,e){this.elapsed+=t,this.worldScaleCurrent+=(this.worldScaleTarget-this.worldScaleCurrent)*(1-Math.exp(-3.4*t));for(let i=this.items.length-1;i>=0;i--){const n=this.items[i];if(n.zEnd>e+22){n.roofMat?.dispose(),this.group.remove(n.group),this.items.splice(i,1);continue}if(n.kind==="giant_wall"||n.kind==="heavy_push_block"||n.kind==="moving_crusher"||n.kind==="rotating_hammer"){const r=1+(this.worldScaleCurrent-1)*.68,a=1+(this.worldScaleCurrent-1)*.95;n.group.scale.set(r,a,1)}if(n.roofMat){const r=e<n.zStart-.6&&e>n.zEnd-12.5,a=r?.16:1;n.roofMat.opacity+=(a-n.roofMat.opacity)*(1-Math.exp(-12*t)),n.signMesh&&(n.signMesh.visible=!r),n.lipMesh&&(n.lipMesh.visible=!r)}if(n.kind==="moving_crusher"&&n.crusherHead&&n.crusherSpeed){const a=1.24+(Math.sin(this.elapsed*n.crusherSpeed+(n.crusherPhase??0))*.5+.5)*2.25;n.crusherHead.position.y=a,n.clearanceY=a}if(n.kind==="rotating_hammer"&&n.hammerPivot&&n.hammerSpeed){const r=Math.sin(this.elapsed*n.hammerSpeed+(n.hammerPhase??0))*.98;n.hammerPivot.rotation.z=r,n.hammerAngle=r}if(n.kind==="bouncy_platform"&&n.springTop)if(n.springBounce&&n.springBounce>0){n.springBounce=Math.max(0,n.springBounce-t*5.2),n.springTop.position.y=Math.sin(n.springBounce*Math.PI*2)*.42*n.springBounce;const r=1+n.springBounce*.16;n.springTop.scale.set(r,1/r,r)}else n.springTop.position.y=0,n.springTop.scale.set(1,1,1);if(n.kind==="heavy_push_block"&&n.pushVelocity>.05&&(n.pushOffsetZ-=n.pushVelocity*t,n.group.position.z=n.pushOffsetZ,n.pushVelocity*=Math.exp(-3.2*t)),n.kind==="narrow_platform"&&n.beamMesh&&n.wobbleTimer&&n.wobbleTimer>0&&(n.beamMesh.rotation.z=Math.sin(this.elapsed*22)*Math.min(.45,n.wobbleTimer*.65)),n.kind==="fragile_bridge"&&n.planks)for(const r of n.planks)r.cracked&&(r.delay>0?(r.delay-=t,r.mesh.position.x=(Math.random()-.5)*.22):(r.yVel-=30*t,r.mesh.position.y+=r.yVel*t,r.mesh.rotation.x+=t*1.9,r.mesh.rotation.z+=t*.7))}}getItems(){return this.items}clearAheadOf(t){for(let e=this.items.length-1;e>=0;e--){const i=this.items[e];i.zStart<t&&(i.roofMat?.dispose(),this.group.remove(i.group),this.items.splice(e,1))}}clear(){for(const t of this.items)t.roofMat?.dispose(),this.group.remove(t.group);this.items.length=0,this.nextId=1,this.worldScaleCurrent=1,this.worldScaleTarget=1}}class pm{constructor(t,e,i){b(this,"worldRoot",new Wt);b(this,"trackGroup",new Wt);b(this,"decorGroup",new Wt);b(this,"ceilingObstaclesGroup",new Wt);b(this,"ceilingObstacles",[]);b(this,"ceilingFrontierZ",0);b(this,"lastCeilKind",null);b(this,"ceilSignCache",new Map);b(this,"segments",[]);b(this,"clouds",[]);b(this,"obstacles");b(this,"coins");b(this,"frontierZ",18);b(this,"sectionCount",0);b(this,"lastKind",null);b(this,"tutorialIndex",0);b(this,"matPalette");b(this,"matRailA",new bt({color:16777215,roughness:.35}));b(this,"matRailB",new bt({color:16734558,roughness:.38}));b(this,"matUnderside",new bt({color:1981023,roughness:.65}));b(this,"matSlipperyIce",new bt({color:10875900,roughness:.12,metalness:.18}));b(this,"matBounceFloor",new bt({color:16361684,roughness:.25,metalness:.08}));b(this,"lavaMesh");b(this,"lavaWaveGroup",new Wt);b(this,"lavaWaveBlobs",[]);b(this,"lavaWaveTargetY",-7.5);b(this,"lavaWaveCurrentY",-7.5);b(this,"lavaActiveFlag",!1);b(this,"highGravActiveFlag",!1);b(this,"giantWorldActiveFlag",!1);b(this,"lavaEscapeQueue",[]);b(this,"lavaTargetY",-11);b(this,"lavaCurrentY",-11);b(this,"lavaTime",0);b(this,"ceilingGroup",new Wt);b(this,"ceilingTargetY",18);b(this,"ceilingCurrentY",18);b(this,"decorScaleTarget",1);b(this,"decorScaleCurrent",1);b(this,"rotationAmpTarget",0);b(this,"rotationAmpCurrent",0);b(this,"tutorialSequence",[{kind:"tiny_tunnel",prompt:"TAP LEFT TO SHRINK ↓"},{kind:"giant_wall",prompt:"TAP RIGHT TO SMASH ↑"},{kind:"low_ceiling",prompt:"SHRINK UNDER THE BAR!"},{kind:"large_gap",prompt:"GROW TO JUMP FAR!"},{kind:"rotating_hammer",prompt:"SHRINK UNDER THE HAMMER!"},{kind:"narrow_platform",prompt:"SHRINK! NARROW BEAM!"},{kind:"fragile_bridge",prompt:"SHRINK! WEAK BRIDGE!"},{kind:"heavy_push_block",prompt:"GROW TO PUSH!"}]);b(this,"comboPairs",[["tiny_tunnel","giant_wall"],["giant_wall","tiny_tunnel"],["low_ceiling","giant_wall"],["giant_wall","low_ceiling"],["tiny_tunnel","heavy_push_block"],["heavy_push_block","low_ceiling"],["narrow_platform","giant_wall"],["fragile_bridge","large_gap"]]);b(this,"promptZones",[]);b(this,"activeFloorOverride","NORMAL");b(this,"activeLevel",null);b(this,"finishSpawned",!1);b(this,"finishGroup",new Wt);this.obstacles=e,this.coins=i,t.add(this.worldRoot),this.worldRoot.add(this.trackGroup),this.worldRoot.add(e.group),t.add(this.decorGroup),this.matPalette=[new bt({color:16317180,roughness:.52}),new bt({color:14412542,roughness:.52}),new bt({color:16708551,roughness:.52}),new bt({color:14482663,roughness:.52})];const n=new Oe(140,260,14,18);n.rotateX(-Math.PI/2);const r=new bt({color:16729344,emissive:16734751,emissiveIntensity:.72,roughness:.35});this.lavaMesh=new W(n,r),this.lavaMesh.position.set(0,-11,-70),this.lavaMesh.visible=!1,t.add(this.lavaMesh);const a=new bt({color:16726784,emissive:16729344,emissiveIntensity:.85,roughness:.3}),o=new bt({color:16760331,emissive:16747520,emissiveIntensity:.95,roughness:.25}),l=new Ee(.92,1.12,Rt+9.5,14,1,!1,0,Math.PI*1.15);l.rotateZ(Math.PI/2);const c=new W(l,a);c.position.set(0,-.15,0),this.lavaWaveGroup.add(c);const h=new ve(.68,10,8);for(let v=0;v<9;v++){const m=-Rt*.5-2.4+v*((Rt+4.8)/8),d=Math.min(1,Math.abs(m)/4.2),y=new W(h,v%2===0?o:a),T=.22+d*1.35+(v%3===1?.14:0),x=.72+d*.55;y.scale.set(1.2*x,.82*x,.95*x),y.position.set(m,T,-.35),this.lavaWaveGroup.add(y),this.lavaWaveBlobs.push({mesh:y,phase:v*.85,baseY:T})}this.lavaWaveGroup.position.set(0,-7.5,6),this.lavaWaveGroup.visible=!1,t.add(this.lavaWaveGroup);const u=new W(new mt(Rt+.4,.55,170),new bt({color:3462041,roughness:.35,emissive:366185,emissiveIntensity:.18}));u.position.set(0,.275,-60);const p=new bt({color:16777215,roughness:.3}),f=new W(new mt(.42,.36,170),p);f.position.set(-Rt*.5,.1,-60);const g=new W(new mt(.42,.36,170),p);g.position.set(Rt*.5,.1,-60),this.ceilingGroup.add(u,f,g),this.ceilingGroup.position.y=18,this.ceilingGroup.visible=!1,this.worldRoot.add(this.ceilingGroup),this.worldRoot.add(this.ceilingObstaclesGroup),this.finishGroup.visible=!1,this.worldRoot.add(this.finishGroup),this.buildFinishArch(),this.initClouds()}buildFinishArch(){const t=document.createElement("canvas");t.width=256,t.height=64;const e=t.getContext("2d"),i=32;for(let y=0;y<64;y+=i)for(let T=0;T<256;T+=i)e.fillStyle=(T/i+y/i)%2===0?"#ffffff":"#1a2238",e.fillRect(T,y,i,i);const n=new dn(t);n.wrapS=Gi,n.wrapT=Gi;const r=document.createElement("canvas");r.width=512,r.height=140;const a=r.getContext("2d");a.fillStyle="#ffd43b",a.strokeStyle="#1a2238",a.lineWidth=14,a.beginPath(),a.roundRect(10,10,492,120,28),a.fill(),a.stroke(),a.font='900 76px "Trebuchet MS", "Arial Rounded MT Bold", sans-serif',a.textAlign="center",a.textBaseline="middle",a.lineWidth=10,a.strokeStyle="#1a2238",a.strokeText("FINISH!",256,72),a.fillStyle="#16a34a",a.fillText("FINISH!",256,72);const o=new dn(r),l=new bt({color:16766011,roughness:.28,metalness:.35}),c=new W(new mt(.85,5.4,.85),l);c.position.set(-Rt*.5+.2,2.7,0),c.castShadow=!0;const h=new W(new mt(.85,5.4,.85),l);h.position.set(Rt*.5-.2,2.7,0),h.castShadow=!0;const u=new W(new mt(Rt+.6,1.15,.65),new $e({map:n,fog:!1}));u.position.set(0,4.9,0);const p=new W(new Oe(4.2,1.15),new $e({map:o,transparent:!0,fog:!1}));p.position.set(0,6.05,.4);const f=new W(new Oe(Rt,1.8),new $e({map:n}));f.rotation.x=-Math.PI/2,f.position.set(0,.04,0);const g=new ve(.58,12,10),v=new bt({color:4906624,emissive:2278750,emissiveIntensity:.45}),m=new W(g,v);m.position.set(-Rt*.5+.2,5.75,0);const d=new W(g,v);d.position.set(Rt*.5-.2,5.75,0),this.finishGroup.add(c,h,u,p,f,m,d)}initClouds(){const t=new bt({color:16777215,roughness:.8}),e=new ve(1,10,8);for(let i=0;i<18;i++){const n=new Wt,r=i%2===0?-1:1,a=r*(11+Math.random()*20),o=-2+Math.random()*14,l=-i*11,c=new W(e,t);c.scale.set(2.2,1.1,1.5);const h=new W(e,t);h.scale.set(1.5,.9,1.2),h.position.set(1.5,-.2,.2);const u=new W(e,t);if(u.scale.set(1.4,.8,1.1),u.position.set(-1.5,-.25,-.1),n.add(c,h,u),i%3===0){const p=[16741775,16765286,7532509,10182117],f=new bt({color:p[i%p.length],roughness:.4}),g=new W(new mt(2.6,8+Math.random()*8,2.6),f);g.position.set(r*(6+Math.random()*8),-12,0),g.rotation.y=Math.random(),n.add(g)}n.position.set(a,o,l),this.decorGroup.add(n),this.clouds.push({group:n,zOffset:l,xBase:a,yBase:o,drift:.4+Math.random()*.6,baseScale:.85+Math.random()*.35})}}reset(t=null){this.activeLevel=t,this.finishSpawned=!1,this.finishGroup.visible=!1;for(const e of this.segments)this.trackGroup.remove(e.group);this.segments.length=0,this.promptZones.length=0,this.obstacles.clear(),this.coins.clear(),this.frontierZ=18,this.sectionCount=0,this.tutorialIndex=0,this.lastKind=null,this.activeFloorOverride="NORMAL",this.lavaTargetY=-11,this.lavaCurrentY=-11,this.lavaMesh.position.y=-11,this.lavaMesh.visible=!1,this.lavaWaveTargetY=-7.5,this.lavaWaveCurrentY=-7.5,this.lavaWaveGroup.position.y=-7.5,this.lavaWaveGroup.visible=!1,this.lavaActiveFlag=!1,this.highGravActiveFlag=!1,this.giantWorldActiveFlag=!1,this.trackGroup.scale.x=1,this.lavaEscapeQueue=[],this.ceilingTargetY=18,this.ceilingCurrentY=18,this.ceilingGroup.position.y=18,this.ceilingGroup.visible=!1,this.obstacles.group.visible=!0,this.clearCeilingObstacles(),this.decorScaleTarget=1,this.decorScaleCurrent=1,this.rotationAmpTarget=0,this.rotationAmpCurrent=0,this.worldRoot.rotation.z=0,t?(this.addTrackPlatform(this.frontierZ,36),this.coins.spawnLine(0,1,-3,4,2.2),this.promptZones.push({zStart:4,zEnd:-16,text:`LVL ${t.id}: ${t.name} (${t.targetDistance}m)`})):(this.addTrackPlatform(this.frontierZ,44),this.coins.spawnLine(0,1,-4,4,2.2)),this.fillAhead(0,0)}setFloorOverride(t){if(this.activeFloorOverride!==t){this.activeFloorOverride=t;for(const e of this.segments){if(!e.hasGround)continue;const i=e.group.children[0];i&&(i.material=t==="SLIPPERY"?this.matSlipperyIce:t==="BOUNCE"?this.matBounceFloor:e.colorMat)}}}setHighGravityActive(t){this.highGravActiveFlag=t}setLavaActive(t,e){this.lavaActiveFlag=t,this.lavaTargetY=t?-1.42:-11,this.lavaWaveTargetY=t?-.62:-7.5,t?(this.lavaMesh.visible=!0,this.lavaWaveGroup.visible=!0,e!==void 0&&this.triggerLavaEscapeSequence(e)):this.lavaEscapeQueue=[]}triggerLavaEscapeSequence(t){const e=t-14;let i=null;for(let n=0;n<this.segments.length;n++){const r=this.segments[n];if(r.zStart<e&&r.hasGround){i=r.zStart;break}}if(i===null){this.lavaEscapeQueue=["fragile_bridge","large_gap","tiny_tunnel","bouncy_platform","fragile_bridge","large_gap"];return}for(let n=this.segments.length-1;n>=0;n--){const r=this.segments[n];r.zStart<=i+.01&&(this.trackGroup.remove(r.group),this.segments.splice(n,1))}this.obstacles.clearAheadOf(i+.05),this.coins.clearAheadOf(i+.05),this.frontierZ=i,this.promptZones.push({zStart:i+1.5,zEnd:i-12,text:"🔥 ESCAPE THE LAVA! 🔥"}),this.lavaEscapeQueue=["fragile_bridge","large_gap","tiny_tunnel","bouncy_platform","fragile_bridge","large_gap"],this.fillAhead(t,60)}setReverseGravityActive(t,e){this.ceilingTargetY=t?ue:18,this.obstacles.group.visible=!t,this.coins.setHideLowerCoins(t),t?(this.ceilingGroup.visible=!0,this.clearCeilingObstacles(),this.ceilingFrontierZ=(e??0)-20,this.fillCeilingAhead(e??0)):this.clearCeilingObstacles()}getCeilSign(t,e){let i=this.ceilSignCache.get(t);if(!i){const n=document.createElement("canvas");n.width=512,n.height=140;const r=n.getContext("2d");r.fillStyle=e,r.strokeStyle="#1a2238",r.lineWidth=14,r.beginPath(),r.roundRect(10,10,492,120,28),r.fill(),r.stroke(),r.font='900 66px "Trebuchet MS", "Arial Rounded MT Bold", sans-serif',r.textAlign="center",r.textBaseline="middle",r.lineWidth=10,r.strokeStyle="#1a2238",r.strokeText(t,256,72),r.fillStyle="#ffffff",r.fillText(t,256,72),i=new dn(n),this.ceilSignCache.set(t,i)}return new $e({map:i,transparent:!0,fog:!1})}clearCeilingObstacles(){for(const t of this.ceilingObstacles)this.ceilingObstaclesGroup.remove(t.group);this.ceilingObstacles.length=0,this.lastCeilKind=null}fillCeilingAhead(t){const e=["ceil_wall","ceil_gate","ceil_glass"];for(;this.ceilingFrontierZ>t-110;){const i=e.filter(o=>o!==this.lastCeilKind),n=i[Math.floor(Math.random()*i.length)];this.lastCeilKind=n;const r=this.ceilingFrontierZ,a=new Wt;if(n==="ceil_wall"){const l=r-1.4,c=(r+l)*.5,h=3.2,u=new W(new mt(Rt-.8,h,1.4),new bt({color:16734558,roughness:.42}));u.position.set(0,ue-h*.5,c);const p=new W(new mt(Rt-.6,.34,1.4+.16),new bt({color:16766011,roughness:.32}));p.position.set(0,ue-h+.1,c);const f=new W(new Oe(3.2,.9),this.getCeilSign("SMASH!","#ff595e"));f.position.set(0,ue-1.9,c+.78),a.add(u,p,f),this.ceilingObstacles.push({kind:n,group:a,zStart:r,zEnd:l,smashed:!1,collapseTimer:0}),this.coins.spawnLine(0,ue-1.15,r+4,3,2),this.ceilingFrontierZ=l-15.5}else if(n==="ceil_gate"){const l=r-3.2,c=(r+l)*.5,h=1.28,u=1.65,p=new W(new mt(Rt-.6,u,3.2),new bt({color:440020,roughness:.34}));p.position.set(0,ue-h-u*.5,c);const f=new W(new mt(Rt-.4,.32,3.2+.14),new bt({color:16766011,roughness:.32}));f.position.set(0,ue-h-.16,c);const g=new W(new Oe(3.2,.88),this.getCeilSign("SHRINK ↑","#06b6d4"));g.position.set(0,ue-h-.95,r+.15),a.add(p,f,g),this.ceilingObstacles.push({kind:n,group:a,zStart:r,zEnd:l,smashed:!1,collapseTimer:0}),this.coins.spawnLine(0,ue-.62,r-.6,3,1.8),this.ceilingFrontierZ=l-15}else{const l=r-7.5,c=(r+l)*.5,h=new W(new mt(Rt-.5,.3,7.5),new bt({color:6809849,emissive:959977,emissiveIntensity:.38,transparent:!0,opacity:.82,roughness:.14}));h.position.set(0,ue-.08,c);const u=new bt({color:16766011,roughness:.32}),p=new W(new mt(Rt-.3,.36,.38),u);p.position.set(0,ue-.12,r);const f=new W(new mt(Rt-.3,.36,.38),u);f.position.set(0,ue-.12,l);const g=new W(new Oe(3.2,.86),this.getCeilSign("GLASS! TINY","#0ea5e9"));g.position.set(0,ue-1.35,r+.1),a.add(h,p,f,g),this.ceilingObstacles.push({kind:n,group:a,zStart:r,zEnd:l,smashed:!1,collapseTimer:0}),this.coins.spawnLine(0,ue-.65,r-1.4,4,1.8),this.ceilingFrontierZ=l-15}this.ceilingObstaclesGroup.add(a)}}getCeilingObstacles(){return this.ceilingObstacles}setGiantWorldScale(t){this.giantWorldActiveFlag=t>1.08,this.decorScaleTarget=t,this.obstacles.setWorldScaleTarget(t)}setRotationAmplitude(t){this.rotationAmpTarget=t}getWorldRoll(){return this.worldRoot.rotation.z}addTrackPlatform(t,e){const i=t-e,n=(t+i)*.5,r=new Wt,a=this.matPalette[this.sectionCount%this.matPalette.length],o=this.activeFloorOverride==="SLIPPERY"?this.matSlipperyIce:this.activeFloorOverride==="BOUNCE"?this.matBounceFloor:a,l=new W(new mt(Rt,.9,e),o);l.position.set(0,-.45,n),l.receiveShadow=!0,r.add(l);const c=new W(new mt(Rt-.55,1.8,e-.1),this.matUnderside);c.position.set(0,-1.78,n),r.add(c);const h=Math.max(1,Math.floor(e/4.2)),u=e/h;for(let g=0;g<h;g++){const v=t-(g+.5)*u,m=(g+this.sectionCount)%2===0?this.matRailA:this.matRailB,d=new mt(.45,.52,u-.08),y=new W(d,m);y.position.set(-Rt*.5+.22,.22,v);const T=new W(d,m);T.position.set(Rt*.5-.22,.22,v),r.add(y,T)}const p=Math.max(1,Math.floor(e/5)),f=new $e({color:9741240});for(let g=0;g<p;g++){const v=t-(g+.5)*(e/p),m=new W(new Oe(.32,2),f);m.rotation.x=-Math.PI/2,m.position.set(0,.02,v),r.add(m)}this.trackGroup.add(r),this.segments.push({group:r,zStart:t,zEnd:i,hasGround:!0,colorMat:a}),this.frontierZ=i,this.sectionCount++}addGapSegment(t,e=!1,i=!1){const n=this.frontierZ,r=n-t,a=new Wt;this.segments.push({group:a,zStart:n,zEnd:r,hasGround:!1,isFragile:e,isNarrow:i,colorMat:this.matPalette[0]}),this.frontierZ=r}getDifficultyPhase(t){return t<30?"TUTORIAL":t<60?"EASY":t<120?"MEDIUM":"ADVANCED"}pickNextKind(t){if(this.lavaActiveFlag){const r=["fragile_bridge","large_gap","tiny_tunnel","bouncy_platform","narrow_platform"].filter(a=>a!==this.lastKind);return r[Math.floor(Math.random()*r.length)]}if(this.highGravActiveFlag){const r=["fragile_bridge","narrow_platform","bouncy_platform","large_gap","tiny_tunnel","giant_wall"].filter(a=>a!==this.lastKind);return r[Math.floor(Math.random()*r.length)]}if(this.giantWorldActiveFlag){const r=["giant_wall","heavy_push_block","rotating_hammer","moving_crusher","tiny_tunnel"].filter(a=>a!==this.lastKind);return r[Math.floor(Math.random()*r.length)]}const i={TUTORIAL:["tiny_tunnel","giant_wall","low_ceiling","large_gap"],EASY:["tiny_tunnel","giant_wall","low_ceiling","fragile_bridge","bouncy_platform","heavy_push_block","narrow_platform"],MEDIUM:["tiny_tunnel","giant_wall","low_ceiling","fragile_bridge","moving_crusher","heavy_push_block","bouncy_platform","large_gap","rotating_hammer","narrow_platform"],ADVANCED:["tiny_tunnel","giant_wall","low_ceiling","fragile_bridge","moving_crusher","heavy_push_block","bouncy_platform","large_gap","rotating_hammer","narrow_platform"]}[t].filter(n=>n!==this.lastKind);return i[Math.floor(Math.random()*i.length)]}spawnObstacleUnit(t,e,i,n,r=0){const a=this.frontierZ;switch(t){case"tiny_tunnel":{const o=i==="TUTORIAL"?8.5:10;this.addTrackPlatform(this.frontierZ,e+o+2.5);const l=a-e;this.obstacles.spawn("tiny_tunnel",l,o),this.coins.spawnLine(0,.55+r,l-1.4,4,2);break}case"low_ceiling":{this.addTrackPlatform(this.frontierZ,e+3.2+3);const l=a-e;this.obstacles.spawn("low_ceiling",l,3.2),this.coins.spawnLine(0,.58+r,l+1.8,3,2);break}case"giant_wall":{this.addTrackPlatform(this.frontierZ,e+5.2);const o=a-e;this.obstacles.spawn("giant_wall",o,1.4),this.coins.spawnLine(0,1.4+r,o-2.2,2,1.9);break}case"heavy_push_block":{this.addTrackPlatform(this.frontierZ,e+11.5);const o=a-e;this.obstacles.spawn("heavy_push_block",o,2.3),this.coins.spawnLine(0,1.35+r,o+2.2,2,2);break}case"moving_crusher":{this.addTrackPlatform(this.frontierZ,e+8.5);const o=a-e;this.obstacles.spawn("moving_crusher",o,2.6,n),this.coins.spawnLine(0,.62+r,o+1.8,3,2);break}case"rotating_hammer":{this.addTrackPlatform(this.frontierZ,e+8.5);const o=a-e;this.obstacles.spawn("rotating_hammer",o,2.8,n),this.coins.spawnLine(0,.62+r,o+1.8,3,2.1);break}case"narrow_platform":{this.addTrackPlatform(this.frontierZ,e);const l=this.frontierZ;this.addGapSegment(11,!1,!0),this.obstacles.spawn("narrow_platform",l,11),this.coins.spawnLine(0,.62+r,l-1.6,4,2.3),this.addTrackPlatform(this.frontierZ,4.5);break}case"fragile_bridge":{this.addTrackPlatform(this.frontierZ,e);const l=this.frontierZ;this.addGapSegment(10,!0),this.obstacles.spawn("fragile_bridge",l,10),this.coins.spawnLine(0,.62+r,l-1.6,4,2.1),this.addTrackPlatform(this.frontierZ,4.5);break}case"bouncy_platform":{this.addTrackPlatform(this.frontierZ,e+15.5);const o=a-e;this.obstacles.spawn("bouncy_platform",o,4.4),this.coins.spawnArc(0,o-2.5,11.5,4.2,5);break}case"large_gap":{this.addTrackPlatform(this.frontierZ,e);const l=this.frontierZ;this.addGapSegment(8.8,!1),this.obstacles.spawn("large_gap",l,8.8),this.coins.spawnArc(0,l-.8,8.8-1.2,3.3,5),this.addTrackPlatform(this.frontierZ,7.5);break}}}spawnNextSection(t){if(this.activeLevel){const l=-this.activeLevel.targetDistance;if(this.finishSpawned){this.addTrackPlatform(this.frontierZ,30);return}if(this.frontierZ<=l+22){const g=Math.max(12,this.frontierZ-l)+42;this.addTrackPlatform(this.frontierZ,g),this.coins.spawnLine(0,1,l+12,4,2.4),this.finishGroup.position.set(0,0,l),this.finishGroup.visible=!0,this.finishSpawned=!0;return}const c=this.activeLevel,h=c.id<=3?"EASY":c.id<=8?"MEDIUM":"ADVANCED";if(this.lavaEscapeQueue.length>0){const g=this.lavaEscapeQueue.shift();this.lastKind=g;const v=g==="fragile_bridge"?7.8:8.6;this.spawnObstacleUnit(g,v,h,c.extraSpeed+.4);return}const u=g=>{const v=c.obstacles.filter(d=>d!==g),m=v.length>0?v:c.obstacles;return m[Math.floor(Math.random()*m.length)]},p=this.comboPairs.filter(([g,v])=>c.obstacles.includes(g)&&c.obstacles.includes(v));if(p.length>0&&Math.random()<c.comboChance&&this.frontierZ>l+48){const[g,v]=p[Math.floor(Math.random()*p.length)];this.lastKind=v;const m=Math.max(6.2,c.bufferLen*.56);this.spawnObstacleUnit(g,c.bufferLen,h,c.extraSpeed),this.spawnObstacleUnit(v,m,h,c.extraSpeed,.1);return}const f=u(this.lastKind);this.lastKind=f,this.spawnObstacleUnit(f,c.bufferLen,h,c.extraSpeed);return}const e=this.getDifficultyPhase(t),i=t>120?Math.min(3.2,(t-120)*.028):0,n=(e==="TUTORIAL"?14:e==="EASY"?12.5:e==="MEDIUM"?11.4:10.6)+i,r=e==="ADVANCED"?1.5:e==="MEDIUM"?.7:0;if(this.tutorialIndex<this.tutorialSequence.length){const l=this.tutorialSequence[this.tutorialIndex++];this.lastKind=l.kind;const c=this.frontierZ;this.promptZones.push({zStart:c+1.5,zEnd:c-n-2,text:l.prompt}),this.spawnObstacleUnit(l.kind,n,e,r);return}if(this.lavaEscapeQueue.length>0){const l=this.lavaEscapeQueue.shift();this.lastKind=l;const c=l==="fragile_bridge"?7.5:l==="large_gap"?8.2:8.8;this.spawnObstacleUnit(l,c,e,r+.6);return}const a=e==="ADVANCED"?.55:e==="MEDIUM"?.38:.22;if(Math.random()<a){const[l,c]=this.comboPairs[Math.floor(Math.random()*this.comboPairs.length)];this.lastKind=c;const h=(e==="ADVANCED"?6:e==="MEDIUM"?6.6:7.2)+i*.6,u=this.frontierZ;this.promptZones.push({zStart:u+1,zEnd:u-n+1.5,text:"COMBO INCOMING! ⚡"}),this.spawnObstacleUnit(l,n,e,r),this.spawnObstacleUnit(c,h,e,r,.12);return}const o=this.pickNextKind(e);this.lastKind=o,this.spawnObstacleUnit(o,n,e,r)}fillAhead(t,e){for(;this.frontierZ>t-115;)this.spawnNextSection(e)}update(t,e,i){this.fillAhead(e,i);for(let a=this.segments.length-1;a>=0;a--){const o=this.segments[a];o.zEnd>e+22&&(this.trackGroup.remove(o.group),this.segments.splice(a,1))}for(let a=this.promptZones.length-1;a>=0;a--)this.promptZones[a].zEnd>e+2&&this.promptZones.splice(a,1);this.decorScaleCurrent+=(this.decorScaleTarget-this.decorScaleCurrent)*(1-Math.exp(-3.2*t)),this.trackGroup.scale.x=1+(this.decorScaleCurrent-1)*.62;for(const a of this.clouds)a.group.position.x=a.xBase+Math.sin(i*a.drift*.4+a.zOffset)*1.1,a.group.scale.setScalar(a.baseScale*this.decorScaleCurrent),a.group.position.z>e+24&&(a.group.position.z-=195);if(this.rotationAmpCurrent+=(this.rotationAmpTarget-this.rotationAmpCurrent)*(1-Math.exp(-2.8*t)),this.worldRoot.rotation.z=this.rotationAmpCurrent>.004?Math.sin(i*1.65)*this.rotationAmpCurrent:0,this.ceilingCurrentY+=(this.ceilingTargetY-this.ceilingCurrentY)*(1-Math.exp(-4.8*t)),this.ceilingGroup.position.y=this.ceilingCurrentY,this.ceilingGroup.position.z=e-20,this.ceilingGroup.visible=this.ceilingCurrentY<16.5||this.ceilingTargetY<16.5,this.ceilingTargetY<16.5){this.fillCeilingAhead(e);for(let a=this.ceilingObstacles.length-1;a>=0;a--){const o=this.ceilingObstacles[a];o.zEnd>e+20&&(this.ceilingObstaclesGroup.remove(o.group),this.ceilingObstacles.splice(a,1))}}this.lavaTime+=t,this.lavaCurrentY+=(this.lavaTargetY-this.lavaCurrentY)*(1-Math.exp(-3.6*t)),this.lavaMesh.visible=this.lavaCurrentY>-9.2||this.lavaTargetY>-9.2,this.lavaMesh.position.z=e-65,this.lavaMesh.position.y=this.lavaCurrentY+Math.sin(this.lavaTime*2.8)*.16;const n=this.lavaMesh.material;n.emissiveIntensity=.72+Math.sin(this.lavaTime*5.2)*.2,this.lavaWaveCurrentY+=(this.lavaWaveTargetY-this.lavaWaveCurrentY)*(1-Math.exp(-4*t)),this.lavaWaveGroup.visible=this.lavaWaveCurrentY>-6||this.lavaWaveTargetY>-6;const r=e+5.85+Math.sin(this.lavaTime*2.6)*.45;this.lavaWaveGroup.position.set(0,this.lavaWaveCurrentY,r);for(const a of this.lavaWaveBlobs)a.mesh.position.y=a.baseY+Math.sin(this.lavaTime*5.6+a.phase)*.18}isOverGround(t){for(const e of this.segments)if(t<=e.zStart+.35&&t>=e.zEnd-.35)return{groundedSurface:e.hasGround,isFragile:!!e.isFragile,isNarrow:!!e.isNarrow};return{groundedSurface:!1,isFragile:!1,isNarrow:!1}}getActivePrompt(t){for(const e of this.promptZones)if(t<=e.zStart&&t>=e.zEnd)return e.text;return null}getLavaY(){return this.lavaCurrentY}}class mm{constructor(){b(this,"eventPool",["low_gravity","high_gravity","bounce_world","slippery_world","lava_rising","giant_world","reverse_gravity","chaos_rotation"]);b(this,"incompatiblePairs",[["low_gravity","high_gravity"],["bounce_world","reverse_gravity"],["lava_rising","reverse_gravity"],["giant_world","reverse_gravity"]]);b(this,"doublePairs");b(this,"phase","IDLE");b(this,"timer",16);b(this,"totalDuration",16);b(this,"activeEvents",[]);b(this,"recentHistory",[]);b(this,"eventsSurvived",0);b(this,"levelMode",null);b(this,"levelFixedEvent",null);b(this,"levelInterval",5);this.doublePairs=[];for(let t=0;t<this.eventPool.length;t++)for(let e=t+1;e<this.eventPool.length;e++){const i=this.eventPool[t],n=this.eventPool[e];this.areCompatible(i,n)&&this.doublePairs.push([i,n])}}areCompatible(t,e){return t===e?!1:!this.incompatiblePairs.some(([i,n])=>i===t&&n===e||i===e&&n===t)}pickRandomDoublePair(){const t=this.doublePairs.filter(([r,a])=>!this.recentHistory.includes(r)&&!this.recentHistory.includes(a)),e=t.length>0?t:this.doublePairs,[i,n]=e[Math.floor(Math.random()*e.length)];for(this.recentHistory.push(i,n);this.recentHistory.length>3;)this.recentHistory.shift();return[an[i],an[n]]}reset(){this.phase="IDLE",this.timer=16,this.totalDuration=16,this.activeEvents=[],this.recentHistory=[],this.eventsSurvived=0,this.levelMode=null,this.levelFixedEvent=null,this.levelInterval=5}configureForLevel(t,e,i=5){this.levelMode=t,this.levelFixedEvent=e??null,this.levelInterval=i,this.phase="IDLE",this.activeEvents=[],this.timer=Math.max(2.5,i*.65),this.totalDuration=this.timer}pickNextEvents(t){if(this.levelMode==="single"&&this.levelFixedEvent)return[an[this.levelFixedEvent]];if(this.levelMode==="double"){if(this.levelFixedEvent){const a=this.eventPool.filter(l=>this.areCompatible(this.levelFixedEvent,l)),o=a[Math.floor(Math.random()*a.length)];return[an[this.levelFixedEvent],an[o]]}return this.pickRandomDoublePair()}if(t>=120&&Math.random()<.55)return this.pickRandomDoublePair();const e=t<38?["low_gravity","high_gravity","bounce_world","slippery_world","giant_world"]:this.eventPool,i=e.filter(a=>!this.recentHistory.includes(a)),n=i.length>0?i:e,r=n[Math.floor(Math.random()*n.length)];for(this.recentHistory.push(r);this.recentHistory.length>2;)this.recentHistory.shift();return[an[r]]}update(t,e,i){if(this.levelMode!=="none"&&!(!this.levelMode&&e<6)&&(this.timer-=t,!(this.timer>0))){if(this.phase==="IDLE"){const n=this.pickNextEvents(e);this.activeEvents=n,this.phase="WARNING",this.totalDuration=n.length>1?2.6:2.2,this.timer=this.totalDuration,i.onWarning(n)}else if(this.phase==="WARNING"&&this.activeEvents.length>0){this.phase="ACTIVE";const n=Math.min(...this.activeEvents.map(r=>r.duration));this.totalDuration=n,this.timer=n,i.onStart(this.activeEvents)}else if(this.phase==="ACTIVE"&&this.activeEvents.length>0){const n=[...this.activeEvents];if(this.eventsSurvived++,this.activeEvents=[],this.phase="IDLE",this.levelMode)this.totalDuration=this.levelInterval,this.timer=this.levelInterval;else{const r=e>90?11.5:12.5,a=e>90?15.5:17.5;this.totalDuration=r+Math.random()*(a-r),this.timer=this.totalDuration}i.onEnd(n)}}}getPhase(){return this.phase}getActiveEvents(){return this.activeEvents}getRemaining(){return Math.max(0,this.timer)}getProgress(){return this.totalDuration<=0?0:Math.max(0,Math.min(1,this.timer/this.totalDuration))}getEventsSurvived(){return this.eventsSurvived}forceEvents(t,e,i=12){this.phase==="ACTIVE"&&this.activeEvents.length>0&&e.onEnd([...this.activeEvents]),this.activeEvents=t,this.phase="ACTIVE",this.totalDuration=i,this.timer=i,e.onStart(t)}forceClear(t){this.phase==="ACTIVE"&&this.activeEvents.length>0&&t.onEnd([...this.activeEvents]),this.activeEvents=[],this.phase="IDLE",this.totalDuration=15,this.timer=15}}class gm{constructor(t){b(this,"group",new Wt);b(this,"streaks",[]);b(this,"count",26);t.add(this.group);const e=new mt(.055,.055,1);for(let i=0;i<this.count;i++){const n=new $e({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),r=new W(e,n),o=(i%2===0?-1:1)*(3.9+Math.random()*4.8),l=.6+Math.random()*6.8,c=-Math.random()*42,h=2.6+Math.random()*3.8;r.scale.set(1,1,h),r.position.set(o,l,c),r.visible=!1,this.group.add(r),this.streaks.push({mesh:r,mat:n,x:o,y:l,zOffset:c,speedMult:1.45+Math.random()*.9,baseLen:h})}}update(t,e,i,n,r){const a=Math.max(0,Math.min(1,(i-n)/Math.max(.1,r-n))),o=a<=.08?0:Math.min(.62,(a-.08)*.72),l=o>.02;for(const c of this.streaks)if(c.mesh.visible=l,!!l){if(c.zOffset+=i*c.speedMult*t,c.zOffset>11){c.zOffset-=48+Math.random()*14;const h=Math.random()>.5?1:-1;c.x=h*(3.8+Math.random()*5),c.y=.6+Math.random()*6.8}c.mesh.position.set(c.x,c.y,e+c.zOffset),c.mesh.scale.set(1,1,c.baseLen*(.7+a*.95)),c.mat.opacity=o*(.55+Math.sin(c.zOffset*.14)*.35)}}hideAll(){for(const t of this.streaks)t.mesh.visible=!1,t.mat.opacity=0}}class vm{constructor(t,e){b(this,"root");b(this,"actions");b(this,"menuScreen");b(this,"levelsOverlay");b(this,"levelsGridEl");b(this,"levelsStarsEl");b(this,"levelsRangeTabsEl");b(this,"activeLevelPage",0);b(this,"lastLevelSave",null);b(this,"levelCompleteOverlay");b(this,"shopOverlay");b(this,"guideOverlay");b(this,"guideContentEl");b(this,"guideTabBtns",[]);b(this,"hudScreen");b(this,"pauseOverlay");b(this,"gameoverOverlay");b(this,"flashOverlay");b(this,"menuCoinsEl");b(this,"menuBestEl");b(this,"menuLevelsSubEl");b(this,"shopCoinsEl");b(this,"shopGridEl");b(this,"hudDistanceEl");b(this,"hudScoreEl");b(this,"hudCoinsEl");b(this,"levelBadgeEl");b(this,"hudLevelProgEl");b(this,"hudLevelProgFillEl");b(this,"sizeBadgeEl");b(this,"sizeBadgeIconEl");b(this,"sizeBadgeTextEl");b(this,"chaosBannerEl");b(this,"chaosLabelEl");b(this,"chaosTitleEl");b(this,"chaosFillEl");b(this,"tutorialPillEl");b(this,"shrinkBtnEl");b(this,"growBtnEl");b(this,"sfxBtns",[]);b(this,"musicBtns",[]);b(this,"shopTabBtns",[]);b(this,"goReasonEl");b(this,"goNewBestEl");b(this,"goDistEl");b(this,"goScoreEl");b(this,"goCoinsEl");b(this,"goBestEl");b(this,"goReviveBtn");b(this,"goReviveStatusEl");b(this,"lcTitleEl");b(this,"lcStarsEl");b(this,"lcCoinsEl");b(this,"lcBonusEl");b(this,"lcGoalEl");b(this,"lcNextBtn");b(this,"lastHudChaosKey","");b(this,"activeShopTab","skins");b(this,"activeGuideTab","basics");b(this,"lastSaveSnapshot",null);this.root=t,this.actions=e,this.root.innerHTML="",this.flashOverlay=document.createElement("div"),this.flashOverlay.className="screen-flash",this.root.appendChild(this.flashOverlay),this.menuScreen=document.createElement("div"),this.menuScreen.className="menu-screen",this.menuScreen.innerHTML=`
      <div class="menu-top-bar">
        <div class="pill-stat"><span class="icon">🪙</span><span data-el="menu-coins">0</span></div>
        <div style="display:flex;gap:8px;">
          <button class="icon-btn" data-action="open-guide" title="How to Play" aria-label="How to Play">❓</button>
          <button class="icon-btn" data-action="sfx" title="Toggle SFX" aria-label="Toggle Sound Effects">🔊</button>
          <button class="icon-btn" data-action="music" title="Toggle Music" aria-label="Toggle Music">🎵</button>
        </div>
      </div>

      <div class="menu-header">
        <h1 class="title-main">SIZE<br/>MATTERS</h1>
        <div class="title-sub">CHAOS RUN</div>
      </div>

      <div class="menu-footer">
        <div class="best-strip">🏆 BEST: <span data-el="menu-best">0</span> pts</div>
        <div class="menu-modes-row">
          <button class="btn-mode survival" data-action="play-survival">
            <span class="mode-title">SURVIVAL</span>
            <span class="mode-sub">ENDLESS · 2.0×</span>
          </button>
          <button class="btn-mode levels" data-action="open-levels">
            <span class="mode-title">LEVELS</span>
            <span class="mode-sub" data-el="menu-levels-sub">0/36 ★</span>
          </button>
        </div>
        <button class="btn-shop-compact" data-action="open-shop" aria-label="Open Shop">
          <span>🛍️</span><span>SHOP</span>
        </button>
        <div class="menu-hint">
          <span><span class="keycap">A</span> / <span class="keycap">←</span> SHRINK</span>
          <span style="opacity:.4">|</span>
          <span><span class="keycap">D</span> / <span class="keycap">→</span> GROW</span>
        </div>
      </div>
    `,this.root.appendChild(this.menuScreen),this.shopOverlay=document.createElement("div"),this.shopOverlay.className="shop-overlay hidden",this.shopOverlay.innerHTML=`
      <div class="shop-top-bar">
        <div class="pill-stat"><span class="icon">🪙</span><span data-el="shop-coins">0</span></div>
        <button class="icon-btn" data-action="close-shop" aria-label="Close Shop">✕</button>
      </div>
      <div class="shop-sheet">
        <div class="shop-tabs">
          <button class="shop-tab active" data-tab="skins">SKINS</button>
          <button class="shop-tab" data-tab="faces">FACES</button>
          <button class="shop-tab" data-tab="trails">TRAILS</button>
        </div>
        <div class="shop-grid" data-el="shop-grid"></div>
      </div>
    `,this.root.appendChild(this.shopOverlay),this.guideOverlay=document.createElement("div"),this.guideOverlay.className="modal-overlay hidden",this.guideOverlay.innerHTML=`
      <div class="guide-card">
        <div class="guide-header">
          <h2 class="guide-title">HOW TO PLAY</h2>
          <button class="icon-btn" data-action="close-guide" aria-label="Close How to Play">✕</button>
        </div>
        <div class="shop-tabs" style="margin-bottom:0;">
          <button class="shop-tab active" data-guide-tab="basics">BASICS</button>
          <button class="shop-tab" data-guide-tab="obstacles">OBSTACLES</button>
          <button class="shop-tab" data-guide-tab="chaos">CHAOS</button>
        </div>
        <div class="guide-content" data-el="guide-content"></div>
        <button class="btn-play" style="max-width:none;height:52px;font-size:1.3rem;animation:none;" data-action="close-guide">GOT IT!</button>
      </div>
    `,this.root.appendChild(this.guideOverlay),this.levelsOverlay=document.createElement("div"),this.levelsOverlay.className="modal-overlay hidden",this.levelsOverlay.innerHTML=`
      <div class="guide-card">
        <div class="guide-header">
          <h2 class="guide-title">LEVELS</h2>
          <div style="display:flex;align-items:center;gap:8px;">
            <div class="pill-stat" style="font-size:0.85rem;padding:4px 10px;">⭐ <span data-el="levels-stars">0</span>/${We.length*3}</div>
            <button class="icon-btn" data-action="close-levels" aria-label="Close Levels">✕</button>
          </div>
        </div>
        <div class="level-range-tabs" data-el="levels-range-tabs"></div>
        <div class="level-grid" data-el="levels-grid"></div>
      </div>
    `,this.root.appendChild(this.levelsOverlay),this.levelCompleteOverlay=document.createElement("div"),this.levelCompleteOverlay.className="modal-overlay hidden",this.levelCompleteOverlay.innerHTML=`
      <div class="modal-card">
        <h2 class="modal-title clear-title" data-el="lc-title">LEVEL 1 CLEAR!</h2>
        <div class="clear-stars" data-el="lc-stars">★★★</div>
        <div style="font-size:0.78rem;font-weight:900;color:#475569;margin-bottom:8px;" data-el="lc-goal">3★ GOAL: 12 COINS</div>
        <div class="stats-grid" style="margin-top:8px;">
          <div class="stat-box">
            <div class="stat-value" data-el="lc-coins">+0</div>
            <div class="stat-label">RUN COINS</div>
          </div>
          <div class="stat-box" style="background:#fef3c7;">
            <div class="stat-value" data-el="lc-bonus">+30</div>
            <div class="stat-label">CLEAR BONUS</div>
          </div>
        </div>
        <div class="modal-actions">
          <button class="btn-play" style="max-width:none;height:58px;font-size:1.45rem;" data-action="next-level">NEXT LEVEL ➔</button>
          <div class="btn-row">
            <button class="btn-secondary" data-action="retry">REPLAY</button>
            <button class="btn-secondary" data-action="open-levels-from-lc">LEVELS</button>
          </div>
        </div>
      </div>
    `,this.root.appendChild(this.levelCompleteOverlay),this.hudScreen=document.createElement("div"),this.hudScreen.className="hud-screen hidden",this.hudScreen.innerHTML=`
      <div>
        <div class="hud-top">
          <div class="hud-left">
            <div style="display:flex;flex-direction:column;align-items:flex-start;">
              <div class="score-card">
                <div class="score-distance" data-el="hud-dist">0m</div>
                <div class="score-meta">SCORE <span data-el="hud-score">0</span></div>
              </div>
              <div class="level-badge lvl-1" data-el="level-badge">LVL 1 · 1.0×</div>
              <div class="hud-level-prog hidden" data-el="hud-level-prog">
                <div class="hud-level-prog-track"><div class="hud-level-prog-fill" data-el="hud-level-prog-fill"></div></div>
              </div>
            </div>
            <div class="pill-stat" style="align-self:flex-start;"><span class="icon">🪙</span><span data-el="hud-coins">0</span></div>
          </div>

          <div class="hud-right">
            <div class="size-badge normal" data-el="size-badge">
              <span data-el="size-icon">●</span>
              <span data-el="size-text">NORMAL</span>
            </div>
            <button class="icon-btn ui-interactive" data-action="pause" title="Pause" aria-label="Pause Game">⏸</button>
          </div>
        </div>

        <div class="hud-center">
          <div class="chaos-banner hidden" data-el="chaos-banner">
            <div class="chaos-label" data-el="chaos-label">CHAOS INCOMING!</div>
            <div class="chaos-title" data-el="chaos-title">LOW GRAVITY</div>
            <div class="chaos-bar-track"><div class="chaos-bar-fill" data-el="chaos-fill"></div></div>
          </div>
          <div class="tutorial-pill hidden" data-el="tutorial-pill"></div>
        </div>
      </div>

      <div class="hud-controls">
        <button class="ctrl-btn ctrl-shrink" data-action="shrink" aria-label="Shrink">
          <span class="ctrl-icon">↘↙</span>
          <span class="ctrl-label">SHRINK</span>
          <span class="ctrl-sub">TINY &amp; LIGHT</span>
        </button>
        <button class="ctrl-btn ctrl-grow" data-action="grow" aria-label="Grow">
          <span class="ctrl-icon">↖↗</span>
          <span class="ctrl-label">GROW</span>
          <span class="ctrl-sub">SMASH &amp; JUMP</span>
        </button>
      </div>
    `,this.root.appendChild(this.hudScreen),this.pauseOverlay=document.createElement("div"),this.pauseOverlay.className="modal-overlay hidden",this.pauseOverlay.innerHTML=`
      <div class="modal-card">
        <h2 class="modal-title paused-title">PAUSED</h2>
        <div class="btn-row" style="justify-content:center;margin:14px 0 18px;">
          <button class="icon-btn" data-action="open-guide" title="How to Play" aria-label="How to Play">❓</button>
          <button class="icon-btn" data-action="sfx" title="Toggle SFX">🔊</button>
          <button class="icon-btn" data-action="music" title="Toggle Music">🎵</button>
        </div>
        <div class="modal-actions">
          <button class="btn-play" style="max-width:none;height:58px;font-size:1.5rem;animation:none;" data-action="resume">RESUME</button>
          <div class="btn-row">
            <button class="btn-secondary" data-action="retry">RETRY</button>
            <button class="btn-secondary" data-action="home">HOME</button>
          </div>
        </div>
      </div>
    `,this.root.appendChild(this.pauseOverlay),this.gameoverOverlay=document.createElement("div"),this.gameoverOverlay.className="modal-overlay hidden",this.gameoverOverlay.innerHTML=`
      <div class="modal-card">
        <h2 class="modal-title">WIPEOUT!</h2>
        <div class="death-reason" data-el="go-reason">BONK!</div>
        <div class="new-best-badge hidden" data-el="go-new-best">★ NEW BEST! ★</div>
        <div class="stats-grid">
          <div class="stat-box wide">
            <div class="stat-value" data-el="go-score">0</div>
            <div class="stat-label">TOTAL SCORE</div>
          </div>
          <div class="stat-box">
            <div class="stat-value" data-el="go-dist">0m</div>
            <div class="stat-label">DISTANCE</div>
          </div>
          <div class="stat-box">
            <div class="stat-value" data-el="go-coins">+0</div>
            <div class="stat-label">COINS</div>
          </div>
          <div class="stat-box wide" style="background:#f8fafc;">
            <div class="stat-value" style="font-size:1.25rem;" data-el="go-best">0</div>
            <div class="stat-label">BEST SCORE</div>
          </div>
        </div>
        <div class="modal-actions">
          <button class="btn-revive hidden" data-action="revive">🎬 REVIVE (WATCH AD)</button>
          <div class="revive-status hidden" data-el="go-revive-status"></div>
          <button class="btn-play" style="max-width:none;height:62px;font-size:1.65rem;" data-action="retry">RETRY</button>
          <button class="btn-secondary" data-action="home">HOME</button>
        </div>
      </div>
    `,this.root.appendChild(this.gameoverOverlay),this.menuCoinsEl=this.root.querySelector('[data-el="menu-coins"]'),this.menuBestEl=this.root.querySelector('[data-el="menu-best"]'),this.menuLevelsSubEl=this.root.querySelector('[data-el="menu-levels-sub"]'),this.levelsGridEl=this.root.querySelector('[data-el="levels-grid"]'),this.levelsStarsEl=this.root.querySelector('[data-el="levels-stars"]'),this.levelsRangeTabsEl=this.root.querySelector('[data-el="levels-range-tabs"]'),this.shopCoinsEl=this.root.querySelector('[data-el="shop-coins"]'),this.shopGridEl=this.root.querySelector('[data-el="shop-grid"]'),this.guideContentEl=this.root.querySelector('[data-el="guide-content"]'),this.hudDistanceEl=this.root.querySelector('[data-el="hud-dist"]'),this.hudScoreEl=this.root.querySelector('[data-el="hud-score"]'),this.hudCoinsEl=this.root.querySelector('[data-el="hud-coins"]'),this.levelBadgeEl=this.root.querySelector('[data-el="level-badge"]'),this.hudLevelProgEl=this.root.querySelector('[data-el="hud-level-prog"]'),this.hudLevelProgFillEl=this.root.querySelector('[data-el="hud-level-prog-fill"]'),this.sizeBadgeEl=this.root.querySelector('[data-el="size-badge"]'),this.sizeBadgeIconEl=this.root.querySelector('[data-el="size-icon"]'),this.sizeBadgeTextEl=this.root.querySelector('[data-el="size-text"]'),this.chaosBannerEl=this.root.querySelector('[data-el="chaos-banner"]'),this.chaosLabelEl=this.root.querySelector('[data-el="chaos-label"]'),this.chaosTitleEl=this.root.querySelector('[data-el="chaos-title"]'),this.chaosFillEl=this.root.querySelector('[data-el="chaos-fill"]'),this.tutorialPillEl=this.root.querySelector('[data-el="tutorial-pill"]'),this.shrinkBtnEl=this.root.querySelector('[data-action="shrink"]'),this.growBtnEl=this.root.querySelector('[data-action="grow"]'),this.goReasonEl=this.root.querySelector('[data-el="go-reason"]'),this.goNewBestEl=this.root.querySelector('[data-el="go-new-best"]'),this.goDistEl=this.root.querySelector('[data-el="go-dist"]'),this.goScoreEl=this.root.querySelector('[data-el="go-score"]'),this.goCoinsEl=this.root.querySelector('[data-el="go-coins"]'),this.goBestEl=this.root.querySelector('[data-el="go-best"]'),this.goReviveBtn=this.root.querySelector('[data-action="revive"]'),this.goReviveStatusEl=this.root.querySelector('[data-el="go-revive-status"]'),this.lcTitleEl=this.root.querySelector('[data-el="lc-title"]'),this.lcStarsEl=this.root.querySelector('[data-el="lc-stars"]'),this.lcCoinsEl=this.root.querySelector('[data-el="lc-coins"]'),this.lcBonusEl=this.root.querySelector('[data-el="lc-bonus"]'),this.lcGoalEl=this.root.querySelector('[data-el="lc-goal"]'),this.lcNextBtn=this.root.querySelector('[data-action="next-level"]'),this.root.querySelectorAll('[data-action="sfx"]').forEach(n=>{const r=n;this.sfxBtns.push(r),r.addEventListener("click",()=>e.onToggleSfx())}),this.root.querySelectorAll('[data-action="music"]').forEach(n=>{const r=n;this.musicBtns.push(r),r.addEventListener("click",()=>e.onToggleMusic())}),this.root.querySelector('[data-action="play-survival"]')?.addEventListener("click",()=>e.onPlaySurvival()),this.root.querySelector('[data-action="open-levels"]')?.addEventListener("click",()=>e.onOpenLevels()),this.root.querySelector('[data-action="open-levels-from-lc"]')?.addEventListener("click",()=>e.onOpenLevels()),this.root.querySelector('[data-action="close-levels"]')?.addEventListener("click",()=>e.onCloseLevels()),this.levelsOverlay.addEventListener("click",n=>{n.target===this.levelsOverlay&&e.onCloseLevels()}),this.lcNextBtn.addEventListener("click",()=>e.onNextLevel()),this.goReviveBtn.addEventListener("click",()=>e.onRevive()),this.root.querySelector('[data-action="open-shop"]')?.addEventListener("click",()=>e.onOpenShop()),this.root.querySelector('[data-action="close-shop"]')?.addEventListener("click",()=>e.onCloseShop()),this.root.querySelectorAll('[data-action="open-guide"]').forEach(n=>n.addEventListener("click",()=>e.onOpenGuide())),this.root.querySelectorAll('[data-action="close-guide"]').forEach(n=>n.addEventListener("click",()=>e.onCloseGuide())),this.guideOverlay.addEventListener("click",n=>{n.target===this.guideOverlay&&e.onCloseGuide()}),this.guideOverlay.querySelectorAll("[data-guide-tab]").forEach(n=>{const r=n;this.guideTabBtns.push(r),r.addEventListener("click",()=>{this.activeGuideTab=r.dataset.guideTab,this.guideTabBtns.forEach(a=>a.classList.toggle("active",a===r)),this.renderGuide()})}),this.root.querySelector('[data-action="pause"]')?.addEventListener("click",()=>e.onPauseToggle()),this.root.querySelector('[data-action="resume"]')?.addEventListener("click",()=>e.onPauseToggle()),this.root.querySelectorAll('[data-action="retry"]').forEach(n=>n.addEventListener("click",()=>e.onRetry())),this.root.querySelectorAll('[data-action="home"]').forEach(n=>n.addEventListener("click",()=>e.onHome())),this.shopOverlay.querySelectorAll("[data-tab]").forEach(n=>{const r=n;this.shopTabBtns.push(r),r.addEventListener("click",()=>{this.activeShopTab=r.dataset.tab,this.shopTabBtns.forEach(a=>a.classList.toggle("active",a===r)),this.lastSaveSnapshot&&this.renderShop(this.lastSaveSnapshot)})});const i=(n,r)=>{n.addEventListener("pointerdown",a=>{a.preventDefault(),r()})};i(this.shrinkBtnEl,e.onShrink),i(this.growBtnEl,e.onGrow)}setMuteUI(t,e){for(const i of this.sfxBtns)i.textContent=t?"🔇":"🔊",i.classList.toggle("muted",t);for(const i of this.musicBtns)i.textContent=e?"🚫":"🎵",i.classList.toggle("muted",e)}showMenu(t,e,i=0){this.menuCoinsEl.textContent=String(t),this.menuBestEl.textContent=String(e),this.menuLevelsSubEl.textContent=`${i}/${We.length*3} ★`,this.menuScreen.classList.remove("hidden"),this.levelsOverlay.classList.add("hidden"),this.levelCompleteOverlay.classList.add("hidden"),this.shopOverlay.classList.add("hidden"),this.guideOverlay.classList.add("hidden"),this.hudScreen.classList.add("hidden"),this.pauseOverlay.classList.add("hidden"),this.gameoverOverlay.classList.add("hidden")}showLevels(t){this.lastLevelSave=t,this.menuScreen.classList.add("hidden"),this.levelCompleteOverlay.classList.add("hidden"),this.gameoverOverlay.classList.add("hidden"),this.hudScreen.classList.add("hidden"),this.pauseOverlay.classList.add("hidden"),this.levelsStarsEl.textContent=String(Object.values(t.levelStars).reduce((i,n)=>i+n,0));const e=20;this.activeLevelPage=Math.min(Math.ceil(We.length/e)-1,Math.floor((Math.max(1,t.highestUnlockedLevel)-1)/e)),this.renderLevelRangeTabs(e),this.renderLevelPage(e),this.levelsOverlay.classList.remove("hidden")}renderLevelRangeTabs(t){this.levelsRangeTabsEl.innerHTML="";const e=Math.ceil(We.length/t);for(let i=0;i<e;i++){const n=i*t+1,r=Math.min(We.length,(i+1)*t),a=document.createElement("button");a.className=`range-tab ${i===this.activeLevelPage?"active":""}`,a.textContent=`${n}–${r}`,a.addEventListener("click",()=>{this.activeLevelPage=i,this.renderLevelRangeTabs(t),this.renderLevelPage(t)}),this.levelsRangeTabsEl.appendChild(a)}}renderLevelPage(t){const e=this.lastLevelSave;if(!e)return;this.levelsGridEl.innerHTML="";const i=this.activeLevelPage*t,n=We.slice(i,i+t);for(const r of n){const a=r.id<=e.highestUnlockedLevel,o=e.levelStars[r.id]??0,l=document.createElement("button");l.className=`level-card ${a?o>0?"cleared":"":"locked"}`,l.disabled=!a;const c=a?"★".repeat(o)+"☆".repeat(3-o):"🔒";l.innerHTML=`
        <div class="level-num">${r.id}</div>
        <div class="level-tag" style="background:${r.accent}">${r.badge}</div>
        <div class="level-dist">${r.targetDistance}m</div>
        <div class="level-stars" style="color:${a?"#f59e0b":"#64748b"}">${c}</div>
      `,a&&l.addEventListener("click",()=>this.actions.onStartLevel(r.id)),this.levelsGridEl.appendChild(l)}}hideLevels(){this.levelsOverlay.classList.add("hidden")}showLevelComplete(t){this.lcTitleEl.textContent=`LEVEL ${t.levelId} CLEAR!`,this.lcStarsEl.textContent="★".repeat(t.stars)+"☆".repeat(3-t.stars),this.lcStarsEl.style.color="#f59e0b",this.lcCoinsEl.textContent=`+${t.coinsRun}`,this.lcBonusEl.textContent=`+${t.clearBonus}`,this.lcGoalEl.textContent=t.stars>=3?"PERFECT 3★ CLEAR!":`3★ GOAL: ${t.starCoinTarget} COINS`,this.lcNextBtn.textContent=t.hasNext?"NEXT LEVEL ➔":"PLAY AGAIN",this.levelCompleteOverlay.classList.remove("hidden")}showGuide(){this.activeGuideTab="basics",this.guideTabBtns.forEach(t=>t.classList.toggle("active",t.dataset.guideTab==="basics")),this.renderGuide(),this.guideOverlay.classList.remove("hidden")}hideGuide(){this.guideOverlay.classList.add("hidden")}renderGuide(){this.activeGuideTab==="basics"?this.guideContentEl.innerHTML=`
        <div class="guide-row shrink">
          <div class="guide-badge tiny">SHRINK</div>
          <div class="guide-row-body"><strong>Tiny &amp; Light (0.5×)</strong><br/>Tap left button, <b>A</b>, or <b>←</b>. Fit through tunnels, dodge under low bars/hammers, and cross fragile bridges &amp; narrow beams safely.</div>
        </div>
        <div class="guide-row grow">
          <div class="guide-badge giant">GROW</div>
          <div class="guide-row-body"><strong>Giant &amp; Strong (1.5×)</strong><br/>Tap right button, <b>D</b>, or <b>→</b>. Smash brick walls (+50), push heavy crates (+40), and leap farther across wide gaps.</div>
        </div>
        <div class="guide-row">
          <div class="guide-badge any">KEYS</div>
          <div class="guide-row-body"><strong>Shortcuts</strong><br/><b>P</b> / <b>Esc</b> to pause · <b>Space</b> / <b>Enter</b> to start or instantly retry after a wipeout.</div>
        </div>
        <div class="guide-note">🪙 Collect coins for skins, faces &amp; trails in the SHOP! Speed ramps up to 2.0× as you survive!</div>
      `:this.activeGuideTab==="obstacles"?this.guideContentEl.innerHTML=`
        <div class="guide-row shrink"><div class="guide-badge tiny">SHRINK</div><div class="guide-row-body"><strong>Tiny Tunnel &amp; Low Ceiling</strong> — Only Tiny fits under the striped bar.</div></div>
        <div class="guide-row shrink"><div class="guide-badge tiny">SHRINK</div><div class="guide-row-body"><strong>Fragile Bridge &amp; Narrow Beam</strong> — Tiny crosses safely; Giant cracks/tips them!</div></div>
        <div class="guide-row shrink"><div class="guide-badge tiny">SHRINK</div><div class="guide-row-body"><strong>Crusher &amp; Rotating Hammer</strong> — Time the swing or duck under while Tiny.</div></div>
        <div class="guide-row grow"><div class="guide-badge giant">GROW</div><div class="guide-row-body"><strong>Giant Wall</strong> — Only Giant smashes through (+50 pts, +100 in Giant World!).</div></div>
        <div class="guide-row grow"><div class="guide-badge giant">GROW</div><div class="guide-row-body"><strong>Heavy Push Block</strong> — Only Giant shoves it out of the way (+40 pts, +80 in Giant World!).</div></div>
        <div class="guide-row grow"><div class="guide-badge giant">GROW</div><div class="guide-row-body"><strong>Large Gap</strong> — Launch pads propel Giant cleanly across the chasm.</div></div>
        <div class="guide-row"><div class="guide-badge any">PAD</div><div class="guide-row-body"><strong>Bouncy Platform</strong> — Launches you high for coin arcs (extra high when Giant!).</div></div>
      `:this.guideContentEl.innerHTML=`
        <div class="guide-row"><div class="guide-badge any">LOW G</div><div class="guide-row-body"><strong>Low Gravity</strong> — Floaty jumps and long air time.</div></div>
        <div class="guide-row"><div class="guide-badge giant">HIGH G</div><div class="guide-row-body"><strong>High Gravity</strong> — Heavy falling streaks! Giant slows slightly &amp; breaks bridges/beams faster.</div></div>
        <div class="guide-row"><div class="guide-badge any">BOUNCE</div><div class="guide-row-body"><strong>Bounce World</strong> — Super bouncy pink floors; Giant bounces even higher.</div></div>
        <div class="guide-row"><div class="guide-badge tiny">SLIP</div><div class="guide-row-body"><strong>Slippery World</strong> — Icy track! Giant slides &amp; wobbles more.</div></div>
        <div class="guide-row"><div class="guide-badge any">LAVA</div><div class="guide-row-body"><strong>Lava Rising</strong> — Chasing magma wave + escape sequence of bridges, gaps &amp; tunnels!</div></div>
        <div class="guide-row"><div class="guide-badge giant">MEGA</div><div class="guide-row-body"><strong>Giant World</strong> — Mega track &amp; walls with <b>2× smash/push bonuses</b>!</div></div>
        <div class="guide-row"><div class="guide-badge any">FLIP</div><div class="guide-row-body"><strong>Reverse Gravity</strong> — Run upside-down on the emerald ceiling with sky gates, walls &amp; glass!</div></div>
        <div class="guide-row"><div class="guide-badge any">SPIN</div><div class="guide-row-body"><strong>Chaos Rotation</strong> — The track tilts left &amp; right while you run.</div></div>
        <div class="guide-note">🔥 At <b>120s+ (MAX)</b>, any 2 compatible events can trigger together as <b>DOUBLE CHAOS (+200 pts)</b>!</div>
      `}showShop(t){this.lastSaveSnapshot=t,this.menuScreen.classList.add("hidden"),this.shopOverlay.classList.remove("hidden"),this.renderShop(t)}hideShop(t){this.shopOverlay.classList.add("hidden"),this.showMenu(t.totalCoins,t.bestScore)}renderShop(t){if(this.lastSaveSnapshot=t,this.shopCoinsEl.textContent=String(t.totalCoins),this.shopGridEl.innerHTML="",this.activeShopTab==="skins")for(const e of Xr){const i=t.unlockedSkins.includes(e.id),n=t.equippedSkin===e.id,r=t.totalCoins>=e.cost,a=document.createElement("button");a.className=`shop-item ${n?"equipped":i?"owned":r?"locked":"cant-afford"}`,a.innerHTML=`
          <div class="shop-swatch" style="background:${e.swatch}"></div>
          <div class="shop-item-name">${e.name}</div>
          <div class="shop-item-status">${n?"ON":i?"USE":`🪙 ${e.cost}`}</div>
        `,a.addEventListener("click",()=>this.actions.onSelectSkin(e.id,e.cost)),this.shopGridEl.appendChild(a)}else if(this.activeShopTab==="faces")for(const e of tm){const i=t.unlockedFaces.includes(e.id),n=t.equippedFace===e.id,r=t.totalCoins>=e.cost,a=document.createElement("button");a.className=`shop-item ${n?"equipped":i?"owned":r?"locked":"cant-afford"}`,a.innerHTML=`
          <div class="shop-swatch" style="background:#fff7ed">${e.icon}</div>
          <div class="shop-item-name">${e.name}</div>
          <div class="shop-item-status">${n?"ON":i?"USE":`🪙 ${e.cost}`}</div>
        `,a.addEventListener("click",()=>this.actions.onSelectFace(e.id,e.cost)),this.shopGridEl.appendChild(a)}else for(const e of qr){const i=t.unlockedTrails.includes(e.id),n=t.equippedTrail===e.id,r=t.totalCoins>=e.cost,a=document.createElement("button");a.className=`shop-item ${n?"equipped":i?"owned":r?"locked":"cant-afford"}`,a.innerHTML=`
          <div class="shop-swatch" style="background:#eff6ff">${e.icon}</div>
          <div class="shop-item-name">${e.name}</div>
          <div class="shop-item-status">${n?"ON":i?"USE":`🪙 ${e.cost}`}</div>
        `,a.addEventListener("click",()=>this.actions.onSelectTrail(e.id,e.cost)),this.shopGridEl.appendChild(a)}}showPlaying(){this.menuScreen.classList.add("hidden"),this.levelsOverlay.classList.add("hidden"),this.levelCompleteOverlay.classList.add("hidden"),this.shopOverlay.classList.add("hidden"),this.guideOverlay.classList.add("hidden"),this.hudScreen.classList.remove("hidden"),this.pauseOverlay.classList.add("hidden"),this.gameoverOverlay.classList.add("hidden"),this.lastHudChaosKey=""}showPaused(){this.pauseOverlay.classList.remove("hidden")}hidePaused(){this.pauseOverlay.classList.add("hidden")}showGameOver(t){this.goReasonEl.textContent=t.reason,this.goScoreEl.textContent=String(t.score),this.goDistEl.textContent=`${t.distance}m`,this.goCoinsEl.textContent=`+${t.coinsEarned}`,this.goBestEl.textContent=String(t.bestScore),this.goNewBestEl.classList.toggle("hidden",!t.isNewBest),this.goReviveBtn.classList.toggle("hidden",!t.canRevive),this.goReviveBtn.disabled=!1,this.goReviveBtn.textContent="🎬 REVIVE (WATCH AD)",this.goReviveStatusEl.classList.add("hidden"),this.goReviveStatusEl.textContent="",this.gameoverOverlay.classList.remove("hidden")}setReviveLoading(t,e=""){this.goReviveBtn.disabled=t,this.goReviveBtn.textContent=t?"⏳ LOADING AD...":"🎬 REVIVE (WATCH AD)",e?(this.goReviveStatusEl.textContent=e,this.goReviveStatusEl.classList.remove("hidden")):this.goReviveStatusEl.classList.add("hidden")}hideGameOver(){this.gameoverOverlay.classList.add("hidden")}updateHUD(t){if(this.hudDistanceEl.textContent=t.mode==="level"?`${Math.min(t.targetDistance,t.distance)}/${t.targetDistance}m`:`${t.distance}m`,this.hudScoreEl.textContent=String(t.score),this.hudCoinsEl.textContent=String(t.coinsRun),t.mode==="level"){this.levelBadgeEl.className="level-badge lvl-2",this.levelBadgeEl.textContent=`LVL ${t.levelNumber} · ${t.speedMult.toFixed(1)}×`,this.hudLevelProgEl.classList.remove("hidden");const n=Math.max(0,Math.min(100,t.distance/Math.max(1,t.targetDistance)*100));this.hudLevelProgFillEl.style.width=`${n.toFixed(1)}%`}else{const n=t.level>=4?"🔥 MAX":`LVL ${t.level}`;this.levelBadgeEl.className=`level-badge lvl-${Math.min(4,Math.max(1,t.level))}`,this.levelBadgeEl.textContent=`${n} · ${t.speedMult.toFixed(1)}×`,this.hudLevelProgEl.classList.add("hidden")}const e=t.targetSize;this.shrinkBtnEl.classList.toggle("active",e==="SMALL"),this.growBtnEl.classList.toggle("active",e==="GIANT"),this.sizeBadgeEl.className=`size-badge ${t.sizeMode.toLowerCase()}`,t.sizeMode==="SMALL"?(this.sizeBadgeIconEl.textContent="↘↙",this.sizeBadgeTextEl.textContent="TINY"):t.sizeMode==="GIANT"?(this.sizeBadgeIconEl.textContent="↖↗",this.sizeBadgeTextEl.textContent="GIANT"):(this.sizeBadgeIconEl.textContent="●",this.sizeBadgeTextEl.textContent="NORMAL");const i=t.chaosState==="ACTIVE"&&t.chaosEvents.some(n=>n.reverseGravity);if(t.tutorialText&&!i?(this.tutorialPillEl.textContent=t.tutorialText,this.tutorialPillEl.classList.remove("hidden")):this.tutorialPillEl.classList.add("hidden"),this.chaosBannerEl.classList.toggle("reverse-top",i),t.chaosState==="IDLE"||t.chaosEvents.length===0)this.chaosBannerEl.classList.add("hidden"),this.lastHudChaosKey="IDLE";else{const n=t.chaosEvents.length>1,r=`${t.chaosState}_${t.chaosEvents.map(a=>a.id).join("+")}`;this.chaosBannerEl.classList.remove("hidden"),this.chaosBannerEl.classList.toggle("warning",t.chaosState==="WARNING"),r!==this.lastHudChaosKey&&(this.lastHudChaosKey=r,this.chaosTitleEl.textContent=t.chaosEvents.map(a=>a.title).join(" + "),this.chaosBannerEl.style.borderColor="#1a2238",this.chaosBannerEl.style.background=t.chaosState==="WARNING"?n?"linear-gradient(135deg, #f43f5e 0%, #fbbf24 100%)":"linear-gradient(135deg, #ffbe0b 0%, #ff6b00 100%)":n?`linear-gradient(135deg, ${t.chaosEvents[0].color} 0%, ${t.chaosEvents[1].color} 100%)`:`linear-gradient(135deg, ${t.chaosEvents[0].color} 0%, #1a2238 140%)`),this.chaosLabelEl.textContent=t.chaosState==="WARNING"?`⚠ ${n?"DOUBLE CHAOS":"CHAOS"} IN ${Math.ceil(t.chaosRemaining)}...`:`${n?"DOUBLE CHAOS!":t.chaosEvents[0].shortDesc} · ${t.chaosRemaining.toFixed(1)}s`,this.chaosFillEl.style.transform=`scaleX(${t.chaosProgress.toFixed(3)})`}}spawnCallout(t,e="#fff"){const i=document.createElement("div");i.className="popup-callout",i.textContent=t,i.style.color=e,this.hudScreen.appendChild(i),window.setTimeout(()=>i.remove(),860)}flashScreen(t,e=.28){this.flashOverlay.style.background=t,this.flashOverlay.style.transition="none",this.flashOverlay.style.opacity=String(e),requestAnimationFrame(()=>{this.flashOverlay.style.transition="opacity 0.28s ease-out",this.flashOverlay.style.opacity="0"})}}class _m{constructor(){b(this,"initialized",!1)}getYTGame(){if(!(typeof window>"u"))return window.ytgame}init(t={}){if(this.initialized)return;this.initialized=!0;const e=this.getYTGame();e?.system&&(t.onPause&&e.system.onPause?.(t.onPause),t.onResume&&e.system.onResume?.(t.onResume),t.onAudioEnabledChange&&e.system.onAudioEnabledChange?.(t.onAudioEnabledChange))}firstFrameReady(){this.getYTGame()?.game?.firstFrameReady?.()}gameReady(){this.getYTGame()?.game?.gameReady?.()}sendScore(t){this.getYTGame()?.engagement?.sendScore?.({value:Math.floor(t)})}hasRewardedAds(){return typeof this.getYTGame()?.ads?.requestRewardedAd=="function"}async requestRewardedAd(t){const e=this.getYTGame()?.ads?.requestRewardedAd;if(typeof e!="function")return"unavailable";try{return await e(t)?"earned":"dismissed"}catch{return"unavailable"}}}const ps=5687551,Rn=8378623;class Mm{constructor(t,e){b(this,"renderer");b(this,"scene");b(this,"camera");b(this,"hemiLight");b(this,"sunLight");b(this,"fog");b(this,"skyColor",new kt(ps));b(this,"targetSkyColor",new kt(ps));b(this,"fogColor",new kt(Rn));b(this,"targetFogColor",new kt(Rn));b(this,"save",new sm);b(this,"audio");b(this,"physics",new am);b(this,"score");b(this,"particles");b(this,"player");b(this,"cameraCtrl");b(this,"coins");b(this,"obstacles");b(this,"world");b(this,"chaos",new mm);b(this,"speedLines");b(this,"ui");b(this,"playables",new _m);b(this,"state","MENU");b(this,"gameMode","survival");b(this,"activeLevelDef",null);b(this,"runTime",0);b(this,"currentLevel",1);b(this,"currentSpeed",Ni);b(this,"hitstopTimer",0);b(this,"trailTimer",0);b(this,"emberTimer",0);b(this,"heavyStreakTimer",0);b(this,"giantStompTimer",0);b(this,"reverseSafeTimer",0);b(this,"reverseEntryGrace",0);b(this,"revivedThisRun",!1);b(this,"reviveInProgress",!1);b(this,"reviveShieldTimer",0);b(this,"coinsSavedThisRun",0);b(this,"godMode",!1);b(this,"godCooldown",0);b(this,"lastFrameMs",0);b(this,"rafId",0);b(this,"hudThrottle",0);const i=this.save.getData();this.audio=new rm(i.sfxMuted,i.musicMuted),this.score=new om(i.bestScore,i.bestDistance),this.renderer=new Ip({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Co,this.renderer.toneMapping=Lo,this.renderer.toneMappingExposure=1.08,this.scene=new Np,this.scene.background=this.skyColor,this.fog=new sa(Rn,42,118),this.scene.fog=this.fog,this.camera=new Fe(58,16/9,.2,180),this.cameraCtrl=new um(this.camera),this.hemiLight=new Kp(14743551,16771235,1.08),this.scene.add(this.hemiLight),this.sunLight=new jp(16775920,1.45),this.sunLight.position.set(16,28,14),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=90,this.sunLight.shadow.camera.left=-18,this.sunLight.shadow.camera.right=18,this.sunLight.shadow.camera.top=24,this.sunLight.shadow.camera.bottom=-28,this.sunLight.shadow.bias=-.0012,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.particles=new lm(this.scene),this.speedLines=new gm(this.scene),this.coins=new dm(this.scene),this.obstacles=new fm(this.scene),this.world=new pm(this.scene,this.obstacles,this.coins),this.player=new hm(this.scene),this.applySavedCosmetics(),this.ui=new vm(e,{onPlaySurvival:()=>this.startSurvival(),onOpenLevels:()=>this.openLevels(),onCloseLevels:()=>this.goToMenu(),onStartLevel:n=>this.startLevel(n),onNextLevel:()=>this.startNextLevel(),onRetry:()=>this.retryCurrent(),onRevive:()=>{this.handleRevive()},onHome:()=>this.goToMenu(),onPauseToggle:()=>this.togglePause(),onShrink:()=>this.requestSize("SMALL"),onGrow:()=>this.requestSize("GIANT"),onToggleSfx:()=>this.toggleSfx(),onToggleMusic:()=>this.toggleMusic(),onOpenShop:()=>this.openShop(),onCloseShop:()=>this.closeShop(),onOpenGuide:()=>{this.audio.playClick(),this.ui.showGuide()},onCloseGuide:()=>{this.audio.playClick(),this.ui.hideGuide()},onSelectSkin:(n,r)=>this.handleSkinSelect(n,r),onSelectFace:(n,r)=>this.handleFaceSelect(n,r),onSelectTrail:(n,r)=>this.handleTrailSelect(n,r)}),this.ui.setMuteUI(i.sfxMuted,i.musicMuted),this.world.reset(null),this.handleResize(),this.ui.showMenu(i.totalCoins,i.bestScore,this.save.getTotalStars()),this.bindEvents(),this.playables.init({onPause:()=>{this.state==="PLAYING"&&this.togglePause()},onResume:()=>{this.state==="PAUSED"&&this.togglePause()},onAudioEnabledChange:n=>{this.audio.setSfxMuted(!n),this.audio.setMusicMuted(!n),this.ui.setMuteUI(!n,!n)}}),this.playables.firstFrameReady(),this.playables.gameReady(),this.lastFrameMs=performance.now(),this.rafId=requestAnimationFrame(n=>this.loop(n))}applySavedCosmetics(){const t=this.save.getData();this.player.applySkin(t.equippedSkin),this.player.applyFace(t.equippedFace)}openShop(){this.audio.playClick(),this.player.setShopPreview(!0),this.ui.showShop(this.save.getData())}closeShop(){this.audio.playClick(),this.player.setShopPreview(!1);const t=this.save.getData();this.ui.hideShop(t),this.ui.showMenu(t.totalCoins,t.bestScore,this.save.getTotalStars())}openLevels(){this.audio.playClick(),this.audio.stopMusic(),this.state="MENU",this.resetWorldState(null),this.ui.showLevels(this.save.getData())}handleSkinSelect(t,e){const i=this.save.buyOrEquipSkin(t,e);if(i==="bought")this.audio.playPurchase(),this.particles.burstCoin(0,1.4,0);else if(i==="equipped")this.audio.playClick();else{this.audio.playBump();return}this.player.applySkin(t),this.player.size.addSquashImpulse(4.5),this.ui.renderShop(this.save.getData())}handleFaceSelect(t,e){const i=this.save.buyOrEquipFace(t,e);if(i==="bought")this.audio.playPurchase(),this.particles.burstCoin(0,1.7,0);else if(i==="equipped")this.audio.playClick();else{this.audio.playBump();return}this.player.applyFace(t),this.player.size.addSquashImpulse(-4),this.ui.renderShop(this.save.getData())}handleTrailSelect(t,e){const i=this.save.buyOrEquipTrail(t,e);if(i==="bought")this.audio.playPurchase();else if(i==="equipped")this.audio.playClick();else{this.audio.playBump();return}const n=qr.find(r=>r.id===t);if(n&&n.colors.length>0)for(let r=0;r<10;r++)this.particles.spawnTrailDot(0,1,.3,n.colors[r%n.colors.length],1.1,t==="fire"?2.6:1.5);this.ui.renderShop(this.save.getData())}bindEvents(){window.addEventListener("resize",()=>this.handleResize()),window.addEventListener("keydown",t=>this.handleKeyDown(t)),window.addEventListener("pointerdown",()=>this.audio.unlock(),{once:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.state==="PLAYING"&&this.togglePause()})}handleResize(){const t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}handleKeyDown(t){if(t.repeat)return;const e=t.code;if(this.state==="PLAYING")e==="ArrowLeft"||e==="KeyA"?(t.preventDefault(),this.requestSize("SMALL")):e==="ArrowRight"||e==="KeyD"?(t.preventDefault(),this.requestSize("GIANT")):(e==="Escape"||e==="KeyP")&&this.togglePause();else if(this.state==="GAMEOVER"){if(this.reviveInProgress)return;(e==="Space"||e==="Enter")&&(t.preventDefault(),this.retryCurrent())}else this.state==="LEVEL_COMPLETE"?(e==="Space"||e==="Enter")&&(t.preventDefault(),this.startNextLevel()):this.state==="MENU"?(e==="Space"||e==="Enter")&&(t.preventDefault(),this.startSurvival()):this.state==="PAUSED"&&(e==="Escape"||e==="KeyP"||e==="Space")&&(t.preventDefault(),this.togglePause())}requestSize(t){this.state!=="PLAYING"||this.player.isInRagdoll()||!this.player.size.setTargetSize(t)||(t==="SMALL"?(this.audio.playShrink(),this.particles.burstSizeShift(this.player.position.x,this.player.position.y,this.player.position.z,!1)):(this.audio.playGrow(),this.particles.burstSizeShift(this.player.position.x,this.player.position.y,this.player.position.z,!0),this.cameraCtrl.addShake(.14)))}toggleSfx(){const t=!this.audio.isSfxMuted();this.audio.setSfxMuted(t),this.save.setSfxMuted(t),this.ui.setMuteUI(t,this.audio.isMusicMuted()),t||this.audio.playClick()}toggleMusic(){const t=!this.audio.isMusicMuted();this.audio.setMusicMuted(t),this.save.setMusicMuted(t),this.ui.setMuteUI(this.audio.isSfxMuted(),t),this.audio.playClick()}togglePause(){this.state==="PLAYING"?(this.state="PAUSED",this.ui.showPaused(),this.audio.playClick()):this.state==="PAUSED"&&(this.state="PLAYING",this.lastFrameMs=performance.now(),this.ui.hidePaused(),this.audio.playClick())}goToMenu(){this.audio.playClick(),this.audio.stopMusic(),this.state="MENU",this.gameMode="survival",this.activeLevelDef=null,this.resetWorldState(null),this.applySavedCosmetics();const t=this.save.getData();this.ui.showMenu(t.totalCoins,t.bestScore,this.save.getTotalStars())}startSurvival(){this.gameMode="survival",this.activeLevelDef=null,this.startRun()}startLevel(t){const e=We.find(i=>i.id===t)??We[0];this.gameMode="level",this.activeLevelDef=e,this.startRun()}startNextLevel(){if(!this.activeLevelDef){this.startSurvival();return}const t=this.activeLevelDef.id<We.length?this.activeLevelDef.id+1:1;this.startLevel(t)}retryCurrent(){this.gameMode==="level"&&this.activeLevelDef?this.startLevel(this.activeLevelDef.id):this.startSurvival()}startRun(){this.audio.unlock(),this.audio.playClick(),this.resetWorldState(this.gameMode==="level"?this.activeLevelDef:null),this.applySavedCosmetics(),this.state="PLAYING",this.ui.showPlaying(),this.audio.startMusic(),this.pushHudSnapshot()}resetWorldState(t){this.runTime=0,this.currentLevel=1,this.currentSpeed=t?Ni*t.speedMult:Ni,this.hitstopTimer=0,this.trailTimer=0,this.emberTimer=0,this.heavyStreakTimer=0,this.giantStompTimer=0,this.reverseSafeTimer=0,this.reverseEntryGrace=0,this.revivedThisRun=!1,this.reviveInProgress=!1,this.reviveShieldTimer=0,this.coinsSavedThisRun=0,this.player.setShieldBlink(!1,0),this.physics.reset(),this.chaos.reset(),t&&this.chaos.configureForLevel(t.chaosMode,t.chaosEvent,t.chaosInterval??5),this.speedLines.hideAll(),this.particles.clear(),this.player.reset(),this.cameraCtrl.reset(),this.world.reset(t);const e=this.save.getData();this.score.reset(e.bestScore,e.bestDistance),this.targetSkyColor.setHex(ps),this.targetFogColor.setHex(Rn),this.skyColor.copy(this.targetSkyColor),this.fogColor.copy(this.targetFogColor),this.fog.color.copy(this.fogColor)}triggerLevelComplete(){if(this.state!=="PLAYING"||!this.activeLevelDef)return;this.state="LEVEL_COMPLETE",this.audio.stopMusic(),this.audio.playPurchase(),this.speedLines.hideAll(),this.particles.burstSmash(0,2.2,this.player.position.z-1.5,4906624,!0),this.particles.burstCoin(0,2,this.player.position.z),this.ui.flashScreen("#4ade80",.28);const t=this.activeLevelDef,e=this.score.getCoinsRun();let i=1;(e>=Math.ceil(t.starCoinTarget*.5)||!this.revivedThisRun)&&(i=2),e>=t.starCoinTarget&&(i=3);const n=Math.max(0,e-this.coinsSavedThisRun);this.save.addCoins(n+t.clearBonus),this.coinsSavedThisRun=e,this.save.recordLevelClear(t.id,i,We.length),this.pushHudSnapshot(),window.setTimeout(()=>{this.state==="LEVEL_COMPLETE"&&this.ui.showLevelComplete({levelId:t.id,stars:i,coinsRun:e,clearBonus:t.clearBonus,starCoinTarget:t.starCoinTarget,hasNext:t.id<We.length})},450)}triggerGameOver(t,e=0,i=9,n=8){if(this.state!=="PLAYING")return;if(this.godMode){this.godCooldown<=0&&(this.godCooldown=.7,this.audio.playBump(),this.player.triggerHurtShake(),this.cameraCtrl.addShake(.18),this.ui.spawnCallout(`🛡 ${t}`,"#4ade80")),this.physics.getModifiers().reverseGravity?(this.player.position.y=ue-this.player.size.getCollisionHeight(),this.player.velocity.y=0,this.player.grounded=!0):this.player.position.y<-.5&&(this.player.position.y=.2,this.player.velocity.y=10,this.player.grounded=!1);return}this.state="GAMEOVER",this.audio.stopMusic(),this.audio.playGameOver(),this.cameraCtrl.addShake(.65),this.ui.flashScreen("#ff3b5c",.34),this.particles.burstBonk(this.player.position.x,this.player.position.y,this.player.position.z),this.speedLines.hideAll(),this.player.triggerRagdoll(e,i,n);const r=this.score.getCoinsRun(),a=this.score.getScore(),o=this.score.getDistance(),l=Math.max(0,r-this.coinsSavedThisRun);this.save.addCoins(l),this.coinsSavedThisRun=r;const c=this.gameMode==="survival"?this.save.updateBest(a,o):!1;this.playables.sendScore(a),this.pushHudSnapshot();const h=!this.revivedThisRun&&(this.playables.hasRewardedAds()||!1);window.setTimeout(()=>{this.state==="GAMEOVER"&&this.ui.showGameOver({reason:t,score:a,distance:o,coinsEarned:r,bestScore:this.save.getData().bestScore,isNewBest:c,canRevive:h})},520)}async handleRevive(){if(this.state!=="GAMEOVER"||this.revivedThisRun||this.reviveInProgress)return;this.reviveInProgress=!0,this.audio.playClick(),this.ui.setReviveLoading(!0);const t=this.audio.isSfxMuted(),e=this.audio.isMusicMuted();this.audio.setSfxMuted(!0),this.audio.setMusicMuted(!0);let i=await this.playables.requestRewardedAd("revive-run-1");if(this.audio.setSfxMuted(t),this.audio.setMusicMuted(e),this.reviveInProgress=!1,this.state==="GAMEOVER")if(i==="earned"){this.revivedThisRun=!0,this.reviveShieldTimer=2.4;const n=this.physics.getModifiers(),r=n.reverseGravity?ue-this.player.size.getCollisionHeight():0;this.player.reviveAt(r,n.reverseGravity),this.ui.hideGameOver(),this.state="PLAYING",this.lastFrameMs=performance.now(),this.audio.startMusic(),this.audio.playPurchase(),this.ui.spawnCallout("REVIVED! 🛡 2.4s","#c084fc"),this.ui.flashScreen("#c084fc",.25),this.pushHudSnapshot()}else i==="dismissed"?this.ui.setReviveLoading(!1,"Watch the full ad to revive."):this.ui.setReviveLoading(!1,"Ad unavailable right now — try Retry!")}loop(t){this.rafId=requestAnimationFrame(i=>this.loop(i));const e=Math.min(.05,Math.max(.001,(t-this.lastFrameMs)/1e3));this.lastFrameMs=t,this.state==="MENU"?this.updateMenu(e):this.state==="PLAYING"?this.hitstopTimer>0?(this.hitstopTimer-=e,this.particles.update(e*.35)):this.updatePlaying(e):this.state==="GAMEOVER"?this.updateGameOver(e):this.state==="LEVEL_COMPLETE"&&(this.particles.update(e),this.player.updateVisuals(e,0,0),this.cameraCtrl.updatePlaying(e,this.player.position,this.player.size.getCurrentScale(),!0,!1,1)),this.skyColor.lerp(this.targetSkyColor,1-Math.exp(-3*e)),this.fogColor.lerp(this.targetFogColor,1-Math.exp(-3*e)),this.fog.color.copy(this.fogColor),this.sunLight.position.set(this.player.position.x+16,28,this.player.position.z+14),this.sunLight.target.position.set(this.player.position.x,0,this.player.position.z-6),this.renderer.render(this.scene,this.camera)}updateMenu(t){this.player.updateMenuShowcase(t),this.cameraCtrl.updateMenu(t,this.player.size.getCurrentScale()),this.coins.update(t,this.player.position,0,0,()=>{}),this.emitCosmeticTrail(t,.22),this.particles.update(t)}updateGameOver(t){this.player.velocity.y-=28*t,this.player.position.addScaledVector(this.player.velocity,t),this.player.position.y<-12&&(this.player.position.y=-12,this.player.velocity.set(0,0,0)),this.player.updateVisuals(t,0,0),this.particles.update(t),this.cameraCtrl.updatePlaying(t,this.player.position,this.player.size.getCurrentScale(),!0)}emitCosmeticTrail(t,e){const i=this.save.getData().equippedTrail;if(i==="none")return;const n=qr.find(r=>r.id===i);if(!(!n||n.colors.length===0)&&(this.trailTimer-=t,this.trailTimer<=0)){this.trailTimer=e;const r=n.colors[Math.floor(Math.random()*n.colors.length)];this.particles.spawnTrailDot(this.player.position.x,this.player.position.y,this.player.position.z,r,this.player.size.getCurrentScale(),i==="fire"?2.6:1.5)}}getChaosCallbacks(){return{onWarning:t=>{this.audio.playChaosWarning();const e=t.length>1?`⚠ DOUBLE: ${t.map(i=>i.title).join(" + ")}!`:`⚠ ${t[0].title}!`;this.ui.spawnCallout(e,t[0].color)},onStart:t=>{this.physics.applyChaosEvents(t);const e=this.physics.getModifiers();e.reverseGravity?(this.audio.playFlip(),this.player.setUpsideDown(!0),this.player.grounded=!1,this.player.velocity.y=14,this.reverseEntryGrace=.6):this.audio.playChaosStart(),this.targetSkyColor.setHex(t[0].skyTop),this.targetFogColor.setHex(t[0].fogColor),this.ui.flashScreen(t[0].color,.24),this.cameraCtrl.addShake(t.length>1?.36:.28),t.some(i=>i.id==="slippery_world")?this.world.setFloorOverride("SLIPPERY"):t.some(i=>i.id==="bounce_world")?this.world.setFloorOverride("BOUNCE"):this.world.setFloorOverride("NORMAL"),this.world.setLavaActive(e.lavaActive,this.player.position.z),this.world.setHighGravityActive(e.gravityMult>1.2),this.world.setGiantWorldScale(e.worldScale),this.world.setReverseGravityActive(e.reverseGravity,this.player.position.z),this.world.setRotationAmplitude(e.rotationAmplitude)},onEnd:t=>{this.physics.reset(),this.world.setFloorOverride("NORMAL"),this.world.setLavaActive(!1),this.world.setHighGravityActive(!1),this.world.setGiantWorldScale(1),this.world.setReverseGravityActive(!1),this.world.setRotationAmplitude(0),t.some(i=>i.reverseGravity)&&(this.player.setUpsideDown(!1),this.player.grounded=!1,this.player.velocity.y=-3.5,this.reverseSafeTimer=1.85,this.audio.playFlip()),this.targetSkyColor.setHex(ps),this.targetFogColor.setHex(Rn);const e=t.length>1?200:100;this.score.addBonus(e),this.ui.spawnCallout(t.length>1?"DOUBLE CHAOS! +200":"CHAOS SURVIVED! +100","#4ade80")}}}updatePlaying(t){this.runTime+=t,this.godCooldown>0&&(this.godCooldown=Math.max(0,this.godCooldown-t));const e=this.gameMode==="level"&&this.activeLevelDef?Ni*this.activeLevelDef.speedMult:Math.min(yo,Ni+this.runTime*.048);if(this.currentSpeed+=(e-this.currentSpeed)*(1-Math.exp(-2*t)),this.gameMode==="survival"){const m=this.runTime<30?1:this.runTime<60?2:this.runTime<120?3:4;if(m>this.currentLevel){this.currentLevel=m;const d=m===2?"LEVEL 2! FASTER!":m===3?"LEVEL 3! COMBOS UP!":"🔥 MAX CHAOS! DOUBLE EVENTS!",y=m===2?"#38bdf8":m===3?"#fb923c":"#f43f5e";this.ui.spawnCallout(d,y),this.audio.playChaosWarning()}}this.chaos.update(t,this.runTime,this.getChaosCallbacks());const i=this.physics.getModifiers(),n=i.reverseGravity?null:this.getCeilingClearanceAt(this.player.position.z);this.player.size.update(t,n,()=>{this.audio.playBump(),this.cameraCtrl.addShake(.1)});const r=this.player.size.getEffectiveMode()==="GIANT",a=i.gravityMult>1.2,o=i.worldScale>1.08;this.player.size.setHeavySquash(a&&r?.16:a?.05:0);const l=a&&r&&this.player.grounded?.9:1,c=this.physics.getSlipFactor(r),h=this.player.grounded?0:this.player.velocity.z,u=(this.currentSpeed*l+h)*t;this.player.position.z-=u;const p=this.world.getWorldRoll();if(c>.05&&this.player.grounded?this.player.position.x=Math.sin(this.runTime*(r?3.2:2.1))*.42*c:Math.abs(p)>.02?this.player.position.x=-Math.sin(p)*(r?2.1:1.1):this.player.position.x*=Math.exp(-8*t),this.obstacles.update(t,this.player.position.z),this.world.update(t,this.player.position.z,this.runTime),this.reverseSafeTimer>0&&(this.reverseSafeTimer=Math.max(0,this.reverseSafeTimer-t)),this.reverseEntryGrace>0&&(this.reverseEntryGrace=Math.max(0,this.reverseEntryGrace-t)),this.reviveShieldTimer>0&&(this.reviveShieldTimer=Math.max(0,this.reviveShieldTimer-t),this.player.setShieldBlink(this.reviveShieldTimer>0,this.runTime)),this.reviveShieldTimer<=0){if(i.reverseGravity){if(this.reverseEntryGrace<=0&&this.checkCeilingObstacleInteractions(t))return}else if(this.reverseSafeTimer<=.15&&this.checkObstacleInteractions(t))return}const f=this.player.size.getWeight(),g=this.physics.getEffectiveGravity(f);if(i.reverseGravity){const m=ue-this.player.size.getCollisionHeight();this.player.grounded?(this.player.position.y=m,this.audio.playFootstep(this.player.size.getCurrentScale(),o)):(this.player.velocity.y+=g*t,this.player.position.y+=this.player.velocity.y*t,this.player.position.y>=m&&(this.player.position.y=m,this.player.velocity.y=0,this.player.velocity.z=0,this.player.grounded=!0,this.player.size.addSquashImpulse(4.5),this.audio.playLand(this.player.size.getCurrentScale()))),this.player.updateShadow(ue-.04)}else{const m=this.world.isOverGround(this.player.position.z),d=this.isNarrowBeamSupporting(this.player.position.z),y=m.groundedSurface||this.isFragileBridgeSupporting(this.player.position.z)||d||this.reverseSafeTimer>0||this.reviveShieldTimer>0;if(this.player.grounded)y?(this.audio.playFootstep(this.player.size.getCurrentScale(),o),o&&r&&(this.giantStompTimer-=t,this.giantStompTimer<=0&&(this.giantStompTimer=.28,this.cameraCtrl.addShake(.14),this.particles.burstLandDust(this.player.position.x,0,this.player.position.z,1.35))),i.bounceMult>1.5&&n===null&&Math.sin(this.runTime*7.5)>.92&&(this.player.grounded=!1,this.player.velocity.y=8.4*this.player.size.getBounceMult(),this.player.size.addSquashImpulse(-3.6),this.audio.playBounce(.75))):this.player.grounded=!1;else{const T=this.reverseSafeTimer>0?g*.62:g;if(this.player.velocity.y-=T*t,this.player.position.y+=this.player.velocity.y*t,y&&this.player.position.y<=0&&this.player.velocity.y<=0){const x=this.player.velocity.y;this.player.position.y=0;const O=this.physics.getLandingBounceVelocity(x,this.player.size.getBounceMult());if(O>1&&n===null)this.player.velocity.y=O,this.player.velocity.z=.8,this.player.grounded=!1,this.player.size.addSquashImpulse(5.5),this.audio.playBounce(this.player.size.getCurrentScale()),this.particles.burstLandDust(this.player.position.x,0,this.player.position.z,this.player.size.getCurrentScale());else{this.player.velocity.y=0,this.player.velocity.z=0,this.player.grounded=!0;const A=this.player.size.getCurrentScale();this.player.size.addSquashImpulse(Math.min(7.5,Math.abs(x)*.25*Math.max(.7,A))),this.audio.playLand(A),this.particles.burstLandDust(this.player.position.x,0,this.player.position.z,A),A>1.25&&Math.abs(x)>9&&this.cameraCtrl.addShake(.22)}}}this.player.updateShadow(y?0:-12)}const v=this.world.getLavaY();if(!i.reverseGravity&&this.reverseSafeTimer<=0&&this.reviveShieldTimer<=0&&(this.player.position.y<-3.4||i.lavaActive&&this.player.position.y<=v+.1)){const m=i.lavaActive?"LAVA SPLASH! 🔥":"FELL IN THE GAP!";this.triggerGameOver(m,0,10,2);return}if(this.coins.update(t,this.player.position,this.player.size.getCollisionHeight(),this.player.size.getCollisionRadius(),(m,d,y)=>{const T=this.score.addCoin();this.audio.playCoin(T),this.particles.burstCoin(m,d,y)}),i.lavaActive&&(this.emberTimer-=t,this.emberTimer<=0&&(this.emberTimer=.065,this.particles.spawnLavaEmber(this.player.position.z))),a&&(this.heavyStreakTimer-=t,this.heavyStreakTimer<=0&&(this.heavyStreakTimer=.075,this.particles.spawnHeavyGravityStreak(this.player.position.z))),this.emitCosmeticTrail(t,.055),this.speedLines.update(t,this.player.position.z,this.currentSpeed,Ni,yo),this.score.update(t,Math.max(0,-this.player.position.z)),this.gameMode==="level"&&this.activeLevelDef&&-this.player.position.z>=this.activeLevelDef.targetDistance){this.triggerLevelComplete();return}this.player.updateVisuals(t,this.currentSpeed,c),this.particles.update(t),this.cameraCtrl.updatePlaying(t,this.player.position,this.player.size.getCurrentScale(),!1,i.reverseGravity,i.worldScale),this.hudThrottle-=t,this.hudThrottle<=0&&(this.hudThrottle=.05,this.pushHudSnapshot())}getCeilingClearanceAt(t){let e=null;for(const i of this.obstacles.getItems())(i.kind==="tiny_tunnel"||i.kind==="low_ceiling"||i.kind==="moving_crusher")&&i.clearanceY!==void 0&&t<=i.zStart+.35&&t>=i.zEnd-.35&&(e=e===null?i.clearanceY:Math.min(e,i.clearanceY));return e}isFragileBridgeSupporting(t){for(const e of this.obstacles.getItems())if(e.kind==="fragile_bridge"&&t<=e.zStart+.3&&t>=e.zEnd-.3)return!e.smashed;return!1}isNarrowBeamSupporting(t){for(const e of this.obstacles.getItems())if(e.kind==="narrow_platform"&&t<=e.zStart+.3&&t>=e.zEnd-.3)return!e.smashed;return!1}checkCeilingObstacleInteractions(t){const e=this.player.position.z,i=this.player.size.getCollisionRadius();for(const n of this.world.getCeilingObstacles())if(!n.smashed&&!(e>n.zStart+i*.5||e<n.zEnd-.25)){if(n.kind==="ceil_wall")if(this.player.size.isGiantEnoughToSmash())n.smashed=!0,n.group.visible=!1,this.score.addBonus(50),this.audio.playSmash(),this.particles.burstSmash(0,ue-1.5,(n.zStart+n.zEnd)*.5,16734558),this.cameraCtrl.addShake(.4),this.hitstopTimer=.04,this.player.size.addSquashImpulse(5),this.ui.flashScreen("#ffd43b",.16),this.ui.spawnCallout("SMASH! +50","#ffd43b");else return this.triggerGameOver("TOO SMALL! GROW!",(Math.random()-.5)*6,-6,9),!0;else if(n.kind==="ceil_gate"){if(!this.player.size.isSmallEnoughForTunnel())return this.triggerGameOver("TOO BIG! SHRINK!",(Math.random()-.5)*6,-6,9),!0}else if(n.kind==="ceil_glass"&&this.player.size.getWeight()>1.35&&(n.collapseTimer+=t*1.65,Math.random()<.35&&this.particles.burstSmash(0,ue-.15,e,6809849),n.collapseTimer>.24))return n.smashed=!0,n.group.visible=!1,this.audio.playCrack(),this.particles.burstSmash(0,ue-.2,e,6809849),this.triggerGameOver("GLASS SHATTERED! SHRINK!",0,10,6),!0}return!1}checkObstacleInteractions(t){const e=this.player.position.z,i=this.player.position.y+this.player.size.getCollisionHeight(),n=this.player.size.getCollisionRadius();for(const r of this.obstacles.getItems())if(r.active)switch(r.kind){case"tiny_tunnel":case"low_ceiling":case"moving_crusher":{const a=r.zStart+n*.45,o=r.zEnd;if(e<=a&&e>=o&&r.clearanceY!==void 0){const l=this.player.size.isSmallEnoughForTunnel();if(i>r.clearanceY+.14&&!l){const c=r.kind==="moving_crusher"?"SQUISHED! SHRINK!":r.kind==="tiny_tunnel"?"TOO BIG! SHRINK!":"BONKED HEAD! SHRINK!";return this.triggerGameOver(c,(Math.random()-.5)*6,8,9),!0}}break}case"rotating_hammer":{const a=r.zStart+n*.35,o=r.zEnd;if(e<=a&&e>=o&&Math.abs(r.hammerAngle??1)<.44&&!this.player.size.isSmallEnoughForTunnel()&&i>1.28)return this.triggerGameOver("HAMMERED! SHRINK!",(r.hammerAngle??0)>=0?-12:12,10,7),!0;break}case"narrow_platform":{if(e<=r.zStart&&e>=r.zEnd&&this.player.grounded&&!r.smashed)if(this.player.size.getCurrentScale()>1.05){const o=this.physics.getModifiers().gravityMult>1.2;r.wobbleTimer=(r.wobbleTimer??0)+t*(o?2.6:1.65),r.wobbleTimer>.42&&(r.smashed=!0,this.audio.playCrack(),this.player.grounded=!1,this.player.velocity.y=-1.5,this.ui.spawnCallout("TOO WIDE! SHRINK!","#ff595e"))}else r.wobbleTimer=Math.max(0,(r.wobbleTimer??0)-t*2.5);break}case"giant_wall":{if(r.smashed)break;const a=r.zStart+n*.65,o=r.zEnd-.3;if(e<=a&&e>=o)if(this.player.size.isGiantEnoughToSmash()){const l=this.physics.getModifiers().worldScale>1.08;r.smashed=!0,r.group.visible=!1,this.score.addBonus(l?100:50),this.audio.playSmash(),this.particles.burstSmash(0,1.2,(r.zStart+r.zEnd)*.5,16739146,l),this.cameraCtrl.addShake(l?.64:.42),this.hitstopTimer=l?.062:.045,this.player.size.addSquashImpulse(l?7:5.5),this.ui.flashScreen("#ffd43b",l?.28:.18),this.ui.spawnCallout(l?"MEGA SMASH! +100":"SMASH! +50","#ffd43b")}else return this.triggerGameOver("TOO SMALL! GROW!",(Math.random()-.5)*5,9,11),!0;break}case"heavy_push_block":{if(r.triggered)break;const a=r.zStart+n*.7;if(e<=a&&e>=r.zEnd)if(this.player.size.isGiantEnoughToSmash()){const o=this.physics.getModifiers().worldScale>1.08;r.triggered=!0,r.pushVelocity=this.currentSpeed*(o?1.72:1.48),this.score.addBonus(o?80:40),this.audio.playPush(),this.particles.burstLandDust(0,.3,r.zStart,o?2.5:1.8),this.cameraCtrl.addShake(o?.44:.28),this.player.size.addSquashImpulse(o?4.4:3.2),this.ui.spawnCallout(o?"MEGA PUSH! +80":"POWER PUSH! +40","#ff922b")}else return this.triggerGameOver("NEED GIANT TO PUSH!",(Math.random()-.5)*6,8,10),!0;break}case"fragile_bridge":{if(e<=r.zStart&&e>=r.zEnd&&this.player.grounded){const a=this.player.size.getWeight(),o=this.physics.getModifiers().gravityMult>1.2,l=this.physics.getModifiers().lavaActive;if(a>1.35&&!r.smashed){const c=(o?2.4:1.5)*(l?1.28:1);if(r.collapseTimer=(r.collapseTimer??0)+t*c,Math.random()<.35&&this.particles.burstBridgeCrumb(0,0,e-.5),r.collapseTimer>.22&&r.planks){r.smashed=!0,this.audio.playCrack(),this.cameraCtrl.addShake(.32);for(const h of r.planks)h.cracked=!0;this.player.grounded=!1,this.player.velocity.y=-2.2,this.ui.spawnCallout("TOO HEAVY!","#ff595e")}}else if(a>.72&&r.planks&&Math.random()<.08){const c=Math.floor(Math.random()*r.planks.length);r.planks[c].mesh.position.x=(Math.random()-.5)*.1}}break}case"bouncy_platform":{if(!r.triggered&&e<=r.zStart+.2&&e>=r.zEnd-.2&&this.player.position.y<=.6){r.triggered=!0,r.springBounce=1,this.player.grounded=!1;const a=this.player.size.getJumpVelocity()*1.18;this.player.velocity.y=this.physics.getJumpVelocity(a,!0),this.player.velocity.z=this.currentSpeed*(this.player.size.getLaunchSpeedMult()-.85)*.45,this.player.size.addSquashImpulse(-5.8),this.audio.playBounce(this.player.size.getCurrentScale()),this.particles.burstLandDust(0,.4,e,this.player.size.getCurrentScale()),this.score.addBonus(20)}break}case"large_gap":{if(!r.triggered&&e<=r.zStart+.45&&e>=r.zStart-.65&&this.player.grounded){r.triggered=!0,this.player.grounded=!1;const a=this.player.size.getJumpVelocity()*1.05;this.player.velocity.y=this.physics.getJumpVelocity(a,!0);const o=this.currentSpeed*(this.player.size.getLaunchSpeedMult()-1);this.player.velocity.z=o,this.player.size.addSquashImpulse(-5.2),this.audio.playJump(this.player.size.getCurrentScale())}break}}return!1}pushHudSnapshot(){let t=this.state==="PLAYING"?this.world.getActivePrompt(this.player.position.z):null;if(t){const e=this.player.size.getTargetMode();(t.includes("SHRINK")&&e==="SMALL"||(t.includes("GROW")||t.includes("SMASH")||t.includes("PUSH"))&&e==="GIANT")&&(t=null)}this.ui.updateHUD({mode:this.gameMode,levelNumber:this.activeLevelDef?.id??this.currentLevel,levelName:this.activeLevelDef?.name??"",targetDistance:this.activeLevelDef?.targetDistance??0,distance:this.score.getDistance(),score:this.score.getScore(),coinsRun:this.score.getCoinsRun(),totalCoins:this.save.getData().totalCoins,bestScore:this.score.getBestScore(),bestDistance:this.score.getBestDistance(),sizeMode:this.player.size.getEffectiveMode(),targetSize:this.player.size.getTargetMode(),speed:this.currentSpeed,speedMult:this.currentSpeed/Ni,level:this.currentLevel,tutorialText:t,chaosState:this.chaos.getPhase(),chaosEvents:this.chaos.getActiveEvents(),chaosRemaining:this.chaos.getRemaining(),chaosProgress:this.chaos.getProgress()})}dispose(){cancelAnimationFrame(this.rafId),this.audio.stopMusic(),this.renderer.dispose()}}const To=document.getElementById("game-canvas"),wo=document.getElementById("ui-layer");To&&wo?new Mm(To,wo):console.error("SIZE MATTERS: Missing #game-canvas or #ui-layer root elements.");
