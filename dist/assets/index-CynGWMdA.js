var dl=Object.defineProperty;var fl=(s,t,e)=>t in s?dl(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var w=(s,t,e)=>fl(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=e(n);fetch(n.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Xr="170",pl=0,ga=1,ml=2,bo=1,To=2,ai=3,Ei=0,Ce=1,oi=2,Si=0,rn=1,va=2,_a=3,Ma=4,gl=5,Ui=100,vl=101,_l=102,Ml=103,xl=104,Sl=200,yl=201,El=202,bl=203,sr=204,rr=205,Tl=206,wl=207,Al=208,Cl=209,Rl=210,Pl=211,Ll=212,Dl=213,Il=214,ar=0,or=1,lr=2,ln=3,cr=4,hr=5,ur=6,dr=7,wo=0,Ul=1,Nl=2,yi=0,Ol=1,Fl=2,Bl=3,Ao=4,zl=5,kl=6,Gl=7,Co=300,cn=301,hn=302,fr=303,pr=304,Ss=306,Dn=1e3,Oi=1001,mr=1002,Xe=1003,Hl=1004,Gn=1005,Ke=1006,Ts=1007,Fi=1008,ui=1009,Ro=1010,Po=1011,In=1012,qr=1013,Bi=1014,li=1015,Nn=1016,Yr=1017,Zr=1018,un=1020,Lo=35902,Do=1021,Io=1022,We=1023,Uo=1024,No=1025,an=1026,dn=1027,Oo=1028,Kr=1029,Fo=1030,$r=1031,Jr=1033,us=33776,ds=33777,fs=33778,ps=33779,gr=35840,vr=35841,_r=35842,Mr=35843,xr=36196,Sr=37492,yr=37496,Er=37808,br=37809,Tr=37810,wr=37811,Ar=37812,Cr=37813,Rr=37814,Pr=37815,Lr=37816,Dr=37817,Ir=37818,Ur=37819,Nr=37820,Or=37821,ms=36492,Fr=36494,Br=36495,Bo=36283,zr=36284,kr=36285,Gr=36286,Vl=3200,Wl=3201,zo=0,Xl=1,xi="",Ne="srgb",pn="srgb-linear",ys="linear",Qt="srgb",Hi=7680,xa=519,ql=512,Yl=513,Zl=514,ko=515,Kl=516,$l=517,Jl=518,jl=519,Sa=35044,ya="300 es",ci=2e3,_s=2001;class mn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}}const Se=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ea=1234567;const Cn=Math.PI/180,Un=180/Math.PI;function gn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Se[s&255]+Se[s>>8&255]+Se[s>>16&255]+Se[s>>24&255]+"-"+Se[t&255]+Se[t>>8&255]+"-"+Se[t>>16&15|64]+Se[t>>24&255]+"-"+Se[e&63|128]+Se[e>>8&255]+"-"+Se[e>>16&255]+Se[e>>24&255]+Se[i&255]+Se[i>>8&255]+Se[i>>16&255]+Se[i>>24&255]).toLowerCase()}function ve(s,t,e){return Math.max(t,Math.min(e,s))}function jr(s,t){return(s%t+t)%t}function Ql(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function tc(s,t,e){return s!==t?(e-s)/(t-s):0}function Rn(s,t,e){return(1-e)*s+e*t}function ec(s,t,e,i){return Rn(s,t,1-Math.exp(-e*i))}function ic(s,t=1){return t-Math.abs(jr(s,t*2)-t)}function nc(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function sc(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function rc(s,t){return s+Math.floor(Math.random()*(t-s+1))}function ac(s,t){return s+Math.random()*(t-s)}function oc(s){return s*(.5-Math.random())}function lc(s){s!==void 0&&(Ea=s);let t=Ea+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cc(s){return s*Cn}function hc(s){return s*Un}function uc(s){return(s&s-1)===0&&s!==0}function dc(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function fc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function pc(s,t,e,i,n){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),p=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(n){case"XYX":s.set(o*h,l*u,l*p,o*c);break;case"YZY":s.set(l*p,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*p,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function nn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function be(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const mc={DEG2RAD:Cn,RAD2DEG:Un,generateUUID:gn,clamp:ve,euclideanModulo:jr,mapLinear:Ql,inverseLerp:tc,lerp:Rn,damp:ec,pingpong:ic,smoothstep:nc,smootherstep:sc,randInt:rc,randFloat:ac,randFloatSpread:oc,seededRandom:lc,degToRad:cc,radToDeg:hc,isPowerOfTwo:uc,ceilPowerOfTwo:dc,floorPowerOfTwo:fc,setQuaternionFromProperEuler:pc,normalize:be,denormalize:nn};class mt{constructor(t=0,e=0){mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nt{constructor(t,e,i,n,r,a,o,l,c){Nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],f=i[5],g=i[8],v=n[0],m=n[3],d=n[6],E=n[1],b=n[4],S=n[7],O=n[2],C=n[5],A=n[8];return r[0]=a*v+o*E+l*O,r[3]=a*m+o*b+l*C,r[6]=a*d+o*S+l*A,r[1]=c*v+h*E+u*O,r[4]=c*m+h*b+u*C,r[7]=c*d+h*S+u*A,r[2]=p*v+f*E+g*O,r[5]=p*m+f*b+g*C,r[8]=p*d+f*S+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*r,f=c*r-a*l,g=e*u+i*p+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*a)*v,t[3]=p*v,t[4]=(h*e-n*l)*v,t[5]=(n*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ws.makeScale(t,e)),this}rotate(t){return this.premultiply(ws.makeRotation(-t)),this}translate(t,e){return this.premultiply(ws.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ws=new Nt;function Go(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ms(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function gc(){const s=Ms("canvas");return s.style.display="block",s}const ba={};function wn(s){s in ba||(ba[s]=!0,console.warn(s))}function vc(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function _c(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Mc(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const qt={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Qt&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Qt&&(s.r=on(s.r),s.g=on(s.g),s.b=on(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?ys:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function hi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function on(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Ta=[.64,.33,.3,.6,.15,.06],wa=[.2126,.7152,.0722],Aa=[.3127,.329],Ca=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ra=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qt.define({[pn]:{primaries:Ta,whitePoint:Aa,transfer:ys,toXYZ:Ca,fromXYZ:Ra,luminanceCoefficients:wa,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:Ta,whitePoint:Aa,transfer:Qt,toXYZ:Ca,fromXYZ:Ra,luminanceCoefficients:wa,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}});let Vi;class xc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vi===void 0&&(Vi=Ms("canvas")),Vi.width=t.width,Vi.height=t.height;const i=Vi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Vi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ms("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(hi(e[i]/255)*255):e[i]=hi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Sc=0;class Ho{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sc++}),this.uuid=gn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(As(n[a].image)):r.push(As(n[a]))}else r=As(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function As(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?xc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yc=0;class we extends mn{constructor(t=we.DEFAULT_IMAGE,e=we.DEFAULT_MAPPING,i=Oi,n=Oi,r=Ke,a=Fi,o=We,l=ui,c=we.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yc++}),this.uuid=gn(),this.name="",this.source=new Ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Co)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dn:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case mr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dn:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case mr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}we.DEFAULT_IMAGE=null;we.DEFAULT_MAPPING=Co;we.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,i=0,n=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r;const l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,S=(f+1)/2,O=(d+1)/2,C=(h+p)/4,A=(u+v)/4,D=(g+m)/4;return b>S&&b>O?b<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(b),n=C/i,r=A/i):S>O?S<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(S),i=C/n,r=D/n):O<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(O),i=A/r,n=D/r),this.set(i,n,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-v)/E,this.z=(p-h)/E,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ec extends mn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new we(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ho(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends Ec{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Vo extends we{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class bc extends we{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class On{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3];const p=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==p||c!==f||h!==g){let m=1-o;const d=l*p+c*f+h*g+u*v,E=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){const O=Math.sqrt(b),C=Math.atan2(O,d*E);m=Math.sin(m*C)/O,o=Math.sin(o*C)/O}const S=o*E;if(l=l*m+p*S,c=c*m+f*S,h=h*m+g*S,u=u*m+v*S,m===1-o){const O=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=O,c*=O,h*=O,u*=O}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],p=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*p,t[e+1]=l*g+h*p+c*u-o*f,t[e+2]=c*g+h*f+o*p-l*u,t[e+3]=h*g-o*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),p=l(i/2),f=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"YZX":this._x=p*h*u+c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u-p*f*g;break;case"XZY":this._x=p*h*u-c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=i+o+u;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*u+this._w*p,this._x=i*u+this._x*p,this._y=n*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,i=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Cs.copy(this).projectOnVector(t),this.sub(Cs)}reflect(t){return this.sub(Cs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cs=new P,Pa=new On;class Fn{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ke.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ke.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ke.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ke):ke.fromBufferAttribute(r,a),ke.applyMatrix4(t.matrixWorld),this.expandByPoint(ke);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hn.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hn.copy(i.boundingBox)),Hn.applyMatrix4(t.matrixWorld),this.union(Hn)}const n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ke),ke.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xn),Vn.subVectors(this.max,xn),Wi.subVectors(t.a,xn),Xi.subVectors(t.b,xn),qi.subVectors(t.c,xn),pi.subVectors(Xi,Wi),mi.subVectors(qi,Xi),wi.subVectors(Wi,qi);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-wi.z,wi.y,pi.z,0,-pi.x,mi.z,0,-mi.x,wi.z,0,-wi.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-wi.y,wi.x,0];return!Rs(e,Wi,Xi,qi,Vn)||(e=[1,0,0,0,1,0,0,0,1],!Rs(e,Wi,Xi,qi,Vn))?!1:(Wn.crossVectors(pi,mi),e=[Wn.x,Wn.y,Wn.z],Rs(e,Wi,Xi,qi,Vn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ke).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ke).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ei=[new P,new P,new P,new P,new P,new P,new P,new P],ke=new P,Hn=new Fn,Wi=new P,Xi=new P,qi=new P,pi=new P,mi=new P,wi=new P,xn=new P,Vn=new P,Wn=new P,Ai=new P;function Rs(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Ai.fromArray(s,r);const o=n.x*Math.abs(Ai.x)+n.y*Math.abs(Ai.y)+n.z*Math.abs(Ai.z),l=t.dot(Ai),c=e.dot(Ai),h=i.dot(Ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Tc=new Fn,Sn=new P,Ps=new P;class Qr{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Tc.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sn.subVectors(t,this.center);const e=Sn.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Sn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ps.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sn.copy(t.center).add(Ps)),this.expandByPoint(Sn.copy(t.center).sub(Ps))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ii=new P,Ls=new P,Xn=new P,gi=new P,Ds=new P,qn=new P,Is=new P;class wc{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ls.copy(t).add(e).multiplyScalar(.5),Xn.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(Ls);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Xn),o=gi.dot(this.direction),l=-gi.dot(Xn),c=gi.lengthSq(),h=Math.abs(1-a*a);let u,p,f,g;if(h>0)if(u=a*l-o,p=a*o-l,g=r*h,u>=0)if(p>=-g)if(p<=g){const v=1/h;u*=v,p*=v,f=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ls).addScaledVector(Xn,p),f}intersectSphere(t,e){ii.subVectors(t.center,this.origin);const i=ii.dot(this.direction),n=ii.dot(ii)-i*i,r=t.radius*t.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,n=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,n=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,i,n,r){Ds.subVectors(e,t),qn.subVectors(i,t),Is.crossVectors(Ds,qn);let a=this.direction.dot(Is),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gi.subVectors(this.origin,t);const l=o*this.direction.dot(qn.crossVectors(gi,qn));if(l<0)return null;const c=o*this.direction.dot(Ds.cross(gi));if(c<0||l+c>a)return null;const h=-o*gi.dot(Is);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ae{constructor(t,e,i,n,r,a,o,l,c,h,u,p,f,g,v,m){ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,p,f,g,v,m)}set(t,e,i,n,r,a,o,l,c,h,u,p,f,g,v,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=n,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Yi.setFromMatrixColumn(t,0).length(),r=1/Yi.setFromMatrixColumn(t,1).length(),a=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const p=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=p-v*c,e[9]=-o*l,e[2]=v-p*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const p=l*h,f=l*u,g=c*h,v=c*u;e[0]=p+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=v+p*o,e[10]=a*l}else if(t.order==="ZXY"){const p=l*h,f=l*u,g=c*h,v=c*u;e[0]=p-v*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=v-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const p=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=p*c+v,e[1]=l*u,e[5]=v*c+p,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const p=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-p*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=p-v*u}else if(t.order==="XZY"){const p=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+v,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ac,t,Cc)}lookAt(t,e,i){const n=this.elements;return Pe.subVectors(t,e),Pe.lengthSq()===0&&(Pe.z=1),Pe.normalize(),vi.crossVectors(i,Pe),vi.lengthSq()===0&&(Math.abs(i.z)===1?Pe.x+=1e-4:Pe.z+=1e-4,Pe.normalize(),vi.crossVectors(i,Pe)),vi.normalize(),Yn.crossVectors(Pe,vi),n[0]=vi.x,n[4]=Yn.x,n[8]=Pe.x,n[1]=vi.y,n[5]=Yn.y,n[9]=Pe.y,n[2]=vi.z,n[6]=Yn.z,n[10]=Pe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],f=i[13],g=i[2],v=i[6],m=i[10],d=i[14],E=i[3],b=i[7],S=i[11],O=i[15],C=n[0],A=n[4],D=n[8],y=n[12],x=n[1],R=n[5],G=n[9],B=n[13],X=n[2],K=n[6],W=n[10],j=n[14],H=n[3],nt=n[7],ht=n[11],St=n[15];return r[0]=a*C+o*x+l*X+c*H,r[4]=a*A+o*R+l*K+c*nt,r[8]=a*D+o*G+l*W+c*ht,r[12]=a*y+o*B+l*j+c*St,r[1]=h*C+u*x+p*X+f*H,r[5]=h*A+u*R+p*K+f*nt,r[9]=h*D+u*G+p*W+f*ht,r[13]=h*y+u*B+p*j+f*St,r[2]=g*C+v*x+m*X+d*H,r[6]=g*A+v*R+m*K+d*nt,r[10]=g*D+v*G+m*W+d*ht,r[14]=g*y+v*B+m*j+d*St,r[3]=E*C+b*x+S*X+O*H,r[7]=E*A+b*R+S*K+O*nt,r[11]=E*D+b*G+S*W+O*ht,r[15]=E*y+b*B+S*j+O*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+r*l*u-n*c*u-r*o*p+i*c*p+n*o*f-i*l*f)+v*(+e*l*f-e*c*p+r*a*p-n*a*f+n*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+d*(-n*o*h-e*l*u+e*o*p+n*a*u-i*a*p+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],g=t[12],v=t[13],m=t[14],d=t[15],E=u*m*c-v*p*c+v*l*f-o*m*f-u*l*d+o*p*d,b=g*p*c-h*m*c-g*l*f+a*m*f+h*l*d-a*p*d,S=h*v*c-g*u*c+g*o*f-a*v*f-h*o*d+a*u*d,O=g*u*l-h*v*l-g*o*p+a*v*p+h*o*m-a*u*m,C=e*E+i*b+n*S+r*O;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return t[0]=E*A,t[1]=(v*p*r-u*m*r-v*n*f+i*m*f+u*n*d-i*p*d)*A,t[2]=(o*m*r-v*l*r+v*n*c-i*m*c-o*n*d+i*l*d)*A,t[3]=(u*l*r-o*p*r-u*n*c+i*p*c+o*n*f-i*l*f)*A,t[4]=b*A,t[5]=(h*m*r-g*p*r+g*n*f-e*m*f-h*n*d+e*p*d)*A,t[6]=(g*l*r-a*m*r-g*n*c+e*m*c+a*n*d-e*l*d)*A,t[7]=(a*p*r-h*l*r+h*n*c-e*p*c-a*n*f+e*l*f)*A,t[8]=S*A,t[9]=(g*u*r-h*v*r-g*i*f+e*v*f+h*i*d-e*u*d)*A,t[10]=(a*v*r-g*o*r+g*i*c-e*v*c-a*i*d+e*o*d)*A,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*A,t[12]=O*A,t[13]=(h*v*n-g*u*n+g*i*p-e*v*p-h*i*m+e*u*m)*A,t[14]=(g*o*n-a*v*n-g*i*l+e*v*l+a*i*m-e*o*m)*A,t[15]=(a*u*n-h*o*n+h*i*l-e*u*l-a*i*p+e*o*p)*A,this}scale(t){const e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,p=r*c,f=r*h,g=r*u,v=a*h,m=a*u,d=o*u,E=l*c,b=l*h,S=l*u,O=i.x,C=i.y,A=i.z;return n[0]=(1-(v+d))*O,n[1]=(f+S)*O,n[2]=(g-b)*O,n[3]=0,n[4]=(f-S)*C,n[5]=(1-(p+d))*C,n[6]=(m+E)*C,n[7]=0,n[8]=(g+b)*A,n[9]=(m-E)*A,n[10]=(1-(p+v))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let r=Yi.set(n[0],n[1],n[2]).length();const a=Yi.set(n[4],n[5],n[6]).length(),o=Yi.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],Ge.copy(this);const c=1/r,h=1/a,u=1/o;return Ge.elements[0]*=c,Ge.elements[1]*=c,Ge.elements[2]*=c,Ge.elements[4]*=h,Ge.elements[5]*=h,Ge.elements[6]*=h,Ge.elements[8]*=u,Ge.elements[9]*=u,Ge.elements[10]*=u,e.setFromRotationMatrix(Ge),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=ci){const l=this.elements,c=2*r/(e-t),h=2*r/(i-n),u=(e+t)/(e-t),p=(i+n)/(i-n);let f,g;if(o===ci)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===_s)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=ci){const l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(a-r),p=(e+t)*c,f=(i+n)*h;let g,v;if(o===ci)g=(a+r)*u,v=-2*u;else if(o===_s)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Yi=new P,Ge=new ae,Ac=new P(0,0,0),Cc=new P(1,1,1),vi=new P,Yn=new P,Pe=new P,La=new ae,Da=new On;class Je{constructor(t=0,e=0,i=0,n=Je.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],p=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return La.makeRotationFromQuaternion(t),this.setFromRotationMatrix(La,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Da.setFromEuler(this),this.setFromQuaternion(Da,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Je.DEFAULT_ORDER="XYZ";class Wo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Rc=0;const Ia=new P,Zi=new On,ni=new ae,Zn=new P,yn=new P,Pc=new P,Lc=new On,Ua=new P(1,0,0),Na=new P(0,1,0),Oa=new P(0,0,1),Fa={type:"added"},Dc={type:"removed"},Ki={type:"childadded",child:null},Us={type:"childremoved",child:null};class Me extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rc++}),this.uuid=gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new P,e=new Je,i=new On,n=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ae},normalMatrix:{value:new Nt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(Ua,t)}rotateY(t){return this.rotateOnAxis(Na,t)}rotateZ(t){return this.rotateOnAxis(Oa,t)}translateOnAxis(t,e){return Ia.copy(t).applyQuaternion(this.quaternion),this.position.add(Ia.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ua,t)}translateY(t){return this.translateOnAxis(Na,t)}translateZ(t){return this.translateOnAxis(Oa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Zn.copy(t):Zn.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),yn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(yn,Zn,this.up):ni.lookAt(Zn,yn,this.up),this.quaternion.setFromRotationMatrix(ni),n&&(ni.extractRotation(n.matrixWorld),Zi.setFromRotationMatrix(ni),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fa),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dc),Us.child=t,this.dispatchEvent(Us),Us.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fa),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yn,t,Pc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yn,Lc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}Me.DEFAULT_UP=new P(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const He=new P,si=new P,Ns=new P,ri=new P,$i=new P,Ji=new P,Ba=new P,Os=new P,Fs=new P,Bs=new P,zs=new le,ks=new le,Gs=new le;class Ve{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),He.subVectors(t,e),n.cross(He);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){He.subVectors(n,e),si.subVectors(i,e),Ns.subVectors(t,e);const a=He.dot(He),o=He.dot(si),l=He.dot(Ns),c=si.dot(si),h=si.dot(Ns),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const p=1/u,f=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return zs.setScalar(0),ks.setScalar(0),Gs.setScalar(0),zs.fromBufferAttribute(t,e),ks.fromBufferAttribute(t,i),Gs.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(zs,r.x),a.addScaledVector(ks,r.y),a.addScaledVector(Gs,r.z),a}static isFrontFacing(t,e,i,n){return He.subVectors(i,e),si.subVectors(t,e),He.cross(si).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return He.subVectors(this.c,this.b),si.subVectors(this.a,this.b),He.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ve.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ve.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return Ve.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return Ve.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ve.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,r=this.c;let a,o;$i.subVectors(n,i),Ji.subVectors(r,i),Os.subVectors(t,i);const l=$i.dot(Os),c=Ji.dot(Os);if(l<=0&&c<=0)return e.copy(i);Fs.subVectors(t,n);const h=$i.dot(Fs),u=Ji.dot(Fs);if(h>=0&&u<=h)return e.copy(n);const p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector($i,a);Bs.subVectors(t,r);const f=$i.dot(Bs),g=Ji.dot(Bs);if(g>=0&&f<=g)return e.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Ji,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ba.subVectors(r,n),o=(u-h)/(u-h+(f-g)),e.copy(n).addScaledVector(Ba,o);const d=1/(m+v+p);return a=v*d,o=p*d,e.copy(i).addScaledVector($i,a).addScaledVector(Ji,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Xo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Kn={h:0,s:0,l:0};function Hs(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class kt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,qt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=qt.workingColorSpace){if(t=jr(t,1),e=ve(e,0,1),i=ve(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Hs(a,r,t+1/3),this.g=Hs(a,r,t),this.b=Hs(a,r,t-1/3)}return qt.toWorkingColorSpace(this,n),this}setStyle(t,e=Ne){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const i=Xo[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=on(t.r),this.g=on(t.g),this.b=on(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return qt.fromWorkingColorSpace(ye.copy(this),t),Math.round(ve(ye.r*255,0,255))*65536+Math.round(ve(ye.g*255,0,255))*256+Math.round(ve(ye.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.fromWorkingColorSpace(ye.copy(this),e);const i=ye.r,n=ye.g,r=ye.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.fromWorkingColorSpace(ye.copy(this),e),t.r=ye.r,t.g=ye.g,t.b=ye.b,t}getStyle(t=Ne){qt.fromWorkingColorSpace(ye.copy(this),t);const e=ye.r,i=ye.g,n=ye.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(Kn);const i=Rn(_i.h,Kn.h,e),n=Rn(_i.s,Kn.s,e),r=Rn(_i.l,Kn.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ye=new kt;kt.NAMES=Xo;let Ic=0;class Bn extends mn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ic++}),this.uuid=gn(),this.name="",this.blending=rn,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sr,this.blendDst=rr,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=ln,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==rn&&(i.blending=this.blending),this.side!==Ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==sr&&(i.blendSrc=this.blendSrc),this.blendDst!==rr&&(i.blendDst=this.blendDst),this.blendEquation!==Ui&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ln&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xa&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ki extends Bn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const de=new P,$n=new mt;class $e{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Sa,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)$n.fromBufferAttribute(this,e),$n.applyMatrix3(t),this.setXY(e,$n.x,$n.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)de.fromBufferAttribute(this,e),de.applyMatrix3(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)de.fromBufferAttribute(this,e),de.applyMatrix4(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)de.fromBufferAttribute(this,e),de.applyNormalMatrix(t),this.setXYZ(e,de.x,de.y,de.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)de.fromBufferAttribute(this,e),de.transformDirection(t),this.setXYZ(e,de.x,de.y,de.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=nn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=be(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=nn(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=nn(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=nn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=nn(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),n=be(n,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sa&&(t.usage=this.usage),t}}class qo extends $e{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Yo extends $e{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ce extends $e{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Uc=0;const Ue=new ae,Vs=new Me,ji=new P,Le=new Fn,En=new Fn,me=new P;class Fe extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uc++}),this.uuid=gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Go(t)?Yo:qo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Nt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ue.makeRotationFromQuaternion(t),this.applyMatrix4(Ue),this}rotateX(t){return Ue.makeRotationX(t),this.applyMatrix4(Ue),this}rotateY(t){return Ue.makeRotationY(t),this.applyMatrix4(Ue),this}rotateZ(t){return Ue.makeRotationZ(t),this.applyMatrix4(Ue),this}translate(t,e,i){return Ue.makeTranslation(t,e,i),this.applyMatrix4(Ue),this}scale(t,e,i){return Ue.makeScale(t,e,i),this.applyMatrix4(Ue),this}lookAt(t){return Vs.lookAt(t),Vs.updateMatrix(),this.applyMatrix4(Vs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,r=t.length;n<r;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(i,3))}else{for(let i=0,n=e.count;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const r=e[i];Le.setFromBufferAttribute(r),this.morphTargetsRelative?(me.addVectors(this.boundingBox.min,Le.min),this.boundingBox.expandByPoint(me),me.addVectors(this.boundingBox.max,Le.max),this.boundingBox.expandByPoint(me)):(this.boundingBox.expandByPoint(Le.min),this.boundingBox.expandByPoint(Le.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const i=this.boundingSphere.center;if(Le.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];En.setFromBufferAttribute(o),this.morphTargetsRelative?(me.addVectors(Le.min,En.min),Le.expandByPoint(me),me.addVectors(Le.max,En.max),Le.expandByPoint(me)):(Le.expandByPoint(En.min),Le.expandByPoint(En.max))}Le.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)me.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(me));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)me.fromBufferAttribute(o,c),l&&(ji.fromBufferAttribute(t,c),me.add(ji)),n=Math.max(n,i.distanceToSquared(me))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<i.count;D++)o[D]=new P,l[D]=new P;const c=new P,h=new P,u=new P,p=new mt,f=new mt,g=new mt,v=new P,m=new P;function d(D,y,x){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,x),p.fromBufferAttribute(r,D),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,x),h.sub(c),u.sub(c),f.sub(p),g.sub(p);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),o[D].add(v),o[y].add(v),o[x].add(v),l[D].add(m),l[y].add(m),l[x].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,y=E.length;D<y;++D){const x=E[D],R=x.start,G=x.count;for(let B=R,X=R+G;B<X;B+=3)d(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const b=new P,S=new P,O=new P,C=new P;function A(D){O.fromBufferAttribute(n,D),C.copy(O);const y=o[D];b.copy(y),b.sub(O.multiplyScalar(O.dot(y))).normalize(),S.crossVectors(C,y);const R=S.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,R)}for(let D=0,y=E.length;D<y;++D){const x=E[D],R=x.start,G=x.count;for(let B=R,X=R+G;B<X;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);const n=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let p=0,f=t.count;p<f;p+=3){const g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)n.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)me.fromBufferAttribute(t,e),me.normalize(),t.setXYZ(e,me.x,me.y,me.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let d=0;d<h;d++)p[g++]=c[f++]}return new $e(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const p=c[h],f=t(p,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const za=new ae,Ci=new wc,Jn=new Qr,ka=new P,jn=new P,Qn=new P,ts=new P,Ws=new P,es=new P,Ga=new P,is=new P;class Y extends Me{constructor(t=new Fe,e=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(r&&o){es.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Ws.fromBufferAttribute(u,t),a?es.addScaledVector(Ws,h):es.addScaledVector(Ws.sub(e),h))}e.add(es)}return e}raycast(t,e){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jn.copy(i.boundingSphere),Jn.applyMatrix4(r),Ci.copy(t.ray).recast(t.near),!(Jn.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Jn,ka)===null||Ci.origin.distanceToSquared(ka)>(t.far-t.near)**2))&&(za.copy(r).invert(),Ci.copy(t.ray).applyMatrix4(za),!(i.boundingBox!==null&&Ci.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,i){let n;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const m=p[g],d=a[m.materialIndex],E=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=E,O=b;S<O;S+=3){const C=o.getX(S),A=o.getX(S+1),D=o.getX(S+2);n=ns(this,d,t,i,c,h,u,C,A,D),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){const E=o.getX(m),b=o.getX(m+1),S=o.getX(m+2);n=ns(this,a,t,i,c,h,u,E,b,S),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const m=p[g],d=a[m.materialIndex],E=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=E,O=b;S<O;S+=3){const C=S,A=S+1,D=S+2;n=ns(this,d,t,i,c,h,u,C,A,D),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){const E=m,b=m+1,S=m+2;n=ns(this,a,t,i,c,h,u,E,b,S),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function Nc(s,t,e,i,n,r,a,o){let l;if(t.side===Ce?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Ei,o),l===null)return null;is.copy(o),is.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(is);return c<e.near||c>e.far?null:{distance:c,point:is.clone(),object:s}}function ns(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,jn),s.getVertexPosition(l,Qn),s.getVertexPosition(c,ts);const h=Nc(s,t,e,i,jn,Qn,ts,Ga);if(h){const u=new P;Ve.getBarycoord(Ga,jn,Qn,ts,u),n&&(h.uv=Ve.getInterpolatedAttribute(n,o,l,c,u,new mt)),r&&(h.uv1=Ve.getInterpolatedAttribute(r,o,l,c,u,new mt)),a&&(h.normal=Ve.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new P,materialIndex:0};Ve.getNormal(jn,Qn,ts,p.normal),h.face=p,h.barycoord=u}return h}class vt extends Fe{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let p=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function g(v,m,d,E,b,S,O,C,A,D,y){const x=S/A,R=O/D,G=S/2,B=O/2,X=C/2,K=A+1,W=D+1;let j=0,H=0;const nt=new P;for(let ht=0;ht<W;ht++){const St=ht*R-B;for(let Dt=0;Dt<K;Dt++){const Kt=Dt*x-G;nt[v]=Kt*E,nt[m]=St*b,nt[d]=X,c.push(nt.x,nt.y,nt.z),nt[v]=0,nt[m]=0,nt[d]=C>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Dt/A),u.push(1-ht/D),j+=1}}for(let ht=0;ht<D;ht++)for(let St=0;St<A;St++){const Dt=p+St+K*ht,Kt=p+St+K*(ht+1),q=p+(St+1)+K*(ht+1),et=p+(St+1)+K*ht;l.push(Dt,Kt,et),l.push(Kt,q,et),H+=6}o.addGroup(f,H,y),f+=H,p+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function fn(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Te(s){const t={};for(let e=0;e<s.length;e++){const i=fn(s[e]);for(const n in i)t[n]=i[n]}return t}function Oc(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Zo(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}const Fc={clone:fn,merge:Te};var Bc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bi extends Bn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bc,this.fragmentShader=zc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fn(t.uniforms),this.uniformsGroups=Oc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Ko extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Mi=new P,Ha=new mt,Va=new mt;class Oe extends Ko{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Un*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Cn*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Un*2*Math.atan(Math.tan(Cn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,Ha,Va),e.subVectors(Va,Ha)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Cn*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Qi=-90,tn=1;class kc extends Me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Oe(Qi,tn,t,e);n.layers=this.layers,this.add(n);const r=new Oe(Qi,tn,t,e);r.layers=this.layers,this.add(r);const a=new Oe(Qi,tn,t,e);a.layers=this.layers,this.add(a);const o=new Oe(Qi,tn,t,e);o.layers=this.layers,this.add(o);const l=new Oe(Qi,tn,t,e);l.layers=this.layers,this.add(l);const c=new Oe(Qi,tn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===ci)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_s)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class $o extends we{constructor(t,e,i,n,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:cn,super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Gc extends zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new $o(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ke}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new vt(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:fn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ce,blending:Si});r.uniforms.tEquirect.value=e;const a=new Y(n,r),o=e.minFilter;return e.minFilter===Fi&&(e.minFilter=Ke),new kc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}}const Xs=new P,Hc=new P,Vc=new Nt;class Di{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Xs.subVectors(i,e).cross(Hc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Xs),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Vc.getNormalMatrix(t),n=this.coplanarPoint(Xs).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new Qr,ss=new P;class ta{constructor(t=new Di,e=new Di,i=new Di,n=new Di,r=new Di,a=new Di){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ci){const i=this.planes,n=t.elements,r=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],p=n[7],f=n[8],g=n[9],v=n[10],m=n[11],d=n[12],E=n[13],b=n[14],S=n[15];if(i[0].setComponents(l-r,p-c,m-f,S-d).normalize(),i[1].setComponents(l+r,p+c,m+f,S+d).normalize(),i[2].setComponents(l+a,p+h,m+g,S+E).normalize(),i[3].setComponents(l-a,p-h,m-g,S-E).normalize(),i[4].setComponents(l-o,p-u,m-v,S-b).normalize(),e===ci)i[5].setComponents(l+o,p+u,m+v,S+b).normalize();else if(e===_s)i[5].setComponents(o,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(ss.x=n.normal.x>0?t.max.x:t.min.x,ss.y=n.normal.y>0?t.max.y:t.min.y,ss.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ss)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Jo(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Wc(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<u.length;f++){const g=u[p],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,u[p]=v)}u.length=p+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}class Ze extends Fe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,p=e/l,f=[],g=[],v=[],m=[];for(let d=0;d<h;d++){const E=d*p-a;for(let b=0;b<c;b++){const S=b*u-r;g.push(S,-E,0),v.push(0,0,1),m.push(b/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<o;E++){const b=E+c*d,S=E+c*(d+1),O=E+1+c*(d+1),C=E+1+c*d;f.push(b,S,C),f.push(S,O,C)}this.setIndex(f),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.width,t.height,t.widthSegments,t.heightSegments)}}var Xc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qc=`#ifdef USE_ALPHAHASH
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
#endif`,Yc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$c=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jc=`#ifdef USE_AOMAP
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
#endif`,jc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qc=`#ifdef USE_BATCHING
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
#endif`,th=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ih=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sh=`#ifdef USE_IRIDESCENCE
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
#endif`,rh=`#ifdef USE_BUMPMAP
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
#endif`,ah=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,oh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ch=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,uh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ph=`#define PI 3.141592653589793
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
} // validated`,mh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gh=`vec3 transformedNormal = objectNormal;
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
#endif`,vh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_h=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sh="gl_FragColor = linearToOutputTexel( gl_FragColor );",yh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eh=`#ifdef USE_ENVMAP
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
#endif`,bh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Th=`#ifdef USE_ENVMAP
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
#endif`,wh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ah=`#ifdef USE_ENVMAP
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
#endif`,Ch=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ph=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dh=`#ifdef USE_GRADIENTMAP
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
}`,Ih=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Oh=`uniform bool receiveShadow;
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
#endif`,Fh=`#ifdef USE_ENVMAP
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
#endif`,Bh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hh=`PhysicalMaterial material;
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
#endif`,Vh=`struct PhysicalMaterial {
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
}`,Wh=`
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
#endif`,Xh=`#if defined( RE_IndirectDiffuse )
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
#endif`,qh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$h=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tu=`#if defined( USE_POINTS_UV )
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
#endif`,eu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,su=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ru=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,au=`#ifdef USE_MORPHTARGETS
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
#endif`,ou=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,du=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fu=`#ifdef USE_NORMALMAP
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
#endif`,pu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_u=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Su=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Au=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ru=`float getShadowMask() {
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
}`,Pu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lu=`#ifdef USE_SKINNING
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
#endif`,Du=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Iu=`#ifdef USE_SKINNING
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
#endif`,Uu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ou=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bu=`#ifdef USE_TRANSMISSION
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
#endif`,zu=`#ifdef USE_TRANSMISSION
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
#endif`,ku=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xu=`uniform sampler2D t2D;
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
}`,qu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ku=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$u=`#include <common>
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
}`,Ju=`#if DEPTH_PACKING == 3200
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
}`,ju=`#define DISTANCE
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
}`,Qu=`#define DISTANCE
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
}`,td=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ed=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,id=`uniform float scale;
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
}`,nd=`uniform vec3 diffuse;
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
}`,sd=`#include <common>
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
}`,rd=`uniform vec3 diffuse;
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
}`,ad=`#define LAMBERT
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
}`,od=`#define LAMBERT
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
}`,ld=`#define MATCAP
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
}`,cd=`#define MATCAP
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
}`,hd=`#define NORMAL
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
}`,ud=`#define NORMAL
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
}`,dd=`#define PHONG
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
}`,fd=`#define PHONG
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
}`,pd=`#define STANDARD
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
}`,md=`#define STANDARD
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
}`,gd=`#define TOON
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
}`,vd=`#define TOON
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
}`,_d=`uniform float size;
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
}`,Md=`uniform vec3 diffuse;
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
}`,xd=`#include <common>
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
}`,Sd=`uniform vec3 color;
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
}`,yd=`uniform float rotation;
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
}`,Ed=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:Xc,alphahash_pars_fragment:qc,alphamap_fragment:Yc,alphamap_pars_fragment:Zc,alphatest_fragment:Kc,alphatest_pars_fragment:$c,aomap_fragment:Jc,aomap_pars_fragment:jc,batching_pars_vertex:Qc,batching_vertex:th,begin_vertex:eh,beginnormal_vertex:ih,bsdfs:nh,iridescence_fragment:sh,bumpmap_pars_fragment:rh,clipping_planes_fragment:ah,clipping_planes_pars_fragment:oh,clipping_planes_pars_vertex:lh,clipping_planes_vertex:ch,color_fragment:hh,color_pars_fragment:uh,color_pars_vertex:dh,color_vertex:fh,common:ph,cube_uv_reflection_fragment:mh,defaultnormal_vertex:gh,displacementmap_pars_vertex:vh,displacementmap_vertex:_h,emissivemap_fragment:Mh,emissivemap_pars_fragment:xh,colorspace_fragment:Sh,colorspace_pars_fragment:yh,envmap_fragment:Eh,envmap_common_pars_fragment:bh,envmap_pars_fragment:Th,envmap_pars_vertex:wh,envmap_physical_pars_fragment:Fh,envmap_vertex:Ah,fog_vertex:Ch,fog_pars_vertex:Rh,fog_fragment:Ph,fog_pars_fragment:Lh,gradientmap_pars_fragment:Dh,lightmap_pars_fragment:Ih,lights_lambert_fragment:Uh,lights_lambert_pars_fragment:Nh,lights_pars_begin:Oh,lights_toon_fragment:Bh,lights_toon_pars_fragment:zh,lights_phong_fragment:kh,lights_phong_pars_fragment:Gh,lights_physical_fragment:Hh,lights_physical_pars_fragment:Vh,lights_fragment_begin:Wh,lights_fragment_maps:Xh,lights_fragment_end:qh,logdepthbuf_fragment:Yh,logdepthbuf_pars_fragment:Zh,logdepthbuf_pars_vertex:Kh,logdepthbuf_vertex:$h,map_fragment:Jh,map_pars_fragment:jh,map_particle_fragment:Qh,map_particle_pars_fragment:tu,metalnessmap_fragment:eu,metalnessmap_pars_fragment:iu,morphinstance_vertex:nu,morphcolor_vertex:su,morphnormal_vertex:ru,morphtarget_pars_vertex:au,morphtarget_vertex:ou,normal_fragment_begin:lu,normal_fragment_maps:cu,normal_pars_fragment:hu,normal_pars_vertex:uu,normal_vertex:du,normalmap_pars_fragment:fu,clearcoat_normal_fragment_begin:pu,clearcoat_normal_fragment_maps:mu,clearcoat_pars_fragment:gu,iridescence_pars_fragment:vu,opaque_fragment:_u,packing:Mu,premultiplied_alpha_fragment:xu,project_vertex:Su,dithering_fragment:yu,dithering_pars_fragment:Eu,roughnessmap_fragment:bu,roughnessmap_pars_fragment:Tu,shadowmap_pars_fragment:wu,shadowmap_pars_vertex:Au,shadowmap_vertex:Cu,shadowmask_pars_fragment:Ru,skinbase_vertex:Pu,skinning_pars_vertex:Lu,skinning_vertex:Du,skinnormal_vertex:Iu,specularmap_fragment:Uu,specularmap_pars_fragment:Nu,tonemapping_fragment:Ou,tonemapping_pars_fragment:Fu,transmission_fragment:Bu,transmission_pars_fragment:zu,uv_pars_fragment:ku,uv_pars_vertex:Gu,uv_vertex:Hu,worldpos_vertex:Vu,background_vert:Wu,background_frag:Xu,backgroundCube_vert:qu,backgroundCube_frag:Yu,cube_vert:Zu,cube_frag:Ku,depth_vert:$u,depth_frag:Ju,distanceRGBA_vert:ju,distanceRGBA_frag:Qu,equirect_vert:td,equirect_frag:ed,linedashed_vert:id,linedashed_frag:nd,meshbasic_vert:sd,meshbasic_frag:rd,meshlambert_vert:ad,meshlambert_frag:od,meshmatcap_vert:ld,meshmatcap_frag:cd,meshnormal_vert:hd,meshnormal_frag:ud,meshphong_vert:dd,meshphong_frag:fd,meshphysical_vert:pd,meshphysical_frag:md,meshtoon_vert:gd,meshtoon_frag:vd,points_vert:_d,points_frag:Md,shadow_vert:xd,shadow_frag:Sd,sprite_vert:yd,sprite_frag:Ed},st={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},Ye={basic:{uniforms:Te([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:Te([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new kt(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:Te([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:Te([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:Te([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new kt(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:Te([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:Te([st.points,st.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:Te([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:Te([st.common,st.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:Te([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:Te([st.sprite,st.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:Te([st.common,st.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:Te([st.lights,st.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};Ye.physical={uniforms:Te([Ye.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};const rs={r:0,b:0,g:0},Pi=new Je,bd=new ae;function Td(s,t,e,i,n,r,a){const o=new kt(0);let l=r===!0?0:1,c,h,u=null,p=0,f=null;function g(E){let b=E.isScene===!0?E.background:null;return b&&b.isTexture&&(b=(E.backgroundBlurriness>0?e:t).get(b)),b}function v(E){let b=!1;const S=g(E);S===null?d(o,l):S&&S.isColor&&(d(S,1),b=!0);const O=s.xr.getEnvironmentBlendMode();O==="additive"?i.buffers.color.setClear(0,0,0,1,a):O==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(E,b){const S=g(b);S&&(S.isCubeTexture||S.mapping===Ss)?(h===void 0&&(h=new Y(new vt(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:fn(Ye.backgroundCube.uniforms),vertexShader:Ye.backgroundCube.vertexShader,fragmentShader:Ye.backgroundCube.fragmentShader,side:Ce,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Pi.copy(b.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bd.makeRotationFromEuler(Pi)),h.material.toneMapped=qt.getTransfer(S.colorSpace)!==Qt,(u!==S||p!==S.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,p=S.version,f=s.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Y(new Ze(2,2),new bi({name:"BackgroundMaterial",uniforms:fn(Ye.background.uniforms),vertexShader:Ye.background.vertexShader,fragmentShader:Ye.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=qt.getTransfer(S.colorSpace)!==Qt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||p!==S.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=S,p=S.version,f=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function d(E,b){E.getRGB(rs,Zo(s)),i.buffers.color.setClear(rs.r,rs.g,rs.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(E,b=1){o.set(E),l=b,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,d(o,l)},render:v,addToRenderList:m}}function wd(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=p(null);let r=n,a=!1;function o(x,R,G,B,X){let K=!1;const W=u(B,G,R);r!==W&&(r=W,c(r.object)),K=f(x,B,G,X),K&&g(x,B,G,X),X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,S(x,R,G,B),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return s.createVertexArray()}function c(x){return s.bindVertexArray(x)}function h(x){return s.deleteVertexArray(x)}function u(x,R,G){const B=G.wireframe===!0;let X=i[x.id];X===void 0&&(X={},i[x.id]=X);let K=X[R.id];K===void 0&&(K={},X[R.id]=K);let W=K[B];return W===void 0&&(W=p(l()),K[B]=W),W}function p(x){const R=[],G=[],B=[];for(let X=0;X<e;X++)R[X]=0,G[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:G,attributeDivisors:B,object:x,attributes:{},index:null}}function f(x,R,G,B){const X=r.attributes,K=R.attributes;let W=0;const j=G.getAttributes();for(const H in j)if(j[H].location>=0){const ht=X[H];let St=K[H];if(St===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(St=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(St=x.instanceColor)),ht===void 0||ht.attribute!==St||St&&ht.data!==St.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function g(x,R,G,B){const X={},K=R.attributes;let W=0;const j=G.getAttributes();for(const H in j)if(j[H].location>=0){let ht=K[H];ht===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(ht=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(ht=x.instanceColor));const St={};St.attribute=ht,ht&&ht.data&&(St.data=ht.data),X[H]=St,W++}r.attributes=X,r.attributesNum=W,r.index=B}function v(){const x=r.newAttributes;for(let R=0,G=x.length;R<G;R++)x[R]=0}function m(x){d(x,0)}function d(x,R){const G=r.newAttributes,B=r.enabledAttributes,X=r.attributeDivisors;G[x]=1,B[x]===0&&(s.enableVertexAttribArray(x),B[x]=1),X[x]!==R&&(s.vertexAttribDivisor(x,R),X[x]=R)}function E(){const x=r.newAttributes,R=r.enabledAttributes;for(let G=0,B=R.length;G<B;G++)R[G]!==x[G]&&(s.disableVertexAttribArray(G),R[G]=0)}function b(x,R,G,B,X,K,W){W===!0?s.vertexAttribIPointer(x,R,G,X,K):s.vertexAttribPointer(x,R,G,B,X,K)}function S(x,R,G,B){v();const X=B.attributes,K=G.getAttributes(),W=R.defaultAttributeValues;for(const j in K){const H=K[j];if(H.location>=0){let nt=X[j];if(nt===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(nt=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(nt=x.instanceColor)),nt!==void 0){const ht=nt.normalized,St=nt.itemSize,Dt=t.get(nt);if(Dt===void 0)continue;const Kt=Dt.buffer,q=Dt.type,et=Dt.bytesPerElement,gt=q===s.INT||q===s.UNSIGNED_INT||nt.gpuType===qr;if(nt.isInterleavedBufferAttribute){const at=nt.data,Ct=at.stride,Lt=nt.offset;if(at.isInstancedInterleavedBuffer){for(let zt=0;zt<H.locationSize;zt++)d(H.location+zt,at.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let zt=0;zt<H.locationSize;zt++)m(H.location+zt);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let zt=0;zt<H.locationSize;zt++)b(H.location+zt,St/H.locationSize,q,ht,Ct*et,(Lt+St/H.locationSize*zt)*et,gt)}else{if(nt.isInstancedBufferAttribute){for(let at=0;at<H.locationSize;at++)d(H.location+at,nt.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let at=0;at<H.locationSize;at++)m(H.location+at);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let at=0;at<H.locationSize;at++)b(H.location+at,St/H.locationSize,q,ht,St*et,St/H.locationSize*at*et,gt)}}else if(W!==void 0){const ht=W[j];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(H.location,ht);break;case 3:s.vertexAttrib3fv(H.location,ht);break;case 4:s.vertexAttrib4fv(H.location,ht);break;default:s.vertexAttrib1fv(H.location,ht)}}}}E()}function O(){D();for(const x in i){const R=i[x];for(const G in R){const B=R[G];for(const X in B)h(B[X].object),delete B[X];delete R[G]}delete i[x]}}function C(x){if(i[x.id]===void 0)return;const R=i[x.id];for(const G in R){const B=R[G];for(const X in B)h(B[X].object),delete B[X];delete R[G]}delete i[x.id]}function A(x){for(const R in i){const G=i[R];if(G[x.id]===void 0)continue;const B=G[x.id];for(const X in B)h(B[X].object),delete B[X];delete G[x.id]}}function D(){y(),a=!0,r!==n&&(r=n,c(r.object))}function y(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:D,resetDefaultState:y,dispose:O,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:E}}function Ad(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,p){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*p[v];e.update(g,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Cd(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(A){return!(A!==We&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const D=A===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ui&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==li&&!D)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),O=g>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:O,maxSamples:C}}function Rd(s){const t=this;let e=null,i=0,n=!1,r=!1;const a=new Di,o=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const f=u.length!==0||p||i!==0||n;return n=p,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=s.get(u);if(!n||g===null||g.length===0||r&&!m)r?h(null):c();else{const E=r?0:i,b=E*4;let S=d.clippingState||null;l.value=S,S=h(g,p,b,f);for(let O=0;O!==b;++O)S[O]=e[O];d.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const d=f+v*4,E=p.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,S=f;b!==v;++b,S+=4)a.copy(u[b]).applyMatrix4(E,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Pd(s){let t=new WeakMap;function e(a,o){return o===fr?a.mapping=cn:o===pr&&(a.mapping=hn),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===fr||o===pr)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Gc(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",n),e(c.texture,a.mapping)}else return null}}return a}function n(a){const o=a.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class jo extends Ko{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const sn=4,Wa=[.125,.215,.35,.446,.526,.582],Ni=20,qs=new jo,Xa=new kt;let Ys=null,Zs=0,Ks=0,$s=!1;const Ii=(1+Math.sqrt(5))/2,en=1/Ii,qa=[new P(-Ii,en,0),new P(Ii,en,0),new P(-en,0,Ii),new P(en,0,Ii),new P(0,Ii,-en),new P(0,Ii,en),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Ya{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Ys=this._renderer.getRenderTarget(),Zs=this._renderer.getActiveCubeFace(),Ks=this._renderer.getActiveMipmapLevel(),$s=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$a(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ka(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ys,Zs,Ks),this._renderer.xr.enabled=$s,t.scissorTest=!1,as(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cn||t.mapping===hn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ys=this._renderer.getRenderTarget(),Zs=this._renderer.getActiveCubeFace(),Ks=this._renderer.getActiveMipmapLevel(),$s=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ke,minFilter:Ke,generateMipmaps:!1,type:Nn,format:We,colorSpace:pn,depthBuffer:!1},n=Za(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Za(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ld(r)),this._blurMaterial=Dd(r,t,e)}return n}_compileMaterial(t){const e=new Y(this._lodPlanes[0],t);this._renderer.compile(e,qs)}_sceneToCubeUV(t,e,i,n){const o=new Oe(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Xa),h.toneMapping=yi,h.autoClear=!1;const f=new ki({name:"PMREM.Background",side:Ce,depthWrite:!1,depthTest:!1}),g=new Y(new vt,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(Xa),v=!0);for(let d=0;d<6;d++){const E=d%3;E===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):E===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));const b=this._cubeSize;as(n,E*b,d>2?b:0,b,b),h.setRenderTarget(n),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===cn||t.mapping===hn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=$a()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ka());const r=n?this._cubemapMaterial:this._equirectMaterial,a=new Y(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;as(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,qs)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let r=1;r<n;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=qa[(n-r-1)%qa.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,n,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Y(this._lodPlanes[n],c),p=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ni-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ni;m>Ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ni}`);const d=[];let E=0;for(let A=0;A<Ni;++A){const D=A/v,y=Math.exp(-D*D/2);d.push(y),A===0?E+=y:A<m&&(E+=2*y)}for(let A=0;A<d.length;A++)d[A]=d[A]/E;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:b}=this;p.dTheta.value=g,p.mipInt.value=b-i;const S=this._sizeLods[n],O=3*S*(n>b-sn?n-b+sn:0),C=4*(this._cubeSize-S);as(e,O,C,3*S,2*S),l.setRenderTarget(e),l.render(u,qs)}}function Ld(s){const t=[],e=[],i=[];let n=s;const r=s-sn+1+Wa.length;for(let a=0;a<r;a++){const o=Math.pow(2,n);e.push(o);let l=1/o;a>s-sn?l=Wa[a-s+sn-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,d=1,E=new Float32Array(v*g*f),b=new Float32Array(m*g*f),S=new Float32Array(d*g*f);for(let C=0;C<f;C++){const A=C%3*2/3-1,D=C>2?0:-1,y=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];E.set(y,v*g*C),b.set(p,m*g*C);const x=[C,C,C,C,C,C];S.set(x,d*g*C)}const O=new Fe;O.setAttribute("position",new $e(E,v)),O.setAttribute("uv",new $e(b,m)),O.setAttribute("faceIndex",new $e(S,d)),t.push(O),n>sn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Za(s,t,e){const i=new zi(s,t,e);return i.texture.mapping=Ss,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function as(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Dd(s,t,e){const i=new Float32Array(Ni),n=new P(0,1,0);return new bi({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:ea(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Ka(){return new bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ea(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function $a(){return new bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function ea(){return`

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
	`}function Id(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===fr||l===pr,h=l===cn||l===hn;if(c||h){let u=t.get(o);const p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Ya(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new Ya(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function n(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Ud(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&wn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Nd(s,t,e,i){const n={},r=new WeakMap;function a(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);for(const g in p.morphAttributes){const v=p.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)t.remove(v[m])}p.removeEventListener("dispose",a),delete n[p.id];const f=r.get(p);f&&(t.remove(f),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(u,p){return n[p.id]===!0||(p.addEventListener("dispose",a),n[p.id]=!0,e.memory.geometries++),p}function l(u){const p=u.attributes;for(const g in p)t.update(p[g],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let m=0,d=v.length;m<d;m++)t.update(v[m],s.ARRAY_BUFFER)}}function c(u){const p=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const E=f.array;v=f.version;for(let b=0,S=E.length;b<S;b+=3){const O=E[b+0],C=E[b+1],A=E[b+2];p.push(O,C,C,A,A,O)}}else if(g!==void 0){const E=g.array;v=g.version;for(let b=0,S=E.length/3-1;b<S;b+=3){const O=b+0,C=b+1,A=b+2;p.push(O,C,C,A,A,O)}}else return;const m=new(Go(p)?Yo:qo)(p,1);m.version=v;const d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){const p=r.get(u);if(p){const f=u.index;f!==null&&p.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Od(s,t,e){let i;function n(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){s.drawElements(i,f,r,p*a),e.update(f,i,1)}function c(p,f,g){g!==0&&(s.drawElementsInstanced(i,f,r,p*a,g),e.update(f,i,g))}function h(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];e.update(m,i,1)}function u(p,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/a,f[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,p,0,v,0,g);let d=0;for(let E=0;E<g;E++)d+=f[E]*v[E];e.update(d,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Fd(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Bd(s,t,e){const i=new WeakMap,n=new le;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let p=i.get(o);if(p===void 0||p.count!==u){let x=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",x)};var f=x;p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),v===!0&&(S=2),m===!0&&(S=3);let O=o.attributes.position.count*S,C=1;O>t.maxTextureSize&&(C=Math.ceil(O/t.maxTextureSize),O=t.maxTextureSize);const A=new Float32Array(O*C*4*u),D=new Vo(A,O,C,u);D.type=li,D.needsUpdate=!0;const y=S*4;for(let R=0;R<u;R++){const G=d[R],B=E[R],X=b[R],K=O*C*4*R;for(let W=0;W<G.count;W++){const j=W*y;g===!0&&(n.fromBufferAttribute(G,W),A[K+j+0]=n.x,A[K+j+1]=n.y,A[K+j+2]=n.z,A[K+j+3]=0),v===!0&&(n.fromBufferAttribute(B,W),A[K+j+4]=n.x,A[K+j+5]=n.y,A[K+j+6]=n.z,A[K+j+7]=0),m===!0&&(n.fromBufferAttribute(X,W),A[K+j+8]=n.x,A[K+j+9]=n.y,A[K+j+10]=n.z,A[K+j+11]=X.itemSize===4?n.w:1)}}p={count:u,texture:D,size:new mt(O,C)},i.set(o,p),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function zd(s,t,e,i){let n=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;n.get(p)!==c&&(p.update(),n.set(p,c))}return u}function a(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Qo extends we{constructor(t,e,i,n,r,a,o,l,c,h=an){if(h!==an&&h!==dn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===an&&(i=Bi),i===void 0&&h===dn&&(i=un),super(null,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Xe,this.minFilter=l!==void 0?l:Xe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const tl=new we,Ja=new Qo(1,1),el=new Vo,il=new bc,nl=new $o,ja=[],Qa=[],to=new Float32Array(16),eo=new Float32Array(9),io=new Float32Array(4);function vn(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let r=ja[n];if(r===void 0&&(r=new Float32Array(n),ja[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function fe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function pe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Es(s,t){let e=Qa[t];e===void 0&&(e=new Int32Array(t),Qa[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function kd(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Gd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;s.uniform2fv(this.addr,t),pe(e,t)}}function Hd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fe(e,t))return;s.uniform3fv(this.addr,t),pe(e,t)}}function Vd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;s.uniform4fv(this.addr,t),pe(e,t)}}function Wd(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(fe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,i))return;io.set(i),s.uniformMatrix2fv(this.addr,!1,io),pe(e,i)}}function Xd(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(fe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,i))return;eo.set(i),s.uniformMatrix3fv(this.addr,!1,eo),pe(e,i)}}function qd(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(fe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,i))return;to.set(i),s.uniformMatrix4fv(this.addr,!1,to),pe(e,i)}}function Yd(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Zd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;s.uniform2iv(this.addr,t),pe(e,t)}}function Kd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fe(e,t))return;s.uniform3iv(this.addr,t),pe(e,t)}}function $d(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;s.uniform4iv(this.addr,t),pe(e,t)}}function Jd(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function jd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;s.uniform2uiv(this.addr,t),pe(e,t)}}function Qd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fe(e,t))return;s.uniform3uiv(this.addr,t),pe(e,t)}}function tf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;s.uniform4uiv(this.addr,t),pe(e,t)}}function ef(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Ja.compareFunction=ko,r=Ja):r=tl,e.setTexture2D(t||r,n)}function nf(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||il,n)}function sf(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||nl,n)}function rf(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||el,n)}function af(s){switch(s){case 5126:return kd;case 35664:return Gd;case 35665:return Hd;case 35666:return Vd;case 35674:return Wd;case 35675:return Xd;case 35676:return qd;case 5124:case 35670:return Yd;case 35667:case 35671:return Zd;case 35668:case 35672:return Kd;case 35669:case 35673:return $d;case 5125:return Jd;case 36294:return jd;case 36295:return Qd;case 36296:return tf;case 35678:case 36198:case 36298:case 36306:case 35682:return ef;case 35679:case 36299:case 36307:return nf;case 35680:case 36300:case 36308:case 36293:return sf;case 36289:case 36303:case 36311:case 36292:return rf}}function of(s,t){s.uniform1fv(this.addr,t)}function lf(s,t){const e=vn(t,this.size,2);s.uniform2fv(this.addr,e)}function cf(s,t){const e=vn(t,this.size,3);s.uniform3fv(this.addr,e)}function hf(s,t){const e=vn(t,this.size,4);s.uniform4fv(this.addr,e)}function uf(s,t){const e=vn(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function df(s,t){const e=vn(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ff(s,t){const e=vn(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function pf(s,t){s.uniform1iv(this.addr,t)}function mf(s,t){s.uniform2iv(this.addr,t)}function gf(s,t){s.uniform3iv(this.addr,t)}function vf(s,t){s.uniform4iv(this.addr,t)}function _f(s,t){s.uniform1uiv(this.addr,t)}function Mf(s,t){s.uniform2uiv(this.addr,t)}function xf(s,t){s.uniform3uiv(this.addr,t)}function Sf(s,t){s.uniform4uiv(this.addr,t)}function yf(s,t,e){const i=this.cache,n=t.length,r=Es(e,n);fe(i,r)||(s.uniform1iv(this.addr,r),pe(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||tl,r[a])}function Ef(s,t,e){const i=this.cache,n=t.length,r=Es(e,n);fe(i,r)||(s.uniform1iv(this.addr,r),pe(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||il,r[a])}function bf(s,t,e){const i=this.cache,n=t.length,r=Es(e,n);fe(i,r)||(s.uniform1iv(this.addr,r),pe(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||nl,r[a])}function Tf(s,t,e){const i=this.cache,n=t.length,r=Es(e,n);fe(i,r)||(s.uniform1iv(this.addr,r),pe(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||el,r[a])}function wf(s){switch(s){case 5126:return of;case 35664:return lf;case 35665:return cf;case 35666:return hf;case 35674:return uf;case 35675:return df;case 35676:return ff;case 5124:case 35670:return pf;case 35667:case 35671:return mf;case 35668:case 35672:return gf;case 35669:case 35673:return vf;case 5125:return _f;case 36294:return Mf;case 36295:return xf;case 36296:return Sf;case 35678:case 36198:case 36298:case 36306:case 35682:return yf;case 35679:case 36299:case 36307:return Ef;case 35680:case 36300:case 36308:case 36293:return bf;case 36289:case 36303:case 36311:case 36292:return Tf}}class Af{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=af(e.type)}}class Cf{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wf(e.type)}}class Rf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(t,e[o.id],i)}}}const Js=/(\w+)(\])?(\[|\.)?/g;function no(s,t){s.seq.push(t),s.map[t.id]=t}function Pf(s,t,e){const i=s.name,n=i.length;for(Js.lastIndex=0;;){const r=Js.exec(i),a=Js.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){no(e,c===void 0?new Af(o,s,t):new Cf(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Rf(o),no(e,u)),e=u}}}class gs{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const r=t.getActiveUniform(e,n),a=t.getUniformLocation(e,r.name);Pf(r,a,this)}}setValue(t,e,i,n){const r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,r=t.length;n!==r;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function so(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const Lf=37297;let Df=0;function If(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const ro=new Nt;function Uf(s){qt._getMatrix(ro,qt.workingColorSpace,s);const t=`mat3( ${ro.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(s)){case ys:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ao(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const r=/ERROR: 0:(\d+)/.exec(n);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+If(s.getShaderSource(t),a)}else return n}function Nf(s,t){const e=Uf(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Of(s,t){let e;switch(t){case Ol:e="Linear";break;case Fl:e="Reinhard";break;case Bl:e="Cineon";break;case Ao:e="ACESFilmic";break;case kl:e="AgX";break;case Gl:e="Neutral";break;case zl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const os=new P;function Ff(){qt.getLuminanceCoefficients(os);const s=os.x.toFixed(4),t=os.y.toFixed(4),e=os.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bf(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(An).join(`
`)}function zf(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function kf(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(t,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function An(s){return s!==""}function oo(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lo(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Gf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hr(s){return s.replace(Gf,Vf)}const Hf=new Map;function Vf(s,t){let e=Ft[t];if(e===void 0){const i=Hf.get(t);if(i!==void 0)e=Ft[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Hr(e)}const Wf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function co(s){return s.replace(Wf,Xf)}function Xf(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function ho(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function qf(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===bo?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===To?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function Yf(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case cn:case hn:t="ENVMAP_TYPE_CUBE";break;case Ss:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zf(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case hn:t="ENVMAP_MODE_REFRACTION";break}return t}function Kf(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case wo:t="ENVMAP_BLENDING_MULTIPLY";break;case Ul:t="ENVMAP_BLENDING_MIX";break;case Nl:t="ENVMAP_BLENDING_ADD";break}return t}function $f(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Jf(s,t,e,i){const n=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=qf(e),c=Yf(e),h=Zf(e),u=Kf(e),p=$f(e),f=Bf(e),g=zf(r),v=n.createProgram();let m,d,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(An).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(An).join(`
`),d.length>0&&(d+=`
`)):(m=[ho(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(An).join(`
`),d=[ho(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?Ft.tonemapping_pars_fragment:"",e.toneMapping!==yi?Of("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,Nf("linearToOutputTexel",e.outputColorSpace),Ff(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(An).join(`
`)),a=Hr(a),a=oo(a,e),a=lo(a,e),o=Hr(o),o=oo(o,e),o=lo(o,e),a=co(a),o=co(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===ya?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ya?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const b=E+m+a,S=E+d+o,O=so(n,n.VERTEX_SHADER,b),C=so(n,n.FRAGMENT_SHADER,S);n.attachShader(v,O),n.attachShader(v,C),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function A(R){if(s.debug.checkShaderErrors){const G=n.getProgramInfoLog(v).trim(),B=n.getShaderInfoLog(O).trim(),X=n.getShaderInfoLog(C).trim();let K=!0,W=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,O,C);else{const j=ao(n,O,"vertex"),H=ao(n,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+j+`
`+H)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(B===""||X==="")&&(W=!1);W&&(R.diagnostics={runnable:K,programLog:G,vertexShader:{log:B,prefix:m},fragmentShader:{log:X,prefix:d}})}n.deleteShader(O),n.deleteShader(C),D=new gs(n,v),y=kf(n,v)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=n.getProgramParameter(v,Lf)),x},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Df++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=O,this.fragmentShader=C,this}let jf=0;class Qf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new tp(t),e.set(t,i)),i}}class tp{constructor(t){this.id=jf++,this.code=t,this.usedTimes=0}}function ep(s,t,e,i,n,r,a){const o=new Wo,l=new Qf,c=new Set,h=[],u=n.logarithmicDepthBuffer,p=n.vertexTextures;let f=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,x,R,G,B){const X=G.fog,K=B.geometry,W=y.isMeshStandardMaterial?G.environment:null,j=(y.isMeshStandardMaterial?e:t).get(y.envMap||W),H=j&&j.mapping===Ss?j.image.height:null,nt=g[y.type];y.precision!==null&&(f=n.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const ht=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,St=ht!==void 0?ht.length:0;let Dt=0;K.morphAttributes.position!==void 0&&(Dt=1),K.morphAttributes.normal!==void 0&&(Dt=2),K.morphAttributes.color!==void 0&&(Dt=3);let Kt,q,et,gt;if(nt){const jt=Ye[nt];Kt=jt.vertexShader,q=jt.fragmentShader}else Kt=y.vertexShader,q=y.fragmentShader,l.update(y),et=l.getVertexShaderID(y),gt=l.getFragmentShaderID(y);const at=s.getRenderTarget(),Ct=s.state.buffers.depth.getReversed(),Lt=B.isInstancedMesh===!0,zt=B.isBatchedMesh===!0,re=!!y.map,Wt=!!y.matcap,he=!!j,N=!!y.aoMap,De=!!y.lightMap,Gt=!!y.bumpMap,Ht=!!y.normalMap,wt=!!y.displacementMap,ie=!!y.emissiveMap,bt=!!y.metalnessMap,T=!!y.roughnessMap,_=y.anisotropy>0,F=y.clearcoat>0,$=y.dispersion>0,Q=y.iridescence>0,Z=y.sheen>0,yt=y.transmission>0,ot=_&&!!y.anisotropyMap,dt=F&&!!y.clearcoatMap,Xt=F&&!!y.clearcoatNormalMap,tt=F&&!!y.clearcoatRoughnessMap,ft=Q&&!!y.iridescenceMap,At=Q&&!!y.iridescenceThicknessMap,Rt=Z&&!!y.sheenColorMap,pt=Z&&!!y.sheenRoughnessMap,Vt=!!y.specularMap,Ot=!!y.specularColorMap,te=!!y.specularIntensityMap,L=yt&&!!y.transmissionMap,rt=yt&&!!y.thicknessMap,V=!!y.gradientMap,J=!!y.alphaMap,ut=y.alphaTest>0,lt=!!y.alphaHash,It=!!y.extensions;let oe=yi;y.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(oe=s.toneMapping);const xe={shaderID:nt,shaderType:y.type,shaderName:y.name,vertexShader:Kt,fragmentShader:q,defines:y.defines,customVertexShaderID:et,customFragmentShaderID:gt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:zt,batchingColor:zt&&B._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&B.instanceColor!==null,instancingMorph:Lt&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:at===null?s.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:pn,alphaToCoverage:!!y.alphaToCoverage,map:re,matcap:Wt,envMap:he,envMapMode:he&&j.mapping,envMapCubeUVHeight:H,aoMap:N,lightMap:De,bumpMap:Gt,normalMap:Ht,displacementMap:p&&wt,emissiveMap:ie,normalMapObjectSpace:Ht&&y.normalMapType===Xl,normalMapTangentSpace:Ht&&y.normalMapType===zo,metalnessMap:bt,roughnessMap:T,anisotropy:_,anisotropyMap:ot,clearcoat:F,clearcoatMap:dt,clearcoatNormalMap:Xt,clearcoatRoughnessMap:tt,dispersion:$,iridescence:Q,iridescenceMap:ft,iridescenceThicknessMap:At,sheen:Z,sheenColorMap:Rt,sheenRoughnessMap:pt,specularMap:Vt,specularColorMap:Ot,specularIntensityMap:te,transmission:yt,transmissionMap:L,thicknessMap:rt,gradientMap:V,opaque:y.transparent===!1&&y.blending===rn&&y.alphaToCoverage===!1,alphaMap:J,alphaTest:ut,alphaHash:lt,combine:y.combine,mapUv:re&&v(y.map.channel),aoMapUv:N&&v(y.aoMap.channel),lightMapUv:De&&v(y.lightMap.channel),bumpMapUv:Gt&&v(y.bumpMap.channel),normalMapUv:Ht&&v(y.normalMap.channel),displacementMapUv:wt&&v(y.displacementMap.channel),emissiveMapUv:ie&&v(y.emissiveMap.channel),metalnessMapUv:bt&&v(y.metalnessMap.channel),roughnessMapUv:T&&v(y.roughnessMap.channel),anisotropyMapUv:ot&&v(y.anisotropyMap.channel),clearcoatMapUv:dt&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:At&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:pt&&v(y.sheenRoughnessMap.channel),specularMapUv:Vt&&v(y.specularMap.channel),specularColorMapUv:Ot&&v(y.specularColorMap.channel),specularIntensityMapUv:te&&v(y.specularIntensityMap.channel),transmissionMapUv:L&&v(y.transmissionMap.channel),thicknessMapUv:rt&&v(y.thicknessMap.channel),alphaMapUv:J&&v(y.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ht||_),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!K.attributes.uv&&(re||J),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:B.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Dt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:oe,decodeVideoTexture:re&&y.map.isVideoTexture===!0&&qt.getTransfer(y.map.colorSpace)===Qt,decodeVideoTextureEmissive:ie&&y.emissiveMap.isVideoTexture===!0&&qt.getTransfer(y.emissiveMap.colorSpace)===Qt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===oi,flipSided:y.side===Ce,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:It&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&y.extensions.multiDraw===!0||zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function d(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)x.push(R),x.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(E(x,y),b(x,y),x.push(s.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function E(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function b(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)}function S(y){const x=g[y.type];let R;if(x){const G=Ye[x];R=Fc.clone(G.uniforms)}else R=y.uniforms;return R}function O(y,x){let R;for(let G=0,B=h.length;G<B;G++){const X=h[G];if(X.cacheKey===x){R=X,++R.usedTimes;break}}return R===void 0&&(R=new Jf(s,x,y,r),h.push(R)),R}function C(y){if(--y.usedTimes===0){const x=h.indexOf(y);h[x]=h[h.length-1],h.pop(),y.destroy()}}function A(y){l.remove(y)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:O,releaseProgram:C,releaseShaderCache:A,programs:h,dispose:D}}function ip(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function np(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function uo(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function fo(){const s=[];let t=0;const e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u,p,f,g,v,m){let d=s[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),t++,d}function o(u,p,f,g,v,m){const d=a(u,p,f,g,v,m);f.transmission>0?i.push(d):f.transparent===!0?n.push(d):e.push(d)}function l(u,p,f,g,v,m){const d=a(u,p,f,g,v,m);f.transmission>0?i.unshift(d):f.transparent===!0?n.unshift(d):e.unshift(d)}function c(u,p){e.length>1&&e.sort(u||np),i.length>1&&i.sort(p||uo),n.length>1&&n.sort(p||uo)}function h(){for(let u=t,p=s.length;u<p;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:h,sort:c}}function sp(){let s=new WeakMap;function t(i,n){const r=s.get(i);let a;return r===void 0?(a=new fo,s.set(i,[a])):n>=r.length?(a=new fo,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function rp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new kt};break;case"SpotLight":e={position:new P,direction:new P,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function ap(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let op=0;function lp(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function cp(s){const t=new rp,e=ap(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);const n=new P,r=new ae,a=new ae;function o(c){let h=0,u=0,p=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,g=0,v=0,m=0,d=0,E=0,b=0,S=0,O=0,C=0,A=0;c.sort(lp);for(let y=0,x=c.length;y<x;y++){const R=c[y],G=R.color,B=R.intensity,X=R.distance,K=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=G.r*B,u+=G.g*B,p+=G.b*B;else if(R.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(R.sh.coefficients[W],B);A++}else if(R.isDirectionalLight){const W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const j=R.shadow,H=e.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=K,i.directionalShadowMatrix[f]=R.shadow.matrix,E++}i.directional[f]=W,f++}else if(R.isSpotLight){const W=t.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(G).multiplyScalar(B),W.distance=X,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,i.spot[v]=W;const j=R.shadow;if(R.map&&(i.spotLightMap[O]=R.map,O++,j.updateMatrices(R),R.castShadow&&C++),i.spotLightMatrix[v]=j.matrix,R.castShadow){const H=e.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=K,S++}v++}else if(R.isRectAreaLight){const W=t.get(R);W.color.copy(G).multiplyScalar(B),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=W,m++}else if(R.isPointLight){const W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){const j=R.shadow,H=e.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=R.shadow.matrix,b++}i.point[g]=W,g++}else if(R.isHemisphereLight){const W=t.get(R);W.skyColor.copy(R.color).multiplyScalar(B),W.groundColor.copy(R.groundColor).multiplyScalar(B),i.hemi[d]=W,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=st.LTC_FLOAT_1,i.rectAreaLTC2=st.LTC_FLOAT_2):(i.rectAreaLTC1=st.LTC_HALF_1,i.rectAreaLTC2=st.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;const D=i.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==d||D.numDirectionalShadows!==E||D.numPointShadows!==b||D.numSpotShadows!==S||D.numSpotMaps!==O||D.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=S+O-C,i.spotLightMap.length=O,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,D.directionalLength=f,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=d,D.numDirectionalShadows=E,D.numPointShadows=b,D.numSpotShadows=S,D.numSpotMaps=O,D.numLightProbes=A,i.version=op++)}function l(c,h){let u=0,p=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let d=0,E=c.length;d<E;d++){const b=c[d];if(b.isDirectionalLight){const S=i.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),u++}else if(b.isSpotLight){const S=i.spot[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const S=i.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){const S=i.hemi[v];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function po(s){const t=new cp(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function hp(s){let t=new WeakMap;function e(n,r=0){const a=t.get(n);let o;return a===void 0?(o=new po(s),t.set(n,[o])):r>=a.length?(o=new po(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class up extends Bn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Vl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class dp extends Bn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const fp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pp=`uniform sampler2D shadow_pass;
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
}`;function mp(s,t,e){let i=new ta;const n=new mt,r=new mt,a=new le,o=new up({depthPacking:Wl}),l=new dp,c={},h=e.maxTextureSize,u={[Ei]:Ce,[Ce]:Ei,[oi]:oi},p=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:fp,fragmentShader:pp}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const g=new Fe;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Y(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bo;let d=this.type;this.render=function(C,A,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const y=s.getRenderTarget(),x=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),G=s.state;G.setBlending(Si),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const B=d!==ai&&this.type===ai,X=d===ai&&this.type!==ai;for(let K=0,W=C.length;K<W;K++){const j=C[K],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);const nt=H.getFrameExtents();if(n.multiply(nt),r.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/nt.x),n.x=r.x*nt.x,H.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/nt.y),n.y=r.y*nt.y,H.mapSize.y=r.y)),H.map===null||B===!0||X===!0){const St=this.type!==ai?{minFilter:Xe,magFilter:Xe}:{};H.map!==null&&H.map.dispose(),H.map=new zi(n.x,n.y,St),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const ht=H.getViewportCount();for(let St=0;St<ht;St++){const Dt=H.getViewport(St);a.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),G.viewport(a),H.updateMatrices(j,St),i=H.getFrustum(),S(A,D,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===ai&&E(H,D),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(y,x,R)};function E(C,A){const D=t.update(v);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new zi(n.x,n.y)),p.uniforms.shadow_pass.value=C.map.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(A,null,D,p,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(A,null,D,f,v,null)}function b(C,A,D,y){let x=null;const R=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)x=R;else if(x=D.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const G=x.uuid,B=A.uuid;let X=c[G];X===void 0&&(X={},c[G]=X);let K=X[B];K===void 0&&(K=x.clone(),X[B]=K,A.addEventListener("dispose",O)),x=K}if(x.visible=A.visible,x.wireframe=A.wireframe,y===ai?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:u[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,D.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const G=s.properties.get(x);G.light=D}return x}function S(C,A,D,y,x){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&x===ai)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);const B=t.update(C),X=C.material;if(Array.isArray(X)){const K=B.groups;for(let W=0,j=K.length;W<j;W++){const H=K[W],nt=X[H.materialIndex];if(nt&&nt.visible){const ht=b(C,nt,y,x);C.onBeforeShadow(s,C,A,D,B,ht,H),s.renderBufferDirect(D,null,B,ht,C,H),C.onAfterShadow(s,C,A,D,B,ht,H)}}}else if(X.visible){const K=b(C,X,y,x);C.onBeforeShadow(s,C,A,D,B,K,null),s.renderBufferDirect(D,null,B,K,C,null),C.onAfterShadow(s,C,A,D,B,K,null)}}const G=C.children;for(let B=0,X=G.length;B<X;B++)S(G[B],A,D,y,x)}function O(C){C.target.removeEventListener("dispose",O);for(const D in c){const y=c[D],x=C.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}const gp={[ar]:or,[lr]:ur,[cr]:dr,[ln]:hr,[or]:ar,[ur]:lr,[dr]:cr,[hr]:ln};function vp(s,t){function e(){let L=!1;const rt=new le;let V=null;const J=new le(0,0,0,0);return{setMask:function(ut){V!==ut&&!L&&(s.colorMask(ut,ut,ut,ut),V=ut)},setLocked:function(ut){L=ut},setClear:function(ut,lt,It,oe,xe){xe===!0&&(ut*=oe,lt*=oe,It*=oe),rt.set(ut,lt,It,oe),J.equals(rt)===!1&&(s.clearColor(ut,lt,It,oe),J.copy(rt))},reset:function(){L=!1,V=null,J.set(-1,0,0,0)}}}function i(){let L=!1,rt=!1,V=null,J=null,ut=null;return{setReversed:function(lt){if(rt!==lt){const It=t.get("EXT_clip_control");rt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);const oe=ut;ut=null,this.setClear(oe)}rt=lt},getReversed:function(){return rt},setTest:function(lt){lt?at(s.DEPTH_TEST):Ct(s.DEPTH_TEST)},setMask:function(lt){V!==lt&&!L&&(s.depthMask(lt),V=lt)},setFunc:function(lt){if(rt&&(lt=gp[lt]),J!==lt){switch(lt){case ar:s.depthFunc(s.NEVER);break;case or:s.depthFunc(s.ALWAYS);break;case lr:s.depthFunc(s.LESS);break;case ln:s.depthFunc(s.LEQUAL);break;case cr:s.depthFunc(s.EQUAL);break;case hr:s.depthFunc(s.GEQUAL);break;case ur:s.depthFunc(s.GREATER);break;case dr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=lt}},setLocked:function(lt){L=lt},setClear:function(lt){ut!==lt&&(rt&&(lt=1-lt),s.clearDepth(lt),ut=lt)},reset:function(){L=!1,V=null,J=null,ut=null,rt=!1}}}function n(){let L=!1,rt=null,V=null,J=null,ut=null,lt=null,It=null,oe=null,xe=null;return{setTest:function(jt){L||(jt?at(s.STENCIL_TEST):Ct(s.STENCIL_TEST))},setMask:function(jt){rt!==jt&&!L&&(s.stencilMask(jt),rt=jt)},setFunc:function(jt,Be,Qe){(V!==jt||J!==Be||ut!==Qe)&&(s.stencilFunc(jt,Be,Qe),V=jt,J=Be,ut=Qe)},setOp:function(jt,Be,Qe){(lt!==jt||It!==Be||oe!==Qe)&&(s.stencilOp(jt,Be,Qe),lt=jt,It=Be,oe=Qe)},setLocked:function(jt){L=jt},setClear:function(jt){xe!==jt&&(s.clearStencil(jt),xe=jt)},reset:function(){L=!1,rt=null,V=null,J=null,ut=null,lt=null,It=null,oe=null,xe=null}}}const r=new e,a=new i,o=new n,l=new WeakMap,c=new WeakMap;let h={},u={},p=new WeakMap,f=[],g=null,v=!1,m=null,d=null,E=null,b=null,S=null,O=null,C=null,A=new kt(0,0,0),D=0,y=!1,x=null,R=null,G=null,B=null,X=null;const K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,j=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=j>=2);let nt=null,ht={};const St=s.getParameter(s.SCISSOR_BOX),Dt=s.getParameter(s.VIEWPORT),Kt=new le().fromArray(St),q=new le().fromArray(Dt);function et(L,rt,V,J){const ut=new Uint8Array(4),lt=s.createTexture();s.bindTexture(L,lt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let It=0;It<V;It++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(rt,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(rt+It,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return lt}const gt={};gt[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),gt[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),gt[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(s.DEPTH_TEST),a.setFunc(ln),Gt(!1),Ht(ga),at(s.CULL_FACE),N(Si);function at(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Ct(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Lt(L,rt){return u[L]!==rt?(s.bindFramebuffer(L,rt),u[L]=rt,L===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=rt),L===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=rt),!0):!1}function zt(L,rt){let V=f,J=!1;if(L){V=p.get(rt),V===void 0&&(V=[],p.set(rt,V));const ut=L.textures;if(V.length!==ut.length||V[0]!==s.COLOR_ATTACHMENT0){for(let lt=0,It=ut.length;lt<It;lt++)V[lt]=s.COLOR_ATTACHMENT0+lt;V.length=ut.length,J=!0}}else V[0]!==s.BACK&&(V[0]=s.BACK,J=!0);J&&s.drawBuffers(V)}function re(L){return g!==L?(s.useProgram(L),g=L,!0):!1}const Wt={[Ui]:s.FUNC_ADD,[vl]:s.FUNC_SUBTRACT,[_l]:s.FUNC_REVERSE_SUBTRACT};Wt[Ml]=s.MIN,Wt[xl]=s.MAX;const he={[Sl]:s.ZERO,[yl]:s.ONE,[El]:s.SRC_COLOR,[sr]:s.SRC_ALPHA,[Rl]:s.SRC_ALPHA_SATURATE,[Al]:s.DST_COLOR,[Tl]:s.DST_ALPHA,[bl]:s.ONE_MINUS_SRC_COLOR,[rr]:s.ONE_MINUS_SRC_ALPHA,[Cl]:s.ONE_MINUS_DST_COLOR,[wl]:s.ONE_MINUS_DST_ALPHA,[Pl]:s.CONSTANT_COLOR,[Ll]:s.ONE_MINUS_CONSTANT_COLOR,[Dl]:s.CONSTANT_ALPHA,[Il]:s.ONE_MINUS_CONSTANT_ALPHA};function N(L,rt,V,J,ut,lt,It,oe,xe,jt){if(L===Si){v===!0&&(Ct(s.BLEND),v=!1);return}if(v===!1&&(at(s.BLEND),v=!0),L!==gl){if(L!==m||jt!==y){if((d!==Ui||S!==Ui)&&(s.blendEquation(s.FUNC_ADD),d=Ui,S=Ui),jt)switch(L){case rn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case va:s.blendFunc(s.ONE,s.ONE);break;case _a:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ma:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case rn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case va:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case _a:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ma:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}E=null,b=null,O=null,C=null,A.set(0,0,0),D=0,m=L,y=jt}return}ut=ut||rt,lt=lt||V,It=It||J,(rt!==d||ut!==S)&&(s.blendEquationSeparate(Wt[rt],Wt[ut]),d=rt,S=ut),(V!==E||J!==b||lt!==O||It!==C)&&(s.blendFuncSeparate(he[V],he[J],he[lt],he[It]),E=V,b=J,O=lt,C=It),(oe.equals(A)===!1||xe!==D)&&(s.blendColor(oe.r,oe.g,oe.b,xe),A.copy(oe),D=xe),m=L,y=!1}function De(L,rt){L.side===oi?Ct(s.CULL_FACE):at(s.CULL_FACE);let V=L.side===Ce;rt&&(V=!V),Gt(V),L.blending===rn&&L.transparent===!1?N(Si):N(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const J=L.stencilWrite;o.setTest(J),J&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ie(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):Ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(L){x!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),x=L)}function Ht(L){L!==pl?(at(s.CULL_FACE),L!==R&&(L===ga?s.cullFace(s.BACK):L===ml?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ct(s.CULL_FACE),R=L}function wt(L){L!==G&&(W&&s.lineWidth(L),G=L)}function ie(L,rt,V){L?(at(s.POLYGON_OFFSET_FILL),(B!==rt||X!==V)&&(s.polygonOffset(rt,V),B=rt,X=V)):Ct(s.POLYGON_OFFSET_FILL)}function bt(L){L?at(s.SCISSOR_TEST):Ct(s.SCISSOR_TEST)}function T(L){L===void 0&&(L=s.TEXTURE0+K-1),nt!==L&&(s.activeTexture(L),nt=L)}function _(L,rt,V){V===void 0&&(nt===null?V=s.TEXTURE0+K-1:V=nt);let J=ht[V];J===void 0&&(J={type:void 0,texture:void 0},ht[V]=J),(J.type!==L||J.texture!==rt)&&(nt!==V&&(s.activeTexture(V),nt=V),s.bindTexture(L,rt||gt[L]),J.type=L,J.texture=rt)}function F(){const L=ht[nt];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function yt(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ot(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Xt(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ft(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function At(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Rt(L){Kt.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Kt.copy(L))}function pt(L){q.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),q.copy(L))}function Vt(L,rt){let V=c.get(rt);V===void 0&&(V=new WeakMap,c.set(rt,V));let J=V.get(L);J===void 0&&(J=s.getUniformBlockIndex(rt,L.name),V.set(L,J))}function Ot(L,rt){const J=c.get(rt).get(L);l.get(rt)!==J&&(s.uniformBlockBinding(rt,J,L.__bindingPointIndex),l.set(rt,J))}function te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},nt=null,ht={},u={},p=new WeakMap,f=[],g=null,v=!1,m=null,d=null,E=null,b=null,S=null,O=null,C=null,A=new kt(0,0,0),D=0,y=!1,x=null,R=null,G=null,B=null,X=null,Kt.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:Ct,bindFramebuffer:Lt,drawBuffers:zt,useProgram:re,setBlending:N,setMaterial:De,setFlipSided:Gt,setCullFace:Ht,setLineWidth:wt,setPolygonOffset:ie,setScissorTest:bt,activeTexture:T,bindTexture:_,unbindTexture:F,compressedTexImage2D:$,compressedTexImage3D:Q,texImage2D:ft,texImage3D:At,updateUBOMapping:Vt,uniformBlockBinding:Ot,texStorage2D:Xt,texStorage3D:tt,texSubImage2D:Z,texSubImage3D:yt,compressedTexSubImage2D:ot,compressedTexSubImage3D:dt,scissor:Rt,viewport:pt,reset:te}}function mo(s,t,e,i){const n=_p(i);switch(e){case Do:return s*t;case Uo:return s*t;case No:return s*t*2;case Oo:return s*t/n.components*n.byteLength;case Kr:return s*t/n.components*n.byteLength;case Fo:return s*t*2/n.components*n.byteLength;case $r:return s*t*2/n.components*n.byteLength;case Io:return s*t*3/n.components*n.byteLength;case We:return s*t*4/n.components*n.byteLength;case Jr:return s*t*4/n.components*n.byteLength;case us:case ds:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case fs:case ps:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case vr:case Mr:return Math.max(s,16)*Math.max(t,8)/4;case gr:case _r:return Math.max(s,8)*Math.max(t,8)/2;case xr:case Sr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Er:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case br:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Tr:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case wr:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ar:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Cr:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Rr:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Pr:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Lr:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Dr:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ir:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ur:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Nr:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Or:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ms:case Fr:case Br:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Bo:case zr:return Math.ceil(s/4)*Math.ceil(t/4)*8;case kr:case Gr:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _p(s){switch(s){case ui:case Ro:return{byteLength:1,components:1};case In:case Po:case Nn:return{byteLength:2,components:1};case Yr:case Zr:return{byteLength:2,components:4};case Bi:case qr:case li:return{byteLength:4,components:1};case Lo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Mp(s,t,e,i,n,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap;let u;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,_){return f?new OffscreenCanvas(T,_):Ms("canvas")}function v(T,_,F){let $=1;const Q=bt(T);if((Q.width>F||Q.height>F)&&($=F/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Z=Math.floor($*Q.width),yt=Math.floor($*Q.height);u===void 0&&(u=g(Z,yt));const ot=_?g(Z,yt):u;return ot.width=Z,ot.height=yt,ot.getContext("2d").drawImage(T,0,0,Z,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+yt+")."),ot}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){s.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(T,_,F,$,Q=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Z=_;if(_===s.RED&&(F===s.FLOAT&&(Z=s.R32F),F===s.HALF_FLOAT&&(Z=s.R16F),F===s.UNSIGNED_BYTE&&(Z=s.R8)),_===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(Z=s.R8UI),F===s.UNSIGNED_SHORT&&(Z=s.R16UI),F===s.UNSIGNED_INT&&(Z=s.R32UI),F===s.BYTE&&(Z=s.R8I),F===s.SHORT&&(Z=s.R16I),F===s.INT&&(Z=s.R32I)),_===s.RG&&(F===s.FLOAT&&(Z=s.RG32F),F===s.HALF_FLOAT&&(Z=s.RG16F),F===s.UNSIGNED_BYTE&&(Z=s.RG8)),_===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(Z=s.RG8UI),F===s.UNSIGNED_SHORT&&(Z=s.RG16UI),F===s.UNSIGNED_INT&&(Z=s.RG32UI),F===s.BYTE&&(Z=s.RG8I),F===s.SHORT&&(Z=s.RG16I),F===s.INT&&(Z=s.RG32I)),_===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),F===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),F===s.UNSIGNED_INT&&(Z=s.RGB32UI),F===s.BYTE&&(Z=s.RGB8I),F===s.SHORT&&(Z=s.RGB16I),F===s.INT&&(Z=s.RGB32I)),_===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),F===s.UNSIGNED_INT&&(Z=s.RGBA32UI),F===s.BYTE&&(Z=s.RGBA8I),F===s.SHORT&&(Z=s.RGBA16I),F===s.INT&&(Z=s.RGBA32I)),_===s.RGB&&F===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),_===s.RGBA){const yt=Q?ys:qt.getTransfer($);F===s.FLOAT&&(Z=s.RGBA32F),F===s.HALF_FLOAT&&(Z=s.RGBA16F),F===s.UNSIGNED_BYTE&&(Z=yt===Qt?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function S(T,_){let F;return T?_===null||_===Bi||_===un?F=s.DEPTH24_STENCIL8:_===li?F=s.DEPTH32F_STENCIL8:_===In&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Bi||_===un?F=s.DEPTH_COMPONENT24:_===li?F=s.DEPTH_COMPONENT32F:_===In&&(F=s.DEPTH_COMPONENT16),F}function O(T,_){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Xe&&T.minFilter!==Ke?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function C(T){const _=T.target;_.removeEventListener("dispose",C),D(_),_.isVideoTexture&&h.delete(_)}function A(T){const _=T.target;_.removeEventListener("dispose",A),x(_)}function D(T){const _=i.get(T);if(_.__webglInit===void 0)return;const F=T.source,$=p.get(F);if($){const Q=$[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(T),Object.keys($).length===0&&p.delete(F)}i.remove(T)}function y(T){const _=i.get(T);s.deleteTexture(_.__webglTexture);const F=T.source,$=p.get(F);delete $[_.__cacheKey],a.memory.textures--}function x(T){const _=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let Q=0;Q<_.__webglFramebuffer[$].length;Q++)s.deleteFramebuffer(_.__webglFramebuffer[$][Q]);else s.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)s.deleteFramebuffer(_.__webglFramebuffer[$]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const F=T.textures;for(let $=0,Q=F.length;$<Q;$++){const Z=i.get(F[$]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(F[$])}i.remove(T)}let R=0;function G(){R=0}function B(){const T=R;return T>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+n.maxTextures),R+=1,T}function X(T){const _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function K(T,_){const F=i.get(T);if(T.isVideoTexture&&wt(T),T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){const $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(F,T,_);return}}e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+_)}function W(T,_){const F=i.get(T);if(T.version>0&&F.__version!==T.version){q(F,T,_);return}e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+_)}function j(T,_){const F=i.get(T);if(T.version>0&&F.__version!==T.version){q(F,T,_);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+_)}function H(T,_){const F=i.get(T);if(T.version>0&&F.__version!==T.version){et(F,T,_);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+_)}const nt={[Dn]:s.REPEAT,[Oi]:s.CLAMP_TO_EDGE,[mr]:s.MIRRORED_REPEAT},ht={[Xe]:s.NEAREST,[Hl]:s.NEAREST_MIPMAP_NEAREST,[Gn]:s.NEAREST_MIPMAP_LINEAR,[Ke]:s.LINEAR,[Ts]:s.LINEAR_MIPMAP_NEAREST,[Fi]:s.LINEAR_MIPMAP_LINEAR},St={[ql]:s.NEVER,[jl]:s.ALWAYS,[Yl]:s.LESS,[ko]:s.LEQUAL,[Zl]:s.EQUAL,[Jl]:s.GEQUAL,[Kl]:s.GREATER,[$l]:s.NOTEQUAL};function Dt(T,_){if(_.type===li&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Ke||_.magFilter===Ts||_.magFilter===Gn||_.magFilter===Fi||_.minFilter===Ke||_.minFilter===Ts||_.minFilter===Gn||_.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,nt[_.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,nt[_.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,nt[_.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,ht[_.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,ht[_.minFilter]),_.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,St[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Xe||_.minFilter!==Gn&&_.minFilter!==Fi||_.type===li&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,n.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Kt(T,_){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",C));const $=_.source;let Q=p.get($);Q===void 0&&(Q={},p.set($,Q));const Z=X(_);if(Z!==T.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Q[Z].usedTimes++;const yt=Q[T.__cacheKey];yt!==void 0&&(Q[T.__cacheKey].usedTimes--,yt.usedTimes===0&&y(_)),T.__cacheKey=Z,T.__webglTexture=Q[Z].texture}return F}function q(T,_,F){let $=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&($=s.TEXTURE_3D);const Q=Kt(T,_),Z=_.source;e.bindTexture($,T.__webglTexture,s.TEXTURE0+F);const yt=i.get(Z);if(Z.version!==yt.__version||Q===!0){e.activeTexture(s.TEXTURE0+F);const ot=qt.getPrimaries(qt.workingColorSpace),dt=_.colorSpace===xi?null:qt.getPrimaries(_.colorSpace),Xt=_.colorSpace===xi||ot===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let tt=v(_.image,!1,n.maxTextureSize);tt=ie(_,tt);const ft=r.convert(_.format,_.colorSpace),At=r.convert(_.type);let Rt=b(_.internalFormat,ft,At,_.colorSpace,_.isVideoTexture);Dt($,_);let pt;const Vt=_.mipmaps,Ot=_.isVideoTexture!==!0,te=yt.__version===void 0||Q===!0,L=Z.dataReady,rt=O(_,tt);if(_.isDepthTexture)Rt=S(_.format===dn,_.type),te&&(Ot?e.texStorage2D(s.TEXTURE_2D,1,Rt,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,Rt,tt.width,tt.height,0,ft,At,null));else if(_.isDataTexture)if(Vt.length>0){Ot&&te&&e.texStorage2D(s.TEXTURE_2D,rt,Rt,Vt[0].width,Vt[0].height);for(let V=0,J=Vt.length;V<J;V++)pt=Vt[V],Ot?L&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,pt.width,pt.height,ft,At,pt.data):e.texImage2D(s.TEXTURE_2D,V,Rt,pt.width,pt.height,0,ft,At,pt.data);_.generateMipmaps=!1}else Ot?(te&&e.texStorage2D(s.TEXTURE_2D,rt,Rt,tt.width,tt.height),L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,tt.width,tt.height,ft,At,tt.data)):e.texImage2D(s.TEXTURE_2D,0,Rt,tt.width,tt.height,0,ft,At,tt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ot&&te&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,Rt,Vt[0].width,Vt[0].height,tt.depth);for(let V=0,J=Vt.length;V<J;V++)if(pt=Vt[V],_.format!==We)if(ft!==null)if(Ot){if(L)if(_.layerUpdates.size>0){const ut=mo(pt.width,pt.height,_.format,_.type);for(const lt of _.layerUpdates){const It=pt.data.subarray(lt*ut/pt.data.BYTES_PER_ELEMENT,(lt+1)*ut/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,lt,pt.width,pt.height,1,ft,It)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,pt.width,pt.height,tt.depth,ft,pt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,V,Rt,pt.width,pt.height,tt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?L&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,pt.width,pt.height,tt.depth,ft,At,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,V,Rt,pt.width,pt.height,tt.depth,0,ft,At,pt.data)}else{Ot&&te&&e.texStorage2D(s.TEXTURE_2D,rt,Rt,Vt[0].width,Vt[0].height);for(let V=0,J=Vt.length;V<J;V++)pt=Vt[V],_.format!==We?ft!==null?Ot?L&&e.compressedTexSubImage2D(s.TEXTURE_2D,V,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,V,Rt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?L&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,pt.width,pt.height,ft,At,pt.data):e.texImage2D(s.TEXTURE_2D,V,Rt,pt.width,pt.height,0,ft,At,pt.data)}else if(_.isDataArrayTexture)if(Ot){if(te&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,Rt,tt.width,tt.height,tt.depth),L)if(_.layerUpdates.size>0){const V=mo(tt.width,tt.height,_.format,_.type);for(const J of _.layerUpdates){const ut=tt.data.subarray(J*V/tt.data.BYTES_PER_ELEMENT,(J+1)*V/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,tt.width,tt.height,1,ft,At,ut)}_.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ft,At,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,tt.width,tt.height,tt.depth,0,ft,At,tt.data);else if(_.isData3DTexture)Ot?(te&&e.texStorage3D(s.TEXTURE_3D,rt,Rt,tt.width,tt.height,tt.depth),L&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ft,At,tt.data)):e.texImage3D(s.TEXTURE_3D,0,Rt,tt.width,tt.height,tt.depth,0,ft,At,tt.data);else if(_.isFramebufferTexture){if(te)if(Ot)e.texStorage2D(s.TEXTURE_2D,rt,Rt,tt.width,tt.height);else{let V=tt.width,J=tt.height;for(let ut=0;ut<rt;ut++)e.texImage2D(s.TEXTURE_2D,ut,Rt,V,J,0,ft,At,null),V>>=1,J>>=1}}else if(Vt.length>0){if(Ot&&te){const V=bt(Vt[0]);e.texStorage2D(s.TEXTURE_2D,rt,Rt,V.width,V.height)}for(let V=0,J=Vt.length;V<J;V++)pt=Vt[V],Ot?L&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,ft,At,pt):e.texImage2D(s.TEXTURE_2D,V,Rt,ft,At,pt);_.generateMipmaps=!1}else if(Ot){if(te){const V=bt(tt);e.texStorage2D(s.TEXTURE_2D,rt,Rt,V.width,V.height)}L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,At,tt)}else e.texImage2D(s.TEXTURE_2D,0,Rt,ft,At,tt);m(_)&&d($),yt.__version=Z.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function et(T,_,F){if(_.image.length!==6)return;const $=Kt(T,_),Q=_.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+F);const Z=i.get(Q);if(Q.version!==Z.__version||$===!0){e.activeTexture(s.TEXTURE0+F);const yt=qt.getPrimaries(qt.workingColorSpace),ot=_.colorSpace===xi?null:qt.getPrimaries(_.colorSpace),dt=_.colorSpace===xi||yt===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const Xt=_.isCompressedTexture||_.image[0].isCompressedTexture,tt=_.image[0]&&_.image[0].isDataTexture,ft=[];for(let J=0;J<6;J++)!Xt&&!tt?ft[J]=v(_.image[J],!0,n.maxCubemapSize):ft[J]=tt?_.image[J].image:_.image[J],ft[J]=ie(_,ft[J]);const At=ft[0],Rt=r.convert(_.format,_.colorSpace),pt=r.convert(_.type),Vt=b(_.internalFormat,Rt,pt,_.colorSpace),Ot=_.isVideoTexture!==!0,te=Z.__version===void 0||$===!0,L=Q.dataReady;let rt=O(_,At);Dt(s.TEXTURE_CUBE_MAP,_);let V;if(Xt){Ot&&te&&e.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Vt,At.width,At.height);for(let J=0;J<6;J++){V=ft[J].mipmaps;for(let ut=0;ut<V.length;ut++){const lt=V[ut];_.format!==We?Rt!==null?Ot?L&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,lt.width,lt.height,Rt,lt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,Vt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,lt.width,lt.height,Rt,pt,lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,Vt,lt.width,lt.height,0,Rt,pt,lt.data)}}}else{if(V=_.mipmaps,Ot&&te){V.length>0&&rt++;const J=bt(ft[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Vt,J.width,J.height)}for(let J=0;J<6;J++)if(tt){Ot?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ft[J].width,ft[J].height,Rt,pt,ft[J].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Vt,ft[J].width,ft[J].height,0,Rt,pt,ft[J].data);for(let ut=0;ut<V.length;ut++){const It=V[ut].image[J].image;Ot?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,It.width,It.height,Rt,pt,It.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,Vt,It.width,It.height,0,Rt,pt,It.data)}}else{Ot?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Rt,pt,ft[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Vt,Rt,pt,ft[J]);for(let ut=0;ut<V.length;ut++){const lt=V[ut];Ot?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,Rt,pt,lt.image[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,Vt,Rt,pt,lt.image[J])}}}m(_)&&d(s.TEXTURE_CUBE_MAP),Z.__version=Q.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function gt(T,_,F,$,Q,Z){const yt=r.convert(F.format,F.colorSpace),ot=r.convert(F.type),dt=b(F.internalFormat,yt,ot,F.colorSpace),Xt=i.get(_),tt=i.get(F);if(tt.__renderTarget=_,!Xt.__hasExternalTextures){const ft=Math.max(1,_.width>>Z),At=Math.max(1,_.height>>Z);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,Z,dt,ft,At,_.depth,0,yt,ot,null):e.texImage2D(Q,Z,dt,ft,At,0,yt,ot,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),Ht(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,Q,tt.__webglTexture,0,Gt(_)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,Q,tt.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(T,_,F){if(s.bindRenderbuffer(s.RENDERBUFFER,T),_.depthBuffer){const $=_.depthTexture,Q=$&&$.isDepthTexture?$.type:null,Z=S(_.stencilBuffer,Q),yt=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=Gt(_);Ht(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot,Z,_.width,_.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,Z,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,Z,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,T)}else{const $=_.textures;for(let Q=0;Q<$.length;Q++){const Z=$[Q],yt=r.convert(Z.format,Z.colorSpace),ot=r.convert(Z.type),dt=b(Z.internalFormat,yt,ot,Z.colorSpace),Xt=Gt(_);F&&Ht(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,dt,_.width,_.height):Ht(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt,dt,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,dt,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(_.depthTexture);$.__renderTarget=_,(!$.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),K(_.depthTexture,0);const Q=$.__webglTexture,Z=Gt(_);if(_.depthTexture.format===an)Ht(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(_.depthTexture.format===dn)Ht(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Lt(T){const _=i.get(T),F=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){const $=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),$){const Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=$}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ct(_.__webglFramebuffer,T)}else if(F){_.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[$]),_.__webglDepthbuffer[$]===void 0)_.__webglDepthbuffer[$]=s.createRenderbuffer(),at(_.__webglDepthbuffer[$],T,!1);else{const Q=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),at(_.__webglDepthbuffer,T,!1);else{const $=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function zt(T,_,F){const $=i.get(T);_!==void 0&&gt($.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Lt(T)}function re(T){const _=T.texture,F=i.get(T),$=i.get(_);T.addEventListener("dispose",A);const Q=T.textures,Z=T.isWebGLCubeRenderTarget===!0,yt=Q.length>1;if(yt||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=_.version,a.memory.textures++),Z){F.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[ot]=[];for(let dt=0;dt<_.mipmaps.length;dt++)F.__webglFramebuffer[ot][dt]=s.createFramebuffer()}else F.__webglFramebuffer[ot]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let ot=0;ot<_.mipmaps.length;ot++)F.__webglFramebuffer[ot]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(yt)for(let ot=0,dt=Q.length;ot<dt;ot++){const Xt=i.get(Q[ot]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&Ht(T)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ot=0;ot<Q.length;ot++){const dt=Q[ot];F.__webglColorRenderbuffer[ot]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ot]);const Xt=r.convert(dt.format,dt.colorSpace),tt=r.convert(dt.type),ft=b(dt.internalFormat,Xt,tt,dt.colorSpace,T.isXRRenderTarget===!0),At=Gt(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,At,ft,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,F.__webglColorRenderbuffer[ot])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),at(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),Dt(s.TEXTURE_CUBE_MAP,_);for(let ot=0;ot<6;ot++)if(_.mipmaps&&_.mipmaps.length>0)for(let dt=0;dt<_.mipmaps.length;dt++)gt(F.__webglFramebuffer[ot][dt],T,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,dt);else gt(F.__webglFramebuffer[ot],T,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(_)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let ot=0,dt=Q.length;ot<dt;ot++){const Xt=Q[ot],tt=i.get(Xt);e.bindTexture(s.TEXTURE_2D,tt.__webglTexture),Dt(s.TEXTURE_2D,Xt),gt(F.__webglFramebuffer,T,Xt,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,0),m(Xt)&&d(s.TEXTURE_2D)}e.unbindTexture()}else{let ot=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ot=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ot,$.__webglTexture),Dt(ot,_),_.mipmaps&&_.mipmaps.length>0)for(let dt=0;dt<_.mipmaps.length;dt++)gt(F.__webglFramebuffer[dt],T,_,s.COLOR_ATTACHMENT0,ot,dt);else gt(F.__webglFramebuffer,T,_,s.COLOR_ATTACHMENT0,ot,0);m(_)&&d(ot),e.unbindTexture()}T.depthBuffer&&Lt(T)}function Wt(T){const _=T.textures;for(let F=0,$=_.length;F<$;F++){const Q=_[F];if(m(Q)){const Z=E(T),yt=i.get(Q).__webglTexture;e.bindTexture(Z,yt),d(Z),e.unbindTexture()}}}const he=[],N=[];function De(T){if(T.samples>0){if(Ht(T)===!1){const _=T.textures,F=T.width,$=T.height;let Q=s.COLOR_BUFFER_BIT;const Z=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=i.get(T),ot=_.length>1;if(ot)for(let dt=0;dt<_.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let dt=0;dt<_.length;dt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ot){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[dt]);const Xt=i.get(_[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xt,0)}s.blitFramebuffer(0,0,F,$,0,0,F,$,Q,s.NEAREST),l===!0&&(he.length=0,N.length=0,he.push(s.COLOR_ATTACHMENT0+dt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(he.push(Z),N.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ot)for(let dt=0;dt<_.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,yt.__webglColorRenderbuffer[dt]);const Xt=i.get(_[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,Xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const _=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function Gt(T){return Math.min(n.maxSamples,T.samples)}function Ht(T){const _=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function wt(T){const _=a.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function ie(T,_){const F=T.colorSpace,$=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==pn&&F!==xi&&(qt.getTransfer(F)===Qt?($!==We||Q!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function bt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=G,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=zt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Ht}function xp(s,t){function e(i,n=xi){let r;const a=qt.getTransfer(n);if(i===ui)return s.UNSIGNED_BYTE;if(i===Yr)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Zr)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Lo)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Ro)return s.BYTE;if(i===Po)return s.SHORT;if(i===In)return s.UNSIGNED_SHORT;if(i===qr)return s.INT;if(i===Bi)return s.UNSIGNED_INT;if(i===li)return s.FLOAT;if(i===Nn)return s.HALF_FLOAT;if(i===Do)return s.ALPHA;if(i===Io)return s.RGB;if(i===We)return s.RGBA;if(i===Uo)return s.LUMINANCE;if(i===No)return s.LUMINANCE_ALPHA;if(i===an)return s.DEPTH_COMPONENT;if(i===dn)return s.DEPTH_STENCIL;if(i===Oo)return s.RED;if(i===Kr)return s.RED_INTEGER;if(i===Fo)return s.RG;if(i===$r)return s.RG_INTEGER;if(i===Jr)return s.RGBA_INTEGER;if(i===us||i===ds||i===fs||i===ps)if(a===Qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===us)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===us)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ds)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ps)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gr||i===vr||i===_r||i===Mr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_r)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xr||i===Sr||i===yr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===xr||i===Sr)return a===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yr)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Er||i===br||i===Tr||i===wr||i===Ar||i===Cr||i===Rr||i===Pr||i===Lr||i===Dr||i===Ir||i===Ur||i===Nr||i===Or)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Er)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===br)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tr)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wr)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ar)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cr)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rr)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pr)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lr)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dr)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ir)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ur)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nr)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Or)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ms||i===Fr||i===Br)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ms)return a===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Br)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bo||i===zr||i===kr||i===Gr)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ms)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===un?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}class Sp extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Yt extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yp={type:"move"};class js{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yp)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Yt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Ep=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bp=`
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

}`;class Tp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new we,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new bi({vertexShader:Ep,fragmentShader:bp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Y(new Ze(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wp extends mn{constructor(t,e){super();const i=this;let n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,g=null;const v=new Tp,m=e.getContextAttributes();let d=null,E=null;const b=[],S=[],O=new mt;let C=null;const A=new Oe;A.viewport=new le;const D=new Oe;D.viewport=new le;const y=[A,D],x=new Sp;let R=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let et=b[q];return et===void 0&&(et=new js,b[q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(q){let et=b[q];return et===void 0&&(et=new js,b[q]=et),et.getGripSpace()},this.getHand=function(q){let et=b[q];return et===void 0&&(et=new js,b[q]=et),et.getHandSpace()};function B(q){const et=S.indexOf(q.inputSource);if(et===-1)return;const gt=b[et];gt!==void 0&&(gt.update(q.inputSource,q.frame,c||a),gt.dispatchEvent({type:q.type,data:q.inputSource}))}function X(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",K);for(let q=0;q<b.length;q++){const et=S[q];et!==null&&(S[q]=null,b[q].disconnect(et))}R=null,G=null,v.reset(),t.setRenderTarget(d),f=null,p=null,u=null,n=null,E=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(O.width,O.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(d=t.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",X),n.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(O),n.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,et),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new zi(f.framebufferWidth,f.framebufferHeight,{format:We,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,gt=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?dn:an,gt=m.stencil?un:Bi);const Ct={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(n,e),p=u.createProjectionLayer(Ct),n.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),E=new zi(p.textureWidth,p.textureHeight,{format:We,type:ui,depthTexture:new Qo(p.textureWidth,p.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Kt.setContext(n),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(q){for(let et=0;et<q.removed.length;et++){const gt=q.removed[et],at=S.indexOf(gt);at>=0&&(S[at]=null,b[at].disconnect(gt))}for(let et=0;et<q.added.length;et++){const gt=q.added[et];let at=S.indexOf(gt);if(at===-1){for(let Lt=0;Lt<b.length;Lt++)if(Lt>=S.length){S.push(gt),at=Lt;break}else if(S[Lt]===null){S[Lt]=gt,at=Lt;break}if(at===-1)break}const Ct=b[at];Ct&&Ct.connect(gt)}}const W=new P,j=new P;function H(q,et,gt){W.setFromMatrixPosition(et.matrixWorld),j.setFromMatrixPosition(gt.matrixWorld);const at=W.distanceTo(j),Ct=et.projectionMatrix.elements,Lt=gt.projectionMatrix.elements,zt=Ct[14]/(Ct[10]-1),re=Ct[14]/(Ct[10]+1),Wt=(Ct[9]+1)/Ct[5],he=(Ct[9]-1)/Ct[5],N=(Ct[8]-1)/Ct[0],De=(Lt[8]+1)/Lt[0],Gt=zt*N,Ht=zt*De,wt=at/(-N+De),ie=wt*-N;if(et.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ie),q.translateZ(wt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ct[10]===-1)q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const bt=zt+wt,T=re+wt,_=Gt-ie,F=Ht+(at-ie),$=Wt*re/T*bt,Q=he*re/T*bt;q.projectionMatrix.makePerspective(_,F,$,Q,bt,T),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function nt(q,et){et===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(et.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let et=q.near,gt=q.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(gt=v.depthFar)),x.near=D.near=A.near=et,x.far=D.far=A.far=gt,(R!==x.near||G!==x.far)&&(n.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,G=x.far),A.layers.mask=q.layers.mask|2,D.layers.mask=q.layers.mask|4,x.layers.mask=A.layers.mask|D.layers.mask;const at=q.parent,Ct=x.cameras;nt(x,at);for(let Lt=0;Lt<Ct.length;Lt++)nt(Ct[Lt],at);Ct.length===2?H(x,A,D):x.projectionMatrix.copy(A.projectionMatrix),ht(q,x,at)};function ht(q,et,gt){gt===null?q.matrix.copy(et.matrixWorld):(q.matrix.copy(gt.matrixWorld),q.matrix.invert(),q.matrix.multiply(et.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Un*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(q){l=q,p!==null&&(p.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let St=null;function Dt(q,et){if(h=et.getViewerPose(c||a),g=et,h!==null){const gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let at=!1;gt.length!==x.cameras.length&&(x.cameras.length=0,at=!0);for(let Lt=0;Lt<gt.length;Lt++){const zt=gt[Lt];let re=null;if(f!==null)re=f.getViewport(zt);else{const he=u.getViewSubImage(p,zt);re=he.viewport,Lt===0&&(t.setRenderTargetTextures(E,he.colorTexture,p.ignoreDepthValues?void 0:he.depthStencilTexture),t.setRenderTarget(E))}let Wt=y[Lt];Wt===void 0&&(Wt=new Oe,Wt.layers.enable(Lt),Wt.viewport=new le,y[Lt]=Wt),Wt.matrix.fromArray(zt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(zt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(re.x,re.y,re.width,re.height),Lt===0&&(x.matrix.copy(Wt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),at===!0&&x.cameras.push(Wt)}const Ct=n.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const Lt=u.getDepthInformation(gt[0]);Lt&&Lt.isValid&&Lt.texture&&v.init(t,Lt,n.renderState)}}for(let gt=0;gt<b.length;gt++){const at=S[gt],Ct=b[gt];at!==null&&Ct!==void 0&&Ct.update(at,et,c||a)}St&&St(q,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}const Kt=new Jo;Kt.setAnimationLoop(Dt),this.setAnimationLoop=function(q){St=q},this.dispose=function(){}}}const Li=new Je,Ap=new ae;function Cp(s,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Zo(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function n(m,d,E,b,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,E,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ce&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ce&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const E=t.get(d),b=E.envMap,S=E.envMapRotation;b&&(m.envMap.value=b,Li.copy(S),Li.x*=-1,Li.y*=-1,Li.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),m.envMapRotation.value.setFromMatrix4(Ap.makeRotationFromEuler(Li)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,E,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,E){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ce&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const E=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Rp(s,t,e,i){let n={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,b){const S=b.program;i.uniformBlockBinding(E,S)}function c(E,b){let S=n[E.id];S===void 0&&(g(E),S=h(E),n[E.id]=S,E.addEventListener("dispose",m));const O=b.program;i.updateUBOMapping(E,O);const C=t.render.frame;r[E.id]!==C&&(p(E),r[E.id]=C)}function h(E){const b=u();E.__bindingPointIndex=b;const S=s.createBuffer(),O=E.__size,C=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,O,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,S),S}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){const b=n[E.id],S=E.uniforms,O=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let C=0,A=S.length;C<A;C++){const D=Array.isArray(S[C])?S[C]:[S[C]];for(let y=0,x=D.length;y<x;y++){const R=D[y];if(f(R,C,y,O)===!0){const G=R.__offset,B=Array.isArray(R.value)?R.value:[R.value];let X=0;for(let K=0;K<B.length;K++){const W=B[K],j=v(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,G+X,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,X),X+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,G,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(E,b,S,O){const C=E.value,A=b+"_"+S;if(O[A]===void 0)return typeof C=="number"||typeof C=="boolean"?O[A]=C:O[A]=C.clone(),!0;{const D=O[A];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return O[A]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function g(E){const b=E.uniforms;let S=0;const O=16;for(let A=0,D=b.length;A<D;A++){const y=Array.isArray(b[A])?b[A]:[b[A]];for(let x=0,R=y.length;x<R;x++){const G=y[x],B=Array.isArray(G.value)?G.value:[G.value];for(let X=0,K=B.length;X<K;X++){const W=B[X],j=v(W),H=S%O,nt=H%j.boundary,ht=H+nt;S+=nt,ht!==0&&O-ht<j.storage&&(S+=O-ht),G.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=S,S+=j.storage}}}const C=S%O;return C>0&&(S+=O-C),E.__size=S,E.__cache={},this}function v(E){const b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function m(E){const b=E.target;b.removeEventListener("dispose",m);const S=a.indexOf(b.__bindingPointIndex);a.splice(S,1),s.deleteBuffer(n[b.id]),delete n[b.id],delete r[b.id]}function d(){for(const E in n)s.deleteBuffer(n[E]);a=[],n={},r={}}return{bind:l,update:c,dispose:d}}class Pp{constructor(t={}){const{canvas:e=gc(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,d=null;const E=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=yi,this.toneMappingExposure=1;const S=this;let O=!1,C=0,A=0,D=null,y=-1,x=null;const R=new le,G=new le;let B=null;const X=new kt(0);let K=0,W=e.width,j=e.height,H=1,nt=null,ht=null;const St=new le(0,0,W,j),Dt=new le(0,0,W,j);let Kt=!1;const q=new ta;let et=!1,gt=!1;const at=new ae,Ct=new ae,Lt=new P,zt=new le,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function he(){return D===null?H:1}let N=i;function De(M,I){return e.getContext(M,I)}try{const M={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Xr}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",lt,!1),N===null){const I="webgl2";if(N=De(I,M),N===null)throw De(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Gt,Ht,wt,ie,bt,T,_,F,$,Q,Z,yt,ot,dt,Xt,tt,ft,At,Rt,pt,Vt,Ot,te,L;function rt(){Gt=new Ud(N),Gt.init(),Ot=new xp(N,Gt),Ht=new Cd(N,Gt,t,Ot),wt=new vp(N,Gt),Ht.reverseDepthBuffer&&p&&wt.buffers.depth.setReversed(!0),ie=new Fd(N),bt=new ip,T=new Mp(N,Gt,wt,bt,Ht,Ot,ie),_=new Pd(S),F=new Id(S),$=new Wc(N),te=new wd(N,$),Q=new Nd(N,$,ie,te),Z=new zd(N,Q,$,ie),Rt=new Bd(N,Ht,T),tt=new Rd(bt),yt=new ep(S,_,F,Gt,Ht,te,tt),ot=new Cp(S,bt),dt=new sp,Xt=new hp(Gt),At=new Td(S,_,F,wt,Z,f,l),ft=new mp(S,Z,Ht),L=new Rp(N,ie,Ht,wt),pt=new Ad(N,Gt,ie),Vt=new Od(N,Gt,ie),ie.programs=yt.programs,S.capabilities=Ht,S.extensions=Gt,S.properties=bt,S.renderLists=dt,S.shadowMap=ft,S.state=wt,S.info=ie}rt();const V=new wp(S,N);this.xr=V,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const M=Gt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Gt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(M){M!==void 0&&(H=M,this.setSize(W,j,!1))},this.getSize=function(M){return M.set(W,j)},this.setSize=function(M,I,z=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=M,j=I,e.width=Math.floor(M*H),e.height=Math.floor(I*H),z===!0&&(e.style.width=M+"px",e.style.height=I+"px"),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(W*H,j*H).floor()},this.setDrawingBufferSize=function(M,I,z){W=M,j=I,H=z,e.width=Math.floor(M*z),e.height=Math.floor(I*z),this.setViewport(0,0,M,I)},this.getCurrentViewport=function(M){return M.copy(R)},this.getViewport=function(M){return M.copy(St)},this.setViewport=function(M,I,z,k){M.isVector4?St.set(M.x,M.y,M.z,M.w):St.set(M,I,z,k),wt.viewport(R.copy(St).multiplyScalar(H).round())},this.getScissor=function(M){return M.copy(Dt)},this.setScissor=function(M,I,z,k){M.isVector4?Dt.set(M.x,M.y,M.z,M.w):Dt.set(M,I,z,k),wt.scissor(G.copy(Dt).multiplyScalar(H).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(M){wt.setScissorTest(Kt=M)},this.setOpaqueSort=function(M){nt=M},this.setTransparentSort=function(M){ht=M},this.getClearColor=function(M){return M.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(M=!0,I=!0,z=!0){let k=0;if(M){let U=!1;if(D!==null){const it=D.texture.format;U=it===Jr||it===$r||it===Kr}if(U){const it=D.texture.type,ct=it===ui||it===Bi||it===In||it===un||it===Yr||it===Zr,_t=At.getClearColor(),Mt=At.getClearAlpha(),Pt=_t.r,Ut=_t.g,xt=_t.b;ct?(g[0]=Pt,g[1]=Ut,g[2]=xt,g[3]=Mt,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Pt,v[1]=Ut,v[2]=xt,v[3]=Mt,N.clearBufferiv(N.COLOR,0,v))}else k|=N.COLOR_BUFFER_BIT}I&&(k|=N.DEPTH_BUFFER_BIT),z&&(k|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),dt.dispose(),Xt.dispose(),bt.dispose(),_.dispose(),F.dispose(),Z.dispose(),te.dispose(),L.dispose(),yt.dispose(),V.dispose(),V.removeEventListener("sessionstart",la),V.removeEventListener("sessionend",ca),Ti.stop()};function J(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const M=ie.autoReset,I=ft.enabled,z=ft.autoUpdate,k=ft.needsUpdate,U=ft.type;rt(),ie.autoReset=M,ft.enabled=I,ft.autoUpdate=z,ft.needsUpdate=k,ft.type=U}function lt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function It(M){const I=M.target;I.removeEventListener("dispose",It),oe(I)}function oe(M){xe(M),bt.remove(M)}function xe(M){const I=bt.get(M).programs;I!==void 0&&(I.forEach(function(z){yt.releaseProgram(z)}),M.isShaderMaterial&&yt.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,z,k,U,it){I===null&&(I=re);const ct=U.isMesh&&U.matrixWorld.determinant()<0,_t=cl(M,I,z,k,U);wt.setMaterial(k,ct);let Mt=z.index,Pt=1;if(k.wireframe===!0){if(Mt=Q.getWireframeAttribute(z),Mt===void 0)return;Pt=2}const Ut=z.drawRange,xt=z.attributes.position;let Zt=Ut.start*Pt,ee=(Ut.start+Ut.count)*Pt;it!==null&&(Zt=Math.max(Zt,it.start*Pt),ee=Math.min(ee,(it.start+it.count)*Pt)),Mt!==null?(Zt=Math.max(Zt,0),ee=Math.min(ee,Mt.count)):xt!=null&&(Zt=Math.max(Zt,0),ee=Math.min(ee,xt.count));const ne=ee-Zt;if(ne<0||ne===1/0)return;te.setup(U,k,_t,z,Mt);let Ae,$t=pt;if(Mt!==null&&(Ae=$.get(Mt),$t=Vt,$t.setIndex(Ae)),U.isMesh)k.wireframe===!0?(wt.setLineWidth(k.wireframeLinewidth*he()),$t.setMode(N.LINES)):$t.setMode(N.TRIANGLES);else if(U.isLine){let Et=k.linewidth;Et===void 0&&(Et=1),wt.setLineWidth(Et*he()),U.isLineSegments?$t.setMode(N.LINES):U.isLineLoop?$t.setMode(N.LINE_LOOP):$t.setMode(N.LINE_STRIP)}else U.isPoints?$t.setMode(N.POINTS):U.isSprite&&$t.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)$t.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))$t.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Et=U._multiDrawStarts,ti=U._multiDrawCounts,Jt=U._multiDrawCount,ze=Mt?$.get(Mt).bytesPerElement:1,Gi=bt.get(k).currentProgram.getUniforms();for(let Re=0;Re<Jt;Re++)Gi.setValue(N,"_gl_DrawID",Re),$t.render(Et[Re]/ze,ti[Re])}else if(U.isInstancedMesh)$t.renderInstances(Zt,ne,U.count);else if(z.isInstancedBufferGeometry){const Et=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,ti=Math.min(z.instanceCount,Et);$t.renderInstances(Zt,ne,ti)}else $t.render(Zt,ne)};function jt(M,I,z){M.transparent===!0&&M.side===oi&&M.forceSinglePass===!1?(M.side=Ce,M.needsUpdate=!0,kn(M,I,z),M.side=Ei,M.needsUpdate=!0,kn(M,I,z),M.side=oi):kn(M,I,z)}this.compile=function(M,I,z=null){z===null&&(z=M),d=Xt.get(z),d.init(I),b.push(d),z.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),M!==z&&M.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),d.setupLights();const k=new Set;return M.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const it=U.material;if(it)if(Array.isArray(it))for(let ct=0;ct<it.length;ct++){const _t=it[ct];jt(_t,z,U),k.add(_t)}else jt(it,z,U),k.add(it)}),b.pop(),d=null,k},this.compileAsync=function(M,I,z=null){const k=this.compile(M,I,z);return new Promise(U=>{function it(){if(k.forEach(function(ct){bt.get(ct).currentProgram.isReady()&&k.delete(ct)}),k.size===0){U(M);return}setTimeout(it,10)}Gt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Be=null;function Qe(M){Be&&Be(M)}function la(){Ti.stop()}function ca(){Ti.start()}const Ti=new Jo;Ti.setAnimationLoop(Qe),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(M){Be=M,V.setAnimationLoop(M),M===null?Ti.stop():Ti.start()},V.addEventListener("sessionstart",la),V.addEventListener("sessionend",ca),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(I),I=V.getCamera()),M.isScene===!0&&M.onBeforeRender(S,M,I,D),d=Xt.get(M,b.length),d.init(I),b.push(d),Ct.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),q.setFromProjectionMatrix(Ct),gt=this.localClippingEnabled,et=tt.init(this.clippingPlanes,gt),m=dt.get(M,E.length),m.init(),E.push(m),V.enabled===!0&&V.isPresenting===!0){const it=S.xr.getDepthSensingMesh();it!==null&&bs(it,I,-1/0,S.sortObjects)}bs(M,I,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(nt,ht),Wt=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Wt&&At.addToRenderList(m,M),this.info.render.frame++,et===!0&&tt.beginShadows();const z=d.state.shadowsArray;ft.render(z,M,I),et===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=m.opaque,U=m.transmissive;if(d.setupLights(),I.isArrayCamera){const it=I.cameras;if(U.length>0)for(let ct=0,_t=it.length;ct<_t;ct++){const Mt=it[ct];ua(k,U,M,Mt)}Wt&&At.render(M);for(let ct=0,_t=it.length;ct<_t;ct++){const Mt=it[ct];ha(m,M,Mt,Mt.viewport)}}else U.length>0&&ua(k,U,M,I),Wt&&At.render(M),ha(m,M,I);D!==null&&(T.updateMultisampleRenderTarget(D),T.updateRenderTargetMipmap(D)),M.isScene===!0&&M.onAfterRender(S,M,I),te.resetDefaultState(),y=-1,x=null,b.pop(),b.length>0?(d=b[b.length-1],et===!0&&tt.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function bs(M,I,z,k){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)d.pushLight(M),M.castShadow&&d.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||q.intersectsSprite(M)){k&&zt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ct);const ct=Z.update(M),_t=M.material;_t.visible&&m.push(M,ct,_t,z,zt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||q.intersectsObject(M))){const ct=Z.update(M),_t=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),zt.copy(M.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),zt.copy(ct.boundingSphere.center)),zt.applyMatrix4(M.matrixWorld).applyMatrix4(Ct)),Array.isArray(_t)){const Mt=ct.groups;for(let Pt=0,Ut=Mt.length;Pt<Ut;Pt++){const xt=Mt[Pt],Zt=_t[xt.materialIndex];Zt&&Zt.visible&&m.push(M,ct,Zt,z,zt.z,xt)}}else _t.visible&&m.push(M,ct,_t,z,zt.z,null)}}const it=M.children;for(let ct=0,_t=it.length;ct<_t;ct++)bs(it[ct],I,z,k)}function ha(M,I,z,k){const U=M.opaque,it=M.transmissive,ct=M.transparent;d.setupLightsView(z),et===!0&&tt.setGlobalState(S.clippingPlanes,z),k&&wt.viewport(R.copy(k)),U.length>0&&zn(U,I,z),it.length>0&&zn(it,I,z),ct.length>0&&zn(ct,I,z),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function ua(M,I,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[k.id]===void 0&&(d.state.transmissionRenderTarget[k.id]=new zi(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?Nn:ui,minFilter:Fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));const it=d.state.transmissionRenderTarget[k.id],ct=k.viewport||R;it.setSize(ct.z,ct.w);const _t=S.getRenderTarget();S.setRenderTarget(it),S.getClearColor(X),K=S.getClearAlpha(),K<1&&S.setClearColor(16777215,.5),S.clear(),Wt&&At.render(z);const Mt=S.toneMapping;S.toneMapping=yi;const Pt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),d.setupLightsView(k),et===!0&&tt.setGlobalState(S.clippingPlanes,k),zn(M,z,k),T.updateMultisampleRenderTarget(it),T.updateRenderTargetMipmap(it),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let xt=0,Zt=I.length;xt<Zt;xt++){const ee=I[xt],ne=ee.object,Ae=ee.geometry,$t=ee.material,Et=ee.group;if($t.side===oi&&ne.layers.test(k.layers)){const ti=$t.side;$t.side=Ce,$t.needsUpdate=!0,da(ne,z,k,Ae,$t,Et),$t.side=ti,$t.needsUpdate=!0,Ut=!0}}Ut===!0&&(T.updateMultisampleRenderTarget(it),T.updateRenderTargetMipmap(it))}S.setRenderTarget(_t),S.setClearColor(X,K),Pt!==void 0&&(k.viewport=Pt),S.toneMapping=Mt}function zn(M,I,z){const k=I.isScene===!0?I.overrideMaterial:null;for(let U=0,it=M.length;U<it;U++){const ct=M[U],_t=ct.object,Mt=ct.geometry,Pt=k===null?ct.material:k,Ut=ct.group;_t.layers.test(z.layers)&&da(_t,I,z,Mt,Pt,Ut)}}function da(M,I,z,k,U,it){M.onBeforeRender(S,I,z,k,U,it),M.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),U.onBeforeRender(S,I,z,k,M,it),U.transparent===!0&&U.side===oi&&U.forceSinglePass===!1?(U.side=Ce,U.needsUpdate=!0,S.renderBufferDirect(z,I,k,U,M,it),U.side=Ei,U.needsUpdate=!0,S.renderBufferDirect(z,I,k,U,M,it),U.side=oi):S.renderBufferDirect(z,I,k,U,M,it),M.onAfterRender(S,I,z,k,U,it)}function kn(M,I,z){I.isScene!==!0&&(I=re);const k=bt.get(M),U=d.state.lights,it=d.state.shadowsArray,ct=U.state.version,_t=yt.getParameters(M,U.state,it,I,z),Mt=yt.getProgramCacheKey(_t);let Pt=k.programs;k.environment=M.isMeshStandardMaterial?I.environment:null,k.fog=I.fog,k.envMap=(M.isMeshStandardMaterial?F:_).get(M.envMap||k.environment),k.envMapRotation=k.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,Pt===void 0&&(M.addEventListener("dispose",It),Pt=new Map,k.programs=Pt);let Ut=Pt.get(Mt);if(Ut!==void 0){if(k.currentProgram===Ut&&k.lightsStateVersion===ct)return pa(M,_t),Ut}else _t.uniforms=yt.getUniforms(M),M.onBeforeCompile(_t,S),Ut=yt.acquireProgram(_t,Mt),Pt.set(Mt,Ut),k.uniforms=_t.uniforms;const xt=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(xt.clippingPlanes=tt.uniform),pa(M,_t),k.needsLights=ul(M),k.lightsStateVersion=ct,k.needsLights&&(xt.ambientLightColor.value=U.state.ambient,xt.lightProbe.value=U.state.probe,xt.directionalLights.value=U.state.directional,xt.directionalLightShadows.value=U.state.directionalShadow,xt.spotLights.value=U.state.spot,xt.spotLightShadows.value=U.state.spotShadow,xt.rectAreaLights.value=U.state.rectArea,xt.ltc_1.value=U.state.rectAreaLTC1,xt.ltc_2.value=U.state.rectAreaLTC2,xt.pointLights.value=U.state.point,xt.pointLightShadows.value=U.state.pointShadow,xt.hemisphereLights.value=U.state.hemi,xt.directionalShadowMap.value=U.state.directionalShadowMap,xt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,xt.spotShadowMap.value=U.state.spotShadowMap,xt.spotLightMatrix.value=U.state.spotLightMatrix,xt.spotLightMap.value=U.state.spotLightMap,xt.pointShadowMap.value=U.state.pointShadowMap,xt.pointShadowMatrix.value=U.state.pointShadowMatrix),k.currentProgram=Ut,k.uniformsList=null,Ut}function fa(M){if(M.uniformsList===null){const I=M.currentProgram.getUniforms();M.uniformsList=gs.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function pa(M,I){const z=bt.get(M);z.outputColorSpace=I.outputColorSpace,z.batching=I.batching,z.batchingColor=I.batchingColor,z.instancing=I.instancing,z.instancingColor=I.instancingColor,z.instancingMorph=I.instancingMorph,z.skinning=I.skinning,z.morphTargets=I.morphTargets,z.morphNormals=I.morphNormals,z.morphColors=I.morphColors,z.morphTargetsCount=I.morphTargetsCount,z.numClippingPlanes=I.numClippingPlanes,z.numIntersection=I.numClipIntersection,z.vertexAlphas=I.vertexAlphas,z.vertexTangents=I.vertexTangents,z.toneMapping=I.toneMapping}function cl(M,I,z,k,U){I.isScene!==!0&&(I=re),T.resetTextureUnits();const it=I.fog,ct=k.isMeshStandardMaterial?I.environment:null,_t=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:pn,Mt=(k.isMeshStandardMaterial?F:_).get(k.envMap||ct),Pt=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ut=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),xt=!!z.morphAttributes.position,Zt=!!z.morphAttributes.normal,ee=!!z.morphAttributes.color;let ne=yi;k.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ne=S.toneMapping);const Ae=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,$t=Ae!==void 0?Ae.length:0,Et=bt.get(k),ti=d.state.lights;if(et===!0&&(gt===!0||M!==x)){const Ie=M===x&&k.id===y;tt.setState(k,M,Ie)}let Jt=!1;k.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==ti.state.version||Et.outputColorSpace!==_t||U.isBatchedMesh&&Et.batching===!1||!U.isBatchedMesh&&Et.batching===!0||U.isBatchedMesh&&Et.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Et.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Et.instancing===!1||!U.isInstancedMesh&&Et.instancing===!0||U.isSkinnedMesh&&Et.skinning===!1||!U.isSkinnedMesh&&Et.skinning===!0||U.isInstancedMesh&&Et.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Et.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Et.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Et.instancingMorph===!1&&U.morphTexture!==null||Et.envMap!==Mt||k.fog===!0&&Et.fog!==it||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==tt.numPlanes||Et.numIntersection!==tt.numIntersection)||Et.vertexAlphas!==Pt||Et.vertexTangents!==Ut||Et.morphTargets!==xt||Et.morphNormals!==Zt||Et.morphColors!==ee||Et.toneMapping!==ne||Et.morphTargetsCount!==$t)&&(Jt=!0):(Jt=!0,Et.__version=k.version);let ze=Et.currentProgram;Jt===!0&&(ze=kn(k,I,U));let Gi=!1,Re=!1,_n=!1;const se=ze.getUniforms(),qe=Et.uniforms;if(wt.useProgram(ze.program)&&(Gi=!0,Re=!0,_n=!0),k.id!==y&&(y=k.id,Re=!0),Gi||x!==M){wt.buffers.depth.getReversed()?(at.copy(M.projectionMatrix),_c(at),Mc(at),se.setValue(N,"projectionMatrix",at)):se.setValue(N,"projectionMatrix",M.projectionMatrix),se.setValue(N,"viewMatrix",M.matrixWorldInverse);const di=se.map.cameraPosition;di!==void 0&&di.setValue(N,Lt.setFromMatrixPosition(M.matrixWorld)),Ht.logarithmicDepthBuffer&&se.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&se.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),x!==M&&(x=M,Re=!0,_n=!0)}if(U.isSkinnedMesh){se.setOptional(N,U,"bindMatrix"),se.setOptional(N,U,"bindMatrixInverse");const Ie=U.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),se.setValue(N,"boneTexture",Ie.boneTexture,T))}U.isBatchedMesh&&(se.setOptional(N,U,"batchingTexture"),se.setValue(N,"batchingTexture",U._matricesTexture,T),se.setOptional(N,U,"batchingIdTexture"),se.setValue(N,"batchingIdTexture",U._indirectTexture,T),se.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&se.setValue(N,"batchingColorTexture",U._colorsTexture,T));const Mn=z.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&Rt.update(U,z,ze),(Re||Et.receiveShadow!==U.receiveShadow)&&(Et.receiveShadow=U.receiveShadow,se.setValue(N,"receiveShadow",U.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(qe.envMap.value=Mt,qe.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&I.environment!==null&&(qe.envMapIntensity.value=I.environmentIntensity),Re&&(se.setValue(N,"toneMappingExposure",S.toneMappingExposure),Et.needsLights&&hl(qe,_n),it&&k.fog===!0&&ot.refreshFogUniforms(qe,it),ot.refreshMaterialUniforms(qe,k,H,j,d.state.transmissionRenderTarget[M.id]),gs.upload(N,fa(Et),qe,T)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(gs.upload(N,fa(Et),qe,T),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&se.setValue(N,"center",U.center),se.setValue(N,"modelViewMatrix",U.modelViewMatrix),se.setValue(N,"normalMatrix",U.normalMatrix),se.setValue(N,"modelMatrix",U.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Ie=k.uniformsGroups;for(let di=0,fi=Ie.length;di<fi;di++){const ma=Ie[di];L.update(ma,ze),L.bind(ma,ze)}}return ze}function hl(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function ul(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(M,I,z){bt.get(M.texture).__webglTexture=I,bt.get(M.depthTexture).__webglTexture=z;const k=bt.get(M);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=z===void 0,k.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,I){const z=bt.get(M);z.__webglFramebuffer=I,z.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,z=0){D=M,C=I,A=z;let k=!0,U=null,it=!1,ct=!1;if(M){const Mt=bt.get(M);if(Mt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(N.FRAMEBUFFER,null),k=!1;else if(Mt.__webglFramebuffer===void 0)T.setupRenderTarget(M);else if(Mt.__hasExternalTextures)T.rebindTextures(M,bt.get(M.texture).__webglTexture,bt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const xt=M.depthTexture;if(Mt.__boundDepthTexture!==xt){if(xt!==null&&bt.has(xt)&&(M.width!==xt.image.width||M.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(M)}}const Pt=M.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ct=!0);const Ut=bt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ut[I])?U=Ut[I][z]:U=Ut[I],it=!0):M.samples>0&&T.useMultisampledRTT(M)===!1?U=bt.get(M).__webglMultisampledFramebuffer:Array.isArray(Ut)?U=Ut[z]:U=Ut,R.copy(M.viewport),G.copy(M.scissor),B=M.scissorTest}else R.copy(St).multiplyScalar(H).floor(),G.copy(Dt).multiplyScalar(H).floor(),B=Kt;if(wt.bindFramebuffer(N.FRAMEBUFFER,U)&&k&&wt.drawBuffers(M,U),wt.viewport(R),wt.scissor(G),wt.setScissorTest(B),it){const Mt=bt.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,Mt.__webglTexture,z)}else if(ct){const Mt=bt.get(M.texture),Pt=I||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Mt.__webglTexture,z||0,Pt)}y=-1},this.readRenderTargetPixels=function(M,I,z,k,U,it,ct){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=bt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ct!==void 0&&(_t=_t[ct]),_t){wt.bindFramebuffer(N.FRAMEBUFFER,_t);try{const Mt=M.texture,Pt=Mt.format,Ut=Mt.type;if(!Ht.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-k&&z>=0&&z<=M.height-U&&N.readPixels(I,z,k,U,Ot.convert(Pt),Ot.convert(Ut),it)}finally{const Mt=D!==null?bt.get(D).__webglFramebuffer:null;wt.bindFramebuffer(N.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(M,I,z,k,U,it,ct){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=bt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ct!==void 0&&(_t=_t[ct]),_t){const Mt=M.texture,Pt=Mt.format,Ut=Mt.type;if(!Ht.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=M.width-k&&z>=0&&z<=M.height-U){wt.bindFramebuffer(N.FRAMEBUFFER,_t);const xt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,xt),N.bufferData(N.PIXEL_PACK_BUFFER,it.byteLength,N.STREAM_READ),N.readPixels(I,z,k,U,Ot.convert(Pt),Ot.convert(Ut),0);const Zt=D!==null?bt.get(D).__webglFramebuffer:null;wt.bindFramebuffer(N.FRAMEBUFFER,Zt);const ee=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await vc(N,ee,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,xt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,it),N.deleteBuffer(xt),N.deleteSync(ee),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,I=null,z=0){M.isTexture!==!0&&(wn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,M=arguments[1]);const k=Math.pow(2,-z),U=Math.floor(M.image.width*k),it=Math.floor(M.image.height*k),ct=I!==null?I.x:0,_t=I!==null?I.y:0;T.setTexture2D(M,0),N.copyTexSubImage2D(N.TEXTURE_2D,z,0,0,ct,_t,U,it),wt.unbindTexture()},this.copyTextureToTexture=function(M,I,z=null,k=null,U=0){M.isTexture!==!0&&(wn("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,M=arguments[1],I=arguments[2],U=arguments[3]||0,z=null);let it,ct,_t,Mt,Pt,Ut,xt,Zt,ee;const ne=M.isCompressedTexture?M.mipmaps[U]:M.image;z!==null?(it=z.max.x-z.min.x,ct=z.max.y-z.min.y,_t=z.isBox3?z.max.z-z.min.z:1,Mt=z.min.x,Pt=z.min.y,Ut=z.isBox3?z.min.z:0):(it=ne.width,ct=ne.height,_t=ne.depth||1,Mt=0,Pt=0,Ut=0),k!==null?(xt=k.x,Zt=k.y,ee=k.z):(xt=0,Zt=0,ee=0);const Ae=Ot.convert(I.format),$t=Ot.convert(I.type);let Et;I.isData3DTexture?(T.setTexture3D(I,0),Et=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(T.setTexture2DArray(I,0),Et=N.TEXTURE_2D_ARRAY):(T.setTexture2D(I,0),Et=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);const ti=N.getParameter(N.UNPACK_ROW_LENGTH),Jt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ze=N.getParameter(N.UNPACK_SKIP_PIXELS),Gi=N.getParameter(N.UNPACK_SKIP_ROWS),Re=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ne.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ne.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Mt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Pt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ut);const _n=M.isDataArrayTexture||M.isData3DTexture,se=I.isDataArrayTexture||I.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){const qe=bt.get(M),Mn=bt.get(I),Ie=bt.get(qe.__renderTarget),di=bt.get(Mn.__renderTarget);wt.bindFramebuffer(N.READ_FRAMEBUFFER,Ie.__webglFramebuffer),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let fi=0;fi<_t;fi++)_n&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,bt.get(M).__webglTexture,U,Ut+fi),M.isDepthTexture?(se&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,bt.get(I).__webglTexture,U,ee+fi),N.blitFramebuffer(Mt,Pt,it,ct,xt,Zt,it,ct,N.DEPTH_BUFFER_BIT,N.NEAREST)):se?N.copyTexSubImage3D(Et,U,xt,Zt,ee+fi,Mt,Pt,it,ct):N.copyTexSubImage2D(Et,U,xt,Zt,ee+fi,Mt,Pt,it,ct);wt.bindFramebuffer(N.READ_FRAMEBUFFER,null),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else se?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(Et,U,xt,Zt,ee,it,ct,_t,Ae,$t,ne.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(Et,U,xt,Zt,ee,it,ct,_t,Ae,ne.data):N.texSubImage3D(Et,U,xt,Zt,ee,it,ct,_t,Ae,$t,ne):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,xt,Zt,it,ct,Ae,$t,ne.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,xt,Zt,ne.width,ne.height,Ae,ne.data):N.texSubImage2D(N.TEXTURE_2D,U,xt,Zt,it,ct,Ae,$t,ne);N.pixelStorei(N.UNPACK_ROW_LENGTH,ti),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Jt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ze),N.pixelStorei(N.UNPACK_SKIP_ROWS,Gi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Re),U===0&&I.generateMipmaps&&N.generateMipmap(Et),wt.unbindTexture()},this.copyTextureToTexture3D=function(M,I,z=null,k=null,U=0){return M.isTexture!==!0&&(wn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,k=arguments[1]||null,M=arguments[2],I=arguments[3],U=arguments[4]||0),wn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,I,z,k,U)},this.initRenderTarget=function(M){bt.get(M).__webglFramebuffer===void 0&&T.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?T.setTextureCube(M,0):M.isData3DTexture?T.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?T.setTexture2DArray(M,0):T.setTexture2D(M,0),wt.unbindTexture()},this.resetState=function(){C=0,A=0,D=null,wt.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}}class ia{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=i}clone(){return new ia(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Lp extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class vs extends we{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class je{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);const h=i[n],p=i[n+1]-h,f=(a-h)/p;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);const a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new mt:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new P,n=[],r=[],a=[],o=new P,l=new ae;for(let f=0;f<=t;f++){const g=f/t;n[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),p=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ve(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(ve(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(n[g],f*g)),a[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class na extends je{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new mt){const i=e,n=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Dp extends na{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function sa(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,f*=h,n(a,o,p,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+i*o}}}const ls=new P,Qs=new sa,tr=new sa,er=new sa;class Ip extends je{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new P){const i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(ls.subVectors(n[0],n[1]).add(n[0]),c=ls);const u=n[o%r],p=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(ls.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=ls),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Qs.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,g,v,m),tr.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,g,v,m),er.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Qs.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),tr.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),er.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return i.set(Qs.calc(l),tr.calc(l),er.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new P().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function go(s,t,e,i,n){const r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function Up(s,t){const e=1-s;return e*e*t}function Np(s,t){return 2*(1-s)*s*t}function Op(s,t){return s*s*t}function Pn(s,t,e,i){return Up(s,t)+Np(s,e)+Op(s,i)}function Fp(s,t){const e=1-s;return e*e*e*t}function Bp(s,t){const e=1-s;return 3*e*e*s*t}function zp(s,t){return 3*(1-s)*s*s*t}function kp(s,t){return s*s*s*t}function Ln(s,t,e,i,n){return Fp(s,t)+Bp(s,e)+zp(s,i)+kp(s,n)}class sl extends je{constructor(t=new mt,e=new mt,i=new mt,n=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new mt){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ln(t,n.x,r.x,a.x,o.x),Ln(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gp extends je{constructor(t=new P,e=new P,i=new P,n=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new P){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ln(t,n.x,r.x,a.x,o.x),Ln(t,n.y,r.y,a.y,o.y),Ln(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rl extends je{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hp extends je{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class al extends je{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Pn(t,n.x,r.x,a.x),Pn(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vp extends je{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Pn(t,n.x,r.x,a.x),Pn(t,n.y,r.y,a.y),Pn(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ol extends je{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(go(o,l.x,c.x,h.x,u.x),go(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new mt().fromArray(n))}return this}}var vo=Object.freeze({__proto__:null,ArcCurve:Dp,CatmullRomCurve3:Ip,CubicBezierCurve:sl,CubicBezierCurve3:Gp,EllipseCurve:na,LineCurve:rl,LineCurve3:Hp,QuadraticBezierCurve:al,QuadraticBezierCurve3:Vp,SplineCurve:ol});class Wp extends je{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vo[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let r=0;for(;r<n.length;){if(n[r]>=i){const a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,r=this.curves;n<r.length;n++){const a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new vo[n.type]().fromJSON(n))}return this}}class Xp extends Wp{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new rl(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const r=new al(this.currentPoint.clone(),new mt(t,e),new mt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){const o=new sl(this.currentPoint.clone(),new mt(t,e),new mt(i,n),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new ol(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){const c=new na(t,e,i,n,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ra extends Fe{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=ve(n,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new P,p=new mt,f=new P,g=new P,v=new P;let m=0,d=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,d=t[E+1].y-t[E].y,f.x=d*1,f.y=-m,f.z=d*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[E+1].x-t[E].x,d=t[E+1].y-t[E].y,f.x=d*1,f.y=-m,f.z=d*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let E=0;E<=e;E++){const b=i+E*h*n,S=Math.sin(b),O=Math.cos(b);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*S,u.y=t[C].y,u.z=t[C].x*O,a.push(u.x,u.y,u.z),p.x=E/e,p.y=C/(t.length-1),o.push(p.x,p.y);const A=l[3*C+0]*S,D=l[3*C+1],y=l[3*C+0]*O;c.push(A,D,y)}}for(let E=0;E<e;E++)for(let b=0;b<t.length-1;b++){const S=b+E*t.length,O=S,C=S+t.length,A=S+t.length+1,D=S+1;r.push(O,C,D),r.push(A,D,C)}this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("uv",new ce(o,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ra(t.points,t.segments,t.phiStart,t.phiLength)}}class xs extends ra{constructor(t=1,e=1,i=4,n=8){const r=new Xp;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:n}}static fromJSON(t){return new xs(t.radius,t.length,t.capSegments,t.radialSegments)}}class aa extends Fe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new P,h=new mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){const f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new aa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ee extends Fe{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),r=Math.floor(r);const h=[],u=[],p=[],f=[];let g=0;const v=[],m=i/2;let d=0;E(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(p,3)),this.setAttribute("uv",new ce(f,2));function E(){const S=new P,O=new P;let C=0;const A=(e-t)/i;for(let D=0;D<=r;D++){const y=[],x=D/r,R=x*(e-t)+t;for(let G=0;G<=n;G++){const B=G/n,X=B*l+o,K=Math.sin(X),W=Math.cos(X);O.x=R*K,O.y=-x*i+m,O.z=R*W,u.push(O.x,O.y,O.z),S.set(K,A,W).normalize(),p.push(S.x,S.y,S.z),f.push(B,1-x),y.push(g++)}v.push(y)}for(let D=0;D<n;D++)for(let y=0;y<r;y++){const x=v[y][D],R=v[y+1][D],G=v[y+1][D+1],B=v[y][D+1];(t>0||y!==0)&&(h.push(x,R,B),C+=3),(e>0||y!==r-1)&&(h.push(R,G,B),C+=3)}c.addGroup(d,C,0),d+=C}function b(S){const O=g,C=new mt,A=new P;let D=0;const y=S===!0?t:e,x=S===!0?1:-1;for(let G=1;G<=n;G++)u.push(0,m*x,0),p.push(0,x,0),f.push(.5,.5),g++;const R=g;for(let G=0;G<=n;G++){const X=G/n*l+o,K=Math.cos(X),W=Math.sin(X);A.x=y*W,A.y=m*x,A.z=y*K,u.push(A.x,A.y,A.z),p.push(0,x,0),C.x=K*.5+.5,C.y=W*.5*x+.5,f.push(C.x,C.y),g++}for(let G=0;G<n;G++){const B=O+G,X=R+G;S===!0?h.push(X,X+1,B):h.push(X+1,X,B),D+=3}c.addGroup(d,D,S===!0?1:2),d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _e extends Fe{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new P,p=new P,f=[],g=[],v=[],m=[];for(let d=0;d<=i;d++){const E=[],b=d/i;let S=0;d===0&&a===0?S=.5/e:d===i&&l===Math.PI&&(S=-.5/e);for(let O=0;O<=e;O++){const C=O/e;u.x=-t*Math.cos(n+C*r)*Math.sin(a+b*o),u.y=t*Math.cos(a+b*o),u.z=t*Math.sin(n+C*r)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(C+S,1-b),E.push(c++)}h.push(E)}for(let d=0;d<i;d++)for(let E=0;E<e;E++){const b=h[d][E+1],S=h[d][E],O=h[d+1][E],C=h[d+1][E+1];(d!==0||a>0)&&f.push(b,S,C),(d!==i-1||l<Math.PI)&&f.push(S,O,C)}this.setIndex(f),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class oa extends Fe{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);const a=[],o=[],l=[],c=[],h=new P,u=new P,p=new P;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){const v=g/n*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){const v=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,d=(n+1)*(f-1)+g,E=(n+1)*f+g;a.push(v,m,E),a.push(m,d,E)}this.setIndex(a),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oa(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Tt extends Bn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zo,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ll extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class qp extends ll{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ir=new ae,_o=new P,Mo=new P;class Yp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ta,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;_o.setFromMatrixPosition(t.matrixWorld),e.position.copy(_o),Mo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mo),e.updateMatrixWorld(),ir.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ir),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ir)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Zp extends Yp{constructor(){super(new jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kp extends ll{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new Zp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xr);const ge={SMALL:{mode:"SMALL",scale:.5,height:.9,radius:.28,weight:.42,jumpVelocity:8.6,launchSpeedMult:.85,bounceMult:.82,label:"TINY"},NORMAL:{mode:"NORMAL",scale:1,height:1.8,radius:.54,weight:1,jumpVelocity:11.4,launchSpeedMult:1,bounceMult:1,label:"NORMAL"},GIANT:{mode:"GIANT",scale:1.5,height:2.7,radius:.82,weight:2.45,jumpVelocity:16,launchSpeedMult:1.28,bounceMult:1.32,label:"GIANT"}},Bt=7.2,bn=11.6,xo=23.2,$p=34,ue=6.2,nr={low_gravity:{id:"low_gravity",title:"LOW GRAVITY",shortDesc:"FLOATY JUMPS!",color:"#38bdf8",skyTop:3874191,skyBottom:8246268,fogColor:6797559,duration:8.5,gravityMult:.56,bounceMult:1.15,frictionMult:1,lavaActive:!1,worldScale:1,reverseGravity:!1,rotationAmplitude:0},high_gravity:{id:"high_gravity",title:"HIGH GRAVITY",shortDesc:"HEAVY! WATCH BRIDGES!",color:"#f97316",skyTop:10105874,skyBottom:16628340,fogColor:16096854,duration:7.5,gravityMult:1.48,bounceMult:.72,frictionMult:1.18,lavaActive:!1,worldScale:1,reverseGravity:!1,rotationAmplitude:0},bounce_world:{id:"bounce_world",title:"BOUNCE WORLD",shortDesc:"SUPER BOUNCY FLOORS!",color:"#ec4899",skyTop:8788367,skyBottom:16361684,fogColor:15764672,duration:8,gravityMult:.94,bounceMult:1.95,frictionMult:.9,lavaActive:!1,worldScale:1,reverseGravity:!1,rotationAmplitude:0},slippery_world:{id:"slippery_world",title:"SLIPPERY WORLD",shortDesc:"ICY! GIANT SLIDES!",color:"#22d3ee",skyTop:947344,skyBottom:13630206,fogColor:10875900,duration:8,gravityMult:1,bounceMult:1,frictionMult:.24,lavaActive:!1,worldScale:1,reverseGravity:!1,rotationAmplitude:0},lava_rising:{id:"lava_rising",title:"LAVA RISING!",shortDesc:"FLOOR IS LAVA!",color:"#ef4444",skyTop:8330525,skyBottom:16486972,fogColor:14242616,duration:8.5,gravityMult:1,bounceMult:1,frictionMult:1,lavaActive:!0,worldScale:1,reverseGravity:!1,rotationAmplitude:0},giant_world:{id:"giant_world",title:"GIANT WORLD",shortDesc:"MEGA OBSTACLES!",color:"#a855f7",skyTop:5774471,skyBottom:14202110,fogColor:12616956,duration:8,gravityMult:1,bounceMult:1,frictionMult:1,lavaActive:!1,worldScale:1.24,reverseGravity:!1,rotationAmplitude:0},reverse_gravity:{id:"reverse_gravity",title:"REVERSE GRAVITY",shortDesc:"UPSIDE-DOWN RUN!",color:"#10b981",skyTop:413243,skyBottom:7268279,fogColor:3462041,duration:7.5,gravityMult:.92,bounceMult:1,frictionMult:1,lavaActive:!1,worldScale:1,reverseGravity:!0,rotationAmplitude:0},chaos_rotation:{id:"chaos_rotation",title:"CHAOS ROTATION",shortDesc:"WHOA! SPINNING WORLD!",color:"#eab308",skyTop:1981066,skyBottom:16707722,fogColor:6333946,duration:8,gravityMult:1,bounceMult:1,frictionMult:.72,lavaActive:!1,worldScale:1,reverseGravity:!1,rotationAmplitude:.2}},Vr=[{id:"coral",name:"BLOOP",cost:0,body:16734815,limb:16728136,accent:16765286,belly:16771286,sprout:4906624,swatch:"linear-gradient(135deg,#ff5a5f 60%,#ffd166 100%)"},{id:"mint",name:"MOCHI",cost:50,body:3003583,limb:889992,accent:16707722,belly:15793658,sprout:16478597,swatch:"linear-gradient(135deg,#2dd4bf 60%,#f0fdfa 100%)"},{id:"berry",name:"BUBBLES",cost:100,body:16731533,limb:14753140,accent:3729663,belly:16773366,sprout:16638023,swatch:"linear-gradient(135deg,#ff4d8d 60%,#38e8ff 100%)"},{id:"grape",name:"JELLY",cost:160,body:9133302,limb:7153881,accent:10741301,belly:15591934,sprout:3718648,swatch:"linear-gradient(135deg,#8b5cf6 60%,#a3e635 100%)"},{id:"gold",name:"TROPHY",cost:250,body:16498468,limb:14251782,accent:16734815,belly:16710083,sprout:4906624,swatch:"linear-gradient(135deg,#fbbf24 50%,#fff7ae 100%)"}],Jp=[{id:"classic",name:"CLASSIC",cost:0,icon:"😄"},{id:"cool",name:"SHADES",cost:80,icon:"😎"},{id:"derpy",name:"DERPY",cost:120,icon:"🤪"},{id:"ninja",name:"FIERCE",cost:180,icon:"😤"}],Wr=[{id:"none",name:"CLEAN",cost:0,icon:"💨",colors:[]},{id:"confetti",name:"SPARKLE",cost:60,icon:"✨",colors:[16766011,16731533,3718648,4906624]},{id:"bubble",name:"BUBBLES",cost:110,icon:"🫧",colors:[6809849,14742270,16777215]},{id:"fire",name:"TURBO",cost:190,icon:"🔥",colors:[16734751,16758531,16774064]}],So="size_matters_chaos_run_v2",cs={bestScore:0,bestDistance:0,totalCoins:0,sfxMuted:!1,musicMuted:!1,unlockedSkins:["coral"],unlockedFaces:["classic"],unlockedTrails:["none"],equippedSkin:"coral",equippedFace:"classic",equippedTrail:"none"};class jp{constructor(){w(this,"data");this.data=this.load()}load(){try{const t=window.localStorage.getItem(So)||window.localStorage.getItem("size_matters_chaos_run_v1");if(!t)return this.cloneDefault();const e=JSON.parse(t),i=Array.isArray(e.unlockedSkins)?Array.from(new Set(["coral",...e.unlockedSkins])):["coral"],n=Array.isArray(e.unlockedFaces)?Array.from(new Set(["classic",...e.unlockedFaces])):["classic"],r=Array.isArray(e.unlockedTrails)?Array.from(new Set(["none",...e.unlockedTrails])):["none"],a=e.equippedSkin&&i.includes(e.equippedSkin)?e.equippedSkin:"coral",o=e.equippedFace&&n.includes(e.equippedFace)?e.equippedFace:"classic",l=e.equippedTrail&&r.includes(e.equippedTrail)?e.equippedTrail:"none";return{bestScore:Number.isFinite(e.bestScore)?Math.max(0,Math.floor(e.bestScore)):0,bestDistance:Number.isFinite(e.bestDistance)?Math.max(0,Math.floor(e.bestDistance)):0,totalCoins:Number.isFinite(e.totalCoins)?Math.max(0,Math.floor(e.totalCoins)):0,sfxMuted:!!e.sfxMuted,musicMuted:!!e.musicMuted,unlockedSkins:i,unlockedFaces:n,unlockedTrails:r,equippedSkin:a,equippedFace:o,equippedTrail:l}}catch{return this.cloneDefault()}}cloneDefault(){return{...cs,unlockedSkins:[...cs.unlockedSkins],unlockedFaces:[...cs.unlockedFaces],unlockedTrails:[...cs.unlockedTrails]}}persist(){try{window.localStorage.setItem(So,JSON.stringify(this.data))}catch{}}getData(){return this.data}addCoins(t){return t<=0?this.data.totalCoins:(this.data.totalCoins+=Math.floor(t),this.persist(),this.data.totalCoins)}updateBest(t,e){let i=!1;const n=Math.floor(t),r=Math.floor(e);return n>this.data.bestScore&&(this.data.bestScore=n,i=!0),r>this.data.bestDistance&&(this.data.bestDistance=r),this.persist(),i}setSfxMuted(t){this.data.sfxMuted=t,this.persist()}setMusicMuted(t){this.data.musicMuted=t,this.persist()}buyOrEquipSkin(t,e){return this.data.unlockedSkins.includes(t)?(this.data.equippedSkin=t,this.persist(),"equipped"):this.data.totalCoins<e?"insufficient":(this.data.totalCoins-=e,this.data.unlockedSkins.push(t),this.data.equippedSkin=t,this.persist(),"bought")}buyOrEquipFace(t,e){return this.data.unlockedFaces.includes(t)?(this.data.equippedFace=t,this.persist(),"equipped"):this.data.totalCoins<e?"insufficient":(this.data.totalCoins-=e,this.data.unlockedFaces.push(t),this.data.equippedFace=t,this.persist(),"bought")}buyOrEquipTrail(t,e){return this.data.unlockedTrails.includes(t)?(this.data.equippedTrail=t,this.persist(),"equipped"):this.data.totalCoins<e?"insufficient":(this.data.totalCoins-=e,this.data.unlockedTrails.push(t),this.data.equippedTrail=t,this.persist(),"bought")}}class Qp{constructor(t=!1,e=!1){w(this,"ctx",null);w(this,"sfxMuted");w(this,"musicMuted");w(this,"musicTimer",null);w(this,"musicStep",0);w(this,"musicPlaying",!1);w(this,"lastFootstepTime",0);w(this,"melody",[523.25,0,659.25,783.99,659.25,0,587.33,523.25,440,0,523.25,659.25,587.33,0,783.99,0,523.25,659.25,783.99,880,783.99,659.25,587.33,0,523.25,0,392,440,523.25,0,0,0]);w(this,"bass",[130.81,0,196,0,146.83,0,196,0,110,0,164.81,0,146.83,0,196,0,130.81,0,196,0,174.61,0,196,0,130.81,0,196,0,130.81,0,196,0]);this.sfxMuted=t,this.musicMuted=e}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setSfxMuted(t){this.sfxMuted=t}setMusicMuted(t){this.musicMuted=t,t?this.stopMusicLoop():this.musicPlaying&&this.startMusicLoop()}isSfxMuted(){return this.sfxMuted}isMusicMuted(){return this.musicMuted}startMusic(){this.musicPlaying=!0,this.musicMuted||this.startMusicLoop()}stopMusic(){this.musicPlaying=!1,this.stopMusicLoop()}startMusicLoop(){this.musicTimer===null&&(this.musicTimer=window.setInterval(()=>{if(this.musicMuted||!this.ctx||this.ctx.state!=="running")return;const t=this.ctx.currentTime,e=this.musicStep%this.melody.length,i=this.melody[e],n=this.bass[e];i>0&&this.playTone(i,"triangle",.11,.045,t,i*1.01),n>0&&this.playTone(n,"sine",.16,.06,t,n*.99),e%4===2&&this.playNoise(.03,.014,3800),this.musicStep++},155))}stopMusicLoop(){this.musicTimer!==null&&(window.clearInterval(this.musicTimer),this.musicTimer=null)}playTone(t,e,i,n,r,a){if(!this.ctx||this.ctx.state!=="running")return;const o=r??this.ctx.currentTime,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=e,l.frequency.setValueAtTime(t,o),a!==void 0&&l.frequency.exponentialRampToValueAtTime(Math.max(40,a),o+i),c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(n,o+.012),c.gain.exponentialRampToValueAtTime(1e-4,o+i),l.connect(c),c.connect(this.ctx.destination),l.start(o),l.stop(o+i+.02)}playNoise(t,e,i=1200){if(!this.ctx||this.ctx.state!=="running")return;const n=Math.floor(this.ctx.sampleRate*t),r=this.ctx.createBuffer(1,n,this.ctx.sampleRate),a=r.getChannelData(0);for(let u=0;u<n;u++)a[u]=Math.random()*2-1;const o=this.ctx.createBufferSource();o.buffer=r;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=i,l.Q.value=1.2;const c=this.ctx.createGain(),h=this.ctx.currentTime;c.gain.setValueAtTime(e,h),c.gain.exponentialRampToValueAtTime(1e-4,h+t),o.connect(l),l.connect(c),c.connect(this.ctx.destination),o.start(h)}playClick(){this.sfxMuted||(this.unlock(),this.playTone(540,"triangle",.08,.14,void 0,760))}playShrink(){this.sfxMuted||(this.unlock(),this.playTone(680,"sine",.16,.16,void 0,250),this.playTone(1020,"triangle",.09,.07,void 0,420))}playGrow(){this.sfxMuted||(this.unlock(),this.playTone(190,"sawtooth",.2,.09,void 0,540),this.playTone(260,"sine",.22,.15,void 0,620))}playCoin(t=1){if(this.sfxMuted)return;this.unlock();const e=Math.min(1.5,1+(t-1)*.05),i=this.ctx?.currentTime??0;this.playTone(880*e,"sine",.09,.13,i,1180*e),this.playTone(1320*e,"triangle",.14,.11,i+.05,1560*e)}playFootstep(t,e=!1){if(this.sfxMuted||!this.ctx||this.ctx.state!=="running")return;const i=performance.now(),n=t<.7?e?115:130:t>1.2?250:185;if(i-this.lastFootstepTime<n)return;this.lastFootstepTime=i;const r=t<.7?e?390:290:t>1.2?e?68:95:165,a=t>1.2?e?.17:.11:.05;this.playTone(r,"sine",t>1.2&&e?.11:.06,a,void 0,r*.5)}playJump(t){if(this.sfxMuted)return;this.unlock();const e=t<.7?360:t>1.2?170:250;this.playTone(e,"sine",.2,.14,void 0,e*2.2)}playBounce(t=1){if(this.sfxMuted)return;this.unlock();const e=560+t*160;this.playTone(190,"sine",.26,.18,void 0,e),this.playTone(280,"triangle",.18,.09,void 0,e*1.15)}playLand(t){if(this.sfxMuted)return;const e=t<.7?210:t>1.2?78:125;this.playTone(e,"triangle",.1,t>1.2?.16:.08,void 0,48),t>1.2&&this.playNoise(.11,.08,420)}playSmash(){this.sfxMuted||(this.unlock(),this.playNoise(.28,.24,650),this.playTone(140,"sawtooth",.22,.18,void 0,48),this.playTone(320,"square",.1,.08,void 0,90))}playPush(){this.sfxMuted||(this.unlock(),this.playNoise(.22,.13,360),this.playTone(120,"triangle",.18,.14,void 0,82))}playBump(){this.sfxMuted||(this.unlock(),this.playTone(180,"square",.09,.08,void 0,110))}playCrack(){this.sfxMuted||(this.playNoise(.1,.09,1800),this.playTone(210,"triangle",.08,.08,void 0,100))}playChaosWarning(){if(this.sfxMuted)return;this.unlock();const t=this.ctx?.currentTime??0;this.playTone(520,"square",.1,.07,t,620),this.playTone(520,"square",.1,.07,t+.18,660)}playChaosStart(){if(this.sfxMuted)return;this.unlock();const t=this.ctx?.currentTime??0;this.playTone(320,"sawtooth",.22,.09,t,780),this.playTone(480,"triangle",.28,.11,t+.08,980)}playPurchase(){if(this.sfxMuted)return;this.unlock();const t=this.ctx?.currentTime??0;this.playTone(523.25,"triangle",.09,.14,t,659.25),this.playTone(659.25,"triangle",.1,.14,t+.08,783.99),this.playTone(1046.5,"sine",.2,.16,t+.16,1174.6)}playFlip(){if(this.sfxMuted)return;this.unlock();const t=this.ctx?.currentTime??0;this.playTone(260,"sine",.28,.14,t,780),this.playTone(620,"triangle",.24,.09,t+.06,220)}playGameOver(){if(this.sfxMuted)return;this.unlock();const t=this.ctx?.currentTime??0;this.playTone(440,"triangle",.18,.16,t,320),this.playTone(320,"triangle",.2,.15,t+.14,210),this.playTone(200,"sawtooth",.38,.12,t+.28,95),this.playNoise(.2,.12,500)}}class tm{constructor(){w(this,"modifiers",{gravityMult:1,bounceMult:1,frictionMult:1,lavaActive:!1,worldScale:1,reverseGravity:!1,rotationAmplitude:0})}reset(){this.modifiers.gravityMult=1,this.modifiers.bounceMult=1,this.modifiers.frictionMult=1,this.modifiers.lavaActive=!1,this.modifiers.worldScale=1,this.modifiers.reverseGravity=!1,this.modifiers.rotationAmplitude=0}applyChaosEvents(t){if(this.reset(),t.length!==0){for(const e of t)this.modifiers.gravityMult*=e.gravityMult,this.modifiers.bounceMult*=e.bounceMult,this.modifiers.frictionMult*=e.frictionMult,this.modifiers.lavaActive=this.modifiers.lavaActive||e.lavaActive,this.modifiers.worldScale=Math.max(this.modifiers.worldScale,e.worldScale),this.modifiers.reverseGravity=this.modifiers.reverseGravity||e.reverseGravity,this.modifiers.rotationAmplitude=Math.max(this.modifiers.rotationAmplitude,e.rotationAmplitude);this.modifiers.gravityMult=Math.max(.5,Math.min(1.65,this.modifiers.gravityMult)),this.modifiers.bounceMult=Math.max(.68,Math.min(2.15,this.modifiers.bounceMult)),this.modifiers.frictionMult=Math.max(.22,Math.min(1.25,this.modifiers.frictionMult))}}getModifiers(){return this.modifiers}getEffectiveGravity(t){const e=.88+Math.min(t,2.6)*.085;return $p*this.modifiers.gravityMult*e}getJumpVelocity(t,e=!1){const i=this.modifiers.gravityMult;if(e){const n=i>1.2?1.08:i<.7?.9:1;return t*n*Math.min(1.35,.78+this.modifiers.bounceMult*.22)}return t}getLandingBounceVelocity(t,e){return this.modifiers.bounceMult<=1.08?0:Math.min(19.5,Math.max(7.2,Math.abs(t)*.78))*(this.modifiers.bounceMult*.56)*e}getSlipFactor(t){return this.modifiers.frictionMult>=.8?0:(1-this.modifiers.frictionMult)*(t?1.45:.72)}}class em{constructor(t,e){w(this,"distance",0);w(this,"bonusPoints",0);w(this,"coinsRun",0);w(this,"coinCombo",0);w(this,"coinComboTimer",0);w(this,"bestScore");w(this,"bestDistance");this.bestScore=t,this.bestDistance=e}reset(t,e){this.distance=0,this.bonusPoints=0,this.coinsRun=0,this.coinCombo=0,this.coinComboTimer=0,this.bestScore=t,this.bestDistance=e}update(t,e){this.distance=Math.max(this.distance,e),this.coinComboTimer>0&&(this.coinComboTimer-=t,this.coinComboTimer<=0&&(this.coinCombo=0))}addCoin(){this.coinsRun+=1,this.coinCombo+=1,this.coinComboTimer=1.6;const t=10+Math.min(20,(this.coinCombo-1)*2);return this.bonusPoints+=t,this.coinCombo}addBonus(t){this.bonusPoints+=Math.floor(t)}getDistance(){return Math.floor(this.distance)}getScore(){return Math.floor(this.distance*10+this.bonusPoints)}getCoinsRun(){return this.coinsRun}getBestScore(){return Math.max(this.bestScore,this.getScore())}getBestDistance(){return Math.max(this.bestDistance,this.getDistance())}}class im{constructor(t){w(this,"group",new Yt);w(this,"pool",[]);w(this,"boxGeo",new vt(.32,.32,.32));w(this,"sphereGeo",new _e(.18,7,7));w(this,"matCache",new Map);w(this,"maxParticles",140);t.add(this.group);for(let e=0;e<this.maxParticles;e++){const i=this.getMaterial(16777215),n=new Y(this.boxGeo,i);n.visible=!1,this.group.add(n),this.pool.push({mesh:n,vx:0,vy:0,vz:0,rotX:0,rotY:0,rotZ:0,life:0,maxLife:1,gravity:22,scale0:1,shrink:!0,active:!1})}}getMaterial(t){let e=this.matCache.get(t);return e||(e=new Tt({color:t,roughness:.45,metalness:.05}),this.matCache.set(t,e)),e}spawn(t,e,i,n,r,a,o,l,c,h,u=!1,p=!0){const f=this.pool.find(g=>!g.active);f&&(f.active=!0,f.mesh.visible=!0,f.mesh.geometry=u?this.sphereGeo:this.boxGeo,f.mesh.material=this.getMaterial(o),f.mesh.position.set(t,e,i),f.mesh.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),f.mesh.scale.setScalar(l),f.vx=n,f.vy=r,f.vz=a,f.rotX=(Math.random()-.5)*14,f.rotY=(Math.random()-.5)*14,f.rotZ=(Math.random()-.5)*14,f.life=c,f.maxLife=c,f.gravity=h,f.scale0=l,f.shrink=p)}burstSmash(t,e,i,n=16739146,r=!1){const a=[n,16765286,16777215,16748459],o=r?34:24;for(let l=0;l<o;l++){const c=a[l%a.length];this.spawn(t+(Math.random()-.5)*(r?5.2:3.8),e+Math.random()*(r?3.2:2.4),i+(Math.random()-.5)*.9,(Math.random()-.5)*(r?18:14),(r?6:4)+Math.random()*(r?14:11),-6-Math.random()*(r?18:14),c,(r?1.15:.75)+Math.random()*(r?1.55:1.15),(r?.85:.7)+Math.random()*.55,28,!1,!0)}}burstCoin(t,e,i){for(let n=0;n<8;n++){const r=n/8*Math.PI*2;this.spawn(t,e,i,Math.cos(r)*(2.5+Math.random()*2.2),2.5+Math.random()*3.2,Math.sin(r)*(2.5+Math.random()*2.2),n%2===0?16766011:16777215,.48+Math.random()*.35,.35+Math.random()*.18,12,!0,!0)}}burstSizeShift(t,e,i,n){const r=n?16749099:2282478,a=12;for(let o=0;o<a;o++){const l=o/a*Math.PI*2,c=n?5.2:3.2;this.spawn(t+Math.cos(l)*(n?.5:.9),e+.5+Math.random()*.8,i+Math.sin(l)*(n?.5:.9),Math.cos(l)*c,1.5+Math.random()*2.6,Math.sin(l)*c,o%3===0?16777215:r,n?.72:.44,.32+Math.random()*.18,5,!0,!0)}}burstLandDust(t,e,i,n){const r=Math.min(12,Math.max(4,Math.floor(n*7)));for(let a=0;a<r;a++){const o=a/r*Math.PI*2+Math.random()*.4;this.spawn(t+Math.cos(o)*.4*n,e+.12,i+Math.sin(o)*.4*n,Math.cos(o)*(2.2+Math.random()*2.6)*Math.max(.7,n*.8),.8+Math.random()*2.1,Math.sin(o)*(1.8+Math.random()*2),16775149,.5+Math.random()*.45*n,.28+Math.random()*.16,4,!0,!0)}}burstBonk(t,e,i){for(let n=0;n<16;n++){const r=n/16*Math.PI*2;this.spawn(t,e+.7,i,Math.cos(r)*(4+Math.random()*5),3+Math.random()*6,Math.sin(r)*(3+Math.random()*5)+3,n%2===0?16731501:16769126,.65+Math.random()*.45,.48+Math.random()*.28,18,!1,!0)}}burstBridgeCrumb(t,e,i){for(let n=0;n<7;n++)this.spawn(t+(Math.random()-.5)*3,e,i+(Math.random()-.5)*1.4,(Math.random()-.5)*4,1.5+Math.random()*3.2,(Math.random()-.5)*3,n%2===0?14262363:10249796,.5+Math.random()*.5,.55+Math.random()*.35,24,!1,!0)}spawnTrailDot(t,e,i,n,r,a=1.6){this.spawn(t+(Math.random()-.5)*.65*Math.max(.7,r),e+.18+Math.random()*.55*r,i+.35+Math.random()*.3,(Math.random()-.5)*1.4,a+Math.random()*1.6,1.2+Math.random()*1.2,n,.34+Math.random()*.25*Math.min(1.4,r),.42+Math.random()*.18,a>2?-2:3,!0,!0)}spawnLavaEmber(t){const e=[16729344,16747520,16766011,16739146],i=e[Math.floor(Math.random()*e.length)],n=Math.random()>.5?1:-1,r=Math.random()<.45,a=r?n*(2.2+Math.random()*4.5):n*(3.6+Math.random()*6.5),o=r?.4+Math.random()*1.4:-1.2+Math.random()*1.4,l=r?t+4.4+Math.random()*2:t-Math.random()*34;this.spawn(a,o,l,(Math.random()-.5)*2.4,3.5+Math.random()*4.2,r?-4.5-Math.random()*4:(Math.random()-.5)*1.8,i,.32+Math.random()*.36,.7+Math.random()*.55,-2.2,!0,!0)}spawnHeavyGravityStreak(t){const e=this.pool.find(a=>!a.active);if(!e)return;const i=[16347926,16486972,16638023],n=i[Math.floor(Math.random()*i.length)],r=Math.random()>.5?1:-1;e.active=!0,e.mesh.visible=!0,e.mesh.geometry=this.boxGeo,e.mesh.material=this.getMaterial(n),e.mesh.position.set(r*(3.2+Math.random()*5.2),6.5+Math.random()*2.5,t-Math.random()*26),e.mesh.rotation.set(0,0,0),e.mesh.scale.set(.22,2.8+Math.random()*2.2,.22),e.vx=0,e.vy=-18-Math.random()*8,e.vz=0,e.rotX=0,e.rotY=0,e.rotZ=0,e.life=.48,e.maxLife=.48,e.gravity=16,e.scale0=1,e.shrink=!1}update(t){for(let e=0;e<this.pool.length;e++){const i=this.pool[e];if(i.active){if(i.life-=t,i.life<=0){i.active=!1,i.mesh.visible=!1;continue}if(i.vy-=i.gravity*t,i.mesh.position.x+=i.vx*t,i.mesh.position.y+=i.vy*t,i.mesh.position.z+=i.vz*t,i.mesh.rotation.x+=i.rotX*t,i.mesh.rotation.y+=i.rotY*t,i.mesh.rotation.z+=i.rotZ*t,i.shrink){const n=Math.max(.01,i.life/i.maxLife);i.mesh.scale.setScalar(i.scale0*n)}}}}clear(){for(const t of this.pool)t.active=!1,t.mesh.visible=!1}}class nm{constructor(){w(this,"targetMode","NORMAL");w(this,"currentScale",1);w(this,"scaleVelocity",0);w(this,"squash",0);w(this,"squashVelocity",0);w(this,"heavySquash",0);w(this,"heavySquashTarget",0);w(this,"ceilingBlockedFeedbackCooldown",0)}reset(){this.targetMode="NORMAL",this.currentScale=1,this.scaleVelocity=0,this.squash=0,this.squashVelocity=0,this.heavySquash=0,this.heavySquashTarget=0,this.ceilingBlockedFeedbackCooldown=0}setHeavySquash(t){this.heavySquashTarget=t}setTargetSize(t){if(this.targetMode===t)return!1;const e=this.currentScale;return this.targetMode=t,ge[t].scale>e?this.squashVelocity+=6.2:this.squashVelocity-=7,!0}addSquashImpulse(t){this.squashVelocity+=t}update(t,e,i){this.ceilingBlockedFeedbackCooldown>0&&(this.ceilingBlockedFeedbackCooldown-=t);const n=ge.NORMAL.height;let r=ge[this.targetMode].scale;if(e!==null){const c=Math.max(.42,(e-.08)/n);r>c&&(r=c,this.ceilingBlockedFeedbackCooldown<=0&&this.targetMode!=="SMALL"&&(this.squash=.28,this.ceilingBlockedFeedbackCooldown=.38,i?.()))}const o=(r-this.currentScale)*175;this.scaleVelocity+=o*t,this.scaleVelocity*=Math.exp(-16.5*t),this.currentScale=Math.max(.4,Math.min(1.68,this.currentScale+this.scaleVelocity*t));const l=-this.squash*145;this.squashVelocity+=l*t,this.squashVelocity*=Math.exp(-12.5*t),this.squash=Math.max(-.34,Math.min(.42,this.squash+this.squashVelocity*t)),this.heavySquash+=(this.heavySquashTarget-this.heavySquash)*(1-Math.exp(-7.5*t))}getTargetMode(){return this.targetMode}getCurrentScale(){return this.currentScale}getEffectiveMode(){return this.currentScale<=.72?"SMALL":this.currentScale>=1.22?"GIANT":"NORMAL"}getCollisionHeight(){const t=1-this.squash*.45;return Math.max(.75,ge.NORMAL.height*this.currentScale*Math.min(1.15,Math.max(.78,t)))}getCollisionRadius(){return ge.NORMAL.radius*this.currentScale}getWeight(){return Math.pow(this.currentScale,2.2)}getJumpVelocity(){const t=this.currentScale;if(t<=1){const i=(t-.5)/.5;return ge.SMALL.jumpVelocity+(ge.NORMAL.jumpVelocity-ge.SMALL.jumpVelocity)*Math.max(0,i)}const e=(t-1)/.5;return ge.NORMAL.jumpVelocity+(ge.GIANT.jumpVelocity-ge.NORMAL.jumpVelocity)*Math.min(1.15,e)}getLaunchSpeedMult(){const t=this.currentScale;if(t<=1){const i=(t-.5)/.5;return ge.SMALL.launchSpeedMult+(ge.NORMAL.launchSpeedMult-ge.SMALL.launchSpeedMult)*Math.max(0,i)}const e=(t-1)/.5;return ge.NORMAL.launchSpeedMult+(ge.GIANT.launchSpeedMult-ge.NORMAL.launchSpeedMult)*Math.min(1.15,e)}getBounceMult(){return .72+this.currentScale*.4}getTargetSpec(){return ge[this.targetMode]}getVisualScale(){const t=this.currentScale,e=Math.max(.56,1-(this.squash+this.heavySquash)),i=1/Math.sqrt(e);return{x:t*i,y:t*e,z:t*i}}isSmallEnoughForTunnel(){return this.currentScale<=.74||this.targetMode==="SMALL"&&this.currentScale<=.92}isGiantEnoughToSmash(){return this.currentScale>=1.24||this.targetMode==="GIANT"&&this.currentScale>=1.08}}class sm{constructor(t){w(this,"group",new Yt);w(this,"bodyRoot",new Yt);w(this,"torso",new Yt);w(this,"head",new Yt);w(this,"leftArm",new Yt);w(this,"rightArm",new Yt);w(this,"leftLeg",new Yt);w(this,"rightLeg",new Yt);w(this,"leftEye");w(this,"rightEye");w(this,"leftPupil");w(this,"rightPupil");w(this,"leftBrow");w(this,"rightBrow");w(this,"mouth");w(this,"shadowBlob");w(this,"shadesGroup",new Yt);w(this,"headbandGroup",new Yt);w(this,"tongueMesh");w(this,"size",new nm);w(this,"position",new P(0,0,0));w(this,"velocity",new P(0,0,0));w(this,"grounded",!0);w(this,"upsideDown",!1);w(this,"flipVisual",0);w(this,"runPhase",0);w(this,"idlePhase",0);w(this,"blinkTimer",2.4);w(this,"blinkAmount",0);w(this,"hurtShakeTimer",0);w(this,"isRagdoll",!1);w(this,"ragdollSpin",new P);w(this,"bodyMat");w(this,"limbMat");w(this,"accentMat");w(this,"bellyMat");w(this,"sproutMat");w(this,"cheekMat");w(this,"faceId","classic");w(this,"menuDemoTimer",0);w(this,"menuDemoState","NORMAL");w(this,"shopPreviewActive",!1);this.bodyMat=new Tt({color:16734815,roughness:.32,metalness:.04}),this.limbMat=new Tt({color:16728136,roughness:.34,metalness:.04}),this.accentMat=new Tt({color:16765286,roughness:.36,metalness:.08}),this.bellyMat=new Tt({color:16771286,roughness:.45,metalness:.02});const e=new Tt({color:16777215,roughness:.18,metalness:.02}),i=new Tt({color:1712696,roughness:.2,metalness:.1});this.sproutMat=new Tt({color:4906624,roughness:.38,metalness:.02}),this.cheekMat=new Tt({color:16748459,roughness:.5,transparent:!0,opacity:.78}),this.group.add(this.bodyRoot);const n=new xs(.145,.22,6,10),r=new _e(.19,10,8);this.leftLeg.position.set(-.22,.56,0);const a=new Y(n,this.limbMat);a.position.set(0,-.18,0),a.castShadow=!0;const o=new Y(r,this.accentMat);o.scale.set(1.05,.72,1.38),o.position.set(0,-.44,-.07),o.castShadow=!0,this.leftLeg.add(a,o),this.rightLeg.position.set(.22,.56,0);const l=new Y(n,this.limbMat);l.position.set(0,-.18,0),l.castShadow=!0;const c=new Y(r,this.accentMat);c.scale.set(1.05,.72,1.38),c.position.set(0,-.44,-.07),c.castShadow=!0,this.rightLeg.add(l,c),this.bodyRoot.add(this.leftLeg,this.rightLeg),this.torso.position.set(0,.92,0);const h=new Y(new _e(.46,16,14),this.bodyMat);h.scale.set(1.04,1.06,.94),h.castShadow=!0,h.receiveShadow=!0;const u=new Y(new _e(.32,12,10),this.bellyMat);u.scale.set(.95,1,.52),u.position.set(0,-.04,-.31),this.torso.add(h,u);const p=new xs(.115,.28,6,8),f=new _e(.165,10,8);this.leftArm.position.set(-.48,.16,0);const g=new Y(p,this.limbMat);g.position.set(-.1,-.18,0),g.rotation.z=-.32,g.castShadow=!0;const v=new Y(f,this.accentMat);v.position.set(-.17,-.42,-.03),v.castShadow=!0,this.leftArm.add(g,v),this.rightArm.position.set(.48,.16,0);const m=new Y(p,this.limbMat);m.position.set(.1,-.18,0),m.rotation.z=.32,m.castShadow=!0;const d=new Y(f,this.accentMat);d.position.set(.17,-.42,-.03),d.castShadow=!0,this.rightArm.add(m,d),this.torso.add(this.leftArm,this.rightArm),this.head.position.set(0,.62,-.02);const E=new Y(new _e(.42,16,14),this.bodyMat);E.scale.set(1.12,.96,1),E.castShadow=!0,this.head.add(E);const b=new Y(new Ee(.032,.045,.24,6),this.sproutMat);b.position.set(0,.45,0),b.rotation.z=.18;const S=new Y(new _e(.11,8,6),this.sproutMat);S.scale.set(1.3,.38,.65),S.position.set(-.11,.56,0),S.rotation.z=.52;const O=new Y(new _e(.095,8,6),this.sproutMat);O.scale.set(1.2,.36,.65),O.position.set(.11,.54,0),O.rotation.z=-.46,this.head.add(b,S,O);const C=new _e(.115,10,10),A=new _e(.058,8,8),D=new vt(.17,.048,.045);this.leftEye=new Y(C,e),this.leftEye.scale.set(1,1.12,.55),this.leftEye.position.set(-.165,.06,-.37),this.leftPupil=new Y(A,i),this.leftPupil.position.set(-.16,.055,-.425),this.rightEye=new Y(C,e),this.rightEye.scale.set(1,1.12,.55),this.rightEye.position.set(.165,.06,-.37),this.rightPupil=new Y(A,i),this.rightPupil.position.set(.16,.055,-.425),this.leftBrow=new Y(D,i),this.leftBrow.position.set(-.17,.21,-.38),this.rightBrow=new Y(D,i),this.rightBrow.position.set(.17,.21,-.38);const y=new _e(.078,8,6),x=new Y(y,this.cheekMat);x.scale.set(1.2,.72,.38),x.position.set(-.27,-.05,-.34);const R=new Y(y,this.cheekMat);R.scale.set(1.2,.72,.38),R.position.set(.27,-.05,-.34),this.mouth=new Y(new _e(.085,8,8),i),this.mouth.scale.set(1.15,.55,.45),this.mouth.position.set(0,-.13,-.385),this.tongueMesh=new Y(new _e(.065,8,6),new Tt({color:16735370,roughness:.4})),this.tongueMesh.scale.set(.95,.55,.6),this.tongueMesh.position.set(.03,-.18,-.43),this.tongueMesh.visible=!1;const G=new Tt({color:988970,roughness:.12,metalness:.55}),B=new Tt({color:3718648,roughness:.25,metalness:.2}),X=new Y(new vt(.22,.15,.06),G);X.position.set(-.17,.07,-.43);const K=new Y(new vt(.22,.15,.06),G);K.position.set(.17,.07,-.43);const W=new Y(new vt(.12,.04,.05),B);W.position.set(0,.11,-.435);const j=new Y(new vt(.04,.04,.36),B);j.position.set(-.3,.11,-.26);const H=new Y(new vt(.04,.04,.36),B);H.position.set(.3,.11,-.26),this.shadesGroup.add(X,K,W,j,H),this.shadesGroup.visible=!1;const nt=new Tt({color:15680580,roughness:.45}),ht=new Y(new oa(.425,.055,8,20),nt);ht.rotation.x=Math.PI/2,ht.scale.set(1.12,1,1),ht.position.set(0,.2,0);const St=new Y(new vt(.08,.28,.04),nt);St.position.set(-.08,.06,.44),St.rotation.set(.5,0,.42);const Dt=new Y(new vt(.08,.24,.04),nt);Dt.position.set(.08,.08,.44),Dt.rotation.set(.5,0,-.36),this.headbandGroup.add(ht,St,Dt),this.headbandGroup.visible=!1;const Kt=new Y(new vt(.46,.42,.22),this.accentMat);Kt.position.set(0,.06,.38),Kt.castShadow=!0;const q=new Y(new Ee(.06,.06,.3,8),e);q.rotation.z=Math.PI/2,q.position.set(0,.09,.48),this.torso.add(Kt,q),this.head.add(this.leftEye,this.rightEye,this.leftPupil,this.rightPupil,this.leftBrow,this.rightBrow,x,R,this.mouth,this.tongueMesh,this.shadesGroup,this.headbandGroup),this.torso.add(this.head),this.bodyRoot.add(this.torso);const et=new aa(.75,20),gt=new ki({color:988970,transparent:!0,opacity:.28,depthWrite:!1});this.shadowBlob=new Y(et,gt),this.shadowBlob.rotation.x=-Math.PI/2,this.shadowBlob.position.y=.04,t.add(this.shadowBlob),t.add(this.group)}applySkin(t){const e=Vr.find(i=>i.id===t)??Vr[0];this.bodyMat.color.setHex(e.body),this.limbMat.color.setHex(e.limb),this.accentMat.color.setHex(e.accent),this.bellyMat.color.setHex(e.belly),this.sproutMat.color.setHex(e.sprout),this.bodyMat.metalness=t==="gold"?.55:.04,this.bodyMat.roughness=t==="gold"?.22:.32}applyFace(t){this.faceId=t,this.shadesGroup.visible=t==="cool",this.headbandGroup.visible=t==="ninja",this.tongueMesh.visible=t==="derpy",t==="derpy"?(this.leftEye.scale.set(1.22,1.32,.55),this.rightEye.scale.set(.86,.92,.55),this.leftPupil.position.set(-.14,.09,-.43),this.rightPupil.position.set(.19,.02,-.425)):(this.leftEye.scale.set(1,1.12,.55),this.rightEye.scale.set(1,1.12,.55),this.leftPupil.position.set(-.16,.055,-.425),this.rightPupil.position.set(.16,.055,-.425))}setShopPreview(t){this.shopPreviewActive=t,t&&this.size.setTargetSize("NORMAL")}setUpsideDown(t){this.upsideDown=t}reset(){this.size.reset(),this.position.set(0,0,0),this.velocity.set(0,0,0),this.grounded=!0,this.upsideDown=!1,this.flipVisual=0,this.runPhase=0,this.idlePhase=0,this.hurtShakeTimer=0,this.isRagdoll=!1,this.shopPreviewActive=!1,this.group.position.set(0,0,0),this.group.rotation.set(0,0,0),this.bodyRoot.rotation.set(0,0,0),this.bodyRoot.position.set(0,0,0),this.bodyRoot.scale.set(1,1,1),this.bodyMat.emissive.setHex(0),this.shadowBlob.visible=!0}triggerHurtShake(){this.hurtShakeTimer=.28,this.bodyMat.emissive.setHex(16758531)}triggerRagdoll(t,e,i){this.isRagdoll=!0,this.grounded=!1,this.velocity.set(t,e,i),this.ragdollSpin.set((Math.random()>.5?1:-1)*(8+Math.random()*6),(Math.random()-.5)*10,(Math.random()>.5?1:-1)*(6+Math.random()*6)),this.size.addSquashImpulse(5.5)}reviveAt(t,e){this.isRagdoll=!1,this.upsideDown=e,this.flipVisual=e?1:0,this.position.set(0,t,this.position.z),this.velocity.set(0,0,0),this.grounded=!0,this.hurtShakeTimer=0,this.bodyRoot.rotation.set(0,0,0),this.bodyRoot.position.set(0,0,0),this.group.rotation.set(0,0,this.flipVisual*Math.PI),this.bodyMat.emissive.setHex(0),this.shadowBlob.visible=!0,this.size.addSquashImpulse(-4.5)}setShieldBlink(t,e){if(!t){this.group.visible=!0;return}this.group.visible=Math.floor(e*14)%2===0}updateMenuShowcase(t){this.idlePhase+=t*3.4,this.shopPreviewActive||(this.menuDemoTimer+=t,this.menuDemoTimer>2.3&&(this.menuDemoTimer=0,this.menuDemoState==="NORMAL"?this.menuDemoState="GIANT":this.menuDemoState==="GIANT"?this.menuDemoState="SMALL":this.menuDemoState="NORMAL",this.size.setTargetSize(this.menuDemoState))),this.size.update(t,null);const e=this.size.getVisualScale();this.bodyRoot.scale.set(e.x,e.y,e.z),this.group.position.set(0,this.shopPreviewActive?.45:0,0),this.group.rotation.y=Math.PI+Math.sin(this.idlePhase*(this.shopPreviewActive?.65:.45))*(this.shopPreviewActive?.55:.35),this.bodyRoot.rotation.set(0,0,Math.sin(this.idlePhase*.8)*.05),this.torso.position.y=.92+Math.abs(Math.sin(this.idlePhase))*.07,this.torso.rotation.x=Math.sin(this.idlePhase*.7)*.06,this.head.rotation.z=Math.sin(this.idlePhase*.9)*.09,this.leftArm.rotation.x=-.35+Math.sin(this.idlePhase)*.3,this.rightArm.rotation.x=-.35-Math.sin(this.idlePhase)*.3,this.leftLeg.rotation.x=Math.sin(this.idlePhase)*.14,this.rightLeg.rotation.x=-Math.sin(this.idlePhase)*.14,this.updateFace(t),this.updateShadow(0)}updateVisuals(t,e,i){this.group.position.copy(this.position);const n=this.size.getVisualScale();if(this.bodyRoot.scale.set(n.x,n.y,n.z),this.isRagdoll){this.bodyRoot.rotation.x+=this.ragdollSpin.x*t,this.bodyRoot.rotation.y+=this.ragdollSpin.y*t,this.bodyRoot.rotation.z+=this.ragdollSpin.z*t,this.leftArm.rotation.x=Math.sin(this.runPhase*3.5)*2.1,this.rightArm.rotation.x=-Math.sin(this.runPhase*3.5)*2.1,this.leftLeg.rotation.x=Math.cos(this.runPhase*3.5)*1.6,this.rightLeg.rotation.x=-Math.cos(this.runPhase*3.5)*1.6,this.runPhase+=t*7,this.shadowBlob.visible=!1;return}const r=this.upsideDown?1:0;this.flipVisual+=(r-this.flipVisual)*(1-Math.exp(-10*t)),this.group.rotation.y=0,this.group.rotation.z=this.flipVisual*Math.PI;const a=this.size.getCollisionHeight()*this.flipVisual;if(this.bodyRoot.position.y=-this.flipVisual*.02,this.group.position.y=this.position.y+a,this.hurtShakeTimer>0){this.hurtShakeTimer-=t;const l=this.hurtShakeTimer/.28*.18;this.bodyRoot.position.x=(Math.random()-.5)*l,this.hurtShakeTimer<=0&&(this.bodyMat.emissive.setHex(0),this.bodyRoot.position.x=0)}const o=1.25/Math.pow(this.size.getCurrentScale(),.42);if(this.runPhase+=t*e*.92*o,this.grounded){const l=Math.sin(this.runPhase),c=Math.cos(this.runPhase),h=.08+i*.14;this.torso.position.y=.92+Math.abs(c)*.11,this.torso.rotation.x=.2+(this.size.getEffectiveMode()==="GIANT"?.06:0),this.torso.rotation.z=l*h,this.head.rotation.z=-l*.1,this.head.rotation.x=-.14+Math.sin(this.runPhase*2)*.05;const u=.95;this.leftLeg.rotation.x=l*u,this.rightLeg.rotation.x=-l*u,this.leftArm.rotation.x=-l*1.05,this.rightArm.rotation.x=l*1.05,this.leftArm.rotation.z=-.12-Math.abs(l)*.1,this.rightArm.rotation.z=.12+Math.abs(l)*.1,i>.05?this.bodyRoot.rotation.z=Math.sin(this.runPhase*.55)*.18*i:this.bodyRoot.rotation.z*=Math.exp(-12*t)}else{const l=this.runPhase*.7;this.torso.position.y=.94,this.torso.rotation.x=mc.clamp(-this.velocity.y*.028,-.35,.35),this.torso.rotation.z=Math.sin(l)*.08,this.leftArm.rotation.x=-1.75+Math.sin(l*2.2)*.38,this.rightArm.rotation.x=-1.75-Math.sin(l*2.2)*.38,this.leftLeg.rotation.x=.45+Math.sin(l*2.5)*.32,this.rightLeg.rotation.x=-.45-Math.sin(l*2.5)*.32,this.head.rotation.x=-.18}this.updateFace(t),this.updateShadow(this.upsideDown?6.18:0)}updateFace(t){this.blinkTimer-=t,this.blinkTimer<=0&&(this.blinkAmount=1,this.blinkTimer=2+Math.random()*2.8),this.blinkAmount=Math.max(0,this.blinkAmount-t*9);const e=this.size.getEffectiveMode();this.faceId==="ninja"?(this.leftBrow.rotation.z=-.34,this.rightBrow.rotation.z=.34,this.leftBrow.position.y=.19,this.rightBrow.position.y=.19,this.mouth.scale.set(1.2,.48,.45)):e==="GIANT"?(this.leftBrow.rotation.z=-.28,this.rightBrow.rotation.z=.28,this.leftBrow.position.y=.19,this.rightBrow.position.y=.19,this.mouth.scale.set(1.35,.85,.45)):e==="SMALL"?(this.leftBrow.rotation.z=.22,this.rightBrow.rotation.z=-.22,this.leftBrow.position.y=.23,this.rightBrow.position.y=.23,this.mouth.scale.set(.82,.95,.45)):(this.leftBrow.rotation.z=.05,this.rightBrow.rotation.z=-.05,this.leftBrow.position.y=.21,this.rightBrow.position.y=.21,this.mouth.scale.set(1.12,.56,.45));const i=Math.max(.12,1-this.blinkAmount*.9);this.leftPupil.scale.set(1,i,1),this.rightPupil.scale.set(1,i,1)}updateShadow(t){const e=Math.abs(this.position.y-t),i=this.size.getCurrentScale(),n=Math.max(.22,1-e*.11);this.shadowBlob.position.set(this.position.x,t+(this.upsideDown?-.04:.04),this.position.z),this.shadowBlob.rotation.x=this.upsideDown?Math.PI/2:-Math.PI/2,this.shadowBlob.scale.setScalar(i*(.85+e*.04)*n),this.shadowBlob.material.opacity=.3*n}getRunPhase(){return this.runPhase}isInRagdoll(){return this.isRagdoll}}class rm{constructor(t){w(this,"camera");w(this,"currentPos",new P(0,6.2,10.5));w(this,"currentLook",new P(0,1.4,-4));w(this,"shakeIntensity",0);w(this,"menuAngle",0);this.camera=t}reset(){this.currentPos.set(0,6,9.8),this.currentLook.set(0,1.5,-5),this.shakeIntensity=0,this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook)}addShake(t){this.shakeIntensity=Math.min(1.1,Math.max(this.shakeIntensity,t))}updateMenu(t,e){this.menuAngle+=t*.42;const n=(this.camera.aspect<.85?8.8:7)+(e-1)*1.45,r=new P(Math.sin(this.menuAngle)*2.2,2.2+e*.55,n),a=new P(0,1.15*Math.max(.82,e*.88)+.35,0),o=1-Math.exp(-5*t);this.currentPos.lerp(r,o),this.currentLook.lerp(a,o),this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook)}updatePlaying(t,e,i,n,r=!1,a=1){const o=this.camera.aspect<.85,l=o?12.2:9.8,c=(i-1)*2.2,h=a>1.08,u=(a-1)*7.5,p=h&&i<.78?-.55:0;let f,g;if(r&&!n)f=new P(e.x*.55+(o?0:.6),o?2.4:2.75,e.z+l+c*.9),g=new P(e.x*.35,4.65-c*.18,e.z+(o?-11.5:-12.8));else{const O=o?6.6:5.3;f=new P(e.x*.55+(o?0:.6),Math.max(2.6,e.y*.48+O+c*.62+p),e.z+l+c*1.05+u);const C=o?-11:-12.5;g=new P(e.x*.35,Math.max(.6,e.y*.35+1.2+c*.28+(a-1)*1.5),e.z+C)}const m=1-Math.exp(-(n?3.2:8.5)*t);this.currentPos.lerp(f,m),this.currentLook.lerp(g,m);let d=0,E=0;this.shakeIntensity>.005?(d=(Math.random()-.5)*this.shakeIntensity*1.15,E=(Math.random()-.5)*this.shakeIntensity*.95,this.shakeIntensity*=Math.exp(-10*t)):this.shakeIntensity=0,this.camera.position.set(this.currentPos.x+d,this.currentPos.y+E,this.currentPos.z),this.camera.lookAt(this.currentLook);const S=(o?62:56)+(i-1)*3.5+(a-1)*24;Math.abs(this.camera.fov-S)>.05&&(this.camera.fov+=(S-this.camera.fov)*(1-Math.exp(-6*t)),this.camera.updateProjectionMatrix())}}class am{constructor(t){w(this,"group",new Yt);w(this,"pool",[]);w(this,"maxCoins",110);w(this,"elapsed",0);w(this,"hideLowerCoins",!1);t.add(this.group);const e=new Ee(.46,.46,.14,16);e.rotateZ(Math.PI/2);const i=new Tt({color:16766011,emissive:14251782,emissiveIntensity:.24,metalness:.55,roughness:.22});for(let n=0;n<this.maxCoins;n++){const r=new Y(e,i);r.visible=!1,r.castShadow=!1,this.group.add(r),this.pool.push({mesh:r,active:!1,baseY:1,phase:Math.random()*Math.PI*2})}}setHideLowerCoins(t){this.hideLowerCoins=t;for(const e of this.pool)e.active&&(e.mesh.visible=!(t&&e.baseY<3.5))}spawnCoin(t,e,i){const n=this.pool.find(r=>!r.active);n&&(n.active=!0,n.baseY=e,n.phase=i*.4,n.mesh.visible=!(this.hideLowerCoins&&e<3.5),n.mesh.position.set(t,e,i),n.mesh.rotation.set(0,n.phase,0))}spawnLine(t,e,i,n,r=2){for(let a=0;a<n;a++)this.spawnCoin(t,e,i-a*r)}spawnArc(t,e,i,n,r=5){for(let a=0;a<r;a++){const o=r===1?.5:a/(r-1),l=1+Math.sin(o*Math.PI)*n;this.spawnCoin(t,l,e-o*i)}}update(t,e,i,n,r){this.elapsed+=t;const a=e.y+i*.5,o=Math.max(.95,n+.85);for(let l=0;l<this.pool.length;l++){const c=this.pool[l];if(!c.active)continue;if(c.mesh.position.z>e.z+18){c.active=!1,c.mesh.visible=!1;continue}c.mesh.rotation.y+=t*3.8,c.mesh.position.y=c.baseY+Math.sin(this.elapsed*3.8+c.phase)*.16;const h=c.mesh.position.x-e.x,u=c.mesh.position.z-e.z,p=Math.abs(c.mesh.position.y-a),f=Math.max(1.2,i*.65+.55);if(p<=f&&h*h+u*u<=o*o){const g=c.mesh.position.x,v=c.mesh.position.y,m=c.mesh.position.z;c.active=!1,c.mesh.visible=!1,r(g,v,m)}}}clearAheadOf(t){for(const e of this.pool)e.active&&e.mesh.position.z<t&&(e.active=!1,e.mesh.visible=!1)}clear(){this.hideLowerCoins=!1;for(const t of this.pool)t.active=!1,t.mesh.visible=!1}}class om{constructor(t){w(this,"group",new Yt);w(this,"items",[]);w(this,"nextId",1);w(this,"elapsed",0);w(this,"worldScaleCurrent",1);w(this,"worldScaleTarget",1);w(this,"signTextures",new Map);w(this,"matCyan",new Tt({color:440020,roughness:.38,metalness:.06}));w(this,"matCyanDark",new Tt({color:947344,roughness:.42}));w(this,"matOrange",new Tt({color:16747567,roughness:.35,metalness:.05}));w(this,"matYellow",new Tt({color:16766011,roughness:.34,metalness:.08}));w(this,"matPurple",new Tt({color:8141549,roughness:.34,metalness:.1}));w(this,"matLime",new Tt({color:4906624,roughness:.38,metalness:.04}));w(this,"matWood",new Tt({color:14261074,roughness:.68}));w(this,"matWoodDark",new Tt({color:10249796,roughness:.75}));w(this,"matSlate",new Tt({color:3359061,roughness:.46,metalness:.18}));w(this,"matSteel",new Tt({color:4674921,roughness:.35,metalness:.35}));w(this,"matMagenta",new Tt({color:15485081,roughness:.28,metalness:.06}));w(this,"matDark",new Tt({color:1712696,roughness:.4}));w(this,"matStripe");w(this,"matCrackedWall");t.add(this.group),this.matStripe=new Tt({map:this.createStripeTexture("#ffd43b","#1a2238"),roughness:.42}),this.matCrackedWall=new Tt({map:this.createCrackedWallTexture(),roughness:.48})}createStripeTexture(t,e){const i=document.createElement("canvas");i.width=256,i.height=64;const n=i.getContext("2d");n.fillStyle=t,n.fillRect(0,0,256,64),n.fillStyle=e;for(let a=-64;a<320;a+=48)n.beginPath(),n.moveTo(a,0),n.lineTo(a+24,0),n.lineTo(a-8,64),n.lineTo(a-32,64),n.closePath(),n.fill();const r=new vs(i);return r.wrapS=Dn,r.wrapT=Dn,r.repeat.set(3,1),r}createCrackedWallTexture(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#ff6b4a",e.fillRect(0,0,256,256),e.strokeStyle="#c2410c",e.lineWidth=6;for(let i=0;i<256;i+=64){e.beginPath(),e.moveTo(0,i),e.lineTo(256,i),e.stroke();const n=i/64%2===0?0:42;for(let r=n;r<256;r+=84)e.beginPath(),e.moveTo(r,i),e.lineTo(r,i+64),e.stroke()}return e.strokeStyle="#fff3b0",e.lineWidth=9,e.lineCap="round",e.beginPath(),e.moveTo(128,128),e.lineTo(94,72),e.lineTo(120,22),e.moveTo(128,128),e.lineTo(176,86),e.lineTo(222,64),e.moveTo(128,128),e.lineTo(78,174),e.lineTo(44,232),e.moveTo(128,128),e.lineTo(166,180),e.lineTo(192,234),e.stroke(),e.strokeStyle="#1a2238",e.lineWidth=4,e.stroke(),new vs(t)}getSignTexture(t,e,i){const n=`${t}_${e}_${i}`;let r=this.signTextures.get(n);if(r)return r;const a=document.createElement("canvas");a.width=512,a.height=160;const o=a.getContext("2d");return o.fillStyle=e,o.strokeStyle="#1a2238",o.lineWidth=14,o.beginPath(),o.roundRect(10,10,492,140,32),o.fill(),o.stroke(),o.font='900 72px "Trebuchet MS", "Arial Rounded MT Bold", sans-serif',o.textAlign="center",o.textBaseline="middle",o.lineWidth=10,o.strokeStyle="#1a2238",o.strokeText(t,256,84),o.fillStyle=i,o.fillText(t,256,84),r=new vs(a),this.signTextures.set(n,r),r}makeSignMesh(t,e,i,n=3.2,r=1){const a=new ki({map:this.getSignTexture(t,e,i),transparent:!0,fog:!1});return new Y(new Ze(n,r),a)}setWorldScaleTarget(t){this.worldScaleTarget=t}spawn(t,e,i,n=0){const r=e-i,a=(e+r)*.5,o=new Yt,l={id:this.nextId++,kind:t,group:o,zStart:e,zEnd:r,active:!0,triggered:!1,smashed:!1,pushOffsetZ:0,pushVelocity:0};switch(t){case"tiny_tunnel":{l.clearanceY=1.28;const h=1.55,u=2.15,p=this.matCyan.clone();p.transparent=!0,p.opacity=1,l.roofMat=p;const f=new Y(new vt(h,u,i),this.matCyanDark);f.position.set(-Bt*.5+h*.5,u*.5,a),f.castShadow=!0,f.receiveShadow=!0;const g=new Y(new vt(h,u,i),this.matCyanDark);g.position.set(Bt*.5-h*.5,u*.5,a),g.castShadow=!0,g.receiveShadow=!0;const v=1.02,m=new Y(new vt(Bt,v,i),p);m.position.set(0,1.28+v*.5,a),m.castShadow=!0,m.receiveShadow=!0;const d=new Y(new vt(Bt+.16,.34,.42),this.matStripe);d.position.set(0,1.28+.17,e+.08),l.lipMesh=d;const E=new Y(new vt(Bt-h*2-.1,.06,i+2.4),this.matYellow);E.position.set(0,.03,a+.8);const b=this.makeSignMesh("TINY ↓","#06b6d4","#ffffff",3.1,.96);b.position.set(0,1.28+.62,e+.14),l.signMesh=b,o.add(f,g,m,d,E,b);break}case"low_ceiling":{l.clearanceY=1.28;const h=new vt(.75,4.4,.8),u=new Y(h,this.matSlate);u.position.set(-Bt*.5+.38,2.2,a),u.castShadow=!0;const p=new Y(h,this.matSlate);p.position.set(Bt*.5-.38,2.2,a),p.castShadow=!0;const f=1.55,g=new Y(new vt(Bt-.6,f,Math.max(1.2,i)),this.matYellow);g.position.set(0,1.28+f*.5,a),g.castShadow=!0;const v=new Y(new vt(Bt-.5,.38,Math.max(1.3,i+.1)),this.matStripe);v.position.set(0,1.28+.19,a);const m=this.makeSignMesh("SHRINK ↓","#0ea5e9","#fff",3,.92);m.position.set(0,1.28+.95,e+.12),o.add(u,p,g,v,m);break}case"giant_wall":{const h=new Y(new vt(Bt-.5,3.9,1.15),this.matCrackedWall);h.position.set(0,3.9*.5,a),h.castShadow=!0,h.receiveShadow=!0;const u=new Y(new vt(Bt-.3,.35,1.3),this.matOrange);u.position.set(0,3.9+.1,a);const p=this.makeSignMesh("SMASH! ↑","#ff595e","#fff",3.25,1);p.position.set(0,2.8,a+.65),o.add(h,u,p);break}case"fragile_bridge":{const c=Math.max(4,Math.floor(i/1.35)),h=i/c-.12,u=[],p=new vt(.28,.55,i),f=new Y(p,this.matWoodDark);f.position.set(-2.55,.25,a);const g=new Y(p,this.matWoodDark);g.position.set(2.55,.25,a),o.add(f,g);for(let d=0;d<c;d++){const E=e-(d+.5)*(i/c),b=new Y(new vt(4.8,.34,h),d%2===0?this.matWood:this.matWoodDark);b.position.set(0,-.17,E),b.receiveShadow=!0,b.castShadow=!0,o.add(b),u.push({mesh:b,yVel:0,cracked:!1,delay:d*.04})}const v=new Y(new vt(.22,1.9,.22),this.matWoodDark);v.position.set(-2.75,.95,e+.3);const m=this.makeSignMesh("FRAGILE!","#f59e0b","#fff",2.45,.78);m.position.set(-2,2,e+.45),o.add(v,m),l.planks=u,l.collapseTimer=0;break}case"moving_crusher":{l.clearanceY=1.24,l.crusherPhase=Math.random()*Math.PI*2,l.crusherSpeed=2.6+n*.25;const c=new Y(new vt(Bt,.65,2.1),this.matSlate);c.position.set(0,5.4,a);const h=new Y(new vt(.65,5.4,1.1),this.matSlate);h.position.set(-Bt*.5+.32,2.7,a);const u=new Y(new vt(.65,5.4,1.1),this.matSlate);u.position.set(Bt*.5-.32,2.7,a);const p=new Yt,f=new Y(new vt(Bt-1.5,2.2,2.2),this.matPurple);f.position.y=1.1,f.castShadow=!0;const g=new Y(new vt(Bt-1.4,.36,2.3),this.matStripe);g.position.y=.18;const v=new Y(new Ee(.32,.32,3.8,10),this.matSteel);v.position.y=3.8;const m=this.makeSignMesh("CRUSHER!","#7c3aed","#fff",2.8,.88);m.position.set(0,1.2,1.16),p.add(f,g,v,m),p.position.set(0,2.2,a),l.crusherHead=p,o.add(c,h,u,p);break}case"heavy_push_block":{const h=new Y(new vt(Bt-1.7,2.65,2.1),this.matSteel);h.position.set(0,2.65*.5+.25,a),h.castShadow=!0,h.receiveShadow=!0;const u=new Y(new vt(Bt-1.55,.38,2.25),this.matOrange);u.position.set(0,2.65+.2,a);const p=new Ee(.34,.34,.55,12);p.rotateZ(Math.PI/2);for(const g of[-2.1,2.1]){const v=new Y(p,this.matDark);v.position.set(g,.34,a),o.add(v)}const f=this.makeSignMesh("PUSH! ↑","#f97316","#fff",3.1,.96);f.position.set(0,1.65,a+1.1),o.add(h,u,f);break}case"bouncy_platform":{const c=new Y(new Ee(2.3,2.55,.36,18),this.matDark);c.position.set(0,.12,a);const h=new Yt,u=new Y(new Ee(2.15,2.15,.38,18),this.matMagenta);u.position.set(0,.44,0),u.receiveShadow=!0;const p=new Y(new Ee(1.15,1.15,.42,16),this.matYellow);p.position.set(0,.45,0),h.add(u,p),h.position.set(0,0,a),l.springTop=h,l.springBounce=0,o.add(c,h);break}case"large_gap":{const c=new Y(new vt(Bt-.6,.34,2.2),this.matOrange);c.position.set(0,.17,e+.9),c.rotation.x=.16,c.receiveShadow=!0;const h=new Y(new vt(Bt-.5,.16,.6),this.matStripe);h.position.set(0,.36,e+.05);const u=this.makeSignMesh("GROW! JUMP!","#ea580c","#fff",3.4,.98);u.position.set(0,2.2,e+.25),o.add(c,h,u);break}case"rotating_hammer":{l.clearanceY=1.24,l.hammerPhase=Math.random()*Math.PI*2,l.hammerSpeed=2.4+n*.28,l.hammerAngle=0;const c=new Y(new vt(Bt,.6,1.2),this.matSlate);c.position.set(0,5.1,a);const h=new Y(new vt(.65,5.1,.9),this.matSlate);h.position.set(-Bt*.5+.32,2.55,a);const u=new Y(new vt(.65,5.1,.9),this.matSlate);u.position.set(Bt*.5-.32,2.55,a);const p=new Yt;p.position.set(0,4.95,a);const f=new Y(new Ee(.45,.45,1,12),this.matYellow);f.rotation.x=Math.PI/2;const g=new Y(new Ee(.18,.18,3.05,10),this.matSteel);g.position.set(0,-1.52,0);const v=new Y(new Ee(.76,.76,2.35,14),this.matMagenta);v.rotation.z=Math.PI/2,v.position.set(0,-3.02,0),v.castShadow=!0;const m=new Y(new Ee(.82,.82,.28,14),this.matYellow);m.rotation.z=Math.PI/2,m.position.set(-1.12,-3.02,0);const d=new Y(new Ee(.82,.82,.28,14),this.matYellow);d.rotation.z=Math.PI/2,d.position.set(1.12,-3.02,0),p.add(f,g,v,m,d);const E=this.makeSignMesh("HAMMER ↓","#ec4899","#fff",3,.9);E.position.set(0,5.75,e+.15),l.hammerPivot=p,o.add(c,h,u,p,E);break}case"narrow_platform":{const c=new Yt,h=new Y(new vt(1.75,.56,i),this.matLime);h.position.set(0,-.28,a),h.receiveShadow=!0,h.castShadow=!0;const u=new Y(new vt(.32,.06,i-.4),this.matYellow);u.position.set(0,.02,a);const p=new Y(new vt(1.1,.65,i-.2),this.matCyanDark);p.position.set(0,-.82,a),c.add(h,u,p),l.beamMesh=c,l.wobbleTimer=0;const f=new Y(new vt(.2,1.9,.2),this.matSlate);f.position.set(2.2,.95,e+.35);const g=this.makeSignMesh("TINY BEAM!","#22c55e","#fff",2.9,.85);g.position.set(1.9,2,e+.5),o.add(c,f,g);break}}return this.group.add(o),this.items.push(l),l}update(t,e){this.elapsed+=t,this.worldScaleCurrent+=(this.worldScaleTarget-this.worldScaleCurrent)*(1-Math.exp(-3.4*t));for(let i=this.items.length-1;i>=0;i--){const n=this.items[i];if(n.zEnd>e+22){n.roofMat?.dispose(),this.group.remove(n.group),this.items.splice(i,1);continue}if(n.kind==="giant_wall"||n.kind==="heavy_push_block"||n.kind==="moving_crusher"||n.kind==="rotating_hammer"){const r=1+(this.worldScaleCurrent-1)*.68,a=1+(this.worldScaleCurrent-1)*.95;n.group.scale.set(r,a,1)}if(n.roofMat){const r=e<n.zStart-.6&&e>n.zEnd-12.5,a=r?.16:1;n.roofMat.opacity+=(a-n.roofMat.opacity)*(1-Math.exp(-12*t)),n.signMesh&&(n.signMesh.visible=!r),n.lipMesh&&(n.lipMesh.visible=!r)}if(n.kind==="moving_crusher"&&n.crusherHead&&n.crusherSpeed){const a=1.24+(Math.sin(this.elapsed*n.crusherSpeed+(n.crusherPhase??0))*.5+.5)*2.25;n.crusherHead.position.y=a,n.clearanceY=a}if(n.kind==="rotating_hammer"&&n.hammerPivot&&n.hammerSpeed){const r=Math.sin(this.elapsed*n.hammerSpeed+(n.hammerPhase??0))*.98;n.hammerPivot.rotation.z=r,n.hammerAngle=r}if(n.kind==="bouncy_platform"&&n.springTop)if(n.springBounce&&n.springBounce>0){n.springBounce=Math.max(0,n.springBounce-t*5.2),n.springTop.position.y=Math.sin(n.springBounce*Math.PI*2)*.42*n.springBounce;const r=1+n.springBounce*.16;n.springTop.scale.set(r,1/r,r)}else n.springTop.position.y=0,n.springTop.scale.set(1,1,1);if(n.kind==="heavy_push_block"&&n.pushVelocity>.05&&(n.pushOffsetZ-=n.pushVelocity*t,n.group.position.z=n.pushOffsetZ,n.pushVelocity*=Math.exp(-3.2*t)),n.kind==="narrow_platform"&&n.beamMesh&&n.wobbleTimer&&n.wobbleTimer>0&&(n.beamMesh.rotation.z=Math.sin(this.elapsed*22)*Math.min(.45,n.wobbleTimer*.65)),n.kind==="fragile_bridge"&&n.planks)for(const r of n.planks)r.cracked&&(r.delay>0?(r.delay-=t,r.mesh.position.x=(Math.random()-.5)*.22):(r.yVel-=30*t,r.mesh.position.y+=r.yVel*t,r.mesh.rotation.x+=t*1.9,r.mesh.rotation.z+=t*.7))}}getItems(){return this.items}clearAheadOf(t){for(let e=this.items.length-1;e>=0;e--){const i=this.items[e];i.zStart<t&&(i.roofMat?.dispose(),this.group.remove(i.group),this.items.splice(e,1))}}clear(){for(const t of this.items)t.roofMat?.dispose(),this.group.remove(t.group);this.items.length=0,this.nextId=1,this.worldScaleCurrent=1,this.worldScaleTarget=1}}class lm{constructor(t,e,i){w(this,"worldRoot",new Yt);w(this,"trackGroup",new Yt);w(this,"decorGroup",new Yt);w(this,"ceilingObstaclesGroup",new Yt);w(this,"ceilingObstacles",[]);w(this,"ceilingFrontierZ",0);w(this,"lastCeilKind",null);w(this,"ceilSignCache",new Map);w(this,"segments",[]);w(this,"clouds",[]);w(this,"obstacles");w(this,"coins");w(this,"frontierZ",18);w(this,"sectionCount",0);w(this,"lastKind",null);w(this,"tutorialIndex",0);w(this,"matPalette");w(this,"matRailA",new Tt({color:16777215,roughness:.35}));w(this,"matRailB",new Tt({color:16734558,roughness:.38}));w(this,"matUnderside",new Tt({color:1981023,roughness:.65}));w(this,"matSlipperyIce",new Tt({color:10875900,roughness:.12,metalness:.18}));w(this,"matBounceFloor",new Tt({color:16361684,roughness:.25,metalness:.08}));w(this,"lavaMesh");w(this,"lavaWaveGroup",new Yt);w(this,"lavaWaveBlobs",[]);w(this,"lavaWaveTargetY",-7.5);w(this,"lavaWaveCurrentY",-7.5);w(this,"lavaActiveFlag",!1);w(this,"highGravActiveFlag",!1);w(this,"giantWorldActiveFlag",!1);w(this,"lavaEscapeQueue",[]);w(this,"lavaTargetY",-11);w(this,"lavaCurrentY",-11);w(this,"lavaTime",0);w(this,"ceilingGroup",new Yt);w(this,"ceilingTargetY",18);w(this,"ceilingCurrentY",18);w(this,"decorScaleTarget",1);w(this,"decorScaleCurrent",1);w(this,"rotationAmpTarget",0);w(this,"rotationAmpCurrent",0);w(this,"tutorialSequence",[{kind:"tiny_tunnel",prompt:"TAP LEFT TO SHRINK ↓"},{kind:"giant_wall",prompt:"TAP RIGHT TO SMASH ↑"},{kind:"low_ceiling",prompt:"SHRINK UNDER THE BAR!"},{kind:"large_gap",prompt:"GROW TO JUMP FAR!"},{kind:"rotating_hammer",prompt:"SHRINK UNDER THE HAMMER!"},{kind:"narrow_platform",prompt:"SHRINK! NARROW BEAM!"},{kind:"fragile_bridge",prompt:"SHRINK! WEAK BRIDGE!"},{kind:"heavy_push_block",prompt:"GROW TO PUSH!"}]);w(this,"comboPairs",[["tiny_tunnel","giant_wall"],["giant_wall","tiny_tunnel"],["low_ceiling","giant_wall"],["giant_wall","low_ceiling"],["tiny_tunnel","heavy_push_block"],["heavy_push_block","low_ceiling"],["narrow_platform","giant_wall"],["fragile_bridge","large_gap"]]);w(this,"promptZones",[]);w(this,"activeFloorOverride","NORMAL");this.obstacles=e,this.coins=i,t.add(this.worldRoot),this.worldRoot.add(this.trackGroup),this.worldRoot.add(e.group),t.add(this.decorGroup),this.matPalette=[new Tt({color:16317180,roughness:.52}),new Tt({color:14412542,roughness:.52}),new Tt({color:16708551,roughness:.52}),new Tt({color:14482663,roughness:.52})];const n=new Ze(140,260,14,18);n.rotateX(-Math.PI/2);const r=new Tt({color:16729344,emissive:16734751,emissiveIntensity:.72,roughness:.35});this.lavaMesh=new Y(n,r),this.lavaMesh.position.set(0,-11,-70),this.lavaMesh.visible=!1,t.add(this.lavaMesh);const a=new Tt({color:16726784,emissive:16729344,emissiveIntensity:.85,roughness:.3}),o=new Tt({color:16760331,emissive:16747520,emissiveIntensity:.95,roughness:.25}),l=new Ee(.92,1.12,Bt+9.5,14,1,!1,0,Math.PI*1.15);l.rotateZ(Math.PI/2);const c=new Y(l,a);c.position.set(0,-.15,0),this.lavaWaveGroup.add(c);const h=new _e(.68,10,8);for(let v=0;v<9;v++){const m=-Bt*.5-2.4+v*((Bt+4.8)/8),d=Math.min(1,Math.abs(m)/4.2),E=new Y(h,v%2===0?o:a),b=.22+d*1.35+(v%3===1?.14:0),S=.72+d*.55;E.scale.set(1.2*S,.82*S,.95*S),E.position.set(m,b,-.35),this.lavaWaveGroup.add(E),this.lavaWaveBlobs.push({mesh:E,phase:v*.85,baseY:b})}this.lavaWaveGroup.position.set(0,-7.5,6),this.lavaWaveGroup.visible=!1,t.add(this.lavaWaveGroup);const u=new Y(new vt(Bt+.4,.55,170),new Tt({color:3462041,roughness:.35,emissive:366185,emissiveIntensity:.18}));u.position.set(0,.275,-60);const p=new Tt({color:16777215,roughness:.3}),f=new Y(new vt(.42,.36,170),p);f.position.set(-Bt*.5,.1,-60);const g=new Y(new vt(.42,.36,170),p);g.position.set(Bt*.5,.1,-60),this.ceilingGroup.add(u,f,g),this.ceilingGroup.position.y=18,this.ceilingGroup.visible=!1,this.worldRoot.add(this.ceilingGroup),this.worldRoot.add(this.ceilingObstaclesGroup),this.initClouds()}initClouds(){const t=new Tt({color:16777215,roughness:.8}),e=new _e(1,10,8);for(let i=0;i<18;i++){const n=new Yt,r=i%2===0?-1:1,a=r*(11+Math.random()*20),o=-2+Math.random()*14,l=-i*11,c=new Y(e,t);c.scale.set(2.2,1.1,1.5);const h=new Y(e,t);h.scale.set(1.5,.9,1.2),h.position.set(1.5,-.2,.2);const u=new Y(e,t);if(u.scale.set(1.4,.8,1.1),u.position.set(-1.5,-.25,-.1),n.add(c,h,u),i%3===0){const p=[16741775,16765286,7532509,10182117],f=new Tt({color:p[i%p.length],roughness:.4}),g=new Y(new vt(2.6,8+Math.random()*8,2.6),f);g.position.set(r*(6+Math.random()*8),-12,0),g.rotation.y=Math.random(),n.add(g)}n.position.set(a,o,l),this.decorGroup.add(n),this.clouds.push({group:n,zOffset:l,xBase:a,yBase:o,drift:.4+Math.random()*.6,baseScale:.85+Math.random()*.35})}}reset(){for(const t of this.segments)this.trackGroup.remove(t.group);this.segments.length=0,this.promptZones.length=0,this.obstacles.clear(),this.coins.clear(),this.frontierZ=18,this.sectionCount=0,this.tutorialIndex=0,this.lastKind=null,this.activeFloorOverride="NORMAL",this.lavaTargetY=-11,this.lavaCurrentY=-11,this.lavaMesh.position.y=-11,this.lavaMesh.visible=!1,this.lavaWaveTargetY=-7.5,this.lavaWaveCurrentY=-7.5,this.lavaWaveGroup.position.y=-7.5,this.lavaWaveGroup.visible=!1,this.lavaActiveFlag=!1,this.highGravActiveFlag=!1,this.giantWorldActiveFlag=!1,this.trackGroup.scale.x=1,this.lavaEscapeQueue=[],this.ceilingTargetY=18,this.ceilingCurrentY=18,this.ceilingGroup.position.y=18,this.ceilingGroup.visible=!1,this.obstacles.group.visible=!0,this.clearCeilingObstacles(),this.decorScaleTarget=1,this.decorScaleCurrent=1,this.rotationAmpTarget=0,this.rotationAmpCurrent=0,this.worldRoot.rotation.z=0,this.addTrackPlatform(this.frontierZ,44),this.coins.spawnLine(0,1,-4,4,2.2),this.fillAhead(0,0)}setFloorOverride(t){if(this.activeFloorOverride!==t){this.activeFloorOverride=t;for(const e of this.segments){if(!e.hasGround)continue;const i=e.group.children[0];i&&(i.material=t==="SLIPPERY"?this.matSlipperyIce:t==="BOUNCE"?this.matBounceFloor:e.colorMat)}}}setHighGravityActive(t){this.highGravActiveFlag=t}setLavaActive(t,e){this.lavaActiveFlag=t,this.lavaTargetY=t?-1.42:-11,this.lavaWaveTargetY=t?-.62:-7.5,t?(this.lavaMesh.visible=!0,this.lavaWaveGroup.visible=!0,e!==void 0&&this.triggerLavaEscapeSequence(e)):this.lavaEscapeQueue=[]}triggerLavaEscapeSequence(t){const e=t-14;let i=null;for(let n=0;n<this.segments.length;n++){const r=this.segments[n];if(r.zStart<e&&r.hasGround){i=r.zStart;break}}if(i===null){this.lavaEscapeQueue=["fragile_bridge","large_gap","tiny_tunnel","bouncy_platform","fragile_bridge","large_gap"];return}for(let n=this.segments.length-1;n>=0;n--){const r=this.segments[n];r.zStart<=i+.01&&(this.trackGroup.remove(r.group),this.segments.splice(n,1))}this.obstacles.clearAheadOf(i+.05),this.coins.clearAheadOf(i+.05),this.frontierZ=i,this.promptZones.push({zStart:i+1.5,zEnd:i-12,text:"🔥 ESCAPE THE LAVA! 🔥"}),this.lavaEscapeQueue=["fragile_bridge","large_gap","tiny_tunnel","bouncy_platform","fragile_bridge","large_gap"],this.fillAhead(t,60)}setReverseGravityActive(t,e){this.ceilingTargetY=t?ue:18,this.obstacles.group.visible=!t,this.coins.setHideLowerCoins(t),t?(this.ceilingGroup.visible=!0,this.clearCeilingObstacles(),this.ceilingFrontierZ=(e??0)-20,this.fillCeilingAhead(e??0)):this.clearCeilingObstacles()}getCeilSign(t,e){let i=this.ceilSignCache.get(t);if(!i){const n=document.createElement("canvas");n.width=512,n.height=140;const r=n.getContext("2d");r.fillStyle=e,r.strokeStyle="#1a2238",r.lineWidth=14,r.beginPath(),r.roundRect(10,10,492,120,28),r.fill(),r.stroke(),r.font='900 66px "Trebuchet MS", "Arial Rounded MT Bold", sans-serif',r.textAlign="center",r.textBaseline="middle",r.lineWidth=10,r.strokeStyle="#1a2238",r.strokeText(t,256,72),r.fillStyle="#ffffff",r.fillText(t,256,72),i=new vs(n),this.ceilSignCache.set(t,i)}return new ki({map:i,transparent:!0,fog:!1})}clearCeilingObstacles(){for(const t of this.ceilingObstacles)this.ceilingObstaclesGroup.remove(t.group);this.ceilingObstacles.length=0,this.lastCeilKind=null}fillCeilingAhead(t){const e=["ceil_wall","ceil_gate","ceil_glass"];for(;this.ceilingFrontierZ>t-110;){const i=e.filter(o=>o!==this.lastCeilKind),n=i[Math.floor(Math.random()*i.length)];this.lastCeilKind=n;const r=this.ceilingFrontierZ,a=new Yt;if(n==="ceil_wall"){const l=r-1.4,c=(r+l)*.5,h=3.2,u=new Y(new vt(Bt-.8,h,1.4),new Tt({color:16734558,roughness:.42}));u.position.set(0,ue-h*.5,c);const p=new Y(new vt(Bt-.6,.34,1.4+.16),new Tt({color:16766011,roughness:.32}));p.position.set(0,ue-h+.1,c);const f=new Y(new Ze(3.2,.9),this.getCeilSign("SMASH!","#ff595e"));f.position.set(0,ue-1.9,c+.78),a.add(u,p,f),this.ceilingObstacles.push({kind:n,group:a,zStart:r,zEnd:l,smashed:!1,collapseTimer:0}),this.coins.spawnLine(0,ue-1.15,r+4,3,2),this.ceilingFrontierZ=l-15.5}else if(n==="ceil_gate"){const l=r-3.2,c=(r+l)*.5,h=1.28,u=1.65,p=new Y(new vt(Bt-.6,u,3.2),new Tt({color:440020,roughness:.34}));p.position.set(0,ue-h-u*.5,c);const f=new Y(new vt(Bt-.4,.32,3.2+.14),new Tt({color:16766011,roughness:.32}));f.position.set(0,ue-h-.16,c);const g=new Y(new Ze(3.2,.88),this.getCeilSign("SHRINK ↑","#06b6d4"));g.position.set(0,ue-h-.95,r+.15),a.add(p,f,g),this.ceilingObstacles.push({kind:n,group:a,zStart:r,zEnd:l,smashed:!1,collapseTimer:0}),this.coins.spawnLine(0,ue-.62,r-.6,3,1.8),this.ceilingFrontierZ=l-15}else{const l=r-7.5,c=(r+l)*.5,h=new Y(new vt(Bt-.5,.3,7.5),new Tt({color:6809849,emissive:959977,emissiveIntensity:.38,transparent:!0,opacity:.82,roughness:.14}));h.position.set(0,ue-.08,c);const u=new Tt({color:16766011,roughness:.32}),p=new Y(new vt(Bt-.3,.36,.38),u);p.position.set(0,ue-.12,r);const f=new Y(new vt(Bt-.3,.36,.38),u);f.position.set(0,ue-.12,l);const g=new Y(new Ze(3.2,.86),this.getCeilSign("GLASS! TINY","#0ea5e9"));g.position.set(0,ue-1.35,r+.1),a.add(h,p,f,g),this.ceilingObstacles.push({kind:n,group:a,zStart:r,zEnd:l,smashed:!1,collapseTimer:0}),this.coins.spawnLine(0,ue-.65,r-1.4,4,1.8),this.ceilingFrontierZ=l-15}this.ceilingObstaclesGroup.add(a)}}getCeilingObstacles(){return this.ceilingObstacles}setGiantWorldScale(t){this.giantWorldActiveFlag=t>1.08,this.decorScaleTarget=t,this.obstacles.setWorldScaleTarget(t)}setRotationAmplitude(t){this.rotationAmpTarget=t}getWorldRoll(){return this.worldRoot.rotation.z}addTrackPlatform(t,e){const i=t-e,n=(t+i)*.5,r=new Yt,a=this.matPalette[this.sectionCount%this.matPalette.length],o=this.activeFloorOverride==="SLIPPERY"?this.matSlipperyIce:this.activeFloorOverride==="BOUNCE"?this.matBounceFloor:a,l=new Y(new vt(Bt,.9,e),o);l.position.set(0,-.45,n),l.receiveShadow=!0,r.add(l);const c=new Y(new vt(Bt-.55,1.8,e-.1),this.matUnderside);c.position.set(0,-1.78,n),r.add(c);const h=Math.max(1,Math.floor(e/4.2)),u=e/h;for(let g=0;g<h;g++){const v=t-(g+.5)*u,m=(g+this.sectionCount)%2===0?this.matRailA:this.matRailB,d=new vt(.45,.52,u-.08),E=new Y(d,m);E.position.set(-Bt*.5+.22,.22,v);const b=new Y(d,m);b.position.set(Bt*.5-.22,.22,v),r.add(E,b)}const p=Math.max(1,Math.floor(e/5)),f=new ki({color:9741240});for(let g=0;g<p;g++){const v=t-(g+.5)*(e/p),m=new Y(new Ze(.32,2),f);m.rotation.x=-Math.PI/2,m.position.set(0,.02,v),r.add(m)}this.trackGroup.add(r),this.segments.push({group:r,zStart:t,zEnd:i,hasGround:!0,colorMat:a}),this.frontierZ=i,this.sectionCount++}addGapSegment(t,e=!1,i=!1){const n=this.frontierZ,r=n-t,a=new Yt;this.segments.push({group:a,zStart:n,zEnd:r,hasGround:!1,isFragile:e,isNarrow:i,colorMat:this.matPalette[0]}),this.frontierZ=r}getDifficultyPhase(t){return t<30?"TUTORIAL":t<60?"EASY":t<120?"MEDIUM":"ADVANCED"}pickNextKind(t){if(this.lavaActiveFlag){const r=["fragile_bridge","large_gap","tiny_tunnel","bouncy_platform","narrow_platform"].filter(a=>a!==this.lastKind);return r[Math.floor(Math.random()*r.length)]}if(this.highGravActiveFlag){const r=["fragile_bridge","narrow_platform","bouncy_platform","large_gap","tiny_tunnel","giant_wall"].filter(a=>a!==this.lastKind);return r[Math.floor(Math.random()*r.length)]}if(this.giantWorldActiveFlag){const r=["giant_wall","heavy_push_block","rotating_hammer","moving_crusher","tiny_tunnel"].filter(a=>a!==this.lastKind);return r[Math.floor(Math.random()*r.length)]}const i={TUTORIAL:["tiny_tunnel","giant_wall","low_ceiling","large_gap"],EASY:["tiny_tunnel","giant_wall","low_ceiling","fragile_bridge","bouncy_platform","heavy_push_block","narrow_platform"],MEDIUM:["tiny_tunnel","giant_wall","low_ceiling","fragile_bridge","moving_crusher","heavy_push_block","bouncy_platform","large_gap","rotating_hammer","narrow_platform"],ADVANCED:["tiny_tunnel","giant_wall","low_ceiling","fragile_bridge","moving_crusher","heavy_push_block","bouncy_platform","large_gap","rotating_hammer","narrow_platform"]}[t].filter(n=>n!==this.lastKind);return i[Math.floor(Math.random()*i.length)]}spawnObstacleUnit(t,e,i,n,r=0){const a=this.frontierZ;switch(t){case"tiny_tunnel":{const o=i==="TUTORIAL"?8.5:10;this.addTrackPlatform(this.frontierZ,e+o+2.5);const l=a-e;this.obstacles.spawn("tiny_tunnel",l,o),this.coins.spawnLine(0,.55+r,l-1.4,4,2);break}case"low_ceiling":{this.addTrackPlatform(this.frontierZ,e+3.2+3);const l=a-e;this.obstacles.spawn("low_ceiling",l,3.2),this.coins.spawnLine(0,.58+r,l+1.8,3,2);break}case"giant_wall":{this.addTrackPlatform(this.frontierZ,e+5.2);const o=a-e;this.obstacles.spawn("giant_wall",o,1.4),this.coins.spawnLine(0,1.4+r,o-2.2,2,1.9);break}case"heavy_push_block":{this.addTrackPlatform(this.frontierZ,e+11.5);const o=a-e;this.obstacles.spawn("heavy_push_block",o,2.3),this.coins.spawnLine(0,1.35+r,o+2.2,2,2);break}case"moving_crusher":{this.addTrackPlatform(this.frontierZ,e+8.5);const o=a-e;this.obstacles.spawn("moving_crusher",o,2.6,n),this.coins.spawnLine(0,.62+r,o+1.8,3,2);break}case"rotating_hammer":{this.addTrackPlatform(this.frontierZ,e+8.5);const o=a-e;this.obstacles.spawn("rotating_hammer",o,2.8,n),this.coins.spawnLine(0,.62+r,o+1.8,3,2.1);break}case"narrow_platform":{this.addTrackPlatform(this.frontierZ,e);const l=this.frontierZ;this.addGapSegment(11,!1,!0),this.obstacles.spawn("narrow_platform",l,11),this.coins.spawnLine(0,.62+r,l-1.6,4,2.3),this.addTrackPlatform(this.frontierZ,4.5);break}case"fragile_bridge":{this.addTrackPlatform(this.frontierZ,e);const l=this.frontierZ;this.addGapSegment(10,!0),this.obstacles.spawn("fragile_bridge",l,10),this.coins.spawnLine(0,.62+r,l-1.6,4,2.1),this.addTrackPlatform(this.frontierZ,4.5);break}case"bouncy_platform":{this.addTrackPlatform(this.frontierZ,e+15.5);const o=a-e;this.obstacles.spawn("bouncy_platform",o,4.4),this.coins.spawnArc(0,o-2.5,11.5,4.2,5);break}case"large_gap":{this.addTrackPlatform(this.frontierZ,e);const l=this.frontierZ;this.addGapSegment(8.8,!1),this.obstacles.spawn("large_gap",l,8.8),this.coins.spawnArc(0,l-.8,8.8-1.2,3.3,5),this.addTrackPlatform(this.frontierZ,7.5);break}}}spawnNextSection(t){const e=this.getDifficultyPhase(t),i=t>120?Math.min(3.2,(t-120)*.028):0,n=(e==="TUTORIAL"?14:e==="EASY"?12.5:e==="MEDIUM"?11.4:10.6)+i,r=e==="ADVANCED"?1.5:e==="MEDIUM"?.7:0;if(this.tutorialIndex<this.tutorialSequence.length){const l=this.tutorialSequence[this.tutorialIndex++];this.lastKind=l.kind;const c=this.frontierZ;this.promptZones.push({zStart:c+1.5,zEnd:c-n-2,text:l.prompt}),this.spawnObstacleUnit(l.kind,n,e,r);return}if(this.lavaEscapeQueue.length>0){const l=this.lavaEscapeQueue.shift();this.lastKind=l;const c=l==="fragile_bridge"?7.5:l==="large_gap"?8.2:8.8;this.spawnObstacleUnit(l,c,e,r+.6);return}const a=e==="ADVANCED"?.55:e==="MEDIUM"?.38:.22;if(Math.random()<a){const[l,c]=this.comboPairs[Math.floor(Math.random()*this.comboPairs.length)];this.lastKind=c;const h=(e==="ADVANCED"?6:e==="MEDIUM"?6.6:7.2)+i*.6,u=this.frontierZ;this.promptZones.push({zStart:u+1,zEnd:u-n+1.5,text:"COMBO INCOMING! ⚡"}),this.spawnObstacleUnit(l,n,e,r),this.spawnObstacleUnit(c,h,e,r,.12);return}const o=this.pickNextKind(e);this.lastKind=o,this.spawnObstacleUnit(o,n,e,r)}fillAhead(t,e){for(;this.frontierZ>t-115;)this.spawnNextSection(e)}update(t,e,i){this.fillAhead(e,i);for(let a=this.segments.length-1;a>=0;a--){const o=this.segments[a];o.zEnd>e+22&&(this.trackGroup.remove(o.group),this.segments.splice(a,1))}for(let a=this.promptZones.length-1;a>=0;a--)this.promptZones[a].zEnd>e+2&&this.promptZones.splice(a,1);this.decorScaleCurrent+=(this.decorScaleTarget-this.decorScaleCurrent)*(1-Math.exp(-3.2*t)),this.trackGroup.scale.x=1+(this.decorScaleCurrent-1)*.62;for(const a of this.clouds)a.group.position.x=a.xBase+Math.sin(i*a.drift*.4+a.zOffset)*1.1,a.group.scale.setScalar(a.baseScale*this.decorScaleCurrent),a.group.position.z>e+24&&(a.group.position.z-=195);if(this.rotationAmpCurrent+=(this.rotationAmpTarget-this.rotationAmpCurrent)*(1-Math.exp(-2.8*t)),this.worldRoot.rotation.z=this.rotationAmpCurrent>.004?Math.sin(i*1.65)*this.rotationAmpCurrent:0,this.ceilingCurrentY+=(this.ceilingTargetY-this.ceilingCurrentY)*(1-Math.exp(-4.8*t)),this.ceilingGroup.position.y=this.ceilingCurrentY,this.ceilingGroup.position.z=e-20,this.ceilingGroup.visible=this.ceilingCurrentY<16.5||this.ceilingTargetY<16.5,this.ceilingTargetY<16.5){this.fillCeilingAhead(e);for(let a=this.ceilingObstacles.length-1;a>=0;a--){const o=this.ceilingObstacles[a];o.zEnd>e+20&&(this.ceilingObstaclesGroup.remove(o.group),this.ceilingObstacles.splice(a,1))}}this.lavaTime+=t,this.lavaCurrentY+=(this.lavaTargetY-this.lavaCurrentY)*(1-Math.exp(-3.6*t)),this.lavaMesh.visible=this.lavaCurrentY>-9.2||this.lavaTargetY>-9.2,this.lavaMesh.position.z=e-65,this.lavaMesh.position.y=this.lavaCurrentY+Math.sin(this.lavaTime*2.8)*.16;const n=this.lavaMesh.material;n.emissiveIntensity=.72+Math.sin(this.lavaTime*5.2)*.2,this.lavaWaveCurrentY+=(this.lavaWaveTargetY-this.lavaWaveCurrentY)*(1-Math.exp(-4*t)),this.lavaWaveGroup.visible=this.lavaWaveCurrentY>-6||this.lavaWaveTargetY>-6;const r=e+5.85+Math.sin(this.lavaTime*2.6)*.45;this.lavaWaveGroup.position.set(0,this.lavaWaveCurrentY,r);for(const a of this.lavaWaveBlobs)a.mesh.position.y=a.baseY+Math.sin(this.lavaTime*5.6+a.phase)*.18}isOverGround(t){for(const e of this.segments)if(t<=e.zStart+.35&&t>=e.zEnd-.35)return{groundedSurface:e.hasGround,isFragile:!!e.isFragile,isNarrow:!!e.isNarrow};return{groundedSurface:!1,isFragile:!1,isNarrow:!1}}getActivePrompt(t){for(const e of this.promptZones)if(t<=e.zStart&&t>=e.zEnd)return e.text;return null}getLavaY(){return this.lavaCurrentY}}class cm{constructor(){w(this,"eventPool",["low_gravity","high_gravity","bounce_world","slippery_world","lava_rising","giant_world","reverse_gravity","chaos_rotation"]);w(this,"incompatiblePairs",[["low_gravity","high_gravity"],["bounce_world","reverse_gravity"],["lava_rising","reverse_gravity"],["giant_world","reverse_gravity"]]);w(this,"doublePairs");w(this,"phase","IDLE");w(this,"timer",16);w(this,"totalDuration",16);w(this,"activeEvents",[]);w(this,"recentHistory",[]);w(this,"eventsSurvived",0);this.doublePairs=[];for(let t=0;t<this.eventPool.length;t++)for(let e=t+1;e<this.eventPool.length;e++){const i=this.eventPool[t],n=this.eventPool[e];this.areCompatible(i,n)&&this.doublePairs.push([i,n])}}areCompatible(t,e){return t===e?!1:!this.incompatiblePairs.some(([i,n])=>i===t&&n===e||i===e&&n===t)}pickRandomDoublePair(){const t=this.doublePairs.filter(([r,a])=>!this.recentHistory.includes(r)&&!this.recentHistory.includes(a)),e=t.length>0?t:this.doublePairs,[i,n]=e[Math.floor(Math.random()*e.length)];for(this.recentHistory.push(i,n);this.recentHistory.length>3;)this.recentHistory.shift();return[nr[i],nr[n]]}reset(){this.phase="IDLE",this.timer=16,this.totalDuration=16,this.activeEvents=[],this.recentHistory=[],this.eventsSurvived=0}pickNextEvents(t){if(t>=120&&Math.random()<.55)return this.pickRandomDoublePair();const e=t<38?["low_gravity","high_gravity","bounce_world","slippery_world","giant_world"]:this.eventPool,i=e.filter(a=>!this.recentHistory.includes(a)),n=i.length>0?i:e,r=n[Math.floor(Math.random()*n.length)];for(this.recentHistory.push(r);this.recentHistory.length>2;)this.recentHistory.shift();return[nr[r]]}update(t,e,i){if(!(e<6)&&(this.timer-=t,!(this.timer>0))){if(this.phase==="IDLE"){const n=this.pickNextEvents(e);this.activeEvents=n,this.phase="WARNING",this.totalDuration=n.length>1?3:2.6,this.timer=this.totalDuration,i.onWarning(n)}else if(this.phase==="WARNING"&&this.activeEvents.length>0){this.phase="ACTIVE";const n=Math.min(...this.activeEvents.map(r=>r.duration));this.totalDuration=n,this.timer=n,i.onStart(this.activeEvents)}else if(this.phase==="ACTIVE"&&this.activeEvents.length>0){const n=[...this.activeEvents];this.eventsSurvived++,this.activeEvents=[],this.phase="IDLE";const r=e>90?11.5:12.5,a=e>90?15.5:17.5;this.totalDuration=r+Math.random()*(a-r),this.timer=this.totalDuration,i.onEnd(n)}}}getPhase(){return this.phase}getActiveEvents(){return this.activeEvents}getRemaining(){return Math.max(0,this.timer)}getProgress(){return this.totalDuration<=0?0:Math.max(0,Math.min(1,this.timer/this.totalDuration))}getEventsSurvived(){return this.eventsSurvived}forceEvents(t,e,i=12){this.phase==="ACTIVE"&&this.activeEvents.length>0&&e.onEnd([...this.activeEvents]),this.activeEvents=t,this.phase="ACTIVE",this.totalDuration=i,this.timer=i,e.onStart(t)}forceClear(t){this.phase==="ACTIVE"&&this.activeEvents.length>0&&t.onEnd([...this.activeEvents]),this.activeEvents=[],this.phase="IDLE",this.totalDuration=15,this.timer=15}}class hm{constructor(t){w(this,"group",new Yt);w(this,"streaks",[]);w(this,"count",26);t.add(this.group);const e=new vt(.055,.055,1);for(let i=0;i<this.count;i++){const n=new ki({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),r=new Y(e,n),o=(i%2===0?-1:1)*(3.9+Math.random()*4.8),l=.6+Math.random()*6.8,c=-Math.random()*42,h=2.6+Math.random()*3.8;r.scale.set(1,1,h),r.position.set(o,l,c),r.visible=!1,this.group.add(r),this.streaks.push({mesh:r,mat:n,x:o,y:l,zOffset:c,speedMult:1.45+Math.random()*.9,baseLen:h})}}update(t,e,i,n,r){const a=Math.max(0,Math.min(1,(i-n)/Math.max(.1,r-n))),o=a<=.08?0:Math.min(.62,(a-.08)*.72),l=o>.02;for(const c of this.streaks)if(c.mesh.visible=l,!!l){if(c.zOffset+=i*c.speedMult*t,c.zOffset>11){c.zOffset-=48+Math.random()*14;const h=Math.random()>.5?1:-1;c.x=h*(3.8+Math.random()*5),c.y=.6+Math.random()*6.8}c.mesh.position.set(c.x,c.y,e+c.zOffset),c.mesh.scale.set(1,1,c.baseLen*(.7+a*.95)),c.mat.opacity=o*(.55+Math.sin(c.zOffset*.14)*.35)}}hideAll(){for(const t of this.streaks)t.mesh.visible=!1,t.mat.opacity=0}}class um{constructor(t,e){w(this,"root");w(this,"actions");w(this,"menuScreen");w(this,"shopOverlay");w(this,"guideOverlay");w(this,"guideContentEl");w(this,"guideTabBtns",[]);w(this,"hudScreen");w(this,"pauseOverlay");w(this,"gameoverOverlay");w(this,"flashOverlay");w(this,"menuCoinsEl");w(this,"menuBestEl");w(this,"shopCoinsEl");w(this,"shopGridEl");w(this,"hudDistanceEl");w(this,"hudScoreEl");w(this,"hudCoinsEl");w(this,"levelBadgeEl");w(this,"sizeBadgeEl");w(this,"sizeBadgeIconEl");w(this,"sizeBadgeTextEl");w(this,"chaosBannerEl");w(this,"chaosLabelEl");w(this,"chaosTitleEl");w(this,"chaosFillEl");w(this,"tutorialPillEl");w(this,"shrinkBtnEl");w(this,"growBtnEl");w(this,"sfxBtns",[]);w(this,"musicBtns",[]);w(this,"shopTabBtns",[]);w(this,"goReasonEl");w(this,"goNewBestEl");w(this,"goDistEl");w(this,"goScoreEl");w(this,"goCoinsEl");w(this,"goBestEl");w(this,"goReviveBtn");w(this,"goReviveStatusEl");w(this,"lastHudChaosKey","");w(this,"activeShopTab","skins");w(this,"activeGuideTab","basics");w(this,"lastSaveSnapshot",null);this.root=t,this.actions=e,this.root.innerHTML="",this.flashOverlay=document.createElement("div"),this.flashOverlay.className="screen-flash",this.root.appendChild(this.flashOverlay),this.menuScreen=document.createElement("div"),this.menuScreen.className="menu-screen",this.menuScreen.innerHTML=`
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
        <div class="menu-btn-row">
          <button class="btn-play" data-action="play">PLAY!</button>
          <button class="btn-shop" data-action="open-shop" aria-label="Open Shop">
            <span class="shop-ico">🛍️</span>
            <span>SHOP</span>
          </button>
        </div>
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
    `,this.root.appendChild(this.guideOverlay),this.hudScreen=document.createElement("div"),this.hudScreen.className="hud-screen hidden",this.hudScreen.innerHTML=`
      <div>
        <div class="hud-top">
          <div class="hud-left">
            <div style="display:flex;flex-direction:column;align-items:flex-start;">
              <div class="score-card">
                <div class="score-distance" data-el="hud-dist">0m</div>
                <div class="score-meta">SCORE <span data-el="hud-score">0</span></div>
              </div>
              <div class="level-badge lvl-1" data-el="level-badge">LVL 1 · 1.0×</div>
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
    `,this.root.appendChild(this.gameoverOverlay),this.menuCoinsEl=this.root.querySelector('[data-el="menu-coins"]'),this.menuBestEl=this.root.querySelector('[data-el="menu-best"]'),this.shopCoinsEl=this.root.querySelector('[data-el="shop-coins"]'),this.shopGridEl=this.root.querySelector('[data-el="shop-grid"]'),this.guideContentEl=this.root.querySelector('[data-el="guide-content"]'),this.hudDistanceEl=this.root.querySelector('[data-el="hud-dist"]'),this.hudScoreEl=this.root.querySelector('[data-el="hud-score"]'),this.hudCoinsEl=this.root.querySelector('[data-el="hud-coins"]'),this.levelBadgeEl=this.root.querySelector('[data-el="level-badge"]'),this.sizeBadgeEl=this.root.querySelector('[data-el="size-badge"]'),this.sizeBadgeIconEl=this.root.querySelector('[data-el="size-icon"]'),this.sizeBadgeTextEl=this.root.querySelector('[data-el="size-text"]'),this.chaosBannerEl=this.root.querySelector('[data-el="chaos-banner"]'),this.chaosLabelEl=this.root.querySelector('[data-el="chaos-label"]'),this.chaosTitleEl=this.root.querySelector('[data-el="chaos-title"]'),this.chaosFillEl=this.root.querySelector('[data-el="chaos-fill"]'),this.tutorialPillEl=this.root.querySelector('[data-el="tutorial-pill"]'),this.shrinkBtnEl=this.root.querySelector('[data-action="shrink"]'),this.growBtnEl=this.root.querySelector('[data-action="grow"]'),this.goReasonEl=this.root.querySelector('[data-el="go-reason"]'),this.goNewBestEl=this.root.querySelector('[data-el="go-new-best"]'),this.goDistEl=this.root.querySelector('[data-el="go-dist"]'),this.goScoreEl=this.root.querySelector('[data-el="go-score"]'),this.goCoinsEl=this.root.querySelector('[data-el="go-coins"]'),this.goBestEl=this.root.querySelector('[data-el="go-best"]'),this.goReviveBtn=this.root.querySelector('[data-action="revive"]'),this.goReviveStatusEl=this.root.querySelector('[data-el="go-revive-status"]'),this.root.querySelectorAll('[data-action="sfx"]').forEach(n=>{const r=n;this.sfxBtns.push(r),r.addEventListener("click",()=>e.onToggleSfx())}),this.root.querySelectorAll('[data-action="music"]').forEach(n=>{const r=n;this.musicBtns.push(r),r.addEventListener("click",()=>e.onToggleMusic())}),this.root.querySelector('[data-action="play"]')?.addEventListener("click",()=>e.onPlay()),this.goReviveBtn.addEventListener("click",()=>e.onRevive()),this.root.querySelector('[data-action="open-shop"]')?.addEventListener("click",()=>e.onOpenShop()),this.root.querySelector('[data-action="close-shop"]')?.addEventListener("click",()=>e.onCloseShop()),this.root.querySelectorAll('[data-action="open-guide"]').forEach(n=>n.addEventListener("click",()=>e.onOpenGuide())),this.root.querySelectorAll('[data-action="close-guide"]').forEach(n=>n.addEventListener("click",()=>e.onCloseGuide())),this.guideOverlay.addEventListener("click",n=>{n.target===this.guideOverlay&&e.onCloseGuide()}),this.guideOverlay.querySelectorAll("[data-guide-tab]").forEach(n=>{const r=n;this.guideTabBtns.push(r),r.addEventListener("click",()=>{this.activeGuideTab=r.dataset.guideTab,this.guideTabBtns.forEach(a=>a.classList.toggle("active",a===r)),this.renderGuide()})}),this.root.querySelector('[data-action="pause"]')?.addEventListener("click",()=>e.onPauseToggle()),this.root.querySelector('[data-action="resume"]')?.addEventListener("click",()=>e.onPauseToggle()),this.root.querySelectorAll('[data-action="retry"]').forEach(n=>n.addEventListener("click",()=>e.onRetry())),this.root.querySelectorAll('[data-action="home"]').forEach(n=>n.addEventListener("click",()=>e.onHome())),this.shopOverlay.querySelectorAll("[data-tab]").forEach(n=>{const r=n;this.shopTabBtns.push(r),r.addEventListener("click",()=>{this.activeShopTab=r.dataset.tab,this.shopTabBtns.forEach(a=>a.classList.toggle("active",a===r)),this.lastSaveSnapshot&&this.renderShop(this.lastSaveSnapshot)})});const i=(n,r)=>{n.addEventListener("pointerdown",a=>{a.preventDefault(),r()})};i(this.shrinkBtnEl,e.onShrink),i(this.growBtnEl,e.onGrow)}setMuteUI(t,e){for(const i of this.sfxBtns)i.textContent=t?"🔇":"🔊",i.classList.toggle("muted",t);for(const i of this.musicBtns)i.textContent=e?"🚫":"🎵",i.classList.toggle("muted",e)}showMenu(t,e){this.menuCoinsEl.textContent=String(t),this.menuBestEl.textContent=String(e),this.menuScreen.classList.remove("hidden"),this.shopOverlay.classList.add("hidden"),this.guideOverlay.classList.add("hidden"),this.hudScreen.classList.add("hidden"),this.pauseOverlay.classList.add("hidden"),this.gameoverOverlay.classList.add("hidden")}showGuide(){this.activeGuideTab="basics",this.guideTabBtns.forEach(t=>t.classList.toggle("active",t.dataset.guideTab==="basics")),this.renderGuide(),this.guideOverlay.classList.remove("hidden")}hideGuide(){this.guideOverlay.classList.add("hidden")}renderGuide(){this.activeGuideTab==="basics"?this.guideContentEl.innerHTML=`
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
      `}showShop(t){this.lastSaveSnapshot=t,this.menuScreen.classList.add("hidden"),this.shopOverlay.classList.remove("hidden"),this.renderShop(t)}hideShop(t){this.shopOverlay.classList.add("hidden"),this.showMenu(t.totalCoins,t.bestScore)}renderShop(t){if(this.lastSaveSnapshot=t,this.shopCoinsEl.textContent=String(t.totalCoins),this.shopGridEl.innerHTML="",this.activeShopTab==="skins")for(const e of Vr){const i=t.unlockedSkins.includes(e.id),n=t.equippedSkin===e.id,r=t.totalCoins>=e.cost,a=document.createElement("button");a.className=`shop-item ${n?"equipped":i?"owned":r?"locked":"cant-afford"}`,a.innerHTML=`
          <div class="shop-swatch" style="background:${e.swatch}"></div>
          <div class="shop-item-name">${e.name}</div>
          <div class="shop-item-status">${n?"ON":i?"USE":`🪙 ${e.cost}`}</div>
        `,a.addEventListener("click",()=>this.actions.onSelectSkin(e.id,e.cost)),this.shopGridEl.appendChild(a)}else if(this.activeShopTab==="faces")for(const e of Jp){const i=t.unlockedFaces.includes(e.id),n=t.equippedFace===e.id,r=t.totalCoins>=e.cost,a=document.createElement("button");a.className=`shop-item ${n?"equipped":i?"owned":r?"locked":"cant-afford"}`,a.innerHTML=`
          <div class="shop-swatch" style="background:#fff7ed">${e.icon}</div>
          <div class="shop-item-name">${e.name}</div>
          <div class="shop-item-status">${n?"ON":i?"USE":`🪙 ${e.cost}`}</div>
        `,a.addEventListener("click",()=>this.actions.onSelectFace(e.id,e.cost)),this.shopGridEl.appendChild(a)}else for(const e of Wr){const i=t.unlockedTrails.includes(e.id),n=t.equippedTrail===e.id,r=t.totalCoins>=e.cost,a=document.createElement("button");a.className=`shop-item ${n?"equipped":i?"owned":r?"locked":"cant-afford"}`,a.innerHTML=`
          <div class="shop-swatch" style="background:#eff6ff">${e.icon}</div>
          <div class="shop-item-name">${e.name}</div>
          <div class="shop-item-status">${n?"ON":i?"USE":`🪙 ${e.cost}`}</div>
        `,a.addEventListener("click",()=>this.actions.onSelectTrail(e.id,e.cost)),this.shopGridEl.appendChild(a)}}showPlaying(){this.menuScreen.classList.add("hidden"),this.shopOverlay.classList.add("hidden"),this.guideOverlay.classList.add("hidden"),this.hudScreen.classList.remove("hidden"),this.pauseOverlay.classList.add("hidden"),this.gameoverOverlay.classList.add("hidden"),this.lastHudChaosKey=""}showPaused(){this.pauseOverlay.classList.remove("hidden")}hidePaused(){this.pauseOverlay.classList.add("hidden")}showGameOver(t){this.goReasonEl.textContent=t.reason,this.goScoreEl.textContent=String(t.score),this.goDistEl.textContent=`${t.distance}m`,this.goCoinsEl.textContent=`+${t.coinsEarned}`,this.goBestEl.textContent=String(t.bestScore),this.goNewBestEl.classList.toggle("hidden",!t.isNewBest),this.goReviveBtn.classList.toggle("hidden",!t.canRevive),this.goReviveBtn.disabled=!1,this.goReviveBtn.textContent="🎬 REVIVE (WATCH AD)",this.goReviveStatusEl.classList.add("hidden"),this.goReviveStatusEl.textContent="",this.gameoverOverlay.classList.remove("hidden")}setReviveLoading(t,e=""){this.goReviveBtn.disabled=t,this.goReviveBtn.textContent=t?"⏳ LOADING AD...":"🎬 REVIVE (WATCH AD)",e?(this.goReviveStatusEl.textContent=e,this.goReviveStatusEl.classList.remove("hidden")):this.goReviveStatusEl.classList.add("hidden")}hideGameOver(){this.gameoverOverlay.classList.add("hidden")}updateHUD(t){this.hudDistanceEl.textContent=`${t.distance}m`,this.hudScoreEl.textContent=String(t.score),this.hudCoinsEl.textContent=String(t.coinsRun);const e=t.level>=4?"🔥 MAX":`LVL ${t.level}`;this.levelBadgeEl.className=`level-badge lvl-${Math.min(4,Math.max(1,t.level))}`,this.levelBadgeEl.textContent=`${e} · ${t.speedMult.toFixed(1)}×`;const i=t.targetSize;this.shrinkBtnEl.classList.toggle("active",i==="SMALL"),this.growBtnEl.classList.toggle("active",i==="GIANT"),this.sizeBadgeEl.className=`size-badge ${t.sizeMode.toLowerCase()}`,t.sizeMode==="SMALL"?(this.sizeBadgeIconEl.textContent="↘↙",this.sizeBadgeTextEl.textContent="TINY"):t.sizeMode==="GIANT"?(this.sizeBadgeIconEl.textContent="↖↗",this.sizeBadgeTextEl.textContent="GIANT"):(this.sizeBadgeIconEl.textContent="●",this.sizeBadgeTextEl.textContent="NORMAL");const n=t.chaosState==="ACTIVE"&&t.chaosEvents.some(r=>r.reverseGravity);if(t.tutorialText&&!n?(this.tutorialPillEl.textContent=t.tutorialText,this.tutorialPillEl.classList.remove("hidden")):this.tutorialPillEl.classList.add("hidden"),this.chaosBannerEl.classList.toggle("reverse-top",n),t.chaosState==="IDLE"||t.chaosEvents.length===0)this.chaosBannerEl.classList.add("hidden"),this.lastHudChaosKey="IDLE";else{const r=t.chaosEvents.length>1,a=`${t.chaosState}_${t.chaosEvents.map(o=>o.id).join("+")}`;this.chaosBannerEl.classList.remove("hidden"),this.chaosBannerEl.classList.toggle("warning",t.chaosState==="WARNING"),a!==this.lastHudChaosKey&&(this.lastHudChaosKey=a,this.chaosTitleEl.textContent=t.chaosEvents.map(o=>o.title).join(" + "),this.chaosBannerEl.style.borderColor="#1a2238",this.chaosBannerEl.style.background=t.chaosState==="WARNING"?r?"linear-gradient(135deg, #f43f5e 0%, #fbbf24 100%)":"linear-gradient(135deg, #ffbe0b 0%, #ff6b00 100%)":r?`linear-gradient(135deg, ${t.chaosEvents[0].color} 0%, ${t.chaosEvents[1].color} 100%)`:`linear-gradient(135deg, ${t.chaosEvents[0].color} 0%, #1a2238 140%)`),this.chaosLabelEl.textContent=t.chaosState==="WARNING"?`⚠ ${r?"DOUBLE CHAOS":"CHAOS"} IN ${Math.ceil(t.chaosRemaining)}...`:`${r?"DOUBLE CHAOS!":t.chaosEvents[0].shortDesc} · ${t.chaosRemaining.toFixed(1)}s`,this.chaosFillEl.style.transform=`scaleX(${t.chaosProgress.toFixed(3)})`}}spawnCallout(t,e="#fff"){const i=document.createElement("div");i.className="popup-callout",i.textContent=t,i.style.color=e,this.hudScreen.appendChild(i),window.setTimeout(()=>i.remove(),860)}flashScreen(t,e=.28){this.flashOverlay.style.background=t,this.flashOverlay.style.transition="none",this.flashOverlay.style.opacity=String(e),requestAnimationFrame(()=>{this.flashOverlay.style.transition="opacity 0.28s ease-out",this.flashOverlay.style.opacity="0"})}}class dm{constructor(){w(this,"initialized",!1)}getYTGame(){if(!(typeof window>"u"))return window.ytgame}init(t={}){if(this.initialized)return;this.initialized=!0;const e=this.getYTGame();e?.system&&(t.onPause&&e.system.onPause?.(t.onPause),t.onResume&&e.system.onResume?.(t.onResume),t.onAudioEnabledChange&&e.system.onAudioEnabledChange?.(t.onAudioEnabledChange))}firstFrameReady(){this.getYTGame()?.game?.firstFrameReady?.()}gameReady(){this.getYTGame()?.game?.gameReady?.()}sendScore(t){this.getYTGame()?.engagement?.sendScore?.({value:Math.floor(t)})}hasRewardedAds(){return typeof this.getYTGame()?.ads?.requestRewardedAd=="function"}async requestRewardedAd(t){const e=this.getYTGame()?.ads?.requestRewardedAd;if(typeof e!="function")return"unavailable";try{return await e(t)?"earned":"dismissed"}catch{return"unavailable"}}}const hs=5687551,Tn=8378623;class fm{constructor(t,e){w(this,"renderer");w(this,"scene");w(this,"camera");w(this,"hemiLight");w(this,"sunLight");w(this,"fog");w(this,"skyColor",new kt(hs));w(this,"targetSkyColor",new kt(hs));w(this,"fogColor",new kt(Tn));w(this,"targetFogColor",new kt(Tn));w(this,"save",new jp);w(this,"audio");w(this,"physics",new tm);w(this,"score");w(this,"particles");w(this,"player");w(this,"cameraCtrl");w(this,"coins");w(this,"obstacles");w(this,"world");w(this,"chaos",new cm);w(this,"speedLines");w(this,"ui");w(this,"playables",new dm);w(this,"state","MENU");w(this,"runTime",0);w(this,"currentLevel",1);w(this,"currentSpeed",bn);w(this,"hitstopTimer",0);w(this,"trailTimer",0);w(this,"emberTimer",0);w(this,"heavyStreakTimer",0);w(this,"giantStompTimer",0);w(this,"reverseSafeTimer",0);w(this,"reverseEntryGrace",0);w(this,"revivedThisRun",!1);w(this,"reviveInProgress",!1);w(this,"reviveShieldTimer",0);w(this,"coinsSavedThisRun",0);w(this,"godMode",!1);w(this,"godCooldown",0);w(this,"lastFrameMs",0);w(this,"rafId",0);w(this,"hudThrottle",0);const i=this.save.getData();this.audio=new Qp(i.sfxMuted,i.musicMuted),this.score=new em(i.bestScore,i.bestDistance),this.renderer=new Pp({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=To,this.renderer.toneMapping=Ao,this.renderer.toneMappingExposure=1.08,this.scene=new Lp,this.scene.background=this.skyColor,this.fog=new ia(Tn,42,118),this.scene.fog=this.fog,this.camera=new Oe(58,16/9,.2,180),this.cameraCtrl=new rm(this.camera),this.hemiLight=new qp(14743551,16771235,1.08),this.scene.add(this.hemiLight),this.sunLight=new Kp(16775920,1.45),this.sunLight.position.set(16,28,14),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=90,this.sunLight.shadow.camera.left=-18,this.sunLight.shadow.camera.right=18,this.sunLight.shadow.camera.top=24,this.sunLight.shadow.camera.bottom=-28,this.sunLight.shadow.bias=-.0012,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.particles=new im(this.scene),this.speedLines=new hm(this.scene),this.coins=new am(this.scene),this.obstacles=new om(this.scene),this.world=new lm(this.scene,this.obstacles,this.coins),this.player=new sm(this.scene),this.applySavedCosmetics(),this.ui=new um(e,{onPlay:()=>this.startRun(),onRetry:()=>this.startRun(),onRevive:()=>{this.handleRevive()},onHome:()=>this.goToMenu(),onPauseToggle:()=>this.togglePause(),onShrink:()=>this.requestSize("SMALL"),onGrow:()=>this.requestSize("GIANT"),onToggleSfx:()=>this.toggleSfx(),onToggleMusic:()=>this.toggleMusic(),onOpenShop:()=>this.openShop(),onCloseShop:()=>this.closeShop(),onOpenGuide:()=>{this.audio.playClick(),this.ui.showGuide()},onCloseGuide:()=>{this.audio.playClick(),this.ui.hideGuide()},onSelectSkin:(n,r)=>this.handleSkinSelect(n,r),onSelectFace:(n,r)=>this.handleFaceSelect(n,r),onSelectTrail:(n,r)=>this.handleTrailSelect(n,r)}),this.ui.setMuteUI(i.sfxMuted,i.musicMuted),this.world.reset(),this.handleResize(),this.ui.showMenu(i.totalCoins,i.bestScore),this.bindEvents(),this.playables.init({onPause:()=>{this.state==="PLAYING"&&this.togglePause()},onResume:()=>{this.state==="PAUSED"&&this.togglePause()},onAudioEnabledChange:n=>{this.audio.setSfxMuted(!n),this.audio.setMusicMuted(!n),this.ui.setMuteUI(!n,!n)}}),this.playables.firstFrameReady(),this.playables.gameReady(),this.lastFrameMs=performance.now(),this.rafId=requestAnimationFrame(n=>this.loop(n))}applySavedCosmetics(){const t=this.save.getData();this.player.applySkin(t.equippedSkin),this.player.applyFace(t.equippedFace)}openShop(){this.audio.playClick(),this.player.setShopPreview(!0),this.ui.showShop(this.save.getData())}closeShop(){this.audio.playClick(),this.player.setShopPreview(!1),this.ui.hideShop(this.save.getData())}handleSkinSelect(t,e){const i=this.save.buyOrEquipSkin(t,e);if(i==="bought")this.audio.playPurchase(),this.particles.burstCoin(0,1.4,0);else if(i==="equipped")this.audio.playClick();else{this.audio.playBump();return}this.player.applySkin(t),this.player.size.addSquashImpulse(4.5),this.ui.renderShop(this.save.getData())}handleFaceSelect(t,e){const i=this.save.buyOrEquipFace(t,e);if(i==="bought")this.audio.playPurchase(),this.particles.burstCoin(0,1.7,0);else if(i==="equipped")this.audio.playClick();else{this.audio.playBump();return}this.player.applyFace(t),this.player.size.addSquashImpulse(-4),this.ui.renderShop(this.save.getData())}handleTrailSelect(t,e){const i=this.save.buyOrEquipTrail(t,e);if(i==="bought")this.audio.playPurchase();else if(i==="equipped")this.audio.playClick();else{this.audio.playBump();return}const n=Wr.find(r=>r.id===t);if(n&&n.colors.length>0)for(let r=0;r<10;r++)this.particles.spawnTrailDot(0,1,.3,n.colors[r%n.colors.length],1.1,t==="fire"?2.6:1.5);this.ui.renderShop(this.save.getData())}bindEvents(){window.addEventListener("resize",()=>this.handleResize()),window.addEventListener("keydown",t=>this.handleKeyDown(t)),window.addEventListener("pointerdown",()=>this.audio.unlock(),{once:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.state==="PLAYING"&&this.togglePause()})}handleResize(){const t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}handleKeyDown(t){if(t.repeat)return;const e=t.code;if(this.state==="PLAYING")e==="ArrowLeft"||e==="KeyA"?(t.preventDefault(),this.requestSize("SMALL")):e==="ArrowRight"||e==="KeyD"?(t.preventDefault(),this.requestSize("GIANT")):(e==="Escape"||e==="KeyP")&&this.togglePause();else if(this.state==="GAMEOVER"){if(this.reviveInProgress)return;(e==="Space"||e==="Enter")&&(t.preventDefault(),this.startRun())}else this.state==="MENU"?(e==="Space"||e==="Enter")&&(t.preventDefault(),this.startRun()):this.state==="PAUSED"&&(e==="Escape"||e==="KeyP"||e==="Space")&&(t.preventDefault(),this.togglePause())}requestSize(t){this.state!=="PLAYING"||this.player.isInRagdoll()||!this.player.size.setTargetSize(t)||(t==="SMALL"?(this.audio.playShrink(),this.particles.burstSizeShift(this.player.position.x,this.player.position.y,this.player.position.z,!1)):(this.audio.playGrow(),this.particles.burstSizeShift(this.player.position.x,this.player.position.y,this.player.position.z,!0),this.cameraCtrl.addShake(.14)))}toggleSfx(){const t=!this.audio.isSfxMuted();this.audio.setSfxMuted(t),this.save.setSfxMuted(t),this.ui.setMuteUI(t,this.audio.isMusicMuted()),t||this.audio.playClick()}toggleMusic(){const t=!this.audio.isMusicMuted();this.audio.setMusicMuted(t),this.save.setMusicMuted(t),this.ui.setMuteUI(this.audio.isSfxMuted(),t),this.audio.playClick()}togglePause(){this.state==="PLAYING"?(this.state="PAUSED",this.ui.showPaused(),this.audio.playClick()):this.state==="PAUSED"&&(this.state="PLAYING",this.lastFrameMs=performance.now(),this.ui.hidePaused(),this.audio.playClick())}goToMenu(){this.audio.playClick(),this.audio.stopMusic(),this.state="MENU",this.resetWorldState(),this.applySavedCosmetics();const t=this.save.getData();this.ui.showMenu(t.totalCoins,t.bestScore)}startRun(){this.audio.unlock(),this.audio.playClick(),this.resetWorldState(),this.applySavedCosmetics(),this.state="PLAYING",this.ui.showPlaying(),this.audio.startMusic(),this.pushHudSnapshot()}resetWorldState(){this.runTime=0,this.currentLevel=1,this.currentSpeed=bn,this.hitstopTimer=0,this.trailTimer=0,this.emberTimer=0,this.heavyStreakTimer=0,this.giantStompTimer=0,this.reverseSafeTimer=0,this.reverseEntryGrace=0,this.revivedThisRun=!1,this.reviveInProgress=!1,this.reviveShieldTimer=0,this.coinsSavedThisRun=0,this.player.setShieldBlink(!1,0),this.physics.reset(),this.chaos.reset(),this.speedLines.hideAll(),this.particles.clear(),this.player.reset(),this.cameraCtrl.reset(),this.world.reset();const t=this.save.getData();this.score.reset(t.bestScore,t.bestDistance),this.targetSkyColor.setHex(hs),this.targetFogColor.setHex(Tn),this.skyColor.copy(this.targetSkyColor),this.fogColor.copy(this.targetFogColor),this.fog.color.copy(this.fogColor)}triggerGameOver(t,e=0,i=9,n=8){if(this.state!=="PLAYING")return;if(this.godMode){this.godCooldown<=0&&(this.godCooldown=.7,this.audio.playBump(),this.player.triggerHurtShake(),this.cameraCtrl.addShake(.18),this.ui.spawnCallout(`🛡 ${t}`,"#4ade80")),this.physics.getModifiers().reverseGravity?(this.player.position.y=ue-this.player.size.getCollisionHeight(),this.player.velocity.y=0,this.player.grounded=!0):this.player.position.y<-.5&&(this.player.position.y=.2,this.player.velocity.y=10,this.player.grounded=!1);return}this.state="GAMEOVER",this.audio.stopMusic(),this.audio.playGameOver(),this.cameraCtrl.addShake(.65),this.ui.flashScreen("#ff3b5c",.34),this.particles.burstBonk(this.player.position.x,this.player.position.y,this.player.position.z),this.speedLines.hideAll(),this.player.triggerRagdoll(e,i,n);const r=this.score.getCoinsRun(),a=this.score.getScore(),o=this.score.getDistance(),l=Math.max(0,r-this.coinsSavedThisRun);this.save.addCoins(l),this.coinsSavedThisRun=r;const c=this.save.updateBest(a,o);this.playables.sendScore(a),this.pushHudSnapshot();const h=!this.revivedThisRun&&(this.playables.hasRewardedAds()||!1);window.setTimeout(()=>{this.state==="GAMEOVER"&&this.ui.showGameOver({reason:t,score:a,distance:o,coinsEarned:r,bestScore:this.save.getData().bestScore,isNewBest:c,canRevive:h})},520)}async handleRevive(){if(this.state!=="GAMEOVER"||this.revivedThisRun||this.reviveInProgress)return;this.reviveInProgress=!0,this.audio.playClick(),this.ui.setReviveLoading(!0);const t=this.audio.isSfxMuted(),e=this.audio.isMusicMuted();this.audio.setSfxMuted(!0),this.audio.setMusicMuted(!0);let i=await this.playables.requestRewardedAd("revive-run-1");if(this.audio.setSfxMuted(t),this.audio.setMusicMuted(e),this.reviveInProgress=!1,this.state==="GAMEOVER")if(i==="earned"){this.revivedThisRun=!0,this.reviveShieldTimer=2.4;const n=this.physics.getModifiers(),r=n.reverseGravity?ue-this.player.size.getCollisionHeight():0;this.player.reviveAt(r,n.reverseGravity),this.ui.hideGameOver(),this.state="PLAYING",this.lastFrameMs=performance.now(),this.audio.startMusic(),this.audio.playPurchase(),this.ui.spawnCallout("REVIVED! 🛡 2.4s","#c084fc"),this.ui.flashScreen("#c084fc",.25),this.pushHudSnapshot()}else i==="dismissed"?this.ui.setReviveLoading(!1,"Watch the full ad to revive."):this.ui.setReviveLoading(!1,"Ad unavailable right now — try Retry!")}loop(t){this.rafId=requestAnimationFrame(i=>this.loop(i));const e=Math.min(.05,Math.max(.001,(t-this.lastFrameMs)/1e3));this.lastFrameMs=t,this.state==="MENU"?this.updateMenu(e):this.state==="PLAYING"?this.hitstopTimer>0?(this.hitstopTimer-=e,this.particles.update(e*.35)):this.updatePlaying(e):this.state==="GAMEOVER"&&this.updateGameOver(e),this.skyColor.lerp(this.targetSkyColor,1-Math.exp(-3*e)),this.fogColor.lerp(this.targetFogColor,1-Math.exp(-3*e)),this.fog.color.copy(this.fogColor),this.sunLight.position.set(this.player.position.x+16,28,this.player.position.z+14),this.sunLight.target.position.set(this.player.position.x,0,this.player.position.z-6),this.renderer.render(this.scene,this.camera)}updateMenu(t){this.player.updateMenuShowcase(t),this.cameraCtrl.updateMenu(t,this.player.size.getCurrentScale()),this.coins.update(t,this.player.position,0,0,()=>{}),this.emitCosmeticTrail(t,.22),this.particles.update(t)}updateGameOver(t){this.player.velocity.y-=28*t,this.player.position.addScaledVector(this.player.velocity,t),this.player.position.y<-12&&(this.player.position.y=-12,this.player.velocity.set(0,0,0)),this.player.updateVisuals(t,0,0),this.particles.update(t),this.cameraCtrl.updatePlaying(t,this.player.position,this.player.size.getCurrentScale(),!0)}emitCosmeticTrail(t,e){const i=this.save.getData().equippedTrail;if(i==="none")return;const n=Wr.find(r=>r.id===i);if(!(!n||n.colors.length===0)&&(this.trailTimer-=t,this.trailTimer<=0)){this.trailTimer=e;const r=n.colors[Math.floor(Math.random()*n.colors.length)];this.particles.spawnTrailDot(this.player.position.x,this.player.position.y,this.player.position.z,r,this.player.size.getCurrentScale(),i==="fire"?2.6:1.5)}}getChaosCallbacks(){return{onWarning:t=>{this.audio.playChaosWarning();const e=t.length>1?`⚠ DOUBLE: ${t.map(i=>i.title).join(" + ")}!`:`⚠ ${t[0].title}!`;this.ui.spawnCallout(e,t[0].color)},onStart:t=>{this.physics.applyChaosEvents(t);const e=this.physics.getModifiers();e.reverseGravity?(this.audio.playFlip(),this.player.setUpsideDown(!0),this.player.grounded=!1,this.player.velocity.y=14,this.reverseEntryGrace=.6):this.audio.playChaosStart(),this.targetSkyColor.setHex(t[0].skyTop),this.targetFogColor.setHex(t[0].fogColor),this.ui.flashScreen(t[0].color,.24),this.cameraCtrl.addShake(t.length>1?.36:.28),t.some(i=>i.id==="slippery_world")?this.world.setFloorOverride("SLIPPERY"):t.some(i=>i.id==="bounce_world")?this.world.setFloorOverride("BOUNCE"):this.world.setFloorOverride("NORMAL"),this.world.setLavaActive(e.lavaActive,this.player.position.z),this.world.setHighGravityActive(e.gravityMult>1.2),this.world.setGiantWorldScale(e.worldScale),this.world.setReverseGravityActive(e.reverseGravity,this.player.position.z),this.world.setRotationAmplitude(e.rotationAmplitude)},onEnd:t=>{this.physics.reset(),this.world.setFloorOverride("NORMAL"),this.world.setLavaActive(!1),this.world.setHighGravityActive(!1),this.world.setGiantWorldScale(1),this.world.setReverseGravityActive(!1),this.world.setRotationAmplitude(0),t.some(i=>i.reverseGravity)&&(this.player.setUpsideDown(!1),this.player.grounded=!1,this.player.velocity.y=-3.5,this.reverseSafeTimer=1.85,this.audio.playFlip()),this.targetSkyColor.setHex(hs),this.targetFogColor.setHex(Tn);const e=t.length>1?200:100;this.score.addBonus(e),this.ui.spawnCallout(t.length>1?"DOUBLE CHAOS! +200":"CHAOS SURVIVED! +100","#4ade80")}}}updatePlaying(t){this.runTime+=t,this.godCooldown>0&&(this.godCooldown=Math.max(0,this.godCooldown-t));const e=Math.min(xo,bn+this.runTime*.048);this.currentSpeed+=(e-this.currentSpeed)*(1-Math.exp(-2*t));const i=this.runTime<30?1:this.runTime<60?2:this.runTime<120?3:4;if(i>this.currentLevel){this.currentLevel=i;const d=i===2?"LEVEL 2! FASTER!":i===3?"LEVEL 3! COMBOS UP!":"🔥 MAX CHAOS! DOUBLE EVENTS!",E=i===2?"#38bdf8":i===3?"#fb923c":"#f43f5e";this.ui.spawnCallout(d,E),this.audio.playChaosWarning()}this.chaos.update(t,this.runTime,this.getChaosCallbacks());const n=this.physics.getModifiers(),r=n.reverseGravity?null:this.getCeilingClearanceAt(this.player.position.z);this.player.size.update(t,r,()=>{this.audio.playBump(),this.cameraCtrl.addShake(.1)});const a=this.player.size.getEffectiveMode()==="GIANT",o=n.gravityMult>1.2,l=n.worldScale>1.08;this.player.size.setHeavySquash(o&&a?.16:o?.05:0);const c=o&&a&&this.player.grounded?.9:1,h=this.physics.getSlipFactor(a),u=this.player.grounded?0:this.player.velocity.z,p=(this.currentSpeed*c+u)*t;this.player.position.z-=p;const f=this.world.getWorldRoll();if(h>.05&&this.player.grounded?this.player.position.x=Math.sin(this.runTime*(a?3.2:2.1))*.42*h:Math.abs(f)>.02?this.player.position.x=-Math.sin(f)*(a?2.1:1.1):this.player.position.x*=Math.exp(-8*t),this.obstacles.update(t,this.player.position.z),this.world.update(t,this.player.position.z,this.runTime),this.reverseSafeTimer>0&&(this.reverseSafeTimer=Math.max(0,this.reverseSafeTimer-t)),this.reverseEntryGrace>0&&(this.reverseEntryGrace=Math.max(0,this.reverseEntryGrace-t)),this.reviveShieldTimer>0&&(this.reviveShieldTimer=Math.max(0,this.reviveShieldTimer-t),this.player.setShieldBlink(this.reviveShieldTimer>0,this.runTime)),this.reviveShieldTimer<=0){if(n.reverseGravity){if(this.reverseEntryGrace<=0&&this.checkCeilingObstacleInteractions(t))return}else if(this.reverseSafeTimer<=.15&&this.checkObstacleInteractions(t))return}const g=this.player.size.getWeight(),v=this.physics.getEffectiveGravity(g);if(n.reverseGravity){const d=ue-this.player.size.getCollisionHeight();this.player.grounded?(this.player.position.y=d,this.audio.playFootstep(this.player.size.getCurrentScale(),l)):(this.player.velocity.y+=v*t,this.player.position.y+=this.player.velocity.y*t,this.player.position.y>=d&&(this.player.position.y=d,this.player.velocity.y=0,this.player.velocity.z=0,this.player.grounded=!0,this.player.size.addSquashImpulse(4.5),this.audio.playLand(this.player.size.getCurrentScale()))),this.player.updateShadow(ue-.04)}else{const d=this.world.isOverGround(this.player.position.z),E=this.isNarrowBeamSupporting(this.player.position.z),b=d.groundedSurface||this.isFragileBridgeSupporting(this.player.position.z)||E||this.reverseSafeTimer>0||this.reviveShieldTimer>0;if(this.player.grounded)b?(this.audio.playFootstep(this.player.size.getCurrentScale(),l),l&&a&&(this.giantStompTimer-=t,this.giantStompTimer<=0&&(this.giantStompTimer=.28,this.cameraCtrl.addShake(.14),this.particles.burstLandDust(this.player.position.x,0,this.player.position.z,1.35))),n.bounceMult>1.5&&r===null&&Math.sin(this.runTime*7.5)>.92&&(this.player.grounded=!1,this.player.velocity.y=8.4*this.player.size.getBounceMult(),this.player.size.addSquashImpulse(-3.6),this.audio.playBounce(.75))):this.player.grounded=!1;else{const S=this.reverseSafeTimer>0?v*.62:v;if(this.player.velocity.y-=S*t,this.player.position.y+=this.player.velocity.y*t,b&&this.player.position.y<=0&&this.player.velocity.y<=0){const O=this.player.velocity.y;this.player.position.y=0;const C=this.physics.getLandingBounceVelocity(O,this.player.size.getBounceMult());if(C>1&&r===null)this.player.velocity.y=C,this.player.velocity.z=.8,this.player.grounded=!1,this.player.size.addSquashImpulse(5.5),this.audio.playBounce(this.player.size.getCurrentScale()),this.particles.burstLandDust(this.player.position.x,0,this.player.position.z,this.player.size.getCurrentScale());else{this.player.velocity.y=0,this.player.velocity.z=0,this.player.grounded=!0;const A=this.player.size.getCurrentScale();this.player.size.addSquashImpulse(Math.min(7.5,Math.abs(O)*.25*Math.max(.7,A))),this.audio.playLand(A),this.particles.burstLandDust(this.player.position.x,0,this.player.position.z,A),A>1.25&&Math.abs(O)>9&&this.cameraCtrl.addShake(.22)}}}this.player.updateShadow(b?0:-12)}const m=this.world.getLavaY();if(!n.reverseGravity&&this.reverseSafeTimer<=0&&this.reviveShieldTimer<=0&&(this.player.position.y<-3.4||n.lavaActive&&this.player.position.y<=m+.1)){const d=n.lavaActive?"LAVA SPLASH! 🔥":"FELL IN THE GAP!";this.triggerGameOver(d,0,10,2);return}this.coins.update(t,this.player.position,this.player.size.getCollisionHeight(),this.player.size.getCollisionRadius(),(d,E,b)=>{const S=this.score.addCoin();this.audio.playCoin(S),this.particles.burstCoin(d,E,b)}),n.lavaActive&&(this.emberTimer-=t,this.emberTimer<=0&&(this.emberTimer=.065,this.particles.spawnLavaEmber(this.player.position.z))),o&&(this.heavyStreakTimer-=t,this.heavyStreakTimer<=0&&(this.heavyStreakTimer=.075,this.particles.spawnHeavyGravityStreak(this.player.position.z))),this.emitCosmeticTrail(t,.055),this.speedLines.update(t,this.player.position.z,this.currentSpeed,bn,xo),this.score.update(t,Math.max(0,-this.player.position.z)),this.player.updateVisuals(t,this.currentSpeed,h),this.particles.update(t),this.cameraCtrl.updatePlaying(t,this.player.position,this.player.size.getCurrentScale(),!1,n.reverseGravity,n.worldScale),this.hudThrottle-=t,this.hudThrottle<=0&&(this.hudThrottle=.05,this.pushHudSnapshot())}getCeilingClearanceAt(t){let e=null;for(const i of this.obstacles.getItems())(i.kind==="tiny_tunnel"||i.kind==="low_ceiling"||i.kind==="moving_crusher")&&i.clearanceY!==void 0&&t<=i.zStart+.35&&t>=i.zEnd-.35&&(e=e===null?i.clearanceY:Math.min(e,i.clearanceY));return e}isFragileBridgeSupporting(t){for(const e of this.obstacles.getItems())if(e.kind==="fragile_bridge"&&t<=e.zStart+.3&&t>=e.zEnd-.3)return!e.smashed;return!1}isNarrowBeamSupporting(t){for(const e of this.obstacles.getItems())if(e.kind==="narrow_platform"&&t<=e.zStart+.3&&t>=e.zEnd-.3)return!e.smashed;return!1}checkCeilingObstacleInteractions(t){const e=this.player.position.z,i=this.player.size.getCollisionRadius();for(const n of this.world.getCeilingObstacles())if(!n.smashed&&!(e>n.zStart+i*.5||e<n.zEnd-.25)){if(n.kind==="ceil_wall")if(this.player.size.isGiantEnoughToSmash())n.smashed=!0,n.group.visible=!1,this.score.addBonus(50),this.audio.playSmash(),this.particles.burstSmash(0,ue-1.5,(n.zStart+n.zEnd)*.5,16734558),this.cameraCtrl.addShake(.4),this.hitstopTimer=.04,this.player.size.addSquashImpulse(5),this.ui.flashScreen("#ffd43b",.16),this.ui.spawnCallout("SMASH! +50","#ffd43b");else return this.triggerGameOver("TOO SMALL! GROW!",(Math.random()-.5)*6,-6,9),!0;else if(n.kind==="ceil_gate"){if(!this.player.size.isSmallEnoughForTunnel())return this.triggerGameOver("TOO BIG! SHRINK!",(Math.random()-.5)*6,-6,9),!0}else if(n.kind==="ceil_glass"&&this.player.size.getWeight()>1.35&&(n.collapseTimer+=t*1.65,Math.random()<.35&&this.particles.burstSmash(0,ue-.15,e,6809849),n.collapseTimer>.24))return n.smashed=!0,n.group.visible=!1,this.audio.playCrack(),this.particles.burstSmash(0,ue-.2,e,6809849),this.triggerGameOver("GLASS SHATTERED! SHRINK!",0,10,6),!0}return!1}checkObstacleInteractions(t){const e=this.player.position.z,i=this.player.position.y+this.player.size.getCollisionHeight(),n=this.player.size.getCollisionRadius();for(const r of this.obstacles.getItems())if(r.active)switch(r.kind){case"tiny_tunnel":case"low_ceiling":case"moving_crusher":{const a=r.zStart+n*.45,o=r.zEnd;if(e<=a&&e>=o&&r.clearanceY!==void 0){const l=this.player.size.isSmallEnoughForTunnel();if(i>r.clearanceY+.14&&!l){const c=r.kind==="moving_crusher"?"SQUISHED! SHRINK!":r.kind==="tiny_tunnel"?"TOO BIG! SHRINK!":"BONKED HEAD! SHRINK!";return this.triggerGameOver(c,(Math.random()-.5)*6,8,9),!0}}break}case"rotating_hammer":{const a=r.zStart+n*.35,o=r.zEnd;if(e<=a&&e>=o&&Math.abs(r.hammerAngle??1)<.44&&!this.player.size.isSmallEnoughForTunnel()&&i>1.28)return this.triggerGameOver("HAMMERED! SHRINK!",(r.hammerAngle??0)>=0?-12:12,10,7),!0;break}case"narrow_platform":{if(e<=r.zStart&&e>=r.zEnd&&this.player.grounded&&!r.smashed)if(this.player.size.getCurrentScale()>1.05){const o=this.physics.getModifiers().gravityMult>1.2;r.wobbleTimer=(r.wobbleTimer??0)+t*(o?2.6:1.65),r.wobbleTimer>.42&&(r.smashed=!0,this.audio.playCrack(),this.player.grounded=!1,this.player.velocity.y=-1.5,this.ui.spawnCallout("TOO WIDE! SHRINK!","#ff595e"))}else r.wobbleTimer=Math.max(0,(r.wobbleTimer??0)-t*2.5);break}case"giant_wall":{if(r.smashed)break;const a=r.zStart+n*.65,o=r.zEnd-.3;if(e<=a&&e>=o)if(this.player.size.isGiantEnoughToSmash()){const l=this.physics.getModifiers().worldScale>1.08;r.smashed=!0,r.group.visible=!1,this.score.addBonus(l?100:50),this.audio.playSmash(),this.particles.burstSmash(0,1.2,(r.zStart+r.zEnd)*.5,16739146,l),this.cameraCtrl.addShake(l?.64:.42),this.hitstopTimer=l?.062:.045,this.player.size.addSquashImpulse(l?7:5.5),this.ui.flashScreen("#ffd43b",l?.28:.18),this.ui.spawnCallout(l?"MEGA SMASH! +100":"SMASH! +50","#ffd43b")}else return this.triggerGameOver("TOO SMALL! GROW!",(Math.random()-.5)*5,9,11),!0;break}case"heavy_push_block":{if(r.triggered)break;const a=r.zStart+n*.7;if(e<=a&&e>=r.zEnd)if(this.player.size.isGiantEnoughToSmash()){const o=this.physics.getModifiers().worldScale>1.08;r.triggered=!0,r.pushVelocity=this.currentSpeed*(o?1.72:1.48),this.score.addBonus(o?80:40),this.audio.playPush(),this.particles.burstLandDust(0,.3,r.zStart,o?2.5:1.8),this.cameraCtrl.addShake(o?.44:.28),this.player.size.addSquashImpulse(o?4.4:3.2),this.ui.spawnCallout(o?"MEGA PUSH! +80":"POWER PUSH! +40","#ff922b")}else return this.triggerGameOver("NEED GIANT TO PUSH!",(Math.random()-.5)*6,8,10),!0;break}case"fragile_bridge":{if(e<=r.zStart&&e>=r.zEnd&&this.player.grounded){const a=this.player.size.getWeight(),o=this.physics.getModifiers().gravityMult>1.2,l=this.physics.getModifiers().lavaActive;if(a>1.35&&!r.smashed){const c=(o?2.4:1.5)*(l?1.28:1);if(r.collapseTimer=(r.collapseTimer??0)+t*c,Math.random()<.35&&this.particles.burstBridgeCrumb(0,0,e-.5),r.collapseTimer>.22&&r.planks){r.smashed=!0,this.audio.playCrack(),this.cameraCtrl.addShake(.32);for(const h of r.planks)h.cracked=!0;this.player.grounded=!1,this.player.velocity.y=-2.2,this.ui.spawnCallout("TOO HEAVY!","#ff595e")}}else if(a>.72&&r.planks&&Math.random()<.08){const c=Math.floor(Math.random()*r.planks.length);r.planks[c].mesh.position.x=(Math.random()-.5)*.1}}break}case"bouncy_platform":{if(!r.triggered&&e<=r.zStart+.2&&e>=r.zEnd-.2&&this.player.position.y<=.6){r.triggered=!0,r.springBounce=1,this.player.grounded=!1;const a=this.player.size.getJumpVelocity()*1.18;this.player.velocity.y=this.physics.getJumpVelocity(a,!0),this.player.velocity.z=this.currentSpeed*(this.player.size.getLaunchSpeedMult()-.85)*.45,this.player.size.addSquashImpulse(-5.8),this.audio.playBounce(this.player.size.getCurrentScale()),this.particles.burstLandDust(0,.4,e,this.player.size.getCurrentScale()),this.score.addBonus(20)}break}case"large_gap":{if(!r.triggered&&e<=r.zStart+.45&&e>=r.zStart-.65&&this.player.grounded){r.triggered=!0,this.player.grounded=!1;const a=this.player.size.getJumpVelocity()*1.05;this.player.velocity.y=this.physics.getJumpVelocity(a,!0);const o=this.currentSpeed*(this.player.size.getLaunchSpeedMult()-1);this.player.velocity.z=o,this.player.size.addSquashImpulse(-5.2),this.audio.playJump(this.player.size.getCurrentScale())}break}}return!1}pushHudSnapshot(){let t=this.state==="PLAYING"?this.world.getActivePrompt(this.player.position.z):null;if(t){const e=this.player.size.getTargetMode();(t.includes("SHRINK")&&e==="SMALL"||(t.includes("GROW")||t.includes("SMASH")||t.includes("PUSH"))&&e==="GIANT")&&(t=null)}this.ui.updateHUD({distance:this.score.getDistance(),score:this.score.getScore(),coinsRun:this.score.getCoinsRun(),totalCoins:this.save.getData().totalCoins,bestScore:this.score.getBestScore(),bestDistance:this.score.getBestDistance(),sizeMode:this.player.size.getEffectiveMode(),targetSize:this.player.size.getTargetMode(),speed:this.currentSpeed,speedMult:this.currentSpeed/bn,level:this.currentLevel,tutorialText:t,chaosState:this.chaos.getPhase(),chaosEvents:this.chaos.getActiveEvents(),chaosRemaining:this.chaos.getRemaining(),chaosProgress:this.chaos.getProgress()})}dispose(){cancelAnimationFrame(this.rafId),this.audio.stopMusic(),this.renderer.dispose()}}const yo=document.getElementById("game-canvas"),Eo=document.getElementById("ui-layer");yo&&Eo?new fm(yo,Eo):console.error("SIZE MATTERS: Missing #game-canvas or #ui-layer root elements.");
