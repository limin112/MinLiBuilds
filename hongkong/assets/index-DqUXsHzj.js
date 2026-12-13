var Nv=Object.defineProperty;var ip=s=>{throw TypeError(s)};var Uv=(s,e,t)=>e in s?Nv(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var sp=(s,e,t)=>Uv(s,typeof e!="symbol"?e+"":e,t),ru=(s,e,t)=>e.has(s)||ip("Cannot "+t);var ge=(s,e,t)=>(ru(s,e,"read from private field"),t?t.call(s):e.get(s)),bt=(s,e,t)=>e.has(s)?ip("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(s):e.set(s,t),ht=(s,e,t,n)=>(ru(s,e,"write to private field"),n?n.call(s,t):e.set(s,t),t),ut=(s,e,t)=>(ru(s,e,"access private method"),t);var Qa=(s,e,t,n)=>({set _(i){ht(s,e,i,t)},get _(){return ge(s,e,n)}});(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xh="170",Fv={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},zv={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vm=0,_f=1,Gm=2,Ov=3,kv=0,Kf=1,Hm=2,ci=3,Hn=0,sn=1,Xt=2,gi=0,$s=1,vi=2,Mf=3,wf=4,Zf=5,os=100,Wm=101,Xm=102,qm=103,Ym=104,jf=200,bc=201,$m=202,Km=203,va=204,Sc=205,Zm=206,jm=207,Jm=208,Qm=209,eg=210,tg=211,ng=212,ig=213,sg=214,Ac=0,Tc=1,Ec=2,Qs=3,Cc=4,Rc=5,Ic=6,Pc=7,ka=0,rg=1,og=2,Oi=0,ag=1,lg=2,cg=3,hg=4,ug=5,fg=6,dg=7,bf="attached",pg="detached",vh=300,Hi=301,fs=302,ya=303,_a=304,po=306,yi=1e3,Pn=1001,so=1002,Ot=1003,yh=1004,Bv=1004,Bs=1005,Vv=1005,wt=1006,Yr=1007,Gv=1007,Ln=1008,Hv=1008,Wn=1009,Jf=1010,Qf=1011,ro=1012,_h=1013,Wi=1014,Yt=1015,ms=1016,Mh=1017,wh=1018,er=1020,ed=35902,td=1021,nd=1022,$t=1023,id=1024,sd=1025,Ks=1026,tr=1027,ar=1028,Ba=1029,rd=1030,bh=1031,Wv=1032,Sh=1033,oa=33776,aa=33777,la=33778,ca=33779,Lc=35840,Dc=35841,Nc=35842,Uc=35843,Fc=36196,zc=37492,Oc=37496,kc=37808,Bc=37809,Vc=37810,Gc=37811,Hc=37812,Wc=37813,Xc=37814,qc=37815,Yc=37816,$c=37817,Kc=37818,Zc=37819,jc=37820,Jc=37821,ha=36492,Qc=36494,eh=36495,od=36283,th=36284,nh=36285,ih=36286,mg=2200,gg=2201,xg=2202,oo=2300,ao=2301,mc=2302,Vs=2400,Gs=2401,Ma=2402,Ah=2500,ad=2501,vg=0,ld=1,sh=2,yg=3200,_g=3201,Xv=3202,qv=3203,gs=0,Mg=1,Gn="",zt="srgb",jt="srgb-linear",Va="linear",mt="srgb",Yv=0,Us=7680,$v=7681,Kv=7682,Zv=7683,jv=34055,Jv=34056,Qv=5386,ey=512,ty=513,ny=514,iy=515,sy=516,ry=517,oy=518,Sf=519,wg=512,bg=513,Sg=514,Th=515,Ag=516,Tg=517,Eg=518,Cg=519,wa=35044,Jn=35048,ay=35040,ly=35045,cy=35049,hy=35041,uy=35046,fy=35050,dy=35042,py="100",Af="300 es",di=2e3,ba=2001;class Mi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let rp=1234567;const Zs=Math.PI/180,lo=180/Math.PI;function Nn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[s&255]+Qt[s>>8&255]+Qt[s>>16&255]+Qt[s>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function Rt(s,e,t){return Math.max(e,Math.min(t,s))}function cd(s,e){return(s%e+e)%e}function my(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function gy(s,e,t){return s!==e?(t-s)/(e-s):0}function ua(s,e,t){return(1-t)*s+t*e}function xy(s,e,t,n){return ua(s,e,1-Math.exp(-t*n))}function vy(s,e=1){return e-Math.abs(cd(s,e*2)-e)}function yy(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function _y(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function My(s,e){return s+Math.floor(Math.random()*(e-s+1))}function wy(s,e){return s+Math.random()*(e-s)}function by(s){return s*(.5-Math.random())}function Sy(s){s!==void 0&&(rp=s);let e=rp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ay(s){return s*Zs}function Ty(s){return s*lo}function Ey(s){return(s&s-1)===0&&s!==0}function Cy(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ry(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Iy(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function dn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ke(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const co={DEG2RAD:Zs,RAD2DEG:lo,generateUUID:Nn,clamp:Rt,euclideanModulo:cd,mapLinear:my,inverseLerp:gy,lerp:ua,damp:xy,pingpong:vy,smoothstep:yy,smootherstep:_y,randInt:My,randFloat:wy,randFloatSpread:by,seededRandom:Sy,degToRad:Ay,radToDeg:Ty,isPowerOfTwo:Ey,ceilPowerOfTwo:Cy,floorPowerOfTwo:Ry,setQuaternionFromProperEuler:Iy,normalize:Ke,denormalize:dn};class ie{constructor(e=0,t=0){ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $e{constructor(e,t,n,i,r,o,a,l,c){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],y=i[4],_=i[7],T=i[2],S=i[5],w=i[8];return r[0]=o*x+a*v+l*T,r[3]=o*m+a*y+l*S,r[6]=o*g+a*_+l*w,r[1]=c*x+h*v+u*T,r[4]=c*m+h*y+u*S,r[7]=c*g+h*_+u*w,r[2]=f*x+d*v+p*T,r[5]=f*m+d*y+p*S,r[8]=f*g+d*_+p*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ou.makeScale(e,t)),this}rotate(e){return this.premultiply(ou.makeRotation(-e)),this}translate(e,t){return this.premultiply(ou.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ou=new $e;function Rg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}const Py={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Gr(s,e){return new Py[s](e)}function Sa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ig(){const s=Sa("canvas");return s.style.display="block",s}const op={};function Zo(s){s in op||(op[s]=!0,console.warn(s))}function Ly(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Dy(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ny(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const nt={enabled:!0,workingColorSpace:jt,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===mt&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===mt&&(s.r=$r(s.r),s.g=$r(s.g),s.b=$r(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gn?Va:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function $r(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const ap=[.64,.33,.3,.6,.15,.06],lp=[.2126,.7152,.0722],cp=[.3127,.329],hp=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),up=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt.define({[jt]:{primaries:ap,whitePoint:cp,transfer:Va,toXYZ:hp,fromXYZ:up,luminanceCoefficients:lp,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:ap,whitePoint:cp,transfer:mt,toXYZ:hp,fromXYZ:up,luminanceCoefficients:lp,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}});let fr;class Pg{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{fr===void 0&&(fr=Sa("canvas")),fr.width=e.width,fr.height=e.height;const n=fr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=fr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Sa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Uy=0;class Hs{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uy++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(au(i[o].image)):r.push(au(i[o]))}else r=au(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function au(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Pg.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fy=0;class St extends Mi{constructor(e=St.DEFAULT_IMAGE,t=St.DEFAULT_MAPPING,n=Pn,i=Pn,r=wt,o=Ln,a=$t,l=Wn,c=St.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fy++}),this.uuid=Nn(),this.name="",this.source=new Hs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yi:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case so:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yi:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case so:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}St.DEFAULT_IMAGE=null;St.DEFAULT_MAPPING=vh;St.DEFAULT_ANISOTROPY=1;class qe{constructor(e=0,t=0,n=0,i=1){qe.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(d+1)/2,T=(g+1)/2,S=(h+f)/4,w=(u+x)/4,A=(p+m)/4;return y>_&&y>T?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=S/n,r=w/n):_>T?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=A/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=w/r,i=A/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Lg extends Mi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new qe(0,0,e,t),this.scissorTest=!1,this.viewport=new qe(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new St(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Hs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pn extends Lg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Eh extends St{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zy extends pn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Eh(null,e,t,n),this.texture.isRenderTargetTexture=!0}}class hd extends St{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Oy extends pn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new hd(null,e,t,n),this.texture.isRenderTargetTexture=!0}}class vt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==p){let m=1-a;const g=l*f+c*d+h*p+u*x,v=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){const T=Math.sqrt(y),S=Math.atan2(T,g*v);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}const _=a*v;if(l=l*m+f*_,c=c*m+d*_,h=h*m+p*_,u=u*m+x*_,m===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fp.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lu.copy(this).projectOnVector(e),this.sub(lu)}reflect(e){return this.sub(lu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const lu=new I,fp=new vt;class Zt{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),el.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),el.copy(n.boundingBox)),el.applyMatrix4(e.matrixWorld),this.union(el)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bo),tl.subVectors(this.max,bo),dr.subVectors(e.a,bo),pr.subVectors(e.b,bo),mr.subVectors(e.c,bo),Ki.subVectors(pr,dr),Zi.subVectors(mr,pr),_s.subVectors(dr,mr);let t=[0,-Ki.z,Ki.y,0,-Zi.z,Zi.y,0,-_s.z,_s.y,Ki.z,0,-Ki.x,Zi.z,0,-Zi.x,_s.z,0,-_s.x,-Ki.y,Ki.x,0,-Zi.y,Zi.x,0,-_s.y,_s.x,0];return!cu(t,dr,pr,mr,tl)||(t=[1,0,0,0,1,0,0,0,1],!cu(t,dr,pr,mr,tl))?!1:(nl.crossVectors(Ki,Zi),t=[nl.x,nl.y,nl.z],cu(t,dr,pr,mr,tl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ei=[new I,new I,new I,new I,new I,new I,new I,new I],$n=new I,el=new Zt,dr=new I,pr=new I,mr=new I,Ki=new I,Zi=new I,_s=new I,bo=new I,tl=new I,nl=new I,Ms=new I;function cu(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ms.fromArray(s,r);const a=i.x*Math.abs(Ms.x)+i.y*Math.abs(Ms.y)+i.z*Math.abs(Ms.z),l=e.dot(Ms),c=t.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const ky=new Zt,So=new I,hu=new I;class kt{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ky.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);const t=So.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(So,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(hu)),this.expandByPoint(So.copy(e.center).sub(hu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ci=new I,uu=new I,il=new I,ji=new I,fu=new I,sl=new I,du=new I;class mo{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){uu.copy(e).add(t).multiplyScalar(.5),il.copy(t).sub(e).normalize(),ji.copy(this.origin).sub(uu);const r=e.distanceTo(t)*.5,o=-this.direction.dot(il),a=ji.dot(this.direction),l=-ji.dot(il),c=ji.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(uu).addScaledVector(il,f),d}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);const n=Ci.dot(this.direction),i=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,i,r){fu.subVectors(t,e),sl.subVectors(n,e),du.crossVectors(fu,sl);let o=this.direction.dot(du),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ji.subVectors(this.origin,e);const l=a*this.direction.dot(sl.crossVectors(ji,sl));if(l<0)return null;const c=a*this.direction.dot(fu.cross(ji));if(c<0||l+c>o)return null;const h=-a*ji.dot(du);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(e,t,n,i,r,o,a,l,c,h,u,f,d,p,x,m){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,f,d,p,x,m)}set(e,t,n,i,r,o,a,l,c,h,u,f,d,p,x,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){const f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(By,e,Vy)}lookAt(e,t,n){const i=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Ji.crossVectors(n,En),Ji.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Ji.crossVectors(n,En)),Ji.normalize(),rl.crossVectors(En,Ji),i[0]=Ji.x,i[4]=rl.x,i[8]=En.x,i[1]=Ji.y,i[5]=rl.y,i[9]=En.y,i[2]=Ji.z,i[6]=rl.z,i[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],y=n[7],_=n[11],T=n[15],S=i[0],w=i[4],A=i[8],M=i[12],b=i[1],C=i[5],D=i[9],N=i[13],U=i[2],H=i[6],O=i[10],z=i[14],F=i[3],K=i[7],$=i[11],Q=i[15];return r[0]=o*S+a*b+l*U+c*F,r[4]=o*w+a*C+l*H+c*K,r[8]=o*A+a*D+l*O+c*$,r[12]=o*M+a*N+l*z+c*Q,r[1]=h*S+u*b+f*U+d*F,r[5]=h*w+u*C+f*H+d*K,r[9]=h*A+u*D+f*O+d*$,r[13]=h*M+u*N+f*z+d*Q,r[2]=p*S+x*b+m*U+g*F,r[6]=p*w+x*C+m*H+g*K,r[10]=p*A+x*D+m*O+g*$,r[14]=p*M+x*N+m*z+g*Q,r[3]=v*S+y*b+_*U+T*F,r[7]=v*w+y*C+_*H+T*K,r[11]=v*A+y*D+_*O+T*$,r[15]=v*M+y*N+_*z+T*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15];return p*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+g*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=u*m*c-x*f*c+x*l*d-a*m*d-u*l*g+a*f*g,y=p*f*c-h*m*c-p*l*d+o*m*d+h*l*g-o*f*g,_=h*x*c-p*u*c+p*a*d-o*x*d-h*a*g+o*u*g,T=p*u*l-h*x*l-p*a*f+o*x*f+h*a*m-o*u*m,S=t*v+n*y+i*_+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/S;return e[0]=v*w,e[1]=(x*f*r-u*m*r-x*i*d+n*m*d+u*i*g-n*f*g)*w,e[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*g+n*l*g)*w,e[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*w,e[4]=y*w,e[5]=(h*m*r-p*f*r+p*i*d-t*m*d-h*i*g+t*f*g)*w,e[6]=(p*l*r-o*m*r-p*i*c+t*m*c+o*i*g-t*l*g)*w,e[7]=(o*f*r-h*l*r+h*i*c-t*f*c-o*i*d+t*l*d)*w,e[8]=_*w,e[9]=(p*u*r-h*x*r-p*n*d+t*x*d+h*n*g-t*u*g)*w,e[10]=(o*x*r-p*a*r+p*n*c-t*x*c-o*n*g+t*a*g)*w,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*w,e[12]=T*w,e[13]=(h*x*i-p*u*i+p*n*f-t*x*f-h*n*m+t*u*m)*w,e[14]=(p*a*i-o*x*i-p*n*l+t*x*l+o*n*m-t*a*m)*w,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*w,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,m=o*u,g=a*u,v=l*c,y=l*h,_=l*u,T=n.x,S=n.y,w=n.z;return i[0]=(1-(x+g))*T,i[1]=(d+_)*T,i[2]=(p-y)*T,i[3]=0,i[4]=(d-_)*S,i[5]=(1-(f+g))*S,i[6]=(m+v)*S,i[7]=0,i[8]=(p+y)*w,i[9]=(m-v)*w,i[10]=(1-(f+x))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=gr.set(i[0],i[1],i[2]).length();const o=gr.set(i[4],i[5],i[6]).length(),a=gr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Kn.copy(this);const c=1/r,h=1/o,u=1/a;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,t.setFromRotationMatrix(Kn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=di){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i);let d,p;if(a===di)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===ba)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=di){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),f=(t+e)*c,d=(n+i)*h;let p,x;if(a===di)p=(o+r)*u,x=-2*u;else if(a===ba)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const gr=new I,Kn=new Me,By=new I(0,0,0),Vy=new I(1,1,1),Ji=new I,rl=new I,En=new I,dp=new Me,pp=new vt;class rn{constructor(e=0,t=0,n=0,i=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pp.setFromEuler(this),this.setFromQuaternion(pp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class Ch{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Gy=0;const mp=new I,xr=new vt,Ri=new Me,ol=new I,Ao=new I,Hy=new I,Wy=new vt,gp=new I(1,0,0),xp=new I(0,1,0),vp=new I(0,0,1),yp={type:"added"},Xy={type:"removed"},vr={type:"childadded",child:null},pu={type:"childremoved",child:null};class ot extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ot.DEFAULT_UP.clone();const e=new I,t=new rn,n=new vt,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new $e}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(gp,e)}rotateY(e){return this.rotateOnAxis(xp,e)}rotateZ(e){return this.rotateOnAxis(vp,e)}translateOnAxis(e,t){return mp.copy(e).applyQuaternion(this.quaternion),this.position.add(mp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gp,e)}translateY(e){return this.translateOnAxis(xp,e)}translateZ(e){return this.translateOnAxis(vp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ol.copy(e):ol.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Ao,ol,this.up):Ri.lookAt(ol,Ao,this.up),this.quaternion.setFromRotationMatrix(Ri),i&&(Ri.extractRotation(i.matrixWorld),xr.setFromRotationMatrix(Ri),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yp),vr.child=e,this.dispatchEvent(vr),vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xy),pu.child=e,this.dispatchEvent(pu),pu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yp),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,e,Hy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,Wy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}ot.DEFAULT_UP=new I(0,1,0);ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new I,Ii=new I,mu=new I,Pi=new I,yr=new I,_r=new I,_p=new I,gu=new I,xu=new I,vu=new I,yu=new qe,_u=new qe,Mu=new qe;class bn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Zn.subVectors(e,t),i.cross(Zn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Zn.subVectors(i,t),Ii.subVectors(n,t),mu.subVectors(e,t);const o=Zn.dot(Zn),a=Zn.dot(Ii),l=Zn.dot(mu),c=Ii.dot(Ii),h=Ii.dot(mu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return yu.setScalar(0),_u.setScalar(0),Mu.setScalar(0),yu.fromBufferAttribute(e,t),_u.fromBufferAttribute(e,n),Mu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(yu,r.x),o.addScaledVector(_u,r.y),o.addScaledVector(Mu,r.z),o}static isFrontFacing(e,t,n,i){return Zn.subVectors(n,t),Ii.subVectors(e,t),Zn.cross(Ii).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Zn.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return bn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;yr.subVectors(i,n),_r.subVectors(r,n),gu.subVectors(e,n);const l=yr.dot(gu),c=_r.dot(gu);if(l<=0&&c<=0)return t.copy(n);xu.subVectors(e,i);const h=yr.dot(xu),u=_r.dot(xu);if(h>=0&&u<=h)return t.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(yr,o);vu.subVectors(e,r);const d=yr.dot(vu),p=_r.dot(vu);if(p>=0&&d<=p)return t.copy(r);const x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(_r,a);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return _p.subVectors(r,i),a=(u-h)/(u-h+(d-p)),t.copy(i).addScaledVector(_p,a);const g=1/(m+x+f);return o=x*g,a=f*g,t.copy(n).addScaledVector(yr,o).addScaledVector(_r,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Dg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},al={h:0,s:0,l:0};function wu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class pe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=nt.workingColorSpace){if(e=cd(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=wu(o,r,e+1/3),this.g=wu(o,r,e),this.b=wu(o,r,e-1/3)}return nt.toWorkingColorSpace(this,i),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){const n=Dg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return nt.fromWorkingColorSpace(en.copy(this),e),Math.round(Rt(en.r*255,0,255))*65536+Math.round(Rt(en.g*255,0,255))*256+Math.round(Rt(en.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(en.copy(this),t);const n=en.r,i=en.g,r=en.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=zt){nt.fromWorkingColorSpace(en.copy(this),e);const t=en.r,n=en.g,i=en.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(al);const n=ua(Qi.h,al.h,t),i=ua(Qi.s,al.s,t),r=ua(Qi.l,al.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new pe;pe.NAMES=Dg;let qy=0;class Bt extends Mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=Nn(),this.name="",this.blending=$s,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=va,this.blendDst=Sc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==va&&(n.blendSrc=this.blendSrc),this.blendDst!==Sc&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Kt extends Bt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ui=Yy();function Yy(){const s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function _n(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Rt(s,-65504,65504),Ui.floatView[0]=s;const e=Ui.uint32View[0],t=e>>23&511;return Ui.baseTable[t]+((e&8388607)>>Ui.shiftTable[t])}function jo(s){const e=s>>10;return Ui.uint32View[0]=Ui.mantissaTable[Ui.offsetTable[e]+(s&1023)]+Ui.exponentTable[e],Ui.floatView[0]}const $y={toHalfFloat:_n,fromHalfFloat:jo},Dt=new I,ll=new ie;class Ce{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wa,this.updateRanges=[],this.gpuType=Yt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ll.fromBufferAttribute(this,t),ll.applyMatrix3(e),this.setXY(t,ll.x,ll.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ke(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array),r=Ke(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wa&&(e.usage=this.usage),e}}class Ky extends Ce{constructor(e,t,n){super(new Int8Array(e),t,n)}}class Zy extends Ce{constructor(e,t,n){super(new Uint8Array(e),t,n)}}class jy extends Ce{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}}class Jy extends Ce{constructor(e,t,n){super(new Int16Array(e),t,n)}}class ud extends Ce{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Qy extends Ce{constructor(e,t,n){super(new Int32Array(e),t,n)}}class fd extends Ce{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class e1 extends Ce{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=jo(this.array[e*this.itemSize]);return this.normalized&&(t=dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize]=_n(t),this}getY(e){let t=jo(this.array[e*this.itemSize+1]);return this.normalized&&(t=dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+1]=_n(t),this}getZ(e){let t=jo(this.array[e*this.itemSize+2]);return this.normalized&&(t=dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+2]=_n(t),this}getW(e){let t=jo(this.array[e*this.itemSize+3]);return this.normalized&&(t=dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+3]=_n(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array)),this.array[e+0]=_n(t),this.array[e+1]=_n(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array)),this.array[e+0]=_n(t),this.array[e+1]=_n(n),this.array[e+2]=_n(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array),r=Ke(r,this.array)),this.array[e+0]=_n(t),this.array[e+1]=_n(n),this.array[e+2]=_n(i),this.array[e+3]=_n(r),this}}class Re extends Ce{constructor(e,t,n){super(new Float32Array(e),t,n)}}let t1=0;const zn=new Me,bu=new ot,Mr=new I,Cn=new Zt,To=new Zt,Ht=new I;class Ve extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rg(e)?fd:ud)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return bu.lookAt(e),bu.updateMatrix(),this.applyMatrix4(bu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(Cn.min,To.min),Cn.expandByPoint(Ht),Ht.addVectors(Cn.max,To.max),Cn.expandByPoint(Ht)):(Cn.expandByPoint(To.min),Cn.expandByPoint(To.max))}Cn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ht.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ht));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ht.fromBufferAttribute(a,c),l&&(Mr.fromBufferAttribute(e,c),Ht.add(Mr)),i=Math.max(i,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new I,l[A]=new I;const c=new I,h=new I,u=new I,f=new ie,d=new ie,p=new ie,x=new I,m=new I;function g(A,M,b){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),p.sub(f);const C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(C),a[A].add(x),a[M].add(x),a[b].add(x),l[A].add(m),l[M].add(m),l[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,M=v.length;A<M;++A){const b=v[A],C=b.start,D=b.count;for(let N=C,U=C+D;N<U;N+=3)g(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const y=new I,_=new I,T=new I,S=new I;function w(A){T.fromBufferAttribute(i,A),S.copy(T);const M=a[A];y.copy(M),y.sub(T.multiplyScalar(T.dot(M))).normalize(),_.crossVectors(S,M);const C=_.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,C)}for(let A=0,M=v.length;A<M;++A){const b=v[A],C=b.start,D=b.count;for(let N=C,U=C+D;N<U;N+=3)w(e.getX(N+0)),w(e.getX(N+1)),w(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Ce(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ve,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mp=new Me,ws=new mo,cl=new kt,wp=new I,hl=new I,ul=new I,fl=new I,Su=new I,dl=new I,bp=new I,pl=new I;class tt extends ot{constructor(e=new Ve,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){dl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Su.fromBufferAttribute(u,e),o?dl.addScaledVector(Su,h):dl.addScaledVector(Su.sub(t),h))}t.add(dl)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(cl.containsPoint(ws.origin)===!1&&(ws.intersectSphere(cl,wp)===null||ws.origin.distanceToSquared(wp)>(e.far-e.near)**2))&&(Mp.copy(r).invert(),ws.copy(e.ray).applyMatrix4(Mp),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,T=y;_<T;_+=3){const S=a.getX(_),w=a.getX(_+1),A=a.getX(_+2);i=ml(this,g,e,n,c,h,u,S,w,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);i=ml(this,o,e,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,T=y;_<T;_+=3){const S=_,w=_+1,A=_+2;i=ml(this,g,e,n,c,h,u,S,w,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const v=m,y=m+1,_=m+2;i=ml(this,o,e,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function n1(s,e,t,n,i,r,o,a){let l;if(e.side===sn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Hn,a),l===null)return null;pl.copy(a),pl.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(pl);return c<t.near||c>t.far?null:{distance:c,point:pl.clone(),object:s}}function ml(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,hl),s.getVertexPosition(l,ul),s.getVertexPosition(c,fl);const h=n1(s,e,t,n,hl,ul,fl,bp);if(h){const u=new I;bn.getBarycoord(bp,hl,ul,fl,u),i&&(h.uv=bn.getInterpolatedAttribute(i,a,l,c,u,new ie)),r&&(h.uv1=bn.getInterpolatedAttribute(r,a,l,c,u,new ie)),o&&(h.normal=bn.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new I,materialIndex:0};bn.getNormal(hl,ul,fl,f.normal),h.face=f,h.barycoord=u}return h}class wi extends Ve{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(u,2));function p(x,m,g,v,y,_,T,S,w,A,M){const b=_/w,C=T/A,D=_/2,N=T/2,U=S/2,H=w+1,O=A+1;let z=0,F=0;const K=new I;for(let $=0;$<O;$++){const Q=$*C-N;for(let ue=0;ue<H;ue++){const ve=ue*b-D;K[x]=ve*v,K[m]=Q*y,K[g]=U,c.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[g]=S>0?1:-1,h.push(K.x,K.y,K.z),u.push(ue/w),u.push(1-$/A),z+=1}}for(let $=0;$<A;$++)for(let Q=0;Q<w;Q++){const ue=f+Q+H*$,ve=f+Q+H*($+1),W=f+(Q+1)+H*($+1),ee=f+(Q+1)+H*$;l.push(ue,ve,ee),l.push(ve,W,ee),F+=6}a.addGroup(d,F,M),d+=F,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ho(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function cn(s){const e={};for(let t=0;t<s.length;t++){const n=ho(s[t]);for(const i in n)e[i]=n[i]}return e}function i1(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ng(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const Ug={clone:ho,merge:cn};var s1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yt extends Bt{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=s1,this.fragmentShader=r1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ho(e.uniforms),this.uniformsGroups=i1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class lr extends ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=di}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const es=new I,Sp=new ie,Ap=new ie;class Lt extends lr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,Sp,Ap),t.subVectors(Ap,Sp)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const wr=-90,br=1;class Fg extends ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Lt(wr,br,e,t);i.layers=this.layers,this.add(i);const r=new Lt(wr,br,e,t);r.layers=this.layers,this.add(r);const o=new Lt(wr,br,e,t);o.layers=this.layers,this.add(o);const a=new Lt(wr,br,e,t);a.layers=this.layers,this.add(a);const l=new Lt(wr,br,e,t);l.layers=this.layers,this.add(l);const c=new Lt(wr,br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Ga extends St{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Hi,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zg extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ga(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new wi(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:ho(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:gi});r.uniforms.tEquirect.value=t;const o=new tt(i,r),a=t.minFilter;return t.minFilter===Ln&&(t.minFilter=wt),new Fg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Au=new I,o1=new I,a1=new $e;class rs{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Au.subVectors(n,t).cross(o1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Au),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||a1.getNormalMatrix(e),i=this.coplanarPoint(Au).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const bs=new kt,gl=new I;class go{constructor(e=new rs,t=new rs,n=new rs,i=new rs,r=new rs,o=new rs){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],p=i[9],x=i[10],m=i[11],g=i[12],v=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-r,f-c,m-d,_-g).normalize(),n[1].setComponents(l+r,f+c,m+d,_+g).normalize(),n[2].setComponents(l+o,f+h,m+p,_+v).normalize(),n[3].setComponents(l-o,f-h,m-p,_-v).normalize(),n[4].setComponents(l-a,f-u,m-x,_-y).normalize(),t===di)n[5].setComponents(l+a,f+u,m+x,_+y).normalize();else if(t===ba)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){return bs.center.set(0,0,0),bs.radius=.7071067811865476,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(gl.x=i.normal.x>0?e.max.x:e.min.x,gl.y=i.normal.y>0?e.max.y:e.min.y,gl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(gl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Og(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function l1(s){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}class bi extends Ve{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){const v=g*f-o;for(let y=0;y<c;y++){const _=y*u-r;p.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){const y=v+c*g,_=v+c*(g+1),T=v+1+c*(g+1),S=v+1+c*g;d.push(y,_,S),d.push(_,T,S)}this.setIndex(d),this.setAttribute("position",new Re(p,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.width,e.height,e.widthSegments,e.heightSegments)}}var c1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h1=`#ifdef USE_ALPHAHASH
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
#endif`,u1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m1=`#ifdef USE_AOMAP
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
#endif`,g1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x1=`#ifdef USE_BATCHING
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
#endif`,v1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w1=`#ifdef USE_IRIDESCENCE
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
#endif`,b1=`#ifdef USE_BUMPMAP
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
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,R1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,P1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,L1=`#define PI 3.141592653589793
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
} // validated`,D1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,N1=`vec3 transformedNormal = objectNormal;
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
#endif`,U1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k1="gl_FragColor = linearToOutputTexel( gl_FragColor );",B1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V1=`#ifdef USE_ENVMAP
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
#endif`,G1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,H1=`#ifdef USE_ENVMAP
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
#endif`,W1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X1=`#ifdef USE_ENVMAP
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
#endif`,q1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z1=`#ifdef USE_GRADIENTMAP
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
}`,j1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e_=`uniform bool receiveShadow;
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
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,n_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o_=`PhysicalMaterial material;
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
#endif`,a_=`struct PhysicalMaterial {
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
}`,l_=`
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
#endif`,c_=`#if defined( RE_IndirectDiffuse )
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
#endif`,h_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v_=`#if defined( USE_POINTS_UV )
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
#endif`,y_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,__=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`#ifdef USE_MORPHTARGETS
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
#endif`,A_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P_=`#ifdef USE_NORMALMAP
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
#endif`,L_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y_=`float getShadowMask() {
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
}`,$_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K_=`#ifdef USE_SKINNING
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
#endif`,Z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j_=`#ifdef USE_SKINNING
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
#endif`,J_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nM=`#ifdef USE_TRANSMISSION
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
#endif`,iM=`#ifdef USE_TRANSMISSION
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
#endif`,sM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cM=`uniform sampler2D t2D;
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
}`,hM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pM=`#include <common>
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
}`,mM=`#if DEPTH_PACKING == 3200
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
}`,gM=`#define DISTANCE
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
}`,xM=`#define DISTANCE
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
}`,vM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_M=`uniform float scale;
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
}`,MM=`uniform vec3 diffuse;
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
}`,wM=`#include <common>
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
}`,bM=`uniform vec3 diffuse;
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
}`,SM=`#define LAMBERT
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
}`,AM=`#define LAMBERT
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
}`,TM=`#define MATCAP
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
}`,EM=`#define MATCAP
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
}`,CM=`#define NORMAL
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
}`,RM=`#define NORMAL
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
}`,IM=`#define PHONG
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
}`,PM=`#define PHONG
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
}`,LM=`#define STANDARD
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
}`,DM=`#define STANDARD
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
}`,NM=`#define TOON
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
}`,UM=`#define TOON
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
}`,FM=`uniform float size;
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
}`,zM=`uniform vec3 diffuse;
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
}`,OM=`#include <common>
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
}`,kM=`uniform vec3 color;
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
}`,BM=`uniform float rotation;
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
}`,VM=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:c1,alphahash_pars_fragment:h1,alphamap_fragment:u1,alphamap_pars_fragment:f1,alphatest_fragment:d1,alphatest_pars_fragment:p1,aomap_fragment:m1,aomap_pars_fragment:g1,batching_pars_vertex:x1,batching_vertex:v1,begin_vertex:y1,beginnormal_vertex:_1,bsdfs:M1,iridescence_fragment:w1,bumpmap_pars_fragment:b1,clipping_planes_fragment:S1,clipping_planes_pars_fragment:A1,clipping_planes_pars_vertex:T1,clipping_planes_vertex:E1,color_fragment:C1,color_pars_fragment:R1,color_pars_vertex:I1,color_vertex:P1,common:L1,cube_uv_reflection_fragment:D1,defaultnormal_vertex:N1,displacementmap_pars_vertex:U1,displacementmap_vertex:F1,emissivemap_fragment:z1,emissivemap_pars_fragment:O1,colorspace_fragment:k1,colorspace_pars_fragment:B1,envmap_fragment:V1,envmap_common_pars_fragment:G1,envmap_pars_fragment:H1,envmap_pars_vertex:W1,envmap_physical_pars_fragment:t_,envmap_vertex:X1,fog_vertex:q1,fog_pars_vertex:Y1,fog_fragment:$1,fog_pars_fragment:K1,gradientmap_pars_fragment:Z1,lightmap_pars_fragment:j1,lights_lambert_fragment:J1,lights_lambert_pars_fragment:Q1,lights_pars_begin:e_,lights_toon_fragment:n_,lights_toon_pars_fragment:i_,lights_phong_fragment:s_,lights_phong_pars_fragment:r_,lights_physical_fragment:o_,lights_physical_pars_fragment:a_,lights_fragment_begin:l_,lights_fragment_maps:c_,lights_fragment_end:h_,logdepthbuf_fragment:u_,logdepthbuf_pars_fragment:f_,logdepthbuf_pars_vertex:d_,logdepthbuf_vertex:p_,map_fragment:m_,map_pars_fragment:g_,map_particle_fragment:x_,map_particle_pars_fragment:v_,metalnessmap_fragment:y_,metalnessmap_pars_fragment:__,morphinstance_vertex:M_,morphcolor_vertex:w_,morphnormal_vertex:b_,morphtarget_pars_vertex:S_,morphtarget_vertex:A_,normal_fragment_begin:T_,normal_fragment_maps:E_,normal_pars_fragment:C_,normal_pars_vertex:R_,normal_vertex:I_,normalmap_pars_fragment:P_,clearcoat_normal_fragment_begin:L_,clearcoat_normal_fragment_maps:D_,clearcoat_pars_fragment:N_,iridescence_pars_fragment:U_,opaque_fragment:F_,packing:z_,premultiplied_alpha_fragment:O_,project_vertex:k_,dithering_fragment:B_,dithering_pars_fragment:V_,roughnessmap_fragment:G_,roughnessmap_pars_fragment:H_,shadowmap_pars_fragment:W_,shadowmap_pars_vertex:X_,shadowmap_vertex:q_,shadowmask_pars_fragment:Y_,skinbase_vertex:$_,skinning_pars_vertex:K_,skinning_vertex:Z_,skinnormal_vertex:j_,specularmap_fragment:J_,specularmap_pars_fragment:Q_,tonemapping_fragment:eM,tonemapping_pars_fragment:tM,transmission_fragment:nM,transmission_pars_fragment:iM,uv_pars_fragment:sM,uv_pars_vertex:rM,uv_vertex:oM,worldpos_vertex:aM,background_vert:lM,background_frag:cM,backgroundCube_vert:hM,backgroundCube_frag:uM,cube_vert:fM,cube_frag:dM,depth_vert:pM,depth_frag:mM,distanceRGBA_vert:gM,distanceRGBA_frag:xM,equirect_vert:vM,equirect_frag:yM,linedashed_vert:_M,linedashed_frag:MM,meshbasic_vert:wM,meshbasic_frag:bM,meshlambert_vert:SM,meshlambert_frag:AM,meshmatcap_vert:TM,meshmatcap_frag:EM,meshnormal_vert:CM,meshnormal_frag:RM,meshphong_vert:IM,meshphong_frag:PM,meshphysical_vert:LM,meshphysical_frag:DM,meshtoon_vert:NM,meshtoon_frag:UM,points_vert:FM,points_frag:zM,shadow_vert:OM,shadow_frag:kM,sprite_vert:BM,sprite_frag:VM},xe={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},jn={basic:{uniforms:cn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:cn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new pe(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:cn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:cn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:cn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new pe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:cn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:cn([xe.points,xe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:cn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:cn([xe.common,xe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:cn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:cn([xe.sprite,xe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:cn([xe.common,xe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:cn([xe.lights,xe.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};jn.physical={uniforms:cn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const xl={r:0,b:0,g:0},Ss=new rn,GM=new Me;function HM(s,e,t,n,i,r,o){const a=new pe(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1;const _=p(v);_===null?g(a,l):_&&_.isColor&&(g(_,1),y=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,y){const _=p(y);_&&(_.isCubeTexture||_.mapping===po)?(h===void 0&&(h=new tt(new wi(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:ho(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ss.copy(y.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(GM.makeRotationFromEuler(Ss)),h.material.toneMapped=nt.getTransfer(_.colorSpace)!==mt,(u!==_||f!==_.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new tt(new bi(2,2),new yt({name:"BackgroundMaterial",uniforms:ho(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=nt.getTransfer(_.colorSpace)!==mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,y){v.getRGB(xl,Ng(s)),n.buffers.color.setClear(xl.r,xl.g,xl.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,g(a,l)},render:x,addToRenderList:m}}function WM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(b,C,D,N,U){let H=!1;const O=u(N,D,C);r!==O&&(r=O,c(r.object)),H=d(b,N,D,U),H&&p(b,N,D,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(b,C,D,N),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,C,D){const N=D.wireframe===!0;let U=n[b.id];U===void 0&&(U={},n[b.id]=U);let H=U[C.id];H===void 0&&(H={},U[C.id]=H);let O=H[N];return O===void 0&&(O=f(l()),H[N]=O),O}function f(b){const C=[],D=[],N=[];for(let U=0;U<t;U++)C[U]=0,D[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:N,object:b,attributes:{},index:null}}function d(b,C,D,N){const U=r.attributes,H=C.attributes;let O=0;const z=D.getAttributes();for(const F in z)if(z[F].location>=0){const $=U[F];let Q=H[F];if(Q===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),$===void 0||$.attribute!==Q||Q&&$.data!==Q.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function p(b,C,D,N){const U={},H=C.attributes;let O=0;const z=D.getAttributes();for(const F in z)if(z[F].location>=0){let $=H[F];$===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&($=b.instanceColor));const Q={};Q.attribute=$,$&&$.data&&(Q.data=$.data),U[F]=Q,O++}r.attributes=U,r.attributesNum=O,r.index=N}function x(){const b=r.newAttributes;for(let C=0,D=b.length;C<D;C++)b[C]=0}function m(b){g(b,0)}function g(b,C){const D=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;D[b]=1,N[b]===0&&(s.enableVertexAttribArray(b),N[b]=1),U[b]!==C&&(s.vertexAttribDivisor(b,C),U[b]=C)}function v(){const b=r.newAttributes,C=r.enabledAttributes;for(let D=0,N=C.length;D<N;D++)C[D]!==b[D]&&(s.disableVertexAttribArray(D),C[D]=0)}function y(b,C,D,N,U,H,O){O===!0?s.vertexAttribIPointer(b,C,D,U,H):s.vertexAttribPointer(b,C,D,N,U,H)}function _(b,C,D,N){x();const U=N.attributes,H=D.getAttributes(),O=C.defaultAttributeValues;for(const z in H){const F=H[z];if(F.location>=0){let K=U[z];if(K===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(K=b.instanceColor)),K!==void 0){const $=K.normalized,Q=K.itemSize,ue=e.get(K);if(ue===void 0)continue;const ve=ue.buffer,W=ue.type,ee=ue.bytesPerElement,he=W===s.INT||W===s.UNSIGNED_INT||K.gpuType===_h;if(K.isInterleavedBufferAttribute){const le=K.data,Pe=le.stride,Ne=K.offset;if(le.isInstancedInterleavedBuffer){for(let Ie=0;Ie<F.locationSize;Ie++)g(F.location+Ie,le.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ie=0;Ie<F.locationSize;Ie++)m(F.location+Ie);s.bindBuffer(s.ARRAY_BUFFER,ve);for(let Ie=0;Ie<F.locationSize;Ie++)y(F.location+Ie,Q/F.locationSize,W,$,Pe*ee,(Ne+Q/F.locationSize*Ie)*ee,he)}else{if(K.isInstancedBufferAttribute){for(let le=0;le<F.locationSize;le++)g(F.location+le,K.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let le=0;le<F.locationSize;le++)m(F.location+le);s.bindBuffer(s.ARRAY_BUFFER,ve);for(let le=0;le<F.locationSize;le++)y(F.location+le,Q/F.locationSize,W,$,Q*ee,Q/F.locationSize*le*ee,he)}}else if(O!==void 0){const $=O[z];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(F.location,$);break;case 3:s.vertexAttrib3fv(F.location,$);break;case 4:s.vertexAttrib4fv(F.location,$);break;default:s.vertexAttrib1fv(F.location,$)}}}}v()}function T(){A();for(const b in n){const C=n[b];for(const D in C){const N=C[D];for(const U in N)h(N[U].object),delete N[U];delete C[D]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;const C=n[b.id];for(const D in C){const N=C[D];for(const U in N)h(N[U].object),delete N[U];delete C[D]}delete n[b.id]}function w(b){for(const C in n){const D=n[C];if(D[b.id]===void 0)continue;const N=D[b.id];for(const U in N)h(N[U].object),delete N[U];delete D[b.id]}}function A(){M(),o=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function XM(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function qM(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==$t&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const A=w===ms&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Wn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Yt&&!A)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:T,maxSamples:S}}function YM(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new rs,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{const v=r?0:n,y=v*4;let _=g.clippingState||null;l.value=_,_=h(p,f,y,d);for(let T=0;T!==y;++T)_[T]=t[T];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,p!==!0||m===null){const g=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function $M(s){let e=new WeakMap;function t(o,a){return a===ya?o.mapping=Hi:a===_a&&(o.mapping=fs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ya||a===_a)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new zg(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class xo extends lr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Hr=4,Tp=[.125,.215,.35,.446,.526,.582],zs=20,Tu=new xo,Ep=new pe;let Eu=null,Cu=0,Ru=0,Iu=!1;const Fs=(1+Math.sqrt(5))/2,Sr=1/Fs,Cp=[new I(-Fs,Sr,0),new I(Fs,Sr,0),new I(-Sr,0,Fs),new I(Sr,0,Fs),new I(0,Fs,-Sr),new I(0,Fs,Sr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Tf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Eu=this._renderer.getRenderTarget(),Cu=this._renderer.getActiveCubeFace(),Ru=this._renderer.getActiveMipmapLevel(),Iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Eu,Cu,Ru),this._renderer.xr.enabled=Iu,e.scissorTest=!1,vl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hi||e.mapping===fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Eu=this._renderer.getRenderTarget(),Cu=this._renderer.getActiveCubeFace(),Ru=this._renderer.getActiveMipmapLevel(),Iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wt,minFilter:wt,generateMipmaps:!1,type:ms,format:$t,colorSpace:jt,depthBuffer:!1},i=Rp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rp(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=KM(r)),this._blurMaterial=ZM(r,e,t)}return i}_compileMaterial(e){const t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,Tu)}_sceneToCubeUV(e,t,n,i){const a=new Lt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ep),h.toneMapping=Oi,h.autoClear=!1;const d=new Kt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),p=new tt(new wi,d);let x=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy(Ep),x=!0);for(let g=0;g<6;g++){const v=g%3;v===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):v===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));const y=this._cubeSize;vl(i,v*y,g>2?y:0,y,y),h.setRenderTarget(i),x&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Hi||e.mapping===fs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ip());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;vl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Tu)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Cp[(i-r-1)%Cp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new tt(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*zs-1),x=r/p,m=isFinite(r)?1+Math.floor(h*x):zs;m>zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zs}`);const g=[];let v=0;for(let w=0;w<zs;++w){const A=w/x,M=Math.exp(-A*A/2);g.push(M),w===0?v+=M:w<m&&(v+=2*M)}for(let w=0;w<g.length;w++)g[w]=g[w]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-n;const _=this._sizeLods[i],T=3*_*(i>y-Hr?i-y+Hr:0),S=4*(this._cubeSize-_);vl(t,T,S,3*_,2*_),l.setRenderTarget(t),l.render(u,Tu)}}function KM(s){const e=[],t=[],n=[];let i=s;const r=s-Hr+1+Tp.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Hr?l=Tp[o-s+Hr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,m=2,g=1,v=new Float32Array(x*p*d),y=new Float32Array(m*p*d),_=new Float32Array(g*p*d);for(let S=0;S<d;S++){const w=S%3*2/3-1,A=S>2?0:-1,M=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];v.set(M,x*p*S),y.set(f,m*p*S);const b=[S,S,S,S,S,S];_.set(b,g*p*S)}const T=new Ve;T.setAttribute("position",new Ce(v,x)),T.setAttribute("uv",new Ce(y,m)),T.setAttribute("faceIndex",new Ce(_,g)),e.push(T),i>Hr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Rp(s,e,t){const n=new pn(s,e,t);return n.texture.mapping=po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vl(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function ZM(s,e,t){const n=new Float32Array(zs),i=new I(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:dd(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Ip(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dd(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Pp(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function dd(){return`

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
	`}function jM(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ya||l===_a,h=l===Hi||l===fs;if(c||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Tf(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Tf(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function JM(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Zo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function QM(s,e,t,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);for(const p in f.morphAttributes){const x=f.morphAttributes[p];for(let m=0,g=x.length;m<g;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const p in f)e.update(f[p],s.ARRAY_BUFFER);const d=u.morphAttributes;for(const p in d){const x=d[p];for(let m=0,g=x.length;m<g;m++)e.update(x[m],s.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,p=u.attributes.position;let x=0;if(d!==null){const v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){const T=v[y+0],S=v[y+1],w=v[y+2];f.push(T,S,S,w,w,T)}}else if(p!==void 0){const v=p.array;x=p.version;for(let y=0,_=v.length/3-1;y<_;y+=3){const T=y+0,S=y+1,w=y+2;f.push(T,S,S,w,w,T)}}else return;const m=new(Rg(f)?fd:ud)(f,1);m.version=x;const g=r.get(u);g&&e.remove(g),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ew(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];t.update(m,n,1)}function u(f,d,p,x){if(p===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)c(f[g]/o,d[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,p);let g=0;for(let v=0;v<p;v++)g+=d[v]*x[v];t.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function tw(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function nw(s,e,t){const n=new WeakMap,i=new qe;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var d=b;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;p===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let T=a.attributes.position.count*_,S=1;T>e.maxTextureSize&&(S=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const w=new Float32Array(T*S*4*u),A=new Eh(w,T,S,u);A.type=Yt,A.needsUpdate=!0;const M=_*4;for(let C=0;C<u;C++){const D=g[C],N=v[C],U=y[C],H=T*S*4*C;for(let O=0;O<D.count;O++){const z=O*M;p===!0&&(i.fromBufferAttribute(D,O),w[H+z+0]=i.x,w[H+z+1]=i.y,w[H+z+2]=i.z,w[H+z+3]=0),x===!0&&(i.fromBufferAttribute(N,O),w[H+z+4]=i.x,w[H+z+5]=i.y,w[H+z+6]=i.z,w[H+z+7]=0),m===!0&&(i.fromBufferAttribute(U,O),w[H+z+8]=i.x,w[H+z+9]=i.y,w[H+z+10]=i.z,w[H+z+11]=U.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new ie(T,S)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function iw(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class Rh extends St{constructor(e,t,n,i,r,o,a,l,c,h=Ks){if(h!==Ks&&h!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ks&&(n=Wi),n===void 0&&h===tr&&(n=er),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ot,this.minFilter=l!==void 0?l:Ot,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const kg=new St,Lp=new Rh(1,1),Bg=new Eh,Vg=new hd,Gg=new Ga,Dp=[],Np=[],Up=new Float32Array(16),Fp=new Float32Array(9),zp=new Float32Array(4);function vo(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Dp[i];if(r===void 0&&(r=new Float32Array(i),Dp[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Vt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Gt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ih(s,e){let t=Np[e];t===void 0&&(t=new Int32Array(e),Np[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function sw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function rw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2fv(this.addr,e),Gt(t,e)}}function ow(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;s.uniform3fv(this.addr,e),Gt(t,e)}}function aw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4fv(this.addr,e),Gt(t,e)}}function lw(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;zp.set(n),s.uniformMatrix2fv(this.addr,!1,zp),Gt(t,n)}}function cw(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;Fp.set(n),s.uniformMatrix3fv(this.addr,!1,Fp),Gt(t,n)}}function hw(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;Up.set(n),s.uniformMatrix4fv(this.addr,!1,Up),Gt(t,n)}}function uw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function fw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2iv(this.addr,e),Gt(t,e)}}function dw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;s.uniform3iv(this.addr,e),Gt(t,e)}}function pw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4iv(this.addr,e),Gt(t,e)}}function mw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function gw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2uiv(this.addr,e),Gt(t,e)}}function xw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;s.uniform3uiv(this.addr,e),Gt(t,e)}}function vw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4uiv(this.addr,e),Gt(t,e)}}function yw(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Lp.compareFunction=Th,r=Lp):r=kg,t.setTexture2D(e||r,i)}function _w(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Vg,i)}function Mw(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Gg,i)}function ww(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Bg,i)}function bw(s){switch(s){case 5126:return sw;case 35664:return rw;case 35665:return ow;case 35666:return aw;case 35674:return lw;case 35675:return cw;case 35676:return hw;case 5124:case 35670:return uw;case 35667:case 35671:return fw;case 35668:case 35672:return dw;case 35669:case 35673:return pw;case 5125:return mw;case 36294:return gw;case 36295:return xw;case 36296:return vw;case 35678:case 36198:case 36298:case 36306:case 35682:return yw;case 35679:case 36299:case 36307:return _w;case 35680:case 36300:case 36308:case 36293:return Mw;case 36289:case 36303:case 36311:case 36292:return ww}}function Sw(s,e){s.uniform1fv(this.addr,e)}function Aw(s,e){const t=vo(e,this.size,2);s.uniform2fv(this.addr,t)}function Tw(s,e){const t=vo(e,this.size,3);s.uniform3fv(this.addr,t)}function Ew(s,e){const t=vo(e,this.size,4);s.uniform4fv(this.addr,t)}function Cw(s,e){const t=vo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Rw(s,e){const t=vo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Iw(s,e){const t=vo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Pw(s,e){s.uniform1iv(this.addr,e)}function Lw(s,e){s.uniform2iv(this.addr,e)}function Dw(s,e){s.uniform3iv(this.addr,e)}function Nw(s,e){s.uniform4iv(this.addr,e)}function Uw(s,e){s.uniform1uiv(this.addr,e)}function Fw(s,e){s.uniform2uiv(this.addr,e)}function zw(s,e){s.uniform3uiv(this.addr,e)}function Ow(s,e){s.uniform4uiv(this.addr,e)}function kw(s,e,t){const n=this.cache,i=e.length,r=Ih(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||kg,r[o])}function Bw(s,e,t){const n=this.cache,i=e.length,r=Ih(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Vg,r[o])}function Vw(s,e,t){const n=this.cache,i=e.length,r=Ih(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Gg,r[o])}function Gw(s,e,t){const n=this.cache,i=e.length,r=Ih(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Bg,r[o])}function Hw(s){switch(s){case 5126:return Sw;case 35664:return Aw;case 35665:return Tw;case 35666:return Ew;case 35674:return Cw;case 35675:return Rw;case 35676:return Iw;case 5124:case 35670:return Pw;case 35667:case 35671:return Lw;case 35668:case 35672:return Dw;case 35669:case 35673:return Nw;case 5125:return Uw;case 36294:return Fw;case 36295:return zw;case 36296:return Ow;case 35678:case 36198:case 36298:case 36306:case 35682:return kw;case 35679:case 36299:case 36307:return Bw;case 35680:case 36300:case 36308:case 36293:return Vw;case 36289:case 36303:case 36311:case 36292:return Gw}}class Ww{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bw(t.type)}}class Xw{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hw(t.type)}}class qw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Pu=/(\w+)(\])?(\[|\.)?/g;function Op(s,e){s.seq.push(e),s.map[e.id]=e}function Yw(s,e,t){const n=s.name,i=n.length;for(Pu.lastIndex=0;;){const r=Pu.exec(n),o=Pu.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Op(t,c===void 0?new Ww(a,s,e):new Xw(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new qw(a),Op(t,u)),t=u}}}class gc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Yw(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function kp(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const $w=37297;let Kw=0;function Zw(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Bp=new $e;function jw(s){nt._getMatrix(Bp,nt.workingColorSpace,s);const e=`mat3( ${Bp.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(s)){case Va:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Vp(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Zw(s.getShaderSource(e),o)}else return i}function Jw(s,e){const t=jw(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qw(s,e){let t;switch(e){case ag:t="Linear";break;case lg:t="Reinhard";break;case cg:t="Cineon";break;case hg:t="ACESFilmic";break;case fg:t="AgX";break;case dg:t="Neutral";break;case ug:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const yl=new I;function eb(){nt.getLuminanceCoefficients(yl);const s=yl.x.toFixed(4),e=yl.y.toFixed(4),t=yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function nb(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ib(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Jo(s){return s!==""}function Gp(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ef(s){return s.replace(sb,ob)}const rb=new Map;function ob(s,e){let t=Je[e];if(t===void 0){const n=rb.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ef(t)}const ab=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wp(s){return s.replace(ab,lb)}function lb(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Xp(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function cb(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Kf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Hm?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function hb(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Hi:case fs:e="ENVMAP_TYPE_CUBE";break;case po:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ub(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case fs:e="ENVMAP_MODE_REFRACTION";break}return e}function fb(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ka:e="ENVMAP_BLENDING_MULTIPLY";break;case rg:e="ENVMAP_BLENDING_MIX";break;case og:e="ENVMAP_BLENDING_ADD";break}return e}function db(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function pb(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=cb(t),c=hb(t),h=ub(t),u=fb(t),f=db(t),d=tb(t),p=nb(r),x=i.createProgram();let m,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Jo).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Jo).join(`
`),g.length>0&&(g+=`
`)):(m=[Xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),g=[Xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?Je.tonemapping_pars_fragment:"",t.toneMapping!==Oi?Qw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Jw("linearToOutputTexel",t.outputColorSpace),eb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jo).join(`
`)),o=Ef(o),o=Gp(o,t),o=Hp(o,t),a=Ef(a),a=Gp(a,t),a=Hp(a,t),o=Wp(o),a=Wp(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Af?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const y=v+m+o,_=v+g+a,T=kp(i,i.VERTEX_SHADER,y),S=kp(i,i.FRAGMENT_SHADER,_);i.attachShader(x,T),i.attachShader(x,S),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function w(C){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(x).trim(),N=i.getShaderInfoLog(T).trim(),U=i.getShaderInfoLog(S).trim();let H=!0,O=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,T,S);else{const z=Vp(i,T,"vertex"),F=Vp(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+z+`
`+F)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||U==="")&&(O=!1);O&&(C.diagnostics={runnable:H,programLog:D,vertexShader:{log:N,prefix:m},fragmentShader:{log:U,prefix:g}})}i.deleteShader(T),i.deleteShader(S),A=new gc(i,x),M=ib(i,x)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,$w)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kw++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}let mb=0;class gb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new xb(e),t.set(e,n)),n}}class xb{constructor(e){this.id=mb++,this.code=e,this.usedTimes=0}}function vb(s,e,t,n,i,r,o){const a=new Ch,l=new gb,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,C,D,N){const U=D.fog,H=N.geometry,O=M.isMeshStandardMaterial?D.environment:null,z=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),F=z&&z.mapping===po?z.image.height:null,K=p[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const $=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Q=$!==void 0?$.length:0;let ue=0;H.morphAttributes.position!==void 0&&(ue=1),H.morphAttributes.normal!==void 0&&(ue=2),H.morphAttributes.color!==void 0&&(ue=3);let ve,W,ee,he;if(K){const pt=jn[K];ve=pt.vertexShader,W=pt.fragmentShader}else ve=M.vertexShader,W=M.fragmentShader,l.update(M),ee=l.getVertexShaderID(M),he=l.getFragmentShaderID(M);const le=s.getRenderTarget(),Pe=s.state.buffers.depth.getReversed(),Ne=N.isInstancedMesh===!0,Ie=N.isBatchedMesh===!0,q=!!M.map,k=!!M.matcap,X=!!z,L=!!M.aoMap,de=!!M.lightMap,se=!!M.bumpMap,we=!!M.normalMap,me=!!M.displacementMap,Ge=!!M.emissiveMap,Te=!!M.metalnessMap,P=!!M.roughnessMap,E=M.anisotropy>0,Y=M.clearcoat>0,te=M.dispersion>0,ae=M.iridescence>0,ne=M.sheen>0,Ue=M.transmission>0,ye=E&&!!M.anisotropyMap,Ee=Y&&!!M.clearcoatMap,st=Y&&!!M.clearcoatNormalMap,ce=Y&&!!M.clearcoatRoughnessMap,Le=ae&&!!M.iridescenceMap,He=ae&&!!M.iridescenceThicknessMap,We=ne&&!!M.sheenColorMap,De=ne&&!!M.sheenRoughnessMap,at=!!M.specularMap,Qe=!!M.specularColorMap,gt=!!M.specularIntensityMap,B=Ue&&!!M.transmissionMap,_e=Ue&&!!M.thicknessMap,J=!!M.gradientMap,re=!!M.alphaMap,Ae=M.alphaTest>0,be=!!M.alphaHash,Ze=!!M.extensions;let Et=Oi;M.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Et=s.toneMapping);const Jt={shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:ve,fragmentShader:W,defines:M.defines,customVertexShaderID:ee,customFragmentShaderID:he,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Ie,batchingColor:Ie&&N._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&N.instanceColor!==null,instancingMorph:Ne&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:jt,alphaToCoverage:!!M.alphaToCoverage,map:q,matcap:k,envMap:X,envMapMode:X&&z.mapping,envMapCubeUVHeight:F,aoMap:L,lightMap:de,bumpMap:se,normalMap:we,displacementMap:f&&me,emissiveMap:Ge,normalMapObjectSpace:we&&M.normalMapType===Mg,normalMapTangentSpace:we&&M.normalMapType===gs,metalnessMap:Te,roughnessMap:P,anisotropy:E,anisotropyMap:ye,clearcoat:Y,clearcoatMap:Ee,clearcoatNormalMap:st,clearcoatRoughnessMap:ce,dispersion:te,iridescence:ae,iridescenceMap:Le,iridescenceThicknessMap:He,sheen:ne,sheenColorMap:We,sheenRoughnessMap:De,specularMap:at,specularColorMap:Qe,specularIntensityMap:gt,transmission:Ue,transmissionMap:B,thicknessMap:_e,gradientMap:J,opaque:M.transparent===!1&&M.blending===$s&&M.alphaToCoverage===!1,alphaMap:re,alphaTest:Ae,alphaHash:be,combine:M.combine,mapUv:q&&x(M.map.channel),aoMapUv:L&&x(M.aoMap.channel),lightMapUv:de&&x(M.lightMap.channel),bumpMapUv:se&&x(M.bumpMap.channel),normalMapUv:we&&x(M.normalMap.channel),displacementMapUv:me&&x(M.displacementMap.channel),emissiveMapUv:Ge&&x(M.emissiveMap.channel),metalnessMapUv:Te&&x(M.metalnessMap.channel),roughnessMapUv:P&&x(M.roughnessMap.channel),anisotropyMapUv:ye&&x(M.anisotropyMap.channel),clearcoatMapUv:Ee&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:st&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:He&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:We&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:De&&x(M.sheenRoughnessMap.channel),specularMapUv:at&&x(M.specularMap.channel),specularColorMapUv:Qe&&x(M.specularColorMap.channel),specularIntensityMapUv:gt&&x(M.specularIntensityMap.channel),transmissionMapUv:B&&x(M.transmissionMap.channel),thicknessMapUv:_e&&x(M.thicknessMap.channel),alphaMapUv:re&&x(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(we||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(q||re),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pe,skinning:N.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ue,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Et,decodeVideoTexture:q&&M.map.isVideoTexture===!0&&nt.getTransfer(M.map.colorSpace)===mt,decodeVideoTextureEmissive:Ge&&M.emissiveMap.isVideoTexture===!0&&nt.getTransfer(M.emissiveMap.colorSpace)===mt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Xt,flipSided:M.side===sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ze&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&M.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Jt.vertexUv1s=c.has(1),Jt.vertexUv2s=c.has(2),Jt.vertexUv3s=c.has(3),c.clear(),Jt}function g(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)b.push(C),b.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(v(b,M),y(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function v(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){const b=p[M.type];let C;if(b){const D=jn[b];C=Ug.clone(D.uniforms)}else C=M.uniforms;return C}function T(M,b){let C;for(let D=0,N=h.length;D<N;D++){const U=h[D];if(U.cacheKey===b){C=U,++C.usedTimes;break}}return C===void 0&&(C=new pb(s,b,M,r),h.push(C)),C}function S(M){if(--M.usedTimes===0){const b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function w(M){l.remove(M)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:A}}function yb(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function _b(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function qp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Yp(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,p,x,m){let g=s[e];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:m},s[e]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=x,g.group=m),e++,g}function a(u,f,d,p,x,m){const g=o(u,f,d,p,x,m);d.transmission>0?n.push(g):d.transparent===!0?i.push(g):t.push(g)}function l(u,f,d,p,x,m){const g=o(u,f,d,p,x,m);d.transmission>0?n.unshift(g):d.transparent===!0?i.unshift(g):t.unshift(g)}function c(u,f){t.length>1&&t.sort(u||_b),n.length>1&&n.sort(f||qp),i.length>1&&i.sort(f||qp)}function h(){for(let u=e,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Mb(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Yp,s.set(n,[o])):i>=r.length?(o=new Yp,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function wb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new pe};break;case"SpotLight":t={position:new I,direction:new I,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function bb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Sb=0;function Ab(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Tb(s){const e=new wb,t=bb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,r=new Me,o=new Me;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,v=0,y=0,_=0,T=0,S=0,w=0;c.sort(Ab);for(let M=0,b=c.length;M<b;M++){const C=c[M],D=C.color,N=C.intensity,U=C.distance,H=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*N,u+=D.g*N,f+=D.b*N;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],N);w++}else if(C.isDirectionalLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const z=C.shadow,F=t.get(C);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=C.shadow.matrix,v++}n.directional[d]=O,d++}else if(C.isSpotLight){const O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(D).multiplyScalar(N),O.distance=U,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[x]=O;const z=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,z.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[x]=z.matrix,C.castShadow){const F=t.get(C);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=H,_++}x++}else if(C.isRectAreaLight){const O=e.get(C);O.color.copy(D).multiplyScalar(N),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=O,m++}else if(C.isPointLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){const z=C.shadow,F=t.get(C);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,F.shadowCameraNear=z.camera.near,F.shadowCameraFar=z.camera.far,n.pointShadow[p]=F,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=C.shadow.matrix,y++}n.point[p]=O,p++}else if(C.isHemisphereLight){const O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(N),O.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[g]=O,g++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==g||A.numDirectionalShadows!==v||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==T||A.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,A.directionalLength=d,A.pointLength=p,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=g,A.numDirectionalShadows=v,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=T,A.numLightProbes=w,n.version=Sb++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0;const m=h.matrixWorldInverse;for(let g=0,v=c.length;g<v;g++){const y=c[g];if(y.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(y.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function $p(s){const e=new Tb(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Eb(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new $p(s),e.set(i,[a])):r>=o.length?(a=new $p(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class pd extends Bt{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=yg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class md extends Bt{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rb=`uniform sampler2D shadow_pass;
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
}`;function Ib(s,e,t){let n=new go;const i=new ie,r=new ie,o=new qe,a=new pd({depthPacking:_g}),l=new md,c={},h=t.maxTextureSize,u={[Hn]:sn,[sn]:Hn,[Xt]:Xt},f=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Cb,fragmentShader:Rb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Ve;p.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new tt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kf;let g=this.type;this.render=function(S,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const M=s.getRenderTarget(),b=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),D=s.state;D.setBlending(gi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const N=g!==ci&&this.type===ci,U=g===ci&&this.type!==ci;for(let H=0,O=S.length;H<O;H++){const z=S[H],F=z.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);const K=F.getFrameExtents();if(i.multiply(K),r.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/K.x),i.x=r.x*K.x,F.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/K.y),i.y=r.y*K.y,F.mapSize.y=r.y)),F.map===null||N===!0||U===!0){const Q=this.type!==ci?{minFilter:Ot,magFilter:Ot}:{};F.map!==null&&F.map.dispose(),F.map=new pn(i.x,i.y,Q),F.map.texture.name=z.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();const $=F.getViewportCount();for(let Q=0;Q<$;Q++){const ue=F.getViewport(Q);o.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),D.viewport(o),F.updateMatrices(z,Q),n=F.getFrustum(),_(w,A,F.camera,z,this.type)}F.isPointLightShadow!==!0&&this.type===ci&&v(F,A),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(M,b,C)};function v(S,w){const A=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new pn(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(w,null,A,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(w,null,A,d,x,null)}function y(S,w,A,M){let b=null;const C=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)b=C;else if(b=A.isPointLight===!0?l:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const D=b.uuid,N=w.uuid;let U=c[D];U===void 0&&(U={},c[D]=U);let H=U[N];H===void 0&&(H=b.clone(),U[N]=H,w.addEventListener("dispose",T)),b=H}if(b.visible=w.visible,b.wireframe=w.wireframe,M===ci?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=s.properties.get(b);D.light=A}return b}function _(S,w,A,M,b){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===ci)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);const N=e.update(S),U=S.material;if(Array.isArray(U)){const H=N.groups;for(let O=0,z=H.length;O<z;O++){const F=H[O],K=U[F.materialIndex];if(K&&K.visible){const $=y(S,K,M,b);S.onBeforeShadow(s,S,w,A,N,$,F),s.renderBufferDirect(A,null,N,$,S,F),S.onAfterShadow(s,S,w,A,N,$,F)}}}else if(U.visible){const H=y(S,U,M,b);S.onBeforeShadow(s,S,w,A,N,H,null),s.renderBufferDirect(A,null,N,H,S,null),S.onAfterShadow(s,S,w,A,N,H,null)}}const D=S.children;for(let N=0,U=D.length;N<U;N++)_(D[N],w,A,M,b)}function T(S){S.target.removeEventListener("dispose",T);for(const A in c){const M=c[A],b=S.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const Pb={[Ac]:Tc,[Ec]:Ic,[Cc]:Pc,[Qs]:Rc,[Tc]:Ac,[Ic]:Ec,[Pc]:Cc,[Rc]:Qs};function Lb(s,e){function t(){let B=!1;const _e=new qe;let J=null;const re=new qe(0,0,0,0);return{setMask:function(Ae){J!==Ae&&!B&&(s.colorMask(Ae,Ae,Ae,Ae),J=Ae)},setLocked:function(Ae){B=Ae},setClear:function(Ae,be,Ze,Et,Jt){Jt===!0&&(Ae*=Et,be*=Et,Ze*=Et),_e.set(Ae,be,Ze,Et),re.equals(_e)===!1&&(s.clearColor(Ae,be,Ze,Et),re.copy(_e))},reset:function(){B=!1,J=null,re.set(-1,0,0,0)}}}function n(){let B=!1,_e=!1,J=null,re=null,Ae=null;return{setReversed:function(be){if(_e!==be){const Ze=e.get("EXT_clip_control");_e?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT);const Et=Ae;Ae=null,this.setClear(Et)}_e=be},getReversed:function(){return _e},setTest:function(be){be?le(s.DEPTH_TEST):Pe(s.DEPTH_TEST)},setMask:function(be){J!==be&&!B&&(s.depthMask(be),J=be)},setFunc:function(be){if(_e&&(be=Pb[be]),re!==be){switch(be){case Ac:s.depthFunc(s.NEVER);break;case Tc:s.depthFunc(s.ALWAYS);break;case Ec:s.depthFunc(s.LESS);break;case Qs:s.depthFunc(s.LEQUAL);break;case Cc:s.depthFunc(s.EQUAL);break;case Rc:s.depthFunc(s.GEQUAL);break;case Ic:s.depthFunc(s.GREATER);break;case Pc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}re=be}},setLocked:function(be){B=be},setClear:function(be){Ae!==be&&(_e&&(be=1-be),s.clearDepth(be),Ae=be)},reset:function(){B=!1,J=null,re=null,Ae=null,_e=!1}}}function i(){let B=!1,_e=null,J=null,re=null,Ae=null,be=null,Ze=null,Et=null,Jt=null;return{setTest:function(pt){B||(pt?le(s.STENCIL_TEST):Pe(s.STENCIL_TEST))},setMask:function(pt){_e!==pt&&!B&&(s.stencilMask(pt),_e=pt)},setFunc:function(pt,qn,Ai){(J!==pt||re!==qn||Ae!==Ai)&&(s.stencilFunc(pt,qn,Ai),J=pt,re=qn,Ae=Ai)},setOp:function(pt,qn,Ai){(be!==pt||Ze!==qn||Et!==Ai)&&(s.stencilOp(pt,qn,Ai),be=pt,Ze=qn,Et=Ai)},setLocked:function(pt){B=pt},setClear:function(pt){Jt!==pt&&(s.clearStencil(pt),Jt=pt)},reset:function(){B=!1,_e=null,J=null,re=null,Ae=null,be=null,Ze=null,Et=null,Jt=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,x=!1,m=null,g=null,v=null,y=null,_=null,T=null,S=null,w=new pe(0,0,0),A=0,M=!1,b=null,C=null,D=null,N=null,U=null;const H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,z=0;const F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(F)[1]),O=z>=1):F.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),O=z>=2);let K=null,$={};const Q=s.getParameter(s.SCISSOR_BOX),ue=s.getParameter(s.VIEWPORT),ve=new qe().fromArray(Q),W=new qe().fromArray(ue);function ee(B,_e,J,re){const Ae=new Uint8Array(4),be=s.createTexture();s.bindTexture(B,be),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ze=0;Ze<J;Ze++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(_e,0,s.RGBA,1,1,re,0,s.RGBA,s.UNSIGNED_BYTE,Ae):s.texImage2D(_e+Ze,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ae);return be}const he={};he[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),he[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),he[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(s.DEPTH_TEST),o.setFunc(Qs),se(!1),we(_f),le(s.CULL_FACE),L(gi);function le(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function Pe(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function Ne(B,_e){return u[B]!==_e?(s.bindFramebuffer(B,_e),u[B]=_e,B===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=_e),B===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=_e),!0):!1}function Ie(B,_e){let J=d,re=!1;if(B){J=f.get(_e),J===void 0&&(J=[],f.set(_e,J));const Ae=B.textures;if(J.length!==Ae.length||J[0]!==s.COLOR_ATTACHMENT0){for(let be=0,Ze=Ae.length;be<Ze;be++)J[be]=s.COLOR_ATTACHMENT0+be;J.length=Ae.length,re=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,re=!0);re&&s.drawBuffers(J)}function q(B){return p!==B?(s.useProgram(B),p=B,!0):!1}const k={[os]:s.FUNC_ADD,[Wm]:s.FUNC_SUBTRACT,[Xm]:s.FUNC_REVERSE_SUBTRACT};k[qm]=s.MIN,k[Ym]=s.MAX;const X={[jf]:s.ZERO,[bc]:s.ONE,[$m]:s.SRC_COLOR,[va]:s.SRC_ALPHA,[eg]:s.SRC_ALPHA_SATURATE,[Jm]:s.DST_COLOR,[Zm]:s.DST_ALPHA,[Km]:s.ONE_MINUS_SRC_COLOR,[Sc]:s.ONE_MINUS_SRC_ALPHA,[Qm]:s.ONE_MINUS_DST_COLOR,[jm]:s.ONE_MINUS_DST_ALPHA,[tg]:s.CONSTANT_COLOR,[ng]:s.ONE_MINUS_CONSTANT_COLOR,[ig]:s.CONSTANT_ALPHA,[sg]:s.ONE_MINUS_CONSTANT_ALPHA};function L(B,_e,J,re,Ae,be,Ze,Et,Jt,pt){if(B===gi){x===!0&&(Pe(s.BLEND),x=!1);return}if(x===!1&&(le(s.BLEND),x=!0),B!==Zf){if(B!==m||pt!==M){if((g!==os||_!==os)&&(s.blendEquation(s.FUNC_ADD),g=os,_=os),pt)switch(B){case $s:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vi:s.blendFunc(s.ONE,s.ONE);break;case Mf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wf:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case $s:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vi:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Mf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wf:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,y=null,T=null,S=null,w.set(0,0,0),A=0,m=B,M=pt}return}Ae=Ae||_e,be=be||J,Ze=Ze||re,(_e!==g||Ae!==_)&&(s.blendEquationSeparate(k[_e],k[Ae]),g=_e,_=Ae),(J!==v||re!==y||be!==T||Ze!==S)&&(s.blendFuncSeparate(X[J],X[re],X[be],X[Ze]),v=J,y=re,T=be,S=Ze),(Et.equals(w)===!1||Jt!==A)&&(s.blendColor(Et.r,Et.g,Et.b,Jt),w.copy(Et),A=Jt),m=B,M=!1}function de(B,_e){B.side===Xt?Pe(s.CULL_FACE):le(s.CULL_FACE);let J=B.side===sn;_e&&(J=!J),se(J),B.blending===$s&&B.transparent===!1?L(gi):L(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);const re=B.stencilWrite;a.setTest(re),re&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ge(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):Pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function se(B){b!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),b=B)}function we(B){B!==Vm?(le(s.CULL_FACE),B!==C&&(B===_f?s.cullFace(s.BACK):B===Gm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pe(s.CULL_FACE),C=B}function me(B){B!==D&&(O&&s.lineWidth(B),D=B)}function Ge(B,_e,J){B?(le(s.POLYGON_OFFSET_FILL),(N!==_e||U!==J)&&(s.polygonOffset(_e,J),N=_e,U=J)):Pe(s.POLYGON_OFFSET_FILL)}function Te(B){B?le(s.SCISSOR_TEST):Pe(s.SCISSOR_TEST)}function P(B){B===void 0&&(B=s.TEXTURE0+H-1),K!==B&&(s.activeTexture(B),K=B)}function E(B,_e,J){J===void 0&&(K===null?J=s.TEXTURE0+H-1:J=K);let re=$[J];re===void 0&&(re={type:void 0,texture:void 0},$[J]=re),(re.type!==B||re.texture!==_e)&&(K!==J&&(s.activeTexture(J),K=J),s.bindTexture(B,_e||he[B]),re.type=B,re.texture=_e)}function Y(){const B=$[K];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function te(){try{s.compressedTexImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{s.compressedTexImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{s.texSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(){try{s.texSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ye(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ee(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function st(){try{s.texStorage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ce(){try{s.texStorage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Le(){try{s.texImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function He(){try{s.texImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function We(B){ve.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),ve.copy(B))}function De(B){W.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),W.copy(B))}function at(B,_e){let J=c.get(_e);J===void 0&&(J=new WeakMap,c.set(_e,J));let re=J.get(B);re===void 0&&(re=s.getUniformBlockIndex(_e,B.name),J.set(B,re))}function Qe(B,_e){const re=c.get(_e).get(B);l.get(_e)!==re&&(s.uniformBlockBinding(_e,re,B.__bindingPointIndex),l.set(_e,re))}function gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},K=null,$={},u={},f=new WeakMap,d=[],p=null,x=!1,m=null,g=null,v=null,y=null,_=null,T=null,S=null,w=new pe(0,0,0),A=0,M=!1,b=null,C=null,D=null,N=null,U=null,ve.set(0,0,s.canvas.width,s.canvas.height),W.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:Pe,bindFramebuffer:Ne,drawBuffers:Ie,useProgram:q,setBlending:L,setMaterial:de,setFlipSided:se,setCullFace:we,setLineWidth:me,setPolygonOffset:Ge,setScissorTest:Te,activeTexture:P,bindTexture:E,unbindTexture:Y,compressedTexImage2D:te,compressedTexImage3D:ae,texImage2D:Le,texImage3D:He,updateUBOMapping:at,uniformBlockBinding:Qe,texStorage2D:st,texStorage3D:ce,texSubImage2D:ne,texSubImage3D:Ue,compressedTexSubImage2D:ye,compressedTexSubImage3D:Ee,scissor:We,viewport:De,reset:gt}}function Db(s,e){const t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function Nb(s,e){const t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Ub(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Cf(s,e,t,n){const i=Fb(n);switch(t){case td:return s*e;case id:return s*e;case sd:return s*e*2;case ar:return s*e/i.components*i.byteLength;case Ba:return s*e/i.components*i.byteLength;case rd:return s*e*2/i.components*i.byteLength;case bh:return s*e*2/i.components*i.byteLength;case nd:return s*e*3/i.components*i.byteLength;case $t:return s*e*4/i.components*i.byteLength;case Sh:return s*e*4/i.components*i.byteLength;case oa:case aa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case la:case ca:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dc:case Uc:return Math.max(s,16)*Math.max(e,8)/4;case Lc:case Nc:return Math.max(s,8)*Math.max(e,8)/2;case Fc:case zc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case qc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case $c:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Zc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case jc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ha:case Qc:case eh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case od:case th:return Math.ceil(s/4)*Math.ceil(e/4)*8;case nh:case ih:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fb(s){switch(s){case Wn:case Jf:return{byteLength:1,components:1};case ro:case Qf:case ms:return{byteLength:2,components:1};case Mh:case wh:return{byteLength:2,components:4};case Wi:case _h:case Yt:return{byteLength:4,components:1};case ed:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}const zb={contain:Db,cover:Nb,fill:Ub,getByteLength:Cf};function Ob(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,E){return d?new OffscreenCanvas(P,E):Sa("canvas")}function x(P,E,Y){let te=1;const ae=Te(P);if((ae.width>Y||ae.height>Y)&&(te=Y/Math.max(ae.width,ae.height)),te<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ne=Math.floor(te*ae.width),Ue=Math.floor(te*ae.height);u===void 0&&(u=p(ne,Ue));const ye=E?p(ne,Ue):u;return ye.width=ne,ye.height=Ue,ye.getContext("2d").drawImage(P,0,0,ne,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ne+"x"+Ue+")."),ye}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),P;return P}function m(P){return P.generateMipmaps}function g(P){s.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,E,Y,te,ae=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ne=E;if(E===s.RED&&(Y===s.FLOAT&&(ne=s.R32F),Y===s.HALF_FLOAT&&(ne=s.R16F),Y===s.UNSIGNED_BYTE&&(ne=s.R8)),E===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ne=s.R8UI),Y===s.UNSIGNED_SHORT&&(ne=s.R16UI),Y===s.UNSIGNED_INT&&(ne=s.R32UI),Y===s.BYTE&&(ne=s.R8I),Y===s.SHORT&&(ne=s.R16I),Y===s.INT&&(ne=s.R32I)),E===s.RG&&(Y===s.FLOAT&&(ne=s.RG32F),Y===s.HALF_FLOAT&&(ne=s.RG16F),Y===s.UNSIGNED_BYTE&&(ne=s.RG8)),E===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ne=s.RG8UI),Y===s.UNSIGNED_SHORT&&(ne=s.RG16UI),Y===s.UNSIGNED_INT&&(ne=s.RG32UI),Y===s.BYTE&&(ne=s.RG8I),Y===s.SHORT&&(ne=s.RG16I),Y===s.INT&&(ne=s.RG32I)),E===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ne=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(ne=s.RGB16UI),Y===s.UNSIGNED_INT&&(ne=s.RGB32UI),Y===s.BYTE&&(ne=s.RGB8I),Y===s.SHORT&&(ne=s.RGB16I),Y===s.INT&&(ne=s.RGB32I)),E===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ne=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(ne=s.RGBA16UI),Y===s.UNSIGNED_INT&&(ne=s.RGBA32UI),Y===s.BYTE&&(ne=s.RGBA8I),Y===s.SHORT&&(ne=s.RGBA16I),Y===s.INT&&(ne=s.RGBA32I)),E===s.RGB&&Y===s.UNSIGNED_INT_5_9_9_9_REV&&(ne=s.RGB9_E5),E===s.RGBA){const Ue=ae?Va:nt.getTransfer(te);Y===s.FLOAT&&(ne=s.RGBA32F),Y===s.HALF_FLOAT&&(ne=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(ne=Ue===mt?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return(ne===s.R16F||ne===s.R32F||ne===s.RG16F||ne===s.RG32F||ne===s.RGBA16F||ne===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(P,E){let Y;return P?E===null||E===Wi||E===er?Y=s.DEPTH24_STENCIL8:E===Yt?Y=s.DEPTH32F_STENCIL8:E===ro&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Wi||E===er?Y=s.DEPTH_COMPONENT24:E===Yt?Y=s.DEPTH_COMPONENT32F:E===ro&&(Y=s.DEPTH_COMPONENT16),Y}function T(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ot&&P.minFilter!==wt?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function S(P){const E=P.target;E.removeEventListener("dispose",S),A(E),E.isVideoTexture&&h.delete(E)}function w(P){const E=P.target;E.removeEventListener("dispose",w),b(E)}function A(P){const E=n.get(P);if(E.__webglInit===void 0)return;const Y=P.source,te=f.get(Y);if(te){const ae=te[E.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&M(P),Object.keys(te).length===0&&f.delete(Y)}n.remove(P)}function M(P){const E=n.get(P);s.deleteTexture(E.__webglTexture);const Y=P.source,te=f.get(Y);delete te[E.__cacheKey],o.memory.textures--}function b(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let ae=0;ae<E.__webglFramebuffer[te].length;ae++)s.deleteFramebuffer(E.__webglFramebuffer[te][ae]);else s.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)s.deleteFramebuffer(E.__webglFramebuffer[te]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const Y=P.textures;for(let te=0,ae=Y.length;te<ae;te++){const ne=n.get(Y[te]);ne.__webglTexture&&(s.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(Y[te])}n.remove(P)}let C=0;function D(){C=0}function N(){const P=C;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),C+=1,P}function U(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function H(P,E){const Y=n.get(P);if(P.isVideoTexture&&me(P),P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){const te=P.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(Y,P,E);return}}t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+E)}function O(P,E){const Y=n.get(P);if(P.version>0&&Y.__version!==P.version){W(Y,P,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+E)}function z(P,E){const Y=n.get(P);if(P.version>0&&Y.__version!==P.version){W(Y,P,E);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+E)}function F(P,E){const Y=n.get(P);if(P.version>0&&Y.__version!==P.version){ee(Y,P,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+E)}const K={[yi]:s.REPEAT,[Pn]:s.CLAMP_TO_EDGE,[so]:s.MIRRORED_REPEAT},$={[Ot]:s.NEAREST,[yh]:s.NEAREST_MIPMAP_NEAREST,[Bs]:s.NEAREST_MIPMAP_LINEAR,[wt]:s.LINEAR,[Yr]:s.LINEAR_MIPMAP_NEAREST,[Ln]:s.LINEAR_MIPMAP_LINEAR},Q={[wg]:s.NEVER,[Cg]:s.ALWAYS,[bg]:s.LESS,[Th]:s.LEQUAL,[Sg]:s.EQUAL,[Eg]:s.GEQUAL,[Ag]:s.GREATER,[Tg]:s.NOTEQUAL};function ue(P,E){if(E.type===Yt&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===wt||E.magFilter===Yr||E.magFilter===Bs||E.magFilter===Ln||E.minFilter===wt||E.minFilter===Yr||E.minFilter===Bs||E.minFilter===Ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,K[E.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,K[E.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,K[E.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,$[E.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,$[E.minFilter]),E.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Q[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ot||E.minFilter!==Bs&&E.minFilter!==Ln||E.type===Yt&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ve(P,E){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",S));const te=E.source;let ae=f.get(te);ae===void 0&&(ae={},f.set(te,ae));const ne=U(E);if(ne!==P.__cacheKey){ae[ne]===void 0&&(ae[ne]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ae[ne].usedTimes++;const Ue=ae[P.__cacheKey];Ue!==void 0&&(ae[P.__cacheKey].usedTimes--,Ue.usedTimes===0&&M(E)),P.__cacheKey=ne,P.__webglTexture=ae[ne].texture}return Y}function W(P,E,Y){let te=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(te=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(te=s.TEXTURE_3D);const ae=ve(P,E),ne=E.source;t.bindTexture(te,P.__webglTexture,s.TEXTURE0+Y);const Ue=n.get(ne);if(ne.version!==Ue.__version||ae===!0){t.activeTexture(s.TEXTURE0+Y);const ye=nt.getPrimaries(nt.workingColorSpace),Ee=E.colorSpace===Gn?null:nt.getPrimaries(E.colorSpace),st=E.colorSpace===Gn||ye===Ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let ce=x(E.image,!1,i.maxTextureSize);ce=Ge(E,ce);const Le=r.convert(E.format,E.colorSpace),He=r.convert(E.type);let We=y(E.internalFormat,Le,He,E.colorSpace,E.isVideoTexture);ue(te,E);let De;const at=E.mipmaps,Qe=E.isVideoTexture!==!0,gt=Ue.__version===void 0||ae===!0,B=ne.dataReady,_e=T(E,ce);if(E.isDepthTexture)We=_(E.format===tr,E.type),gt&&(Qe?t.texStorage2D(s.TEXTURE_2D,1,We,ce.width,ce.height):t.texImage2D(s.TEXTURE_2D,0,We,ce.width,ce.height,0,Le,He,null));else if(E.isDataTexture)if(at.length>0){Qe&&gt&&t.texStorage2D(s.TEXTURE_2D,_e,We,at[0].width,at[0].height);for(let J=0,re=at.length;J<re;J++)De=at[J],Qe?B&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,De.width,De.height,Le,He,De.data):t.texImage2D(s.TEXTURE_2D,J,We,De.width,De.height,0,Le,He,De.data);E.generateMipmaps=!1}else Qe?(gt&&t.texStorage2D(s.TEXTURE_2D,_e,We,ce.width,ce.height),B&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ce.width,ce.height,Le,He,ce.data)):t.texImage2D(s.TEXTURE_2D,0,We,ce.width,ce.height,0,Le,He,ce.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Qe&&gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,_e,We,at[0].width,at[0].height,ce.depth);for(let J=0,re=at.length;J<re;J++)if(De=at[J],E.format!==$t)if(Le!==null)if(Qe){if(B)if(E.layerUpdates.size>0){const Ae=Cf(De.width,De.height,E.format,E.type);for(const be of E.layerUpdates){const Ze=De.data.subarray(be*Ae/De.data.BYTES_PER_ELEMENT,(be+1)*Ae/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,be,De.width,De.height,1,Le,Ze)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,De.width,De.height,ce.depth,Le,De.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,We,De.width,De.height,ce.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?B&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,De.width,De.height,ce.depth,Le,He,De.data):t.texImage3D(s.TEXTURE_2D_ARRAY,J,We,De.width,De.height,ce.depth,0,Le,He,De.data)}else{Qe&&gt&&t.texStorage2D(s.TEXTURE_2D,_e,We,at[0].width,at[0].height);for(let J=0,re=at.length;J<re;J++)De=at[J],E.format!==$t?Le!==null?Qe?B&&t.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,De.width,De.height,Le,De.data):t.compressedTexImage2D(s.TEXTURE_2D,J,We,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?B&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,De.width,De.height,Le,He,De.data):t.texImage2D(s.TEXTURE_2D,J,We,De.width,De.height,0,Le,He,De.data)}else if(E.isDataArrayTexture)if(Qe){if(gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,_e,We,ce.width,ce.height,ce.depth),B)if(E.layerUpdates.size>0){const J=Cf(ce.width,ce.height,E.format,E.type);for(const re of E.layerUpdates){const Ae=ce.data.subarray(re*J/ce.data.BYTES_PER_ELEMENT,(re+1)*J/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,re,ce.width,ce.height,1,Le,He,Ae)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Le,He,ce.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,We,ce.width,ce.height,ce.depth,0,Le,He,ce.data);else if(E.isData3DTexture)Qe?(gt&&t.texStorage3D(s.TEXTURE_3D,_e,We,ce.width,ce.height,ce.depth),B&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Le,He,ce.data)):t.texImage3D(s.TEXTURE_3D,0,We,ce.width,ce.height,ce.depth,0,Le,He,ce.data);else if(E.isFramebufferTexture){if(gt)if(Qe)t.texStorage2D(s.TEXTURE_2D,_e,We,ce.width,ce.height);else{let J=ce.width,re=ce.height;for(let Ae=0;Ae<_e;Ae++)t.texImage2D(s.TEXTURE_2D,Ae,We,J,re,0,Le,He,null),J>>=1,re>>=1}}else if(at.length>0){if(Qe&&gt){const J=Te(at[0]);t.texStorage2D(s.TEXTURE_2D,_e,We,J.width,J.height)}for(let J=0,re=at.length;J<re;J++)De=at[J],Qe?B&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,Le,He,De):t.texImage2D(s.TEXTURE_2D,J,We,Le,He,De);E.generateMipmaps=!1}else if(Qe){if(gt){const J=Te(ce);t.texStorage2D(s.TEXTURE_2D,_e,We,J.width,J.height)}B&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Le,He,ce)}else t.texImage2D(s.TEXTURE_2D,0,We,Le,He,ce);m(E)&&g(te),Ue.__version=ne.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ee(P,E,Y){if(E.image.length!==6)return;const te=ve(P,E),ae=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+Y);const ne=n.get(ae);if(ae.version!==ne.__version||te===!0){t.activeTexture(s.TEXTURE0+Y);const Ue=nt.getPrimaries(nt.workingColorSpace),ye=E.colorSpace===Gn?null:nt.getPrimaries(E.colorSpace),Ee=E.colorSpace===Gn||Ue===ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const st=E.isCompressedTexture||E.image[0].isCompressedTexture,ce=E.image[0]&&E.image[0].isDataTexture,Le=[];for(let re=0;re<6;re++)!st&&!ce?Le[re]=x(E.image[re],!0,i.maxCubemapSize):Le[re]=ce?E.image[re].image:E.image[re],Le[re]=Ge(E,Le[re]);const He=Le[0],We=r.convert(E.format,E.colorSpace),De=r.convert(E.type),at=y(E.internalFormat,We,De,E.colorSpace),Qe=E.isVideoTexture!==!0,gt=ne.__version===void 0||te===!0,B=ae.dataReady;let _e=T(E,He);ue(s.TEXTURE_CUBE_MAP,E);let J;if(st){Qe&&gt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,_e,at,He.width,He.height);for(let re=0;re<6;re++){J=Le[re].mipmaps;for(let Ae=0;Ae<J.length;Ae++){const be=J[Ae];E.format!==$t?We!==null?Qe?B&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae,0,0,be.width,be.height,We,be.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae,at,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae,0,0,be.width,be.height,We,De,be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae,at,be.width,be.height,0,We,De,be.data)}}}else{if(J=E.mipmaps,Qe&&gt){J.length>0&&_e++;const re=Te(Le[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,_e,at,re.width,re.height)}for(let re=0;re<6;re++)if(ce){Qe?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Le[re].width,Le[re].height,We,De,Le[re].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,at,Le[re].width,Le[re].height,0,We,De,Le[re].data);for(let Ae=0;Ae<J.length;Ae++){const Ze=J[Ae].image[re].image;Qe?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae+1,0,0,Ze.width,Ze.height,We,De,Ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae+1,at,Ze.width,Ze.height,0,We,De,Ze.data)}}else{Qe?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,We,De,Le[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,at,We,De,Le[re]);for(let Ae=0;Ae<J.length;Ae++){const be=J[Ae];Qe?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae+1,0,0,We,De,be.image[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae+1,at,We,De,be.image[re])}}}m(E)&&g(s.TEXTURE_CUBE_MAP),ne.__version=ae.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function he(P,E,Y,te,ae,ne){const Ue=r.convert(Y.format,Y.colorSpace),ye=r.convert(Y.type),Ee=y(Y.internalFormat,Ue,ye,Y.colorSpace),st=n.get(E),ce=n.get(Y);if(ce.__renderTarget=E,!st.__hasExternalTextures){const Le=Math.max(1,E.width>>ne),He=Math.max(1,E.height>>ne);ae===s.TEXTURE_3D||ae===s.TEXTURE_2D_ARRAY?t.texImage3D(ae,ne,Ee,Le,He,E.depth,0,Ue,ye,null):t.texImage2D(ae,ne,Ee,Le,He,0,Ue,ye,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),we(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,te,ae,ce.__webglTexture,0,se(E)):(ae===s.TEXTURE_2D||ae>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,te,ae,ce.__webglTexture,ne),t.bindFramebuffer(s.FRAMEBUFFER,null)}function le(P,E,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,P),E.depthBuffer){const te=E.depthTexture,ae=te&&te.isDepthTexture?te.type:null,ne=_(E.stencilBuffer,ae),Ue=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=se(E);we(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,ne,E.width,E.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,ne,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ne,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ue,s.RENDERBUFFER,P)}else{const te=E.textures;for(let ae=0;ae<te.length;ae++){const ne=te[ae],Ue=r.convert(ne.format,ne.colorSpace),ye=r.convert(ne.type),Ee=y(ne.internalFormat,Ue,ye,ne.colorSpace),st=se(E);Y&&we(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,st,Ee,E.width,E.height):we(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,st,Ee,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Ee,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pe(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=n.get(E.depthTexture);te.__renderTarget=E,(!te.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);const ae=te.__webglTexture,ne=se(E);if(E.depthTexture.format===Ks)we(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ae,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ae,0);else if(E.depthTexture.format===tr)we(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ae,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Ne(P){const E=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const te=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),te){const ae=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,te.removeEventListener("dispose",ae)};te.addEventListener("dispose",ae),E.__depthDisposeCallback=ae}E.__boundDepthTexture=te}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Pe(E.__webglFramebuffer,P)}else if(Y){E.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[te]),E.__webglDepthbuffer[te]===void 0)E.__webglDepthbuffer[te]=s.createRenderbuffer(),le(E.__webglDepthbuffer[te],P,!1);else{const ae=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=E.__webglDepthbuffer[te];s.bindRenderbuffer(s.RENDERBUFFER,ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,ae,s.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),le(E.__webglDepthbuffer,P,!1);else{const te=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,ae)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(P,E,Y){const te=n.get(P);E!==void 0&&he(te.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&Ne(P)}function q(P){const E=P.texture,Y=n.get(P),te=n.get(E);P.addEventListener("dispose",w);const ae=P.textures,ne=P.isWebGLCubeRenderTarget===!0,Ue=ae.length>1;if(Ue||(te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture()),te.__version=E.version,o.memory.textures++),ne){Y.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer[ye]=[];for(let Ee=0;Ee<E.mipmaps.length;Ee++)Y.__webglFramebuffer[ye][Ee]=s.createFramebuffer()}else Y.__webglFramebuffer[ye]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ye=0;ye<E.mipmaps.length;ye++)Y.__webglFramebuffer[ye]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Ue)for(let ye=0,Ee=ae.length;ye<Ee;ye++){const st=n.get(ae[ye]);st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&we(P)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ye=0;ye<ae.length;ye++){const Ee=ae[ye];Y.__webglColorRenderbuffer[ye]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[ye]);const st=r.convert(Ee.format,Ee.colorSpace),ce=r.convert(Ee.type),Le=y(Ee.internalFormat,st,ce,Ee.colorSpace,P.isXRRenderTarget===!0),He=se(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,He,Le,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,Y.__webglColorRenderbuffer[ye])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),le(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ne){t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture),ue(s.TEXTURE_CUBE_MAP,E);for(let ye=0;ye<6;ye++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ee=0;Ee<E.mipmaps.length;Ee++)he(Y.__webglFramebuffer[ye][Ee],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ee);else he(Y.__webglFramebuffer[ye],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(E)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let ye=0,Ee=ae.length;ye<Ee;ye++){const st=ae[ye],ce=n.get(st);t.bindTexture(s.TEXTURE_2D,ce.__webglTexture),ue(s.TEXTURE_2D,st),he(Y.__webglFramebuffer,P,st,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,0),m(st)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let ye=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ye=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ye,te.__webglTexture),ue(ye,E),E.mipmaps&&E.mipmaps.length>0)for(let Ee=0;Ee<E.mipmaps.length;Ee++)he(Y.__webglFramebuffer[Ee],P,E,s.COLOR_ATTACHMENT0,ye,Ee);else he(Y.__webglFramebuffer,P,E,s.COLOR_ATTACHMENT0,ye,0);m(E)&&g(ye),t.unbindTexture()}P.depthBuffer&&Ne(P)}function k(P){const E=P.textures;for(let Y=0,te=E.length;Y<te;Y++){const ae=E[Y];if(m(ae)){const ne=v(P),Ue=n.get(ae).__webglTexture;t.bindTexture(ne,Ue),g(ne),t.unbindTexture()}}}const X=[],L=[];function de(P){if(P.samples>0){if(we(P)===!1){const E=P.textures,Y=P.width,te=P.height;let ae=s.COLOR_BUFFER_BIT;const ne=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ue=n.get(P),ye=E.length>1;if(ye)for(let Ee=0;Ee<E.length;Ee++)t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ee=0;Ee<E.length;Ee++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ae|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ae|=s.STENCIL_BUFFER_BIT)),ye){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ee]);const st=n.get(E[Ee]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,st,0)}s.blitFramebuffer(0,0,Y,te,0,0,Y,te,ae,s.NEAREST),l===!0&&(X.length=0,L.length=0,X.push(s.COLOR_ATTACHMENT0+Ee),P.depthBuffer&&P.resolveDepthBuffer===!1&&(X.push(ne),L.push(ne),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,X))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ye)for(let Ee=0;Ee<E.length;Ee++){t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ee]);const st=n.get(E[Ee]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,st,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const E=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function se(P){return Math.min(i.maxSamples,P.samples)}function we(P){const E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function me(P){const E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Ge(P,E){const Y=P.colorSpace,te=P.format,ae=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==jt&&Y!==Gn&&(nt.getTransfer(Y)===mt?(te!==$t||ae!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),E}function Te(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=O,this.setTexture3D=z,this.setTextureCube=F,this.rebindTextures=Ie,this.setupRenderTarget=q,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=he,this.useMultisampledRTT=we}function Hg(s,e){function t(n,i=Gn){let r;const o=nt.getTransfer(i);if(n===Wn)return s.UNSIGNED_BYTE;if(n===Mh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===wh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ed)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Jf)return s.BYTE;if(n===Qf)return s.SHORT;if(n===ro)return s.UNSIGNED_SHORT;if(n===_h)return s.INT;if(n===Wi)return s.UNSIGNED_INT;if(n===Yt)return s.FLOAT;if(n===ms)return s.HALF_FLOAT;if(n===td)return s.ALPHA;if(n===nd)return s.RGB;if(n===$t)return s.RGBA;if(n===id)return s.LUMINANCE;if(n===sd)return s.LUMINANCE_ALPHA;if(n===Ks)return s.DEPTH_COMPONENT;if(n===tr)return s.DEPTH_STENCIL;if(n===ar)return s.RED;if(n===Ba)return s.RED_INTEGER;if(n===rd)return s.RG;if(n===bh)return s.RG_INTEGER;if(n===Sh)return s.RGBA_INTEGER;if(n===oa||n===aa||n===la||n===ca)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lc||n===Dc||n===Nc||n===Uc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fc||n===zc||n===Oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fc||n===zc)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===kc||n===Bc||n===Vc||n===Gc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc||n===$c||n===Kc||n===Zc||n===jc||n===Jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$c)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ha||n===Qc||n===eh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ha)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===od||n===th||n===nh||n===ih)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ha)return r.COMPRESSED_RED_RGTC1_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class Wg extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class pi extends ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kb={type:"move"};class Lu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kb)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Bb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vb=`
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

}`;class Gb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new St,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new yt({vertexShader:Bb,fragmentShader:Vb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hb extends Mi{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const x=new Gb,m=t.getContextAttributes();let g=null,v=null;const y=[],_=[],T=new ie;let S=null;const w=new Lt;w.viewport=new qe;const A=new Lt;A.viewport=new qe;const M=[w,A],b=new Wg;let C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ee=y[W];return ee===void 0&&(ee=new Lu,y[W]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(W){let ee=y[W];return ee===void 0&&(ee=new Lu,y[W]=ee),ee.getGripSpace()},this.getHand=function(W){let ee=y[W];return ee===void 0&&(ee=new Lu,y[W]=ee),ee.getHandSpace()};function N(W){const ee=_.indexOf(W.inputSource);if(ee===-1)return;const he=y[ee];he!==void 0&&(he.update(W.inputSource,W.frame,c||o),he.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",H);for(let W=0;W<y.length;W++){const ee=_[W];ee!==null&&(_[W]=null,y[W].disconnect(ee))}C=null,D=null,x.reset(),e.setRenderTarget(g),d=null,f=null,u=null,i=null,v=null,ve.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",U),i.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0){const ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new pn(d.framebufferWidth,d.framebufferHeight,{format:$t,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,he=null,le=null;m.depth&&(le=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?tr:Ks,he=m.stencil?er:Wi);const Pe={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(Pe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new pn(f.textureWidth,f.textureHeight,{format:$t,type:Wn,depthTexture:new Rh(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ve.setContext(i),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(W){for(let ee=0;ee<W.removed.length;ee++){const he=W.removed[ee],le=_.indexOf(he);le>=0&&(_[le]=null,y[le].disconnect(he))}for(let ee=0;ee<W.added.length;ee++){const he=W.added[ee];let le=_.indexOf(he);if(le===-1){for(let Ne=0;Ne<y.length;Ne++)if(Ne>=_.length){_.push(he),le=Ne;break}else if(_[Ne]===null){_[Ne]=he,le=Ne;break}if(le===-1)break}const Pe=y[le];Pe&&Pe.connect(he)}}const O=new I,z=new I;function F(W,ee,he){O.setFromMatrixPosition(ee.matrixWorld),z.setFromMatrixPosition(he.matrixWorld);const le=O.distanceTo(z),Pe=ee.projectionMatrix.elements,Ne=he.projectionMatrix.elements,Ie=Pe[14]/(Pe[10]-1),q=Pe[14]/(Pe[10]+1),k=(Pe[9]+1)/Pe[5],X=(Pe[9]-1)/Pe[5],L=(Pe[8]-1)/Pe[0],de=(Ne[8]+1)/Ne[0],se=Ie*L,we=Ie*de,me=le/(-L+de),Ge=me*-L;if(ee.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Ge),W.translateZ(me),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Pe[10]===-1)W.projectionMatrix.copy(ee.projectionMatrix),W.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Te=Ie+me,P=q+me,E=se-Ge,Y=we+(le-Ge),te=k*q/P*Te,ae=X*q/P*Te;W.projectionMatrix.makePerspective(E,Y,te,ae,Te,P),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function K(W,ee){ee===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ee.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let ee=W.near,he=W.far;x.texture!==null&&(x.depthNear>0&&(ee=x.depthNear),x.depthFar>0&&(he=x.depthFar)),b.near=A.near=w.near=ee,b.far=A.far=w.far=he,(C!==b.near||D!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,D=b.far),w.layers.mask=W.layers.mask|2,A.layers.mask=W.layers.mask|4,b.layers.mask=w.layers.mask|A.layers.mask;const le=W.parent,Pe=b.cameras;K(b,le);for(let Ne=0;Ne<Pe.length;Ne++)K(Pe[Ne],le);Pe.length===2?F(b,w,A):b.projectionMatrix.copy(w.projectionMatrix),$(W,b,le)};function $(W,ee,he){he===null?W.matrix.copy(ee.matrixWorld):(W.matrix.copy(he.matrixWorld),W.matrix.invert(),W.matrix.multiply(ee.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ee.projectionMatrix),W.projectionMatrixInverse.copy(ee.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=lo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let Q=null;function ue(W,ee){if(h=ee.getViewerPose(c||o),p=ee,h!==null){const he=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let le=!1;he.length!==b.cameras.length&&(b.cameras.length=0,le=!0);for(let Ne=0;Ne<he.length;Ne++){const Ie=he[Ne];let q=null;if(d!==null)q=d.getViewport(Ie);else{const X=u.getViewSubImage(f,Ie);q=X.viewport,Ne===0&&(e.setRenderTargetTextures(v,X.colorTexture,f.ignoreDepthValues?void 0:X.depthStencilTexture),e.setRenderTarget(v))}let k=M[Ne];k===void 0&&(k=new Lt,k.layers.enable(Ne),k.viewport=new qe,M[Ne]=k),k.matrix.fromArray(Ie.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(Ie.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(q.x,q.y,q.width,q.height),Ne===0&&(b.matrix.copy(k.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),le===!0&&b.cameras.push(k)}const Pe=i.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){const Ne=u.getDepthInformation(he[0]);Ne&&Ne.isValid&&Ne.texture&&x.init(e,Ne,i.renderState)}}for(let he=0;he<y.length;he++){const le=_[he],Pe=y[he];le!==null&&Pe!==void 0&&Pe.update(le,ee,c||o)}Q&&Q(W,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),p=null}const ve=new Og;ve.setAnimationLoop(ue),this.setAnimationLoop=function(W){Q=W},this.dispose=function(){}}}const As=new rn,Wb=new Me;function Xb(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ng(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,y,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const v=e.get(g),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,As.copy(_),As.x*=-1,As.y*=-1,As.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),m.envMapRotation.value.setFromMatrix4(Wb.makeRotationFromEuler(As)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function qb(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=i[v.id];_===void 0&&(p(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",m));const T=y.program;n.updateUBOMapping(v,T);const S=e.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function h(v){const y=u();v.__bindingPointIndex=y;const _=s.createBuffer(),T=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,T,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const y=i[v.id],_=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,w=_.length;S<w;S++){const A=Array.isArray(_[S])?_[S]:[_[S]];for(let M=0,b=A.length;M<b;M++){const C=A[M];if(d(C,S,M,T)===!0){const D=C.__offset,N=Array.isArray(C.value)?C.value:[C.value];let U=0;for(let H=0;H<N.length;H++){const O=N[H],z=x(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,D+U,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,U),U+=z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,y,_,T){const S=v.value,w=y+"_"+_;if(T[w]===void 0)return typeof S=="number"||typeof S=="boolean"?T[w]=S:T[w]=S.clone(),!0;{const A=T[w];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return T[w]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function p(v){const y=v.uniforms;let _=0;const T=16;for(let w=0,A=y.length;w<A;w++){const M=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,C=M.length;b<C;b++){const D=M[b],N=Array.isArray(D.value)?D.value:[D.value];for(let U=0,H=N.length;U<H;U++){const O=N[U],z=x(O),F=_%T,K=F%z.boundary,$=F+K;_+=K,$!==0&&T-$<z.storage&&(_+=T-$),D.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=z.storage}}}const S=_%T;return S>0&&(_+=T-S),v.__size=_,v.__cache={},this}function x(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function g(){for(const v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:g}}class Xg{constructor(e={}){const{canvas:t=Ig(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),x=new Int32Array(4);let m=null,g=null;const v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zt,this.toneMapping=Oi,this.toneMappingExposure=1;const _=this;let T=!1,S=0,w=0,A=null,M=-1,b=null;const C=new qe,D=new qe;let N=null;const U=new pe(0);let H=0,O=t.width,z=t.height,F=1,K=null,$=null;const Q=new qe(0,0,O,z),ue=new qe(0,0,O,z);let ve=!1;const W=new go;let ee=!1,he=!1;const le=new Me,Pe=new Me,Ne=new I,Ie=new qe,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let k=!1;function X(){return A===null?F:1}let L=n;function de(R,V){return t.getContext(R,V)}try{const R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xh}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",be,!1),L===null){const V="webgl2";if(L=de(V,R),L===null)throw de(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let se,we,me,Ge,Te,P,E,Y,te,ae,ne,Ue,ye,Ee,st,ce,Le,He,We,De,at,Qe,gt,B;function _e(){se=new JM(L),se.init(),Qe=new Hg(L,se),we=new qM(L,se,e,Qe),me=new Lb(L,se),we.reverseDepthBuffer&&f&&me.buffers.depth.setReversed(!0),Ge=new tw(L),Te=new yb,P=new Ob(L,se,me,Te,we,Qe,Ge),E=new $M(_),Y=new jM(_),te=new l1(L),gt=new WM(L,te),ae=new QM(L,te,Ge,gt),ne=new iw(L,ae,te,Ge),We=new nw(L,we,P),ce=new YM(Te),Ue=new vb(_,E,Y,se,we,gt,ce),ye=new Xb(_,Te),Ee=new Mb,st=new Eb(se),He=new HM(_,E,Y,me,ne,d,l),Le=new Ib(_,ne,we),B=new qb(L,Ge,we,me),De=new XM(L,se,Ge),at=new ew(L,se,Ge),Ge.programs=Ue.programs,_.capabilities=we,_.extensions=se,_.properties=Te,_.renderLists=Ee,_.shadowMap=Le,_.state=me,_.info=Ge}_e();const J=new Hb(_,L);this.xr=J,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const R=se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(R){R!==void 0&&(F=R,this.setSize(O,z,!1))},this.getSize=function(R){return R.set(O,z)},this.setSize=function(R,V,Z=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,z=V,t.width=Math.floor(R*F),t.height=Math.floor(V*F),Z===!0&&(t.style.width=R+"px",t.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(O*F,z*F).floor()},this.setDrawingBufferSize=function(R,V,Z){O=R,z=V,F=Z,t.width=Math.floor(R*Z),t.height=Math.floor(V*Z),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(Q)},this.setViewport=function(R,V,Z,j){R.isVector4?Q.set(R.x,R.y,R.z,R.w):Q.set(R,V,Z,j),me.viewport(C.copy(Q).multiplyScalar(F).round())},this.getScissor=function(R){return R.copy(ue)},this.setScissor=function(R,V,Z,j){R.isVector4?ue.set(R.x,R.y,R.z,R.w):ue.set(R,V,Z,j),me.scissor(D.copy(ue).multiplyScalar(F).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(R){me.setScissorTest(ve=R)},this.setOpaqueSort=function(R){K=R},this.setTransparentSort=function(R){$=R},this.getClearColor=function(R){return R.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor.apply(He,arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha.apply(He,arguments)},this.clear=function(R=!0,V=!0,Z=!0){let j=0;if(R){let G=!1;if(A!==null){const fe=A.texture.format;G=fe===Sh||fe===bh||fe===Ba}if(G){const fe=A.texture.type,Se=fe===Wn||fe===Wi||fe===ro||fe===er||fe===Mh||fe===wh,Fe=He.getClearColor(),ze=He.getClearAlpha(),Ye=Fe.r,je=Fe.g,Oe=Fe.b;Se?(p[0]=Ye,p[1]=je,p[2]=Oe,p[3]=ze,L.clearBufferuiv(L.COLOR,0,p)):(x[0]=Ye,x[1]=je,x[2]=Oe,x[3]=ze,L.clearBufferiv(L.COLOR,0,x))}else j|=L.COLOR_BUFFER_BIT}V&&(j|=L.DEPTH_BUFFER_BIT),Z&&(j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ee.dispose(),st.dispose(),Te.dispose(),E.dispose(),Y.dispose(),ne.dispose(),gt.dispose(),B.dispose(),Ue.dispose(),J.dispose(),J.removeEventListener("sessionstart",Kd),J.removeEventListener("sessionend",Zd),ys.stop()};function re(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=Ge.autoReset,V=Le.enabled,Z=Le.autoUpdate,j=Le.needsUpdate,G=Le.type;_e(),Ge.autoReset=R,Le.enabled=V,Le.autoUpdate=Z,Le.needsUpdate=j,Le.type=G}function be(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ze(R){const V=R.target;V.removeEventListener("dispose",Ze),Et(V)}function Et(R){Jt(R),Te.remove(R)}function Jt(R){const V=Te.get(R).programs;V!==void 0&&(V.forEach(function(Z){Ue.releaseProgram(Z)}),R.isShaderMaterial&&Ue.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,Z,j,G,fe){V===null&&(V=q);const Se=G.isMesh&&G.matrixWorld.determinant()<0,Fe=Pv(R,V,Z,j,G);me.setMaterial(j,Se);let ze=Z.index,Ye=1;if(j.wireframe===!0){if(ze=ae.getWireframeAttribute(Z),ze===void 0)return;Ye=2}const je=Z.drawRange,Oe=Z.attributes.position;let ct=je.start*Ye,xt=(je.start+je.count)*Ye;fe!==null&&(ct=Math.max(ct,fe.start*Ye),xt=Math.min(xt,(fe.start+fe.count)*Ye)),ze!==null?(ct=Math.max(ct,0),xt=Math.min(xt,ze.count)):Oe!=null&&(ct=Math.max(ct,0),xt=Math.min(xt,Oe.count));const _t=xt-ct;if(_t<0||_t===1/0)return;gt.setup(G,j,Fe,Z,ze);let gn,ft=De;if(ze!==null&&(gn=te.get(ze),ft=at,ft.setIndex(gn)),G.isMesh)j.wireframe===!0?(me.setLineWidth(j.wireframeLinewidth*X()),ft.setMode(L.LINES)):ft.setMode(L.TRIANGLES);else if(G.isLine){let ke=j.linewidth;ke===void 0&&(ke=1),me.setLineWidth(ke*X()),G.isLineSegments?ft.setMode(L.LINES):G.isLineLoop?ft.setMode(L.LINE_LOOP):ft.setMode(L.LINE_STRIP)}else G.isPoints?ft.setMode(L.POINTS):G.isSprite&&ft.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ft.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))ft.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const ke=G._multiDrawStarts,Ti=G._multiDrawCounts,dt=G._multiDrawCount,Yn=ze?te.get(ze).bytesPerElement:1,ur=Te.get(j).currentProgram.getUniforms();for(let Tn=0;Tn<dt;Tn++)ur.setValue(L,"_gl_DrawID",Tn),ft.render(ke[Tn]/Yn,Ti[Tn])}else if(G.isInstancedMesh)ft.renderInstances(ct,_t,G.count);else if(Z.isInstancedBufferGeometry){const ke=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ti=Math.min(Z.instanceCount,ke);ft.renderInstances(ct,_t,Ti)}else ft.render(ct,_t)};function pt(R,V,Z){R.transparent===!0&&R.side===Xt&&R.forceSinglePass===!1?(R.side=sn,R.needsUpdate=!0,Ja(R,V,Z),R.side=Hn,R.needsUpdate=!0,Ja(R,V,Z),R.side=Xt):Ja(R,V,Z)}this.compile=function(R,V,Z=null){Z===null&&(Z=R),g=st.get(Z),g.init(V),y.push(g),Z.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),R!==Z&&R.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),g.setupLights();const j=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const fe=G.material;if(fe)if(Array.isArray(fe))for(let Se=0;Se<fe.length;Se++){const Fe=fe[Se];pt(Fe,Z,G),j.add(Fe)}else pt(fe,Z,G),j.add(fe)}),y.pop(),g=null,j},this.compileAsync=function(R,V,Z=null){const j=this.compile(R,V,Z);return new Promise(G=>{function fe(){if(j.forEach(function(Se){Te.get(Se).currentProgram.isReady()&&j.delete(Se)}),j.size===0){G(R);return}setTimeout(fe,10)}se.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let qn=null;function Ai(R){qn&&qn(R)}function Kd(){ys.stop()}function Zd(){ys.start()}const ys=new Og;ys.setAnimationLoop(Ai),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(R){qn=R,J.setAnimationLoop(R),R===null?ys.stop():ys.start()},J.addEventListener("sessionstart",Kd),J.addEventListener("sessionend",Zd),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(V),V=J.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,V,A),g=st.get(R,y.length),g.init(V),y.push(g),Pe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),W.setFromProjectionMatrix(Pe),he=this.localClippingEnabled,ee=ce.init(this.clippingPlanes,he),m=Ee.get(R,v.length),m.init(),v.push(m),J.enabled===!0&&J.isPresenting===!0){const fe=_.xr.getDepthSensingMesh();fe!==null&&su(fe,V,-1/0,_.sortObjects)}su(R,V,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(K,$),k=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,k&&He.addToRenderList(m,R),this.info.render.frame++,ee===!0&&ce.beginShadows();const Z=g.state.shadowsArray;Le.render(Z,R,V),ee===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,G=m.transmissive;if(g.setupLights(),V.isArrayCamera){const fe=V.cameras;if(G.length>0)for(let Se=0,Fe=fe.length;Se<Fe;Se++){const ze=fe[Se];Jd(j,G,R,ze)}k&&He.render(R);for(let Se=0,Fe=fe.length;Se<Fe;Se++){const ze=fe[Se];jd(m,R,ze,ze.viewport)}}else G.length>0&&Jd(j,G,R,V),k&&He.render(R),jd(m,R,V);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(_,R,V),gt.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(g=y[y.length-1],ee===!0&&ce.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function su(R,V,Z,j){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||W.intersectsSprite(R)){j&&Ie.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Pe);const Se=ne.update(R),Fe=R.material;Fe.visible&&m.push(R,Se,Fe,Z,Ie.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||W.intersectsObject(R))){const Se=ne.update(R),Fe=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ie.copy(R.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ie.copy(Se.boundingSphere.center)),Ie.applyMatrix4(R.matrixWorld).applyMatrix4(Pe)),Array.isArray(Fe)){const ze=Se.groups;for(let Ye=0,je=ze.length;Ye<je;Ye++){const Oe=ze[Ye],ct=Fe[Oe.materialIndex];ct&&ct.visible&&m.push(R,Se,ct,Z,Ie.z,Oe)}}else Fe.visible&&m.push(R,Se,Fe,Z,Ie.z,null)}}const fe=R.children;for(let Se=0,Fe=fe.length;Se<Fe;Se++)su(fe[Se],V,Z,j)}function jd(R,V,Z,j){const G=R.opaque,fe=R.transmissive,Se=R.transparent;g.setupLightsView(Z),ee===!0&&ce.setGlobalState(_.clippingPlanes,Z),j&&me.viewport(C.copy(j)),G.length>0&&ja(G,V,Z),fe.length>0&&ja(fe,V,Z),Se.length>0&&ja(Se,V,Z),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Jd(R,V,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[j.id]===void 0&&(g.state.transmissionRenderTarget[j.id]=new pn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?ms:Wn,minFilter:Ln,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const fe=g.state.transmissionRenderTarget[j.id],Se=j.viewport||C;fe.setSize(Se.z,Se.w);const Fe=_.getRenderTarget();_.setRenderTarget(fe),_.getClearColor(U),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),k&&He.render(Z);const ze=_.toneMapping;_.toneMapping=Oi;const Ye=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),g.setupLightsView(j),ee===!0&&ce.setGlobalState(_.clippingPlanes,j),ja(R,Z,j),P.updateMultisampleRenderTarget(fe),P.updateRenderTargetMipmap(fe),se.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Oe=0,ct=V.length;Oe<ct;Oe++){const xt=V[Oe],_t=xt.object,gn=xt.geometry,ft=xt.material,ke=xt.group;if(ft.side===Xt&&_t.layers.test(j.layers)){const Ti=ft.side;ft.side=sn,ft.needsUpdate=!0,Qd(_t,Z,j,gn,ft,ke),ft.side=Ti,ft.needsUpdate=!0,je=!0}}je===!0&&(P.updateMultisampleRenderTarget(fe),P.updateRenderTargetMipmap(fe))}_.setRenderTarget(Fe),_.setClearColor(U,H),Ye!==void 0&&(j.viewport=Ye),_.toneMapping=ze}function ja(R,V,Z){const j=V.isScene===!0?V.overrideMaterial:null;for(let G=0,fe=R.length;G<fe;G++){const Se=R[G],Fe=Se.object,ze=Se.geometry,Ye=j===null?Se.material:j,je=Se.group;Fe.layers.test(Z.layers)&&Qd(Fe,V,Z,ze,Ye,je)}}function Qd(R,V,Z,j,G,fe){R.onBeforeRender(_,V,Z,j,G,fe),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(_,V,Z,j,R,fe),G.transparent===!0&&G.side===Xt&&G.forceSinglePass===!1?(G.side=sn,G.needsUpdate=!0,_.renderBufferDirect(Z,V,j,G,R,fe),G.side=Hn,G.needsUpdate=!0,_.renderBufferDirect(Z,V,j,G,R,fe),G.side=Xt):_.renderBufferDirect(Z,V,j,G,R,fe),R.onAfterRender(_,V,Z,j,G,fe)}function Ja(R,V,Z){V.isScene!==!0&&(V=q);const j=Te.get(R),G=g.state.lights,fe=g.state.shadowsArray,Se=G.state.version,Fe=Ue.getParameters(R,G.state,fe,V,Z),ze=Ue.getProgramCacheKey(Fe);let Ye=j.programs;j.environment=R.isMeshStandardMaterial?V.environment:null,j.fog=V.fog,j.envMap=(R.isMeshStandardMaterial?Y:E).get(R.envMap||j.environment),j.envMapRotation=j.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Ye===void 0&&(R.addEventListener("dispose",Ze),Ye=new Map,j.programs=Ye);let je=Ye.get(ze);if(je!==void 0){if(j.currentProgram===je&&j.lightsStateVersion===Se)return tp(R,Fe),je}else Fe.uniforms=Ue.getUniforms(R),R.onBeforeCompile(Fe,_),je=Ue.acquireProgram(Fe,ze),Ye.set(ze,je),j.uniforms=Fe.uniforms;const Oe=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Oe.clippingPlanes=ce.uniform),tp(R,Fe),j.needsLights=Dv(R),j.lightsStateVersion=Se,j.needsLights&&(Oe.ambientLightColor.value=G.state.ambient,Oe.lightProbe.value=G.state.probe,Oe.directionalLights.value=G.state.directional,Oe.directionalLightShadows.value=G.state.directionalShadow,Oe.spotLights.value=G.state.spot,Oe.spotLightShadows.value=G.state.spotShadow,Oe.rectAreaLights.value=G.state.rectArea,Oe.ltc_1.value=G.state.rectAreaLTC1,Oe.ltc_2.value=G.state.rectAreaLTC2,Oe.pointLights.value=G.state.point,Oe.pointLightShadows.value=G.state.pointShadow,Oe.hemisphereLights.value=G.state.hemi,Oe.directionalShadowMap.value=G.state.directionalShadowMap,Oe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Oe.spotShadowMap.value=G.state.spotShadowMap,Oe.spotLightMatrix.value=G.state.spotLightMatrix,Oe.spotLightMap.value=G.state.spotLightMap,Oe.pointShadowMap.value=G.state.pointShadowMap,Oe.pointShadowMatrix.value=G.state.pointShadowMatrix),j.currentProgram=je,j.uniformsList=null,je}function ep(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=gc.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function tp(R,V){const Z=Te.get(R);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function Pv(R,V,Z,j,G){V.isScene!==!0&&(V=q),P.resetTextureUnits();const fe=V.fog,Se=j.isMeshStandardMaterial?V.environment:null,Fe=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:jt,ze=(j.isMeshStandardMaterial?Y:E).get(j.envMap||Se),Ye=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,je=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Oe=!!Z.morphAttributes.position,ct=!!Z.morphAttributes.normal,xt=!!Z.morphAttributes.color;let _t=Oi;j.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(_t=_.toneMapping);const gn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ft=gn!==void 0?gn.length:0,ke=Te.get(j),Ti=g.state.lights;if(ee===!0&&(he===!0||R!==b)){const Fn=R===b&&j.id===M;ce.setState(j,R,Fn)}let dt=!1;j.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Ti.state.version||ke.outputColorSpace!==Fe||G.isBatchedMesh&&ke.batching===!1||!G.isBatchedMesh&&ke.batching===!0||G.isBatchedMesh&&ke.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&ke.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&ke.instancing===!1||!G.isInstancedMesh&&ke.instancing===!0||G.isSkinnedMesh&&ke.skinning===!1||!G.isSkinnedMesh&&ke.skinning===!0||G.isInstancedMesh&&ke.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ke.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ke.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ke.instancingMorph===!1&&G.morphTexture!==null||ke.envMap!==ze||j.fog===!0&&ke.fog!==fe||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ce.numPlanes||ke.numIntersection!==ce.numIntersection)||ke.vertexAlphas!==Ye||ke.vertexTangents!==je||ke.morphTargets!==Oe||ke.morphNormals!==ct||ke.morphColors!==xt||ke.toneMapping!==_t||ke.morphTargetsCount!==ft)&&(dt=!0):(dt=!0,ke.__version=j.version);let Yn=ke.currentProgram;dt===!0&&(Yn=Ja(j,V,G));let ur=!1,Tn=!1,Mo=!1;const Mt=Yn.getUniforms(),li=ke.uniforms;if(me.useProgram(Yn.program)&&(ur=!0,Tn=!0,Mo=!0),j.id!==M&&(M=j.id,Tn=!0),ur||b!==R){me.buffers.depth.getReversed()?(le.copy(R.projectionMatrix),Dy(le),Ny(le),Mt.setValue(L,"projectionMatrix",le)):Mt.setValue(L,"projectionMatrix",R.projectionMatrix),Mt.setValue(L,"viewMatrix",R.matrixWorldInverse);const Yi=Mt.map.cameraPosition;Yi!==void 0&&Yi.setValue(L,Ne.setFromMatrixPosition(R.matrixWorld)),we.logarithmicDepthBuffer&&Mt.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Mt.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Tn=!0,Mo=!0)}if(G.isSkinnedMesh){Mt.setOptional(L,G,"bindMatrix"),Mt.setOptional(L,G,"bindMatrixInverse");const Fn=G.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),Mt.setValue(L,"boneTexture",Fn.boneTexture,P))}G.isBatchedMesh&&(Mt.setOptional(L,G,"batchingTexture"),Mt.setValue(L,"batchingTexture",G._matricesTexture,P),Mt.setOptional(L,G,"batchingIdTexture"),Mt.setValue(L,"batchingIdTexture",G._indirectTexture,P),Mt.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&Mt.setValue(L,"batchingColorTexture",G._colorsTexture,P));const wo=Z.morphAttributes;if((wo.position!==void 0||wo.normal!==void 0||wo.color!==void 0)&&We.update(G,Z,Yn),(Tn||ke.receiveShadow!==G.receiveShadow)&&(ke.receiveShadow=G.receiveShadow,Mt.setValue(L,"receiveShadow",G.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(li.envMap.value=ze,li.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&V.environment!==null&&(li.envMapIntensity.value=V.environmentIntensity),Tn&&(Mt.setValue(L,"toneMappingExposure",_.toneMappingExposure),ke.needsLights&&Lv(li,Mo),fe&&j.fog===!0&&ye.refreshFogUniforms(li,fe),ye.refreshMaterialUniforms(li,j,F,z,g.state.transmissionRenderTarget[R.id]),gc.upload(L,ep(ke),li,P)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(gc.upload(L,ep(ke),li,P),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Mt.setValue(L,"center",G.center),Mt.setValue(L,"modelViewMatrix",G.modelViewMatrix),Mt.setValue(L,"normalMatrix",G.normalMatrix),Mt.setValue(L,"modelMatrix",G.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Fn=j.uniformsGroups;for(let Yi=0,$i=Fn.length;Yi<$i;Yi++){const np=Fn[Yi];B.update(np,Yn),B.bind(np,Yn)}}return Yn}function Lv(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Dv(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,V,Z){Te.get(R.texture).__webglTexture=V,Te.get(R.depthTexture).__webglTexture=Z;const j=Te.get(R);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Z===void 0,j.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,V){const Z=Te.get(R);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,Z=0){A=R,S=V,w=Z;let j=!0,G=null,fe=!1,Se=!1;if(R){const ze=Te.get(R);if(ze.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(L.FRAMEBUFFER,null),j=!1;else if(ze.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(ze.__hasExternalTextures)P.rebindTextures(R,Te.get(R.texture).__webglTexture,Te.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Oe=R.depthTexture;if(ze.__boundDepthTexture!==Oe){if(Oe!==null&&Te.has(Oe)&&(R.width!==Oe.image.width||R.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}const Ye=R.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Se=!0);const je=Te.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(je[V])?G=je[V][Z]:G=je[V],fe=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?G=Te.get(R).__webglMultisampledFramebuffer:Array.isArray(je)?G=je[Z]:G=je,C.copy(R.viewport),D.copy(R.scissor),N=R.scissorTest}else C.copy(Q).multiplyScalar(F).floor(),D.copy(ue).multiplyScalar(F).floor(),N=ve;if(me.bindFramebuffer(L.FRAMEBUFFER,G)&&j&&me.drawBuffers(R,G),me.viewport(C),me.scissor(D),me.setScissorTest(N),fe){const ze=Te.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+V,ze.__webglTexture,Z)}else if(Se){const ze=Te.get(R.texture),Ye=V||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,ze.__webglTexture,Z||0,Ye)}M=-1},this.readRenderTargetPixels=function(R,V,Z,j,G,fe,Se){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Se!==void 0&&(Fe=Fe[Se]),Fe){me.bindFramebuffer(L.FRAMEBUFFER,Fe);try{const ze=R.texture,Ye=ze.format,je=ze.type;if(!we.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-j&&Z>=0&&Z<=R.height-G&&L.readPixels(V,Z,j,G,Qe.convert(Ye),Qe.convert(je),fe)}finally{const ze=A!==null?Te.get(A).__webglFramebuffer:null;me.bindFramebuffer(L.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(R,V,Z,j,G,fe,Se){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Se!==void 0&&(Fe=Fe[Se]),Fe){const ze=R.texture,Ye=ze.format,je=ze.type;if(!we.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=R.width-j&&Z>=0&&Z<=R.height-G){me.bindFramebuffer(L.FRAMEBUFFER,Fe);const Oe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Oe),L.bufferData(L.PIXEL_PACK_BUFFER,fe.byteLength,L.STREAM_READ),L.readPixels(V,Z,j,G,Qe.convert(Ye),Qe.convert(je),0);const ct=A!==null?Te.get(A).__webglFramebuffer:null;me.bindFramebuffer(L.FRAMEBUFFER,ct);const xt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ly(L,xt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Oe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,fe),L.deleteBuffer(Oe),L.deleteSync(xt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,V=null,Z=0){R.isTexture!==!0&&(Zo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,R=arguments[1]);const j=Math.pow(2,-Z),G=Math.floor(R.image.width*j),fe=Math.floor(R.image.height*j),Se=V!==null?V.x:0,Fe=V!==null?V.y:0;P.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,Z,0,0,Se,Fe,G,fe),me.unbindTexture()},this.copyTextureToTexture=function(R,V,Z=null,j=null,G=0){R.isTexture!==!0&&(Zo("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1],V=arguments[2],G=arguments[3]||0,Z=null);let fe,Se,Fe,ze,Ye,je,Oe,ct,xt;const _t=R.isCompressedTexture?R.mipmaps[G]:R.image;Z!==null?(fe=Z.max.x-Z.min.x,Se=Z.max.y-Z.min.y,Fe=Z.isBox3?Z.max.z-Z.min.z:1,ze=Z.min.x,Ye=Z.min.y,je=Z.isBox3?Z.min.z:0):(fe=_t.width,Se=_t.height,Fe=_t.depth||1,ze=0,Ye=0,je=0),j!==null?(Oe=j.x,ct=j.y,xt=j.z):(Oe=0,ct=0,xt=0);const gn=Qe.convert(V.format),ft=Qe.convert(V.type);let ke;V.isData3DTexture?(P.setTexture3D(V,0),ke=L.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(P.setTexture2DArray(V,0),ke=L.TEXTURE_2D_ARRAY):(P.setTexture2D(V,0),ke=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment);const Ti=L.getParameter(L.UNPACK_ROW_LENGTH),dt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Yn=L.getParameter(L.UNPACK_SKIP_PIXELS),ur=L.getParameter(L.UNPACK_SKIP_ROWS),Tn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,_t.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_t.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ye),L.pixelStorei(L.UNPACK_SKIP_IMAGES,je);const Mo=R.isDataArrayTexture||R.isData3DTexture,Mt=V.isDataArrayTexture||V.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const li=Te.get(R),wo=Te.get(V),Fn=Te.get(li.__renderTarget),Yi=Te.get(wo.__renderTarget);me.bindFramebuffer(L.READ_FRAMEBUFFER,Fn.__webglFramebuffer),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,Yi.__webglFramebuffer);for(let $i=0;$i<Fe;$i++)Mo&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(R).__webglTexture,G,je+$i),R.isDepthTexture?(Mt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(V).__webglTexture,G,xt+$i),L.blitFramebuffer(ze,Ye,fe,Se,Oe,ct,fe,Se,L.DEPTH_BUFFER_BIT,L.NEAREST)):Mt?L.copyTexSubImage3D(ke,G,Oe,ct,xt+$i,ze,Ye,fe,Se):L.copyTexSubImage2D(ke,G,Oe,ct,xt+$i,ze,Ye,fe,Se);me.bindFramebuffer(L.READ_FRAMEBUFFER,null),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Mt?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(ke,G,Oe,ct,xt,fe,Se,Fe,gn,ft,_t.data):V.isCompressedArrayTexture?L.compressedTexSubImage3D(ke,G,Oe,ct,xt,fe,Se,Fe,gn,_t.data):L.texSubImage3D(ke,G,Oe,ct,xt,fe,Se,Fe,gn,ft,_t):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,G,Oe,ct,fe,Se,gn,ft,_t.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,G,Oe,ct,_t.width,_t.height,gn,_t.data):L.texSubImage2D(L.TEXTURE_2D,G,Oe,ct,fe,Se,gn,ft,_t);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ti),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,dt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Yn),L.pixelStorei(L.UNPACK_SKIP_ROWS,ur),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Tn),G===0&&V.generateMipmaps&&L.generateMipmap(ke),me.unbindTexture()},this.copyTextureToTexture3D=function(R,V,Z=null,j=null,G=0){return R.isTexture!==!0&&(Zo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,j=arguments[1]||null,R=arguments[2],V=arguments[3],G=arguments[4]||0),Zo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,V,Z,j,G)},this.initRenderTarget=function(R){Te.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),me.unbindTexture()},this.resetState=function(){S=0,w=0,A=null,me.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}class Ph{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new pe(e),this.density=t}clone(){return new Ph(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Lh{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new pe(e),this.near=t,this.far=n}clone(){return new Lh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Dh extends ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ha{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wa,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const an=new I;class _i{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ke(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array),r=Ke(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ce(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new _i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class gd extends Bt{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ar;const Eo=new I,Tr=new I,Er=new I,Cr=new ie,Co=new ie,qg=new Me,_l=new I,Ro=new I,Ml=new I,Kp=new ie,Du=new ie,Zp=new ie;class Yg extends ot{constructor(e=new gd){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new Ve;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ha(t,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new _i(n,3,0,!1)),Ar.setAttribute("uv",new _i(n,2,3,!1))}this.geometry=Ar,this.material=e,this.center=new ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Tr.setFromMatrixScale(this.matrixWorld),qg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Er.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Tr.multiplyScalar(-Er.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;wl(_l.set(-.5,-.5,0),Er,o,Tr,i,r),wl(Ro.set(.5,-.5,0),Er,o,Tr,i,r),wl(Ml.set(.5,.5,0),Er,o,Tr,i,r),Kp.set(0,0),Du.set(1,0),Zp.set(1,1);let a=e.ray.intersectTriangle(_l,Ro,Ml,!1,Eo);if(a===null&&(wl(Ro.set(-.5,.5,0),Er,o,Tr,i,r),Du.set(0,1),a=e.ray.intersectTriangle(_l,Ml,Ro,!1,Eo),a===null))return;const l=e.ray.origin.distanceTo(Eo);l<e.near||l>e.far||t.push({distance:l,point:Eo.clone(),uv:bn.getInterpolation(Eo,_l,Ro,Ml,Kp,Du,Zp,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function wl(s,e,t,n,i,r){Cr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Co.x=r*Cr.x-i*Cr.y,Co.y=i*Cr.x+r*Cr.y):Co.copy(Cr),s.copy(e),s.x+=Co.x,s.y+=Co.y,s.applyMatrix4(qg)}const bl=new I,jp=new I;class $g extends ot{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);const t=e.levels;for(let n=0,i=t.length;n<i;n++){const r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);const i=this.levels;let r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){const t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){const i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){const t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){bl.setFromMatrixPosition(this.matrixWorld);const i=e.ray.origin.distanceTo(bl);this.getObjectForDistance(i).raycast(e,t)}}update(e){const t=this.levels;if(t.length>1){bl.setFromMatrixPosition(e.matrixWorld),jp.setFromMatrixPosition(this.matrixWorld);const n=bl.distanceTo(jp)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)t[i].object.visible=!1}}toJSON(e){const t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];const n=this.levels;for(let i=0,r=n.length;i<r;i++){const o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}}const Jp=new I,Qp=new qe,e0=new qe,Yb=new I,t0=new Me,Sl=new I,Nu=new kt,n0=new Me,Uu=new mo;class xd extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bf,this.bindMatrix=new Me,this.bindMatrixInverse=new Me,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zt),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sl),this.boundingBox.expandByPoint(Sl)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kt),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sl),this.boundingSphere.expandByPoint(Sl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nu.copy(this.boundingSphere),Nu.applyMatrix4(i),e.ray.intersectsSphere(Nu)!==!1&&(n0.copy(i).invert(),Uu.copy(e.ray).applyMatrix4(n0),!(this.boundingBox!==null&&Uu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Uu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new qe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Qp.fromBufferAttribute(i.attributes.skinIndex,e),e0.fromBufferAttribute(i.attributes.skinWeight,e),Jp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=e0.getComponent(r);if(o!==0){const a=Qp.getComponent(r);t0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Yb.copy(Jp).applyMatrix4(t0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Nh extends ot{constructor(){super(),this.isBone=!0,this.type="Bone"}}class An extends St{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Ot,h=Ot,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const i0=new Me,$b=new Me;class Wa{constructor(e=[],t=[]){this.uuid=Nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Me)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Me;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:$b;i0.multiplyMatrices(a,t[r]),i0.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Wa(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new An(t,e,e,$t,Yt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Nh),this.bones.push(o),this.boneInverses.push(new Me().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class ii extends Ce{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Rr=new Me,s0=new Me,Al=[],r0=new Zt,Kb=new Me,Io=new tt,Po=new kt;class Un extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Kb)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),r0.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(r0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Po.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(Po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Io.geometry=this.geometry,Io.material=this.material,Io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(n),e.ray.intersectsSphere(Po)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Rr),s0.multiplyMatrices(n,Rr),Io.matrixWorld=s0,Io.raycast(e,Al);for(let o=0,a=Al.length;o<a;o++){const l=Al[o];l.instanceId=r,l.object=this,t.push(l)}Al.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new An(new Float32Array(i*this.count),i,this.count,ar,Yt));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}function Fu(s,e){return s-e}function Zb(s,e){return s.z-e.z}function jb(s,e){return e.z-s.z}class Jb{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){const r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});const a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}}const xn=new Me,Qb=new pe(1,1,1),zu=new go,Tl=new Zt,Ts=new kt,Lo=new I,o0=new I,eS=new I,Ou=new Jb,tn=new tt,El=[];function tS(s,e,t=0){const n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){const i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)e.setComponent(r+t,o,s.getComponent(r,o))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function Es(s,e){if(s.constructor!==e.constructor){const t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{const t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}class Kg extends tt{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(e,t,n=t*2,i){super(new Ve,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4),n=new An(t,e,e,$t,Yt);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Uint32Array(e*e),n=new An(t,e,e,Ba,Wi);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Float32Array(e*e*4).fill(1),n=new An(t,e,e,$t,Yt);n.colorSpace=nt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){const t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(const r in e.attributes){const o=e.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),u=new Ce(h,l,c);t.setAttribute(r,u)}if(e.getIndex()!==null){const r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new Ce(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){const t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(const n in t.attributes){if(!e.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zt);const e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;const r=t[n].geometryIndex;this.getMatrixAt(n,xn),this.getBoundingBoxAt(r,Tl).applyMatrix4(xn),e.union(Tl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kt);const e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;const r=t[n].geometryIndex;this.getMatrixAt(n,xn),this.getBoundingSphereAt(r,Ts).applyMatrix4(xn),e.union(Ts)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");const n={visible:!0,active:!0,geometryIndex:e};let i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Fu),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));const r=this._matricesTexture;xn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;const o=this._colorsTexture;return o&&(Qb.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);const i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;const o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Fu),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);const n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(i&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");const l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(const h in n.attributes){const u=t.getAttribute(h),f=n.getAttribute(h);tS(u,f,l);const d=u.itemSize;for(let p=u.count,x=c;p<x;p++){const m=l+p;for(let g=0;g<d;g++)f.setComponent(m,g,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(i){const h=a.indexStart,u=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let f=0;f<o.count;f++)r.setX(h+f,l+o.getX(f));for(let f=o.count,d=u;f<d;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){const t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;const n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){const t=this._instanceInfo;return e>=t.length||t[e].active===!1?this:(t[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this)}optimize(){let e=0,t=0;const n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){const l=i[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){const{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=r.index,p=d.array,x=e-u;for(let m=h;m<h+f;m++)p[m]=p[m]+x;d.array.copyWithin(t,h,h+f),d.addUpdateRange(t,f),c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){const{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(const d in f){const p=f[d],{array:x,itemSize:m}=p;x.copyWithin(e*m,h*m,(h+u)*m),p.addUpdateRange(e*m,u*m)}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;const n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){const r=new Zt,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;o&&(h=o.getX(h)),r.expandByPoint(Lo.fromBufferAttribute(a,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;const n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){const r=new kt;this.getBoundingBoxAt(e,Tl),Tl.getCenter(r.center);const o=n.index,a=n.attributes.position;let l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;o&&(u=o.getX(u)),Lo.fromBufferAttribute(a,u),l=Math.max(l,r.center.distanceToSquared(Lo))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){const n=this._instanceInfo,i=this._matricesTexture,r=this._matricesTexture.image.data;return e>=n.length||n[e].active===!1?this:(t.toArray(r,e*16),i.needsUpdate=!0,this)}getMatrixAt(e,t){const n=this._instanceInfo,i=this._matricesTexture.image.data;return e>=n.length||n[e].active===!1?null:t.fromArray(i,e*16)}setColorAt(e,t){this._colorsTexture===null&&this._initColorsTexture();const n=this._colorsTexture,i=this._colorsTexture.image.data,r=this._instanceInfo;return e>=r.length||r[e].active===!1?this:(t.toArray(i,e*4),n.needsUpdate=!0,this)}getColorAt(e,t){const n=this._colorsTexture.image.data,i=this._instanceInfo;return e>=i.length||i[e].active===!1?null:t.fromArray(n,e*4)}setVisibleAt(e,t){const n=this._instanceInfo;return e>=n.length||n[e].active===!1||n[e].visible===t?this:(n[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){const t=this._instanceInfo;return e>=t.length||t[e].active===!1?!1:t[e].visible}setGeometryIdAt(e,t){const n=this._instanceInfo,i=this._geometryInfo;return e>=n.length||n[e].active===!1||t>=i.length||i[t].active===!1?null:(n[e].geometryIndex=t,this)}getGeometryIdAt(e){const t=this._instanceInfo;return e>=t.length||t[e].active===!1?-1:t[e].geometryIndex}getGeometryRangeAt(e,t={}){if(e<0||e>=this._geometryCount)return null;const n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){const t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Fu);t[t.length-1]===n.length;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);const i=new Int32Array(e),r=new Int32Array(e);Es(this._multiDrawCounts,i),Es(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=e;const o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Es(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Es(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),Es(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){const n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);const r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ve,this._initializeGeometry(r));const o=this.geometry;r.index&&Es(r.index.array,o.index.array);for(const a in r.attributes)Es(r.attributes[a].array,o.attributes[a].array)}raycast(e,t){const n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;tn.material=this.material,tn.geometry.index=o.index,tn.geometry.attributes=o.attributes,tn.geometry.boundingBox===null&&(tn.geometry.boundingBox=new Zt),tn.geometry.boundingSphere===null&&(tn.geometry.boundingSphere=new kt);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;const c=n[a].geometryIndex,h=i[c];tn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,tn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,tn.geometry.boundingBox),this.getBoundingSphereAt(c,tn.geometry.boundingSphere),tn.raycast(e,El);for(let u=0,f=El.length;u<f;u++){const d=El[u];d.object=this,d.batchId=a,t.push(d)}El.length=0}tn.material=null,tn.geometry.index=null,tn.geometry.attributes={},tn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(e,t,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,p=d.image.data;f&&(xn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),zu.setFromProjectionMatrix(xn,e.coordinateSystem));let x=0;if(this.sortObjects){xn.copy(this.matrixWorld).invert(),Lo.setFromMatrixPosition(n.matrixWorld).applyMatrix4(xn),o0.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(xn);for(let v=0,y=l.length;v<y;v++)if(l[v].visible&&l[v].active){const _=l[v].geometryIndex;this.getMatrixAt(v,xn),this.getBoundingSphereAt(_,Ts).applyMatrix4(xn);let T=!1;if(f&&(T=!zu.intersectsSphere(Ts)),!T){const S=u[_],w=eS.subVectors(Ts.center,Lo).dot(o0);Ou.push(S.start,S.count,w,v)}}const m=Ou.list,g=this.customSort;g===null?m.sort(r.transparent?jb:Zb):g.call(this,m,n);for(let v=0,y=m.length;v<y;v++){const _=m[v];c[x]=_.start*a,h[x]=_.count,p[x]=_.index,x++}Ou.reset()}else for(let m=0,g=l.length;m<g;m++)if(l[m].visible&&l[m].active){const v=l[m].geometryIndex;let y=!1;if(f&&(this.getMatrixAt(m,xn),this.getBoundingSphereAt(v,Ts).applyMatrix4(xn),y=!zu.intersectsSphere(Ts)),!y){const _=u[v];c[x]=_.start*a,h[x]=_.count,p[x]=m,x++}}d.needsUpdate=!0,this._multiDrawCount=x,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,r,o){this.onBeforeRender(e,null,i,r,o)}}class on extends Bt{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const rh=new I,oh=new I,a0=new Me,Do=new mo,Cl=new kt,ku=new I,l0=new I;class Xi extends ot{constructor(e=new Ve,t=new on){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)rh.fromBufferAttribute(t,i-1),oh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=rh.distanceTo(oh);e.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(i),Cl.radius+=r,e.ray.intersectsSphere(Cl)===!1)return;a0.copy(i).invert(),Do.copy(e.ray).applyMatrix4(a0);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){const g=h.getX(x),v=h.getX(x+1),y=Rl(this,e,Do,l,g,v);y&&t.push(y)}if(this.isLineLoop){const x=h.getX(p-1),m=h.getX(d),g=Rl(this,e,Do,l,x,m);g&&t.push(g)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){const g=Rl(this,e,Do,l,x,x+1);g&&t.push(g)}if(this.isLineLoop){const x=Rl(this,e,Do,l,p-1,d);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Rl(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(rh.fromBufferAttribute(o,i),oh.fromBufferAttribute(o,r),t.distanceSqToSegment(rh,oh,ku,l0)>n)return;ku.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(ku);if(!(l<e.near||l>e.far))return{distance:l,point:l0.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const c0=new I,h0=new I;class ri extends Xi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)c0.fromBufferAttribute(t,i),h0.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+c0.distanceTo(h0);e.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vd extends Xi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Uh extends Bt{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const u0=new Me,Rf=new mo,Il=new kt,Pl=new I;class Fh extends ot{constructor(e=new Ve,t=new Uh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(i),Il.radius+=r,e.ray.intersectsSphere(Il)===!1)return;u0.copy(i).invert(),Rf.copy(e.ray).applyMatrix4(u0);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){const m=c.getX(p);Pl.fromBufferAttribute(u,m),f0(Pl,m,l,i,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)Pl.fromBufferAttribute(u,p),f0(Pl,p,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function f0(s,e,t,n,i,r,o){const a=Rf.distanceSqToPoint(s);if(a<t){const l=new I;Rf.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class nS extends St{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.minFilter=o!==void 0?o:wt,this.magFilter=r!==void 0?r:wt,this.generateMipmaps=!1;const h=this;function u(){h.needsUpdate=!0,e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class iS extends St{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Ot,this.minFilter=Ot,this.generateMipmaps=!1,this.needsUpdate=!0}}class zh extends St{constructor(e,t,n,i,r,o,a,l,c,h,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class sS extends zh{constructor(e,t,n,i,r,o){super(e,t,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Pn,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class rS extends zh{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Hi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}}class oS extends St{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new ie:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new I,i=[],r=[],o=[],a=new I,l=new Me;for(let d=0;d<=e;d++){const p=d/e;i[d]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Rt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Rt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Oh extends oi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ie){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Zg extends Oh{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function yd(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Ll=new I,Bu=new yd,Vu=new yd,Gu=new yd;class jg extends oi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Ll.subVectors(i[0],i[1]).add(i[0]),c=Ll);const u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Ll.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ll),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Bu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),Vu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),Gu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Bu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Vu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Gu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Bu.calc(l),Vu.calc(l),Gu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function d0(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function aS(s,e){const t=1-s;return t*t*e}function lS(s,e){return 2*(1-s)*s*e}function cS(s,e){return s*s*e}function fa(s,e,t,n){return aS(s,e)+lS(s,t)+cS(s,n)}function hS(s,e){const t=1-s;return t*t*t*e}function uS(s,e){const t=1-s;return 3*t*t*s*e}function fS(s,e){return 3*(1-s)*s*s*e}function dS(s,e){return s*s*s*e}function da(s,e,t,n,i){return hS(s,e)+uS(s,t)+fS(s,n)+dS(s,i)}class _d extends oi{constructor(e=new ie,t=new ie,n=new ie,i=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ie){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(da(e,i.x,r.x,o.x,a.x),da(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Jg extends oi{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(da(e,i.x,r.x,o.x,a.x),da(e,i.y,r.y,o.y,a.y),da(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Md extends oi{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qg extends oi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wd extends oi{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(fa(e,i.x,r.x,o.x),fa(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bd extends oi{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(fa(e,i.x,r.x,o.x),fa(e,i.y,r.y,o.y),fa(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sd extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(d0(a,l.x,c.x,h.x,u.x),d0(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ie().fromArray(i))}return this}}var ah=Object.freeze({__proto__:null,ArcCurve:Zg,CatmullRomCurve3:jg,CubicBezierCurve:_d,CubicBezierCurve3:Jg,EllipseCurve:Oh,LineCurve:Md,LineCurve3:Qg,QuadraticBezierCurve:wd,QuadraticBezierCurve3:bd,SplineCurve:Sd});class ex extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ah[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new ah[i.type]().fromJSON(i))}return this}}class Aa extends ex{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Md(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new wd(this.currentPoint.clone(),new ie(e,t),new ie(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new _d(this.currentPoint.clone(),new ie(e,t),new ie(n,i),new ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Sd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new Oh(e,t,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Xa extends Ve{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Rt(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/t,u=new I,f=new ie,d=new I,p=new I,x=new I;let m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=t;v++){const y=n+v*h*i,_=Math.sin(y),T=Math.cos(y);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*_,u.y=e[S].y,u.z=e[S].x*T,o.push(u.x,u.y,u.z),f.x=v/t,f.y=S/(e.length-1),a.push(f.x,f.y);const w=l[3*S+0]*_,A=l[3*S+1],M=l[3*S+0]*T;c.push(w,A,M)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){const _=y+v*e.length,T=_,S=_+e.length,w=_+e.length+1,A=_+1;r.push(T,S,A),r.push(w,A,S)}this.setIndex(r),this.setAttribute("position",new Re(o,3)),this.setAttribute("uv",new Re(a,2)),this.setAttribute("normal",new Re(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xa(e.points,e.segments,e.phiStart,e.phiLength)}}class kh extends Xa{constructor(e=1,t=1,n=4,i=8){const r=new Aa;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new kh(e.radius,e.length,e.capSegments,e.radialSegments)}}class Bh extends Ve{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new I,h=new ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(a,3)),this.setAttribute("uv",new Re(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Si extends Ve{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const x=[],m=n/2;let g=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(f,3)),this.setAttribute("uv",new Re(d,2));function v(){const _=new I,T=new I;let S=0;const w=(t-e)/n;for(let A=0;A<=r;A++){const M=[],b=A/r,C=b*(t-e)+e;for(let D=0;D<=i;D++){const N=D/i,U=N*l+a,H=Math.sin(U),O=Math.cos(U);T.x=C*H,T.y=-b*n+m,T.z=C*O,u.push(T.x,T.y,T.z),_.set(H,w,O).normalize(),f.push(_.x,_.y,_.z),d.push(N,1-b),M.push(p++)}x.push(M)}for(let A=0;A<i;A++)for(let M=0;M<r;M++){const b=x[M][A],C=x[M+1][A],D=x[M+1][A+1],N=x[M][A+1];(e>0||M!==0)&&(h.push(b,C,N),S+=3),(t>0||M!==r-1)&&(h.push(C,D,N),S+=3)}c.addGroup(g,S,0),g+=S}function y(_){const T=p,S=new ie,w=new I;let A=0;const M=_===!0?e:t,b=_===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),p++;const C=p;for(let D=0;D<=i;D++){const U=D/i*l+a,H=Math.cos(U),O=Math.sin(U);w.x=M*O,w.y=m*b,w.z=M*H,u.push(w.x,w.y,w.z),f.push(0,b,0),S.x=H*.5+.5,S.y=O*.5*b+.5,d.push(S.x,S.y),p++}for(let D=0;D<i;D++){const N=T+D,U=C+D;_===!0?h.push(U,U+1,N):h.push(U+1,U,N),A+=3}c.addGroup(g,A,_===!0?1:2),g+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Si(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qa extends Si{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new qa(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xs extends Ve{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new I,_=new I,T=new I;for(let S=0;S<t.length;S+=3)d(t[S+0],y),d(t[S+1],_),d(t[S+2],T),l(y,_,T,v)}function l(v,y,_,T){const S=T+1,w=[];for(let A=0;A<=S;A++){w[A]=[];const M=v.clone().lerp(_,A/S),b=y.clone().lerp(_,A/S),C=S-A;for(let D=0;D<=C;D++)D===0&&A===S?w[A][D]=M:w[A][D]=M.clone().lerp(b,D/C)}for(let A=0;A<S;A++)for(let M=0;M<2*(S-A)-1;M++){const b=Math.floor(M/2);M%2===0?(f(w[A][b+1]),f(w[A+1][b]),f(w[A][b])):(f(w[A][b+1]),f(w[A+1][b+1]),f(w[A+1][b]))}}function c(v){const y=new I;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){const v=new I;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const _=m(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;o.push(_,1-T)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){const y=o[v+0],_=o[v+2],T=o[v+4],S=Math.max(y,_,T),w=Math.min(y,_,T);S>.9&&w<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){const _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function p(){const v=new I,y=new I,_=new I,T=new I,S=new ie,w=new ie,A=new ie;for(let M=0,b=0;M<r.length;M+=9,b+=6){v.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),S.set(o[b+0],o[b+1]),w.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),T.copy(v).add(y).add(_).divideScalar(3);const C=m(T);x(S,b+0,v,C),x(w,b+2,y,C),x(A,b+4,_,C)}}function x(v,y,_,T){T<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xs(e.vertices,e.indices,e.radius,e.details)}}class Vh extends xs{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Vh(e.radius,e.detail)}}const Dl=new I,Nl=new I,Hu=new I,Ul=new bn;class tx extends Ve{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const i=Math.pow(10,4),r=Math.cos(Zs*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);const{a:x,b:m,c:g}=Ul;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),Ul.getNormal(Hu),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){const y=(v+1)%3,_=u[v],T=u[y],S=Ul[h[v]],w=Ul[h[y]],A=`${_}_${T}`,M=`${T}_${_}`;M in f&&f[M]?(Hu.dot(f[M].normal)<=r&&(d.push(S.x,S.y,S.z),d.push(w.x,w.y,w.z)),f[M]=null):A in f||(f[A]={index0:c[v],index1:c[y],normal:Hu.clone()})}}for(const p in f)if(f[p]){const{index0:x,index1:m}=f[p];Dl.fromBufferAttribute(a,x),Nl.fromBufferAttribute(a,m),d.push(Dl.x,Dl.y,Dl.z),d.push(Nl.x,Nl.y,Nl.z)}this.setAttribute("position",new Re(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class js extends Aa{constructor(e){super(e),this.uuid=Nn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Aa().fromJSON(i))}return this}}const pS={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=nx(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=yS(s,e,r,t)),s.length>80*t){a=c=s[0],l=h=s[1];for(let p=t;p<i;p+=t)u=s[p],f=s[p+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Ta(r,o,t,a,l,d,0),o}};function nx(s,e,t,n,i){let r,o;if(i===IS(s,e,t,n)>0)for(r=e;r<t;r+=n)o=p0(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=p0(r,s[r],s[r+1],o);return o&&Gh(o,o.next)&&(Ca(o),o=o.next),o}function nr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Gh(t,t.next)||At(t.prev,t,t.next)===0)){if(Ca(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ta(s,e,t,n,i,r,o){if(!s)return;!o&&r&&SS(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?gS(s,n,i,r):mS(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),Ca(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=xS(nr(s),e,t),Ta(s,e,t,n,i,r,2)):o===2&&vS(s,e,t,n,i,r):Ta(nr(s),e,t,n,i,r,1);break}}}function mS(s){const e=s.prev,t=s,n=s.next;if(At(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=i>r?i>o?i:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c;let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Wr(i,a,r,l,o,c,p.x,p.y)&&At(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function gS(s,e,t,n){const i=s.prev,r=s,o=s.next;if(At(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,p=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,g=If(d,p,e,t,n),v=If(x,m,e,t,n);let y=s.prevZ,_=s.nextZ;for(;y&&y.z>=g&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Wr(a,h,l,u,c,f,y.x,y.y)&&At(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&Wr(a,h,l,u,c,f,_.x,_.y)&&At(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Wr(a,h,l,u,c,f,y.x,y.y)&&At(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&Wr(a,h,l,u,c,f,_.x,_.y)&&At(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function xS(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Gh(i,r)&&ix(i,n,n.next,r)&&Ea(i,r)&&Ea(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ca(n),Ca(n.next),n=s=r),n=n.next}while(n!==s);return nr(n)}function vS(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ES(o,a)){let l=sx(o,a);o=nr(o,o.next),l=nr(l,l.next),Ta(o,e,t,n,i,r,0),Ta(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function yS(s,e,t,n){const i=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=nx(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(TS(c));for(i.sort(_S),r=0;r<i.length;r++)t=MS(i[r],t);return t}function _S(s,e){return s.x-e.x}function MS(s,e){const t=wS(s,e);if(!t)return e;const n=sx(t,s);return nr(n,n.next),nr(t,t.next)}function wS(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,i=t.x<t.next.x?t:t.next,f===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&Wr(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Ea(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&bS(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function bS(s,e){return At(s.prev,s,e.prev)<0&&At(e.next,s,s.next)<0}function SS(s,e,t,n){let i=s;do i.z===0&&(i.z=If(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,AS(i)}function AS(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function If(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function TS(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Wr(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function ES(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!CS(s,e)&&(Ea(s,e)&&Ea(e,s)&&RS(s,e)&&(At(s.prev,s,e.prev)||At(s,e.prev,e))||Gh(s,e)&&At(s.prev,s,s.next)>0&&At(e.prev,e,e.next)>0)}function At(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Gh(s,e){return s.x===e.x&&s.y===e.y}function ix(s,e,t,n){const i=zl(At(s,e,t)),r=zl(At(s,e,n)),o=zl(At(t,n,s)),a=zl(At(t,n,e));return!!(i!==r&&o!==a||i===0&&Fl(s,t,e)||r===0&&Fl(s,n,e)||o===0&&Fl(t,s,n)||a===0&&Fl(t,e,n))}function Fl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function zl(s){return s>0?1:s<0?-1:0}function CS(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&ix(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ea(s,e){return At(s.prev,s,s.next)<0?At(s,e,s.next)>=0&&At(s,s.prev,e)>=0:At(s,e,s.prev)<0||At(s,s.next,e)<0}function RS(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function sx(s,e){const t=new Pf(s.i,s.x,s.y),n=new Pf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function p0(s,e,t,n){const i=new Pf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ca(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Pf(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function IS(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class xi{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return xi.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];m0(e),g0(n,e);let o=e.length;t.forEach(m0);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,g0(n,t[l]);const a=pS.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function m0(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function g0(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Hh extends Ve{constructor(e=new js([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new Re(i,3)),this.setAttribute("uv",new Re(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:PS;let y,_=!1,T,S,w,A;g&&(y=g.getSpacedPoints(h),_=!0,f=!1,T=g.computeFrenetFrames(h,!1),S=new I,w=new I,A=new I),f||(m=0,d=0,p=0,x=0);const M=a.extractPoints(c);let b=M.shape;const C=M.holes;if(!xi.isClockWise(b)){b=b.reverse();for(let k=0,X=C.length;k<X;k++){const L=C[k];xi.isClockWise(L)&&(C[k]=L.reverse())}}const N=xi.triangulateShape(b,C),U=b;for(let k=0,X=C.length;k<X;k++){const L=C[k];b=b.concat(L)}function H(k,X,L){return X||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(X,L)}const O=b.length,z=N.length;function F(k,X,L){let de,se,we;const me=k.x-X.x,Ge=k.y-X.y,Te=L.x-k.x,P=L.y-k.y,E=me*me+Ge*Ge,Y=me*P-Ge*Te;if(Math.abs(Y)>Number.EPSILON){const te=Math.sqrt(E),ae=Math.sqrt(Te*Te+P*P),ne=X.x-Ge/te,Ue=X.y+me/te,ye=L.x-P/ae,Ee=L.y+Te/ae,st=((ye-ne)*P-(Ee-Ue)*Te)/(me*P-Ge*Te);de=ne+me*st-k.x,se=Ue+Ge*st-k.y;const ce=de*de+se*se;if(ce<=2)return new ie(de,se);we=Math.sqrt(ce/2)}else{let te=!1;me>Number.EPSILON?Te>Number.EPSILON&&(te=!0):me<-Number.EPSILON?Te<-Number.EPSILON&&(te=!0):Math.sign(Ge)===Math.sign(P)&&(te=!0),te?(de=-Ge,se=me,we=Math.sqrt(E)):(de=me,se=Ge,we=Math.sqrt(E/2))}return new ie(de/we,se/we)}const K=[];for(let k=0,X=U.length,L=X-1,de=k+1;k<X;k++,L++,de++)L===X&&(L=0),de===X&&(de=0),K[k]=F(U[k],U[L],U[de]);const $=[];let Q,ue=K.concat();for(let k=0,X=C.length;k<X;k++){const L=C[k];Q=[];for(let de=0,se=L.length,we=se-1,me=de+1;de<se;de++,we++,me++)we===se&&(we=0),me===se&&(me=0),Q[de]=F(L[de],L[we],L[me]);$.push(Q),ue=ue.concat(Q)}for(let k=0;k<m;k++){const X=k/m,L=d*Math.cos(X*Math.PI/2),de=p*Math.sin(X*Math.PI/2)+x;for(let se=0,we=U.length;se<we;se++){const me=H(U[se],K[se],de);le(me.x,me.y,-L)}for(let se=0,we=C.length;se<we;se++){const me=C[se];Q=$[se];for(let Ge=0,Te=me.length;Ge<Te;Ge++){const P=H(me[Ge],Q[Ge],de);le(P.x,P.y,-L)}}}const ve=p+x;for(let k=0;k<O;k++){const X=f?H(b[k],ue[k],ve):b[k];_?(w.copy(T.normals[0]).multiplyScalar(X.x),S.copy(T.binormals[0]).multiplyScalar(X.y),A.copy(y[0]).add(w).add(S),le(A.x,A.y,A.z)):le(X.x,X.y,0)}for(let k=1;k<=h;k++)for(let X=0;X<O;X++){const L=f?H(b[X],ue[X],ve):b[X];_?(w.copy(T.normals[k]).multiplyScalar(L.x),S.copy(T.binormals[k]).multiplyScalar(L.y),A.copy(y[k]).add(w).add(S),le(A.x,A.y,A.z)):le(L.x,L.y,u/h*k)}for(let k=m-1;k>=0;k--){const X=k/m,L=d*Math.cos(X*Math.PI/2),de=p*Math.sin(X*Math.PI/2)+x;for(let se=0,we=U.length;se<we;se++){const me=H(U[se],K[se],de);le(me.x,me.y,u+L)}for(let se=0,we=C.length;se<we;se++){const me=C[se];Q=$[se];for(let Ge=0,Te=me.length;Ge<Te;Ge++){const P=H(me[Ge],Q[Ge],de);_?le(P.x,P.y+y[h-1].y,y[h-1].x+L):le(P.x,P.y,u+L)}}}W(),ee();function W(){const k=i.length/3;if(f){let X=0,L=O*X;for(let de=0;de<z;de++){const se=N[de];Pe(se[2]+L,se[1]+L,se[0]+L)}X=h+m*2,L=O*X;for(let de=0;de<z;de++){const se=N[de];Pe(se[0]+L,se[1]+L,se[2]+L)}}else{for(let X=0;X<z;X++){const L=N[X];Pe(L[2],L[1],L[0])}for(let X=0;X<z;X++){const L=N[X];Pe(L[0]+O*h,L[1]+O*h,L[2]+O*h)}}n.addGroup(k,i.length/3-k,0)}function ee(){const k=i.length/3;let X=0;he(U,X),X+=U.length;for(let L=0,de=C.length;L<de;L++){const se=C[L];he(se,X),X+=se.length}n.addGroup(k,i.length/3-k,1)}function he(k,X){let L=k.length;for(;--L>=0;){const de=L;let se=L-1;se<0&&(se=k.length-1);for(let we=0,me=h+m*2;we<me;we++){const Ge=O*we,Te=O*(we+1),P=X+de+Ge,E=X+se+Ge,Y=X+se+Te,te=X+de+Te;Ne(P,E,Y,te)}}}function le(k,X,L){l.push(k),l.push(X),l.push(L)}function Pe(k,X,L){Ie(k),Ie(X),Ie(L);const de=i.length/3,se=v.generateTopUV(n,i,de-3,de-2,de-1);q(se[0]),q(se[1]),q(se[2])}function Ne(k,X,L,de){Ie(k),Ie(X),Ie(de),Ie(X),Ie(L),Ie(de);const se=i.length/3,we=v.generateSideWallUV(n,i,se-6,se-3,se-2,se-1);q(we[0]),q(we[1]),q(we[3]),q(we[1]),q(we[2]),q(we[3])}function Ie(k){i.push(l[k*3+0]),i.push(l[k*3+1]),i.push(l[k*3+2])}function q(k){r.push(k.x),r.push(k.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return LS(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ah[i.type]().fromJSON(i)),new Hh(n,e.options)}}const PS={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ie(r,o),new ie(a,l),new ie(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],p=e[i*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ie(o,1-l),new ie(c,1-u),new ie(f,1-p),new ie(x,1-g)]:[new ie(a,1-l),new ie(h,1-u),new ie(d,1-p),new ie(m,1-g)]}};function LS(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class yo extends xs{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new yo(e.radius,e.detail)}}class Ya extends xs{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ya(e.radius,e.detail)}}class Wh extends Ve{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=e;const f=(t-e)/i,d=new I,p=new ie;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const g=r+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<i;x++){const m=x*(n+1);for(let g=0;g<n;g++){const v=g+m,y=v,_=v+n+1,T=v+n+2,S=v+1;a.push(y,_,S),a.push(_,T,S)}}this.setIndex(a),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Xh extends Ve{constructor(e=new js([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Re(i,3)),this.setAttribute("normal",new Re(r,3)),this.setAttribute("uv",new Re(o,2));function c(h){const u=i.length/3,f=h.extractPoints(t);let d=f.shape;const p=f.holes;xi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){const v=p[m];xi.isClockWise(v)===!0&&(p[m]=v.reverse())}const x=xi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){const v=p[m];d=d.concat(v)}for(let m=0,g=d.length;m<g;m++){const v=d[m];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){const v=x[m],y=v[0]+u,_=v[1]+u,T=v[2]+u;n.push(y,_,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return DS(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const o=t[e.shapes[i]];n.push(o)}return new Xh(n,e.curveSegments)}}function DS(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class ds extends Ve{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new I,f=new I,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){const v=[],y=g/n;let _=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){const S=T/t;u.x=-e*Math.cos(i+S*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(i+S*r)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(S+_,1-y),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){const y=h[g][v+1],_=h[g][v],T=h[g+1][v],S=h[g+1][v+1];(g!==0||o>0)&&d.push(y,_,S),(g!==n-1||l<Math.PI)&&d.push(_,T,S)}this.setIndex(d),this.setAttribute("position",new Re(p,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ds(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class qh extends xs{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new qh(e.radius,e.detail)}}class Yh extends Ve{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){const x=p/i*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){const x=(i+1)*d+p-1,m=(i+1)*(d-1)+p-1,g=(i+1)*(d-1)+p,v=(i+1)*d+p;o.push(x,m,v),o.push(m,g,v)}this.setIndex(o),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class $h extends Ve{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);const a=[],l=[],c=[],h=[],u=new I,f=new I,d=new I,p=new I,x=new I,m=new I,g=new I;for(let y=0;y<=n;++y){const _=y/n*r*Math.PI*2;v(_,r,o,e,d),v(_+.01,r,o,e,p),m.subVectors(p,d),g.addVectors(p,d),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let T=0;T<=i;++T){const S=T/i*Math.PI*2,w=-t*Math.cos(S),A=t*Math.sin(S);u.x=d.x+(w*g.x+A*x.x),u.y=d.y+(w*g.y+A*x.y),u.z=d.z+(w*g.z+A*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(y/n),h.push(T/i)}}for(let y=1;y<=n;y++)for(let _=1;_<=i;_++){const T=(i+1)*(y-1)+(_-1),S=(i+1)*y+(_-1),w=(i+1)*y+_,A=(i+1)*(y-1)+_;a.push(T,S,A),a.push(S,w,A)}this.setIndex(a),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2));function v(y,_,T,S,w){const A=Math.cos(y),M=Math.sin(y),b=T/_*y,C=Math.cos(b);w.x=S*(2+C)*.5*A,w.y=S*(2+C)*M*.5,w.z=S*Math.sin(b)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $h(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class Kh extends Ve{constructor(e=new bd(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,l=new I,c=new ie;let h=new I;const u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(f,3)),this.setAttribute("uv",new Re(d,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),v(),g()}function m(y){h=e.getPointAt(y/t,h);const _=o.normals[y],T=o.binormals[y];for(let S=0;S<=i;S++){const w=S/i*Math.PI*2,A=Math.sin(w),M=-Math.cos(w);l.x=M*_.x+A*T.x,l.y=M*_.y+A*T.y,l.z=M*_.z+A*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=t;y++)for(let _=1;_<=i;_++){const T=(i+1)*(y-1)+(_-1),S=(i+1)*y+(_-1),w=(i+1)*y+_,A=(i+1)*(y-1)+_;p.push(T,S,A),p.push(S,w,A)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=i;_++)c.x=y/t,c.y=_/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Kh(new ah[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class rx extends Ve{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,i=new I,r=new I;if(e.index!==null){const o=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){const u=l[c],f=u.start,d=u.count;for(let p=f,x=f+d;p<x;p+=3)for(let m=0;m<3;m++){const g=a.getX(p+m),v=a.getX(p+(m+1)%3);i.fromBufferAttribute(o,g),r.fromBufferAttribute(o,v),x0(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){const h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),x0(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Re(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function x0(s,e,t){const n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var v0=Object.freeze({__proto__:null,BoxGeometry:wi,CapsuleGeometry:kh,CircleGeometry:Bh,ConeGeometry:qa,CylinderGeometry:Si,DodecahedronGeometry:Vh,EdgesGeometry:tx,ExtrudeGeometry:Hh,IcosahedronGeometry:yo,LatheGeometry:Xa,OctahedronGeometry:Ya,PlaneGeometry:bi,PolyhedronGeometry:xs,RingGeometry:Wh,ShapeGeometry:Xh,SphereGeometry:ds,TetrahedronGeometry:qh,TorusGeometry:Yh,TorusKnotGeometry:$h,TubeGeometry:Kh,WireframeGeometry:rx});class ox extends Bt{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new pe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class ax extends yt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class $a extends Bt{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gs,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xn extends $a{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class lx extends Bt{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new pe(16777215),this.specular=new pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gs,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class cx extends Bt{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new pe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gs,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class hx extends Bt{static get type(){return"MeshNormalMaterial"}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gs,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class ux extends Bt{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gs,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fx extends Bt{static get type(){return"MeshMatcapMaterial"}constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.color=new pe(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gs,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dx extends on{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}function Ws(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function px(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function mx(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Lf(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Ad(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function NS(s,e,t,n,i=30){const r=s.clone();r.name=e;const o=[];for(let l=0;l<r.tracks.length;++l){const c=r.tracks[l],h=c.getValueSize(),u=[],f=[];for(let d=0;d<c.times.length;++d){const p=c.times[d]*i;if(!(p<t||p>=n)){u.push(c.times[d]);for(let x=0;x<h;++x)f.push(c.values[d*h+x])}}u.length!==0&&(c.times=Ws(u,c.times.constructor),c.values=Ws(f,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function US(s,e=0,t=s,n=30){n<=0&&(n=30);const i=t.tracks.length,r=e/n;for(let o=0;o<i;++o){const a=t.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;const c=s.tracks.find(function(g){return g.name===a.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0;const u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0;const d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);const p=a.times.length-1;let x;if(r<=a.times[0]){const g=h,v=u-h;x=a.values.slice(g,v)}else if(r>=a.times[p]){const g=p*u+h,v=g+u-h;x=a.values.slice(g,v)}else{const g=a.createInterpolant(),v=h,y=u-h;g.evaluate(r),x=g.resultBuffer.slice(v,y)}l==="quaternion"&&new vt().fromArray(x).normalize().conjugate().toArray(x);const m=c.times.length;for(let g=0;g<m;++g){const v=g*d+f;if(l==="quaternion")vt.multiplyQuaternionsFlat(c.values,v,x,0,c.values,v);else{const y=d-f*2;for(let _=0;_<y;++_)c.values[v+_]-=x[_]}}}return s.blendMode=ad,s}const FS={convertArray:Ws,isTypedArray:px,getKeyframeOrder:mx,sortedArray:Lf,flattenJSON:Ad,subclip:NS,makeClipAdditive:US};class _o{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class gx extends _o{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vs,endingEnd:Vs}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gs:r=e,a=2*t-n;break;case Ma:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gs:o=e,l=2*n-t;break;case Ma:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,y=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+v*o[c+T]+y*o[l+T]+_*o[u+T];return r}}class Td extends _o{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}}class xx extends _o{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ai{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ws(t,this.TimeBufferType),this.values=Ws(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ws(e.times,Array),values:Ws(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case oo:t=this.InterpolantFactoryMethodDiscrete;break;case ao:t=this.InterpolantFactoryMethodLinear;break;case mc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return ao;case this.InterpolantFactoryMethodSmooth:return mc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&px(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===mc,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=ao;class cr extends ai{constructor(e,t,n){super(e,t,n)}}cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=oo;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ed extends ai{}Ed.prototype.ValueTypeName="color";class ir extends ai{}ir.prototype.ValueTypeName="number";class vx extends _o{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)vt.slerpFlat(r,0,o,c-a,o,c,l);return r}}class sr extends ai{InterpolantFactoryMethodLinear(e){return new vx(this.times,this.values,this.getValueSize(),e)}}sr.prototype.ValueTypeName="quaternion";sr.prototype.InterpolantFactoryMethodSmooth=void 0;class hr extends ai{constructor(e,t,n){super(e,t,n)}}hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=oo;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;class rr extends ai{}rr.prototype.ValueTypeName="vector";class uo{constructor(e="",t=-1,n=[],i=Ah){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Nn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(OS(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ai.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=mx(l);l=Lf(l,1,h),c=Lf(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ir(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,p,x){if(d.length!==0){const m=[],g=[];Ad(d,m,g,p),m.length!==0&&x.push(new u(f,m,g))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let x=0;x<f[p].morphTargets.length;x++)d[f[p].morphTargets[x]]=-1;for(const x in d){const m=[],g=[];for(let v=0;v!==f[p].morphTargets.length;++v){const y=f[p];m.push(y.time),g.push(y.morphTarget===x?1:0)}i.push(new ir(".morphTargetInfluence["+x+"]",m,g))}l=d.length*o}else{const d=".bones["+t[u].name+"]";n(rr,d+".position",f,"pos",i),n(sr,d+".quaternion",f,"rot",i),n(rr,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function zS(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ir;case"vector":case"vector2":case"vector3":case"vector4":return rr;case"color":return Ed;case"quaternion":return sr;case"bool":case"boolean":return cr;case"string":return hr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function OS(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=zS(s.type);if(s.times===void 0){const t=[],n=[];Ad(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const zi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Cd{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}}const yx=new Cd;class mn{constructor(e){this.manager=e!==void 0?e:yx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}mn.DEFAULT_MATERIAL_NAME="__DEFAULT";const Li={};class kS extends Error{constructor(e,t){super(e),this.response=t}}class si extends mn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=zi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:n,onError:i});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Li[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let x=0;const m=new ReadableStream({start(g){v();function v(){u.read().then(({done:y,value:_})=>{if(y)g.close();else{x+=_.byteLength;const T=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let S=0,w=h.length;S<w;S++){const A=h[S];A.onProgress&&A.onProgress(T)}g.enqueue(_),v()}},y=>{g.error(y)})}}});return new Response(m)}else throw new kS(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{zi.add(e,c);const h=Li[e];delete Li[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=Li[e];if(h===void 0)throw this.manager.itemError(e),c;delete Li[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class BS extends mn{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new si(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){const t=[];for(let n=0;n<e.length;n++){const i=uo.parse(e[n]);t.push(i)}return t}}class VS extends mn{constructor(e){super(e)}load(e,t,n,i){const r=this,o=[],a=new zh,l=new si(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(e[u],function(f){const d=r.parse(f,!0);o[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(a.minFilter=wt),a.image=o,a.format=d.format,a.needsUpdate=!0,t&&t(a))},n,i)}if(Array.isArray(e))for(let u=0,f=e.length;u<f;++u)h(u);else l.load(e,function(u){const f=r.parse(u,!0);if(f.isCubemap){const d=f.mipmaps.length/f.mipmapCount;for(let p=0;p<d;p++){o[p]={mipmaps:[]};for(let x=0;x<f.mipmapCount;x++)o[p].mipmaps.push(f.mipmaps[p*f.mipmapCount+x]),o[p].format=f.format,o[p].width=f.width,o[p].height=f.height}a.image=o}else a.image.width=f.width,a.image.height=f.height,a.mipmaps=f.mipmaps;f.mipmapCount===1&&(a.minFilter=wt),a.format=f.format,a.needsUpdate=!0,t&&t(a)},n,i);return a}}class Ra extends mn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=zi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Sa("img");function l(){h(),zi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class GS extends mn{constructor(e){super(e)}load(e,t,n,i){const r=new Ga;r.colorSpace=zt;const o=new Ra(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(e[c],function(h){r.images[c]=h,a++,a===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}}class HS extends mn{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new An,a=new si(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:Pn,o.wrapT=c.wrapT!==void 0?c.wrapT:Pn,o.magFilter=c.magFilter!==void 0?c.magFilter:wt,o.minFilter=c.minFilter!==void 0?c.minFilter:wt,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=Ln),c.mipmapCount===1&&(o.minFilter=wt),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,i),o}}class Rd extends mn{constructor(e){super(e)}load(e,t,n,i){const r=new St,o=new Ra(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class vs extends ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class _x extends vs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Wu=new Me,y0=new I,_0=new I;class Id{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new go,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;y0.setFromMatrixPosition(e.matrixWorld),t.position.copy(y0),_0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_0),t.updateMatrixWorld(),Wu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class WS extends Id{constructor(){super(new Lt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=lo*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Pd extends vs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new WS}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const M0=new Me,No=new I,Xu=new I;class XS extends Id{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new qe(2,1,1,1),new qe(0,1,1,1),new qe(3,1,1,1),new qe(1,1,1,1),new qe(3,0,1,1),new qe(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),No.setFromMatrixPosition(e.matrixWorld),n.position.copy(No),Xu.copy(n.position),Xu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xu),n.updateMatrixWorld(),i.makeTranslation(-No.x,-No.y,-No.z),M0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(M0)}}class Ld extends vs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new XS}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class qS extends Id{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dd extends vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.shadow=new qS}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Mx extends vs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class wx extends vs{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}class bx{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new I)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){const n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*r),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*r)),t.addScaledVector(o[6],.315392*(3*r*r-1)),t.addScaledVector(o[7],1.092548*(n*r)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){const n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*r),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*r),t.addScaledVector(o[6],.743125*r*r-.247708),t.addScaledVector(o[7],2*.429043*n*r),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){const n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}}class Sx extends vs{constructor(e=new bx,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){const t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}}class Zh extends mn{constructor(e){super(e),this.textures={}}load(e,t,n,i){const r=this,o=new si(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){const t=this.textures;function n(r){return t[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),t[r]}const i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new pe().setHex(o.value);break;case"v2":i.uniforms[r].value=new ie().fromArray(o.value);break;case"v3":i.uniforms[r].value=new I().fromArray(o.value);break;case"v4":i.uniforms[r].value=new qe().fromArray(o.value);break;case"m3":i.uniforms[r].value=new $e().fromArray(o.value);break;case"m4":i.uniforms[r].value=new Me().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)i.extensions[r]=e.extensions[r];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new ie().fromArray(r)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return Zh.createMaterialFromType(e)}static createMaterialFromType(e){const t={ShadowMaterial:ox,SpriteMaterial:gd,RawShaderMaterial:ax,ShaderMaterial:yt,PointsMaterial:Uh,MeshPhysicalMaterial:Xn,MeshStandardMaterial:$a,MeshPhongMaterial:lx,MeshToonMaterial:cx,MeshNormalMaterial:hx,MeshLambertMaterial:ux,MeshDepthMaterial:pd,MeshDistanceMaterial:md,MeshBasicMaterial:Kt,MeshMatcapMaterial:fx,LineDashedMaterial:dx,LineBasicMaterial:on,Material:Bt};return new t[e]}}class us{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class jh extends Ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Ax extends mn{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new si(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){const t={},n={};function i(d,p){if(t[p]!==void 0)return t[p];const m=d.interleavedBuffers[p],g=r(d,m.buffer),v=Gr(m.type,g),y=new Ha(v,m.stride);return y.uuid=m.uuid,t[p]=y,y}function r(d,p){if(n[p]!==void 0)return n[p];const m=d.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}const o=e.isInstancedBufferGeometry?new jh:new Ve,a=e.data.index;if(a!==void 0){const d=Gr(a.type,a.array);o.setIndex(new Ce(d,1))}const l=e.data.attributes;for(const d in l){const p=l[d];let x;if(p.isInterleavedBufferAttribute){const m=i(e.data,p.data);x=new _i(m,p.itemSize,p.offset,p.normalized)}else{const m=Gr(p.type,p.array),g=p.isInstancedBufferAttribute?ii:Ce;x=new g(m,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),o.setAttribute(d,x)}const c=e.data.morphAttributes;if(c)for(const d in c){const p=c[d],x=[];for(let m=0,g=p.length;m<g;m++){const v=p[m];let y;if(v.isInterleavedBufferAttribute){const _=i(e.data,v.data);y=new _i(_,v.itemSize,v.offset,v.normalized)}else{const _=Gr(v.type,v.array);y=new Ce(_,v.itemSize,v.normalized)}v.name!==void 0&&(y.name=v.name),x.push(y)}o.morphAttributes[d]=x}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);const u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let d=0,p=u.length;d!==p;++d){const x=u[d];o.addGroup(x.start,x.count,x.materialIndex)}const f=e.data.boundingSphere;if(f!==void 0){const d=new I;f.center!==void 0&&d.fromArray(f.center),o.boundingSphere=new kt(d,f.radius)}return e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}}class YS extends mn{constructor(e){super(e)}load(e,t,n,i){const r=this,o=this.path===""?us.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||o;const a=new si(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+e+".",u.message);return}const h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,i)}async loadAsync(e,t){const n=this,i=this.path===""?us.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;const r=new si(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);const o=await r.loadAsync(e,t),a=JSON.parse(o),l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){const n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),o=this.parseImages(e.images,function(){t!==void 0&&t(c)}),a=this.parseTextures(e.textures,o),l=this.parseMaterials(e.materials,a),c=this.parseObject(e.object,r,l,a,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let u=!1;for(const f in o)if(o[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(c)}return c}async parseAsync(e){const t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),o=this.parseTextures(e.textures,r),a=this.parseMaterials(e.materials,o),l=this.parseObject(e.object,i,a,o,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(e){const t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){const r=new js().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){const n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,o=e.length;r<o;r++){const a=new Wa().fromJSON(e[r],i);n[a.uuid]=a}return n}parseGeometries(e,t){const n={};if(e!==void 0){const i=new Ax;for(let r=0,o=e.length;r<o;r++){let a;const l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in v0?a=v0[l.type].fromJSON(l,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(e,t){const n={},i={};if(e!==void 0){const r=new Zh;r.setTextures(t);for(let o=0,a=e.length;o<a;o++){const l=e[o];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){const t={};if(e!==void 0)for(let n=0;n<e.length;n++){const i=e[n],r=uo.parse(i);t[r.uuid]=r}return t}parseImages(e,t){const n=this,i={};let r;function o(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){const c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(h)}else return l.data?{data:Gr(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){const l=new Cd(t);r=new Ra(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){const u=e[c],f=u.url;if(Array.isArray(f)){const d=[];for(let p=0,x=f.length;p<x;p++){const m=f[p],g=a(m);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new An(g.data,g.width,g.height)))}i[u.uuid]=new Hs(d)}else{const d=a(u.url);i[u.uuid]=new Hs(d)}}}return i}async parseImagesAsync(e){const t=this,n={};let i;async function r(o){if(typeof o=="string"){const a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await i.loadAsync(l)}else return o.data?{data:Gr(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){i=new Ra(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=e.length;o<a;o++){const l=e[o],c=l.url;if(Array.isArray(c)){const h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new An(p.data,p.width,p.height)))}n[l.uuid]=new Hs(h)}else{const h=await r(l.url);n[l.uuid]=new Hs(h)}}}return n}parseTextures(e,t){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}const i={};if(e!==void 0)for(let r=0,o=e.length;r<o;r++){const a=e[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);const l=t[a.image],c=l.data;let h;Array.isArray(c)?(h=new Ga,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new An:h=new St,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,$S)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],w0),h.wrapT=n(a.wrap[1],w0)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,b0)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,b0)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(e,t,n,i,r){let o;function a(f){return t[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",f),t[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){const d=[];for(let p=0,x=f.length;p<x;p++){const m=f[p];n[m]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",m),d.push(n[m])}return d}return n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(e.type){case"Scene":o=new Dh,e.background!==void 0&&(Number.isInteger(e.background)?o.background=new pe(e.background):o.background=c(e.background)),e.environment!==void 0&&(o.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?o.fog=new Lh(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(o.fog=new Ph(e.fog.color,e.fog.density)),e.fog.name!==""&&(o.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(o.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(o.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&o.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":o=new Lt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(o.focus=e.focus),e.zoom!==void 0&&(o.zoom=e.zoom),e.filmGauge!==void 0&&(o.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(o.filmOffset=e.filmOffset),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"OrthographicCamera":o=new xo(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(o.zoom=e.zoom),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"AmbientLight":o=new Mx(e.color,e.intensity);break;case"DirectionalLight":o=new Dd(e.color,e.intensity),o.target=e.target||"";break;case"PointLight":o=new Ld(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":o=new wx(e.color,e.intensity,e.width,e.height);break;case"SpotLight":o=new Pd(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),o.target=e.target||"";break;case"HemisphereLight":o=new _x(e.color,e.groundColor,e.intensity);break;case"LightProbe":o=new Sx().fromJSON(e);break;case"SkinnedMesh":h=a(e.geometry),u=l(e.material),o=new xd(h,u),e.bindMode!==void 0&&(o.bindMode=e.bindMode),e.bindMatrix!==void 0&&o.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(o.skeleton=e.skeleton);break;case"Mesh":h=a(e.geometry),u=l(e.material),o=new tt(h,u);break;case"InstancedMesh":h=a(e.geometry),u=l(e.material);const f=e.count,d=e.instanceMatrix,p=e.instanceColor;o=new Un(h,u,f),o.instanceMatrix=new ii(new Float32Array(d.array),16),p!==void 0&&(o.instanceColor=new ii(new Float32Array(p.array),p.itemSize));break;case"BatchedMesh":h=a(e.geometry),u=l(e.material),o=new Kg(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),o.geometry=h,o.perObjectFrustumCulled=e.perObjectFrustumCulled,o.sortObjects=e.sortObjects,o._drawRanges=e.drawRanges,o._reservedRanges=e.reservedRanges,o._visibility=e.visibility,o._active=e.active,o._bounds=e.bounds.map(x=>{const m=new Zt;m.min.fromArray(x.boxMin),m.max.fromArray(x.boxMax);const g=new kt;return g.radius=x.sphereRadius,g.center.fromArray(x.sphereCenter),{boxInitialized:x.boxInitialized,box:m,sphereInitialized:x.sphereInitialized,sphere:g}}),o._maxInstanceCount=e.maxInstanceCount,o._maxVertexCount=e.maxVertexCount,o._maxIndexCount=e.maxIndexCount,o._geometryInitialized=e.geometryInitialized,o._geometryCount=e.geometryCount,o._matricesTexture=c(e.matricesTexture.uuid),e.colorsTexture!==void 0&&(o._colorsTexture=c(e.colorsTexture.uuid));break;case"LOD":o=new $g;break;case"Line":o=new Xi(a(e.geometry),l(e.material));break;case"LineLoop":o=new vd(a(e.geometry),l(e.material));break;case"LineSegments":o=new ri(a(e.geometry),l(e.material));break;case"PointCloud":case"Points":o=new Fh(a(e.geometry),l(e.material));break;case"Sprite":o=new Yg(l(e.material));break;case"Group":o=new pi;break;case"Bone":o=new Nh;break;default:o=new ot}if(o.uuid=e.uuid,e.name!==void 0&&(o.name=e.name),e.matrix!==void 0?(o.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=e.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(e.position!==void 0&&o.position.fromArray(e.position),e.rotation!==void 0&&o.rotation.fromArray(e.rotation),e.quaternion!==void 0&&o.quaternion.fromArray(e.quaternion),e.scale!==void 0&&o.scale.fromArray(e.scale)),e.up!==void 0&&o.up.fromArray(e.up),e.castShadow!==void 0&&(o.castShadow=e.castShadow),e.receiveShadow!==void 0&&(o.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(o.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(o.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(o.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(o.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(o.visible=e.visible),e.frustumCulled!==void 0&&(o.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(o.renderOrder=e.renderOrder),e.userData!==void 0&&(o.userData=e.userData),e.layers!==void 0&&(o.layers.mask=e.layers),e.children!==void 0){const f=e.children;for(let d=0;d<f.length;d++)o.add(this.parseObject(f[d],t,n,i,r))}if(e.animations!==void 0){const f=e.animations;for(let d=0;d<f.length;d++){const p=f[d];o.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(o.autoUpdate=e.autoUpdate);const f=e.levels;for(let d=0;d<f.length;d++){const p=f[d],x=o.getObjectByProperty("uuid",p.object);x!==void 0&&o.addLevel(x,p.distance,p.hysteresis)}}return o}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){const i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){const n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new ot}})}}const $S={UVMapping:vh,CubeReflectionMapping:Hi,CubeRefractionMapping:fs,EquirectangularReflectionMapping:ya,EquirectangularRefractionMapping:_a,CubeUVReflectionMapping:po},w0={RepeatWrapping:yi,ClampToEdgeWrapping:Pn,MirroredRepeatWrapping:so},b0={NearestFilter:Ot,NearestMipmapNearestFilter:yh,NearestMipmapLinearFilter:Bs,LinearFilter:wt,LinearMipmapNearestFilter:Yr,LinearMipmapLinearFilter:Ln};class Tx extends mn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=zi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return zi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),zi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});zi.add(e,l),r.manager.itemStart(e)}}let Ol;class Nd{static getContext(){return Ol===void 0&&(Ol=new(window.AudioContext||window.webkitAudioContext)),Ol}static setContext(e){Ol=e}}class KS extends mn{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new si(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{const c=l.slice(0);Nd.getContext().decodeAudioData(c,function(u){t(u)}).catch(a)}catch(c){a(c)}},n,i);function a(l){i?i(l):console.error(l),r.manager.itemError(e)}}}const S0=new Me,A0=new Me,Cs=new Me;class ZS{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Lt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Lt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){const t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Cs.copy(e.projectionMatrix);const i=t.eyeSep/2,r=i*t.near/t.focus,o=t.near*Math.tan(Zs*t.fov*.5)/t.zoom;let a,l;A0.elements[12]=-i,S0.elements[12]=i,a=-o*t.aspect+r,l=o*t.aspect+r,Cs.elements[0]=2*t.near/(l-a),Cs.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(Cs),a=-o*t.aspect-r,l=o*t.aspect-r,Cs.elements[0]=2*t.near/(l-a),Cs.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(Cs)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(A0),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(S0)}}class Ud{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=T0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=T0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function T0(){return performance.now()}const Rs=new I,E0=new vt,jS=new I,Is=new I;class JS extends ot{constructor(){super(),this.type="AudioListener",this.context=Nd.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Ud}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);const t=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(Rs,E0,jS),Is.set(0,0,-1).applyQuaternion(E0),t.positionX){const i=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Rs.x,i),t.positionY.linearRampToValueAtTime(Rs.y,i),t.positionZ.linearRampToValueAtTime(Rs.z,i),t.forwardX.linearRampToValueAtTime(Is.x,i),t.forwardY.linearRampToValueAtTime(Is.y,i),t.forwardZ.linearRampToValueAtTime(Is.z,i),t.upX.linearRampToValueAtTime(n.x,i),t.upY.linearRampToValueAtTime(n.y,i),t.upZ.linearRampToValueAtTime(n.z,i)}else t.setPosition(Rs.x,Rs.y,Rs.z),t.setOrientation(Is.x,Is.y,Is.z,n.x,n.y,n.z)}}class Ex extends ot{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;const t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}}const Ps=new I,C0=new vt,QS=new I,Ls=new I;class e2 extends Ex{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Ps,C0,QS),Ls.set(0,0,1).applyQuaternion(C0);const t=this.panner;if(t.positionX){const n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Ps.x,n),t.positionY.linearRampToValueAtTime(Ps.y,n),t.positionZ.linearRampToValueAtTime(Ps.z,n),t.orientationX.linearRampToValueAtTime(Ls.x,n),t.orientationY.linearRampToValueAtTime(Ls.y,n),t.orientationZ.linearRampToValueAtTime(Ls.z,n)}else t.setPosition(Ps.x,Ps.y,Ps.z),t.setOrientation(Ls.x,Ls.y,Ls.z)}}class t2{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0;const t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}}class Cx{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){vt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;vt.multiplyQuaternionsFlat(e,o,e,t,e,n),vt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const Fd="\\[\\]\\.:\\/",n2=new RegExp("["+Fd+"]","g"),zd="[^"+Fd+"]",i2="[^"+Fd.replace("\\.","")+"]",s2=/((?:WC+[\/:])*)/.source.replace("WC",zd),r2=/(WCOD+)?/.source.replace("WCOD",i2),o2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zd),a2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zd),l2=new RegExp("^"+s2+r2+o2+a2+"$"),c2=["material","materials","bones","map"];class h2{constructor(e,t,n){const i=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class lt{constructor(e,t,n){this.path=t,this.parsedPath=n||lt.parseTrackName(t),this.node=lt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new lt.Composite(e,t,n):new lt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(n2,"")}static parseTrackName(e){const t=l2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);c2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=lt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}lt.Composite=h2;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class u2{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Nn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;const e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};const t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){const e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length;let a,l=e.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){const f=arguments[h],d=f.uuid;let p=t[d];if(p===void 0){p=l++,t[d]=p,e.push(f);for(let x=0,m=o;x!==m;++x)r[x].push(new lt(f,n[x],i[x]))}else if(p<c){a=e[p];const x=--c,m=e[x];t[m.uuid]=p,e[p]=m,t[d]=x,e[x]=f;for(let g=0,v=o;g!==v;++g){const y=r[g],_=y[x];let T=y[p];y[p]=_,T===void 0&&(T=new lt(f,n[g],i[g])),y[x]=T}}else e[p]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){const e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){const l=arguments[o],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){const u=r++,f=e[u];t[f.uuid]=h,e[h]=f,t[c]=u,e[u]=l;for(let d=0,p=i;d!==p;++d){const x=n[d],m=x[u],g=x[h];x[h]=m,x[u]=g}}}this.nCachedObjects_=r}uncache(){const e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_,o=e.length;for(let a=0,l=arguments.length;a!==l;++a){const c=arguments[a],h=c.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<r){const f=--r,d=e[f],p=--o,x=e[p];t[d.uuid]=u,e[u]=d,t[x.uuid]=f,e[f]=x,e.pop();for(let m=0,g=i;m!==g;++m){const v=n[m],y=v[f],_=v[p];v[u]=y,v[f]=_,v.pop()}}else{const f=--o,d=e[f];f>0&&(t[d.uuid]=u),e[u]=d,e.pop();for(let p=0,x=i;p!==x;++p){const m=n[p];m[u]=m[f],m.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){const n=this._bindingsIndicesByPath;let i=n[e];const r=this._bindings;if(i!==void 0)return r[i];const o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[e]=i,o.push(e),a.push(t),r.push(u);for(let f=h,d=l.length;f!==d;++f){const p=l[f];u[f]=new lt(p,e,t)}return u}unsubscribe_(e){const t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){const i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=e[a];t[c]=n,o[n]=l,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}}class Rx{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Vs,endingEnd:Vs};for(let c=0;c!==o;++c){const h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=gg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case ad:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Ah:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===xg;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===mg){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Gs,i.endingEnd=Gs):(e?i.endingStart=this.zeroSlopeAtStart?Gs:Vs:i.endingStart=Ma,t?i.endingEnd=this.zeroSlopeAtEnd?Gs:Vs:i.endingEnd=Ma)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}}const f2=new Float32Array(1);class Ix extends Mi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){const f=i[u],d=f.name;let p=h[d];if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}const x=t&&t._propertyBindings[u].binding.parsedPath;p=new Cx(lt.create(n,d,x),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Td(new Float32Array(2),new Float32Array(2),1,f2),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?uo.findByName(i,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Ah),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new Rx(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?uo.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}class Od{constructor(e){this.value=e}clone(){return new Od(this.value.clone===void 0?this.value:this.value.clone())}}let d2=0;class p2 extends Mi{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:d2++}),this.name="",this.usage=wa,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){const t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(e){this.name=e.name,this.usage=e.usage;const t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){const r=Array.isArray(t[n])?t[n]:[t[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}}class Px extends Ha{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}class m2{constructor(e,t,n,i,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}}const R0=new Me;class g2{constructor(e,t,n=0,i=1/0){this.ray=new mo(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ch,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return R0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(R0),this}intersectObject(e,t=!0,n=[]){return Df(e,this,n,t),n.sort(I0),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Df(e[i],this,n,t);return n.sort(I0),n}}function I0(s,e){return s.distance-e.distance}function Df(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Df(r[o],e,t,!0)}}class x2{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Rt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class v2{constructor(e=1,t=0,n=0){return this.radius=e,this.theta=t,this.y=n,this}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}}class kd{constructor(e,t,n,i){kd.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}}const P0=new ie;class y2{constructor(e=new ie(1/0,1/0),t=new ie(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=P0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,P0).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const L0=new I,kl=new I;class _2{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){L0.subVectors(e,this.start),kl.subVectors(this.end,this.start);const n=kl.dot(kl);let r=kl.dot(L0)/n;return t&&(r=Rt(r,0,1)),r}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}const D0=new I;class M2 extends ot{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";const n=new Ve,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){const c=o/l*Math.PI*2,h=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Re(i,3));const r=new on({fog:!1,toneMapped:!1});this.cone=new ri(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);const e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),D0.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(D0),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}}const ts=new I,Bl=new Me,qu=new Me;class w2 extends ri{constructor(e){const t=Lx(e),n=new Ve,i=[],r=[],o=new pe(0,0,1),a=new pe(0,1,0);for(let c=0;c<t.length;c++){const h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(o.r,o.g,o.b),r.push(a.r,a.g,a.b))}n.setAttribute("position",new Re(i,3)),n.setAttribute("color",new Re(r,3));const l=new on({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,l),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){const t=this.bones,n=this.geometry,i=n.getAttribute("position");qu.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){const a=t[r];a.parent&&a.parent.isBone&&(Bl.multiplyMatrices(qu,a.matrixWorld),ts.setFromMatrixPosition(Bl),i.setXYZ(o,ts.x,ts.y,ts.z),Bl.multiplyMatrices(qu,a.parent.matrixWorld),ts.setFromMatrixPosition(Bl),i.setXYZ(o+1,ts.x,ts.y,ts.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose()}}function Lx(s){const e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push.apply(e,Lx(s.children[t]));return e}class b2 extends tt{constructor(e,t,n){const i=new ds(t,4,2),r=new Kt({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}}const S2=new I,N0=new pe,U0=new pe;class A2 extends ot{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";const i=new Ya(t);i.rotateY(Math.PI*.5),this.material=new Kt({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);const r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new Ce(o,3)),this.add(new tt(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){const e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{const t=e.geometry.getAttribute("color");N0.copy(this.light.color),U0.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){const r=n<i/2?N0:U0;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(S2.setFromMatrixPosition(this.light.matrixWorld).negate())}}class T2 extends ri{constructor(e=10,t=10,n=4473924,i=8947848){n=new pe(n),i=new pe(i);const r=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,d=0,p=-a;f<=t;f++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);const x=f===r?n:i;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}const h=new Ve;h.setAttribute("position",new Re(l,3)),h.setAttribute("color",new Re(c,3));const u=new on({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class E2 extends ri{constructor(e=10,t=16,n=8,i=64,r=4473924,o=8947848){r=new pe(r),o=new pe(o);const a=[],l=[];if(t>1)for(let u=0;u<t;u++){const f=u/t*(Math.PI*2),d=Math.sin(f)*e,p=Math.cos(f)*e;a.push(0,0,0),a.push(d,0,p);const x=u&1?r:o;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){const f=u&1?r:o,d=e-e/n*u;for(let p=0;p<i;p++){let x=p/i*(Math.PI*2),m=Math.sin(x)*d,g=Math.cos(x)*d;a.push(m,0,g),l.push(f.r,f.g,f.b),x=(p+1)/i*(Math.PI*2),m=Math.sin(x)*d,g=Math.cos(x)*d,a.push(m,0,g),l.push(f.r,f.g,f.b)}}const c=new Ve;c.setAttribute("position",new Re(a,3)),c.setAttribute("color",new Re(l,3));const h=new on({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const F0=new I,Vl=new I,z0=new I;class C2 extends ot{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new Ve;i.setAttribute("position",new Re([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));const r=new on({fog:!1,toneMapped:!1});this.lightPlane=new Xi(i,r),this.add(this.lightPlane),i=new Ve,i.setAttribute("position",new Re([0,0,0,0,0,1],3)),this.targetLine=new Xi(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),F0.setFromMatrixPosition(this.light.matrixWorld),Vl.setFromMatrixPosition(this.light.target.matrixWorld),z0.subVectors(Vl,F0),this.lightPlane.lookAt(Vl),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Vl),this.targetLine.scale.z=z0.length()}}const Gl=new I,Ct=new lr;class R2 extends ri{constructor(e){const t=new Ve,n=new on({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(p,x){l(p),l(x)}function l(p){i.push(0,0,0),r.push(0,0,0),o[p]===void 0&&(o[p]=[]),o[p].push(i.length/3-1)}t.setAttribute("position",new Re(i,3)),t.setAttribute("color",new Re(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();const c=new pe(16755200),h=new pe(16711680),u=new pe(43775),f=new pe(16777215),d=new pe(3355443);this.setColors(c,h,u,f,d)}setColors(e,t,n,i,r){const a=this.geometry.getAttribute("color");a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0}update(){const e=this.geometry,t=this.pointMap,n=1,i=1;Ct.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),It("c",t,e,Ct,0,0,-1),It("t",t,e,Ct,0,0,1),It("n1",t,e,Ct,-n,-i,-1),It("n2",t,e,Ct,n,-i,-1),It("n3",t,e,Ct,-n,i,-1),It("n4",t,e,Ct,n,i,-1),It("f1",t,e,Ct,-n,-i,1),It("f2",t,e,Ct,n,-i,1),It("f3",t,e,Ct,-n,i,1),It("f4",t,e,Ct,n,i,1),It("u1",t,e,Ct,n*.7,i*1.1,-1),It("u2",t,e,Ct,-n*.7,i*1.1,-1),It("u3",t,e,Ct,0,i*2,-1),It("cf1",t,e,Ct,-n,0,1),It("cf2",t,e,Ct,n,0,1),It("cf3",t,e,Ct,0,-i,1),It("cf4",t,e,Ct,0,i,1),It("cn1",t,e,Ct,-n,0,-1),It("cn2",t,e,Ct,n,0,-1),It("cn3",t,e,Ct,0,-i,-1),It("cn4",t,e,Ct,0,i,-1),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}function It(s,e,t,n,i,r,o){Gl.set(i,r,o).unproject(n);const a=e[s];if(a!==void 0){const l=t.getAttribute("position");for(let c=0,h=a.length;c<h;c++)l.setXYZ(a[c],Gl.x,Gl.y,Gl.z)}}const Hl=new Zt;class I2 extends ri{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(8*3),r=new Ve;r.setIndex(new Ce(n,1)),r.setAttribute("position",new Ce(i,3)),super(r,new on({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&Hl.setFromObject(this.object),Hl.isEmpty())return;const t=Hl.min,n=Hl.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=t.x,r[4]=n.y,r[5]=n.z,r[6]=t.x,r[7]=t.y,r[8]=n.z,r[9]=n.x,r[10]=t.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=t.z,r[15]=t.x,r[16]=n.y,r[17]=t.z,r[18]=t.x,r[19]=t.y,r[20]=t.z,r[21]=n.x,r[22]=t.y,r[23]=t.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class P2 extends ri{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Ve;r.setIndex(new Ce(n,1)),r.setAttribute("position",new Re(i,3)),super(r,new on({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}}class L2 extends Xi{constructor(e,t=1,n=16776960){const i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new Ve;o.setAttribute("position",new Re(r,3)),o.computeBoundingSphere(),super(o,new on({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;const a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Ve;l.setAttribute("position",new Re(a,3)),l.computeBoundingSphere(),this.add(new tt(l,new Kt({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}}const O0=new I;let Wl,Yu;class D2 extends ot{constructor(e=new I(0,0,1),t=new I(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",Wl===void 0&&(Wl=new Ve,Wl.setAttribute("position",new Re([0,0,0,0,1,0],3)),Yu=new Si(0,.5,1,5,1),Yu.translate(0,-.5,0)),this.position.copy(t),this.line=new Xi(Wl,new on({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new tt(Yu,new Kt({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{O0.set(e.z,0,-e.x).normalize();const t=Math.acos(e.y);this.quaternion.setFromAxisAngle(O0,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class N2 extends ri{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Ve;i.setAttribute("position",new Re(t,3)),i.setAttribute("color",new Re(n,3));const r=new on({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){const i=new pe,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class U2{constructor(){this.type="ShapePath",this.color=new pe,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Aa,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(g){const v=[];for(let y=0,_=g.length;y<_;y++){const T=g[y],S=new js;S.curves=T.curves,v.push(S)}return v}function n(g,v){const y=v.length;let _=!1;for(let T=y-1,S=0;S<y;T=S++){let w=v[T],A=v[S],M=A.x-w.x,b=A.y-w.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(w=v[S],M=-M,A=v[T],b=-b),g.y<w.y||g.y>A.y)continue;if(g.y===w.y){if(g.x===w.x)return!0}else{const C=b*(g.x-w.x)-M*(g.y-w.y);if(C===0)return!0;if(C<0)continue;_=!_}}else{if(g.y!==w.y)continue;if(A.x<=g.x&&g.x<=w.x||w.x<=g.x&&g.x<=A.x)return!0}}return _}const i=xi.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,l;const c=[];if(r.length===1)return a=r[0],l=new js,l.curves=a.curves,c.push(l),c;let h=!i(r[0].getPoints());h=e?!h:h;const u=[],f=[];let d=[],p=0,x;f[p]=void 0,d[p]=[];for(let g=0,v=r.length;g<v;g++)a=r[g],x=a.getPoints(),o=i(x),o=e?!o:o,o?(!h&&f[p]&&p++,f[p]={s:new js,p:x},f[p].s.curves=a.curves,h&&p++,d[p]=[]):d[p].push({h:a,p:x[0]});if(!f[0])return t(r);if(f.length>1){let g=!1,v=0;for(let y=0,_=f.length;y<_;y++)u[y]=[];for(let y=0,_=f.length;y<_;y++){const T=d[y];for(let S=0;S<T.length;S++){const w=T[S];let A=!0;for(let M=0;M<f.length;M++)n(w.p,f[M].p)&&(y!==M&&v++,A?(A=!1,u[M].push(w)):g=!0);A&&u[y].push(w)}}v>0&&g===!1&&(d=u)}let m;for(let g=0,v=f.length;g<v;g++){l=f[g].s,c.push(l),m=d[g];for(let y=0,_=m.length;y<_;y++)l.holes.push(m[y].h)}return c}}class F2 extends Mi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}class z2 extends pn{constructor(e=1,t=1,n=1,i={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(e,t,{...i,count:n}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xh);const O2=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:hg,AddEquation:os,AddOperation:og,AdditiveAnimationBlendMode:ad,AdditiveBlending:vi,AgXToneMapping:fg,AlphaFormat:td,AlwaysCompare:Cg,AlwaysDepth:Tc,AlwaysStencilFunc:Sf,AmbientLight:Mx,AnimationAction:Rx,AnimationClip:uo,AnimationLoader:BS,AnimationMixer:Ix,AnimationObjectGroup:u2,AnimationUtils:FS,ArcCurve:Zg,ArrayCamera:Wg,ArrowHelper:D2,AttachedBindMode:bf,Audio:Ex,AudioAnalyser:t2,AudioContext:Nd,AudioListener:JS,AudioLoader:KS,AxesHelper:N2,BackSide:sn,BasicDepthPacking:yg,BasicShadowMap:kv,BatchedMesh:Kg,Bone:Nh,BooleanKeyframeTrack:cr,Box2:y2,Box3:Zt,Box3Helper:P2,BoxGeometry:wi,BoxHelper:I2,BufferAttribute:Ce,BufferGeometry:Ve,BufferGeometryLoader:Ax,ByteType:Jf,Cache:zi,Camera:lr,CameraHelper:R2,CanvasTexture:oS,CapsuleGeometry:kh,CatmullRomCurve3:jg,CineonToneMapping:cg,CircleGeometry:Bh,ClampToEdgeWrapping:Pn,Clock:Ud,Color:pe,ColorKeyframeTrack:Ed,ColorManagement:nt,CompressedArrayTexture:sS,CompressedCubeTexture:rS,CompressedTexture:zh,CompressedTextureLoader:VS,ConeGeometry:qa,ConstantAlphaFactor:ig,ConstantColorFactor:tg,Controls:F2,CubeCamera:Fg,CubeReflectionMapping:Hi,CubeRefractionMapping:fs,CubeTexture:Ga,CubeTextureLoader:GS,CubeUVReflectionMapping:po,CubicBezierCurve:_d,CubicBezierCurve3:Jg,CubicInterpolant:gx,CullFaceBack:_f,CullFaceFront:Gm,CullFaceFrontBack:Ov,CullFaceNone:Vm,Curve:oi,CurvePath:ex,CustomBlending:Zf,CustomToneMapping:ug,CylinderGeometry:Si,Cylindrical:v2,Data3DTexture:hd,DataArrayTexture:Eh,DataTexture:An,DataTextureLoader:HS,DataUtils:$y,DecrementStencilOp:Zv,DecrementWrapStencilOp:Jv,DefaultLoadingManager:yx,DepthFormat:Ks,DepthStencilFormat:tr,DepthTexture:Rh,DetachedBindMode:pg,DirectionalLight:Dd,DirectionalLightHelper:C2,DiscreteInterpolant:xx,DodecahedronGeometry:Vh,DoubleSide:Xt,DstAlphaFactor:Zm,DstColorFactor:Jm,DynamicCopyUsage:fy,DynamicDrawUsage:Jn,DynamicReadUsage:cy,EdgesGeometry:tx,EllipseCurve:Oh,EqualCompare:Sg,EqualDepth:Cc,EqualStencilFunc:ny,EquirectangularReflectionMapping:ya,EquirectangularRefractionMapping:_a,Euler:rn,EventDispatcher:Mi,ExtrudeGeometry:Hh,FileLoader:si,Float16BufferAttribute:e1,Float32BufferAttribute:Re,FloatType:Yt,Fog:Lh,FogExp2:Ph,FramebufferTexture:iS,FrontSide:Hn,Frustum:go,GLBufferAttribute:m2,GLSL1:py,GLSL3:Af,GreaterCompare:Ag,GreaterDepth:Ic,GreaterEqualCompare:Eg,GreaterEqualDepth:Rc,GreaterEqualStencilFunc:oy,GreaterStencilFunc:sy,GridHelper:T2,Group:pi,HalfFloatType:ms,HemisphereLight:_x,HemisphereLightHelper:A2,IcosahedronGeometry:yo,ImageBitmapLoader:Tx,ImageLoader:Ra,ImageUtils:Pg,IncrementStencilOp:Kv,IncrementWrapStencilOp:jv,InstancedBufferAttribute:ii,InstancedBufferGeometry:jh,InstancedInterleavedBuffer:Px,InstancedMesh:Un,Int16BufferAttribute:Jy,Int32BufferAttribute:Qy,Int8BufferAttribute:Ky,IntType:_h,InterleavedBuffer:Ha,InterleavedBufferAttribute:_i,Interpolant:_o,InterpolateDiscrete:oo,InterpolateLinear:ao,InterpolateSmooth:mc,InvertStencilOp:Qv,KeepStencilOp:Us,KeyframeTrack:ai,LOD:$g,LatheGeometry:Xa,Layers:Ch,LessCompare:bg,LessDepth:Ec,LessEqualCompare:Th,LessEqualDepth:Qs,LessEqualStencilFunc:iy,LessStencilFunc:ty,Light:vs,LightProbe:Sx,Line:Xi,Line3:_2,LineBasicMaterial:on,LineCurve:Md,LineCurve3:Qg,LineDashedMaterial:dx,LineLoop:vd,LineSegments:ri,LinearFilter:wt,LinearInterpolant:Td,LinearMipMapLinearFilter:Hv,LinearMipMapNearestFilter:Gv,LinearMipmapLinearFilter:Ln,LinearMipmapNearestFilter:Yr,LinearSRGBColorSpace:jt,LinearToneMapping:ag,LinearTransfer:Va,Loader:mn,LoaderUtils:us,LoadingManager:Cd,LoopOnce:mg,LoopPingPong:xg,LoopRepeat:gg,LuminanceAlphaFormat:sd,LuminanceFormat:id,MOUSE:Fv,Material:Bt,MaterialLoader:Zh,MathUtils:co,Matrix2:kd,Matrix3:$e,Matrix4:Me,MaxEquation:Ym,Mesh:tt,MeshBasicMaterial:Kt,MeshDepthMaterial:pd,MeshDistanceMaterial:md,MeshLambertMaterial:ux,MeshMatcapMaterial:fx,MeshNormalMaterial:hx,MeshPhongMaterial:lx,MeshPhysicalMaterial:Xn,MeshStandardMaterial:$a,MeshToonMaterial:cx,MinEquation:qm,MirroredRepeatWrapping:so,MixOperation:rg,MultiplyBlending:wf,MultiplyOperation:ka,NearestFilter:Ot,NearestMipMapLinearFilter:Vv,NearestMipMapNearestFilter:Bv,NearestMipmapLinearFilter:Bs,NearestMipmapNearestFilter:yh,NeutralToneMapping:dg,NeverCompare:wg,NeverDepth:Ac,NeverStencilFunc:ey,NoBlending:gi,NoColorSpace:Gn,NoToneMapping:Oi,NormalAnimationBlendMode:Ah,NormalBlending:$s,NotEqualCompare:Tg,NotEqualDepth:Pc,NotEqualStencilFunc:ry,NumberKeyframeTrack:ir,Object3D:ot,ObjectLoader:YS,ObjectSpaceNormalMap:Mg,OctahedronGeometry:Ya,OneFactor:bc,OneMinusConstantAlphaFactor:sg,OneMinusConstantColorFactor:ng,OneMinusDstAlphaFactor:jm,OneMinusDstColorFactor:Qm,OneMinusSrcAlphaFactor:Sc,OneMinusSrcColorFactor:Km,OrthographicCamera:xo,PCFShadowMap:Kf,PCFSoftShadowMap:Hm,PMREMGenerator:Tf,Path:Aa,PerspectiveCamera:Lt,Plane:rs,PlaneGeometry:bi,PlaneHelper:L2,PointLight:Ld,PointLightHelper:b2,Points:Fh,PointsMaterial:Uh,PolarGridHelper:E2,PolyhedronGeometry:xs,PositionalAudio:e2,PropertyBinding:lt,PropertyMixer:Cx,QuadraticBezierCurve:wd,QuadraticBezierCurve3:bd,Quaternion:vt,QuaternionKeyframeTrack:sr,QuaternionLinearInterpolant:vx,RED_GREEN_RGTC2_Format:nh,RED_RGTC1_Format:od,REVISION:xh,RGBADepthPacking:_g,RGBAFormat:$t,RGBAIntegerFormat:Sh,RGBA_ASTC_10x10_Format:Zc,RGBA_ASTC_10x5_Format:Yc,RGBA_ASTC_10x6_Format:$c,RGBA_ASTC_10x8_Format:Kc,RGBA_ASTC_12x10_Format:jc,RGBA_ASTC_12x12_Format:Jc,RGBA_ASTC_4x4_Format:kc,RGBA_ASTC_5x4_Format:Bc,RGBA_ASTC_5x5_Format:Vc,RGBA_ASTC_6x5_Format:Gc,RGBA_ASTC_6x6_Format:Hc,RGBA_ASTC_8x5_Format:Wc,RGBA_ASTC_8x6_Format:Xc,RGBA_ASTC_8x8_Format:qc,RGBA_BPTC_Format:ha,RGBA_ETC2_EAC_Format:Oc,RGBA_PVRTC_2BPPV1_Format:Uc,RGBA_PVRTC_4BPPV1_Format:Nc,RGBA_S3TC_DXT1_Format:aa,RGBA_S3TC_DXT3_Format:la,RGBA_S3TC_DXT5_Format:ca,RGBDepthPacking:Xv,RGBFormat:nd,RGBIntegerFormat:Wv,RGB_BPTC_SIGNED_Format:Qc,RGB_BPTC_UNSIGNED_Format:eh,RGB_ETC1_Format:Fc,RGB_ETC2_Format:zc,RGB_PVRTC_2BPPV1_Format:Dc,RGB_PVRTC_4BPPV1_Format:Lc,RGB_S3TC_DXT1_Format:oa,RGDepthPacking:qv,RGFormat:rd,RGIntegerFormat:bh,RawShaderMaterial:ax,Ray:mo,Raycaster:g2,RectAreaLight:wx,RedFormat:ar,RedIntegerFormat:Ba,ReinhardToneMapping:lg,RenderTarget:Lg,RepeatWrapping:yi,ReplaceStencilOp:$v,ReverseSubtractEquation:Xm,RingGeometry:Wh,SIGNED_RED_GREEN_RGTC2_Format:ih,SIGNED_RED_RGTC1_Format:th,SRGBColorSpace:zt,SRGBTransfer:mt,Scene:Dh,ShaderChunk:Je,ShaderLib:jn,ShaderMaterial:yt,ShadowMaterial:ox,Shape:js,ShapeGeometry:Xh,ShapePath:U2,ShapeUtils:xi,ShortType:Qf,Skeleton:Wa,SkeletonHelper:w2,SkinnedMesh:xd,Source:Hs,Sphere:kt,SphereGeometry:ds,Spherical:x2,SphericalHarmonics3:bx,SplineCurve:Sd,SpotLight:Pd,SpotLightHelper:M2,Sprite:Yg,SpriteMaterial:gd,SrcAlphaFactor:va,SrcAlphaSaturateFactor:eg,SrcColorFactor:$m,StaticCopyUsage:uy,StaticDrawUsage:wa,StaticReadUsage:ly,StereoCamera:ZS,StreamCopyUsage:dy,StreamDrawUsage:ay,StreamReadUsage:hy,StringKeyframeTrack:hr,SubtractEquation:Wm,SubtractiveBlending:Mf,TOUCH:zv,TangentSpaceNormalMap:gs,TetrahedronGeometry:qh,Texture:St,TextureLoader:Rd,TextureUtils:zb,TorusGeometry:Yh,TorusKnotGeometry:$h,Triangle:bn,TriangleFanDrawMode:sh,TriangleStripDrawMode:ld,TrianglesDrawMode:vg,TubeGeometry:Kh,UVMapping:vh,Uint16BufferAttribute:ud,Uint32BufferAttribute:fd,Uint8BufferAttribute:Zy,Uint8ClampedBufferAttribute:jy,Uniform:Od,UniformsGroup:p2,UniformsLib:xe,UniformsUtils:Ug,UnsignedByteType:Wn,UnsignedInt248Type:er,UnsignedInt5999Type:ed,UnsignedIntType:Wi,UnsignedShort4444Type:Mh,UnsignedShort5551Type:wh,UnsignedShortType:ro,VSMShadowMap:ci,Vector2:ie,Vector3:I,Vector4:qe,VectorKeyframeTrack:rr,VideoTexture:nS,WebGL3DRenderTarget:Oy,WebGLArrayRenderTarget:zy,WebGLCoordinateSystem:di,WebGLCubeRenderTarget:zg,WebGLMultipleRenderTargets:z2,WebGLRenderTarget:pn,WebGLRenderer:Xg,WebGLUtils:Hg,WebGPUCoordinateSystem:ba,WireframeGeometry:rx,WrapAroundEnding:Ma,ZeroCurvatureEnding:Vs,ZeroFactor:jf,ZeroSlopeEnding:Gs,ZeroStencilOp:Yv,createCanvasElement:Ig},Symbol.toStringTag,{value:"Module"})),Bd=-1,k2={1:0,2:.16,3:.3},wn=(s,e,t)=>new I(s,e,t),In={sunDir:wn(-.38,.7,.6).normalize(),sun:wn(.8,.73,.62),sky:wn(.5,.56,.66),gnd:wn(.34,.33,.32),fog:wn(.76,.84,.93),zenith:wn(.2,.43,.8)},Ir={sunDir:wn(.42,.55,-.72).normalize(),sun:wn(.07,.09,.15),sky:wn(.05,.06,.1),gnd:wn(.11,.085,.06),fog:wn(.082,.07,.088),zenith:wn(.012,.018,.05)},Be={uSunDir:{value:In.sunDir.clone()},uSunCol:{value:In.sun.clone()},uSkyCol:{value:In.sky.clone()},uGndCol:{value:In.gnd.clone()},uFogCol:{value:In.fog.clone()},uZenith:{value:In.zenith.clone()},uFogDensity:{value:19e-5},uNight:{value:0},uTime:{value:0},uShadowMap:{value:null},uShadowMatrix:{value:new Me},uShadowInfo:{value:new qe(0,0,700,0)},uWaves:{value:[0,1,2,3].map(()=>new qe(0,0,-1e3,0))},uShowPalette:{value:1}},B2=In.sunDir,Dx=new An(new Float32Array([0]),1,1,ar,Yt);Dx.needsUpdate=!0;Be.uGround={value:Dx};Be.uGroundBox={value:new qe(0,0,0,0)};function V2(s){const e=s&&s.grids&&s.grids[0];if(!e)return;const t=new Float32Array(e.nx*e.nz),n=s.meta.unit;for(let r=0;r<t.length;r++)t[r]=e.data[r]*n;const i=new An(t,e.nx,e.nz,ar,Yt);i.minFilter=i.magFilter=wt,i.needsUpdate=!0,Be.uGround.value=i,Be.uGroundBox.value.set(e.x0-e.cell/2,e.z0-e.cell/2,1/(e.nx*e.cell),1/(e.nz*e.cell))}const G2=`
uniform sampler2D uGround;
uniform vec4 uGroundBox;
float groundAt(vec2 xz) {
  if (uGroundBox.z <= 0.0) return 0.0;
  return texture2D(uGround, clamp((xz - uGroundBox.xy) * uGroundBox.zw, 0.0, 1.0)).r;
}
`,Nx=16,Ux=new pn(2048,2048,{depthBuffer:!1,generateMipmaps:!0,minFilter:Ln,magFilter:wt,wrapS:yi,wrapT:yi});Be.uClouds={value:Ux.texture};function H2(s){const e=new yt({depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,fragmentShader:`
      varying vec2 vUv;
      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      // smooth noise that repeats every 'period' units, so the texture tiles without a seam
      float vnoise(vec2 p, float period) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash21(mod(i, period)), b = hash21(mod(i + vec2(1.0, 0.0), period));
        float c = hash21(mod(i + vec2(0.0, 1.0), period)), d = hash21(mod(i + vec2(1.0, 1.0), period));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      float fbm(vec2 p, float period) {
        float a = 0.5, s = 0.0;
        for (int i = 0; i < 4; i++) {
          s += a * vnoise(p, period);
          p = p * 2.0 + 17.0;
          period *= 2.0;
          a *= 0.5;
        }
        return s;
      }
      void main() {
        const float P = ${Nx.toFixed(1)};
        vec2 p = vUv * P;
        float amount = fbm(p, P) * 0.8 + 0.2 * fbm(p * 3.0 + 9.0, P * 3.0);
        float body = fbm(p * 2.0 + 5.0, P * 2.0);
        gl_FragColor = vec4(amount, body, 0.0, 1.0);
      }`}),t=new tt(new bi(2,2),e);t.frustumCulled=!1;const n=s.getRenderTarget();s.setRenderTarget(Ux),s.render(t,new lr),s.setRenderTarget(n),e.dispose(),t.geometry.dispose()}function Fx(s){Be.uNight.value=s,Be.uSunDir.value.lerpVectors(In.sunDir,Ir.sunDir,s).normalize(),Be.uSunCol.value.lerpVectors(In.sun,Ir.sun,s),Be.uSkyCol.value.lerpVectors(In.sky,Ir.sky,s),Be.uGndCol.value.lerpVectors(In.gnd,Ir.gnd,s),Be.uFogCol.value.lerpVectors(In.fog,Ir.fog,s),Be.uZenith.value.lerpVectors(In.zenith,Ir.zenith,s)}const qi=`
uniform vec3 uSunDir, uSunCol, uSkyCol, uGndCol, uFogCol;
uniform float uFogDensity, uNight, uTime;
uniform highp sampler2DShadow uShadowMap; // compared and filtered by the GPU
uniform mat4 uShadowMatrix;
uniform vec4 uShadowInfo; // centre x, centre z, radius covered (m), strength 0..1
uniform vec4 uWaves[4];
uniform float uShowPalette;
uniform sampler2D uStreet;
uniform vec4 uStreetBox;
uniform sampler2D uGround;
uniform vec4 uGroundBox;
float groundAt(vec2 xz) {
  if (uGroundBox.z <= 0.0) return 0.0;
  return texture2D(uGround, clamp((xz - uGroundBox.xy) * uGroundBox.zw, 0.0, 1.0)).r;
}
vec3 applyFog(vec3 col, float dist) {
  float f = dist * uFogDensity;
  return mix(col, uFogCol, 1.0 - exp(-f * f));
}
// 1 where the sun reaches this point, 0 where a building or tree is in the way (see shadows.js)
float sunShadow(vec3 wp, vec3 n) {
  if (uShadowInfo.w <= 0.0) return 1.0;
  float r = uShadowInfo.z;
  vec3 sc = (uShadowMatrix * vec4(wp + n * (0.6 * r / 700.0), 1.0)).xyz;
  if (sc.x < 0.0 || sc.x > 1.0 || sc.y < 0.0 || sc.y > 1.0 || sc.z > 1.0) return 1.0;
  float depth = sc.z - 0.7 / (2.0 * r + 450.0);
  float lit = 0.0;
  for (int i = -1; i <= 1; i++)
    for (int j = -1; j <= 1; j++)
      lit += texture(uShadowMap, vec3(sc.xy + vec2(float(i), float(j)) * (1.0 / 4096.0), depth));
  lit /= 9.0;
  float edge = smoothstep(0.8, 1.0, distance(wp.xz, uShadowInfo.xy) / r);
  return mix(1.0, mix(lit, 1.0, edge), uShadowInfo.w);
}
// Light show: x = how strongly a shock front is passing this spot, y = how switched-on the spot is behind it.
vec2 showAt(vec2 xz) {
  float front = 0.0, on = 0.0;
  for (int i = 0; i < 4; i++) {
    float age = uTime - uWaves[i].z;
    if (age < 0.0 || age > 42.0) continue;
    float d = distance(xz, uWaves[i].xy), r = age * 230.0;
    front = max(front, (1.0 - smoothstep(0.0, 34.0, abs(d - r))) * exp(-age * 0.1));
    on = max(on, step(d, r) * (1.0 - smoothstep(28.0, 42.0, age)));
  }
  return vec2(front, on);
}
// Light from street lamps, signs and screens at night (bakeStreetLight). It comes from lamp height: full on
// the ground, fading up the walls, weaker on faces that do not look up.
vec3 streetLight(vec3 wp, vec3 n) {
  if (uNight <= 0.001) return vec3(0.0);
  vec3 l = texture2D(uStreet, (wp.xz - uStreetBox.xy) * uStreetBox.zw).rgb;
  l /= 1.0 + 0.55 * max(l.r, max(l.g, l.b)); // where many lamps overlap (junctions, Times Square) the eye has adapted: no burnt-out patches
  return l * (uNight * exp(-max(wp.y - groundAt(wp.xz) - 5.0, 0.0) / 7.0) * (0.5 + 0.5 * n.y));
}
vec3 lambert(vec3 n, vec3 wp) {
  float sun = max(dot(n, uSunDir), 0.0);
  if (sun > 0.0) sun *= sunShadow(wp, n);
  return mix(uGndCol, uSkyCol, n.y * 0.5 + 0.5) + uSunCol * sun + streetLight(wp, n);
}
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 4; i++) {
    s += a * vnoise(p);
    p = p * 2.03 + 17.1;
    a *= 0.5;
  }
  return s;
}
`,zx=new pn(2048,2048,{type:ms,depthBuffer:!1});Be.uStreet={value:zx.texture};Be.uStreetBox={value:new qe(0,0,1,1)};function W2(s,e,t){const n=t.length/6,i=80,r=e.x0-i,o=e.z0-i,a=e.x1-e.x0+2*i,l=e.z1-e.z0+2*i;Be.uStreetBox.value.set(r,o,1/a,1/l);const c=new jh;c.setAttribute("position",new Ce(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),c.setIndex([0,1,2,0,2,3]);const h=new Px(new Float32Array(t),6);c.setAttribute("aPlace",new _i(h,3,0)),c.setAttribute("aColour",new _i(h,3,3)),c.instanceCount=n;const u=new yt({depthTest:!1,depthWrite:!1,blending:vi,transparent:!0,uniforms:{uBox:{value:new qe(r,o,1/a,1/l)}},vertexShader:`
      attribute vec3 aPlace, aColour;
      uniform vec4 uBox;
      varying vec2 vAt;
      varying vec3 vColour;
      void main() {
        vAt = position.xy * 6.0;                       // in lamp heights from the foot of the lamp
        vColour = aColour;
        vec2 xz = aPlace.xy + vAt * aPlace.z;
        gl_Position = vec4((xz - uBox.xy) * uBox.zw * 2.0 - 1.0, 0.0, 1.0);
      }`,fragmentShader:`
      varying vec2 vAt;
      varying vec3 vColour;
      void main() {
        float d2 = dot(vAt, vAt);
        float edge = max(1.0 - d2 / 36.0, 0.0);
        gl_FragColor = vec4(vColour * pow(1.0 + d2, -1.5) * edge * edge, 1.0);
      }`}),f=new tt(c,u);f.frustumCulled=!1;const d=s.getRenderTarget(),p=s.getClearColor(new pe),x=s.getClearAlpha();s.setRenderTarget(zx),s.setClearColor(0,1),s.clear(),s.render(f,new lr),s.setClearColor(p,x),s.setRenderTarget(d),c.dispose(),u.dispose()}const Ox=`
uniform vec3 uZenith;
uniform sampler2D uClouds; // the cloud layer, drawn once (bakeClouds)
// The sky in direction d: the gradient, the glow round the sun or moon, and a drifting layer of
// fair-weather cloud that thins and flattens towards the horizon. (The discs and the stars are
// added by the dome itself.)
vec3 skyAt(vec3 d) {
  vec3 col = mix(uFogCol, uZenith, pow(clamp(d.y, 0.0, 1.0), 0.5));
  float sd = max(dot(d, uSunDir), 0.0);
  col += mix(vec3(1.0, 0.93, 0.78) * pow(sd, 12.0) * 0.16, vec3(0.85, 0.9, 1.0) * pow(sd, 80.0) * 0.07, uNight);
  vec2 p = d.xz / (d.y + 0.14) * 2.1 + vec2(uTime * 0.0035, uTime * 0.0012);
  vec2 cloud = texture2D(uClouds, p / ${Nx.toFixed(1)}).rg;
  float cover = smoothstep(0.5, 0.7, cloud.r) * smoothstep(0.015, 0.2, d.y);
  float body = cloud.g;
  vec3 lit = mix(vec3(1.0, 0.98, 0.94) * (0.86 + 0.24 * pow(sd, 3.0)), vec3(0.17, 0.145, 0.15), uNight);
  vec3 shade = mix(vec3(0.66, 0.71, 0.8), vec3(0.06, 0.06, 0.085), uNight);
  return mix(col, mix(lit, shade, body * 0.75), cover * 0.94);
}
`;function kx(){return new yt({uniforms:{...Be},vertexShader:`
      attribute vec3 aColor;
      attribute vec4 aUv;    // x: bays along the wall, y: height above ground (m), z, w: this tier's base and top (m)
      attribute vec4 aInfo;  // x: per-building seed, y: 1 = roof, z: 1 = glass facade, w: style (+8 plant-floor screen, +16 Times Square screens), over 255
      attribute vec2 aB;     // x: the whole building's top (m), y: width of one bay (m)
      varying vec3 vWorld, vNormal, vColor;
      varying vec4 vUv4, vInfo;
      varying vec2 vB;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz; vNormal = normal; vColor = aColor; vUv4 = aUv; vInfo = aInfo; vB = aB;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      ${qi}
      ${Ox}
      varying vec3 vWorld, vNormal, vColor;
      varying vec4 vUv4, vInfo;
      varying vec2 vB;

      // 1 inside the rectangle lo..hi, with edges softened by aa
      float box(vec2 p, vec2 lo, vec2 hi, vec2 aa) {
        vec2 m = smoothstep(lo - aa, lo + aa, p) * (1.0 - smoothstep(hi - aa, hi + aa, p));
        return m.x * m.y;
      }
      // a line of half-width w at x = at
      float line(float x, float at, float w, float aa) {
        return 1.0 - smoothstep(w - aa, w + aa, abs(x - at));
      }
      vec3 hue(float h) {
        return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
      }

      // What a pane mirrors: the sky above; near and below the horizon, other buildings.
      vec3 mirrored(vec3 r, float seed) {
        float level = max(length(r.xz), 1e-3), elev = r.y / level;
        vec3 sky = skyAt(normalize(vec3(r.x, max(r.y, 0.03 * level), r.z)));
        float az = atan(r.z, r.x) * 7.0 + seed * 40.0;
        float blockId = floor(az), inBlock = fract(az);
        float tall = 0.03 + 0.55 * pow(hash21(vec2(blockId, 3.0 + floor(seed * 9.0))), 2.4);
        float there = (1.0 - smoothstep(tall - 0.012, tall + 0.012, elev)) * step(0.06, inBlock);
        float shadeSide = hash21(vec2(blockId, 11.0));
        vec3 wall = mix(vec3(0.34, 0.33, 0.33), vec3(0.62, 0.58, 0.52), shadeSide) * (uSkyCol * 1.05 + uSunCol * 0.55 * shadeSide);
        // their windows: a faint grid by day, scattered lights at night
        vec2 g = vec2(az * 9.0, elev * 60.0);
        float pane = step(0.35, fract(g.x)) * step(0.4, fract(g.y));
        wall *= 1.0 - 0.28 * pane * (1.0 - uNight);
        wall += vec3(1.0, 0.8, 0.5) * pane * step(0.72, hash21(floor(g) + blockId)) * uNight * 0.55;
        wall *= smoothstep(-1.2, 0.05, elev) * 0.5 + 0.5; // darker towards the street
        return mix(sky, wall, there);
      }

      // A room behind a window. p: where the view ray crosses the glass, 0..1 across the pane.
      // vt: direction to the eye in the wall's own frame (x along the wall, y up, z out of it).
      // Returns the room's colour: x, y, z, and in w how lit it is (for the glow at night).
      vec4 room(vec2 p, vec3 vt, vec2 id, float seed, float lit, vec3 tone, float office) {
        vec3 rd = -vt;
        rd.z = min(rd.z, -0.12);
        vec3 ro = vec3(p * 2.0 - 1.0, 0.0);
        const float deep = 2.4, wide = 1.5;
        vec3 inv = 1.0 / (rd + vec3(1e-4, 1e-4, 0.0));
        float tx = (sign(rd.x) * wide - ro.x) * inv.x;
        float ty = (sign(rd.y) - ro.y) * inv.y;
        float tz = -deep * inv.z;
        float t = min(tz, min(tx, ty));
        vec3 q = ro + rd * t;
        float pick = hash21(id + seed * 7.0 + 0.7);
        vec3 wallCol = mix(vec3(0.78, 0.74, 0.68), vec3(0.6, 0.66, 0.72), pick);
        vec3 c;
        float glow = 0.55;
        if (t == tz) {
          // the far wall, with something dark standing against it: shelves, a doorway, a desk
          c = wallCol * 0.82;
          float thing = step(0.45, hash21(floor(vec2(q.x * 1.5 + 9.0, 0.0)) + id * 3.1));
          c *= 1.0 - 0.45 * thing * step(q.y, -0.1 + 0.5 * hash21(id + floor(q.x * 1.5)));
        } else if (t == ty) {
          if (rd.y > 0.0) {
            // the ceiling: bright, with rows of fittings in offices
            c = wallCol;
            glow = 1.0;
            float fit = step(0.72, fract(q.z * 1.6)) * step(0.3, fract(q.x * 1.1));
            c += vec3(0.5) * fit * office;
          } else {
            c = vec3(0.3, 0.26, 0.22);
            glow = 0.3;
          }
        } else {
          c = wallCol * 0.7;
          glow = 0.45;
        }
        float fall = 1.0 - 0.3 * clamp(-q.z / deep, 0.0, 1.0);
        vec3 dayCol = c * 0.2 * fall;                       // by day a room is a dim place behind the glass
        vec3 nightCol = c * tone * glow * fall * lit * 2.3; // at night it is the light source
        return vec4(mix(dayCol, nightCol, uNight), lit * glow);
      }

      void main() {
        vec3 n = normalize(vNormal);
        vec3 toCam = cameraPosition - vWorld;
        float dist = length(toCam);
        vec3 view = toCam / dist;
        float seed = vInfo.x, roof = vInfo.y, glass = vInfo.z;
        float code = floor(vInfo.w * 255.0 + 0.5);
        float screens = step(15.5, code);
        code -= 16.0 * screens;
        float plant = step(7.5, code), style = code - 8.0 * plant;
        float sunFace = max(dot(n, uSunDir), 0.0);
        float lit0 = sunFace > 0.0 ? sunShadow(vWorld, n) : 0.0;
        vec3 ambient = mix(uGndCol, uSkyCol, n.y * 0.5 + 0.5);
        vec3 light = ambient + uSunCol * sunFace * lit0 + streetLight(vWorld, n);
        vec3 col;
        float win = 0.0; // how much of this pixel is window: the light show plays on it
        if (roof > 0.5) {
          // roofing felt and gravel, in a few greys, a little stained; the grain shows up close only
          float tone = 0.86 + 0.24 * hash21(vec2(seed * 61.0, 4.0));
          float stain = vnoise(vWorld.xz * 0.11 + seed * 20.0);
          float grain = hash21(floor(vWorld.xz * 2.0)) - 0.5;
          col = vColor * tone * (0.9 + 0.16 * stain + 0.07 * grain * clamp(1.0 - dist / 200.0, 0.0, 1.0)) * light;
          col += vec3(0.45, 0.8, 1.0) * showAt(vWorld.xz).x * 0.45;
        } else {
          float u = vUv4.x, y = vUv4.y, base = vUv4.z, top = vUv4.w, crownY = vB.x, bayM = max(vB.y, 0.5);
          vec3 T = vec3(-n.z, 0.0, n.x);
          vec3 vt = vec3(dot(view, T), view.y, max(dot(view, n), 0.05));
          // the building's own numbers
          float fh = style < 0.5 ? 3.3 : style < 1.5 ? 3.0 : style < 2.5 ? 3.5 : style < 3.5 ? 4.0 : style < 4.5 ? 3.6 : 3.8;
          float gf = style < 1.5 ? 4.3 : 5.8;
          float recess = style < 0.5 ? 0.26 : style < 1.5 ? 0.2 : style < 2.5 ? 0.3 : style < 3.5 ? 0.04 : style < 4.5 ? 0.12 : 0.14;
          float masonry = 1.0 - step(2.5, style);
          vec2 cell = vec2(u, (y - gf) / fh);
          vec2 id = floor(cell), f = fract(cell);
          vec2 fw = fwidth(cell), aa = fw * 0.75 + 0.0015;
          float lod = clamp((max(fw.x, fw.y) - 0.3) * 2.5, 0.0, 1.0);
          float near = 1.0 - lod;
          float r1 = hash21(id + seed * 91.7), r2 = hash21(vec2(id.y, seed * 173.3) + 3.1), r3 = hash21(id * 1.7 + seed * 37.1 + 11.0);

          // ---- the wall's own material
          float ao = mix(0.62, 1.0, smoothstep(0.0, 30.0, y));
          float blotch = vnoise(vec2(u * bayM * 0.11, y * 0.07) + seed * 23.0);
          vec3 wallCol = vColor * (0.93 + 0.14 * blotch);
          // brick courses or stone joints, close up
          float fine = clamp(1.0 - dist / 70.0, 0.0, 1.0);
          if (fine > 0.0 && masonry > 0.5) {
            float brick = step(1.5, style) < 0.5 && vColor.r > vColor.g * 1.2 ? 1.0 : 0.0;
            vec2 bs = brick > 0.5 ? vec2(0.215, 0.075) : vec2(0.9, 0.45);
            vec2 bc = vec2(u * bayM, y) / bs;
            bc.x += 0.5 * mod(floor(bc.y), 2.0);
            vec2 bf = fract(bc), bw = fwidth(bc) + 0.02;
            float joint = max(1.0 - smoothstep(0.0, bw.x * 1.5, min(bf.x, 1.0 - bf.x)), 1.0 - smoothstep(0.0, bw.y * 1.5, min(bf.y, 1.0 - bf.y)));
            joint *= clamp(1.0 - max(fwidth(bc.x), fwidth(bc.y)) * 1.6, 0.0, 1.0);
            wallCol *= 1.0 - fine * (0.16 * joint - 0.07 * (hash21(floor(bc) + seed * 3.0) - 0.5));
          }
          // rain streaks under the top of masonry walls
          wallCol *= 1.0 - 0.1 * masonry * vnoise(vec2(u * bayM * 1.3, y * 0.05) + seed * 5.0) * smoothstep(top - 14.0, top, y);

          // ---- where the openings are, by style
          vec2 lo = vec2(0.27, 0.2), hi = vec2(0.73, 0.8);
          float pierX = 0.0;
          if (style > 0.5 && style < 1.5) { lo = vec2(0.3, 0.22); hi = vec2(0.7, 0.78); }
          else if (style > 1.5 && style < 2.5) { lo = vec2(0.24, 0.3); hi = vec2(0.76, 1.02); pierX = 1.0; }
          else if (style > 2.5 && style < 3.5) { lo = vec2(0.035, 0.03); hi = vec2(0.965, 0.985); }
          else if (style > 3.5 && style < 4.5) { lo = vec2(0.03, 0.36); hi = vec2(0.97, 0.86); }
          else if (style > 4.5) { lo = vec2(0.1, 0.22); hi = vec2(0.9, 0.96); }
          // the glass sits back from the face of the wall: seen from the side the reveal slides into view
          vec2 slide = vt.xy / vt.z * recess / vec2(bayM, fh) * near;
          vec2 fr = f - slide;
          float opening = box(f, lo, hi, aa);
          float pane = box(fr, lo, hi, aa);
          float body = step(y, top - 0.9) * step(gf, y) * (1.0 - plant);  // parapets, the ground floor and plant floors have none
          float cover = (hi.x - lo.x) * (min(hi.y, 1.0) - lo.y);
          win = mix(opening * pane, cover, lod) * body;
          float reveal = opening * (1.0 - pane) * body * near;

          // ---- the wall face around the openings
          vec3 face = wallCol;
          if (style < 1.5) {
            // sills and lintels of lighter stone
            float trim = box(f, vec2(lo.x - 0.05, lo.y - 0.075), vec2(hi.x + 0.05, lo.y), aa) + box(f, vec2(lo.x - 0.04, hi.y), vec2(hi.x + 0.04, hi.y + 0.07), aa);
            face = mix(face, mix(vColor, vec3(0.8, 0.77, 0.7), 0.6), min(trim, 1.0) * near * 0.85);
            // a band of stone between the storeys every few floors
            float course = line(f.y, 0.0, 0.035, aa.y) * step(mod(id.y, 4.0), 0.5);
            face = mix(face, face * 1.16, course * near);
          } else if (pierX > 0.5) {
            // piers running the full height, fluted; dark metal spandrels between the windows
            float flute = 0.94 + 0.1 * smoothstep(0.0, 0.5, abs(fract(f.x * 4.0 + 0.5) - 0.5) * 2.0);
            face *= mix(1.0, flute, near);
            float strip = box(vec2(f.x, 0.5), vec2(lo.x, 0.0), vec2(hi.x, 1.0), aa);
            float span = strip * (1.0 - step(lo.y, f.y));
            vec3 metal = mix(vec3(0.2, 0.2, 0.2), vColor * 0.45, 0.4) * (0.85 + 0.3 * line(f.y, 0.15, 0.03, aa.y));
            face = mix(face, metal, mix(span, strip * lo.y, lod));
          } else if (style > 3.5 && style < 4.5) {
            // panels with a joint at every bay
            face *= 1.0 - 0.14 * line(f.x, 0.0, 0.012, aa.x) * near - 0.05 * (hash21(vec2(id.x, seed * 5.0)) - 0.5);
          } else if (style > 4.5) {
            // the frame itself: mullions proud of the glass
            face = mix(face, face * 1.5 + 0.03, line(f.x, 0.0, 0.035, aa.x) * near);
          } else if (style > 2.5) {
            // aluminium mullions and transoms
            face = mix(vec3(0.5, 0.52, 0.55), vColor, 0.35);
          }
          face *= ao * light;
          // the cornice: a pale band catching the light, a line of shadow under it
          if (masonry > 0.5) {
            float edge = smoothstep(top - 1.25, top - 1.1, y);
            float under = smoothstep(top - 2.1, top - 1.9, y) * (1.0 - edge);
            face = mix(face, wallCol * 1.18 * light, edge);
            face *= 1.0 - 0.38 * under;
          }
          // the reveal: the side or underside of the opening, usually in shade
          vec3 rn = fr.y > hi.y ? vec3(0.0, -1.0, 0.0) : fr.y < lo.y ? vec3(0.0, 1.0, 0.0) : fr.x < lo.x ? T : -T;
          vec3 revealCol = wallCol * 0.8 * (mix(uGndCol, uSkyCol, rn.y * 0.5 + 0.5) * 0.75 + uSunCol * max(dot(rn, uSunDir), 0.0) * lit0 * step(0.01, sunFace));

          // ---- the glass and what is behind it
          vec2 inPane = clamp((fr - lo) / (hi - lo), 0.0, 1.0);
          // no two panes are quite in one plane: each mirrors a slightly different piece of sky
          vec3 gn = normalize(n + (T * (r1 - 0.5) + vec3(0.0, r3 - 0.5, 0.0)) * (0.02 + 0.03 * glass) * near);
          vec3 refl = mirrored(reflect(-view, gn), seed);
          float fres = pow(1.0 - max(dot(gn, view), 0.0), 5.0);
          float mirror = clamp(mix(0.13, 0.4, glass) + 0.9 * fres, 0.0, 1.0);
          // rooms: some lit at night, the odd whole floor burning late
          float frac = 0.16 + 0.4 * fract(seed * 13.7);
          float lit = max(step(1.0 - frac, r1), step(0.9, r2));
          vec3 tone = mix(vec3(1.0, 0.77, 0.45), vec3(0.82, 0.9, 1.0), step(0.62, fract(seed * 5.1 + r2 * 0.37))) * (0.6 + 0.5 * hash21(id + 7.7));
          vec3 flatRoom = mix(vec3(0.045, 0.05, 0.055), tone * 1.25 * min(frac + 0.1, 1.0), uNight);
          vec3 point = mix(vec3(0.045, 0.05, 0.055), tone * lit * 1.5, uNight);
          float far = clamp((max(fw.x, fw.y) - 0.08) * 6.0, 0.0, 1.0); // rooms too small to see into
          vec3 inside = point;
          if (far < 1.0) inside = room(inPane, vt, id, seed, lit, tone, step(1.5, style)).rgb;
          vec3 behind = mix(mix(inside, point, far), flatRoom, lod);
          // blinds drawn to different heights (by day they are what you see of most offices)
          float blind = step(0.42, r3) * step(1.0 - (0.15 + 0.6 * fract(r3 * 7.0)), inPane.y);
          vec3 blindCol = vec3(0.62, 0.6, 0.55) * (ambient * 0.9 + uSunCol * sunFace * lit0 * 0.6) * (0.9 + 0.1 * step(0.5, fract(inPane.y * 22.0)));
          blindCol = mix(blindCol, blindCol * 0.25 + tone * 0.55 * lit, uNight);
          behind = mix(behind, blindCol, blind * near * (1.0 - glass * 0.6));
          vec3 tint = mix(vec3(1.0), mix(vec3(0.62, 0.74, 0.8), vColor * 1.25, 0.5), glass);
          vec3 glassCol = mix(behind * tint, refl * mix(vec3(1.0), tint, 0.5), mirror * mix(1.0, 0.75, uNight));
          // spandrel glass on curtain walls: the opaque band at each floor
          if (style > 2.5 && style < 3.5) {
            float band = 1.0 - smoothstep(0.24, 0.27, fr.y);
            glassCol = mix(glassCol, refl * tint * 0.55 + vColor * 0.16 * light, band * 0.75);
            // a louvred plant floor every twenty storeys or so
            float mech = step(mod(id.y + floor(seed * 20.0), 23.0), 0.5) * step(9.5, id.y);
            glassCol = mix(glassCol, vec3(0.12, 0.13, 0.14) * (0.7 + 0.6 * step(0.5, fract(y * 3.0))) * light, mech);
          }
          // glazing bars: a sash in old windows, thin mullions in ribbon windows
          float bars = 0.0;
          if (style < 1.5) bars = max(line(inPane.y, 0.5, 0.03, aa.y / max(hi.y - lo.y, 0.1)), line(inPane.x, 0.5, 0.02, aa.x / max(hi.x - lo.x, 0.1)) * step(0.5, r3));
          else if (style > 1.5 && style < 2.5) bars = line(inPane.x, 0.5, 0.03, aa.x * 2.0);
          glassCol = mix(glassCol, face * 0.55 + 0.02, bars * near * 0.9);
          // sunlight flashing off the glass
          float spec = pow(max(dot(reflect(-uSunDir, gn), view), 0.0), 90.0);
          glassCol += uSunCol * spec * (0.5 + 1.6 * glass) * lit0 * (1.0 - uNight);

          col = mix(face, revealCol, reveal);
          col = mix(col, glassCol, win);

          // ---- plant floors at the top of modern towers: louvres, and a wash of light at night
          if (plant > 0.5) {
            float slat = step(0.45, fract(y * 2.6));
            col = mix(vec3(0.32, 0.34, 0.36), vColor * 0.5, 0.4) * (0.62 + 0.38 * mix(slat, 0.55, clamp(fwidth(y * 2.6), 0.0, 1.0))) * light;
          }

          // ---- Times Square: the lower floors are covered in giant screens, each playing its own loop
          if (screens > 0.5 && y > gf && y < gf + 20.0 + 34.0 * hash21(vec2(seed * 13.0, 6.0)) && plant < 0.5) {
            float pw = 3.0 + floor(hash21(vec2(seed * 11.0, 1.0)) * 4.0), ph = 8.0 + 10.0 * hash21(vec2(seed * 17.0, 2.0));
            vec2 pc = vec2(u / pw, (y - gf) / ph), pid = floor(pc), pf = fract(pc), pa = fwidth(pc) + 0.002;
            // which wall this is (where it starts and which line it stands on), so that no two walls show the same programme
            pid += floor(vec2(dot(vWorld.xz, T.xz) - u * bayM, dot(vWorld.xz, n.xz)) / 2.0 + 0.5) * vec2(3.0, 7.0);
            float on = step(0.2, hash21(pid + seed * 3.3));
            float lit2 = box(pf, vec2(0.025, 0.04), vec2(0.975, 0.96), pa) * on;
            float kind = hash21(pid * 1.3 + 5.0 + seed);
            // each screen cuts to its next picture every few seconds
            float cut = floor(uTime * (0.1 + 0.16 * hash21(pid + 9.0)) + hash21(pid + 4.0) * 7.0);
            float h0 = hash21(pid + cut * 0.37 + 1.0), h1 = hash21(pid + cut * 0.61 + 2.0);
            vec3 ca = mix(vec3(1.0), hue(h0), 0.84), cb = mix(vec3(1.0), hue(h0 + 0.07 + 0.35 * step(0.6, h1)), 0.72), ad;
            float shape = pw * bayM / ph;                    // how much wider than tall the screen is
            vec2 q = (pf - 0.5) * vec2(shape, 1.0);
            if (kind < 0.42) {
              // moving pictures, too far off to make out: slow fields of related colour, something bright passing through
              float n1 = vnoise(pf * vec2(2.0 * shape, 2.6) + vec2(uTime * 0.12, cut * 3.1) + pid);
              float n2 = vnoise(pf * vec2(3.4 * shape, 4.2) - vec2(uTime * 0.08, cut * 1.7) + pid * 2.3);
              ad = mix(ca * 0.22, cb * 0.9, smoothstep(0.25, 0.8, n1));
              ad = mix(ad, vec3(1.0, 0.95, 0.88), smoothstep(0.6, 0.88, n2) * 0.85);
              ad *= 1.0 - 0.55 * dot(pf - 0.5, pf - 0.5) * 2.0;
            } else if (kind < 0.72) {
              // a brand's card: a white mark on a deep colour, a line of type under it
              vec3 ground = ca * (0.3 + 0.35 * h1);
              float r = length(q - vec2(0.0, 0.07)), which = hash21(pid + cut * 1.3 + 6.0), soft = pa.y * 1.5 + 0.004;
              float mark = which < 0.4 ? smoothstep(0.2 + soft, 0.2 - soft, r) * smoothstep(0.11 - soft, 0.11 + soft, r)
                : which < 0.7 ? smoothstep(0.17 + soft, 0.17 - soft, r)
                : box(q, vec2(-0.26, 0.0), vec2(0.26, 0.15), vec2(soft));
              float type = box(pf, vec2(0.22, 0.17), vec2(0.78, 0.25), pa) * step(0.35, hash21(vec2(floor(pf.x * 26.0), pid.x + cut)));
              ad = mix(ground, vec3(1.0), max(mark, type * 0.9));
            } else if (kind < 0.9) {
              // rows of type crawling across a dark ground
              float rowAt = pf.y * 4.0, row = floor(rowAt);
              float x = pf.x * shape * 3.0 + uTime * (0.2 + 0.25 * hash21(vec2(row, pid.x))) * (mod(row, 2.0) * 2.0 - 1.0);
              float letter = step(0.3, hash21(vec2(floor(x * 5.0), row + pid.y * 7.0))) * step(0.12, fract(x * 5.0)) * step(0.22, fract(rowAt)) * step(fract(rowAt), 0.76);
              ad = mix(vec3(0.02, 0.02, 0.04), mix(vec3(1.0), ca, step(1.5, row) * 0.9), letter);
            } else {
              // bold diagonal bands, white and one colour, sliding
              ad = mix(ca * 0.8, vec3(0.97), step(0.5, fract((q.x + pf.y) * 1.6 - uTime * 0.2)));
            }
            // from far away a screen is its average colour; up close it is made of points of light
            ad = mix(ad, mix(ca, cb, 0.5) * 0.55 + 0.1, clamp((max(pa.x * shape, pa.y) - 0.03) * 12.0, 0.0, 1.0) * 0.8);
            vec2 led = fract(vec2(u * bayM, y) * 14.0);
            ad *= mix(1.0, 0.72 + 0.5 * step(0.22, led.x) * step(0.22, led.y), clamp(1.0 - fwidth(y * 14.0) * 2.5, 0.0, 1.0));
            vec3 screenCol = (ad * 0.92 + 0.04) * mix(0.85, 1.5, uNight);
            col = mix(col, mix(vec3(0.03), screenCol, box(pf, vec2(0.04, 0.06), vec2(0.96, 0.94), pa)), lit2);
            win *= 1.0 - lit2;
          }

          // ---- the ground floor: shop fronts, signs, doors, lobbies
          if (y < gf && base < 0.5) {
            float yy = y / gf;
            float unit = u * 0.5, sid = floor(unit), sf = fract(unit);
            vec2 sa = vec2(fwidth(unit), fwidth(yy)) * 0.75 + 0.0015;
            float h1 = hash21(vec2(sid, seed * 71.0)), h2 = hash21(vec2(sid + 13.0, seed * 29.0));
            float lobby = step(0.78, h1);
            vec3 stone = mix(wallCol, vec3(0.3, 0.29, 0.28), 0.35 * masonry + 0.5 * (1.0 - masonry)) * ao * light;
            float shopGlass = box(vec2(sf, yy), vec2(0.07, 0.09), vec2(0.93, mix(0.66, 0.8, lobby)), sa);
            float door = box(vec2(sf, yy), vec2(0.4, 0.02), vec2(0.6, 0.58), sa);
            // a sign board or an awning over each shop, in the shop's own colour
            float board = box(vec2(sf, yy), vec2(0.07, 0.7), vec2(0.93, 0.9), sa) * (1.0 - lobby);
            float pickC = hash21(vec2(sid, 5.0));
            vec3 brand = pickC < 0.2 ? vec3(0.09, 0.1, 0.11) : pickC < 0.36 ? vec3(0.1, 0.24, 0.16) : pickC < 0.5 ? vec3(0.4, 0.09, 0.1) : pickC < 0.62 ? vec3(0.1, 0.15, 0.32) : pickC < 0.76 ? vec3(0.78, 0.76, 0.7) : pickC < 0.88 ? vec3(0.55, 0.36, 0.12) : mix(vec3(0.3), hue(h2), 0.55);
            float stripes = step(0.5, h2) * step(0.5, fract(sf * 14.0)) * 0.25;
            vec3 boardCol = brand * (1.0 - stripes) * (ambient + uSunCol * sunFace * lit0);
            boardCol += (brand * 0.9 + 0.12) * uNight * 1.3 * step(0.3, h2);     // lit signs
            // inside the shop: bright at night, a dim interior with goods by day
            vec3 shopRefl = mirrored(reflect(-view, n), seed);
            vec4 shop = room(vec2(sf, yy / 0.7), vt, vec2(sid, -1.0), seed, 1.0, mix(vec3(1.0, 0.9, 0.72), vec3(0.9, 0.95, 1.0), step(0.5, h2)), 0.0);
            float goods = step(0.5, hash21(floor(vec2(sf * 9.0, yy * 5.0)) + sid)) * step(yy, 0.4);
            vec3 inShop = shop.rgb * (1.0 + 0.9 * uNight) + mix(vec3(0.04), mix(vec3(0.3, 0.27, 0.22), hue(h2 + 0.3), 0.3) * 0.5, goods) * (0.35 + 0.65 * uNight);
            float shopFres = pow(1.0 - max(dot(n, view), 0.0), 5.0);
            vec3 shopCol = mix(inShop, shopRefl, clamp(0.1 + shopFres, 0.0, 1.0) * mix(1.0, 0.4, uNight));
            shopCol = mix(shopCol, shopCol * 0.6, door * (1.0 - box(vec2(sf, yy), vec2(0.42, 0.04), vec2(0.58, 0.56), sa)));
            float frame = max(line(sf, 0.5, 0.012, sa.x) * step(0.6, h2), line(yy, 0.52, 0.012, sa.y) * lobby);
            shopCol = mix(shopCol, vec3(0.08), frame * 0.8);
            vec3 ground = mix(stone, shopCol, shopGlass);
            ground = mix(ground, boardCol, board);
            // a line of shadow under the first-floor band
            ground *= 1.0 - 0.3 * smoothstep(0.9, 0.97, yy);
            float lodG = clamp((max(sa.x, sa.y) - 0.12) * 6.0, 0.0, 1.0);
            vec3 flatGround = mix(stone, mix(vec3(0.1), vec3(1.0, 0.86, 0.62) * 0.9, uNight), 0.5);
            col = mix(ground, flatGround, lodG);
            win = 0.0;
          }

          // ---- the glow at the crown of tall towers at night
          float crown = smoothstep(crownY - max(crownY * 0.07, 6.0), crownY, y) * step(110.0, crownY) * step(0.45, fract(seed * 3.3));
          vec3 crownCol = mix(vec3(1.0, 0.92, 0.75), hue(fract(seed * 11.0)) * 0.7 + 0.3, step(0.7, fract(seed * 17.0)));
          col += crownCol * crown * uNight * (0.35 + 0.5 * plant) * (1.0 - win * 0.6);

          // light show: behind the shock front every window joins in, each building with its own colour and rhythm
          vec2 show = showAt(vWorld.xz);
          if (show.x + show.y > 0.001) {
            float drift = fract(seed * 7.31 + uTime * 0.05);
            float city = fract(seed * 5.3) < 0.12 ? 0.11 : 0.53 + 0.4 * abs(2.0 * drift - 1.0);
            vec3 rgb = mix(vec3(1.0), hue(mix(fract(seed * 7.31 + uTime * 0.07), city, uShowPalette)), 0.85);
            float kind = fract(seed * 3.7), fl = (y - gf) / fh, beat;
            if (kind < 0.34) beat = 0.55 + 0.45 * sin(uTime * 4.0 + seed * 40.0);                       // whole tower pulsing
            else if (kind < 0.67) beat = smoothstep(0.3, 0.7, fract(fl / 14.0 - uTime * 0.6 + seed));   // bands climbing
            else beat = step(y / max(top, 3.4), 0.2 + 0.8 * abs(sin(uTime * (1.2 + 2.0 * hash21(vec2(id.x, seed * 9.0))) + id.x))); // equaliser bars
            float screen = max(win, plant * 0.8);
            col += (rgb * beat * show.y + vec3(0.8, 0.95, 1.0) * show.x * 1.6) * screen * 1.15 + rgb * show.x * 0.22;
          }
        }
        gl_FragColor = vec4(applyFog(col, dist), 1.0);
      }`})}function Rn({emissive:s=[0,0,0],decal:e=!1,doubleSide:t=!1,offset:n=!1,marks:i=!1,surface:r=0}={}){return new yt({defines:{...i?{MARKS:1}:{},SURFACE:r,DRIVE_SIDE:Bd.toFixed(1)},uniforms:{...Be,uEmissive:{value:wn(...s)}},side:t?Xt:Hn,depthTest:!e,depthWrite:!e,polygonOffset:n,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
      attribute vec3 aColor;
      varying vec3 vWorld, vNormal, vColor;
      #ifdef MARKS
        attribute vec4 aMarkA, aMarkB;
        varying vec4 vMarkA, vMarkB;
      #endif
      void main() {
        vec3 p = position, n = normal, c = aColor;
        #ifdef MARKS
          vMarkA = aMarkA; vMarkB = aMarkB;
        #endif
        #ifdef USE_INSTANCING
          p = (instanceMatrix * vec4(p, 1.0)).xyz;
          n = mat3(instanceMatrix) * n;
        #endif
        #ifdef USE_INSTANCING_COLOR
          c *= instanceColor;
        #endif
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorld = wp.xyz; vNormal = n; vColor = c;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      ${qi}
      uniform vec3 uEmissive;
      varying vec3 vWorld, vNormal, vColor;
      #ifdef MARKS
        varying vec4 vMarkA; // across (m, + = right of the drawing direction), along (m), stretch length (m), lane width (m)
        varying vec4 vMarkB; // lanes per direction, flags (1 one-way, 2 junction at start, 4 junction at end), parking line offset, kind (2 = crossing)
      #endif
      void main() {
        vec3 n = normalize(vNormal);
        if (!gl_FrontFacing) n = -n;
        vec3 base = vColor;
        #if SURFACE > 0
        {
          // what the ground is made of shows only on level ground and near enough to matter
          float eye = length(cameraPosition - vWorld);
          float level = step(0.9, abs(n.y));
          // across and along the street grid, which lies 29 degrees off north
          vec2 g = vec2(vWorld.x * 0.8746 + vWorld.z * 0.4848, vWorld.x * 0.4848 - vWorld.z * 0.8746);
          #if SURFACE == 1 || SURFACE == 4
            // flags of concrete (or larger stone pavers): a grid of joints, each flag its own shade
            float cellSize = SURFACE == 1 ? 1.5 : 3.0;
            vec2 c = g / cellSize, cf = fract(c), cw = fwidth(c);
            float joint = max(1.0 - smoothstep(0.0, cw.x * 1.5 + 0.012, min(cf.x, 1.0 - cf.x)), 1.0 - smoothstep(0.0, cw.y * 1.5 + 0.012, min(cf.y, 1.0 - cf.y)));
            float sharp = clamp(1.0 - max(cw.x, cw.y) * 2.2, 0.0, 1.0);
            base *= 1.0 - level * sharp * (0.15 * joint - 0.07 * (hash21(floor(c)) - 0.5));
            base *= 0.95 + 0.1 * vnoise(vWorld.xz * 0.08);                    // stains and wear, at any distance
          #elif SURFACE == 2
            // grass: mottled, faintly striped by the mower, coarse blades up close
            float mottle = fbm(vWorld.xz * 0.035);
            float stripe = step(0.5, fract(g.x / 5.0)) * clamp(1.0 - fwidth(g.x / 5.0) * 2.0, 0.0, 1.0);
            float blades = (vnoise(vWorld.xz * 23.0) - 0.5) * clamp(1.0 - eye / 14.0, 0.0, 1.0);
            base *= 0.84 + 0.34 * mottle + 0.03 * stripe + 0.22 * blades;
            base = mix(base, base * vec3(1.12, 1.06, 0.78), smoothstep(0.55, 0.8, fbm(vWorld.xz * 0.012 + 7.0)) * 0.5); // drier patches
          #elif SURFACE == 3
            // asphalt: grain, darker and lighter patches, a few sealed cracks
            float grain = (vnoise(vWorld.xz * 31.0) - 0.5) * clamp(1.0 - eye / 22.0, 0.0, 1.0);
            float patches = vnoise(g * vec2(0.5, 0.07)) * 0.6 + vnoise(vWorld.xz * 0.045) * 0.4;
            base *= 0.9 + 0.2 * patches + 0.14 * grain;
            // long cracks, sealed with tar, running with the grain of the grid
            float crack = 1.0 - smoothstep(0.0, 0.008, abs(vnoise(g * vec2(0.55, 0.035) + 3.0) - 0.5));
            base *= 1.0 - 0.1 * crack * clamp(1.0 - eye / 40.0, 0.0, 1.0) * level;
          #elif SURFACE == 5
            // a made path: fine gravel in the surface
            float grit = (vnoise(vWorld.xz * 27.0) - 0.5) * clamp(1.0 - eye / 22.0, 0.0, 1.0);
            base *= 0.93 + 0.12 * vnoise(vWorld.xz * 0.12) + 0.13 * grit;
          #elif SURFACE == 6
            // a hillside: how green the vertex colour is says how wooded. Woodland is clumped crowns
            // with dark gaps between them; open ground is mottled; rock shows on the steepest faces.
            float wooded = clamp((base.g - max(base.r, base.b)) * 6.0, 0.0, 1.0);
            float crowns = vnoise(vWorld.xz * 0.11) * 0.6 + vnoise(vWorld.xz * 0.31 + 9.0) * 0.4;
            float stands = fbm(vWorld.xz * 0.012);
            vec3 wood = base * (0.62 + 0.62 * crowns) * (0.86 + 0.3 * stands);
            wood = mix(wood, wood * vec3(1.18, 1.08, 0.72), smoothstep(0.55, 0.85, fbm(vWorld.xz * 0.006 + 3.0)) * 0.45); // lighter stands
            vec3 open = base * (0.9 + 0.2 * vnoise(vWorld.xz * 0.08));
            base = mix(open, wood, wooded);
            float steep = smoothstep(0.62, 0.42, n.y);
            base = mix(base, vec3(0.42, 0.4, 0.37) * (0.8 + 0.4 * vnoise(vWorld.xz * 0.2)), steep * 0.75);
          #endif
        }
        #endif
        #ifdef MARKS
        {
          float across = vMarkA.x, along = vMarkA.y, len = vMarkA.z, lw = vMarkA.w;
          float lanes = vMarkB.x, flags = vMarkB.y, park = vMarkB.z;
          float ax = fwidth(across) + 0.001, ay = fwidth(along) + 0.001;
          float paint = 0.0;
          vec3 paintCol = vec3(0.86, 0.86, 0.83);
          if (vMarkB.w > 1.5) {
            // zebra crossing: bars across the direction people walk
            float s = fract(along / 1.3);
            paint = smoothstep(0.0, ay / 1.3, s) * (1.0 - smoothstep(0.5, 0.5 + ay / 1.3, s));
          } else if (lanes > 0.5) {
            float oneWay = mod(flags, 2.0);
            float j0 = mod(floor(flags / 2.0), 2.0), j1 = mod(floor(flags / 4.0), 2.0);
            // nothing is painted inside a junction
            float open = smoothstep(8.5, 9.5, min(mix(1000.0, along, j0), mix(1000.0, len - along, j1)));
            // dashed dividers between lanes going the same way
            float u = oneWay > 0.5 ? across / lw + lanes * 0.5 : abs(across) / lw;
            float k = floor(u + 0.5);
            float divider = 1.0 - smoothstep(0.07, 0.07 + ax, abs(u - k) * lw);
            divider *= step(0.5, k) * step(k, lanes - 0.5);
            divider *= 1.0 - smoothstep(0.33, 0.33 + ay / 9.0, fract(along / 9.0));
            // solid edge of the kerbside parking lane
            float edge = park > 0.0 ? 0.8 * (1.0 - smoothstep(0.06, 0.06 + ax, abs(abs(across) - park))) : 0.0;
            paint = max(divider, edge) * open;
            // double yellow centre line on two-way streets
            float centre = (1.0 - oneWay) * open * (1.0 - smoothstep(0.06, 0.06 + ax, abs(abs(across) - 0.17)));
            if (centre > paint) { paint = centre; paintCol = vec3(0.86, 0.67, 0.2); }
            // stop lines just short of a junction, on the half of the road driving towards it
            float inLanes = step(abs(across), oneWay > 0.5 ? lanes * lw * 0.5 : lanes * lw);
            float stopEnd = j1 * (1.0 - smoothstep(0.25, 0.25 + ay, abs(len - along - 9.3))) * max(oneWay, step(0.0, across * DRIVE_SIDE));
            float stopStart = (1.0 - oneWay) * j0 * (1.0 - smoothstep(0.25, 0.25 + ay, abs(along - 9.3))) * step(across * DRIVE_SIDE, 0.0);
            float stop = max(stopEnd, stopStart) * inLanes;
            if (stop > paint) { paint = stop; paintCol = vec3(0.86, 0.86, 0.83); }
          }
          // once a line is thinner than a pixel, fade it out rather than let it shimmer
          paint *= clamp(1.5 - max(ax, ay) * 3.0, 0.0, 1.0);
          base = mix(base, paintCol, paint * 0.9);
        }
        #endif
        vec3 col = base * lambert(n, vWorld) + uEmissive * uNight;
        col += vec3(0.35, 0.7, 1.0) * showAt(vWorld.xz).x * 0.55;
        gl_FragColor = vec4(applyFog(col, length(cameraPosition - vWorld)), 1.0);
      }`})}function X2(){return new yt({uniforms:{...Be},side:Xt,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      ${qi}
      varying vec3 vWorld;
      void main() {
        vec3 toCam = cameraPosition - vWorld;
        float dist = length(toCam);
        vec3 view = toCam / dist;
        vec2 p = vWorld.xz;
        float near = clamp(1.0 - dist / 2200.0, 0.0, 1.0);
        float w = sin(p.x * 0.09 + uTime * 0.9) * sin(p.y * 0.12 - uTime * 0.7)
                + 0.5 * sin((p.x + p.y) * 0.33 + uTime * 1.6);
        vec3 deep = vec3(0.13, 0.27, 0.36), shallow = vec3(0.2, 0.37, 0.46);
        vec3 col = mix(deep, shallow, 0.5 + 0.22 * w * near) * (uSkyCol * 1.5 + uSunCol * 0.35);
        float fres = pow(1.0 - max(view.y, 0.0), 4.0);
        col = mix(col, uFogCol, fres * 0.55);
        vec3 nrm = normalize(vec3(0.05 * w * near, 1.0, 0.05 * w * near));
        float glint = pow(max(dot(reflect(-uSunDir, nrm), view), 0.0), 180.0);
        col += uSunCol * glint * 0.9;
        gl_FragColor = vec4(applyFog(col, dist), 1.0);
      }`})}function q2(){return new yt({uniforms:{...Be,uScale:{value:600},uSize:{value:7}},transparent:!0,depthWrite:!1,blending:vi,vertexShader:`
      uniform float uScale, uSize, uFogDensity;
      varying float vFade;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float d = max(-mv.z, 0.1);
        gl_PointSize = clamp(uSize * uScale / d, 2.4, 30.0);
        float f = d * uFogDensity;
        vFade = exp(-f * f);
      }`,fragmentShader:`
      uniform float uNight;
      varying float vFade;
      void main() {
        float r = length(gl_PointCoord - 0.5) * 2.0;
        float a = smoothstep(1.0, 0.0, r);
        gl_FragColor = vec4(vec3(1.0, 0.72, 0.4) * a * (0.35 + a) * uNight * vFade, 1.0);
      }`})}function Bx(s,e=.25,t=0){return new yt({uniforms:{...Be,uMap:{value:s},uGloss:{value:e},uGlow:{value:t}},vertexShader:`
      varying vec3 vWorld, vNormal, vColor;
      varying vec2 vUv;
      void main() {
        vec3 p = position;
        vNormal = normal;
        #ifdef USE_INSTANCING
          p = (instanceMatrix * vec4(p, 1.0)).xyz;
          vNormal = mat3(instanceMatrix) * normal;
        #endif
        vColor = vec3(1.0);
        #ifdef USE_INSTANCING_COLOR
          vColor = instanceColor;
        #endif
        vUv = uv;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      ${qi}
      uniform sampler2D uMap;
      uniform float uGloss, uGlow;
      varying vec3 vWorld, vNormal, vColor;
      varying vec2 vUv;
      void main() {
        vec3 n = normalize(vNormal);
        vec3 toCam = cameraPosition - vWorld;
        float dist = length(toCam);
        vec3 albedo = texture2D(uMap, vUv).rgb * vColor;
        vec3 col = albedo * lambert(n, vWorld) + albedo * vec3(1.0, 0.9, 0.72) * (uGlow * uNight);
        // a touch of paint gloss from the sun (none for trees)
        float spec = pow(max(dot(reflect(-uSunDir, n), toCam / dist), 0.0), 40.0);
        col += uSunCol * spec * uGloss * (1.0 - uNight);
        gl_FragColor = vec4(applyFog(col, dist), 1.0);
      }`})}function Y2(s,{ground:e=0,height:t=100,accent:n=[1,.9,.72],seed:i=0,windows:r=0}={}){return new yt({uniforms:{...Be,uMap:{value:s},uSpan:{value:new I(e,t,i)},uAccent:{value:wn(...n)},uWindows:{value:r}},vertexShader:`
      varying vec3 vWorld, vNormal;
      varying vec2 vUv;
      void main() {
        vNormal = normal;
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      ${qi}
      uniform sampler2D uMap;
      uniform vec3 uSpan, uAccent;
      uniform float uWindows;
      varying vec3 vWorld, vNormal;
      varying vec2 vUv;
      void main() {
        vec3 n = normalize(vNormal);
        vec3 toCam = cameraPosition - vWorld;
        float dist = length(toCam);
        vec3 albedo = texture2D(uMap, vUv).rgb;
        vec3 col = albedo * lambert(n, vWorld);
        float spec = pow(max(dot(reflect(-uSunDir, n), toCam / dist), 0.0), 40.0);
        col += uSunCol * spec * 0.08 * (1.0 - uNight);
        if (uNight > 0.001) {
          float h = clamp((vWorld.y - uSpan.x) / uSpan.y, 0.0, 1.0);
          // floodlights stand on the setbacks and shine up: the shaft is dim, the crown bright
          float wash = 0.2 + 1.05 * smoothstep(0.42, 0.9, h);
          vec3 washCol = mix(vec3(1.0, 0.9, 0.72), uAccent, smoothstep(0.78, 0.9, h));
          col += albedo * washCol * wash * uNight;
          // windows: one in three or so still lit, floor by floor
          float lum = dot(albedo, vec3(0.3, 0.59, 0.11));
          float opening = smoothstep(0.3, 0.17, lum);
          vec3 cell = floor(vec3(vWorld.x / 3.4, vWorld.y / 3.7, vWorld.z / 3.4));
          float lit = step(0.66, hash21(cell.xz * 1.3 + cell.y * 17.7 + uSpan.z));
          vec3 lamp = mix(vec3(1.0, 0.78, 0.46), vec3(0.85, 0.92, 1.0), step(0.75, hash21(cell.xz + cell.y * 3.1 + 5.0)));
          col += lamp * opening * lit * uNight * uWindows * (1.0 - 0.6 * smoothstep(0.8, 0.95, h));
        }
        gl_FragColor = vec4(applyFog(col, dist), 1.0);
      }`})}function $2(){return new yt({uniforms:{...Be},vertexShader:`
      attribute vec3 aColor;
      attribute vec3 aPart; // x: 0 body, 1 left leg, 2 right leg, 3 left arm, 4 right arm; y: height of the joint it swings from; z: 1 if the clothing tint applies
      attribute vec3 aAnim; // per person: walk phase (radians), swing amount 0..1, unused
      varying vec3 vWorld, vNormal, vColor;
      void main() {
        float swing = sin(aAnim.x) * aAnim.y * 0.62;
        float id = aPart.x;
        // left leg and right arm go forward together, and the other pair opposite
        float ang = (id > 0.5 && id < 1.5) || id > 3.5 ? swing : (id > 1.5 && id < 3.5 ? -swing : 0.0);
        float c = cos(ang), s = sin(ang);
        vec3 p = position, n = normal;
        p.y -= aPart.y;
        p.yz = vec2(c * p.y - s * p.z, s * p.y + c * p.z);
        n.yz = vec2(c * n.y - s * n.z, s * n.y + c * n.z);
        p.y += aPart.y + abs(sin(aAnim.x)) * 0.03 * aAnim.y;
        vec3 tint = vec3(1.0);
        #ifdef USE_INSTANCING_COLOR
          tint = instanceColor;
        #endif
        vColor = aColor * mix(vec3(1.0), tint, aPart.z);
        vec4 wp = modelMatrix * instanceMatrix * vec4(p, 1.0);
        vWorld = wp.xyz;
        vNormal = mat3(instanceMatrix) * n;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      ${qi}
      varying vec3 vWorld, vNormal, vColor;
      void main() {
        vec3 n = normalize(vNormal);
        vec3 col = vColor * lambert(n, vWorld);
        gl_FragColor = vec4(applyFog(col, length(cameraPosition - vWorld)), 1.0);
      }`})}function K2(s,e,t,n,i){return new yt({uniforms:{...Be,uMap:{value:s},uPosTex:{value:e},uNorTex:{value:t},uVerts:{value:n},uWidth:{value:i}},vertexShader:`
      uniform highp sampler2D uPosTex;
      uniform highp sampler2D uNorTex;
      uniform int uVerts, uWidth;
      attribute vec3 aAnim; // first frame of the clip, number of frames in it, position within it 0..1
      varying vec3 vWorld, vNormal, vColor;
      varying vec2 vUv;
      ivec2 cell(int frame) {
        int i = frame * uVerts + gl_VertexID;
        return ivec2(i % uWidth, i / uWidth);
      }
      void main() {
        int count = max(int(aAnim.y), 1), first = int(aAnim.x);
        float f = fract(aAnim.z) * float(count);
        int f0 = min(int(f), count - 1), f1 = (f0 + 1) % count;
        float k = fract(f);
        vec3 p = mix(texelFetch(uPosTex, cell(first + f0), 0).xyz, texelFetch(uPosTex, cell(first + f1), 0).xyz, k);
        vec3 n = mix(texelFetch(uNorTex, cell(first + f0), 0).xyz, texelFetch(uNorTex, cell(first + f1), 0).xyz, k) * 2.0 - 1.0;
        vColor = vec3(1.0);
        #ifdef USE_INSTANCING_COLOR
          vColor = instanceColor;
        #endif
        vUv = uv;
        vec4 wp = modelMatrix * instanceMatrix * vec4(p, 1.0);
        vWorld = wp.xyz;
        vNormal = mat3(instanceMatrix) * n;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      ${qi}
      uniform sampler2D uMap;
      varying vec3 vWorld, vNormal, vColor;
      varying vec2 vUv;
      void main() {
        vec3 n = normalize(vNormal);
        vec3 col = texture2D(uMap, vUv).rgb * vColor * lambert(n, vWorld);
        gl_FragColor = vec4(applyFog(col, length(cameraPosition - vWorld)), 1.0);
      }`})}function Z2(){return new yt({uniforms:{...Be},side:Xt,transparent:!0,depthWrite:!1,blending:vi,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
      attribute vec3 aColor;
      varying vec3 vColor;
      varying float vDist;
      void main() {
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        vColor = aColor;
        vDist = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      ${qi}
      varying vec3 vColor;
      varying float vDist;
      void main() {
        float f = vDist * uFogDensity;
        gl_FragColor = vec4(vColor * (exp(-f * f) * uNight), 1.0);
      }`})}function j2(){return new yt({uniforms:{...Be},side:sn,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      ${qi}
      ${Ox}
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        vec3 col = skyAt(d);
        float sd = max(dot(d, uSunDir), 0.0);
        col += mix(vec3(1.0, 0.93, 0.78) * pow(sd, 900.0) * 3.0, vec3(0.9, 0.93, 1.0) * (smoothstep(0.99982, 0.9999, sd) * (0.95 + 0.5 * vnoise(d.xz * 70.0 + d.y * 31.0)) + pow(sd, 700.0) * 0.1), uNight);
        vec3 g = floor(d * 420.0);
        float s = fract(sin(dot(g, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
        col += vec3(0.9, 0.95, 1.0) * step(0.9985, s) * smoothstep(0.06, 0.35, d.y) * uNight * (0.4 + 0.6 * fract(s * 91.0));
        gl_FragColor = vec4(col, 1.0);
      }`})}function k0(s,e){if(!s||!e)return{H:()=>0,flatAt:()=>!0,meta:null,grids:[]};const t=s.grids.map(a=>({...a,data:new Int16Array(e,a.offset,a.nx*a.nz)})),n=s.unit,i=(a,l,c)=>{const h=(l-a.x0)/a.cell,u=(c-a.z0)/a.cell;if(h<0||u<0||h>a.nx-1||u>a.nz-1)return null;const f=Math.min(a.nx-2,Math.floor(h)),d=Math.min(a.nz-2,Math.floor(u)),p=h-f,x=u-d,m=d*a.nx+f,g=a.data[m],v=a.data[m+1],y=a.data[m+a.nx],_=a.data[m+a.nx+1];return(p+x<=1?g+(v-g)*p+(y-g)*x:_+(y-_)*(1-p)+(v-_)*(1-x))*n},r=(a,l)=>{for(const c of t){const h=i(c,a,l);if(h!=null)return h}return 0};return{H:r,flatAt:(a,l,c=0)=>{if(r(a,l)>.005)return!1;if(c>0){for(const[h,u]of[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]])if(r(a+h*c,l+u*c)>.005)return!1}return!0},meta:s,grids:t}}async function J2(s="/"){try{const e=await(await fetch(`${s}terrain.json`)).json(),t=await(await fetch(`${s}${e.file}`)).arrayBuffer(),n=k0(e,t);return e.cover&&(n.cover=new Uint8Array(await(await fetch(`${s}${e.cover.file}`)).arrayBuffer())),n}catch{return k0(null,null)}}const Q2=[{type:"starferry",speed:5.2,pause:14,offsets:[0,.5],pts:[[-590,640],[-420,470],[-120,230],[100,75],[128,52]]},{type:"starferry",speed:5.2,pause:14,offsets:[.2,.7],pts:[[905,985],[700,700],[400,300],[200,110],[160,75]]},{type:"junk",speed:2.6,pause:0,offsets:[0,.31,.62],pts:[[-1250,420],[-600,380],[100,400],[800,520],[1500,640],[1900,700]]},{type:"junk",speed:2.2,pause:0,offsets:[.15,.6],pts:[[-1500,150],[-700,230],[-50,300],[520,330]]},{type:"starferry",speed:6.2,pause:0,offsets:[.08,.41,.77],pts:[[-1900,300],[-900,330],[0,350],[900,450],[1900,620]]},{type:"starferry",speed:5.6,pause:0,offsets:[.22,.68],pts:[[-1200,470],[-400,500],[300,540],[1100,640],[1500,700]]},{type:"starferry",speed:5.4,pause:14,offsets:[.1,.6],pts:[[-590,640],[-200,480],[500,260],[1150,60],[1500,-180]]},{type:"starferry",speed:5,pause:0,offsets:[.3,.8],pts:[[-1300,250],[-1500,-200],[-1500,-700]]},{type:"junk",speed:2.4,pause:0,offsets:[.35,.85],pts:[[-300,200],[500,180],[1200,250]]},{type:"starferry",speed:5.8,pause:0,offsets:[.05,.55],pts:[[1e3,520],[1500,300],[1900,-100],[2100,-500]]}],eA={starferry:1.1,junk:.9},tA={starferry:[1,1,1],junk:[1,1,1]},nA=Q2.map(s=>{const e=[0];for(let i=1;i<s.pts.length;i++)e.push(e[i-1]+Math.hypot(s.pts[i][0]-s.pts[i-1][0],s.pts[i][1]-s.pts[i-1][1]));const t=e[e.length-1],n=t/s.speed+s.pause;return{...s,cum:e,len:t,leg:n,round:2*n}});function iA(s,e=null,t=[]){t.length=0;for(const n of nA)e&&!(e.has?e.has(n.type):e.includes(n.type))||n.offsets.forEach((i,r)=>{let o=(s/n.round+i)%1;o<0&&(o+=1);const a=o>=.5,l=(a?o-.5:o)*n.round,c=Math.min(n.len,Math.max(0,l-n.pause/2)*n.speed),h=a?n.len-c:c;let u=1;for(;u<n.cum.length-1&&n.cum[u]<h;)u++;const f=(h-n.cum[u-1])/Math.max(n.cum[u]-n.cum[u-1],1e-6),d=n.pts[u-1],p=n.pts[u];let x=p[0]-d[0],m=p[1]-d[1];a&&n.type!=="starferry"&&(x=-x,m=-m);const v=s*.7+r*2.1+n.len;t.push({x:d[0]+(p[0]-d[0])*f,y:-(eA[n.type]||1)+.12*Math.sin(v),z:d[1]+(p[1]-d[1])*f,h:Math.atan2(x,-m),pitch:.012*Math.sin(v*.8),type:n.type,tint:tA[n.type]||[1,1,1],boat:!0})});return t}const Vx={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Gx(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=lA(s,e,r,t)),s.length>80*t){a=c=s[0],l=h=s[1];for(let p=t;p<i;p+=t)u=s[p],f=s[p+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Ia(r,o,t,a,l,d,0),o}};function Gx(s,e,t,n,i){let r,o;if(i===yA(s,e,t,n)>0)for(r=e;r<t;r+=n)o=B0(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=B0(r,s[r],s[r+1],o);return o&&Jh(o,o.next)&&(La(o),o=o.next),o}function or(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Jh(t,t.next)||Tt(t.prev,t,t.next)===0)){if(La(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ia(s,e,t,n,i,r,o){if(!s)return;!o&&r&&dA(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?rA(s,n,i,r):sA(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),La(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=oA(or(s),e,t),Ia(s,e,t,n,i,r,2)):o===2&&aA(s,e,t,n,i,r):Ia(or(s),e,t,n,i,r,1);break}}}function sA(s){const e=s.prev,t=s,n=s.next;if(Tt(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=i>r?i>o?i:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c;let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Xr(i,a,r,l,o,c,p.x,p.y)&&Tt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function rA(s,e,t,n){const i=s.prev,r=s,o=s.next;if(Tt(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,p=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,g=Nf(d,p,e,t,n),v=Nf(x,m,e,t,n);let y=s.prevZ,_=s.nextZ;for(;y&&y.z>=g&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Xr(a,h,l,u,c,f,y.x,y.y)&&Tt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&Xr(a,h,l,u,c,f,_.x,_.y)&&Tt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Xr(a,h,l,u,c,f,y.x,y.y)&&Tt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&Xr(a,h,l,u,c,f,_.x,_.y)&&Tt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function oA(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Jh(i,r)&&Hx(i,n,n.next,r)&&Pa(i,r)&&Pa(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),La(n),La(n.next),n=s=r),n=n.next}while(n!==s);return or(n)}function aA(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gA(o,a)){let l=Wx(o,a);o=or(o,o.next),l=or(l,l.next),Ia(o,e,t,n,i,r,0),Ia(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function lA(s,e,t,n){const i=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=Gx(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(mA(c));for(i.sort(cA),r=0;r<i.length;r++)t=hA(i[r],t);return t}function cA(s,e){return s.x-e.x}function hA(s,e){const t=uA(s,e);if(!t)return e;const n=Wx(t,s);return or(n,n.next),or(t,t.next)}function uA(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,i=t.x<t.next.x?t:t.next,f===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&Xr(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Pa(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&fA(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function fA(s,e){return Tt(s.prev,s,e.prev)<0&&Tt(e.next,s,s.next)<0}function dA(s,e,t,n){let i=s;do i.z===0&&(i.z=Nf(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,pA(i)}function pA(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function Nf(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function mA(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Xr(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function gA(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!xA(s,e)&&(Pa(s,e)&&Pa(e,s)&&vA(s,e)&&(Tt(s.prev,s,e.prev)||Tt(s,e.prev,e))||Jh(s,e)&&Tt(s.prev,s,s.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Jh(s,e){return s.x===e.x&&s.y===e.y}function Hx(s,e,t,n){const i=ql(Tt(s,e,t)),r=ql(Tt(s,e,n)),o=ql(Tt(t,n,s)),a=ql(Tt(t,n,e));return!!(i!==r&&o!==a||i===0&&Xl(s,t,e)||r===0&&Xl(s,n,e)||o===0&&Xl(t,s,n)||a===0&&Xl(t,e,n))}function Xl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ql(s){return s>0?1:s<0?-1:0}function xA(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Hx(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Pa(s,e){return Tt(s.prev,s,s.next)<0?Tt(s,e,s.next)>=0&&Tt(s,s.prev,e)>=0:Tt(s,e,s.prev)<0||Tt(s,s.next,e)<0}function vA(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Wx(s,e){const t=new Uf(s.i,s.x,s.y),n=new Uf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function B0(s,e,t,n){const i=new Uf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function La(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Uf(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function yA(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}const V0=500,$u=()=>new Promise(s=>setTimeout(s));function G0(s){let e=0;for(let t=0,n=s.length-2;t<s.length;n=t,t+=2)e+=s[n]*s[t+1]-s[t]*s[n+1];return e/2}function H0(s){const e=s.length/2,t=new Array(s.length);for(let n=0;n<e;n++)t[2*n]=s[2*(e-1-n)],t[2*n+1]=s[2*(e-1-n)+1];return t}function _A(s){let e=0,t=0,n=0;for(let i=0,r=s.length-2;i<s.length;r=i,i+=2){const o=s[r]*s[i+1]-s[i]*s[r+1];e+=(s[r]+s[i])*o,t+=(s[r+1]+s[i+1])*o,n+=o}return Math.abs(n)<1e-6?[s[0],s[1]]:[e/(3*n),t/(3*n)]}function Xx(s,e){const t=G0(s.p)<0?H0(s.p):s.p,n=(s.o||[]).map(b=>G0(b)>0?H0(b):b),i=s.m||0,r=s.r&&!n.length?s.r:0,o=s.h-r,a=s.e||0,l=Math.round(s.s/1e3*255),c=s.g?255:0,h=s.c>>16&255,u=s.c>>8&255,f=s.c&255,d=s.rc!=null?s.rc:null,p=d!=null?d>>16&255:Math.round(h*.35+78),x=d!=null?d>>8&255:Math.round(u*.35+77),m=d!=null?d&255:Math.round(f*.35+75),g=s.st||0,v=[3.2,2.7,3,1.6,3,1.8][g]*(.9+.2*(s.s/1e3*7.3%1)),y=g+(s.cr?8:0)+(s.ts?16:0),_=s.t||s.h,T=b=>{const C=b.length/2;for(let D=0;D<C;D++){const N=(D+1)%C,U=b[2*D],H=b[2*D+1],O=b[2*N],z=b[2*N+1],F=O-U,K=z-H,$=Math.hypot(F,K);if($<.05)continue;const Q=Math.round(K/$*127),ue=Math.round(-F/$*127),ve=$<1.4?0:Math.max(1,Math.round($/v)),W=e.pos.length/3;e.pos.push(U,i+a,H,O,i+a,z,O,o+a,z,U,o+a,H),e.uv.push(0,i,i,o,ve,i,i,o,ve,o,i,o,0,o,i,o);for(let ee=0;ee<4;ee++)e.nor.push(Q,0,ue),e.col.push(h,u,f),e.info.push(l,0,c,y),e.b.push(_,ve?$/ve:$);e.idx.push(W,W+2,W+1,W,W+3,W+2)}};T(t);for(const b of n)T(b);const S=n.length?t.concat(...n):t;let w=null;if(n.length){w=[];let b=t.length/2;for(const C of n)w.push(b),b+=C.length/2}const A=Vx.triangulate(S,w,2),M=(b,C,D,N,U,H)=>{const O=e.pos.length/3;for(let z=0;z<S.length;z+=2)e.pos.push(S[z],b+a,S[z+1]),e.nor.push(0,C?127:-127,0),e.col.push(D,N,U),e.info.push(l,H,c,y),e.uv.push(0,b,b,b),e.b.push(_,1);for(let z=0;z<A.length;z+=3){const F=A[z],K=A[z+1],$=A[z+2];(S[2*K]-S[2*F])*(S[2*$+1]-S[2*F+1])-(S[2*K+1]-S[2*F+1])*(S[2*$]-S[2*F])>0===C?e.idx.push(O+F,O+$,O+K):e.idx.push(O+F,O+K,O+$)}};if(r||M(o,!0,p,x,m,255),i>.5&&M(i,!1,Math.round(h*.6),Math.round(u*.6),Math.round(f*.6),255),r){const[b,C]=_A(t),D=t.length/2;for(let N=0;N<D;N++){const U=(N+1)%D,H=t[2*N],O=t[2*N+1],z=t[2*U],F=t[2*U+1],K=b-H,$=r,Q=C-O,ue=z-H,ve=F-O;let W=$*ve,ee=Q*ue-K*ve,he=-$*ue;const le=Math.hypot(W,ee,he)||1,Pe=ee<0,Ne=(Pe?-127:127)/le,Ie=e.pos.length/3;e.pos.push(H,o+a,O,b,s.h+a,C,z,o+a,F);for(let q=0;q<3;q++)e.nor.push(Math.round(W*Ne),Math.round(ee*Ne),Math.round(he*Ne)),e.col.push(p,x,m),e.info.push(l,255,c,y),e.uv.push(0,o,o,o),e.b.push(_,1);Pe?e.idx.push(Ie,Ie+2,Ie+1):e.idx.push(Ie,Ie+1,Ie+2)}}}function MA(s,e){const t={pos:[],nor:[],col:[],uv:[],info:[],b:[],idx:[]};for(const n of s)Xx(n,t);return new tt(qx(t),e)}function qx(s){const e=new Ve;e.setAttribute("position",new Ce(new Float32Array(s.pos),3)),e.setAttribute("normal",new Ce(new Int8Array(s.nor),3,!0)),e.setAttribute("aColor",new Ce(new Uint8Array(s.col),3,!0)),e.setAttribute("aUv",new Ce(new Float32Array(s.uv),4)),e.setAttribute("aInfo",new Ce(new Uint8Array(s.info),4,!0)),e.setAttribute("aB",new Ce(new Float32Array(s.b),2));const t=s.pos.length/3;return e.setIndex(new Ce(t>65535?new Uint32Array(s.idx):new Uint16Array(s.idx),1)),e.computeBoundingSphere(),e}const Uo=()=>({pos:[],col:[],idx:[]});function Ku(s,e=!0){const t=new Ve,n=s.pos.length/3;t.setAttribute("position",new Ce(new Float32Array(s.pos),3));const i=new Int8Array(n*3);for(let r=0;r<n;r++)i[3*r+1]=127;return t.setAttribute("normal",new Ce(i,3,!0)),e&&t.setAttribute("aColor",new Ce(new Uint8Array(s.col),3,!0)),s.ma&&(t.setAttribute("aMarkA",new Ce(new Float32Array(s.ma),4)),t.setAttribute("aMarkB",new Ce(new Float32Array(s.mb),4))),t.setIndex(new Ce(n>65535?new Uint32Array(s.idx):new Uint16Array(s.idx),1)),t.computeBoundingSphere(),t}function Zu(s,e,t,n=0){let i=e.p,r=null;if(e.o){r=[];let l=e.p.length/2;i=e.p.slice();for(const c of e.o){r.push(l),l+=c.length/2;for(const h of c)i.push(h)}}const o=Vx.triangulate(i,r,2),a=s.pos.length/3;for(let l=0;l<i.length;l+=2)s.pos.push(i[l],n,i[l+1]),s.col.push(t[0],t[1],t[2]);for(let l=0;l<o.length;l+=3){const c=o[l],h=o[l+1],u=o[l+2];(i[2*h]-i[2*c])*(i[2*u+1]-i[2*c+1])-(i[2*h+1]-i[2*c+1])*(i[2*u]-i[2*c])>0?s.idx.push(a+c,a+u,a+h):s.idx.push(a+c,a+h,a+u)}}const Fo=()=>({pos:[],col:[],idx:[],ma:[],mb:[]}),Ff={lw:0,lanes:0,flags:0,park:0,kind:0},wA={lw:0,lanes:0,flags:0,park:0,kind:2},W0=(s,e)=>Math.round(s*10)*100003+Math.round(e*10);function Yl(s,e,t,n,i,r,o=Ff,a=0,l=e.length/2-1,c=null){if(l-a<1)return;const h=t/2,u=s.pos.length/3;let f=0,d=0;const p=n?[]:null;if(s.ma)for(let x=a;x<l;x++)f+=Math.hypot(e[2*x+2]-e[2*x],e[2*x+3]-e[2*x+1]);for(let x=a;x<=l;x++){const m=e[2*x],g=e[2*x+1];let v=0,y=0,_=0,T=0;if(x>a){v=m-e[2*x-2],y=g-e[2*x-1];const C=Math.hypot(v,y)||1;d+=C,v/=C,y/=C}if(x<l){_=e[2*x+2]-m,T=e[2*x+3]-g;const C=Math.hypot(_,T)||1;_/=C,T/=C}x===a&&(v=_,y=T),x===l&&(_=v,T=y);let S=v+_,w=y+T;const A=Math.hypot(S,w);A<1e-4?(S=_,w=T):(S/=A,w/=A);const M=Math.min(1/Math.max(S*_+w*T,.4),2.2)*h,b=(n?n[x]:0)+(c?c[x]:0)+i;if(s.pos.push(m-w*M,b,g+S*M,m+w*M,b,g-S*M),s.col.push(r[0],r[1],r[2],r[0],r[1],r[2]),p&&p.push(m-w*M,g+S*M,m+w*M,g-S*M,b,d,n[x]),s.ma&&(s.ma.push(h,d,f,o.lw,-h,d,f,o.lw),s.mb.push(o.lanes,o.flags,o.park,o.kind,o.lanes,o.flags,o.park,o.kind)),x<l){const C=u+2*(x-a);s.idx.push(C,C+2,C+1,C+1,C+2,C+3)}}p&&SA(s,p,f,o.flags)}const bA=[46,48,52],X0=[128,126,120];function SA(s,e,t,n){const i=e.length/7,r=a=>{const l=7*a,c=e[l+4],h=e[l+5],u=e[l+6],f=Math.min(n&2?h:1e3,n&4?t-h:1e3),d=Math.min(.9,Math.max(0,u-.3))*Math.min(1,Math.max(0,(f-10)/8));return{rx:e[l],rz:e[l+1],lx:e[l+2],lz:e[l+3],top:c+d,under:c-Math.min(.9,Math.max(0,u-.02))}},o=(a,l)=>{const c=s.pos.length/3;for(let h=0;h<i;h++)if(s.pos.push(...l(r(h))),s.col.push(...a,...a),s.ma&&(s.ma.push(0,0,0,0,0,0,0,0),s.mb.push(0,0,0,0,0,0,0,0)),h<i-1){const u=c+2*h;s.idx.push(u,u+2,u+1,u+1,u+2,u+3)}};o(bA,a=>[a.rx,a.under,a.rz,a.lx,a.under,a.lz]),o(X0,a=>[a.rx,a.top,a.rz,a.rx,a.under,a.rz]),o(X0,a=>[a.lx,a.top,a.lz,a.lx,a.under,a.lz])}function AA(s,e,t){const n=s.c===0?0:2.25;let i,r,o;return s.o?(i=s.l,r=Math.min(3.4,(s.w-2*n)/i),o=i*r/2):(i=Math.max(1,Math.floor(s.l/2)),r=Math.min(3.4,(s.w/2-n)/i),o=i*r),(s.c!==1||s.w/2-o<1.6)&&(o=0),{lw:r,lanes:i,flags:(s.o?1:0)+(e?2:0)+(t?4:0),park:o,kind:0}}const ju={park:[108,143,84],grass:[120,155,92],garden:[102,145,87],wood:[77,117,69],pitch:[92,153,97],play:[184,163,128],pier:[148,145,138],plaza:[176,173,166]},$l=[[74,76,81],[171,168,160],[192,191,186]],Yx=[150,149,145],TA=Yx,zo=[TA,[58,96,54],[112,148,88]];function EA(s){const e=[],t=[],n=[],[i,r]=s.grids,o=s.meta.unit,a=s.cover,l=(h,u,f)=>{const d=new Int32Array(h.nx*h.nz).fill(-1),p=(x,m)=>{const g=m*h.nx+x;if(d[g]>=0)return d[g];const v=h.data[g]*o;e.push(h.x0+x*h.cell,v,h.z0+m*h.cell);const y=f(g,v,x,m);return t.push(y[0],y[1],y[2]),d[g]=e.length/3-1};for(let x=0;x<h.nz-1;x++)for(let m=0;m<h.nx-1;m++){const g=x*h.nx+m;if(!(h.data[g]||h.data[g+1]||h.data[g+h.nx]||h.data[g+h.nx+1]))continue;if(u){const S=h.x0+(m+.5)*h.cell,w=h.z0+(x+.5)*h.cell;if(S>u.x0&&S<u.x1&&w>u.z0&&w<u.z1)continue}const v=p(m,x),y=p(m+1,x),_=p(m,x+1),T=p(m+1,x+1);n.push(v,_,y,y,_,T)}};if(l(i,null,(h,u)=>zo[a?a[h]:u>1.5?1:0]||zo[0]),r){const h={x0:i.x0,x1:i.x0+(i.nx-1)*i.cell,z0:i.z0,z1:i.z0+(i.nz-1)*i.cell};l(r,h,(u,f)=>f>6?zo[1]:f>2?zo[2]:zo[0])}if(!n.length)return null;const c=new Ve;return c.setAttribute("position",new Ce(new Float32Array(e),3)),c.setAttribute("aColor",new Ce(new Uint8Array(t),3,!0)),c.setIndex(new Ce(new Uint32Array(n),1)),c.computeVertexNormals(),c.computeBoundingSphere(),new tt(c,Rn({surface:6}))}async function CA(s,e,t=()=>{},n=new Set,i=null){const r=i?i.H:()=>0,o={triangles:0,buildings:s.buildings.length,roads:s.roads.length,trees:s.trees.length/3};{const w=new bi(6e4,6e4);w.rotateX(-Math.PI/2);const A=new Uint8Array(4*3);for(let b=0;b<4;b++)A.set(Yx,b*3);w.setAttribute("aColor",new Ce(A,3,!0));const M=new tt(w,Rn({surface:1}));M.renderOrder=-50,M.frustumCulled=!1,e.add(M)}if(i&&i.grids.length){const w=EA(i);w&&(w.name="Terrain",w.renderOrder=-49.5,w.frustumCulled=!1,w.layers.enable(1),e.add(w),o.triangles+=w.geometry.index.count/3)}const a=w=>{if(!i)return!0;for(let A=0;A<w.length;A+=2)if(r(w[A],w[A+1])>.02)return!1;return!0};t("铺设公园与河道…");const l=Uo(),c=Uo(),h=Uo();for(const w of s.areas)if(!(w.k!=="water"&&!a(w.p)))if(w.k==="water")Zu(c,w,[0,0,0]);else if(w.k==="pier"||w.k==="plaza")Zu(h,w,ju[w.k]);else{const A=ju[w.k]||ju.grass,M=(Math.abs(w.p[0]*13.1+w.p[1]*7.7)%1-.5)*14;Zu(l,w,[A[0]+M,A[1]+M,A[2]+M*.6])}const u=(w,A,M)=>{if(!w.pos.length)return null;const b=new tt(Ku(w),M);return b.renderOrder=A,b.frustumCulled=!1,e.add(b),o.triangles+=w.idx.length/3,b};u(l,-49,Rn({decal:!0,doubleSide:!0,surface:2})),u(c,-48,X2()),u(h,-47,Rn({decal:!0,doubleSide:!0,surface:4})),await $u(),t("铺设路网…");const f=[Fo(),Uo(),Fo()],d=Fo(),p=[Fo(),Uo(),Fo()],x=[],m=new Map;for(const w of s.roads)if(!(w.k!==0||w.c>2))for(let A=0;A<w.p.length;A+=2){const M=W0(w.p[A],w.p[A+1]);m.set(M,(m.get(M)||0)+(A===0||A===w.p.length-2?1:2))}const g=(w,A)=>m.get(W0(w.p[2*A],w.p[2*A+1]))>=3;for(const w of s.roads){const A=w.y&&w.y.some(O=>O>.3),M=w.g||null,b=A?d:M?p[w.k]:f[w.k],C=A?w.y:null,D=A?.15:M?[.09,.06,.12][w.k]:0;if(w.k===1)Yl(b,w.p,w.w,C,D,$l[1],Ff,0,w.p.length/2-1,M);else if(w.k===2)Yl(b,w.p,w.w,C,D,$l[0],wA,0,w.p.length/2-1,M);else if(w.c>2)Yl(b,w.p,w.w,C,D,$l[0],Ff,0,w.p.length/2-1,M);else{const O=w.p.length/2-1;let z=0;for(let F=1;F<=O;F++)F<O&&!g(w,F)||(Yl(b,w.p,w.w,C,D,$l[0],AA(w,g(w,z),g(w,F)),z,F,M),z=F)}const N=w.k===1&&!A;if(!N&&(w.k!==0||w.w<7))continue;let U=20,H=1;for(let O=0;O+3<w.p.length;O+=2){const z=w.p[O],F=w.p[O+1],K=w.p[O+2],$=w.p[O+3],Q=Math.hypot(K-z,$-F);if(Q<.01)continue;const ue=-($-F)/Q,ve=(K-z)/Q;for(;U<Q;){const W=U/Q,ee=(w.y?w.y[O/2]+(w.y[O/2+1]-w.y[O/2])*W:0)+(M?M[O/2]+(M[O/2+1]-M[O/2])*W:0),he=(w.w/2+.8)*H;x.push(z+(K-z)*W+ue*he,ee+(N?4:8),F+($-F)*W+ve*he),N||(H=-H),U+=N?32:40}U-=Q}}if(u(f[1],-46,Rn({decal:!0,doubleSide:!0,emissive:[.008,.007,.005],surface:5})),u(f[0],-45,Rn({decal:!0,doubleSide:!0,marks:!0,emissive:[.012,.01,.008],surface:3})),u(f[2],-44,Rn({decal:!0,doubleSide:!0,marks:!0,emissive:[.012,.01,.008],surface:3})),d.pos.length){const w=new tt(Ku(d),Rn({doubleSide:!0,offset:!0,marks:!0,emissive:[.012,.01,.008],surface:3}));w.frustumCulled=!1,w.layers.enable(1),e.add(w),o.triangles+=d.idx.length/3}[[p[1],{doubleSide:!0,offset:!0,emissive:[.008,.007,.005],surface:5},2,"Hill foot"],[p[0],{doubleSide:!0,offset:!0,marks:!0,emissive:[.012,.01,.008],surface:3},4,"Hill roads"],[p[2],{doubleSide:!0,offset:!0,marks:!0,emissive:[.012,.01,.008],surface:3},6,"Hill crossings"]].forEach(([w,A,M,b])=>{if(!w.pos.length)return;const C=Rn(A);C.polygonOffsetFactor=-M,C.polygonOffsetUnits=-M*4;const D=new tt(Ku(w),C);D.name=b,D.frustumCulled=!1,e.add(D),o.triangles+=w.idx.length/3});const v=new Ve;v.setAttribute("position",new Ce(new Float32Array(x),3));const y=new Fh(v,q2());y.frustumCulled=!1,y.visible=!1,e.add(y),o.lamps=x.length/3,await $u();const _=new Map;for(const w of s.buildings){if(w.lm!=null&&n.has(w.lm))continue;const A=Math.floor(w.p[0]/V0)*4096+Math.floor(w.p[1]/V0);let M=_.get(A);M||_.set(A,M=[]),M.push(w)}const T=kx();let S=0;for(const w of _.values()){const A={pos:[],nor:[],col:[],uv:[],info:[],b:[],idx:[]};for(const b of w)Xx(b,A);const M=new tt(qx(A),T);M.layers.enable(1),e.add(M),o.triangles+=A.idx.length/3,S+=w.length,t(`建造楼宇 ${S.toLocaleString()} / ${s.buildings.length.toLocaleString()}`),await $u()}return{stats:o,lights:y}}const Pr=40;function q0(s,e,t){let n=!1;const i=t.length;for(let r=0,o=i-2;r<i;o=r,r+=2){const a=t[r],l=t[r+1],c=t[o],h=t[o+1];l>e!=h>e&&s<(c-a)*(e-l)/(h-l)+a&&(n=!n)}return n}class RA{constructor(e){this.items=[],this.grid=new Map;for(const t of e){let n=1/0,i=-1/0,r=1/0,o=-1/0;for(let c=0;c<t.p.length;c+=2){const h=t.p[c],u=t.p[c+1];h<n&&(n=h),h>i&&(i=h),u<r&&(r=u),u>o&&(o=u)}const a=this.items.length,l=t.e||0;this.items.push({p:t.p,o:t.o,y0:(t.m||0)+l,y1:t.h+l,x0:n,x1:i,z0:r,z1:o});for(let c=Math.floor(n/Pr);c<=Math.floor(i/Pr);c++)for(let h=Math.floor(r/Pr);h<=Math.floor(o/Pr);h++){const u=c*65536+h;let f=this.grid.get(u);f||this.grid.set(u,f=[]),f.push(a)}}}_cell(e,t){return this.grid.get(Math.floor(e/Pr)*65536+Math.floor(t/Pr))}_inside(e,t,n){if(t<e.x0||t>e.x1||n<e.z0||n>e.z1||!q0(t,n,e.p))return!1;if(e.o){for(const i of e.o)if(q0(t,n,i))return!1}return!0}hitPoint(e,t,n,i){const r=this._cell(e,t);if(!r)return!1;for(const o of r){const a=this.items[o];if(!(i<=a.y0||n>=a.y1)&&this._inside(a,e,t))return!0}return!1}hit(e,t,n,i,r){return this.hitPoint(e,t,n,i)||this.hitPoint(e+r,t,n,i)||this.hitPoint(e-r,t,n,i)||this.hitPoint(e,t+r,n,i)||this.hitPoint(e,t-r,n,i)}floor(e,t,n,i=.6){let r=0;const o=this._cell(e,t);if(!o)return r;for(const a of o){const l=this.items[a];l.y1<=r||l.y1>n+i||this._inside(l,e,t)&&(r=l.y1)}return r}}const Oo=1.7,IA=55,PA=250,LA=4.2,DA=8.5,NA=28,UA=9,Y0=s=>s-Math.round(s/(2*Math.PI))*2*Math.PI;class FA{constructor(e,t,n,i){this.camera=e,this.colliders=t,this.ground=()=>0,this.bounds=i,this.pos=new I(n.x,n.y,n.z),this.yaw=(n.yaw||0)*Math.PI/180,this.pitch=-.16,this.vel=new I,this.mode="fly",this.onGround=!1,this.speed=0,this.keys=new Set,this.active=!1,this.thirdPerson=!0,this.figure={x:0,y:0,z:0,h:this.yaw,speed:0,phase:0,kind:-1,scale:1,tilt:0}}look(e,t){if(this.mode==="drive"){this.orbit+=e*.003,this.orbitPitch=Math.max(.04,Math.min(1.25,this.orbitPitch+t*.002)),this.orbitIdle=0;return}this.yaw+=e*.0022,this.pitch=Math.max(-1.55,Math.min(1.55,this.pitch-t*.0022))}enter(e){this.mode="drive",this.vehicle=e,e.dark=!1,this.camH=e.h,this.orbit=0,this.orbitPitch=.25,this.orbitIdle=9,this.vel.set(0,0,0)}exit(){const e=this.vehicle,t=Math.cos(e.h),n=Math.sin(e.h);for(const i of[-1,1,0]){const r=i?e.x+t*i*2.1:e.x-n*(e.len/2+1.2),o=i?e.z+n*i*2.1:e.z+t*(e.len/2+1.2);if(!this.colliders.hit(r,o,e.y+.7,e.y+1.85,.35))return e.vx=e.vz=0,e.dark=!0,this.vehicle=null,this.mode="walk",this.pos.set(r,e.y+Oo,o),this.yaw=e.h,this.pitch=-.05,this.vel.set(0,0,0),this.onGround=!1,!0}return!1}_drive(e){const t=this.vehicle,{f:n,r:i,boost:r}=this._axes(),o=this.active&&this.key("Space");t.update(e,{f:n,r:i,handbrake:o,boost:r},this.colliders,this.solids?this.solids(t):[],this.bounds,this.surfaces),this.speed=Math.abs(t.speed),this.orbitIdle+=e,this.orbitIdle>1.2&&this.speed>2&&(this.orbit*=Math.exp(-e*2.5)),this.camH+=Y0(t.h-this.camH)*(1-Math.exp(-e*4.5));const a=this.camH+this.orbit,l=7.2+Math.min(this.speed,60)*.045+Math.max(0,t.len-5)*.9,c=t.x,h=t.y+1.35,u=t.z,f=Math.sin(a),d=-Math.cos(a),p=Math.cos(this.orbitPitch)*l,x=c-f*p,m=h+Math.sin(this.orbitPitch)*l,g=u-d*p;let v=1;for(let y=1;y<=12;y++){const _=y/12,T=h+(m-h)*_;if(this.colliders.hitPoint(c+(x-c)*_,u+(g-u)*_,T-.3,T+.3)){v=Math.max((y-1)/12,.2);break}}this.pos.set(c+(x-c)*v,h+(m-h)*v,u+(g-u)*v),this.camera.position.copy(this.pos),this.camera.lookAt(c+f*1.5,h,u+d*1.5)}toggleMode(){this.mode!=="drive"&&(this.mode=this.mode==="fly"?"walk":"fly",this.mode==="walk"?(this.vel.set(0,Math.min(this.vel.y,0),0),this.onGround=!1):this.vel.set(0,6,0))}key(e){return this.keys.has(e)}update(e){if(this.mode==="drive"){this._drive(e);return}const t=this.pos.clone();this.mode==="fly"?this._fly(e):this._walk(e);const n=this.bounds,i=1800;this.pos.x=Math.max(n.x0-i,Math.min(n.x1+i,this.pos.x)),this.pos.z=Math.max(n.z0-i,Math.min(n.z1+i,this.pos.z)),this.speed=e>0?t.distanceTo(this.pos)/e:0;const r=this.figure,o=Math.hypot(this.vel.x,this.vel.z);if(this.mode==="walk"&&o>.4&&(r.h+=Y0(Math.atan2(this.vel.x,-this.vel.z)-r.h)*Math.min(1,e*10)),r.x=this.pos.x,r.y=this.pos.y-Oo,r.z=this.pos.z,r.speed=this.onGround?o:0,r.air=this.mode==="walk"&&!this.onGround?(r.air||0)+e:0,r.phase+=o*e*(2*Math.PI/1.4),this.camera.rotation.set(this.pitch,-this.yaw,0,"YXZ"),this.mode!=="walk"||!this.thirdPerson){this.camera.position.copy(this.pos);return}const a=Math.cos(this.pitch),l=Math.sin(this.yaw)*a,c=Math.sin(this.pitch),h=-Math.cos(this.yaw)*a,u=this.pos.x,f=this.pos.y+.2,d=this.pos.z,p=4.6;let x=1;for(let m=1;m<=10;m++){const g=m/10,v=f-c*p*g+.45*g;if(v<r.y+.25||this.colliders.hitPoint(u-l*p*g,d-h*p*g,v-.25,v+.25)){x=Math.max((m-1)/10,.1);break}}this.camera.position.set(u-l*p*x,f-c*p*x+.45*x,d-h*p*x)}get visibleFigure(){return this.mode==="walk"&&this.thirdPerson?this.figure:null}_axes(){const e=this.active;return{f:e?(this.key("KeyW")||this.key("ArrowUp")?1:0)-(this.key("KeyS")||this.key("ArrowDown")?1:0):0,r:e?(this.key("KeyD")||this.key("ArrowRight")?1:0)-(this.key("KeyA")||this.key("ArrowLeft")?1:0):0,u:e?(this.key("Space")||this.key("KeyE")?1:0)-(this.key("KeyQ")||this.key("KeyC")?1:0):0,boost:e&&(this.key("ShiftLeft")||this.key("ShiftRight"))}}_fly(e){const{f:t,r:n,u:i,boost:r}=this._axes(),o=Math.cos(this.pitch),a=Math.sin(this.pitch),l=Math.sin(this.yaw),c=Math.cos(this.yaw),h=new I(l*o*t+c*n,a*t+i,-c*o*t+l*n);h.lengthSq()>1&&h.normalize(),h.multiplyScalar(r?PA:IA),this.vel.lerp(h,1-Math.exp(-e*5)),this.vel.lengthSq()<4e-4&&this.vel.set(0,0,0);const u=(f,d,p)=>d<this.ground(f,p)+1.2||this.colliders.hit(f,p,d-.9,d+.4,.4);this._sweep(this.vel.x*e,this.vel.y*e,this.vel.z*e,u),this.pos.y=Math.min(this.pos.y,2500)}_walk(e){const{f:t,r:n,boost:i}=this._axes(),r=Math.sin(this.yaw),o=Math.cos(this.yaw),a=new I(r*t+o*n,0,-o*t+r*n);a.lengthSq()>1&&a.normalize(),a.multiplyScalar(i?DA:LA);const l=1-Math.exp(-e*(this.onGround?12:2.5));this.vel.x+=(a.x-this.vel.x)*l,this.vel.z+=(a.z-this.vel.z)*l;const c=this.pos.y-Oo,h=(p,x,m)=>this.colliders.hit(p,m,x-Oo+.7,x+.15,.35);this._sweep(this.vel.x*e,0,this.vel.z*e,h),this.onGround&&this.active&&this.key("Space")&&(this.vel.y=UA,this.onGround=!1),this.vel.y=Math.max(this.vel.y-NA*e,-75);let u=c+this.vel.y*e;const f=this.surfaces?this.surfaces.heightAt(this.pos.x,this.pos.z,c,.6):0,d=Math.max(this.colliders.floor(this.pos.x,this.pos.z,c,.6),f,this.ground(this.pos.x,this.pos.z));u<=d?(u=d,this.vel.y=0,this.onGround=!0):this.onGround=!1,this.pos.y=u+Oo}_sweep(e,t,n,i){const r=Math.hypot(e,t,n);if(r<1e-6)return;const o=Math.min(Math.ceil(r/1.5),60),a=e/o,l=t/o,c=n/o,h=this.pos;for(let u=0;u<o;u++){if(i(h.x,h.y,h.z)||!i(h.x+a,h.y+l,h.z+c)){h.x+=a,h.y+=l,h.z+=c;continue}let f=!1;if(a&&(i(h.x+a,h.y,h.z)?this.vel.x*=.5:(h.x+=a,f=!0)),c&&(i(h.x,h.y,h.z+c)?this.vel.z*=.5:(h.z+=c,f=!0)),l&&(i(h.x,h.y+l,h.z)?this.vel.y*=.5:(h.y+=l,f=!0)),!f)break}}}function Vd(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Ve;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=$0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);const p=$0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function $0(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new Ce(o,t,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){const x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function K0(s,e){if(e===vg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===sh||e===ld){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===sh)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class Gd extends mn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new VA(t)}),this.register(function(t){return new GA(t)}),this.register(function(t){return new jA(t)}),this.register(function(t){return new JA(t)}),this.register(function(t){return new QA(t)}),this.register(function(t){return new WA(t)}),this.register(function(t){return new XA(t)}),this.register(function(t){return new qA(t)}),this.register(function(t){return new YA(t)}),this.register(function(t){return new BA(t)}),this.register(function(t){return new $A(t)}),this.register(function(t){return new HA(t)}),this.register(function(t){return new ZA(t)}),this.register(function(t){return new KA(t)}),this.register(function(t){return new OA(t)}),this.register(function(t){return new eT(t)}),this.register(function(t){return new tT(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=us.extractUrlBase(e);o=us.resolveURL(c,this.path)}else o=us.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new si(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===$x){try{o[it.KHR_BINARY_GLTF]=new nT(e)}catch(u){i&&i(u);return}r=JSON.parse(o[it.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new mT(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case it.KHR_MATERIALS_UNLIT:o[u]=new kA;break;case it.KHR_DRACO_MESH_COMPRESSION:o[u]=new iT(r,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:o[u]=new sT;break;case it.KHR_MESH_QUANTIZATION:o[u]=new rT;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function zA(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class OA{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new pe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],jt);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Dd(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ld(h),c.distance=u;break;case"spot":c=new Pd(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Di(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class kA{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return Kt}extendParams(e,t,n){const i=[];e.color=new pe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],jt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,zt))}return Promise.all(i)}}class BA{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class VA{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(a,a)}return Promise.all(r)}}class GA{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class HA{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class WA{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new pe(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],jt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,zt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class XA{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class qA{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new pe().setRGB(a[0],a[1],a[2],jt),Promise.all(r)}}class YA{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class $A{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new pe().setRGB(a[0],a[1],a[2],jt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,zt)),Promise.all(r)}}class KA{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class ZA{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class jA{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class JA{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class QA{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class eT{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class tT{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==On.TRIANGLES&&c.mode!==On.TRIANGLE_STRIP&&c.mode!==On.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const p of u){const x=new Me,m=new I,g=new vt,v=new I(1,1,1),y=new Un(p.geometry,p.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,_),l.SCALE&&v.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,x.compose(m,g,v));for(const _ in l)if(_==="_COLOR_0"){const T=l[_];y.instanceColor=new ii(T.array,T.itemSize,T.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,l[_]);ot.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const $x="glTF",ko=12,Z0={JSON:1313821514,BIN:5130562};class nT{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ko),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$x)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-ko,r=new DataView(e,ko);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Z0.JSON){const c=new Uint8Array(e,ko+o,a);this.content=n.decode(c)}else if(l===Z0.BIN){const c=ko+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class iT{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=zf[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=zf[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=Kr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const p in d.attributes){const x=d.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}u(d)},a,c,jt,f)})})}}class sT{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class rT{constructor(){this.name=it.KHR_MESH_QUANTIZATION}}class Kx extends _o{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,x=p-c,m=-2*d+3*f,g=d-f,v=1-m,y=g-f+u;for(let _=0;_!==a;_++){const T=o[x+_+a],S=o[x+_+l]*h,w=o[p+_+a],A=o[p+_]*h;r[_]=v*T+y*S+m*w+g*A}return r}}const oT=new vt;class aT extends Kx{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return oT.fromArray(r).normalize().toArray(r),r}}const On={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Kr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},j0={9728:Ot,9729:wt,9984:yh,9985:Yr,9986:Bs,9987:Ln},J0={33071:Pn,33648:so,10497:yi},Ju={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},lT={CUBICSPLINE:void 0,LINEAR:ao,STEP:oo},Qu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function cT(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new $a({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hn})),s.DefaultMaterial}function Ds(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Di(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function hT(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function uT(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function fT(s){let e;const t=s.extensions&&s.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ef(t.attributes):e=s.indices+":"+ef(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ef(s.targets[n]);return e}function ef(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Of(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function dT(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const pT=new Me;class mT{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new zA,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Rd(this.options.manager):this.textureLoader=new Tx(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new si(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ds(r,a,i),Di(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(us.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Ju[i.type],a=Kr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ce(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Ju[i.type],c=Kr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let x,m;if(d&&d!==u){const g=Math.floor(f/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let y=t.cache.get(v);y||(x=new c(a,g*d,i.count*d/h),y=new Ha(x,d/h),t.cache.add(v,y)),m=new _i(y,l,f%d/h,p)}else a===null?x=new c(i.count*l):x=new c(a,f,i.count*l),m=new Ce(x,l,p);if(i.sparse!==void 0){const g=Ju.SCALAR,v=Kr[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,T=new v(o[1],y,i.sparse.count*g),S=new c(o[2],_,i.sparse.count*l);a!==null&&(m=new Ce(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,A=T.length;w<A;w++){const M=T[w];if(m.setX(M,S[w*l]),l>=2&&m.setY(M,S[w*l+1]),l>=3&&m.setZ(M,S[w*l+2]),l>=4&&m.setW(M,S[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=j0[f.magFilter]||wt,h.minFilter=j0[f.minFilter]||Ln,h.wrapS=J0[f.wrapS]||yi,h.wrapT=J0[f.wrapT]||yi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ot&&h.minFilter!==wt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(x){const m=new St(x);m.needsUpdate=!0,f(m)}),t.load(us.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Di(u,o),u.userData.mimeType=o.mimeType||dT(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[it.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Uh,Bt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new on,Bt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return $a}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[it.KHR_MATERIALS_UNLIT]){const u=i[it.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new pe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],jt),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,zt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Xt);const h=r.alphaMode||Qu.OPAQUE;if(h===Qu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Qu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Kt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ie(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Kt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Kt){const u=r.emissiveFactor;a.emissive=new pe().setRGB(u[0],u[1],u[2],jt)}return r.emissiveTexture!==void 0&&o!==Kt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,zt)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Di(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ds(i,u,r),u})}createUniqueName(e){const t=lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Q0(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=fT(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[it.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Q0(new Ve,c,t),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?cT(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const x=h[d],m=o[d];let g;const v=c[d];if(m.mode===On.TRIANGLES||m.mode===On.TRIANGLE_STRIP||m.mode===On.TRIANGLE_FAN||m.mode===void 0)g=r.isSkinnedMesh===!0?new xd(x,v):new tt(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===On.TRIANGLE_STRIP?g.geometry=K0(g.geometry,ld):m.mode===On.TRIANGLE_FAN&&(g.geometry=K0(g.geometry,sh));else if(m.mode===On.LINES)g=new ri(x,v);else if(m.mode===On.LINE_STRIP)g=new Xi(x,v);else if(m.mode===On.LINE_LOOP)g=new vd(x,v);else if(m.mode===On.POINTS)g=new Fh(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&uT(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Di(g,r),m.extensions&&Ds(i,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ds(i,u[0],r),u[0];const f=new pi;r.extensions&&Ds(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Lt(co.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new xo(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Di(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const f=new Me;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Wa(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],p=i.samplers[d.sampler],x=d.target,m=x.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],x=u[3],m=u[4],g=[];for(let v=0,y=f.length;v<y;v++){const _=f[v],T=d[v],S=p[v],w=x[v],A=m[v];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const M=n._createAnimationTracks(_,T,S,w,A);if(M)for(let b=0;b<M.length;b++)g.push(M[b])}return new uo(r,void 0,g)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,pT)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Nh:c.length>1?h=new pi:c.length===1?h=c[0]:h=new ot,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Di(h,r),r.extensions&&Ds(n,h,r),r.matrix!==void 0){const u=new Me;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new pi;n.name&&(r.name=i.createUniqueName(n.name)),Di(r,n),n.extensions&&Ds(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof Bt||f instanceof St)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];ns[r.path]===ns.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ns[r.path]){case ns.weights:c=ir;break;case ns.rotation:c=sr;break;case ns.position:case ns.scale:c=rr;break;default:switch(n.itemSize){case 1:c=ir;break;case 2:case 3:default:c=rr;break}break}const h=i.interpolation!==void 0?lT[i.interpolation]:ao,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const p=new c(l[f]+"."+ns[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Of(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof sr?aT:Kx;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function gT(s,e,t){const n=e.attributes,i=new Zt;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){const h=Of(Kr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new I,l=new I;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const x=Of(Kr[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new kt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Q0(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=zf[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return nt.workingColorSpace!==jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),Di(s,e),gT(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?hT(s,e.targets,t):s})}const xT={BASE_URL:"/hongkong/",DEV:!1,MODE:"production",PROD:!0,SSR:!1},Bi=xT&&"/hongkong/"||"/",ui={sedan:{len:4.6,w:1.85,h:1.45},suv:{len:4.8,w:1.95,h:1.75},taxi:{len:4.7,w:1.72,h:1.5,tint:[.82,.08,.08]},van:{len:5.3,w:2,h:2.1},truck:{len:7.6,w:2.4,h:3.2},bus:{len:12,w:2.55,h:4.4,band:[200,30,26],tint:[.8,.1,.08]},minibus:{len:7,w:2.05,h:2.75,shape:"van",tint:[.93,.88,.66]},tram:{len:9.2,w:2,h:4.6,shape:"bus",band:[26,84,50],tint:[.1,.33,.2]},starferry:{len:34,w:8.8,h:9,shape:"bus",band:[30,92,56],tint:[.12,.36,.22],boat:!0},junk:{len:26,w:7,h:22,shape:"bus",band:[96,40,30],tint:[.5,.12,.1],boat:!0}},kf=[[22,[1,1,1]],[14,[.75,.77,.8]],[16,[.5,.52,.55]],[20,[.15,.15,.17]],[8,[.2,.28,.48]],[7,[.72,.16,.14]],[5,[.25,.45,.75]],[3,[.2,.36,.27]],[3,[.82,.76,.62]],[2,[.42,.3,.22]]],vT=kf.reduce((s,e)=>s+e[0],0);function Zx(s,e){if(ui[s].tint)return ui[s].tint;let t=e*(s==="truck"||s==="van"?52:vT);for(const[n,i]of kf)if((t-=n)<0)return i;return kf[0][1]}const Ns=[236,236,236],Kl=[38,48,60],yT=[24,24,27],_T=[40,84,152],MT=[150,152,156];function Bo(s,e,t,n,i,r){const o=t[0]-e[0],a=t[1]-e[1],l=t[2]-e[2],c=i[0]-e[0],h=i[1]-e[1],u=i[2]-e[2];let f=a*u-l*h,d=l*c-o*u,p=o*h-a*c;const x=Math.hypot(f,d,p)||1;f/=x,d/=x,p/=x;const m=(e[0]+n[0])/2,g=(e[1]+n[1])/2-s.cy,v=(e[2]+n[2])/2-s.cz,y=f*(m-s.cx)+d*g+p*v<0;y&&(f=-f,d=-d,p=-p);const _=s.pos.length/3;s.pos.push(...e,...t,...n,...i);for(let T=0;T<4;T++)s.nor.push(Math.round(f*127),Math.round(d*127),Math.round(p*127)),s.col.push(...r);y?s.idx.push(_,_+2,_+1,_,_+3,_+2):s.idx.push(_,_+1,_+2,_,_+2,_+3)}function ln(s,e,t,n,i,r,o,a,l=r,c=o){s.cx=(e+t)/2,s.cy=(n+i)/2,s.cz=(r+o)/2,Bo(s,[e,n,r],[t,n,r],[t,i,l],[e,i,l],a),Bo(s,[e,n,o],[t,n,o],[t,i,c],[e,i,c],a),Bo(s,[e,n,r],[e,n,o],[e,i,c],[e,i,l],a),Bo(s,[t,n,r],[t,n,o],[t,i,c],[t,i,l],a),Bo(s,[e,i,l],[t,i,l],[t,i,c],[e,i,c],a)}function Zl(s,e,t){for(const n of t)for(const i of[-1,1]){const r=i*(e/2-.11);ln(s,r-.13,r+.13,0,.66,n-.33,n+.33,yT)}}function em(s,e){const{len:t,w:n,h:i,shape:r,band:o}=ui[s],a=r||s,l={pos:[],nor:[],col:[],idx:[],cx:0,cy:0,cz:0},c=-t/2,h=t/2,u=n/2;if(a==="bus")ln(l,-u,u,.32,1.25,c,h,o||_T),ln(l,-u+.03,u-.03,1.25,2.3,c+.05,h-.05,Kl),ln(l,-u,u,2.3,i,c,h,Ns),e&&Zl(l,n,[c+2.2,h-2.6]);else if(a==="truck"){const d=c+t*.27;ln(l,-u+.1,u-.1,.45,1.5,c,d,Ns),ln(l,-u+.14,u-.14,1.5,2.45,c+.05,d,Kl,c+.5,d),ln(l,-u,u,.85,i,d+.15,h,Ns),ln(l,-u+.3,u-.3,.45,.85,d,h-.2,MT),e&&Zl(l,n,[c+1.1,h-2.4,h-1.3])}else if(a==="van")ln(l,-u,u,.3,1.05,c,h,Ns),ln(l,-u+.05,u-.05,1.05,i,c+.75,c+2,Kl,c+1.35,c+2),ln(l,-u,u,1.05,i,c+2,h,Ns),e&&Zl(l,n,[c+.95,h-1.05]);else{const d=a==="suv",p=d?1:.82;ln(l,-u,u,.28,p,c,h,Ns);const x=c+t*(d?.26:.3),m=h-t*(d?.06:.16);ln(l,-u+.1,u-.1,p,i-.07,x,m,Kl,x+.55,m-(d?.2:.5)),ln(l,-u+.16,u-.16,i-.07,i,x+.55,m-(d?.2:.5),Ns),s==="taxi"&&e&&ln(l,-.3,.3,i,i+.17,-.22,.02,[255,250,225]),e&&Zl(l,n,[c+t*.19,h-t*.2])}const f=new Ve;return f.setAttribute("position",new Ce(new Float32Array(l.pos),3)),f.setAttribute("normal",new Ce(new Int8Array(l.nor),3,!0)),f.setAttribute("aColor",new Ce(new Uint8Array(l.col),3,!0)),f.setIndex(l.idx),f}function wT(){const s=[],e=[],t=[],n=(l,c,h,u,f,d)=>{const p=s.length/3;s.push(l-u,c-f,h,l+u,c-f,h,l+u,c+f,h,l-u,c+f,h);for(let x=0;x<4;x++)e.push(...d);t.push(p,p+1,p+2,p,p+2,p+3)};n(-.33,.6,-.505,.085,.04,[2.1,2,1.7]),n(.33,.6,-.505,.085,.04,[2.1,2,1.7]),n(-.36,.68,.505,.07,.035,[3.2,.2,.1]),n(.36,.68,.505,.07,.035,[3.2,.2,.1]);const i=[[-.52,0],[-.95,.09],[-1.7,.07],[-2.8,.03],[-4,0]],r=[[-1,0],[-.5,.7],[0,1],[.5,.7],[1,0]],o=s.length/3;for(const[l,[c,h]]of i.entries())for(const[u,f]of r)s.push(u*(.75+.38*l),.03,c),e.push(h*f,h*f*.93,h*f*.76);for(let l=0;l+1<i.length;l++)for(let c=0;c+1<r.length;c++){const h=o+l*r.length+c;t.push(h,h+r.length,h+1,h+1,h+r.length,h+r.length+1)}const a=new Ve;return a.setAttribute("position",new Ce(new Float32Array(s),3)),a.setAttribute("aColor",new Ce(new Float32Array(e),3)),a.setIndex(t),a}function Bf(s){s.updateMatrixWorld(!0);const e=[];let t=null;if(s.traverse(n=>{if(!n.isMesh)return;let i=n.geometry.clone().applyMatrix4(n.matrixWorld);i.index&&(i=i.toNonIndexed()),i.attributes.normal||i.computeVertexNormals(),i.attributes.uv||i.setAttribute("uv",new Ce(new Float32Array(i.attributes.position.count*2),2));for(const o of Object.keys(i.attributes))["position","normal","uv"].includes(o)||i.deleteAttribute(o);e.push(i);const r=Array.isArray(n.material)?n.material[0]:n.material;!t&&r&&r.map&&(t=r.map)}),!e.length)throw new Error("model has no meshes");return t&&(t.colorSpace=Gn,t.anisotropy=4,t.needsUpdate=!0),{geo:e.length===1?e[0]:Vd(e),map:t}}function bT(s,e,t){const{geo:n,map:i}=Bf(s);n.computeBoundingBox();const r=n.boundingBox.getSize(new I);r.x>r.z&&n.rotateY(Math.PI/2),t&&n.rotateY(Math.PI),n.computeBoundingBox();const o=n.boundingBox;n.translate(-(o.min.x+o.max.x)/2,-o.min.y,-(o.min.z+o.max.z)/2);const a=o.max.z-o.min.z,l=o.max.x-o.min.x,c=Math.min(e.len/a,e.w*1.06/l),h=Math.min(e.len/(a*c),1.12);return n.scale(c,c,c*h),{geo:n,map:i}}const Lr=250,tm=170,ST=120,AT=1500,jl=640,TT=[1,1,1],pa=new Me,ET=new Me,tf=new pe,CT=new Me().makeScale(0,0,0),RT=new Me,nf=s=>(pa.makeRotationY(-s.h),s.pitch&&pa.multiply(RT.makeRotationX(s.pitch)),pa.setPosition(s.x,s.y||0,s.z));class IT{constructor(e){this.scene=e,this.material=Rn(),this.models={},this.dynamic={};for(const t of Object.keys(ui)){this.models[t]={hi:em(t,!0),lo:em(t,!1),material:this.material};const n={};for(const i of["hi","lo"]){const r=new Un(this.models[t][i],this.material,jl);r.instanceMatrix.setUsage(Jn),r.setColorAt(0,tf.setRGB(1,1,1)),r.instanceColor.setUsage(Jn),r.count=0,r.frustumCulled=!1,e.add(r),n[i]=r}this.dynamic[t]=n}this.lights=new Un(wT(),Z2(),jl*2),this.lights.instanceMatrix.setUsage(Jn),this.lights.count=0,this.lights.frustumCulled=!1,e.add(this.lights),this.chunks=new Map,this.parkedCount=0,this.closeSet=new Set,this.closeList=[],this.tick=0}async loadModels(e=Bi+"models/cars/"){let t;try{const r=await fetch(e+"manifest.json");if(!r.ok)return[];t=await r.json()}catch{return[]}const n=new Gd,i=[];for(const[r,o]of Object.entries(t))if(ui[r])try{const a=await n.loadAsync(e+o.file),{geo:l,map:c}=bT(a.scene,ui[r],o.flip);if(!c)throw new Error("model has no colour texture");const h=this.models[r];h.hi=l,h.hiMaterial=Bx(c),h.ownColour=!!ui[r].tint,this.dynamic[r].hi.geometry=l,this.dynamic[r].hi.material=h.hiMaterial,i.push(r)}catch(a){console.warn(`car model "${r}" not used:`,a.message)}return i}buildParked(e){var n;const t=new Map;for(const i of e){const r=Math.floor(i.x/Lr)*4096+Math.floor(i.z/Lr);let o=t.get(r);o||t.set(r,o={x:0,z:0,n:0,types:{},cars:[]}),o.cars.push(i),o.x+=i.x,o.z+=i.z,o.n++}for(const[i,r]of t){r.x/=r.n,r.z/=r.n;const o={};for(const a of r.cars)(o[n=a.type]||(o[n]=[])).push(a);for(const[a,l]of Object.entries(o)){const c=new Un(this.models[a].lo,this.material,l.length);l.forEach((h,u)=>{c.setMatrixAt(u,nf(h)),c.setColorAt(u,tf.setRGB(h.tint[0],h.tint[1],h.tint[2])),h.slot=u,h.chunk=r}),c.computeBoundingSphere(),c.visible=!1,this.scene.add(c),r.types[a]=c}this.chunks.set(i,r)}this.parkedCount=e.length}updateParked(e){for(const t of this.chunks.values()){const n=Math.hypot(t.x-e.x,e.y,t.z-e.z)<AT;for(const i of Object.values(t.types))i.visible=n}++this.tick%12===0&&this.refreshCloseUps(e)}refreshCloseUps(e){const t=e.y>160?[]:this.parkedNear(e.x,e.z,ST,[]),n=new Set(t);for(const i of this.closeSet)!n.has(i)&&!i.gone&&this._standIn(i,!0);for(const i of t)this.closeSet.has(i)||this._standIn(i,!1);this.closeSet=n,this.closeList=t}_standIn(e,t){const n=e.chunk.types[e.type];n.setMatrixAt(e.slot,t?nf(e):CT),n.instanceMatrix.needsUpdate=!0}parkedNear(e,t,n,i=[]){i.length=0;const r=Math.floor((e-n)/Lr),o=Math.floor((e+n)/Lr),a=Math.floor((t-n)/Lr),l=Math.floor((t+n)/Lr);for(let c=r;c<=o;c++)for(let h=a;h<=l;h++){const u=this.chunks.get(c*4096+h);if(u)for(const f of u.cars)!f.gone&&(f.x-e)**2+(f.z-t)**2<n*n&&i.push(f)}return i}removeParked(e){e.gone=!0,this._standIn(e,!1);const t=this.closeList.indexOf(e);t>=0&&this.closeList.splice(t,1),this.closeSet.delete(e)}drawDynamic(e,t,n){for(const r of Object.values(this.dynamic))r.hi.count=r.lo.count=0;let i=0;for(const r of this.closeList.length?e.concat(this.closeList):e){const a=(r.x-t.x)**2+(r.z-t.z)**2+t.y*t.y<tm*tm||r.boat&&this.models[r.type].hi,l=this.dynamic[r.type][a?"hi":"lo"];if(l.count>=jl)continue;const c=a&&this.models[r.type].ownColour?TT:r.tint;if(nf(r),l.setMatrixAt(l.count,pa),l.setColorAt(l.count,tf.setRGB(c[0],c[1],c[2])),l.count++,n>.02&&!r.dark&&!r.boat&&!this.closeSet.has(r)&&i<jl*2){const h=ui[r.type];this.lights.setMatrixAt(i++,pa.multiply(ET.makeScale(h.w,Math.min(h.h/1.45,1.5),h.len)))}}for(const r of Object.values(this.dynamic))for(const o of[r.hi,r.lo])o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0;this.lights.count=i,this.lights.visible=i>0,this.lights.instanceMatrix.needsUpdate=!0}}function PT(s,e=[],t=7){Object.fromEntries(e.map(a=>[a,!0]));let n=t>>>0;const i=()=>{n=n+1831565813>>>0;let a=n;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296},r=[],o={x:0,y:0,z:0,h:0};for(const a of s.edges){if(a.cls===0||a.elevated||a.len<34)continue;const l=k2[a.cls]??.3;if(l)for(const c of[1,-1]){const h=c===1||a.oneway?a.fwd:a.rev,u=(a.oneway?c:Bd)*(a.w/2-1.12);for(let f=13+i()*3;f<a.len-13;f+=5.9+i()*.9){if(i()>l)continue;s.pose(h,f,u,o);const d=i(),p=d<.46?"sedan":d<.74?"suv":d<.9?"van":d<.95?"truck":"taxi";r.push({x:o.x,y:o.y||0,z:o.z,h:o.h+(i()-.5)*.04,type:p,tint:Zx(p,i()),dark:!0})}}}return r}const sf=(s,e)=>Math.round(s*10)*100003+Math.round(e*10),lh=150,LT=2.25;class DT{constructor(e){const t=e.filter(o=>o.k===0&&o.c<=2&&o.p.length>=4),n=new Map;for(const o of t)for(let a=0;a<o.p.length;a+=2){const l=sf(o.p[a],o.p[a+1]);n.set(l,(n.get(l)||0)+(a===0||a===o.p.length-2?2:1))}this.nodes=[],this.edges=[],this.cells=new Map;const i=new Map,r=(o,a)=>{const l=sf(o,a);let c=i.get(l);return c||(i.set(l,c={id:this.nodes.length,x:o,z:a,out:[],adj:[],deg:0,phase:-1,until:0}),this.nodes.push(c)),c};for(const o of t){const a=o.p.length/2;let l=0;for(let c=1;c<a;c++)c<a-1&&n.get(sf(o.p[2*c],o.p[2*c+1]))<2||(this._edge(o,l,c,r),l=c)}}_edge(e,t,n,i){const r=n-t+1,o=new Float32Array(r*3),a=new Float32Array(r);let l=!1;for(let m=0;m<r;m++){const g=t+m;o[3*m]=e.p[2*g],o[3*m+1]=e.p[2*g+1],o[3*m+2]=(e.y?e.y[g]:0)+(e.g?e.g[g]:0),e.y&&e.y[g]>.3&&(l=!0),m&&(a[m]=a[m-1]+Math.hypot(o[3*m]-o[3*m-3],o[3*m+1]-o[3*m-2]))}const c=a[r-1];if(c<1)return;const h=i(o[0],o[1]),u=i(o[3*r-3],o[3*r-2]),f={id:this.edges.length,pts:o,cum:a,len:c,w:e.w,cls:e.c,lanes:e.l||1,oneway:!!e.o,elevated:l,name:e.n,tram:!l&&FT.test(e.n||"")};f.fwd={id:f.id*2,edge:f,forward:!0,from:h,to:u,cars:[]},h.out.push(f.fwd),f.oneway||(f.rev={id:f.id*2+1,edge:f,forward:!1,from:u,to:h,cars:[]},u.out.push(f.rev)),h.adj.push({edge:f,forward:!0,to:u}),u.adj.push({edge:f,forward:!1,to:h}),h.deg++,u.deg++,this.edges.push(f);const d=Math.floor(r/2)*3,p=Math.floor(o[d]/lh)*4096+Math.floor(o[d+1]/lh);let x=this.cells.get(p);x||this.cells.set(p,x=[]),x.push(f)}laneCount(e){return e.oneway?e.lanes:Math.max(1,Math.floor(e.lanes/2))}laneOffset(e,t){const n=e.cls===0?0:LT,i=this.laneCount(e);if(e.oneway){const o=Math.min(3.4,(e.w-2*n)/i);return(t-(i-1)/2)*o}const r=Math.min(3.4,(e.w/2-n)/i);return(t+.5)*r*Bd}pose(e,t,n,i){const r=e.edge,o=r.cum,a=r.pts,l=Math.max(0,Math.min(r.len,e.forward?t:r.len-t));let c=1;for(;c<o.length-1&&o[c]<l;)c++;const h=(l-o[c-1])/Math.max(o[c]-o[c-1],1e-6),u=3*(c-1),f=3*c;let d=a[f]-a[u],p=a[f+1]-a[u+1];const x=Math.hypot(d,p)||1;return d/=x,p/=x,e.forward||(d=-d,p=-p),i.x=a[u]+(a[f]-a[u])*h-p*n,i.z=a[u+1]+(a[f+1]-a[u+1])*h+d*n,i.y=a[u+2]+(a[f+2]-a[u+2])*h,i.h=Math.atan2(d,-p),i}}const nm=[20,11.5,8.5],NT=[["sedan",22],["suv",14],["taxi",26],["van",12],["truck",8],["bus",15]],UT=[["minibus",10]],FT=/Des Voeux Road|Queensway|Hennessy Road|Johnston Road|Yee Wo Street|Causeway Road|King's Road|Kennedy Town Praya|Catchick Street|Percival Street|Wong Nai Chung Road|Morrison Hill Road/,im=s=>s-Math.round(s/(2*Math.PI))*2*Math.PI,vn={x:0,y:0,z:0,h:0};class zT{constructor(e,t=[]){this.graph=e,this.cars=[],this.time=0,this.filled=!1,this.density=1,this.mix=NT.concat(UT.filter(n=>t.includes(n[0]))),this.trams=t.includes("tram"),this.mixTotal=this.mix.reduce((n,i)=>n+i[1],0)}_pickType(){let e=Math.random()*this.mixTotal;for(const[t,n]of this.mix)if((e-=n)<0)return t;return"sedan"}update(e,t,n=[]){this.time+=e;const i=420+Math.min(t.y,500)*.8,r=Math.round(this.density*Math.min(420,130*(i/420)**2));for(let o=this.cars.length-1;o>=0;o--){const a=this.cars[o];((a.x-t.x)**2+(a.z-t.z)**2>(i+160)**2||a.done)&&(this._leave(a),this.cars[o]=this.cars[this.cars.length-1],this.cars.pop())}for(let o=(this.filled?8:4e3)*this.density;o>0&&this.cars.length<r;o--)this._spawn(t,i,!this.filled);this.filled=!0;for(const o of this.cars)this._drive(o,e,n)}_leave(e){const t=e.de.cars,n=t.indexOf(e);n>=0&&t.splice(n,1)}_spawn(e,t,n){const i=this.graph,r=Math.random()*Math.PI*2,o=t*(n?Math.sqrt(Math.random()):.62+.38*Math.random()),a=i.cells.get(Math.floor((e.x+Math.cos(r)*o)/lh)*4096+Math.floor((e.z+Math.sin(r)*o)/lh));if(!a)return;const l=a[Math.floor(Math.random()*a.length)];if(l.len<24)return;const c=l.rev&&Math.random()<.5?l.rev:l.fwd,h=Math.floor(Math.random()*i.laneCount(l)),u=9+Math.random()*(l.len-18);this._place(l,c,h,u,.3)}_place(e,t,n,i,r){const o=this.graph;for(const c of t.cars)if(c.lane===n&&Math.abs(c.s-i)<14)return null;const a=e.tram&&this.trams&&Math.random()<r?"tram":this._pickType(),l={type:a,tint:Zx(a,Math.random()),half:ui[a].len/2,de:t,s:i,lane:n,lat:o.laneOffset(e,n),next:null,v:nm[e.cls]*.7,pace:.82+Math.random()*.3,hit:0,stuck:0,done:!1,x:0,y:0,z:0,h:0};return o.pose(t,i,l.lat,vn),l.x=vn.x,l.y=vn.y,l.z=vn.z,l.h=vn.h,t.cars.push(l),this.cars.push(l),l}_next(e){const t=e.de.to;let n=t.out.filter(l=>l.edge!==e.de.edge);if(n.length||(n=t.out),e.type==="tram"){const l=n.filter(c=>c.edge.tram);l.length&&(n=l)}if(!n.length)return null;this.graph.pose(e.de,e.de.edge.len,0,vn);const i=vn.h;let r=0;const o=n.map(l=>{this.graph.pose(l,0,0,vn);const c=Math.abs(im(vn.h-i))<.6?6:1.4;return r+=c,c});let a=Math.random()*r;for(let l=0;l<n.length;l++)if((a-=o[l])<0)return n[l];return n[0]}_drive(e,t,n){const i=this.graph;if(e.hit>0){e.hit-=t,e.v=0;return}const r=e.de.edge,o=r.len-e.s;let a=1/0;for(const p of e.de.cars)p!==e&&p.lane===e.lane&&p.s>e.s&&(a=Math.min(a,p.s-e.s-p.half-e.half-2.6));if(o<12+e.v*2){e.next||(e.next=this._next(e));const p=e.de.to;if(!e.next)o<2&&(e.done=!0);else{const x=o-5-e.half;p.deg>=3&&o>4.5+e.half&&(p.phase===e.de.id&&this.time<p.until||(this.time>=p.until+1.1?(p.phase=e.de.id,p.until=this.time+5+Math.random()*3):a=Math.min(a,x)));const m=Math.min(e.lane,i.laneCount(e.next.edge)-1);for(const g of e.next.cars)g.lane===m&&g.s<g.half+e.half+4&&(a=Math.min(a,x))}}const l=Math.sin(e.h),c=Math.cos(e.h);for(const p of n){if(Math.abs((p.y||0)-e.y)>3)continue;const x=p.x-e.x,m=p.z-e.z,g=x*l-m*c,v=x*c+m*l;g>0&&g<16&&Math.abs(v)<2.1&&(a=Math.min(a,g-e.half-4.5))}const h=nm[r.cls]*e.pace,u=a===1/0?h:Math.max(0,Math.min(h,a*.9));e.v+=Math.max(-10*t,Math.min(3.2*t,u-e.v)),a<=.1&&(e.v=0),e.stuck=e.v<.2?e.stuck+t:0,e.stuck>40&&(e.done=!0),e.s+=e.v*t,e.s>=r.len&&e.next&&(this._leave(e),e.s-=r.len,e.de=e.next,e.next=null,e.lane=Math.min(e.lane,i.laneCount(e.de.edge)-1),e.de.cars.push(e));const f=i.laneOffset(e.de.edge,e.lane);e.lat+=(f-e.lat)*Math.min(1,t*2),i.pose(e.de,e.s,e.lat,vn);const d=1-Math.exp(-t*7);e.x+=(vn.x-e.x)*d,e.z+=(vn.z-e.z)*d,e.y+=(vn.y-e.y)*d,e.h+=im(vn.h-e.h)*(1-Math.exp(-t*5))}}const OT=2.7,kT=40,BT=62,VT=11;class Vf{constructor(e,t,n,i,r){const o=ui[e];this.type=e,this.tint=t,this.len=o.len,this.radius=o.w/2+.15,this.x=n,this.y=0,this.z=i,this.h=r,this.vx=0,this.vz=0,this.vy=0,this.pitch=0,this.steer=0,this.speed=0,this.impact=0,this.dark=!0}update(e,t,n,i,r,o){const a=Math.sin(this.h),l=Math.cos(this.h);let c=this.vx*a-this.vz*l,h=this.vx*l+this.vz*a;const u=t.boost?BT:kT;t.f>0?c+=(c<0?24:(t.boost?15:10)*Math.max(0,1-c/u))*e:t.f<0?c-=(c>.5?26:7*Math.max(0,1+c/VT))*e:c-=Math.sign(c)*Math.min(Math.abs(c),1.6*e),c-=c*.12*e,t.handbrake&&(c-=Math.sign(c)*Math.min(Math.abs(c),13*e)),h*=Math.exp(-(t.handbrake?2:9)*e);const f=.6/(1+Math.abs(c)/13);this.steer+=(t.r*f-this.steer)*(1-Math.exp(-e*9)),this.h+=c*Math.tan(this.steer)/OT*(t.handbrake?1.3:1)*e,this.vx=a*c+l*h,this.vz=-l*c+a*h,this.speed=c,this.impact=0;const d=this.x+this.vx*e,p=this.z+this.vz*e;this._blocked(n,this.x,this.z)||!this._blocked(n,d,p)?(this.x=d,this.z=p):(this.impact=Math.hypot(this.vx,this.vz),this._blocked(n,d,this.z)?this._blocked(n,this.x,p)?(this.vx*=-.3,this.vz*=-.3):(this.z=p,this.vz*=.75,this.vx*=-.2):(this.x=d,this.vx*=.75,this.vz*=-.2));const x=Math.sin(this.h),m=Math.cos(this.h);for(const M of i)if(!(Math.abs((M.y||0)-this.y)>2.2))for(const b of[this.len*.27,-this.len*.27]){const C=this.x+x*b,D=this.z-m*b,N=C-M.x,U=D-M.z,H=Math.hypot(N,U),O=this.radius+M.r;if(H>=O||H<1e-4)continue;const z=N/H,F=U/H;this.x+=z*(O-H),this.z+=F*(O-H);const K=this.vx*z+this.vz*F;K<0&&(this.impact=Math.max(this.impact,-K),this.vx-=z*K*1.2,this.vz-=F*K*1.2,this.vx*=.85,this.vz*=.85,M.car&&-K>1.5&&(M.car.hit=2.5),!M.car&&-K>1.2&&(M.shove={vx:z*K*.75,vz:F*K*.75}))}this.x=Math.max(r.x0-200,Math.min(r.x1+200,this.x)),this.z=Math.max(r.z0-200,Math.min(r.z1+200,this.z));const g=(M,b)=>Math.max(o&&o.ground?o.ground(M,b):0,o?o.heightAt(M,b,this.y,1.3):0),v=g(this.x,this.z);this.y>v+.03?(this.vy-=28*e,this.y+=this.vy*e,this.y<=v&&(this.vy<-7&&(this.impact=Math.max(this.impact,-this.vy)),this.y=v,this.vy=0)):(this.y=v,this.vy=0);const y=Math.sin(this.h),_=Math.cos(this.h),T=this.len*.3,S=g(this.x+y*T,this.z-_*T),w=g(this.x-y*T,this.z+_*T),A=this.y>v+.3?0:Math.atan2(S-w,T*2);this.pitch+=(A-this.pitch)*Math.min(1,e*8)}_blocked(e,t,n){const i=Math.sin(this.h),r=Math.cos(this.h);for(const o of[-this.len*.3,0,this.len*.3])if(e.hit(t+i*o,n-r*o,this.y+.3,this.y+1.5,this.radius))return!0;return!1}}const Nt=.4,Jl=400,GT={water:"#1b3c58",pier:"#3d434c",plaza:"#363c45"};class HT{constructor(e,t,n){this.city=e,this.graph=t,this.dest=null,this.route=null,this.routeAge=9,this.arrived=0,this.searching=!1,this.onOpen=()=>{},this.onClose=()=>{},this.canvas=document.getElementById("minimap");const i=Math.round(this.canvas.clientWidth*Math.min(window.devicePixelRatio||1,2))||380;this.canvas.width=this.canvas.height=i,this.ctx=this.canvas.getContext("2d"),this.frame=0,this._drawCityMap(),this._makeBeacon(n),this._wireSearch()}_drawCityMap(){const e=this.city.meta.bounds;this.x0=e.x0-Jl,this.z0=e.z0-Jl;const t=document.createElement("canvas");t.width=Math.ceil((e.x1-e.x0+2*Jl)*Nt),t.height=Math.ceil((e.z1-e.z0+2*Jl)*Nt);const n=t.getContext("2d");n.fillStyle="#2a2f37",n.fillRect(0,0,t.width,t.height);const i=o=>{n.moveTo((o[0]-this.x0)*Nt,(o[1]-this.z0)*Nt);for(let a=2;a<o.length;a+=2)n.lineTo((o[a]-this.x0)*Nt,(o[a+1]-this.z0)*Nt);n.closePath()},r=(o,a)=>{if(n.beginPath(),i(o),a)for(const l of a)i(l);n.fill("evenodd")};for(const o of this.city.areas)n.fillStyle=GT[o.k]||"#2b5236",r(o.p,o.o);n.fillStyle="#434b58";for(const o of this.city.buildings)o.m||r(o.p,o.o);n.lineCap=n.lineJoin="round";for(const o of[1,0]){n.strokeStyle=o?"rgba(170, 178, 190, 0.25)":"#a3adbd";for(const a of this.city.roads)if(!(a.k===0==!!o||a.k===2)){n.lineWidth=o?.7:Math.max(1.2,a.w*Nt*.75),n.beginPath(),n.moveTo((a.p[0]-this.x0)*Nt,(a.p[1]-this.z0)*Nt);for(let l=2;l<a.p.length;l+=2)n.lineTo((a.p[l]-this.x0)*Nt,(a.p[l+1]-this.z0)*Nt);n.stroke()}}this.map=t}_makeBeacon(e){const t=new Si(7,7,900,20,1,!0);t.translate(0,450,0);const n=new yt({uniforms:{uTime:Be.uTime},transparent:!0,depthWrite:!1,side:Xt,blending:vi,vertexShader:`
        varying float vH;
        void main() {
          vH = position.y / 900.0;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        uniform float uTime;
        varying float vH;
        void main() {
          float pulse = 0.75 + 0.25 * sin(uTime * 3.0 - vH * 30.0);
          float a = (0.12 + 0.5 * pow(1.0 - vH, 2.0)) * pulse;
          gl_FragColor = vec4(vec3(1.0, 0.8, 0.3) * a, 1.0);
        }`});this.beacon=new tt(t,n),this.beacon.visible=!1,this.beacon.frustumCulled=!1,e.add(this.beacon)}find(e){const t=e.trim().toLowerCase();if(!t)return[];const n=[];for(const i of this.city.places){const r=i.n.toLowerCase();let o=0;r.startsWith(t)?o=100:r.includes(t)&&(o=50),i.zh&&i.zh.includes(e.trim())&&(o=Math.max(o,i.zh.startsWith(e.trim())?100:60)),o&&n.push({p:i,score:o+(i.star||i.zh?45:0)+Math.min(i.h||0,450)/12-r.length*.15})}return n.sort((i,r)=>r.score-i.score),n.slice(0,8).map(i=>i.p)}_wireSearch(){this.box=document.getElementById("search");const e=this.input=document.getElementById("search-input"),t=this.list=document.getElementById("search-results");let n=[],i=0;const r=()=>{t.innerHTML="",n.forEach((o,a)=>{const l=document.createElement("li");a===i&&(l.className="on");const c=document.createElement("b");c.textContent=o.zh?`${o.zh}  ${o.n}`:o.n;const h=document.createElement("span");h.textContent=o.h?`${Math.round(o.h)} m`:"",l.append(c,h),l.addEventListener("mousedown",u=>{u.preventDefault(),this.closeSearch(o)}),t.append(l)}),!n.length&&e.value.trim()&&(t.innerHTML='<li class="none">没有找到。试试英文名，比如 Empire State</li>')};e.addEventListener("input",()=>{n=this.find(e.value),i=0,r()}),e.addEventListener("keydown",o=>{o.stopPropagation(),o.key==="Escape"?this.closeSearch(null):o.key==="Enter"?this.closeSearch(n[i]||null):(o.key==="ArrowDown"||o.key==="ArrowUp")&&(o.preventDefault(),i=(i+(o.key==="ArrowDown"?1:-1)+n.length)%Math.max(n.length,1),r())}),e.addEventListener("keyup",o=>o.stopPropagation()),this._resetSearch=()=>{n=[],i=0,e.value="",r()}}openSearch(){this.searching||(this.searching=!0,this.onOpen(),this._resetSearch(),this.box.classList.add("show"),setTimeout(()=>this.input.focus(),0))}closeSearch(e){this.searching&&(this.searching=!1,this.box.classList.remove("show"),this.input.blur(),e&&this.setDestination(e),this.onClose())}setDestination(e){this.dest=e,this.route=null,this.routeAge=9,this.arrived=0,this.beacon.visible=!!e,e&&this.beacon.position.set(e.x,0,e.z)}_nearestNode(e,t){let n=null,i=1/0;for(const r of this.graph.nodes){const o=(r.x-e)**2+(r.z-t)**2;o<i&&(i=o,n=r)}return n}_route(e,t,n){const i=this.graph.nodes,r=i.length,o=this._nearestNode(e.x,e.z),a=this._nearestNode(t.x,t.z);if(!o||!a)return null;const l=new Float32Array(r).fill(1/0),c=new Uint8Array(r),h=new Array(r),u=new Int32Array(r).fill(-1);for(l[o.id]=0;;){let p=-1,x=1/0;for(let m=0;m<r;m++)!c[m]&&l[m]<x&&(x=l[m],p=m);if(p<0||p===a.id)break;c[p]=1;for(const m of n?i[p].out:i[p].adj){const g=m.to.id,v=x+m.edge.len;v<l[g]&&(l[g]=v,u[g]=p,h[g]=m)}}if(l[a.id]===1/0)return null;const f=[];for(let p=a.id;p!==o.id;p=u[p])f.push(h[p]);f.reverse();const d=[e.x,e.z];for(const p of f){const x=p.edge.pts,m=x.length/3;for(let g=0;g<m;g++){const v=p.forward?g:m-1-g;d.push(x[3*v],x[3*v+1])}}return d.push(t.x,t.z),{pts:d,length:l[a.id]}}update(e,t,n,i,r,o){if(this.dest){const a=Math.hypot(this.dest.x-t.x,this.dest.z-t.z);this.routeAge+=e,this.routeAge>2.5&&(this.routeAge=0,this.route=this._route(t,this.dest,r));const l=this.dest.zh||this.dest.n;o.row.hidden=!1,o.text.textContent=`${l} · ${a>=1e3?(a/1e3).toFixed(1)+" km":Math.round(a)+" m"}`,a<45&&(this.arrived=4,this.arrivedName=l,this.setDestination(null))}else this.arrived>0?(this.arrived-=e,o.row.hidden=!1,o.text.textContent=`已到达 ${this.arrivedName}`):o.row.hidden=!0;++this.frame%2===0&&this._drawMinimap(t,n,i)}_drawMinimap(e,t,n){const i=this.ctx,r=this.canvas.width,o=r/2,a=o-3,l=Math.min(1300,230+n*1.3),c=a/(l*Nt);if(i.clearRect(0,0,r,r),i.save(),i.beginPath(),i.arc(o,o,a,0,Math.PI*2),i.clip(),i.fillStyle="#2a2f37",i.fillRect(0,0,r,r),i.translate(o,o),i.rotate(-t),i.scale(c,c),i.drawImage(this.map,-(e.x-this.x0)*Nt,-(e.z-this.z0)*Nt),this.route){const f=this.route.pts;i.beginPath(),i.moveTo((f[0]-e.x)*Nt,(f[1]-e.z)*Nt);for(let d=2;d<f.length;d+=2)i.lineTo((f[d]-e.x)*Nt,(f[d+1]-e.z)*Nt);i.strokeStyle="#ffd76a",i.lineWidth=r/60/c,i.lineJoin=i.lineCap="round",i.stroke()}i.restore();const h=Math.cos(-t),u=Math.sin(-t);if(this.dest){const f=(this.dest.x-e.x)*Nt*c,d=(this.dest.z-e.z)*Nt*c;let p=f*h-d*u,x=f*u+d*h;const m=Math.hypot(p,x),g=a-r*.045;m>g&&(p*=g/m,x*=g/m),i.beginPath(),i.arc(o+p,o+x,r*.035,0,Math.PI*2),i.fillStyle="#ffd76a",i.fill(),i.lineWidth=r*.012,i.strokeStyle="#1a1f27",i.stroke()}i.font=`700 ${Math.round(r*.075)}px -apple-system, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ff7a6a",i.fillText("N",o+u*(a-r*.07),o-h*(a-r*.07)),i.beginPath(),i.moveTo(o,o-r*.06),i.lineTo(o+r*.04,o+r*.045),i.lineTo(o,o+r*.022),i.lineTo(o-r*.04,o+r*.045),i.closePath(),i.fillStyle="#fff",i.fill(),i.lineWidth=r*.01,i.strokeStyle="#1a1f27",i.stroke(),i.beginPath(),i.arc(o,o,a,0,Math.PI*2),i.lineWidth=r*.014,i.strokeStyle="rgba(255, 255, 255, 0.35)",i.stroke()}}const hs=[{id:"plane",share:.3,height:12,width:.47,start:.29,habit:.05,curve:1.08,lean:.044,trunk:1,colour:[.37,.49,.235]},{id:"locust",share:.25,height:10,width:.43,start:.32,habit:.15,curve:1.38,lean:.06,trunk:.74,colour:[.4,.52,.255]},{id:"oak",share:.2,height:11,width:.52,start:.24,habit:-.045,curve:1.65,lean:.06,trunk:1.15,colour:[.32,.45,.205]},{id:"ginkgo",share:.12,height:9.5,width:.31,start:.25,habit:.2,curve:.8,lean:.023,trunk:.77,colour:[.45,.54,.255]},{id:"elm",share:.13,height:13,width:.49,start:.33,habit:-.02,curve:.61,lean:.048,trunk:.93,colour:[.34,.48,.23]}],Ql=8,Dr=4,sm=128,WT=4,ch=.52,jx=.75;function XT(s){return()=>{s=s+1831565813|0;let e=Math.imul(s^s>>>15,s|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const ma=(s,e,t)=>new I(s,e,t),Qo=ma(0,1,0),xc=Math.PI*2;function rm(){const s=[],e=[],t=[],n=[],i=[],r=[];return{get count(){return s.length/3},vertex(o,a,l,c,h,u,f,d){s.push(o.x,o.y,o.z),e.push(a.x,a.y,a.z),t.push(l,c),n.push(h,u,f),i.push(d.x,d.y,d.z)},index:r,geometry(){const o=new Ve;return o.setAttribute("position",new Re(s,3)),o.setAttribute("normal",new Re(e,3)),o.setAttribute("uv",new Re(t,2)),o.setAttribute("aSurface",new Re(n,3)),o.setAttribute("aAnchor",new Re(i,3)),o.setIndex(r),o}}}function rf(s,e,t,n,i,r){const o=s.count;let a=0;for(let l=0;l<e.length;l++){const c=e[l],h=e[Math.min(l+1,e.length-1)].clone().sub(e[Math.max(0,l-1)]).normalize(),u=ma(0,0,1).cross(h).normalize(),f=h.clone().cross(u);l&&(a+=c.distanceTo(e[l-1]));for(let d=0;d<=n;d++){const p=d/n*xc,x=u.clone().multiplyScalar(Math.cos(p)).addScaledVector(f,Math.sin(p)),m=t[l]*(1+.1*Math.sin(p*3+l*.72));if(s.vertex(c.clone().addScaledVector(x,m),x,d/n,a*.68,-1,i,.36*(c.y/r)**2,c),l&&d){const g=o+l*(n+1)+d,v=g-n-1;s.index.push(v-1,v,g-1,v,g,g-1)}}}}function om(s,e,t,n,i,r,o,a,l,c){const h=t.clone().normalize(),u=h.clone().cross(Qo).normalize().applyAxisAngle(h,l).multiplyScalar(i);h.multiplyScalar(i*r);const f=e.clone().sub(n).normalize(),d=s.count;for(const[p,x]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const m=e.clone().addScaledVector(u,p).addScaledVector(h,x),g=f.clone().addScaledVector(u,p*.25).addScaledVector(h,x*.28).normalize();s.vertex(m,g,(p+1)/2,(x+1)/2,o,a,(.48+.16*(x+1))*(e.y/c)**2,e)}s.index.push(d,d+1,d+2,d,d+2,d+3)}function qT(s){const e=hs[s],t=XT(23072+s*281),n=e.height,i=n*e.width,r=rm(),o=rm(),a=d=>ma(n*e.lean*(Math.sin(d*4.5)+d*d),n*d,n*e.lean*(Math.cos(d*5.1)-1)),l=a(.56),c=[0,.028,.13,e.start,.47,.63,.79,.91].map(a),h=[.032,.025,.021,.017,.013,.008,.004,.001].map(d=>d*n*e.trunk);rf(r,c,h,8,.86,n);const u=[13,13,13,16,12][s],f=t()*xc;for(let d=0;d<u;d++){const p=d/(u-1),x=f+d*2.39996+(t()-.5)*.9,m=ma(Math.cos(x),0,Math.sin(x)),g=ma(-m.z,0,m.x),v=e.start+Math.pow(p,s===4?1.9:1.2)*(.7-e.start)+(t()-.5)*.06,y=a(v),_=Math.pow(Math.sin(Math.PI*(.36+p*.6)),s===3?1.15:.76),T=i*_*(.56+t()*.42),S=n*(.18+e.habit*.42+p*.075+t()*.08),w=(t()-.5)*T*.75,A=(t()-.5)*S*.66,M=C=>y.clone().addScaledVector(m,T*C).addScaledVector(g,w*Math.sin(C*4.4)*C).addScaledVector(Qo,S*Math.pow(C,e.curve)+A*Math.sin(C*Math.PI)),b=n*(.011-.006*p)*(.66+.7*t())*e.trunk;rf(r,[y,M(.41),M(.73),M(1)],[b,b*.67,b*.37,b*.045],5,.77+t()*.22,n);for(let C=0;C<5;C++){const D=.4+C*.138,N=M(D),U=C%2?1:-1,H=n*(.086+t()*.061)*(1-.28*p),O=m.clone().multiplyScalar(.27+t()*.44).addScaledVector(g,U*(.42+t()*.6)).addScaledVector(Qo,.32+t()*.59).normalize(),z=N.clone().addScaledVector(O,H);z.y=Math.min(z.y,n*(.88+t()*.065)),rf(o,[N,z],[b*.39,.007],3,.82,n);for(let K=0;K<3;K++){const $=N.clone().lerp(z,.41+.29*K);$.addScaledVector(g,(t()-.5)*n*.11),$.y+=(t()-.54)*n*.105,$.addScaledVector(m,(t()-.45)*n*.09);const Q=O.clone().addScaledVector(g,t()-.5).addScaledVector(Qo,(t()-.65)*1.4),ue=n*(.071+t()*.035)*(s===1?.9:1),ve=(.76+t()*.33)*(.91+.09*D);om(r,$,Q,l,ue,.76+t()*.22,Math.floor(t()*4),ve,t()*xc,n)}const F=N.clone().addScaledVector(O,.46*H).addScaledVector(Qo,-n*.035);om(o,F,O,l,n*(.04+t()*.02),.9,Math.floor(t()*4),.75+t()*.16,t()*xc,n)}}return{core:r.geometry(),detail:o.geometry()}}const hh=[42,69],Jx=[15,29],Qx=[3150,3550],YT=s=>Math.max(.65,Math.sqrt(s/11)),Ut=s=>Number.isInteger(s)?s+".0":String(s),am=`
  ${G2}
  attribute vec4 aPlace; // x, z, size, yaw (radians)
  attribute vec4 aTone; // brightness, yellow, seed, species
  uniform vec3 uPalette[${hs.length}];
  uniform float uHeight[${hs.length}];
  vec3 rotateY(vec3 p, vec2 turn) {
    return vec3(turn.x * p.x + turn.y * p.z, p.y, turn.x * p.z - turn.y * p.x);
  }
  vec3 treeTint(int kind) {
    return uPalette[kind] * aTone.x * vec3(1.0 + aTone.y * 0.20, 1.0 + aTone.y * 0.05, 1.0 - aTone.y * 0.32);
  }
  float lod(float d, float h, vec2 range) {
    return smoothstep(range.x, range.y, d / max(0.65, sqrt(h / 11.0)));
  }
`,lm=`
  vec3 foliage(vec3 base, vec3 n, float shadow, vec3 wp) {
    float incidence = dot(n, uSunDir);
    vec3 ambient = mix(uGndCol, uSkyCol, 0.5 + 0.5 * n.y);
    // Thin leaves transmit some sunlight at grazing and back-facing angles.
    vec3 transmission = uSunCol * vec3(0.64, 0.77, 0.36) * (0.12 + 0.26 * max(0.0, -incidence));
    // (street lamps at night reach the leaves from below and beside, whichever way they face)
    return base * (ambient + uSunCol * max(0.0, incidence) * shadow + transmission * (0.57 + 0.43 * shadow) + streetLight(wp, vec3(0.0, 0.3, 0.0)));
  }
  float coverage(float a) {
    return clamp((a - 0.38) / max(fwidth(a), 0.06) + 0.5, 0.0, 1.0);
  }
  vec3 bark(float shade) { return vec3(0.35, 0.305, 0.241) * shade; }

`,of=`
  // The shared map already does a bilinear depth comparison in hardware. One tap is enough
  // at leaf scale; the full shared PCF remains on the larger bark surfaces.
  float leafShadow(vec3 world, vec3 n) {
    if (uShadowInfo.w <= 0.0) return 1.0;
    float radius = uShadowInfo.z;
    vec3 sc = (uShadowMatrix * vec4(world + n * (0.6 * radius / 700.0), 1.0)).xyz;
    if (any(lessThan(sc, vec3(0.0))) || any(greaterThan(sc, vec3(1.0)))) return 1.0;
    float lit = texture(uShadowMap, vec3(sc.xy, sc.z - 0.7 / (2.0 * radius + 450.0)));
    float edge = smoothstep(0.8, 1.0, distance(world.xz, uShadowInfo.xy) / radius);
    return 1.0 - (1.0 - lit) * uShadowInfo.w * (1.0 - edge);
  }
`;function af(s,e){const t=Bx(e,0),n=t.fragmentShader.split("uniform sampler2D uMap;")[0];if(t.uniforms.uPalette={value:hs.map(r=>new I(...r.colour))},t.uniforms.uHeight={value:hs.map(r=>r.height)},t.side=Xt,t.alphaToCoverage=!0,t.name="Trees "+s,s==="impostor")return t.side=Hn,t.vertexShader=`
      ${am}
      uniform highp sampler2DShadow uShadowMap;
      uniform mat4 uShadowMatrix;
      uniform vec4 uShadowInfo;
      ${of}
      varying vec3 vPlane;
      varying vec2 vUv, vTopUv;
      flat varying vec3 vTint;
      flat varying float vTopShadow;
      flat varying vec2 vTurn, vBlend;
      flat varying vec4 vCells;
      flat varying float vFade, vFar, vTop, vTopRow, vDistance;
      void main() {
        int kind = int(aTone.w);
        float h = uHeight[kind] * aPlace.z;
        // (aPlace is relative to its chunk; the ground is looked up at the world position)
        vec3 origin = (modelMatrix * vec4(aPlace.x, h * ${Ut(ch)}, aPlace.y, 1.0)).xyz;
        origin.y += groundAt(origin.xz);
        vec3 eye = cameraPosition - origin;
        float d = length(eye);
        vFade = lod(d, h, vec2(${hh.map(Ut)}));
        vFar = smoothstep(${Qx.map(Ut)}, d);
        if (vFade <= 0.0 || vFar >= 1.0) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          return;
        }
        vec3 view = eye / d;
        float horizontal = length(view.xz);
        vec3 right = horizontal > 0.00002 ? vec3(view.z, 0.0, -view.x) / horizontal : vec3(1.0, 0.0, 0.0);
        float angle = (horizontal > 0.00002 ? atan(view.x, view.z + 0.000001) : 0.0) - aPlace.w;
        vec2 viewIndex = vec2(mod(angle * ${Ut(Ql/(2*Math.PI))}, ${Ut(Ql)}),
          clamp(asin(view.y) * ${Ut((Dr-1)*2/Math.PI)}, 0.0, ${Ut(Dr-1)}));
        vec2 cell = floor(viewIndex);
        float row = aTone.w * ${Ut(Dr)};
        vCells = vec4(cell.x, mod(cell.x + 1.0, ${Ut(Ql)}),
          row + cell.y, row + min(cell.y + 1.0, ${Ut(Dr-1)}));
        vBlend = fract(viewIndex);
        vTurn = vec2(cos(aPlace.w), sin(aPlace.w));
        vTint = treeTint(kind);
        // A crown only a few pixels wide can use the tilted overhead projection from lower
        // angles. The richer side projections stay in the low flyover range.
        float small = smoothstep(165.0, 465.0, d);
        vTop = smoothstep(mix(0.80, 0.57, small), mix(0.91, 0.72, small), view.y);
        vTopRow = row + ${Ut(Dr-1)};
        vDistance = d;
        vTopShadow = vTop > 0.0
          ? leafShadow(origin + vec3(0.0, h * 0.31, 0.0), vec3(0.0, 1.0, 0.0)) : 1.0;
        // The vertical view needs only the crown footprint. The silhouette near the horizon
        // includes the trunk and needs the whole tile.
        vec2 p = position.xy * mix(1.0, 0.86, vTop);
        if (kind == 3) p *= mix(1.0, 0.79, vTop);
        float c = cos(angle), s = sin(angle);
        vTopUv = mat2(c, s, -s, c) * p;
        p.y *= mix(1.0, view.y, vTop);
        vUv = p;
        vPlane = origin + (right * p.x + cross(view, right) * p.y) * (h * ${Ut(jx)});
        gl_Position = projectionMatrix * viewMatrix * vec4(vPlane, 1.0);
      }`,t.fragmentShader=n+lm+of+`
      uniform sampler2D uMap;
      varying vec3 vPlane;
      varying vec2 vUv, vTopUv;
      flat varying vec3 vTint;
      flat varying float vTopShadow;
      flat varying vec2 vTurn, vBlend;
      flat varying vec4 vCells;
      flat varying float vFade, vFar, vTop, vTopRow, vDistance;
      const vec2 atlasSize = vec2(${Ut(Ql)}, ${Ut(Dr*hs.length)});
      vec4 viewAt(vec2 cell, vec2 uv, vec2 dx, vec2 dy) {
        vec2 p = clamp(uv, vec2(${Ut(.5/sm)}), vec2(${Ut(1-.5/sm)}));
        return textureGrad(uMap, (cell + p) / atlasSize, dx, dy);
      }
      vec3 unpack(vec2 oct) {
        oct = oct * 2.0 - 1.0;
        vec3 n = vec3(oct, 1.0 - abs(oct.x) - abs(oct.y));
        n.xy += mix(vec2(clamp(-n.z, 0.0, 1.0)), -vec2(clamp(-n.z, 0.0, 1.0)), step(0.0, n.xy));
        return n;
      }
      // Weight by coverage when blending so a transparent neighbouring view contributes no colour.
      vec4 combine(vec4 a, vec4 b, float t) {
        float alpha = mix(a.a, b.a, t);
        return vec4(mix(a.rgb * a.a, b.rgb * b.a, t) / max(alpha, 0.001), alpha);
      }
      void main() {
        vec2 uv = vUv * vec2(0.5, -0.5) + 0.5;
        vec2 topUv = vTopUv * vec2(0.5, -0.5) + 0.5;
        // Mip selection follows the projection rather than the locations of tiles in the atlas.
        vec2 dx = dFdx(uv) / atlasSize, dy = dFdy(uv) / atlasSize;
        vec2 topDx = dFdx(topUv) / atlasSize, topDy = dFdy(topUv) / atlasSize;
        vec4 sampleView;
        if (vTop >= 1.0) {
          // One vertical projection, rotated with the tree. No azimuth switches near the zenith.
          sampleView = viewAt(vec2(0.0, vTopRow), topUv, topDx, topDy);
        } else {
          vec4 a = viewAt(vCells.xz, uv, dx, dy), b = viewAt(vCells.yz, uv, dx, dy);
          sampleView = combine(a, b, vBlend.x);
          if (vBlend.y > 0.0001) {
            vec4 c = viewAt(vCells.xw, uv, dx, dy), d = viewAt(vCells.yw, uv, dx, dy);
            sampleView = combine(sampleView, combine(c, d, vBlend.x), vBlend.y);
          }
          if (vTop > 0.0)
            sampleView = combine(sampleView, viewAt(vec2(0.0, vTopRow), topUv, topDx, topDy), vTop);
        }
        // Overlap the coverage ramps so the silhouette stays filled through the handoff.
        float alpha = coverage(sampleView.a) * min(1.0, 1.75 * vFade) * (1.0 - vFar);
        if (alpha < 0.025) discard;
        vec3 n = normalize(unpack(sampleView.gb));
        n.xz = vec2(vTurn.x * n.x + vTurn.y * n.z, vTurn.x * n.z - vTurn.y * n.x);
        float shadow = vTopShadow;
        if (vTop < 1.0) shadow = mix(leafShadow(vPlane + n * 1.5, n), shadow, vTop);
        float tone = sampleView.r;
        vec3 lit = tone < 0.275 ? bark(tone * 255.0 / 43.0) * lambert(n, vPlane) :
          foliage(vTint * (tone * 255.0 / 143.0), n, shadow, vPlane);
        gl_FragColor = vec4(applyFog(lit, vDistance), alpha);
      }`,t;const i=s==="core"?hh:Jx;return t.vertexShader=`
    ${am}
    uniform float uTime;
    uniform highp sampler2DShadow uShadowMap;
    uniform mat4 uShadowMatrix;
    uniform vec4 uShadowInfo;
    ${of}
    attribute vec3 aSurface, aAnchor;
    varying vec3 vWorld, vNormal, vSurface;
    varying float vLeafShadow;
    varying vec2 vUv;
    flat varying vec3 vTint;
    flat varying float vLod, vKind;
    void main() {
      int kind = int(aTone.w);
      float h = uHeight[kind] * aPlace.z;
      vec3 origin = (modelMatrix * vec4(aPlace.x, 0.0, aPlace.y, 1.0)).xyz;
      origin.y += groundAt(origin.xz);
      float d = distance(cameraPosition, origin + vec3(0.0, h * ${Ut(ch)}, 0.0));
      vLod = lod(d, h, vec2(${i.map(Ut)}));
      if (vLod >= 1.0) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        return;
      }
      vec2 turn = vec2(cos(aPlace.w), sin(aPlace.w));
      vec3 p = rotateY(position, turn) * aPlace.z;
      vec3 root = rotateY(aAnchor, turn) * aPlace.z;
      float gust = sin(uTime * 1.6 + dot(origin.xz + root.xz, vec2(0.125, 0.084)));
      float flutter = sin(uTime * 3.2 + aTone.z * 8.0 + dot(aAnchor, vec3(1.7, 0.8, -2.2)));
      p.xz += vec2(gust * 0.25 + flutter * 0.07, gust * 0.14 + flutter * 0.047) * aSurface.z * aPlace.z;
      vWorld = origin + p;
      vNormal = rotateY(normal, turn);
      vLeafShadow = aSurface.x >= 0.0 ? leafShadow(origin + root, vNormal) : 1.0;
      vSurface = aSurface;
      vTint = treeTint(kind);
      vKind = aTone.w;
      vUv = uv;
      gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
    }`,t.fragmentShader=n+lm+`
    uniform sampler2D uMap;
    varying vec3 vWorld, vNormal, vSurface;
    varying float vLeafShadow;
    varying vec2 vUv;
    flat varying vec3 vTint;
    flat varying float vLod, vKind;
    void main() {
      vec3 n = normalize(vNormal);
      float alpha = 1.0;
      vec3 lit;
      if (vSurface.x >= 0.0) {
        vec2 uv = (vec2(vSurface.x, vKind) + vec2(vUv.x, 1.0 - vUv.y)) / vec2(${Ut(WT)}, ${Ut(hs.length)});
        vec4 leaf = texture2D(uMap, uv);
        alpha = coverage(leaf.a);
        if (alpha < 0.025) discard;
        lit = foliage(vTint * vSurface.y * (0.62 + 0.57 * leaf.r), n, vLeafShadow, vWorld);
      } else {
        float grain = vUv.x * 58.0 + sin(vUv.y * 3.3 + vUv.x * 16.0) * 0.8;
        float cracks = 0.54 + 0.46 * smoothstep(0.09, 0.39, fract(grain * 0.81));
        float flecks = hash21(floor(vec2(grain, vUv.y * 22.0)));
        float knots = sin(vUv.x * 18.85 + sin(vUv.y * 2.2)) * sin(vUv.y * 7.7 - vUv.x * 30.0);
        float detail = 0.78 + 0.34 * mix(cracks, flecks, 0.37) + 0.09 * knots;
        lit = bark(vSurface.y * detail) * lambert(n, vWorld);
      }
      alpha *= min(1.0, 1.75 * (1.0 - vLod));
      gl_FragColor = vec4(applyFog(lit, distance(cameraPosition, vWorld)), alpha);
    }`,t}const as=hs,Vo=220,Nr=32,Go=2;function $T(s){const e=s.length/3,t=new Uint8Array(e),n=new Float32Array(e);for(let i=0;i<e;i++){const r=s[3*i],o=s[3*i+1];let a=Math.abs(r*3.171+o*.917)*7.31%1,l=0;for(;l<as.length-1&&(a-=as[l].share)>=0;)l++;t[i]=l,n[i]=Math.abs(r*12.9898+o*78.233)%1}return{species:t,rand:n}}const KT=new bi(2,2),cm=new vt,ZT=new I(0,1,0),jT=new Me,Ho=new I,ec=new I,lf=(s,e)=>s+","+e;function hm(s,e){let t=Math.imul(s^e,73244475);return t=Math.imul(t^t>>>16,73244475),((t^t>>>16)>>>0)/4294967296}function cf(s,e,t=!1){const n=new jh;n.setIndex(s.index);for(const[i,r]of Object.entries(s.attributes))n.setAttribute(i,r);for(const i of["aPlace","aTone"]){const r=new ii(new Float32Array(4*e),4);t&&r.setUsage(Jn),n.setAttribute(i,r)}return n.instanceCount=t?0:e,n}function JT(){const s=new yo(1);s.scale(1,.32,1),s.translate(0,.66,0);const e=new Si(.012,.048,.53,5,1,!0).toNonIndexed();e.translate(0,.265,0);const t=(i,r)=>{const o=new Uint8Array(i.attributes.position.count*3);for(let a=0;a<o.length;a+=3)o.set(r,a);i.setAttribute("aColor",new Ce(o,3,!0))};t(s,[88,117,58]),t(e,[88,73,53]);const n=Vd([s,e]);return s.dispose(),e.dispose(),n}function tc(){return Array.from({length:as.length},()=>[])}class QT{constructor(e,t,n=null){if(this.scene=e,this.count=Math.floor(t.length/3),this.data=t,this.gy=new Float32Array(this.count),n)for(let r=0;r<this.count;r++)this.gy[r]=n(t[3*r],t[3*r+1]);const i=$T(t);this.species=i.species,this.rand=i.rand,this.previous=new I(1/0,0,0),this.lastCore=tc(),this.lastDetail=tc(),this.visibleCore=tc(),this.visibleDetail=tc(),this.viewProjection=new Me,this.lastProjection=new Me().multiplyScalar(0),this.frustum=new go,this.viewSphere=new kt,this.viewDirty=!0}async loadModels(e=Bi+"models/trees/"){const t=new Rd,n=await Promise.allSettled(["tree-sprays.png","tree-impostors.png"].map(i=>t.loadAsync(e+i)));if(n.some(i=>i.status!=="fulfilled")){for(const i of n)i.status==="fulfilled"&&i.value.dispose();return console.warn("Tree atlases could not be loaded; using crown proxies."),[]}[this.sprays,this.impostors]=n.map(i=>i.value);for(const i of[this.sprays,this.impostors])i.flipY=!1,i.colorSpace=Gn,i.anisotropy=i===this.sprays?4:1;return as.map(i=>i.id)}_write(e,t,n,i=0,r=0){const{data:o,rand:a,species:l}=this,c=n*3;e.attributes.aPlace.setXYZW(t,o[c]-i,o[c+1]-r,this.scales[n],a[n]*Math.PI*2),e.attributes.aTone.setXYZW(t,this.brightness[n],this.yellow[n],a[n],l[n])}build(){this.root=new pi,this.root.name="Trees",this.scene.add(this.root),this.cells=new Map,this.chunks=[],this.scales=new Float32Array(this.count),this.heights=new Float32Array(this.count),this.rangeScale=new Float32Array(this.count),this.sortDistance=new Float32Array(this.count),this.brightness=new Float32Array(this.count),this.yellow=new Float32Array(this.count),this.maxCore=0,this.previous.set(1/0,0,0);const e=new Map,t=this.data;for(let o=0;o<this.count;o++){const a=t[3*o],l=t[3*o+1],c=as[this.species[o]],h=this.rand[o],u=Math.max(0,t[3*o+2])*(.92+h*.2);if(!(u>0))continue;const f=c.height*u;this.scales[o]=u,this.heights[o]=f,this.rangeScale[o]=YT(f);const d=Math.imul(Math.round(a*103),73856093)^Math.imul(Math.round(l*103),19349663);this.brightness[o]=.86+hm(d,127)*.29,this.yellow[o]=(hm(d,5521)-.5)*1.08;const p=Math.floor(a/Vo),x=Math.floor(l/Vo),m=lf(p,x);let g=e.get(m);if(g||(g={list:[],x:(p+.5)*Vo,z:(x+.5)*Vo,height:0},e.set(m,g)),g.list.push(o),g.height=Math.max(g.height,f),this.sprays){const v=lf(Math.floor(a/Nr),Math.floor(l/Nr));let y=this.cells.get(v);y||this.cells.set(v,y=[]),y.push(o),this.maxCore=Math.max(this.maxCore,hh[1]*this.rangeScale[o])}}const n=JT(),i=Rn(),r=this.impostors?af("impostor",this.impostors):null;for(const o of e.values()){const{list:a,x:l,z:c,height:h}=o,u=new Un(n,i,a.length);u.position.set(l,0,c),u.layers.set(r?1:0),r||u.layers.enable(1),u.name=r?"Tree shadows":"Tree fallback";for(let x=0;x<a.length;x++){const m=a[x],g=as[this.species[m]],v=this.heights[m];cm.setFromAxisAngle(ZT,this.rand[m]*Math.PI*2),Ho.set(t[3*m]-l,this.gy[m],t[3*m+1]-c),ec.set(v*(g.width+.013)*(r?.85:1),v,v*(g.width+.013)*(r?.85:1)),u.setMatrixAt(x,jT.compose(Ho,cm,ec))}if(u.computeBoundingSphere(),this.root.add(u),!r)continue;a.sort((x,m)=>this.heights[m]-this.heights[x]);const f=cf(KT,a.length),d=new Zt;for(let x=0;x<a.length;x++){const m=a[x],g=this.heights[m];this._write(f,x,m,l,c);const v=Math.SQRT2*g*jx;Ho.set(t[3*m]-l,this.gy[m]+g*ch,t[3*m+1]-c),d.expandByPoint(ec.copy(Ho).addScalar(-v)),d.expandByPoint(ec.copy(Ho).addScalar(v))}f.boundingSphere=d.getBoundingSphere(new kt);const p=new tt(f,r);p.name="Tree impostors",p.position.set(l,0,c),p.renderOrder=2,this.root.add(p),this.chunks.push({mesh:p,x:l,z:c,reach:Math.hypot(Vo*.71,h*.6)+h})}if(this.sprays){const o=af("core",this.sprays),a=af("detail",this.sprays);this.local=as.map((l,c)=>{const{core:h,detail:u}=qT(c),f=(d,p,x)=>{const m=new tt(cf(d,0,!0),p);return m.name=x,m.frustumCulled=!1,m.visible=!1,this.root.add(m),{source:d,mesh:m,capacity:0,instances:[]}};return{core:f(h,o,"Tree core"),detail:f(u,a,"Tree detail")}}),this.previousBeforeRender=this.scene.onBeforeRender,this.beforeRender=(l,c,h,u)=>{var f;(f=this.previousBeforeRender)==null||f.call(c,l,c,h,u),h.layers.isEnabled(0)&&(this.update(h.position),this._cullLocal(h))},this.scene.onBeforeRender=this.beforeRender}}_populate(e,t){const{mesh:n,instances:i}=e;if(i.length===t.length&&i.every((o,a)=>o===t[a]))return;i.length=t.length;for(let o=0;o<t.length;o++)i[o]=t[o];if(n.visible=t.length>0,!n.visible){n.geometry.instanceCount=0;return}t.length>e.capacity&&(e.capacity=Math.max(32,Math.ceil(t.length*1.25)),n.geometry.dispose(),n.geometry=cf(e.source,e.capacity,!0));const r=n.geometry;for(let o=0;o<t.length;o++)this._write(r,o,t[o]);r.instanceCount=t.length;for(const o of["aPlace","aTone"]){const a=r.attributes[o];a.clearUpdateRanges(),a.addUpdateRange(0,t.length*4),a.needsUpdate=!0}}update(e){if(!this.local||this.previous.distanceToSquared(e)<Go**2)return;this.previous.copy(e),this.viewDirty=!0;for(const{mesh:u,x:f,z:d,reach:p}of this.chunks)u.visible=Math.hypot(e.x-f,e.z-d)<Qx[1]+p+Go;const t=this.lastCore,n=this.lastDetail;for(const u of[...t,...n])u.length=0;const i=this.maxCore+Go,r=Math.floor((e.x-i)/Nr),o=Math.floor((e.x+i)/Nr),a=Math.floor((e.z-i)/Nr),l=Math.floor((e.z+i)/Nr),c=this.data;for(let u=r;u<=o;u++)for(let f=a;f<=l;f++){const d=this.cells.get(lf(u,f));if(d)for(const p of d){const x=c[3*p]-e.x,m=c[3*p+1]-e.z,g=this.gy[p]+this.heights[p]*ch-e.y,v=x*x+g*g+m*m,y=this.rangeScale[p],_=this.species[p];this.sortDistance[p]=v,v<(hh[1]*y+Go)**2&&t[_].push(p),v<(Jx[1]*y+Go)**2&&n[_].push(p)}}const h=(u,f)=>this.sortDistance[u]-this.sortDistance[f];for(const u of t)u.sort(h);for(const u of n)u.sort(h)}_cullLocal(e){const t=this.viewProjection.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);if(!this.viewDirty&&t.equals(this.lastProjection))return;this.viewDirty=!1,this.lastProjection.copy(t),this.frustum.setFromProjectionMatrix(t);const n=this.viewSphere,i=this.data,r=(o,a)=>{a.length=0;for(const l of o){const c=this.heights[l];n.center.set(i[l*3],this.gy[l]+c*.53,i[l*3+1]),n.radius=c*.8+.4,this.frustum.intersectsSphere(n)&&a.push(l)}return a};for(let o=0;o<as.length;o++)this._populate(this.local[o].core,r(this.lastCore[o],this.visibleCore[o])),this._populate(this.local[o].detail,r(this.lastDetail[o],this.visibleDetail[o]))}dispose(){var n,i;if(!this.root)return;this.scene.onBeforeRender===this.beforeRender&&(this.scene.onBeforeRender=this.previousBeforeRender);const e=new Set,t=new Set;this.root.traverse(r=>{r.isMesh&&(r.isInstancedMesh&&r.dispose(),e.add(r.geometry),t.add(r.material))}),this.root.removeFromParent();for(const r of e)r.dispose();for(const r of t)r.dispose();(n=this.sprays)==null||n.dispose(),(i=this.impostors)==null||i.dispose()}}const nc=4096;class eE{constructor(e,t){this.renderer=e,this.scene=t;const n=new Rh(nc,nc);n.compareFunction=Th,n.minFilter=n.magFilter=wt,this.target=new pn(nc,nc,{depthTexture:n,format:ar,type:Wn}),this.camera=new xo(-1,1,1,-1,1,2),this.camera.layers.set(1),this.material=new Kt({colorWrite:!1}),this.centre=new I(1e9,0,1e9),this.radius=0,this.toUv=new Me().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Be.uShadowMap.value=n}update(e,t,n){Be.uShadowInfo.value.w=.92*(1-n);const i=t<160?700:t<520?1300:2400,r=Math.max(Math.abs(e.x-this.centre.x),Math.abs(e.z-this.centre.z));if(i===this.radius&&r<i*.2)return;this.radius=i,this.centre.set(Math.round(e.x/20)*20,0,Math.round(e.z/20)*20);const o=this.camera,a=i*1.5+500;o.left=o.bottom=-i,o.right=o.top=i,o.near=i*.5+100,o.far=i*2.5+550,o.position.copy(this.centre).addScaledVector(B2,a),o.lookAt(this.centre),o.updateProjectionMatrix(),o.updateMatrixWorld(),Be.uShadowMatrix.value.copy(this.toUv).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse),Be.uShadowInfo.value.set(this.centre.x,this.centre.z,i,Be.uShadowInfo.value.w);const l=this.renderer,c=l.getRenderTarget();this.scene.overrideMaterial=this.material,l.setRenderTarget(this.target),l.clear(),l.render(this.scene,o),l.setRenderTarget(c),this.scene.overrideMaterial=null}}const tE=230,ic=(s,e,t)=>{const n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},ea=(s,e)=>{const t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},ev=[[-563,367,1567,[.3,.85,1],2],[-795,416,908,[1,.74,.34],2],[-698,484,-1090,[1,.25,.62],2],[684,374,1498,[1,.78,.4],1],[-1266,346,985,[.62,.42,1],1],[-663,283,1545,[.45,.9,1],1],[898,284,-155,[1,.3,.7],1],[706,261,-448,[.75,.85,1],1]],tv=4.2,nv=1.6,um=tv+nv,vc=9,fm=1500,nE=300,hf=ev.reduce((s,e)=>s+e[4]*vc,0),Gf=11;function iE(s,e,t,n=null){let i=0;const r=n?ic(um-2.5,um,n.tau):0,o=(vc-1)/2;return ev.forEach(([a,l,c,h,u],f)=>{let d=0,p=0;for(const[m,g,v]of s){const y=e-v;if(y<0||y>42)continue;const _=y-Math.hypot(a-m,c-g)/tE;if(_<0)continue;const T=ic(0,1.2,_)*(1-ic(28,42,y));T>d&&(d=T,p=_)}if(d<.01)return;const x=1.9*ic(0,3,p)*(.78+.22*Math.sin(e*.9+f*2.1))/2;for(let m=0;m<u;m++){const g=f*1.3+e*.2*(f%2?1:-1)+m*Math.PI/2;let v=Math.sin(g),y=-Math.cos(g);const _=.3*Math.sin(e*.5+f+m*1.7);if(r>0){let[T,S]=n.plan.right;T*v+S*y<0&&(T=-T,S=-S),v+=(T-v)*r,y+=(S-y)*r;const w=Math.hypot(v,y)||1;v/=w,y/=w}for(let T=0;T<vc;T++){let S=(T/(vc-1)-.5)*2*x+_,w=1;if(r>0){const M=Math.sign(T-o),b=M*(1.26+.24*((Math.abs(T-o)-1)/(o-1)));S+=(b-S)*r,w=m>0||M===0?1-r:1-.15*r}if(w<.01)continue;const A=i*Gf;t[A]=a,t[A+1]=l,t[A+2]=c,t[A+3]=v*Math.sin(S),t[A+4]=Math.cos(S),t[A+5]=y*Math.sin(S),t[A+6]=h[0],t[A+7]=h[1],t[A+8]=h[2],t[A+9]=d*w*(.72+.28*Math.sin(e*3.1+T*1.7+f)),t[A+10]=fm+(nE-fm)*r,i++}}}),i}const dm={A:"01110 10001 10001 11111 10001 10001 10001",B:"11110 10001 10001 11110 10001 10001 11110",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 11110",E:"11111 10000 10000 11110 10000 10000 11111",F:"11111 10000 10000 11110 10000 10000 10000",G:"01110 10001 10000 10111 10001 10001 01111",H:"10001 10001 10001 11111 10001 10001 10001",I:"11111 00100 00100 00100 00100 00100 11111",J:"00111 00010 00010 00010 00010 10010 01100",K:"10001 10010 10100 11000 10100 10010 10001",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",N:"10001 11001 10101 10011 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 10001 10001 11110 10000 10000 10000",Q:"01110 10001 10001 10001 10101 10010 01101",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",T:"11111 00100 00100 00100 00100 00100 00100",U:"10001 10001 10001 10001 10001 10001 01110",V:"10001 10001 10001 10001 10001 01010 00100",W:"10001 10001 10001 10101 10101 11011 10001",X:"10001 10001 01010 00100 01010 10001 10001",Y:"10001 10001 01010 00100 00100 00100 00100",Z:"11111 00001 00010 00100 01000 10000 11111",0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 01110 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100"," ":"00000 00000 00000 00000 00000 00000 00000"};function sE({text:s="HONG KONG",centre:e,yaw:t=0,width:n=1200,from:i,groundY:r=0}){const o=[...s.toUpperCase()].map(v=>(dm[v]||dm[" "]).split(" ")),a=o.length*6-1,l=n/a,c=Math.cos(t*Math.PI/180),h=Math.sin(t*Math.PI/180),u=[];o.forEach((v,y)=>{v.forEach((_,T)=>{[..._].forEach((S,w)=>{if(S==="1")for(const A of[-.25,.25])for(const M of[-.25,.25]){const b=(y*6+w+.5+A-a/2)*l,C=(3-T+M)*l;u.push(e[0]+c*b,e[1]+C,e[2]+h*b)}})})});const f=u.length/3,d=Math.ceil(Math.sqrt(f)),p=[],x=[],m=[],g=i||[e[0],e[2]];for(let v=0;v<f;v++){p.push(g[0]+(v%d-d/2)*3,r+1.5,g[1]+(Math.floor(v/d)-d/2)*3);const y=ea(v,1)*Math.PI*2,_=60+160*ea(v,2);x.push((g[0]+e[0])/2+Math.cos(y)*_,e[1]*(.45+.25*ea(v,3)),(g[1]+e[2])/2+Math.sin(y)*_),m.push(nv*ea(v,4))}return{count:f,ground:p,mid:x,target:u,delay:m,right:[c,h]}}function rE(s,e,t){if(!s||e<0)return 0;const{count:n,ground:i,mid:r,target:o,delay:a}=s;for(let l=0;l<n;l++){const c=Math.min(1,Math.max(0,(e-a[l])/tv)),h=c*c*c*(c*(c*6-15)+10),u=(1-h)*(1-h),f=2*h*(1-h),d=h*h,p=c>=1?.5:0;for(let x=0;x<3;x++)t[l*3+x]=u*i[l*3+x]+f*r[l*3+x]+d*o[l*3+x]+p*Math.sin(e*(1.1+.4*ea(l,5+x))+l*(x+1))}return n}const oE=240,aE=1800,pm=1.8,lE=2.6,sc=4e3,iv=1e3,cE=s=>Math.min(3,Math.max(.22,s/iv));function hE(){return new yt({transparent:!0,depthWrite:!1,blending:vi,side:Xt,vertexShader:`
      attribute vec4 aTint;
      varying vec4 vTint;
      varying float vAlong;
      varying vec3 vN, vV;
      void main() {
        vTint = aTint;
        vAlong = uv.y;
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * mat3(instanceMatrix) * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec4 vTint;
      varying float vAlong;
      varying vec3 vN, vV;
      void main() {
        float core = pow(abs(dot(normalize(vN), normalize(vV))), 1.5);
        float fade = pow(1.0 - vAlong, 1.2);
        gl_FragColor = vec4(vTint.rgb * (vTint.a * core * fade * 1.3), 1.0);
      }`})}class uE{constructor(e,t){this.colliders=t,this.orbs=[],this.next=0;const n=new ds(1.4,14,10),i=new ds(5,14,10),r=new Kt({color:16777215}),o=new Kt({color:6737151,transparent:!0,opacity:.28,blending:vi,depthWrite:!1});for(let l=0;l<6;l++){const c=new tt(n,r);c.add(new tt(i,o)),c.visible=!1,e.add(c),this.orbs.push({mesh:c,dir:new I,live:!1,travelled:0})}const a=new Si(1,1,1,8,1,!0).translate(0,.5,0);this.beamTint=new ii(new Float32Array(hf*4),4),this.beamTint.setUsage(Jn),a.setAttribute("aTint",this.beamTint),this.beams=new Un(a,hE(),hf),this.beams.frustumCulled=!1,this.beams.count=0,this.beams.renderOrder=5,e.add(this.beams),this.beamData=new Float32Array(hf*Gf),this.droneMesh=new Un(new yo(lE,1),new Kt({color:new pe(2.4,2.8,3.2),toneMapped:!1}),sc),this.droneMesh.frustumCulled=!1,this.droneMesh.count=0,e.add(this.droneMesh),this.dronePos=new Float32Array(sc*3),this.formation=null}startDrones(e,t=Be.uTime.value){const n=sE(e);if(n.count>sc)throw new Error(`a formation of ${n.count} drones is more than ${sc}`);this.formation={plan:n,start:t}}reset(){for(const e of Be.uWaves.value)e.z=-1e3;this.formation=null,this.beams.count=0,this.droneMesh.count=0}fire(e,t){const n=this.orbs.find(i=>!i.live);return n?(n.live=!0,n.travelled=0,n.dir.copy(t),n.mesh.position.copy(e).addScaledVector(t,4),n.mesh.visible=!0,!0):!1}burst(e,t,n=0){var i;Be.uWaves.value[this.next].set(e,t,Be.uTime.value-n,1),n||(i=this.onBurst)==null||i.call(this,e,t),this.next=(this.next+1)%Be.uWaves.value.length}update(e,t){for(const n of this.orbs){if(!n.live)continue;const i=n.mesh.position;for(let r=oE*e;r>0&&n.live;r-=3){const o=Math.min(3,r);i.addScaledVector(n.dir,o),n.travelled+=o,(i.y<1||n.travelled>aE||this.colliders.hitPoint(i.x,i.z,i.y-.5,i.y+.5))&&(n.live=!1,n.mesh.visible=!1,this.burst(i.x,i.z))}n.mesh.scale.setScalar(1+.25*Math.sin(Be.uTime.value*30))}this.drawSetPieces(Be.uTime.value,t)}drawSetPieces(e,t){const n=this._m||(this._m=new Me),i=this._q||(this._q=new vt),r=this._up||(this._up=new I(0,1,0)),o=this._dir||(this._dir=new I),a=this._at||(this._at=new I),l=this._size||(this._size=new I),c=Be.uWaves.value.map(p=>[p.x,p.y,p.z]);this.formation&&e-this.formation.start>90&&(this.formation=null);const h=this.formation?e-this.formation.start:-1,u=iE(c,e,this.beamData,h>=0?{plan:this.formation.plan,tau:h}:null),f=this.beamData;for(let p=0;p<u;p++){const x=p*Gf;i.setFromUnitVectors(r,o.set(f[x+3],f[x+4],f[x+5])),this.beams.setMatrixAt(p,n.compose(a.set(f[x],f[x+1],f[x+2]),i,l.set(pm,f[x+10],pm))),this.beamTint.setXYZW(p,f[x+6],f[x+7],f[x+8],f[x+9])}this.beams.count=u,u&&(this.beams.instanceMatrix.needsUpdate=!0,this.beamTint.needsUpdate=!0);const d=this.formation?rE(this.formation.plan,h,this.dronePos):0;i.identity();for(let p=0;p<d;p++)a.fromArray(this.dronePos,p*3),this.droneMesh.setMatrixAt(p,n.compose(a,i,l.setScalar(cE(t?a.distanceTo(t):iv))));this.droneMesh.count=d,d&&(this.droneMesh.instanceMatrix.needsUpdate=!0)}}const mm=500;function gm(s,e,t){let n=!1;for(let i=0,r=t.length-2;i<t.length;r=i,i+=2){const o=t[i],a=t[i+1],l=t[r],c=t[r+1];a>e!=c>e&&s<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}const fE=(s,e,t)=>gm(e,t,s.p)&&!(s.o&&s.o.some(n=>gm(e,t,n)));function yc(s,e){const t=s.index?s.toNonIndexed():s,n=t.attributes.position.count,i=new Uint8Array(n*3);for(let r=0;r<n;r++)i.set(e,r*3);return t.setAttribute("aColor",new Ce(i,3,!0)),t.deleteAttribute("uv"),t}function dE(){const s=new wi(1,1,1);return s.translate(0,.5,0),yc(s,[255,255,255])}function pE(){const s=new wi(2.3,2.4,2.3);s.translate(0,1.2,0);const e=new Si(1.75,1.75,3.1,10,1,!0);e.translate(0,3.95,0);const t=new qa(1.95,1.1,10,1,!0);return t.translate(0,6.05,0),Vd([yc(s,[58,54,50]),yc(e,[134,96,66]),yc(t,[70,66,62])])}function mE(s,e,t,n=new Set){const i=new Map,r=(v,y)=>{const _=Math.floor(v/mm)*4096+Math.floor(y/mm);let T=i.get(_);return T||i.set(_,T={boxes:[],towers:[]}),T};let o=0;e.forEach((v,y)=>{if(v.r||v.nr||v.cr||v.h<11||v.p.length<8||v.lm!=null&&n.has(v.lm))return;let _=0,T=1/0,S=-1/0,w=1/0,A=-1/0,M=0,b=1,C=0;const D=v.p.length/2;for(let $=0;$<D;$++){const Q=($+1)%D,ue=v.p[2*$],ve=v.p[2*$+1],W=v.p[2*Q],ee=v.p[2*Q+1];_+=ue*ee-W*ve,T=Math.min(T,ue),S=Math.max(S,ue),w=Math.min(w,ve),A=Math.max(A,ve);const he=Math.hypot(W-ue,ee-ve);he>M&&(M=he,b=(W-ue)/he,C=(ee-ve)/he)}if(_=Math.abs(_)/2,_<110)return;let N=v.s*7919+y*104729>>>0;const U=()=>(N=Math.imul(N,1664525)+1013904223>>>0)/4294967296,H=Math.atan2(-C,b),O=($,Q,ue,ve)=>{for(const[W,ee]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const he=$+b*W*ue*.5-C*ee*ve*.5,le=Q+C*W*ue*.5+b*ee*ve*.5;if(!fE(v,he,le))return!1}return!t.hitPoint($,Q,v.h+(v.e||0)+.4,v.h+(v.e||0)+3)},z=($,Q,ue=7)=>{for(let ve=0;ve<ue;ve++){const W=T+(.15+.7*U())*(S-T),ee=w+(.15+.7*U())*(A-w);if(O(W,ee,$+1.6,Q+1.6))return[W,ee]}return null},F=Math.sqrt(_),K=Math.min(4,1+Math.floor(_/500+U()*1.4));for(let $=0;$<K;$++){const Q=Math.min(F*.42,2.4+U()*6),ue=Math.min(F*.36,2+U()*4.5),ve=1.4+U()*(v.h>60?4.5:2.4),W=z(Q,ue);if(!W)continue;const ee=.42+U()*.3;r(W[0],W[1]).boxes.push({x:W[0],y:v.h+(v.e||0),z:W[1],w:Q,h:ve,d:ue,angle:H,shade:ee}),o++}});const a=dE(),l=pE(),c=Rn(),h=new Me,u=new vt,f=new I(0,1,0),d=new I,p=new I,x=new pe;let m=0;const g=(v,y,_)=>{if(!y.length)return;const T=new Un(v,c,y.length);y.forEach((S,w)=>{_(S),T.setMatrixAt(w,h.compose(d,u,p)),T.setColorAt(w,x)}),T.computeBoundingSphere(),T.layers.enable(1),s.add(T),m+=v.attributes.position.count/3*y.length};for(const v of i.values())g(a,v.boxes,y=>{d.set(y.x,y.y,y.z),u.setFromAxisAngle(f,y.angle),p.set(y.w,y.h,y.d),x.setRGB(y.shade,y.shade,y.shade*1.03)}),g(l,v.towers,y=>{d.set(y.x,y.y,y.z),u.setFromAxisAngle(f,y.angle),p.setScalar(y.s),x.setRGB(1,1,1)});return{count:o,triangles:Math.round(m)}}const Ur=60;class gE{constructor(e){this.segs=[],this.grid=new Map;for(const t of e){if(!t.y||!t.y.some(i=>i>.3))continue;const n=t.w/2+.3;for(let i=0;i+3<t.p.length;i+=2){const r=t.g?t.g[i/2]:0,o=t.g?t.g[i/2+1]:0,a={x0:t.p[i],z0:t.p[i+1],y0:t.y[i/2]+r,x1:t.p[i+2],z1:t.p[i+3],y1:t.y[i/2+1]+o,hw:n},l=this.segs.push(a)-1,c=Math.floor((Math.min(a.x0,a.x1)-n)/Ur),h=Math.floor((Math.max(a.x0,a.x1)+n)/Ur),u=Math.floor((Math.min(a.z0,a.z1)-n)/Ur),f=Math.floor((Math.max(a.z0,a.z1)+n)/Ur);for(let d=c;d<=h;d++)for(let p=u;p<=f;p++){const x=d*65536+p;let m=this.grid.get(x);m||this.grid.set(x,m=[]),m.push(l)}}}}heightAt(e,t,n,i=1){const r=this.grid.get(Math.floor(e/Ur)*65536+Math.floor(t/Ur));let o=-1/0;if(!r)return o;for(const a of r){const l=this.segs[a],c=l.x1-l.x0,h=l.z1-l.z0,u=c*c+h*h;let f=u>0?((e-l.x0)*c+(t-l.z0)*h)/u:0;f=f<0?0:f>1?1:f;const d=e-(l.x0+c*f),p=t-(l.z0+h*f);if(d*d+p*p>l.hw*l.hw)continue;const x=l.y0+(l.y1-l.y0)*f;x<=n+i&&x>o&&(o=x)}return o}}const xE=.5,Wo=[0,8,16,25,35,47,64],xm=[293.66,440,659.25,739.99];function yn(s,e,t){return Math.min(t,Math.max(e,Number.isFinite(s)?s:0))}function Mn(s,e){const t=s.createGain();return t.gain.value=0,t.connect(e),t}function is(s,e,t,n,i=.707){const r=s.createBiquadFilter();return r.type=t,r.frequency.value=n,r.Q.value=i,r.connect(e),r}function Fr(s,e,t,n){const i=s.createOscillator();return i.type=t,i.frequency.value=n,i.connect(e),i}function rc(s,e,t,n,i){const r=e+i;s.cancelScheduledValues(e),s.setValueAtTime(0,e),s.linearRampToValueAtTime(n,e+t),s.exponentialRampToValueAtTime(n*.002,r-.012),s.linearRampToValueAtTime(0,r)}function vE(s){const e=s.createBuffer(2,4*s.sampleRate,s.sampleRate);for(let t=0;t<e.numberOfChannels;t++){const n=e.getChannelData(t);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1}return e}function yE(s){const e=s.createWaveShaper(),t=new Float32Array(2049);for(let ue=0;ue<t.length;ue++){const ve=ue/1024-1,W=Math.abs(ve);t[ue]=W<=.7?ve:Math.sign(ve)*(.7+.26*Math.tanh((W-.7)/.26))}e.curve=t,e.connect(s.destination);const n=s.createDynamicsCompressor();n.threshold.value=-17,n.knee.value=14,n.ratio.value=3,n.attack.value=.006,n.release.value=.2,n.connect(e);const i=Mn(s,n),r=vE(s),o=s.createBufferSource();o.buffer=r,o.loop=!0;const a=s.createChannelSplitter(2);o.connect(a);const l=Mn(s,i),c=is(s,l,"lowpass",280),h=Fr(s,c,"triangle",34),u=Mn(s,c),f=Fr(s,u,"sawtooth",37.4),d=Mn(s,c);a.connect(d,0);const p=Mn(s,i),x=is(s,p,"bandpass",145,.65);a.connect(x,0);const m=Mn(s,i),g=is(s,m,"bandpass",850,4.5);a.connect(g,1);const v=Mn(s,m),y=Fr(s,v,"triangle",850),_=Mn(s,i),T=is(s,_,"lowpass",620),S=is(s,T,"highpass",65);o.connect(S);const w=Mn(s,i),A=s.createChannelMerger(2);A.connect(w);const M=s.createBiquadFilter(),b=s.createBiquadFilter();M.type=b.type="bandpass",M.frequency.value=118,b.frequency.value=154,M.Q.value=b.Q.value=.62,a.connect(M,0),a.connect(b,1),M.connect(A,0,0),b.connect(A,0,1);const C=Mn(s,i),D=is(s,C,"bandpass",980,.58);o.connect(D);const N=Mn(s,i),U=is(s,N,"lowpass",760);a.connect(U,1);const H=Fr(s,N,"sine",92),O=Mn(s,i),z=is(s,O,"lowpass",800),F=Fr(s,z,"triangle",390),K=Mn(s,z),$=Fr(s,K,"sine",580),Q=s.currentTime;return u.gain.setTargetAtTime(.28,Q,.02),d.gain.setTargetAtTime(.13,Q,.02),v.gain.setTargetAtTime(.22,Q,.02),K.gain.setTargetAtTime(.29,Q,.02),o.start(Q),h.start(Q),f.start(Q),y.start(Q),H.start(Q),F.start(Q),$.start(Q),{master:i,noiseBuffer:r,engineGain:l,engineFilter:c,engineBody:h,engineRasp:f,roadGain:p,roadFilter:x,tyreGain:m,tyreFilter:g,tyreTone:y,windGain:_,windLowpass:T,windHighpass:S,cityGain:w,airGain:C,stepGain:N,stepNoise:U,stepBody:H,distantGain:O,distantFilter:z,distantBody:F,distantOvertone:$}}var Pt,un,eo,ls,hi,Na,fn,to,Xs,Ua,no,rt,_c,Hf,sv,rv,ov,av,ta,Wf,Br,na;class _E{constructor(){bt(this,rt);bt(this,Pt,null);bt(this,un,null);bt(this,eo,!1);bt(this,ls,!1);bt(this,hi,!1);bt(this,Na,0);bt(this,fn,0);bt(this,to,0);bt(this,Xs,0);bt(this,Ua,0);bt(this,no,0)}unlock(){if(!(ge(this,eo)||ge(this,ls)))try{if(!ge(this,Pt)){const e=globalThis.AudioContext??globalThis.webkitAudioContext;if(!e){ht(this,eo,!0);return}const t=new e;ht(this,Pt,t),ht(this,un,yE(t)),ht(this,no,t.currentTime+8+Math.random()*10),ut(this,rt,Hf).call(this)}ge(this,Pt).state==="closed"?ut(this,rt,_c).call(this):ge(this,Pt).state!=="running"&&(ht(this,ls,!0),ge(this,Pt).resume().then(()=>{ht(this,ls,!1)},()=>ut(this,rt,_c).call(this)))}catch{ut(this,rt,_c).call(this)}}setMuted(e){e=!!e,e!==ge(this,hi)&&(ht(this,hi,e),ge(this,un)&&ge(this,Pt).state!=="closed"&&ut(this,rt,Hf).call(this))}get muted(){return ge(this,hi)}update(e,t){const n=ge(this,Pt);if(!ge(this,un)||n.state!=="running"||!t)return;const i=n.currentTime,r=yn(t.speed,0,250),o=yn(t.altitude,0,2500),a=yn(t.night,0,1),l=1/(1+(o/95)**2);if(i>=ge(this,Na)&&(ht(this,Na,i+1/45),ut(this,rt,sv).call(this,i,t,r,o,l,a)),!ge(this,hi)&&t.mode==="walk"&&t.onGround&&r>.65){const c=yn(r/14,0,1);ht(this,Xs,ge(this,Xs)+yn(e,0,.1)*(1.05+3.05*c)),ge(this,Xs)>=1&&(ht(this,Xs,ge(this,Xs)-1),i>=ge(this,Ua)&&ut(this,rt,ov).call(this,i,c))}else ht(this,Xs,.65);i>=ge(this,no)&&(ht(this,no,i+11+Math.random()*15+a*9),!ge(this,hi)&&l>.11&&ut(this,rt,av).call(this,i,l,a))}impact(e){if(!ut(this,rt,ta).call(this)||(e=yn(e,0,40),e<=0))return;const t=(e/40)**.75,n=ge(this,Pt).currentTime+.012;ut(this,rt,Br).call(this,n,"triangle",102-27*t,58-21*t,.1,.062+.23*t,.009,.15+.24*t,320),ut(this,rt,na).call(this,n,"lowpass",610+4e3*t,230+440*t,.08+.43*t,.007,.13+.31*t)}door(){if(!ut(this,rt,ta).call(this))return;const e=ge(this,Pt).currentTime+.012;ut(this,rt,Br).call(this,e,"triangle",136,76,.073,.13,.008,.15,440),ut(this,rt,na).call(this,e+.019,"lowpass",1200,330,.18,.007,.115)}fire(){if(!ut(this,rt,ta).call(this))return;const e=ge(this,Pt).currentTime+.012;ut(this,rt,Br).call(this,e,"triangle",235,1460,.19,.14,.048,.28,2800),ut(this,rt,na).call(this,e,"bandpass",480,3650,.26,.078,.29)}burst(e){if(!ut(this,rt,ta).call(this))return;e=yn(e,0,1800);const t=1/(1+(e/275)**1.27),n=1/(1+e/270),i=ge(this,Pt).currentTime+.012+Math.min(1.5,e/343);ut(this,rt,Br).call(this,i,"sine",74,33,.29,.36*t,.023,.86),ut(this,rt,na).call(this,i,"lowpass",170+1550*n,95+150*n,.48*t,.017,.65);const r=210+2550*n**1.6;for(let o=0;o<xm.length;o++){const a=xm[o],l=i+.028+o*.038,c=a*(o%2?1.013:.989);ut(this,rt,Br).call(this,l,"triangle",c,a,.55,.072*t*.85**o,.06+o*.014,2.45-o*.18,r)}}}Pt=new WeakMap,un=new WeakMap,eo=new WeakMap,ls=new WeakMap,hi=new WeakMap,Na=new WeakMap,fn=new WeakMap,to=new WeakMap,Xs=new WeakMap,Ua=new WeakMap,no=new WeakMap,rt=new WeakSet,_c=function(){const e=ge(this,Pt);ht(this,eo,!0),ht(this,ls,!1),ht(this,un,null),ht(this,Pt,null);try{e&&e.state!=="closed"&&e.close().catch(()=>{})}catch{}},Hf=function(){const e=ge(this,Pt).currentTime,t=ge(this,un).master.gain;t.cancelScheduledValues(e),t.setTargetAtTime(ge(this,hi)?0:xE,e,.025)},sv=function(e,t,n,i,r,o){const a=ge(this,un);t.mode==="drive"?ut(this,rt,rv).call(this,e,t,n):(ht(this,fn,0),ht(this,to,0),a.engineGain.gain.setTargetAtTime(0,e,.06),a.roadGain.gain.setTargetAtTime(0,e,.08),a.tyreGain.gain.setTargetAtTime(0,e,.05));const l=t.mode==="fly",h=l||t.mode==="walk"&&!t.onGround?yn(n/(l?250:75),0,1):0,u=i/(i+370);a.windGain.gain.setTargetAtTime(.35*h**.82*(1-.44*u),e,.11),a.windHighpass.frequency.setTargetAtTime(65+285*u,e,.14),a.windLowpass.frequency.setTargetAtTime(520+2850*h,e,.12),a.cityGain.gain.setTargetAtTime(.22*r*(1-.28*o),e,.25),a.airGain.gain.setTargetAtTime(.047*(1-r)*(1-.15*o),e,.25)},rv=function(e,t,n){const i=ge(this,un),r=yn(t.throttle,-1,1),o=r<0&&n>11?0:Math.abs(r),a=t.boost?1:0,l=ge(this,fn),c=Wo.length-2;for(;ge(this,fn)<c&&n>=Wo[ge(this,fn)+1];)Qa(this,fn)._++;for(;ge(this,fn)>0&&n<Wo[ge(this,fn)]-1.6;)Qa(this,fn)._--;ge(this,fn)>l&&ht(this,to,e+.09);const h=Wo[ge(this,fn)],u=Wo[ge(this,fn)+1],f=yn((n-h)/(u-h),0,1),d=yn(n/62,0,1),p=(1-o)*d,x=(ge(this,fn)?57:34)+61*f+o*(5+7*a)-7*p,m=e<ge(this,to);i.engineBody.frequency.setTargetAtTime(x,e,m?.035:.065),i.engineRasp.frequency.setTargetAtTime(x*1.021+2.7,e,m?.035:.065),i.engineFilter.frequency.setTargetAtTime(245+660*o+290*f+520*a*o,e,.075);const g=.097+.097*o+.042*f+.025*p+.036*a*o;i.engineGain.gain.setTargetAtTime(g*(m?.62:1),e,.04),i.roadFilter.frequency.setTargetAtTime(145+470*d,e,.1),i.roadGain.gain.setTargetAtTime(.28*d**.85,e,.09);const v=yn((yn(t.slip,0,24)-.7)/10,0,1),y=t.handbrake?.52*yn((n-2)/16,0,1):0,_=Math.max(v,y),T=750+520*_+300*d;i.tyreTone.frequency.setTargetAtTime(T*1.023,e,.045),i.tyreFilter.frequency.setTargetAtTime(T,e,.055),i.tyreGain.gain.setTargetAtTime(.2*_,e,.055)},ov=function(e,t){const n=ge(this,un),i=e+.008,r=.135;ht(this,Ua,i+r);const o=Math.random();n.stepNoise.frequency.setTargetAtTime(620+440*t+300*o,e,.008),n.stepBody.frequency.setTargetAtTime(80+27*o,e,.008),rc(n.stepGain.gain,i,.012,.035+.028*t,r)},av=function(e,t,n){const i=ge(this,un),r=e+.015,o=.046*t*(1-.24*n),a=i.distantBody.frequency,l=i.distantOvertone.frequency;if(Math.random()<.62){const c=300+110*Math.random();a.setTargetAtTime(c,e,.015),l.setTargetAtTime(c*1.49,e,.015),i.distantFilter.frequency.setTargetAtTime(630,e,.025),rc(i.distantGain.gain,r,.11,o,.58)}else a.setValueAtTime(425,r),a.linearRampToValueAtTime(685,r+.7),a.linearRampToValueAtTime(385,r+1.65),l.setValueAtTime(850,r),l.linearRampToValueAtTime(1370,r+.7),l.linearRampToValueAtTime(770,r+1.65),i.distantFilter.frequency.setTargetAtTime(960,e,.025),rc(i.distantGain.gain,r,.61,o*.85,2.1)},ta=function(){return ge(this,un)&&!ge(this,hi)&&(ge(this,Pt).state==="running"||ge(this,ls))},Wf=function(e,t,n,i,r,o,a){const l=ge(this,Pt),c=Mn(l,ge(this,un).master);o&&o.connect(c),e.connect(o||c),rc(c.gain,t,i,n,r),e.onended=()=>{e.disconnect(),o&&o.disconnect(),c.disconnect(),e.onended=null},a===void 0?e.start(t):e.start(t,a),e.stop(t+r+.025)},Br=function(e,t,n,i,r,o,a,l,c=0){const h=ge(this,Pt),u=h.createOscillator();u.type=t,u.frequency.setValueAtTime(n,e),u.frequency.exponentialRampToValueAtTime(i,e+r);const f=c?h.createBiquadFilter():null;f&&(f.type="lowpass",f.frequency.value=c,f.Q.value=.707),ut(this,rt,Wf).call(this,u,e,o,a,l,f)},na=function(e,t,n,i,r,o,a){const l=ge(this,Pt),c=l.createBufferSource();c.buffer=ge(this,un).noiseBuffer;const h=l.createBiquadFilter();h.type=t,h.Q.value=.707,h.frequency.setValueAtTime(n,e),h.frequency.exponentialRampToValueAtTime(i,e+a*.8);const u=Math.random()*(c.buffer.duration-a-.03);ut(this,rt,Wf).call(this,c,e,r,o,a,h,u)};const zr=420,uf=-1,Xo=[[.2,.26,.42],[.82,.75,.62],[.72,.16,.14],[.93,.5,.13],[.45,.33,.25],[.18,.5,.82],[.3,.42,.3],[.85,.85,.84],[.25,.25,.28],[.6,.38,.6]],ME=[.36,.4,.24];function wE(){const s=[],e=[],t=[],n=[],i=[],r=(f,d,p,x,m,g,v,y,_,T)=>{const S=[[[f,p,m],[d,p,m],[d,x,m],[f,x,m],[0,0,-1]],[[d,p,g],[f,p,g],[f,x,g],[d,x,g],[0,0,1]],[[f,p,g],[f,p,m],[f,x,m],[f,x,g],[-1,0,0]],[[d,p,m],[d,p,g],[d,x,g],[d,x,m],[1,0,0]],[[f,x,m],[d,x,m],[d,x,g],[f,x,g],[0,1,0]],[[f,p,g],[d,p,g],[d,p,m],[f,p,m],[0,-1,0]]];for(const[w,A,M,b,C]of S){const D=s.length/3;s.push(...w,...A,...M,...b);for(let $=0;$<4;$++)e.push(...C),t.push(...v),n.push(y,_,T?1:0);const N=A[0]-w[0],U=A[1]-w[1],H=A[2]-w[2],O=M[0]-w[0],z=M[1]-w[1],F=M[2]-w[2];(U*F-H*z)*C[0]+(H*O-N*F)*C[1]+(N*z-U*O)*C[2]>0?i.push(D,D+1,D+2,D,D+2,D+3):i.push(D,D+2,D+1,D,D+3,D+2)}},o=[224,180,152],a=[58,44,36],l=[52,56,72],c=[34,32,32],h=[240,240,240];r(-.19,-.03,.08,.9,-.09,.09,l,1,.9,!1),r(-.2,-.02,0,.08,-.16,.1,c,1,.9,!1),r(.03,.19,.08,.9,-.09,.09,l,2,.9,!1),r(.02,.2,0,.08,-.16,.1,c,2,.9,!1),r(-.22,.22,.88,1.46,-.12,.12,h,0,0,!0),r(-.33,-.23,.86,1.44,-.07,.07,h,3,1.42,!0),r(-.32,-.24,.78,.86,-.05,.05,o,3,1.42,!1),r(.23,.33,.86,1.44,-.07,.07,h,4,1.42,!0),r(.24,.32,.78,.86,-.05,.05,o,4,1.42,!1),r(-.06,.06,1.46,1.52,-.05,.05,o,0,0,!1),r(-.105,.105,1.5,1.7,-.115,.1,o,0,0,!1),r(-.115,.115,1.66,1.76,-.105,.125,a,0,0,!1);const u=new Ve;return u.setAttribute("position",new Ce(new Float32Array(s),3)),u.setAttribute("normal",new Ce(new Float32Array(e),3)),u.setAttribute("aColor",new Ce(new Uint8Array(t),3,!0)),u.setAttribute("aPart",new Ce(new Float32Array(n),3)),u.setIndex(i),u}const Vr=2048,bE=24,SE=1.75,vm=75;function AE(s,e){const t=[];if(s.traverse(M=>M.isSkinnedMesh&&t.push(M)),!t.length)throw new Error("no skinned mesh in the model");s.updateMatrixWorld(!0);let n=0,i=null;const r=t.map(M=>{const b=n;n+=M.geometry.attributes.position.count;const C=Array.isArray(M.material)?M.material[0]:M.material;return!i&&C&&C.map&&(i=C.map),b}),o=new Float32Array(n*2),a=[];t.forEach((M,b)=>{const C=M.geometry,D=C.attributes.position.count,N=r[b];if(C.attributes.uv)for(let U=0;U<D;U++)o.set([C.attributes.uv.getX(U),C.attributes.uv.getY(U)],(N+U)*2);if(C.index)for(let U=0;U<C.index.count;U++)a.push(C.index.getX(U)+N);else for(let U=0;U<D;U++)a.push(U+N)});const l=t[0].skeleton.bones,c=l.find(M=>/hip|pelvis/i.test(M.name))||l[0],h=e.map(M=>Math.max(8,Math.min(40,Math.round(M.clip.duration*bE)))),u=h.reduce((M,b)=>M+b,0),f=Math.ceil(u*n/Vr),d=new Float32Array(Vr*f*4),p=new Uint8Array(Vr*f*4),x=new Ix(s),m=new I,g={};let v=0,y=null;const _=new Float32Array(n*3);e.forEach(({name:M,clip:b},C)=>{const D=x.clipAction(b);D.reset().play(),g[M]={start:v,frames:h[C],duration:b.duration};for(let N=0;N<h[C];N++){x.setTime(b.duration*N/h[C]),s.updateMatrixWorld(!0);for(const z of t)z.skeleton.update();c.getWorldPosition(m);const U=m.x,H=m.z,O=(v+N)*n;if(!y){let z=1/0,F=-1/0;for(const K of t)for(let $=0;$<K.geometry.attributes.position.count;$++)K.getVertexPosition($,m).applyMatrix4(K.matrixWorld),m.y<z&&(z=m.y),m.y>F&&(F=m.y);y={y0:z,s:SE/Math.max(F-z,.001)}}t.forEach((z,F)=>{const K=z.geometry.attributes.position.count;for(let $=0;$<K;$++){z.getVertexPosition($,m).applyMatrix4(z.matrixWorld);const Q=(O+r[F]+$)*4;d[Q]=-(m.x-U)*y.s,d[Q+1]=(m.y-y.y0)*y.s,d[Q+2]=-(m.z-H)*y.s}}),_.fill(0);for(let z=0;z<a.length;z+=3){const F=(O+a[z])*4,K=(O+a[z+1])*4,$=(O+a[z+2])*4,Q=d[K]-d[F],ue=d[K+1]-d[F+1],ve=d[K+2]-d[F+2],W=d[$]-d[F],ee=d[$+1]-d[F+1],he=d[$+2]-d[F+2],le=ue*he-ve*ee,Pe=ve*W-Q*he,Ne=Q*ee-ue*W;for(const Ie of[a[z],a[z+1],a[z+2]])_[3*Ie]+=le,_[3*Ie+1]+=Pe,_[3*Ie+2]+=Ne}for(let z=0;z<n;z++){const F=Math.hypot(_[3*z],_[3*z+1],_[3*z+2])||1,K=(O+z)*4;p[K]=_[3*z]/F*127.5+127.5,p[K+1]=_[3*z+1]/F*127.5+127.5,p[K+2]=_[3*z+2]/F*127.5+127.5}}D.stop();{const N=v*n,U=h[C];let H=0,O=1/0;for(let Q=0;Q<n;Q++)d[(N+Q)*4+1]<O&&(O=d[(N+Q)*4+1],H=Q);let z=1/0,F=-1/0,K=0,$=0;for(let Q=0;Q<U;Q++){const ue=d[((v+Q)*n+H)*4+2],ve=d[((v+(Q+1)%U)*n+H)*4+2];z=Math.min(z,ue),F=Math.max(F,ue);const W=Math.abs(ve-ue)<.004?0:Math.sign(ve-ue);W&&$&&W!==$&&K++,W&&($=W)}g[M].metres=Math.max(1,K/2*2*(F-z)*(M==="run"?1.5:1))}v+=h[C]});const T=new Ve,S=new Float32Array(n*3);for(let M=0;M<n;M++)S.set([d[M*4],d[M*4+1],d[M*4+2]],M*3);T.setAttribute("position",new Ce(S,3)),T.setAttribute("uv",new Ce(o,2)),T.setIndex(a);const w=new An(d,Vr,f,$t,Yt),A=new An(p,Vr,f,$t,Wn);return w.needsUpdate=A.needsUpdate=!0,i&&(i.colorSpace=Gn,i.needsUpdate=!0),{geo:T,posTex:w,norTex:A,verts:n,clips:g,map:i,triangles:a.length/3}}const ss=new Me,ym=new Me,_m=new Me,ff=new pe;class TE{constructor(e){this.kinds=Xo.length;const t=wE();this.anim=new ii(new Float32Array(zr*3),3),this.anim.setUsage(Jn),t.setAttribute("aAnim",this.anim),this.standIn=new Un(t,$2(),zr),this.standIn.instanceMatrix.setUsage(Jn),this.standIn.setColorAt(0,ff.setRGB(1,1,1)),this.standIn.instanceColor.setUsage(Jn),this.standIn.count=0,this.standIn.frustumCulled=!1,e.add(this.standIn),this.scene=e,this.models=new Map,this.time=0}async loadModels(e=Bi+"models/people/"){let t;try{const o=await fetch(e+"manifest.json");if(!o.ok)return[];t=await o.json()}catch{return[]}const n=new Gd,i=[];let r=0;for(const[o,a]of Object.entries(t))if(!a.film)try{const l=await n.loadAsync(e+a.base),c=[];for(const[d,p]of Object.entries(a.clips)){const x=p===a.base?l:await n.loadAsync(e+p),m=x.animations.find(g=>g.name.toLowerCase().includes(d))||x.animations[0];m&&c.push({name:d,clip:m})}if(!c.length)throw new Error("no animation in the model");const h=AE(l.scene,c);if(!h.map)throw new Error("no colour texture in the model");const u=new ii(new Float32Array(zr*3),3);u.setUsage(Jn),h.geo.setAttribute("aAnim",u);const f=new Un(h.geo,K2(h.map,h.posTex,h.norTex,h.verts,Vr),zr);f.instanceMatrix.setUsage(Jn),f.setColorAt(0,ff.setRGB(1,1,1)),f.count=0,f.frustumCulled=!1,this.scene.add(f),this.models.set(o==="player"?uf:r++,{mesh:f,anim:u,clips:h.clips,name:o}),i.push(o)}catch(l){console.warn(`character "${o}" not used:`,l.message)}return r>0&&(this.kinds=r),i}draw(e,t=0,n=null){this.time+=t;for(const a of this.models.values())a.mesh.count=0;const i=this.standIn,r=this.anim.array;let o=0;for(const a of e){const l=this.models.get(a.kind);if(l&&(a.kind===uf||!n||(a.x-n.x)**2+(a.z-n.z)**2<vm*vm)){this._drawModel(l,a);continue}if(o>=zr)break;ss.makeRotationY(-a.h),a.tilt>0&&ss.multiply(ym.makeRotationX(a.tilt*Math.PI*.5));const c=a.scale||1;ss.multiply(_m.makeScale(c,c,c)).setPosition(a.x,a.y+(a.tilt>0?a.tilt*.13:0),a.z),i.setMatrixAt(o,ss);const h=a.kind===uf?ME:Xo[(a.kind%Xo.length+Xo.length)%Xo.length];i.setColorAt(o,ff.setRGB(h[0],h[1],h[2])),r[3*o]=a.phase,r[3*o+1]=a.tilt>0?0:Math.min(1.25,a.speed/1.6),o++}i.count=o,i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0,this.anim.needsUpdate=!0;for(const a of this.models.values())a.mesh.instanceMatrix.needsUpdate=!0,a.anim.needsUpdate=!0}_drawModel(e,t){const n=e.mesh,i=n.count;if(i>=zr)return;ss.makeRotationY(-t.h),t.tilt>0&&ss.multiply(ym.makeRotationX(t.tilt*Math.PI*.5));const r=t.scale||1;ss.multiply(_m.makeScale(r,r,r)).setPosition(t.x,t.y+(t.tilt>0?t.tilt*.13:0),t.z),n.setMatrixAt(i,ss);const o=e.clips,a=t.phase/(2*Math.PI)*1.4;let l=o.walk||o.idle||o.run,c=a/l.metres;t.air>0&&o.jump?(l=o.jump,c=.27+Math.min(t.air/.64,1)*.3):t.speed<.25||t.tilt>0?(l=o.idle||l,c=o.idle?this.time/o.idle.duration+t.x*.37:0):t.speed>2.4&&o.run&&(l=o.run,c=a/l.metres);const h=e.anim.array;h[3*i]=l.start,h[3*i+1]=l.frames,h[3*i+2]=c-Math.floor(c),n.count=i+1}}const df=(s,e)=>Math.round(s*10)*100003+Math.round(e*10),Bn=64,ga=2*Math.PI,EE=1.4,qo=14,Xf=s=>s-Math.round(s/ga)*ga,lv=(s,e)=>s*4096+e;class CE{constructor(e){this.nodes=[],this.edges=[],this.cells=new Map,this.minX=this.minZ=1/0,this.maxX=this.maxZ=-1/0;const t=e.filter(o=>(o.k===1||o.k===2)&&o.p.length>=4),n=new Map;for(const{p:o}of t)for(let a=0;a<o.length;a+=2){const l=df(o[a],o[a+1]);n.set(l,(n.get(l)||0)+(a===0||a===o.length-2?2:1))}const i=new Map,r=(o,a,l)=>{const c=df(o,l);let h=i.get(c);h||i.set(c,h=[]);let u=h.find(f=>Math.abs(f.y-a)<=.5);return u||(u={y:a,out:[]},h.push(u),this.nodes.push(u)),u};for(const o of t){const a=o.p.length/2-1;let l=0;for(let c=1;c<=a;c++)c<a&&n.get(df(o.p[2*c],o.p[2*c+1]))<2||(this._addEdge(o,l,c,r),l=c)}}_addEdge(e,t,n,i){const{p:r,y:o,g:a}=e,l=[];let c=0,h=1/0,u=1/0,f=-1/0,d=-1/0;for(let _=t;_<n;_++){const T=r[_*2],S=r[_*2+1],w=r[_*2+2],A=r[_*2+3],M=Math.hypot(w-T,A-S);if(!Number.isFinite(M))return;if(M<1e-6)continue;const b=(Number.isFinite(o==null?void 0:o[_])?o[_]:0)+(a?a[_]:0),C=(Number.isFinite(o==null?void 0:o[_+1])?o[_+1]:0)+(a?a[_+1]:0),D=(w-T)/M,N=(A-S)/M,U=Math.atan2(D,-N);l.push({x:T,y:b,z:S,x1:w,y1:C,z1:A,dx:D,dz:N,h:U,reverseH:Xf(U+Math.PI),length:M,start:c}),c+=M,h=Math.min(h,T,w),f=Math.max(f,T,w),u=Math.min(u,S,A),d=Math.max(d,S,A)}if(!c)return;const p=l[0],x=l[l.length-1],m=i(p.x,p.y,p.z),g=i(x.x1,x.y1,x.z1),v=Number.isFinite(e.w)&&e.w>0?e.w:2.4,y={segments:l,len:c,w:v,kind:e.k,minX:h,minZ:u,maxX:f,maxZ:d,checked:-1,blocked:!1};y.fwd={edge:y,forward:!0,to:g,startH:p.h,endH:x.h},y.rev={edge:y,forward:!1,to:m,startH:x.reverseH,endH:p.reverseH},m.out.push(y.fwd),g.out.push(y.rev),this.edges.push(y);for(const _ of l){_.edge=y;const T=Math.floor(Math.min(_.x,_.x1)/Bn),S=Math.floor(Math.max(_.x,_.x1)/Bn),w=Math.floor(Math.min(_.z,_.z1)/Bn),A=Math.floor(Math.max(_.z,_.z1)/Bn);this.minX=Math.min(this.minX,T),this.maxX=Math.max(this.maxX,S),this.minZ=Math.min(this.minZ,w),this.maxZ=Math.max(this.maxZ,A);for(let M=T;M<=S;M++)for(let b=w;b<=A;b++){const C=lv(M,b);let D=this.cells.get(C);D||this.cells.set(C,D=[]),D.push(_)}}}pose(e,t,n,i){const{edge:r,forward:o}=e,{segments:a,len:l}=r,c=o?t:l-t;let h=0,u=a.length-1;for(;h<u;){const T=h+u+1>>>1;a[T].start<=c?h=T:u=T-1}const f=a[h],d=Math.max(0,Math.min(f.length,c-f.start)),p=d/f.length;let x=f.dx,m=f.dz;const g=a[h-1],v=a[h+1],y=Math.min(1,f.length*.5);if(g){const T=Math.max(0,1-d/y)*.5;x+=(g.dx-f.dx)*T,m+=(g.dz-f.dz)*T}if(v){const T=Math.max(0,1-(f.length-d)/y)*.5;x+=(v.dx-f.dx)*T,m+=(v.dz-f.dz)*T}const _=Math.min(r.w*n,.85,t*.55,(l-t)*.55)*(o?1:-1);i.x=f.x+f.dx*d-m*_,i.z=f.z+f.dz*d+x*_,i.y=f.y+(f.y1-f.y)*p,i.h=o?f.h:f.reverseH}}class RE{constructor(e,{count:t=220,radius:n=170,kinds:i=1}={}){this.people=[],this._graph=new CE(e),this._count=Number.isFinite(t)?Math.max(0,Math.floor(t)):220,this._radius=Number.isFinite(n)?Math.max(0,n):170,this._motion=new WeakMap,this._pose={x:0,y:0,z:0,h:0},this._spawnCells=[],this._filled=!1,this._frame=0,this.setKinds(i)}setKinds(e){this._kinds=Number.isFinite(e)?Math.max(1,Math.floor(e)):1}update(e,t,n){const{people:i}=this;if(t.y>140){for(const h of i)this._motion.delete(h);i.length=0;return}const r=Number.isFinite(e)&&e>0?e:0,o=Math.min(r,.25),a=1-Math.exp(-14*o),l=1-Math.exp(-9*o),c=this._radius**2;this._frame++;for(let h=i.length-1;h>=0;h--){const u=i[h],f=this._motion.get(u);this._distance2(u,t)<=c&&(r>0&&(u.state==="down"?this._slide(u,f,r):this._walk(u,f,o,r,a,l,n)),f.life>0&&this._distance2(u,t)<=c)||(this._motion.delete(u),i[h]=i[i.length-1],i.pop())}i.length<this._count&&c>0&&this._refill(t,c,n)}knock(e,t,n){const i=this._motion.get(e);if(!i||e.state==="down")return;const r=Number.isFinite(t)?t*.35:0,o=Number.isFinite(n)?n*.35:0,a=Math.hypot(r,o);i.slideX=a>0?r/a:0,i.slideZ=a>0?o/a:0,e.speed=Math.min(a,8),i.life=Math.max(1/3,e.speed/6)+2.5+Math.random()*1.5,e.state="down",e.crossing=!1}_slide(e,t,n){if(t.life-=n,t.life<=0)return;const i=Math.min(n,e.speed/6),r=(e.speed-3*i)*i;e.x+=t.slideX*r,e.z+=t.slideZ*r,e.speed=Math.max(0,e.speed-6*i),e.tilt=Math.min(1,e.tilt+n*3)}_distance2(e,t){return(e.x-t.x)**2+(e.z-t.z)**2}_refill(e,t,n){const{_graph:i,_radius:r,_spawnCells:o}=this,a=Math.max(i.minX,Math.floor((e.x-r)/Bn)),l=Math.min(i.maxX,Math.floor((e.x+r)/Bn)),c=Math.max(i.minZ,Math.floor((e.z-r)/Bn)),h=Math.min(i.maxZ,Math.floor((e.z+r)/Bn)),u=this._filled?(r*.65)**2:0;o.length=0;for(let d=a;d<=l;d++){const p=Math.max(Math.abs(d*Bn-e.x),Math.abs((d+1)*Bn-e.x))+.85;for(let x=c;x<=h;x++){const m=Math.max(Math.abs(x*Bn-e.z),Math.abs((x+1)*Bn-e.z))+.85;if(p*p+m*m<u)continue;const g=i.cells.get(lv(d,x));g&&o.push(g)}}if(!o.length)return;const f=this._filled?24:Math.max(400,this._count*10);for(let d=0;d<f&&this.people.length<this._count;d++){const p=o[Math.floor(Math.random()*o.length)],x=p[Math.floor(Math.random()*p.length)];this._spawn(x,e,u,t,n)}this.people.length&&(this._filled=!0)}_spawn(e,t,n,i,r){const o=t.x-e.x,a=t.z-e.z,l=o*e.dz-a*e.dx,c=i-l*l;if(c<=0)return;const h=o*e.dx+a*e.dz,u=Math.sqrt(c),f=Math.max(0,h-u),d=Math.min(e.length,h+u);if(d<=f)return;const p=e.edge,x=Math.random()<.5?p.fwd:p.rev,m=e.start+f+(d-f)*Math.random(),g=x.forward?m:p.len-m,v=.15+Math.random()*.15,y=this._pose;this._graph.pose(x,g,v,y);const _=this._distance2(y,t);if(_<n||_>i||p.kind===2&&this._carsNear(p,r))return;const T=(Math.random()<1/12?2.8:1.1)+Math.random()*.6,S={x:y.x,y:y.y,z:y.z,h:y.h,speed:T,phase:Math.random()*ga,kind:Math.floor(Math.random()*this._kinds),scale:.92+Math.random()*.16,state:"walk",crossing:p.kind===2,tilt:0};this._motion.set(S,{route:x,s:g,lane:v,pace:T,next:null,wait:0,patience:1.5+Math.random()*2.5,life:1,slideX:0,slideZ:0}),this.people.push(S)}_next(e){const t=e.to.out,n=e.forward?e.edge.rev:e.edge.fwd;if(t.length===1)return n;let i=0,r=n;for(const o of t){if(o===n)continue;const a=1+.75*Math.max(0,Math.cos(o.startH-e.endH));i+=a,Math.random()*i<a&&(r=o)}return r}_walk(e,t,n,i,r,o,a){if(e.state==="wait"){if(t.wait-=i,t.wait>0&&this._carsNear(t.next.edge,a))return;t.route=t.next,t.next=null,t.s=0,e.state="walk"}let l=t.pace*n;for(;l>=t.route.edge.len-t.s;){l-=t.route.edge.len-t.s;const d=this._next(t.route);if(t.route.edge.kind!==2&&d.edge.kind===2&&this._carsNear(d.edge,a)){t.s=t.route.edge.len,t.next=d,t.wait=t.patience,e.state="wait";break}t.route=d,t.s=0}e.state==="walk"&&(t.s+=l);const c=this._pose;this._graph.pose(t.route,t.s,t.lane,c);const h=(c.x-e.x)*r,u=(c.y-e.y)*r,f=(c.z-e.z)*r;e.x+=h,e.y+=u,e.z+=f,e.h=Xf(e.h+Xf(c.h-e.h)*o),e.phase=(e.phase+Math.sqrt(h*h+u*u+f*f)*ga/EE)%ga,e.crossing=t.route.edge.kind===2,e.speed=e.state==="walk"?t.pace:0}_carsNear(e,t){if(e.checked===this._frame)return e.blocked;e.checked=this._frame,e.blocked=!1;for(const n of t)if(!(n.v<=2||n.x<e.minX-qo||n.x>e.maxX+qo||n.z<e.minZ-qo||n.z>e.maxZ+qo))for(const i of e.segments){const r=n.x-i.x,o=n.z-i.z,a=Math.max(0,Math.min(i.length,r*i.dx+o*i.dz)),l=i.y+(i.y1-i.y)*(a/i.length);if(!(Math.abs(n.y-l)>3)&&(r-a*i.dx)**2+(o-a*i.dz)**2<=qo**2)return e.blocked=!0,!0}return!1}}const IE={},PE={},cv={},LE={boc:[1.3,1.35,1.5],ifc2:[1.35,1.3,1.2],icc:[.8,1.05,1.5],centralplaza:[1.5,1.2,.6],thecenter:[.9,1.1,1.5],cheungkong:[1.1,1.25,1.5],hsbc:[1.5,1.1,1],lippo:[1,1.15,1.4]},DE=new Set(["boc","ifc2","ifc1","icc","cheungkong","thecenter","jardine","exchange","lippo","centralplaza","hopewell","thearch","cgo","peninsula","bocold"]),NE=240,UE=.1;async function FE(s=Bi+"models/landmarks/"){const e=new Map;let t;try{const i=await fetch(s+"manifest.json");if(!i.ok)return e;t=await i.json()}catch{return e}const n=new Gd;for(const[i,r]of Object.entries(t))try{const{geo:o,map:a}=Bf((await n.loadAsync(s+r.file)).scene);if(!a)throw new Error("model has no colour texture");a.anisotropy=8;const l={geo:o,map:a};if(e.set(i,l),r.far)try{l.farGeo=Bf((await n.loadAsync(s+r.far)).scene).geo}catch(c){console.warn(`landmark "${i}" far model not used:`,c.message)}}catch(o){console.warn(`landmark "${i}" not used:`,o.message)}return e}function zE(s,e,t=cv){const n=e.max[0]-e.min[0],i=e.max[1]-e.min[1],r=e.max[2]-e.min[2],o=IE[s.id];let a=o?o.front[0]:1,l=o?o.front[1]:0,c=0;const h=v=>{const y=Math.cos(v*Math.PI/2),_=Math.sin(v*Math.PI/2);[a,l]=[a*y+l*_,-a*_+l*y],c+=v};if(r>n&&h(1),o){const v=o.bearing*Math.PI/180,y=Math.sin(v),_=-Math.cos(v);let T=0,S=-1/0;for(const w of s.L/s.W<1.2?[0,1,2,3]:[0,2]){const A=w*Math.PI/2,M=Math.cos(A),b=Math.sin(A),C=a*M+l*b,D=-a*b+l*M,N=Math.cos(-s.a),U=Math.sin(-s.a),H=(C*N+D*U)*y+(-C*U+D*N)*_;H>S&&(S=H,T=w)}h(T)}t[s.id]&&h(t[s.id]);const u=(c%2+2)%2===1,f=u?r:n,d=u?n:r,p=PE[s.id]||0,x=s.h/(1-p),m=new Me,g=new Me;return m.makeTranslation(s.x,s.e||0,s.z),m.multiply(g.makeRotationY(-s.a)),m.multiply(g.makeTranslation(0,-x*p,0)),m.multiply(g.makeScale(s.L/f,x/i,s.W/d)),m.multiply(g.makeRotationY(c*Math.PI/2)),m.multiply(g.makeTranslation(-(e.min[0]+e.max[0])/2,-e.min[1],-(e.min[2]+e.max[2])/2)),m}function OE(s,e,t,n=cv){const i=new Set,r=[];return(e.landmarks||[]).forEach((o,a)=>{const l=t.get(o.id);if(!l)return;const c=l.geo;c.computeBoundingBox();const h=c.boundingBox,u=zE(o,{min:h.min.toArray(),max:h.max.toArray()},n),{farGeo:f}=l,d=h.min.clone().applyMatrix4(u).y,p=h.max.clone().applyMatrix4(u).y,x=new tt(c,Y2(l.map,{ground:Math.min(d,p),height:Math.abs(p-d),accent:LE[o.id],seed:a*.37,windows:DE.has(o.id)?.6:0}));if(f){const m=[];for(const g of[h.min.x,h.max.x])for(const v of[h.min.y,h.max.y])for(const y of[h.min.z,h.max.z])m.push(new qe(g,v,y,1).applyMatrix4(u));f.applyMatrix4(u),f.computeBoundingSphere(),r.push({mesh:x,geo:c,farGeo:f,corners:m})}c.applyMatrix4(u),c.computeBoundingSphere(),x.layers.enable(1),x.name=o.id,s.add(x),i.add(a)}),r.length&&kE(s,r),i}function kE(s,e){const t=s.onBeforeRender,n=new qe,i=new qe,r=new Me,o=new WeakMap;s.onBeforeRender=function(a,l,c,h){if(t==null||t.call(this,a,l,c,h),c.isOrthographicCamera&&c.layers.isEnabled(1)){for(const{mesh:d,farGeo:p}of e)d.geometry=p;return}if(!c.isPerspectiveCamera){for(const{mesh:d,geo:p}of e)d.geometry=p;return}let u=o.get(c);u||o.set(c,u=new Set),r.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);const f=a.getCurrentViewport(n).w*.5;for(const{mesh:d,geo:p,farGeo:x,corners:m}of e){let g=1/0,v=-1/0;for(const _ of m){if(i.copy(_).applyMatrix4(r),i.w<=c.near){v=1/0;break}const T=i.y/i.w;g=Math.min(g,T),v=Math.max(v,T)}const y=NE*(u.has(d)?1:1-UE);v!==1/0&&(v-g)*f<=y?(u.add(d),d.geometry=x):(u.delete(d),d.geometry=p)}}}const BE="Queensboro Bridge",hv=.15-.9,VE=32,Mm=13,oc=48,nn=1e-6,ei=(s,e,t)=>s+(e-s)*t;class uh{constructor(){sp(this,"cells",new Map)}add(e,t,n,i=t,r=n){this.visit(t,n,i,r,o=>{this.cells.has(o)||this.cells.set(o,[]),this.cells.get(o).push(e)})}near(e,t,n){const i=new Set;return this.visit(e-n,t-n,e+n,t+n,r=>{for(const o of this.cells.get(r)??[])i.add(o)}),i}visit(e,t,n,i,r){for(let o=Math.floor(t/oc);o<=Math.floor(i/oc);o++)for(let a=Math.floor(e/oc);a<=Math.floor(n/oc);a++)r(a+65536*o)}}function uv(s){var t,n;const e=[];for(let i=0;i+3<s.p.length;i+=2){const r=s.p[i],o=s.p[i+1],a=s.p[i+2],l=s.p[i+3],c=((t=s.y)==null?void 0:t[i/2])??0,h=((n=s.y)==null?void 0:n[i/2+1])??0,u=Math.hypot(a-r,l-o);u>nn&&e.push({x:r,z:o,y:c,ex:a,ez:l,ey:h,length:u,w:s.w,road:s})}return e}function fv(s,e,t){const{x:n,z:i,y:r,ex:o,ez:a,ey:l,length:c}=s,h=e?{x:n,z:i,y:r,ex:o,ez:a,ey:l}:{x:o,z:a,y:l,ex:n,ez:i,ey:r},u=e?1:-1;return{...s,...h,s:t,tx:u*(o-n)/c,tz:u*(a-i)/c}}function dv(s){const e=new Map,t=[],n=new Set;for(const r of s){const o=r.edges[0],a=r.edges.at(-1);r.keys=[`${o.x},${o.z},${o.y},${r.road.k}`,`${a.ex},${a.ez},${a.ey},${r.road.k}`];for(const l of r.keys)e.has(l)||e.set(l,[]),e.get(l).push(r)}function i(r,o){const a=[];let l=0;for(;r&&!n.has(r);){n.add(r);const c=r.keys[0]===o,h=f=>{a.push(fv(f,c,l)),l+=f.length};if(c)for(const f of r.edges)h(f);else for(let f=r.edges.length-1;f>=0;f--)h(r.edges[f]);o=r.keys[c?1:0];const u=e.get(o);r=u.length===2?u.find(f=>!n.has(f)):null}t.push({edges:a,length:l})}for(const[r,o]of e)if(o.length!==2)for(const a of o)n.has(a)||i(a,r);for(const r of s)n.has(r)||i(r,r.keys[0]);return t}function Os(s,e){let t=0,n=s.edges.length-1;for(;t<n;){const o=t+n+1>>1;s.edges[o].s<=e?t=o:n=o-1}const i=s.edges[t],r=(e-i.s)/i.length;return{x:ei(i.x,i.ex,r),z:ei(i.z,i.ez,r),y:ei(i.y,i.ey,r),tx:i.tx,tz:i.tz,w:i.w,road:i.road}}function fh(s,e){const t=[];for(const n of s.edges){if(Math.max(n.y,n.ey)<=e)continue;const i=n.y>e&&n.ey>e?0:n.length*(e-n.y)/(n.ey-n.y),r=n.s+(n.y>e?0:i),o=n.s+(n.ey>e?n.length:i),a=t.at(-1);a&&Math.abs(a[1]-r)<nn?a[1]=o:t.push([r,o])}return t}function Hd(s,e,t=0){s.add(e,Math.min(e.x,e.ex)-t,Math.min(e.z,e.ez)-t,Math.max(e.x,e.ex)+t,Math.max(e.z,e.ez)+t)}function qf(s,e,t){if(Math.max(s.y,s.ey)<e||Math.min(s.y,s.ey)>t)return null;if(Math.min(s.y,s.ey)>=e&&Math.max(s.y,s.ey)<=t)return s;const n=(e-s.y)/(s.ey-s.y),i=(t-s.y)/(s.ey-s.y),r=Math.max(0,Math.min(n,i)),o=Math.min(1,Math.max(n,i));return{...s,x:ei(s.x,s.ex,r),z:ei(s.z,s.ez,r),ex:ei(s.x,s.ex,o),ez:ei(s.z,s.ez,o)}}function GE(s,e){for(const t of uv(e)){const n=qf(t,-1/0,.3);n&&Hd(s,n,e.w/2+.25)}}function HE(s){let e=1/0,t=1/0,n=-1/0,i=-1/0;for(let r=0;r<s.length;r+=2)e=Math.min(e,s[r]),n=Math.max(n,s[r]),t=Math.min(t,s[r+1]),i=Math.max(i,s[r+1]);return{x0:e,z0:t,x1:n,z1:i}}function wm(s,e,t){let n=!1;for(let i=0,r=t.length-2;i<t.length;r=i,i+=2){const o=t[i+1],a=t[r+1];o>e!=a>e&&s<t[i]+(t[r]-t[i])*(e-o)/(a-o)&&(n=!n)}return n}function pf(s,e,t,n,i,r,o,a=0){const l=(n-s.x)*s.tx+(i-s.z)*s.tz,c=(i-s.z)*s.tx-(n-s.x)*s.tz,h=(r-s.x)*s.tx+(o-s.z)*s.tz,u=(o-s.z)*s.tx-(r-s.x)*s.tz,f=e+a,d=t+a;return Math.min(l,h)<=f&&Math.max(l,h)>=-f&&Math.min(c,u)<=d&&Math.max(c,u)>=-d&&Math.abs(l*u-c*h)<=f*Math.abs(u-c)+d*Math.abs(h-l)}function WE(s){const e=[],t=new uh;for(const i of s)if(!(i.k!=="water"||i.p.length<6)){e.push({...i,...HE(i.p)});for(const r of[i.p,...i.o??[]])for(let o=0,a=r.length-2;o<r.length;a=o,o+=2)Hd(t,{x:r[a],z:r[a+1],ex:r[o],ez:r[o+1]})}return{edges:t,contains:(i,r)=>e.some(o=>{var a;return i>=o.x0&&i<=o.x1&&r>=o.z0&&r<=o.z1&&wm(i,r,o.p)&&!((a=o.o)!=null&&a.some(l=>wm(i,r,l)))})}}function XE(s,e,t){const n=[e,s.length];for(const a of s.edges)if(!(a.s+a.length<=e))for(const l of t.edges.near((a.x+a.ex)/2,(a.z+a.ez)/2,a.length/2)){const c=l.ex-l.x,h=l.ez-l.z,u=a.tx*h-a.tz*c;if(Math.abs(u)<nn)continue;const f=l.x-a.x,d=l.z-a.z,p=(f*h-d*c)/u,x=(f*a.tz-d*a.tx)/u;p>=0&&p<=a.length&&x>=0&&x<=1&&a.s+p>e+nn&&a.s+p<s.length-nn&&n.push(a.s+p)}n.sort((a,l)=>a-l);const i=n.filter((a,l)=>!l||a-n[l-1]>nn),r=[];let o;for(let a=1;a<i.length;a++){const l=Os(s,(i[a-1]+i[a])/2),c=t.contains(l.x,l.z);a>1&&o!==c&&r.push(i[a-1]),o=c}return r}function pv(s,e){const t=e.x-s.x,n=e.z-s.z,i=e.ex-e.x,r=e.ez-e.z,o=i*s.tx+r*s.tz;if(Math.abs(o)<e.length*.92)return null;const a=-(t*s.tx+n*s.tz)/o;return a<-nn||a>1+nn?null:{y:ei(e.y,e.ey,a),offset:(n+r*a)*s.tx-(t+i*a)*s.tz}}function qE(s,e,t,n,i,r){const o=[],a=new uh;for(const p of e){const x=fh(p,.3);for(const[m,g]of fh(p,3)){const[v,y]=x.find(([A,M])=>A<=m+nn&&M>=g-nn),_=Math.max(m,Os(p,v).y<=.3+nn?v+7:v),T=Math.min(g,Os(p,y).y<=.3+nn?y-7:y);if(T-_<2)continue;const S=Math.max(1,Math.round((T-_)/VE)),w=(T-_)/S;for(let A=0;A<S;A++){const M=_+(A+.5)*w;o.push({path:p,s:M,slide:w/2-1,y:Os(p,M).y})}}}o.sort((p,x)=>x.y-p.y);const l=p=>[...a.near(p.x,p.z,Mm)].some(x=>Math.hypot(p.x-x.x,p.z-x.z)<Mm),c=(p,x,m)=>i.contains(p.x,p.z)||[...i.edges.near(p.x,p.z,Math.hypot(x,m))].some(g=>pf(p,x,m,g.x,g.z,g.ex,g.ez)),h=(p,x,m)=>[...n.near(p.x,p.z,Math.hypot(x,m))].some(g=>pf(p,x,m,g.x,g.z,g.ex,g.ez,g.w/2+.25)),u=p=>r.some(x=>Math.hypot(x.x-p.x,x.z-p.z)<21),f=(p,x,m,g)=>g.some(v=>pf(p,x,m,v.x,v.z,v.ex,v.ez,v.w/2+.25));let d=0;for(const{path:p,s:x,slide:m}of o){const g=Os(p,x);if(!l(g))for(const v of[0,4,-4,8,-8,12,-12]){if(Math.abs(v)>m)continue;const y=v?Os(p,x+v):g;if(y.y<=3||l(y)||u(y)||i.contains(y.x,y.z)||mv(y.x,y.z)>.02)continue;const _=y.y+hv,T=Math.min(1.35,.55+y.w*.045),S=_-T,w=y.w*.43;let A=-w,M=w;const b=[],C=[];for(const z of t.near(y.x,y.z,24)){if(z.road===y.road)continue;const F=pv(y,z);if(F&&Math.abs(F.y-y.y)<=.2&&Math.abs(F.offset)<=Math.min(13,(y.w+z.w)/2+2)&&(A=Math.min(A,Math.max(-14,F.offset-z.w*.43)),M=Math.max(M,Math.min(14,F.offset+z.w*.43))),z.road.k===0){const K=qf(z,.3,y.y-.75);K&&b.push(K);const $=qf(z,Math.max(.3,S-4.8-.15),y.y-.75);$&&C.push($)}}const D=Math.max(.85,Math.min(10,(M-A)*.5)),N=Math.max(1.35,Math.min(3.6,y.w*.2)),U=N+.8,H=[[A,M]];(A<-w||M>w)&&H.push([-w,w]);let O=!1;for(const z of[0,2,-2,4,-4,6,-6,8,-8]){if(z&&(!b.length||Math.abs(z)>Math.max(4,y.w*.8)))continue;const F=z?Da(y,0,z):y,K=N/2,$=D/2;if(!(l(F)||u(F)||c(F,K,$)||h(F,K,$)||f(F,K,$,b))){for(const[Q,ue]of H){const ve=Math.min(Q,z-$-.15),W=Math.max(ue,z+$+.15),ee=Da(y,0,(ve+W)/2),he=(W-ve)/2;if(!(c(ee,U/2,he)||h(ee,U/2,he)||f(ee,U/2,he,C))){s.pier(F,ee,S,_,N,D,U,he*2),a.add(F,F.x,F.z),z&&a.add(y,y.x,y.z),d++,O=!0;break}}if(O)break}}if(O)break}}return d}function Da(s,e,t){return{...s,x:s.x+e*s.tx-t*s.tz,z:s.z+e*s.tz+t*s.tx}}function YE(s,e,t){let n=1/0,i=0;for(const r of s.edges){const o=Math.max(0,Math.min(r.length,(e-r.x)*r.tx+(t-r.z)*r.tz)),a=Math.hypot(e-r.x-o*r.tx,t-r.z-o*r.tz);a<n&&(n=a,i=r.s+o)}return{station:i,distance:n}}function $E(s,e){var x;if(!s.length)return null;const t=dv(s),n=m=>Math.max(m.edges[0].x,m.edges.at(-1).ex);t.sort((m,g)=>n(g)-n(m)||g.length-m.length);let i=t[0];i.edges[0].x>i.edges.at(-1).ex&&(i={...i,edges:i.edges.slice().reverse().map(m=>fv(m,!1,Math.max(0,i.length-m.s-m.length)))});const r=s.flatMap(m=>m.edges),o=[];for(const m of r)if(m.road.k===0)for(const[g,v,y]of[[m.x,m.z,m.y],[m.ex,m.ez,m.ey]]){const{station:_,distance:T}=YE(i,g,v);T<=22&&o.push({station:_,y})}const a=Math.max(...o.length?o.map(m=>m.y):i.edges.map(m=>Math.max(m.y,m.ey)));if(a<=3)return null;const l=o.length?Math.min(...o.filter(m=>m.y>=a-.25).map(m=>m.station)):fh(i,a-.25)[0][0],c=fh(i,3).find(([m,g])=>m<=l&&l<=g);if(!c||c[1]-l<2)return null;const h=((x=i.edges.find(m=>m.s>=l&&m.s<Math.min(l+8,c[1]-2)))==null?void 0:x.s)??l;i={...i,length:c[1]};const u=XE(i,h,e);function f(m){const g=Os(i,m);let v=g.y,y=g.y,_=13;for(const M of r){const b=pv(g,M);!b||b.y<=3||Math.abs(b.offset)>15||(v=Math.min(v,b.y),y=Math.max(y,b.y),_=Math.max(_,Math.abs(b.offset)+M.w/2+1.5))}const T=v+.15-.35,S=Math.max(y,Math.min(a,v+11))+8.5;let w=0;for(let M=0;M<u.length;M++){const b=u[M],C=M?(u[M-1]+b)/2:h,D=M+1<u.length?(b+u[M+1])/2:i.length,N=m<b?(m-C)/(b-C):(D-m)/(D-b);w=Math.max(w,N)}const A=S+Math.min(32,Math.max(14,v*1.3))*w**1.25;return{...g,s:m,bottom:T,top:A,lower:v,halfWidth:_}}const d=[h,...u,i.length];for(let m=1;m<u.length;m++)d.push((u[m-1]+u[m])/2);for(const m of i.edges)m.s>h&&m.s<i.length&&d.push(m.s);d.sort((m,g)=>m-g);const p=[f(h)];for(let m=1;m<d.length;m++){const g=d[m-1],v=d[m];if(v-g<nn)continue;const y=Math.ceil((v-g)/18);for(let _=1;_<=y;_++)p.push(f(ei(g,v,_/y)))}return{panels:p,towers:u.map(f)}}const Mc=12628629,Zr=11115908,ac=10261117,wc=(s,e)=>({...s,y:e});function KE(s,e){let t;for(const n of e){const i=[-1,1].map(l=>Da(n,0,l*n.halfWidth)),r=i.map(l=>wc(l,n.top)),o=i.map(l=>wc(l,n.bottom));for(let l=0;l<2;l++)s.beam(o[l],r[l],.8,Zr);s.beam(r[0],r[1],.88,Mc);const a=i.map(l=>wc(l,n.lower-1));if(s.beam(a[0],a[1],.55,Zr),t){for(let l=0;l<2;l++){s.beam(t.top[l],r[l],1.25,Mc),s.beam(t.bottom[l],o[l],1.15,Mc);const c=n.top>t.height;s.beam(c?t.bottom[l]:t.top[l],c?r[l]:o[l],.84,Zr)}s.beam(t.top[0],r[1],.48,ac),s.beam(t.top[1],r[0],.48,ac),s.beam(t.floor[0],a[1],.42,ac),s.beam(t.floor[1],a[0],.42,ac)}t={top:r,bottom:o,floor:a,height:n.top}}}function ZE(s,e){const t=e.lower+hv,n=Math.min(1.6,t*.22),i=2*e.halfWidth;s.tower(e,0,n,12.5,i+8,8748653),s.tower(e,n,t-.65,10,i+6,10787720),s.tower(e,t-.65,t,11,i+7,12103063);for(const r of[-1,1]){const o=Da(e,0,r*e.halfWidth);s.tower(o,t,t+.45,5.9,5.9,12103063);const a=h=>{const u=ei(2.3,1.25,h),f=ei(t+.45,e.top,h);return[[-u,-u],[u,-u],[u,u],[-u,u]].map(([d,p])=>wc(Da(o,d,p),f))},l=Math.max(1,Math.ceil((e.top-t)/7));let c=a(0);for(let h=1;h<=l;h++){const u=a(h/l);for(let f=0;f<4;f++){const d=(f+1)%4;s.beam(c[f],u[f],.78,Mc),s.beam(u[f],u[d],.43,Zr),s.beam(c[f],u[d],.41,Zr),s.beam(c[d],u[f],.41,Zr)}c=u}s.tower(o,e.top,e.top+.55,3.7,3.7,12628629),s.tower(o,e.top+.55,e.top+1.25,2.45,2.45,11971216),s.tower(o,e.top+1.25,e.top+2.55,1.1,1.1,12628629),s.tower(o,e.top+2.55,e.top+3.45,.42,.42,13812902)}}function jE(){const s=new Map,e=new I,t=new I,n=new I,i=new I,r=new I,o=new vt,a=new Me,l=new Me;let c=0;function h(f,d,p,x,m,g,v,y){s.has(f)||s.set(f,[]),s.get(f).push({matrix:l.compose(i.set(d,p,x),o,r.set(m,g,v)).clone(),colour:y})}function u(f,d,p,x,m,g,v){o.setFromAxisAngle(e.set(0,1,0),Math.atan2(-d.tz,d.tx)),h(f,d.x,(p+x)/2,d.z,m,x-p,g,v)}return{pier(f,d,p,x,m,g,v,y){const _=`Bridge piers ${Math.floor(f.x/500)},${Math.floor(f.z/500)}`;u(_,f,0,p,m,g,10459532),u(_,d,p,x,v,y,11709083)},tower:(...f)=>u("Queensboro tower masonry and trim",...f),beam(f,d,p,x){e.set(d.x-f.x,d.y-f.y,d.z-f.z);const m=e.length();m<=nn||(e.divideScalar(m),t.set(e.z,0,-e.x),t.lengthSq()<nn*nn?t.set(1,0,0):t.normalize(),n.crossVectors(t,e).normalize(),o.setFromRotationMatrix(a.makeBasis(t,e,n)),h("Queensboro steel",(f.x+d.x)/2,(f.y+d.y)/2,(f.z+d.z)/2,p,m,p,x),c++)},flush(f){if(!s.size)return{members:c,triangles:0};const d=new wi(1,1,1);d.deleteAttribute("uv");const p=new Uint8Array(d.attributes.position.count*3).fill(255);d.setAttribute("aColor",new Ce(p,3,!0));const x=Rn(),m=new pe;let g=0;for(const[v,y]of s){const _=new Un(d,x,y.length);_.name=v,y.forEach((T,S)=>{_.setMatrixAt(S,T.matrix),_.setColorAt(S,m.setHex(T.colour,jt))}),_.layers.enable(1),_.computeBoundingSphere(),f.add(_),g+=y.length*d.index.count/3}return{members:c,triangles:g}}}}let mv=()=>0;function JE(s,e,t=null){var p;mv=t?t.H:()=>0;const n=e.roads??[],i=[];for(const x of n){if(!((p=x.y)!=null&&p.some(g=>g>.3)))continue;const m=uv(x);m.length&&i.push({road:x,edges:m})}if(!i.length)return{piers:0,members:0,towers:0,triangles:0};const r=WE(e.areas??[]),o=$E(i.filter(x=>x.road.n===BE),r),a=new uh,l=new uh;for(const x of n)x.k===0&&GE(a,x);for(const x of i)for(const m of x.edges)Hd(l,m,m.w/2);const c=jE(),h=(o==null?void 0:o.towers)??[],u=qE(c,dv(i),l,a,r,h);if(o){KE(c,o.panels);for(const x of h)ZE(c,x)}const{members:f,triangles:d}=c.flush(s);return{piers:u,members:f,towers:h.length,triangles:d}}const Yf=70,xa=32,bm=[0,.5384693101056831,-.5384693101056831,.906179845938664,-.906179845938664],QE=[.5688888888888889,.4786286704993665,.4786286704993665,.2369268850561891,.2369268850561891],e3=["yaw","pitch","roll","fov","time"],Qh=(s,e,t)=>Math.max(e,Math.min(s,t)),jr=(s,e=0)=>Number.isFinite(s)?s:e,t3=s=>Qh(jr(s),-1e100,1e100),gv=s=>typeof s=="number"&&!Number.isNaN(s)?Qh(s,0,1):0,mf=s=>Math.max(0,jr(s==null?void 0:s.duration)),Jr=s=>Number.isFinite(s)&&s>=0&&s<=1,Sm=s=>Math.atan2(Math.sin(s),Math.cos(s));function Am(s,e){return s>=e||e-s<=8*Number.EPSILON*e}function n3(s,e){const t=gv(s);if(e==="in")return t**3;if(e==="out")return 1-(1-t)**3;if(e!=="inout")return t;const n=Math.min(t,1-t),i=n**3*(10+n*(-15+6*n));return t<=.5?i:1-i}function xv(s,e){let t=0,n=s.length-1;for(;n-t>1;){const i=t+n>>>1;e<s[i]?n=i:t=i}return t}function Tm(s,e,t,n){const i=1-s;return s*(s*(3-2*s)*e+i*(i*t-s*n))}function Em(s,e,t,n){const i=[t?0:e[0]];for(let r=1;r<e.length;r++){const o=e[r-1],a=e[r];if(Math.sign(o)!==Math.sign(a)||o===0)i.push(0);else{const l=s[r-1]+2*s[r],c=2*s[r-1]+s[r];i.push((l+c)/(l/o+c/a))}}return i.push(n?0:e.at(-1)),i}function vv(s,e,t){const{cubic:n,quadratic:i,tangent:r}=s,o=(t-e)/2,a=e+o;let l=0;for(let c=0;c<bm.length;c++){const h=a+o*bm[c];l+=QE[c]*Math.hypot((3*n.x*h+2*i.x)*h+r.x,(3*n.y*h+2*i.y)*h+r.y,(3*n.z*h+2*i.z)*h+r.z)}return o*l}function i3(s){const e=s.slice(1).map((l,c)=>l.clone().sub(s[c])),t=e.map(l=>Math.hypot(l.x,l.y,l.z)),n=t.map(Math.sqrt),i=e.map((l,c)=>n[c]&&l.clone().divideScalar(n[c])),r=s.map((l,c)=>{if(!i[c-1]||!i[c])return i[c-1]||i[c];const h=n[c-1],u=n[c];return i[c-1].clone().multiplyScalar(u/(h+u)).addScaledVector(i[c],h/(h+u))}),o=r.map((l,c)=>!!(i[c-1]&&i[c]&&l.length()<=1e-12*Math.min(n[c-1],n[c])));return{segments:e.map((l,c)=>{const h=n[c];if(!h||e.length===1)return{length:t[c]};const u=r[c].clone().multiplyScalar(h),f=r[c+1].clone().multiplyScalar(h),d=l.clone().multiplyScalar(3).addScaledVector(u,-2).sub(f),x={cubic:l.clone().multiplyScalar(-2).add(u).add(f),quadratic:d,tangent:u,arc:[0]};for(let m=0;m<xa;m++)x.arc.push(x.arc[m]+vv(x,m/xa,(m+1)/xa));return x.length=x.arc.at(-1),x}),stops:o}}function s3(s,e,t,n,i){if(n<=0)return i.copy(s);if(n>=1)return i.copy(e);if(!t.arc)return i.copy(s).lerp(e,n);const r=n*t.length;if(r<=0)return i.copy(s);if(r>=t.length)return i.copy(e);const o=xv(t.arc,r),a=o/xa,l=t.arc[o],c=t.arc[o+1],h=r-l,u=c-l;let f=a,d=(o+1)/xa,p=f+(d-f)*(h/u);for(let x=0;x<32;x++){const m=vv(t,a,p)-h;if(Math.abs(m)<=u*1e-11)break;m<0?f=p:d=p,p=(f+d)/2}return i.copy(t.cubic).multiplyScalar(p).add(t.quadratic).multiplyScalar(p).add(t.tangent).multiplyScalar(p).add(s)}function r3(s,e){const t=s.length-1,n=1e-10/t,i=s[0].time,r=s[t].time,o=Jr(r)&&r>=t*n?r:1,l=[Jr(i)&&o-i>=t*n?i:0];let c=0;const h=e.filter(f=>f.length>0),u=h.length?h.reduce((f,d)=>f+d.length,0)/h.length:1;for(let f=1;f<=t;f++){const d=f===t?o:s[f].time;if(f!==t&&(!Jr(d)||d-l[c]<(f-c)*n||o-d<(t-f)*n))continue;const p=e.slice(c,f).map(g=>g.length||u),x=p.reduce((g,v)=>g+v,0);let m=0;for(let g=c+1;g<f;g++){m+=p[g-c-1];const v=l[c]+(d-l[c])*(m/x);l[g]=Qh(v,l[g-1]+n,d-(f-g)*n)}l[f]=d,c=f}return l}function Cm(s,e){const t=s.dot(e),n=e.clone().addScaledVector(s,-t),i=n.length();return i>1e-15?n.multiplyScalar(Math.atan2(i,t)/i):n.set(0,0,0,0)}function o3(s,e,t,n){const i=s.map((r,o)=>{const a=e[o-1]?Cm(r,s[o-1]).multiplyScalar(-1/e[o-1]):null,l=e[o]?Cm(r,s[o+1]).multiplyScalar(1/e[o]):null;if(!a)return t?new qe(0,0,0,0):l;if(!l)return n?new qe(0,0,0,0):a;const c=a.length(),h=l.length();if(!c||!h)return a.set(0,0,0,0);const u=e[o-1]+e[o],f=Math.min(u/(e[o]/c+e[o-1]/h),1.5*Math.min(c,h));return a.multiplyScalar(.5/c).addScaledVector(l,.5/h).multiplyScalar(f)});return e.map((r,o)=>[s[o].clone().addScaledVector(i[o],r/3),s[o+1].clone().addScaledVector(i[o+1],-r/3)])}function a3(s){const e=[],t=[],n=new rn,i=new vt,r=[],o=[];for(const g of s){const v=new I(...g.pos.map(t3)),y=Number.isFinite(g.fov)&&g.fov>0&&g.fov<180?g.fov:Yf;i.setFromEuler(n.set(jr(g.pitch),-jr(g.yaw),jr(g.roll),"YXZ"));const _=new qe(i.x,i.y,i.z,i.w).normalize();r.length&&_.dot(r.at(-1))<0&&_.negate();const T=o.at(-1);if(T&&v.equals(e.at(-1))&&y===t.at(-1)&&_.equals(r.at(-1))&&(!Jr(T.time)||!Jr(g.time)||T.time===g.time)){Jr(g.time)&&(o[o.length-1]=g);continue}e.push(v),r.push(_),t.push(y),o.push(g)}if(o.length<2)return{positions:e,rotations:r,fovs:t};const{segments:a,stops:l}=i3(e),c=r3(o,a),h=c.slice(1).map((g,v)=>g-c[v]),u=c[0]>0,f=c.at(-1)<1,d=a.map((g,v)=>g.length/h[v]),p=Em(h,d,u,f);for(let g=0;g<l.length;g++)l[g]&&(p[g]=0);const x=Em(h,h.map((g,v)=>(t[v+1]-t[v])/g),u,f),m=o3(r,h,u,f);return{positions:e,rotations:r,fovs:t,segments:a,times:c,widths:h,speed:d,speedRates:p,fovRates:x,controls:m}}function l3(s){var e,t,n;return{pos:[(e=s==null?void 0:s.pos)==null?void 0:e[0],(t=s==null?void 0:s.pos)==null?void 0:t[1],(n=s==null?void 0:s.pos)==null?void 0:n[2]],yaw:s==null?void 0:s.yaw,pitch:s==null?void 0:s.pitch,roll:s==null?void 0:s.roll,fov:s==null?void 0:s.fov,time:s==null?void 0:s.time}}function c3(s,e){return s.length!==e.length?!1:s.every((t,n)=>{const i=e[n];return t.pos.every((r,o)=>{var a;return Object.is(r,(a=i==null?void 0:i.pos)==null?void 0:a[o])})&&e3.every(r=>Object.is(t[r],i==null?void 0:i[r]))})}var io,Fa,mh,za,qs,gh,Ys,kn,cs,Oa,mi,ia,$f;class eu{constructor(e){bt(this,mi);bt(this,io);bt(this,Fa,new WeakMap);bt(this,mh,{pos:new I,quat:new vt,fov:Yf});bt(this,za,new qe);bt(this,qs,new vt);bt(this,gh,new I);bt(this,Ys,0);bt(this,kn,0);bt(this,cs,0);bt(this,Oa,!1);ht(this,io,e),this.shots=[],this.current=-1,this.playing=!1}newShot(e,t=8){return this.current=this.shots.push({name:e,duration:t,ease:"linear",keys:[]})-1,this.current}addKey(e){const t=this.shots[this.current];if(!t)return;const n=ge(this,io),i=n.getWorldPosition(ge(this,gh)).toArray(),{x:r,y:o,z:a,w:l}=n.getWorldQuaternion(ge(this,qs)).normalize(),c=Math.hypot(l+r,o-a),h=Math.hypot(l-r,o+a),u=2*Math.atan2(c-h,c+h),f=Math.atan2(o-a,l+r),d=Math.atan2(o+a,l-r),p=Sm(c<1e-14?-2*d:h<1e-14?-2*f:-d-f),x=c<1e-14||h<1e-14?0:Sm(d-f),m={pos:i,yaw:p,pitch:u,fov:n.fov};((e==null?void 0:e.roll)!==void 0||Math.abs(x)>1e-14)&&(m.roll=(e==null?void 0:e.roll)??x),(e==null?void 0:e.time)!==void 0&&(m.time=e.time),Array.isArray(t.keys)||(t.keys=[]),t.keys.push(m)}removeLastKey(){var t;const e=(t=this.shots[this.current])==null?void 0:t.keys;Array.isArray(e)&&e.pop()}sample(e,t){const n=ge(this,mh),i=Array.isArray(e==null?void 0:e.keys)?e.keys:[];if(!i.length)return n.pos.set(0,0,0),n.quat.identity(),n.fov=Yf,n;let r=ge(this,Fa).get(e);if(!r||!c3(r.snapshot,i)){const w=Array.from(i,l3);r={snapshot:w,path:a3(w)},ge(this,Fa).set(e,r)}const{positions:o,rotations:a,fovs:l,segments:c,times:h,widths:u,speed:f,speedRates:d,fovRates:p,controls:x}=r.path,m=n3(t,e.ease),g=o.length-1;if(g===0||m<=h[0]||m>=h[g]){const w=g===0||m<=h[0]?0:g;return n.pos.copy(o[w]),n.quat.copy(a[w]),n.fov=l[w],n}const v=xv(h,m),y=u[v],_=(m-h[v])/y,T=f[v]?gv(Tm(_,1,d[v]/f[v],d[v+1]/f[v])):0;if(s3(o[v],o[v+1],c[v],T,n.pos),n.quat.copy(a[v]),g===1&&h[0]===0&&h[1]===1)n.quat.slerp(ge(this,qs).copy(a[v+1]),_).normalize();else if(_>0){const[w,A]=x[v],M=1-_;ge(this,za).copy(a[v]).multiplyScalar(M**3).addScaledVector(w,3*M*M*_).addScaledVector(A,3*M*_*_).addScaledVector(a[v+1],_**3),n.quat.copy(ge(this,za)).normalize()}const S=l[v]+Tm(_,l[v+1]-l[v],p[v]*y,p[v+1]*y);return n.fov=Qh(S,Math.min(l[v],l[v+1]),Math.max(l[v],l[v+1])),n}play(e=this.current){ut(this,mi,$f).call(this,e,!1)}playAll(){ut(this,mi,$f).call(this,0,!0)}stop(){this.playing=!1}update(e){if(!this.playing)return!1;let t=this.shots[ge(this,Ys)];if(!t)return this.stop(),!1;const n=Math.max(0,jr(e))-ge(this,cs),i=ge(this,kn)+n;ht(this,cs,i-ge(this,kn)-n),ht(this,kn,i);let r=mf(t);for(;Am(ge(this,kn),r)&&ge(this,Oa)&&this.shots[ge(this,Ys)+1];)ht(this,kn,Math.max(0,ge(this,kn)-r-ge(this,cs))),ht(this,cs,0),t=this.shots[++Qa(this,Ys)._],r=mf(t);return Am(ge(this,kn),r)?(ut(this,mi,ia).call(this,t,1),this.stop()):ut(this,mi,ia).call(this,t,ge(this,kn)/r),!0}seek(e,t){this.stop();const n=this.shots[e];n&&ut(this,mi,ia).call(this,n,t)}toJSON(){return{version:1,shots:structuredClone(this.shots)}}fromJSON(e){this.stop(),this.shots=(e==null?void 0:e.version)===1&&Array.isArray(e.shots)?structuredClone(e.shots):[],this.current=this.shots.length?0:-1}bake(e=60){e=Number.isFinite(e)&&e>0?e:60;const t=[];return this.shots.forEach((n,i)=>{const r=mf(n),o=Math.round(r*e);if(Number.isSafeInteger(o))for(let a=0;a<o;a++){const{pos:l,quat:c,fov:h}=this.sample(n,a/e/r);t.push({shot:i,name:n==null?void 0:n.name,pos:l.toArray(),quat:c.toArray(),fov:h})}}),{fps:e,frames:t}}}io=new WeakMap,Fa=new WeakMap,mh=new WeakMap,za=new WeakMap,qs=new WeakMap,gh=new WeakMap,Ys=new WeakMap,kn=new WeakMap,cs=new WeakMap,Oa=new WeakMap,mi=new WeakSet,ia=function(e,t){const{pos:n,quat:i,fov:r}=this.sample(e,t),o=ge(this,io);o.position.copy(n),o.quaternion.copy(i),o.parent&&(o.parent.worldToLocal(o.position),o.parent.getWorldQuaternion(ge(this,qs)).invert(),o.quaternion.premultiply(ge(this,qs))),o.fov=r,o.updateProjectionMatrix()},$f=function(e,t){this.stop();const n=this.shots[e];n&&(ht(this,Ys,e),ht(this,kn,0),ht(this,cs,0),ht(this,Oa,t),this.playing=!0,ut(this,mi,ia).call(this,n,0))};const Rm="hongkong.director.v1",lc=["linear","in","out","inout"],cc=s=>Number.isFinite(s.duration)?Math.max(0,s.duration):0,Im=s=>Number.isFinite(s)&&s>0&&s<180,Pm=s=>s!==null&&typeof s=="object"&&!Array.isArray(s);function Lm(s){return(s==null?void 0:s.version)===1&&Array.isArray(s.shots)&&s.shots.every(e=>Pm(e)&&Array.isArray(e.keys)&&e.keys.every(t=>Pm(t)&&Array.isArray(t.pos)&&t.pos.length===3&&t.pos.every(Number.isFinite)))}const h3=`
  .director-panel, .director-time {
    position: fixed;
    z-index: 2;
    color: #fff;
    background: rgba(12, 18, 28, 0.82);
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: 10px;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    font: inherit;
    font-variant-numeric: tabular-nums;
  }
  .director-panel {
    top: 78px;
    left: 14px;
    width: min(360px, calc(100vw - 28px));
    max-height: calc(100vh - 92px);
    overflow: auto;
    padding: 8px 10px;
    overscroll-behavior: contain;
  }
  .director-panel[hidden], .director-time[hidden] { display: none; }
  .director-panel header { display: flex; align-items: center; gap: 8px; }
  .director-panel header strong { margin-right: auto; }
  .director-panel button {
    color: inherit;
    font: inherit;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: 4px;
    padding: 0 6px;
    cursor: pointer;
  }
  .director-panel ul {
    margin: 6px 0;
    padding: 0;
    list-style: none;
    max-height: 132px;
    overflow: auto;
    overscroll-behavior: contain;
  }
  .director-panel li {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto auto auto;
    align-items: center;
    gap: 6px;
    padding: 2px 4px;
    border-radius: 5px;
    font-size: 11px;
    color: rgba(255, 255, 255, 0.82);
  }
  .director-panel li[aria-current="true"] { background: rgba(255, 215, 106, 0.14); color: #ffd76a; }
  .director-panel input[type="text"] {
    width: 100%;
    min-width: 0;
    border: 1px solid transparent;
    border-radius: 4px;
    padding: 1px 3px;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 12px;
    user-select: text;
  }
  .director-panel input[type="text"]:hover, .director-panel input[type="text"]:focus {
    border-color: rgba(255, 215, 106, 0.6);
    background: rgba(0, 0, 0, 0.22);
  }
  .director-panel label { display: flex; align-items: center; gap: 3px; cursor: pointer; }
  .director-panel input[type="checkbox"] { margin: 0; accent-color: #ffd76a; }
  .director-legend { display: grid; grid-template-columns: repeat(auto-fit, minmax(138px, 1fr)); gap: 2px 5px; }
  .director-legend span { display: flex; align-items: center; gap: 4px; font-size: 11px; }
  .director-legend kbd { padding: 0 3px; margin: 0; line-height: 15px; }
  .director-panel p { margin: 4px 0 0; font-size: 11px; }
  .director-panel [data-status], .director-panel a { color: #ffd76a; }
  .director-downloads:not([hidden]) { display: flex; gap: 10px; }
  .director-panel.is-drop-target { border-color: #ffd76a; }
  .director-time {
    top: 14px;
    left: 50%;
    transform: translateX(-50%);
    padding: 2px 8px;
    color: #ffd76a;
    font-size: 11px;
    pointer-events: none;
  }
  body:has(.director-time:not([hidden])) #overlay { visibility: hidden; }
`;function u3({director:s,camera:e,player:t,extras:n=[]}){const i=document.createElement("style");i.textContent=h3,document.head.append(i);const r=document.createElement("section");r.className="director-panel",r.setAttribute("aria-label","镜头设计"),r.hidden=!0,r.innerHTML=`
    <header>
      <strong>镜头设计</strong>
      <span data-summary></span>
      <button type="button" aria-label="关闭镜头设计">关闭</button>
    </header>
    <ul aria-label="Shots"></ul>
    <p data-empty hidden>No shots yet. Press N to create one.</p>
    <p data-view></p>
    <div class="director-legend" aria-label="Keyboard shortcuts"></div>
    <p>把 shots.json 拖到这里即可载入。按 Esc 释放鼠标。</p>
    <p data-status role="status" hidden></p>
    <p class="director-downloads" hidden><a download="shots.json">shots.json</a><a download="shots-baked.json">shots-baked.json</a></p>
  `;const o=document.createElement("div");o.className="director-time",o.hidden=!0,document.body.append(r,o);const a=r.querySelector("ul"),l=r.querySelector("[data-summary]"),c=r.querySelector("[data-empty]"),h=r.querySelector("[data-view]"),u=r.querySelector("[data-status]"),f=r.querySelector(".director-downloads");let d=-1,p=null,x=0;const m=()=>s.shots[s.current];function g(q=""){u.textContent=q,u.hidden=!q}function v(q){e.fov=q,e.updateProjectionMatrix()}function y(){try{const q={...s.toJSON(),current:s.current,fov:e.fov};localStorage.setItem(Rm,JSON.stringify(q))}catch{}}function _(q=!1){for(const X of a.children){const L=Number(X.dataset.shot)===s.current;X.setAttribute("aria-current",String(L)),L&&q&&X.scrollIntoView({block:"nearest"})}const k=d<0?"—":`${d+1} / ${m().keys.length}`;h.textContent=`视角 ${Number(e.fov.toFixed(1))}° · 关键帧 ${k}`}function T(){a.replaceChildren(...s.shots.map((k,X)=>{const L=document.createElement("li");L.dataset.shot=X,L.innerHTML=`
        <input type="text" autocomplete="off" spellcheck="false" placeholder="未命名">
        <span></span><span></span><span></span>
        <label><input type="checkbox">夜景</label>
      `;const de=L.firstElementChild;de.value=typeof k.name=="string"?k.name:"",de.setAttribute("aria-label",`Name of shot ${X+1}`);const[se,we,me]=L.querySelectorAll("span");se.textContent=`${Number(cc(k).toFixed(2))} s`,we.textContent=lc.includes(k.ease)?k.ease:"linear",me.textContent=`${k.keys.length} 个关键帧`;const Ge=L.querySelector('input[type="checkbox"]');return Ge.checked=k.night===!0,Ge.setAttribute("aria-label",`镜头 ${X+1} 用夜景`),L}));const q=s.shots.reduce((k,X)=>k+cc(X),0);l.textContent=`共 ${Number(q.toFixed(2))} 秒`,c.hidden=s.shots.length>0,_()}function S(){W(),T(),y()}function w(q,k=!1){!s.shots[q]||q===s.current||(s.current=q,d=-1,_(k),y())}function A(){const q=s.newShot(`Shot ${s.shots.length+1}`);s.shots[q].night=!1,d=-1,S(),a.children[q].scrollIntoView({block:"nearest"})}function M(){m()||A(),s.addKey(),S()}function b(){var q;(q=m())!=null&&q.keys.length&&(s.removeLastKey(),d>=m().keys.length&&(d=-1),S())}function C(q){const k=m();k&&(k.duration=Math.max(.5,cc(k)+q),S())}function D(){const q=m();q&&(q.ease=lc[(lc.indexOf(q.ease)+1)%lc.length],S())}function N(q){v(co.clamp(e.fov+q,1,179)),_(),y()}function U(q){var se,we;const k=(se=m())==null?void 0:se.keys;if(!(k!=null&&k.length))return;const X=k.length-1,L=d<0?q<0?X+1:-1:d;d=co.clamp(L+q,0,X);const de=k[d];t.mode==="drive"&&t.vehicle&&(t.vehicle.dark=!0,t.vehicle=null),t.mode="fly",(we=t.vel)==null||we.set(0,0,0),t.pos.fromArray(de.pos),t.yaw=Number.isFinite(de.yaw)?de.yaw:0,t.pitch=Number.isFinite(de.pitch)?de.pitch:0,e.position.copy(t.pos),e.rotation.set(t.pitch,-t.yaw,0,"YXZ"),v(Im(de.fov)?de.fov:70),_(),y()}function H(){var X;const q=(X=m())==null?void 0:X.keys[d];if(!q)return g("先用 U / I 跳到一个关键帧，再替换它。");s.addKey();const k=m().keys.pop();Object.assign(q,k),k.roll===void 0&&delete q.roll,S()}function O(){const q=m();q&&(q.night=q.night!==!0,S())}function z(){const q=document.activeElement;r.contains(q)&&q.blur()}function F(q){q||(z(),r.classList.remove("is-drop-target")),r.hidden=!q,q&&_(!0)}function K(){if(!p)return;const{engine:q,fov:k,position:X,rotation:L,hadNoHud:de}=p;p=null,q.stop(),document.removeEventListener("pointerlockchange",$),e.position.copy(X),e.quaternion.copy(L),v(k),document.body.classList.toggle("no-hud",de),o.hidden=!0,F(!0)}function $(){document.pointerLockElement||K()}function Q(){const{elapsed:q,duration:k}=p,X=`${Math.min(q,k).toFixed(1)} / ${k.toFixed(1)} s`;o.textContent!==X&&(o.textContent=X)}function ue(q){var L;const k=(q?s.shots:[m()]).filter(de=>de==null?void 0:de.keys.length);if(!k.length)return g("先加一个关键帧再播放。");const X=q&&k.length!==s.shots.length?new eu(e):s;X!==s&&(X.shots=k),p={engine:X,position:e.position.clone(),rotation:e.quaternion.clone(),fov:e.fov,hadNoHud:document.body.classList.contains("no-hud"),duration:k.reduce((de,se)=>de+cc(se),0),elapsed:0},(L=t.keys)==null||L.clear(),F(!1),document.body.classList.add("no-hud"),o.hidden=!1,Q(),document.addEventListener("pointerlockchange",$);try{q?X.playAll():X.play()}catch{K(),g("这些镜头播放不了。")}}function ve(q){if(!p)return!1;const{engine:k,position:X,rotation:L}=p;if(X.copy(e.position),L.copy(e.quaternion),!k.playing)return K(),!1;try{if(k.update(q))return p.elapsed+=Number.isFinite(q)?Math.max(0,q):0,Q(),!0;K()}catch{K(),g("这些镜头播放不了。")}return!1}function W(){for(const q of f.children)q.hasAttribute("href")&&(URL.revokeObjectURL(q.href),q.removeAttribute("href"));f.hidden=!0}function ee(){const q=[];try{const k=[s.toJSON(),s.bake(60)];for(const X of k){const L=new Blob([JSON.stringify(X)],{type:"application/json"});q.push(URL.createObjectURL(L))}}catch{for(const k of q)URL.revokeObjectURL(k);return g("这些镜头导出不了。")}W();for(const[k,X]of[...f.children].entries())X.href=q[k];f.hidden=!1;for(const k of f.children)k.click()}function he(q){if(++x,!Lm(q)){g("载入不了这个文件，请选从这里导出的 shots.json。");return}K(),z(),s.fromJSON(q),d=-1,a.scrollTop=0,g(),S()}const le=[["KeyB","B","开关面板",()=>F(r.hidden)],["KeyN","N","新镜头",A],["KeyK","K","在当前视角加关键帧",M],["Backspace","⌫","删掉最后一个关键帧",b],["BracketLeft","[","上一个镜头",()=>w(s.current-1,!0)],["BracketRight","]","下一个镜头",()=>w(s.current+1,!0)],["Minus","−","缩短半秒",()=>C(-.5)],["Equal","=","加长半秒",()=>C(.5)],["KeyL","L","切换缓动",D],["Comma",",","收窄视角",()=>N(-5)],["Period",".","放宽视角",()=>N(5)],["KeyU","U","跳到上一个关键帧",()=>U(-1)],["KeyI","I","跳到下一个关键帧",()=>U(1)],["KeyR","R","用当前视角替换它",H],["KeyY","Y","夜景开关",O],["KeyP","P","播放当前镜头",()=>ue(!1)],["KeyO","O","全部连播",()=>ue(!0)],["KeyX","X","停止（任意键）",K],["KeyJ","J","下载 shots.json",ee]];le.push(...n);const Pe=new Map(le.map(([q,,,k])=>[q,k]));r.querySelector(".director-legend").append(...le.map(([,q,k])=>{const X=document.createElement("span"),L=document.createElement("kbd");return L.textContent=q,X.append(L,k),X}));function Ne(q){if(p)return q.preventDefault(),K(),!0;const k=document.activeElement;if(!r.hidden&&r.contains(k)&&k.matches('input[type="text"]'))return!q.isComposing&&(q.key==="Enter"||q.key==="Escape")&&(q.preventDefault(),k.blur()),!0;if(q.altKey||q.ctrlKey||q.metaKey||q.isComposing||r.hidden&&q.code!=="KeyB")return!1;const X=Pe.get(q.code);return X?(q.preventDefault(),q.repeat||(g(),X()),!0):!1}const Ie=q=>{var k;return Number((k=q.closest("[data-shot]"))==null?void 0:k.dataset.shot)};r.querySelector("button").addEventListener("click",()=>F(!1)),a.addEventListener("click",q=>w(Ie(q.target))),a.addEventListener("focusin",q=>{var k;w(Ie(q.target)),q.target.matches('input[type="text"]')&&((k=t.keys)==null||k.clear())}),a.addEventListener("input",q=>{q.target.matches('input[type="text"]')&&(s.shots[Ie(q.target)].name=q.target.value,W(),y())}),a.addEventListener("change",q=>{q.target.matches('input[type="checkbox"]')&&(s.shots[Ie(q.target)].night=q.target.checked,W(),y())}),r.addEventListener("dragover",q=>{var k;(k=q.dataTransfer)!=null&&k.types.includes("Files")&&(q.preventDefault(),q.dataTransfer.dropEffect="copy",r.classList.add("is-drop-target"))}),r.addEventListener("dragleave",q=>{r.contains(q.relatedTarget)||r.classList.remove("is-drop-target")}),r.addEventListener("drop",async q=>{var L;q.preventDefault(),r.classList.remove("is-drop-target");const k=(L=q.dataTransfer)==null?void 0:L.files[0];if(!k)return;const X=++x;try{const de=JSON.parse(await k.text());X===x&&he(de)}catch{X===x&&g("这个文件不是有效的 JSON。")}});try{const q=JSON.parse(localStorage.getItem(Rm));Lm(q)&&(s.fromJSON(q),Number.isInteger(q.current)&&s.shots[q.current]&&(s.current=q.current),Im(q.fov)&&v(q.fov))}catch{}return T(),{handleKey:Ne,update:ve,load:he,get shots(){return s.shots},get open(){return!r.hidden}}}const f3=s=>String(s||"").normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40)||"shot",Dm=()=>new Promise(s=>{const e=new MessageChannel;e.port1.onmessage=s,e.port2.postMessage(0)});function d3({renderer:s,scene:e,camera:t,tick:n,viewport:i,night:r,lightShow:o,post:a}){const l=document.createElement("div");l.style.cssText="position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:50;padding:8px 14px;border-radius:10px;background:rgba(12,14,20,.82);color:#ffd76a;font:600 13px/1.4 system-ui,sans-serif;pointer-events:none;display:none",document.body.append(l);let c=0;const h=(d,p=0)=>{clearTimeout(c),l.textContent=d,l.style.display="block",p&&(c=setTimeout(()=>l.style.display="none",p*1e3))},u=async(d,p)=>{const x=await fetch(`/__capture/${d}`,{method:"POST",body:p}),m=await x.json().catch(()=>({}));if(!x.ok)throw new Error(m.error||`录制服务没有响应（HTTP ${x.status}）；录制只在开发服务器下可用`);return m},f={busy:!1,cancel(){f.cancelled=!0},async still(d,{width:p=1600,height:x=900,settle:m=1.5}={}){if(f.busy)throw new Error("正在录制");const g=co.degToRad,v=new vt().setFromEuler(new rn(g(d.pitch||0),-g(d.yaw||0),0,"YXZ")),y={pos:d.pos,quat:v.toArray(),fov:d.fov||60};f.busy=!0;const _=r(),T=i(p,x);try{r(d.night?1:0),o.reset();const S=Math.round(m*60);d.drones&&o.startDrones(d.drones,Be.uTime.value+m-(d.drones.ago||0));for(let w=S;w>0;w--){n(1/60,y);for(const A of d.bursts||[])Math.round(A[2]*60)===w&&o.burst(A[0],A[1])}return a.renderExposure(16,()=>{}),s.domElement.toDataURL("image/png")}finally{T(),r(_),f.busy=!1}},bench(d,{width:p=1920,height:x=1080,frames:m=120,samples:g=4,scale:v=1}={}){const y=co.degToRad,_=new vt().setFromEuler(new rn(y(d.pitch||0),-y(d.yaw||0),0,"YXZ")),T={pos:d.pos,quat:_.toArray(),fov:d.fov||60};f.busy=!0;const S=r(),w=i(p,x),A=s.getContext(),M=new Uint8Array(4),b=[],C=[];try{r(d.night?1:0),a.samples=g,a.scale=v;for(let D=0;D<60;D++)n(1/60,T);for(let D=0;D<m+10;D++){const N=performance.now();n(1/60,T);const U=performance.now();a.render(),A.readPixels(0,0,1,1,A.RGBA,A.UNSIGNED_BYTE,M),D>=10&&(b.push(performance.now()-N),C.push(U-N))}}finally{w(),r(S),f.busy=!1}return b.sort((D,N)=>D-N),C.sort((D,N)=>D-N),{median:b[b.length>>1],update:C[C.length>>1],p95:b[Math.floor(b.length*.95)],calls:s.info.render.calls,triangles:s.info.render.triangles}},async record(d,p,{width:x=2560,height:m=1440,supersample:g=1,samples:v=16,shutter:y=.5,fps:_=60,lead:T=6,name:S}={}){var q;if(f.busy)throw new Error("正在录制");const w=new eu(new Lt);w.fromJSON(d);const A=w.shots[p];if(!A||!((q=A.keys)!=null&&q.length))throw new Error("没有这个镜头，或者它还没有关键帧");const M=v>1?Math.max(v,Math.round(v/Math.min(Math.max(y,.05),1))):1,b=w.bake(_*M).frames.filter(k=>k.shot===p),C=b.filter((k,X)=>X%M===0),D=s.getContext(),N=D.getParameter(D.MAX_RENDERBUFFER_SIZE),U=Math.min(g,N/x,N/m),H=2*Math.floor(x*U/2),O=2*Math.floor(m*U/2),z=S||`${String(p+1).padStart(2,"0")}-${f3(A.name)}`,F=1/_,K=F/M,$=new I,Q=new I,ue=(A.events||[]).map(k=>({...k,done:!1})),ve=k=>{for(const X of ue)if(!(X.done||X.t>k+1e-6)){if(X.done=!0,X.burst)o.burst(X.burst[0],X.burst[1]);else if(X.drones)o.startDrones(X.drones);else if(X.fire){const L=X.from?Q.fromArray(X.from):t.position;Array.isArray(X.fire)?$.fromArray(X.fire).sub(L).normalize():t.getWorldDirection($),o.fire(L,$)}}};f.busy=!0,f.cancelled=!1;const W=r(),ee=i(H,O),he=new Uint8Array(H*O*4);let le=!1,Pe=0,Ne={};const Ie=performance.now();try{r(A.night?1:0),o.reset(),h(`准备录制「${A.name||z}」…`),await Dm();const k=Math.max(T,...ue.map(X=>.5-X.t));for(let X=Math.round(k*_);X>0&&!f.cancelled;X--)n(F,C[0]),ve(-X*F),X%60===0&&await Dm();await u(`start?name=${z}&w=${H}&h=${O}&ow=${x}&oh=${m}&fps=${_}`),le=!0;for(let X=0;X<C.length&&!f.cancelled;X++){if(M===1)n(F,C[X]),ve(X*F),a.render();else{const L=se=>b[Math.max(0,Math.min(b.length-1,(X-1)*M+se))],de=se=>{n(K,L(se),se<M),ve((X-1)*F+se*K)};for(let se=1;se<=M-v;se++)de(se);a.renderExposure(v,se=>de(M-v+1+se))}D.readPixels(0,0,H,O,D.RGBA,D.UNSIGNED_BYTE,he),await u("frame",he),Pe++,X%6===5&&typeof globalThis.gc=="function"&&globalThis.gc(),X%10===0&&h(`录制中 ${X+1} / ${C.length} 帧 · ${x}×${m} · Esc 取消`)}}finally{le&&(Ne=await u("end").catch(k=>({error:k.message}))),ee(),r(W),f.busy=!1}return Ne={...Ne,sent:Pe,total:C.length,cancelled:f.cancelled,seconds:(performance.now()-Ie)/1e3,drawn:[H,O]},Ne.error?h(`录制失败：${Ne.error}`,12):h(f.cancelled?`已取消，录到第 ${Pe} 帧：${Ne.file}`:`已保存 ${Ne.file}（${Pe} 帧）`,10),Ne}};return f}const p3=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }`,Yo=8,Nm=[0,.5,.35,.4,.35,.4,.5,.5],m3=`
  uniform sampler2D tMap;
  uniform vec2 uTexel;
  uniform float uThreshold, uWeight;
  varying vec2 vUv;
  vec3 bright(vec2 at) {
    vec3 c = max(texture2D(tMap, at).rgb, 0.0);
    return c * smoothstep(uThreshold, uThreshold + 0.01, dot(c, vec3(0.2126, 0.7152, 0.0722)));
  }
  void main() {
    vec2 o = uTexel * 0.5;
    vec3 c = bright(vUv + vec2(-o.x, -o.y)) + bright(vUv + vec2(o.x, -o.y)) + bright(vUv + vec2(-o.x, o.y)) + bright(vUv + o);
    gl_FragColor = vec4(c * 0.25 * uWeight, 1.0);
  }`,g3=`
  uniform sampler2D tMap;
  uniform vec2 uTexel;
  varying vec2 vUv;
  vec3 at(float x, float y) {
    return texture2D(tMap, vUv + vec2(x, y) * uTexel).rgb;
  }
  void main() {
    vec3 c = at(0.0, 0.0) * 0.125;
    c += (at(-1.0, -1.0) + at(1.0, -1.0) + at(-1.0, 1.0) + at(1.0, 1.0)) * 0.125;
    c += (at(-2.0, 0.0) + at(2.0, 0.0) + at(0.0, -2.0) + at(0.0, 2.0)) * 0.0625;
    c += (at(-2.0, -2.0) + at(2.0, -2.0) + at(-2.0, 2.0) + at(2.0, 2.0)) * 0.03125;
    gl_FragColor = vec4(c, 1.0);
  }`,x3=`
  uniform sampler2D tMap;
  uniform vec2 uTexel;
  uniform float uGain, uKeep;
  varying vec2 vUv;
  vec3 at(float x, float y) {
    return texture2D(tMap, vUv + vec2(x, y) * uTexel).rgb;
  }
  void main() {
    vec3 c = at(0.0, 0.0) * 0.25;
    c += (at(-1.0, 0.0) + at(1.0, 0.0) + at(0.0, -1.0) + at(0.0, 1.0)) * 0.125;
    c += (at(-1.0, -1.0) + at(1.0, -1.0) + at(-1.0, 1.0) + at(1.0, 1.0)) * 0.0625;
    gl_FragColor = vec4(c * uGain, uKeep);
  }`,v3=`
  uniform sampler2D tMap;
  uniform float uWeight;
  varying vec2 vUv;
  void main() {
    gl_FragColor = vec4(texture2D(tMap, vUv).rgb * uWeight, 1.0);
  }`,y3=`
  uniform sampler2D tScene, tGlow;
  uniform vec2 uTexel;
  uniform float uStrength, uSharp, uNight, uTime, uAspect;
  varying vec2 vUv;
  void main() {
    vec3 c = max(texture2D(tScene, vUv).rgb, 0.0);
    if (uSharp > 0.0) {
      // the scene was drawn smaller than the picture: give back some of the crispness enlarging costs
      vec3 around = texture2D(tScene, vUv + vec2(uTexel.x, 0.0)).rgb + texture2D(tScene, vUv - vec2(uTexel.x, 0.0)).rgb
        + texture2D(tScene, vUv + vec2(0.0, uTexel.y)).rgb + texture2D(tScene, vUv - vec2(0.0, uTexel.y)).rgb;
      c = max(c + (c - max(around, 0.0) * 0.25) * uSharp, 0.0);
    }
    c += texture2D(tGlow, vUv).rgb * uStrength;
    // highlights: leave everything up to 0.8 alone, then ease towards white instead of clipping
    vec3 over = max(c - 0.8, 0.0);
    c = min(c, 0.8) + 0.2 * (1.0 - exp(-over * 3.2));
    // a little more contrast and colour than the raw frame
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(vec3(l), c, 1.1);
    c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);
    // warm the lights and cool the shadows, more at night
    c *= mix(vec3(0.985, 0.995, 1.03), vec3(1.03, 1.0, 0.96), smoothstep(0.1, 0.75, l));
    // the corners fall off a little, as through a lens
    vec2 d = (vUv - 0.5) * vec2(uAspect, 1.0);
    c *= 1.0 - (0.2 + 0.1 * uNight) * smoothstep(0.35, 1.05, length(d));
    // fine grain hides banding in skies and night gradients
    float g = fract(sin(dot(vUv * 1000.0 + fract(uTime) * 61.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
    c += g * 0.012;
    gl_FragColor = vec4(c, 1.0);
  }`;function _3(s,e,t){const n=new ie,i=new ie;s.getDrawingBufferSize(n);let r=1,o=4;const a=(D,N,U)=>new pn(D,N,{type:ms,depthBuffer:!1,...U});let l=null,c=null,h=null,u=[];const f=()=>{for(const D of[l,c,h,...u])D&&D.dispose();i.set(Math.max(2,Math.round(n.x*r)),Math.max(2,Math.round(n.y*r))),l=a(i.x,i.y,{samples:o,depthBuffer:!0}),c=h=null,u=[];for(let D=0,N=i.x,U=i.y;D<Yo;D++)N=Math.max(1,Math.round(N/2)),U=Math.max(1,Math.round(U/2)),u.push(a(N,U))};f();const d=(D,N,U)=>new yt({vertexShader:p3,fragmentShader:D,uniforms:N,depthTest:!1,depthWrite:!1,...U}),p=()=>({value:new ie}),x=d(m3,{tMap:{value:null},uTexel:p(),uThreshold:{value:1},uWeight:{value:1}}),m=d(g3,{tMap:{value:null},uTexel:p()}),g=d(x3,{tMap:{value:null},uTexel:p(),uGain:{value:1},uKeep:{value:1}},{blending:Zf,blendSrc:bc,blendDst:va,blendSrcAlpha:jf,blendDstAlpha:bc}),v=d(v3,{tMap:{value:null},uWeight:{value:1}}),y=d(y3,{tScene:{value:null},tGlow:{value:null},uTexel:p(),uStrength:{value:0},uSharp:{value:0},uNight:Be.uNight,uTime:Be.uTime,uAspect:{value:16/9}}),_=new tt(new bi(2,2),v);_.frustumCulled=!1;const T=new Dh,S=new lr;T.add(_);const w=(D,N,U=!1)=>{D!==g&&(D.blending=U?vi:gi),_.material=D,s.setRenderTarget(N),s.render(T,S)},A=(D,N,U)=>{x.uniforms.tMap.value=D,x.uniforms.uTexel.value.set(1/i.x,1/i.y),x.uniforms.uThreshold.value=.97-.17*Be.uNight.value,x.uniforms.uWeight.value=N,w(x,u[0],!U)},M=D=>{for(let N=1;N<Yo;N++)m.uniforms.tMap.value=u[N-1].texture,m.uniforms.uTexel.value.set(1/u[N-1].width,1/u[N-1].height),w(m,u[N]);for(let N=Yo-2;N>=0;N--)g.uniforms.tMap.value=u[N+1].texture,g.uniforms.uTexel.value.set(1/u[N+1].width,1/u[N+1].height),g.uniforms.uGain.value=N===Yo-2?Nm[Yo-1]:1,g.uniforms.uKeep.value=Nm[N],w(g,u[N]);y.uniforms.tScene.value=D,y.uniforms.tGlow.value=u[0].texture,y.uniforms.uTexel.value.set(1/i.x,1/i.y),y.uniforms.uStrength.value=.15+.24*Be.uNight.value,y.uniforms.uSharp.value=r<.99?.6*Math.min(1,(1-r)*4):0,y.uniforms.uAspect.value=n.x/Math.max(n.y,1),w(y,null)},b=D=>{const N=s.autoClear;s.autoClear=!1;try{D()}finally{s.autoClear=N,s.setRenderTarget(null)}},C=(D,N)=>{let U=1,H=0;for(;D>0;)U/=N,H+=U*(D%N),D=Math.floor(D/N);return H};return{enabled:!0,setSize(D,N,U=r){D===n.x&&N===n.y&&U===r||(n.set(D,N),r=U,f())},get scale(){return r},set scale(D){this.setSize(n.x,n.y,D)},get samples(){return o},set samples(D){D!==o&&(o=D,f())},render(){if(!this.enabled){s.setRenderTarget(null),s.render(e,t);return}s.setRenderTarget(l),s.render(e,t),b(()=>{A(l.texture,1,!0),M(l.texture)})},renderExposure(D,N){c||(c=a(i.x,i.y,{depthBuffer:!0}),h=a(i.x,i.y));for(let U=0;U<D;U++)N(U),t.setViewOffset(i.x,i.y,C(U+1,2)-.5,C(U+1,3)-.5,i.x,i.y),s.setRenderTarget(c),s.render(e,t),b(()=>{v.uniforms.tMap.value=c.texture,v.uniforms.uWeight.value=1/D,w(v,h,U>0),A(c.texture,1/D,U===0)});t.clearViewOffset(),b(()=>M(h.texture))}}}const M3=1,w3=[{name:"harbour dive",duration:5,ease:"linear",keys:[{pos:[500,1100,-1500],yaw:-2.8797932657906435,pitch:-.6632251157578452,fov:62},{pos:[150,420,-350],yaw:-2.7925268031909276,pitch:-.3141592653589795,fov:62},{pos:[-250,120,420],yaw:-2.7052603405912112,pitch:-.034906585039886716,fov:62,roll:.08726646259971658}]},{name:"bank of china",duration:4.5,ease:"linear",keys:[{pos:[-429,230,1499],yaw:-2.0943951023931966,pitch:.20943951023931962,fov:58},{pos:[-520,280,1429],yaw:-2.8797932657906435,pitch:.13962634015954647,fov:58},{pos:[-645,330,1451],yaw:2.5307274153917776,pitch:-.034906585039886494,fov:58},{pos:[-707,372,1548],yaw:1.7453292519943295,pitch:-.20943951023931942,fov:58}]},{name:"des voeux road",duration:6,ease:"linear",keys:[{pos:[-1104,17,1070],yaw:2.4958208303518914,pitch:-.08726646259971658,fov:66},{pos:[-1040,15,1150],yaw:2.4958208303518914,pitch:-.06981317007977318,fov:66},{pos:[-990,14,1211],yaw:2.4609142453120043,pitch:-.05235987755982977,fov:66},{pos:[-945,14,1268],yaw:2.426007660272118,pitch:0,fov:66}]},{name:"the peak",duration:5,ease:"linear",keys:[{pos:[-1900,400,2640],yaw:.6632251157578453,pitch:.13962634015954625,fov:62},{pos:[-1800,446,2520],yaw:.6283185307179586,pitch:-.0698131700797733,fov:62},{pos:[-1620,470,2280],yaw:.5235987755982987,pitch:-.2792526803190927,fov:62}]},{name:"star ferry",duration:5,ease:"linear",keys:[{pos:[-520,10,640],yaw:.8726646259971651,pitch:.034906585039886605,fov:60},{pos:[-150,14,330],yaw:.9075712110370514,pitch:.034906585039886716,fov:60},{pos:[130,22,60],yaw:1.0471975511965976,pitch:.06981317007977318,fov:60}]},{name:"night skyline",duration:5,ease:"linear",keys:[{pos:[420,95,-260],yaw:-2.6703537555513246,pitch:.01745329251994329,fov:42},{pos:[300,60,-40],yaw:-2.7401669256310974,pitch:.05235987755982998,fov:40}],night:!0},{name:"nathan road",duration:6,ease:"linear",keys:[{pos:[530,27,-430],yaw:-.052359877559830445,pitch:-.01745329251994318,fov:68},{pos:[513,29,-800],yaw:-.034906585039886445,pitch:0,fov:68},{pos:[497,32,-1100],yaw:-.05235987755983043,pitch:.034906585039886494,fov:68}],night:!0},{name:"causeway bay",duration:5.5,ease:"linear",keys:[{pos:[1588,15,1506],yaw:1.7453292519943298,pitch:.06981317007977328,fov:68},{pos:[1700,17,1488],yaw:1.6580627893946136,pitch:.08726646259971635,fov:68},{pos:[1830,19,1484],yaw:1.500983156715123,pitch:.12217304763960311,fov:68}],night:!0}],b3={version:M3,shots:w3},S3=1,A3=[{name:"grow wide",duration:6.5,ease:"linear",keys:[{pos:[170,560,-2350],yaw:-3.0368728984701336,pitch:-.4188790204786391,fov:54},{pos:[110,430,-1500],yaw:-2.984513020910304,pitch:-.2967059728390358,fov:54}]},{name:"grow towers",duration:4.5,ease:"linear",keys:[{pos:[-330,70,330],yaw:-2.5481807079117216,pitch:.17453292519943298,fov:52},{pos:[-430,105,470],yaw:-2.4609142453120043,pitch:.2617993877991494,fov:52}]},{name:"harbour dive",duration:5,ease:"linear",keys:[{pos:[3350,860,640],yaw:-1.605702911834783,pitch:-.3490658503988659,fov:48},{pos:[2500,610,570],yaw:-1.6406094968746703,pitch:-.2617993877991494,fov:48}],boats:3.2},{name:"central topdown",duration:4.5,ease:"linear",keys:[{pos:[-650,900,1320],yaw:0,pitch:-1.5533430342749532,fov:50},{pos:[-600,650,1430],yaw:.6632251157578501,pitch:-1.5533430342749537,fov:50}]},{name:"des voeux road",duration:6,ease:"linear",keys:[{pos:[-1104,17,1070],yaw:2.4958208303518914,pitch:-.08726646259971658,fov:66},{pos:[-1040,15,1150],yaw:2.4958208303518914,pitch:-.06981317007977318,fov:66},{pos:[-990,14,1211],yaw:2.4609142453120043,pitch:-.05235987755982977,fov:66},{pos:[-945,14,1268],yaw:2.426007660272118,pitch:0,fov:66}],crowd:{count:900,radius:240}},{name:"the peak",duration:5,ease:"linear",keys:[{pos:[-1760,455,2420],yaw:.5759586531581287,pitch:-.052359877559829876,fov:42},{pos:[-1640,440,2300],yaw:.541052068118242,pitch:-.12217304763960311,fov:40}]},{name:"star ferry",duration:5,ease:"linear",keys:[{pos:[-520,10,640],yaw:.8726646259971651,pitch:.034906585039886605,fov:60},{pos:[-150,14,330],yaw:.9075712110370514,pitch:.034906585039886716,fov:60},{pos:[130,22,60],yaw:1.0471975511965976,pitch:.06981317007977318,fov:60}]},{name:"dusk skyline",duration:5,ease:"linear",keys:[{pos:[420,95,-260],yaw:-2.6703537555513246,pitch:.01745329251994329,fov:42},{pos:[300,60,-40],yaw:-2.7401669256310974,pitch:.05235987755982998,fov:40}],night:!0},{name:"nathan road",duration:5.5,ease:"linear",keys:[{pos:[528,26,-470],yaw:-.05235987755983043,pitch:-.034906585039886494,fov:68},{pos:[517,27,-700],yaw:-.034906585039886445,pitch:-.01745329251994351,fov:68},{pos:[508,29,-900],yaw:-.052359877559830445,pitch:.01745329251994318,fov:68}],night:!0,crowd:{count:1100,radius:260}},{name:"temple street",duration:5.5,ease:"linear",keys:[{pos:[296,34,-1388],yaw:.23561944901923448,pitch:-.8726646259971651,fov:60},{pos:[306,15,-1430],yaw:.23561944901923448,pitch:-.4537856055185258,fov:60},{pos:[313,10.5,-1458],yaw:.2356194490192345,pitch:-.2617993877991494,fov:60}],night:!0,crowd:{count:2600,radius:150},market:"export/market.json"},{name:"causeway bay",duration:5,ease:"linear",keys:[{pos:[1588,15,1506],yaw:1.7453292519943298,pitch:.06981317007977328,fov:68},{pos:[1700,17,1488],yaw:1.6580627893946136,pitch:.08726646259971635,fov:68},{pos:[1810,19,1484],yaw:1.5184364492350662,pitch:.12217304763960302,fov:68}],night:!0,crowd:{count:1100,radius:260}},{name:"show ignition",duration:8,ease:"linear",keys:[{pos:[120,205,-200],yaw:-2.6703537555513246,pitch:-.01745329251994329,fov:58},{pos:[-100,260,100],yaw:-2.617993877991494,pitch:-.05235987755982977,fov:58}],night:!0,events:[{t:1.9,burst:[-795,907]}]},{name:"show canyon",duration:5,ease:"linear",keys:[{pos:[-1090,46,1069],yaw:2.5132741228718345,pitch:.15707963267948974,fov:66},{pos:[-1030,49,1152],yaw:2.4958208303518914,pitch:.19198621771937624,fov:66},{pos:[-972,52,1232],yaw:2.478367537831948,pitch:.22689280275926307,fov:66},{pos:[-930,57,1289],yaw:2.391101075232231,pitch:.2792526803190926,fov:66}],night:!0,events:[{t:-9,burst:[-1e3,1200]},{t:1,burst:[-769,1461]},{t:3.2,burst:[-559,1574]}]},{name:"show harbour",duration:4.5,ease:"linear",keys:[{pos:[300,22,120],yaw:-2.7750735106709836,pitch:.20943951023931942,fov:55},{pos:[262,44,205],yaw:-2.8099800957108707,pitch:.15707963267948974,fov:55}],night:!0,events:[{t:-16,burst:[-795,907]}]},{name:"show finale",duration:9,ease:"linear",keys:[{pos:[350,200,-900],yaw:-2.862339973270701,pitch:.10471975511965982,fov:60},{pos:[170,310,-1440],yaw:-2.8972465583105875,pitch:.0349065850398866,fov:60}],night:!0,events:[{t:-25,burst:[-563,1570]},{t:.5,burst:[-795,907]},{t:3,burst:[684,1492]},{t:5.5,burst:[-698,-1092]},{t:-1.5,drones:{text:"HONG KONG",centre:[-250,640,500],yaw:196,width:1800,from:[-150,1330]}}]},{name:"ocean terminal",duration:7,ease:"linear",keys:[{pos:[-231.5,1.65,-98.3],yaw:2.9668,pitch:.384,fov:68},{pos:[-250.2,1.85,-90.2],yaw:3.089,pitch:.4451,fov:70}]}],T3={version:S3,shots:A3},E3=1,C3=[{name:"symphony ignition",duration:14,ease:"linear",keys:[{pos:[200,180,-300],yaw:-2.7052603405912112,pitch:0,fov:60},{pos:[-100,260,100],yaw:-2.6179938779914944,pitch:-.06981317007977318,fov:60}],night:!0,events:[{t:.6,fire:[-559,330,1574],from:[300,4,-40]},{t:1.8,fire:[-795,380,907],from:[150,4,0]},{t:7.5,burst:[684,1492]}]},{name:"symphony canyon",duration:8,ease:"linear",keys:[{pos:[-1144,45,994],yaw:2.5132741228718345,pitch:.13962634015954625,fov:66},{pos:[-1044,48,1133],yaw:2.5132741228718345,pitch:.1745329251994331,fov:66},{pos:[-972,52,1232],yaw:2.478367537831948,pitch:.22689280275926307,fov:66},{pos:[-905,60,1322],yaw:2.3387411976724017,pitch:.296705972839036,fov:66}],night:!0,events:[{t:-9,burst:[-1e3,1200]},{t:1.5,burst:[-769,1461]},{t:4.5,burst:[-559,1574]}]},{name:"symphony finale",duration:10,ease:"linear",keys:[{pos:[350,200,-900],yaw:-2.862339973270701,pitch:.10471975511965982,fov:60},{pos:[150,320,-1500],yaw:-2.8972465583105875,pitch:.0349065850398866,fov:60}],night:!0,events:[{t:-12,burst:[-563,1570]},{t:.5,burst:[-795,907]},{t:3,burst:[684,1492]},{t:5.5,burst:[-698,-1092]},{t:-1.5,drones:{text:"HONG KONG",centre:[-250,620,500],yaw:196,width:1800,from:[-150,1330]}}]}],R3={version:E3,shots:C3},I3={film1:b3,film2:T3,show1:R3},P3=[["film1","star ferry","维多利亚港 · 天星小轮",.6],["film1","bank of china","中环 · 中银大厦"],["film1","the peak","太平山"],["film2","grow wide","维港两岸"],["film2","grow towers","中环天际线"],["film2","harbour dive","俯冲维港"],["film2","central topdown","中环俯瞰"],["film2","des voeux road","德辅道中 · 叮叮车"],["film2","the peak","山顶看维港"],["film2","dusk skyline","蓝调时刻"],["film1","night skyline","夜色维港"],["show1","symphony ignition","灯光秀 · 点亮"],["film2","show harbour","灯光秀 · 维港"],["film2","show finale","灯光秀 · 终章"]];function L3(){return P3.map(([s,e,t,n=1])=>{const i=I3[s].shots.find(o=>o.name===e);if(!i)throw new Error(`tour: no shot "${e}" in ${s}`);const r=structuredClone(i);return r.duration=i.duration/n,r.events=(i.events||[]).map(o=>({...o,t:o.t/n})),{shot:r,title:t}})}function D3({night:s,lightShow:e,onShot:t,onEnd:n}){const i=L3(),r=new eu(new Lt);r.fromJSON({version:1,shots:i.map(m=>m.shot)});const o=new I,a=new I,l=new I,c={pos:[0,0,0],quat:[0,0,0,1],fov:60};let h=0,u=0,f=[];const d={active:!1,count:i.length,get index(){return h},start(m=0){d.active=!0,p(m)},stop(){d.active=!1},step(m){if(!d.active)return null;u+=m;let g=r.shots[h];for(;u>=g.duration;){if(u-=g.duration,h+1>=r.shots.length)return d.active=!1,n==null||n(),null;p(h+1,u),g=r.shots[h]}const v=r.sample(g,u/g.duration);return v.pos.toArray(c.pos),v.quat.toArray(c.quat),c.fov=v.fov,l.copy(v.pos),x(u),c}};function p(m,g=0){h=m,u=g;const v=r.shots[m];s(v.night?1:0),e.reset();for(const y of e.orbs||[])y.live=!1,y.mesh.visible=!1;f=(v.events||[]).map(y=>({...y,done:!1}));for(const y of f)y.t>=0||(y.done=!0,y.burst?e.burst(y.burst[0],y.burst[1],-y.t):y.drones&&e.startDrones(y.drones,Be.uTime.value+y.t));l.fromArray(v.keys[0].pos),t==null||t(m,i.length,i[m].title)}function x(m){for(const g of f)g.done||g.t>m||(g.done=!0,g.burst?e.burst(g.burst[0],g.burst[1]):g.drones?e.startDrones(g.drones):g.fire&&(o.copy(g.from?o.fromArray(g.from):l),Array.isArray(g.fire)?a.fromArray(g.fire).sub(o).normalize():a.set(0,0,-1).applyQuaternion(new vt().fromArray(c.quat)),e.fire(o,a)))}return d}const et=s=>document.getElementById(s),Js=et("scene"),Ka=et("overlay"),yv=et("overlay-title"),Ni=et("overlay-text"),qt=new Xg({canvas:Js,antialias:!1,powerPreference:"high-performance"}),_v=Math.min(window.devicePixelRatio||1,2);qt.setPixelRatio(_v);qt.setSize(window.innerWidth,window.innerHeight);H2(qt);const hn=new Dh,Xe=new Lt(70,window.innerWidth/window.innerHeight,.4,2e4),Dn=_3(qt,hn,Xe),Za=new tt(new ds(1,32,16),j2());Za.scale.setScalar(9e3);Za.renderOrder=-100;Za.frustumCulled=!1;hn.add(Za);let ti=null,oe=null,Ft=null,ps=0,dh=null,Wt=null,tu=!1,Vi=null,qr=null,sa=null,Mv=null,ra=null;const hc=[];let ks=null;const uc=[],$o=[],Or={x:0,y:0,z:0,h:0,v:0},fc={x:0,y:0,z:0},dc={x:0,y:0,z:0},Sn=new _E;let Um=0,fi=null;const gf=new I;function Wd(){if(!(!fi||!oe.active)&&fi.fire(Xe.position,Xe.getWorldDirection(gf))&&(ps=1,Sn.fire(),!fi.formation)){const s=Math.atan2(gf.x,-gf.z),e=1100,t=[Xe.position.x+Math.sin(s)*e,Math.max(520,Xe.position.y+260),Xe.position.z-Math.cos(s)*e];fi.startDrones({centre:t,yaw:s*180/Math.PI,from:[t[0],t[2]]},Be.uTime.value+5)}}let Qn=null,wv=[];const Fm=[];let Qr=null;const ni=[],bv=[];function Sv(){const s=oe.pos,e=s.y-1.7;let t=null,n=4.6*4.6;for(const i of ni){const r=(i.x-s.x)**2+(i.z-s.z)**2;r<n&&Math.abs(i.y-e)<2.5&&(n=r,t=i)}if(e<2.5)for(const i of Qn.parkedNear(s.x,s.z,4.6,bv)){const r=(i.x-s.x)**2+(i.z-s.z)**2;r<n&&(n=r,t=i)}return t}function Av(){if(oe.mode!=="walk")return;let s=Sv();s&&(s instanceof Vf||(Qn.removeParked(s),s=new Vf(s.type,s.tint,s.x,s.z,s.h),ni.push(s)),oe.enter(s))}const ph=[];function xf(s,e,t,n){const i=e*.26,r=Math.sin(s.h),o=Math.cos(s.h),a=s.y||0;ph.push({x:s.x+r*i,y:a,z:s.z-o*i,r:t,...n},{x:s.x-r*i,y:a,z:s.z+o*i,r:t,...n})}function N3(s){ph.length=0;for(const e of Qr.cars)(e.x-s.x)**2+(e.z-s.z)**2<900&&xf(e,e.half*2,e.half>3?1.4:1.1,{car:e});for(const e of Qn.parkedNear(s.x,s.z,14,bv))xf(e,4.6,1.1,{parked:e});for(const e of ni)e!==s&&(e.x-s.x)**2+(e.z-s.z)**2<400&&xf(e,e.len,1.1,{loose:e});return ph}function U3(){for(const s of ph){if(!s.shove)continue;let e=s.loose;s.parked&&!s.parked.gone&&(Qn.removeParked(s.parked),e=new Vf(s.parked.type,s.parked.tint,s.parked.x,s.parked.z,s.parked.h),ni.push(e)),e&&(e.vx+=s.shove.vx,e.vz+=s.shove.vz)}for(;ni.length>80;)ni.splice(ni[0]===oe.vehicle?1:0,1)}const F3={f:0,r:0,handbrake:!0,boost:!1},Gi=new ie;function fo(){ti&&(ti.lights.material.uniforms.uScale.value=qt.getDrawingBufferSize(Gi).y*Dn.scale/(2*Math.tan(Xe.fov*Math.PI/360)))}function Tv(){Vi&&Vi.busy||(qt.setSize(window.innerWidth,window.innerHeight),Xe.aspect=window.innerWidth/window.innerHeight,Xe.updateProjectionMatrix(),qt.getDrawingBufferSize(Gi),Dn.setSize(Gi.x,Gi.y,Math.round(Fi.steps[Fi.step][1]*Fi.cap()*100)/100),fo())}window.addEventListener("resize",Tv);function z3(s,e){const t=Xe.fov;return qt.setPixelRatio(1),qt.setSize(s,e,!1),Xe.aspect=s/e,Xe.updateProjectionMatrix(),Dn.samples=4,Dn.setSize(s,e,1),fo(),()=>{qt.setPixelRatio(_v),Xe.fov=t,qt.setSize(window.innerWidth,window.innerHeight),Xe.aspect=window.innerWidth/window.innerHeight,Xe.updateProjectionMatrix(),qt.getDrawingBufferSize(Gi),Dn.samples=Fi.steps[Fi.step][0],Dn.setSize(Gi.x,Gi.y,Math.round(Fi.steps[Fi.step][1]*Fi.cap()*100)/100),fo()}}const nu=()=>document.pointerLockElement===Js;function iu(){var s,e,t;if(oe){oe.active=!0,Sn.unlock(),Ka.classList.add("hidden"),document.body.classList.remove("menu");try{(t=(e=(s=Js.requestPointerLock)==null?void 0:s.call(Js))==null?void 0:e.catch)==null||t.call(e,()=>et("mouse-hint").textContent="按住拖动转向")}catch{et("mouse-hint").textContent="按住拖动转向"}}}Js.addEventListener("click",()=>{oe&&!nu()&&!(Wt!=null&&Wt.active)&&Ka.classList.contains("hidden")&&iu()});const O3=matchMedia("(pointer: coarse)").matches&&!matchMedia("(pointer: fine)").matches;function Xd(s,e){yv.textContent=s,Ni.textContent=e,et("menu").hidden=!1,Ka.classList.remove("hidden"),document.body.classList.add("menu")}function k3(){Xe.fov=70,Xe.updateProjectionMatrix(),fo()}let zm=0;function B3(){var s;!oe||!Wt||(Sn.unlock(),oe.active=!1,oe.keys.clear(),(s=document.exitPointerLock)==null||s.call(document),Ka.classList.add("hidden"),document.body.classList.remove("menu"),document.body.classList.add("touring"),et("tour-bar").hidden=!1,Wt.start(0))}function Ev(){Wt.stop(),k3(),document.body.classList.remove("touring"),et("tour-bar").hidden=!0}function qd(s){Ev(),Xd("香港漫游",s?"影片镜头放完了。再看一遍，或者自己去逛。":"已退出影片镜头。"),et("btn-tour").textContent="▶ 再飞一遍"}function V3(){if(!(Wt!=null&&Wt.active))return;const s=Xe.getWorldDirection(new I);Ev(),oe.mode==="drive"&&oe.exit(),oe.mode==="walk"&&oe.toggleMode(),oe.pos.copy(Xe.position),oe.vel.set(0,0,0),oe.yaw=Math.atan2(s.x,-s.z),oe.pitch=Math.asin(Math.max(-1,Math.min(1,s.y))),iu()}function G3(){const s=et("film-video");s.src||(s.poster=Bi+"film/poster.jpg",s.src=Bi+"film/hongkong-free-roam.mp4"),tu=!0,et("film").hidden=!1,s.play().catch(()=>{})}function Yd(){et("film-video").pause(),et("film").hidden=!0,tu=!1,Cv.getDelta()}et("btn-tour").addEventListener("click",B3);et("btn-roam").addEventListener("click",()=>iu());et("btn-film").addEventListener("click",G3);et("film-close").addEventListener("click",Yd);et("film").addEventListener("click",s=>{s.target===et("film")&&Yd()});et("tour-exit").addEventListener("click",()=>qd(!1));et("tour-take").addEventListener("click",V3);O3&&(et("btn-roam").hidden=!0,et("tour-take").hidden=!0,et("menu-note").textContent="影片镜头和 Blender 渲染成片用的是同一套相机路径，这里由浏览器实时画出来。自由漫游要用键盘和鼠标，请在电脑上打开。");document.addEventListener("pointerlockchange",()=>{oe&&!nu()&&oe.active&&(Xd("已暂停","继续漫游，或者换成影片镜头。"),et("btn-roam").textContent="继续漫游",oe.active=!1,oe.keys.clear())});let $d=!1;Js.addEventListener("mousedown",()=>{$d=!0,nu()&&Wd()});window.addEventListener("mouseup",()=>$d=!1);window.addEventListener("mousemove",s=>{oe&&(nu()||$d&&oe.active)&&oe.look(s.movementX,s.movementY)});window.addEventListener("keydown",s=>{if(tu){s.code==="Escape"&&Yd();return}if(Wt!=null&&Wt.active){s.code==="Escape"&&qd(!1);return}if(!(!oe||s.metaKey||s.ctrlKey||s.altKey)){if(Vi.busy){s.code==="Escape"&&Vi.cancel(),s.preventDefault();return}if(!dh.handleKey(s)&&(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(s.code)&&s.preventDefault(),!s.repeat&&(oe.keys.add(s.code),!!oe.active))){if(s.code==="KeyF")return qr.openSearch();if(s.code==="KeyG"&&Wd(),s.code==="KeyM"&&Sn.setMuted(!Sn.muted),s.code==="KeyC"&&oe.mode==="walk"&&(oe.thirdPerson=!oe.thirdPerson),s.code==="KeyV"&&oe.toggleMode(),s.code==="KeyE"){const e=oe.mode;e==="walk"?Av():e==="drive"&&oe.speed<3&&oe.exit(),oe.mode!==e&&Sn.door()}s.code==="KeyT"&&(ps=ps?0:1),s.code==="KeyH"&&document.body.classList.toggle("no-hud")}}});window.addEventListener("keyup",s=>oe==null?void 0:oe.keys.delete(s.code));window.addEventListener("blur",()=>oe==null?void 0:oe.keys.clear());const Om=et("prompt"),H3={row:et("row-dest"),text:et("s-dest")},kr={mode:et("s-mode"),pos:et("s-pos"),alt:et("s-alt"),speed:et("s-speed"),place:et("s-place"),fps:et("s-fps")};function W3(s,e){let t=null,n=150*150;for(const i of Ft.places){const r=(i.x-s)**2+(i.z-e)**2;r<n&&(n=r,t=i)}return t}function X3(s){const e=Ft.meta,t=e.lat0-oe.pos.z/e.mz,n=e.lon0+oe.pos.x/e.mx;kr.mode.textContent=oe.mode==="drive"?"驾驶":oe.mode==="fly"?"飞行":oe.onGround?"步行":"下落中";const i=oe.mode==="walk"&&oe.active&&Sv()?"按 E 上车":oe.mode==="drive"&&oe.speed<3?"按 E 下车":"";Om.textContent=i,Om.classList.toggle("show",!!i),kr.pos.textContent=`${t.toFixed(5)}°N  ${Math.abs(n).toFixed(5)}°${n<0?"W":"E"}`,kr.alt.textContent=`${oe.mode==="drive"?0:Math.max(0,oe.pos.y-(oe.mode==="walk"?1.7:0)).toFixed(0)} m`,kr.speed.textContent=`${(oe.speed*3.6).toFixed(0)} km/h`;const r=W3(oe.pos.x,oe.pos.z);kr.place.textContent=r?r.n:"—",kr.fps.textContent=`${s.toFixed(0)} fps`+(Dn.scale<.995?` · 画面 ${(Dn.scale*100).toFixed(0)}%`:"")}const Cv=new Ud;let Vn=0,vf=0,yf=0,pc=0,km=60;const Ko=new I,q3=new I;function Bm(s){return s===void 0?ps:(Vn=ps=s?1:0,Fx(Vn),ti&&(ti.lights.visible=Vn>.02),Vn)}const Fi={steps:[[4,1],[2,1],[2,.88],[2,.78],[2,.69],[2,.61],[2,.54],[2,.48]],step:0,times:[],calm:0,patience:4,tried:-1,wait:0,cap:()=>Math.min(1,Math.sqrt(32e5/Math.max(1,qt.getDrawingBufferSize(Gi).x*Gi.y))),apply(){const[s,e]=this.steps[this.step];Dn.samples=s,Dn.scale=Math.round(e*this.cap()*100)/100,fo(),this.times.length=0,this.wait=4},frame(s){if(this.wait>0)return this.wait--;if(this.times.push(s),this.times.length<30)return;const e=this.times.slice().sort((i,r)=>i-r),t=e[15];this.times.length=0;const n=t*30/1e3;t>21.5&&this.step<this.steps.length-1?(this.tried===this.step&&(this.patience=Math.min(this.patience*2,60)),this.step=Math.min(this.step+(t>30?2:1),this.steps.length-1),this.tried=-1,this.calm=0,this.apply()):t<17.6?(this.calm+=n,this.calm>2&&(this.tried=-1),this.calm>this.patience&&this.step>0&&(this.step--,this.tried=this.step,this.calm=0,this.apply())):this.calm=0}};function Rv(){requestAnimationFrame(Rv);const s=Cv.getDelta(),e=Math.min(s,.05);Vi&&Vi.busy||tu||(ti&&s<.25&&!document.hidden&&Fi.frame(s*1e3),Iv(e,Wt!=null&&Wt.active&&Wt.step(e)||void 0),Dn.render())}function Iv(s,e,t=!1){if(Be.uTime.value+=s,Vn!==ps){Vn+=Math.sign(ps-Vn)*s/1.6,Vn=Math.max(0,Math.min(1,Vn));const n=Vn*Vn*(3-2*Vn);Fx(n),ti&&(ti.lights.visible=n>.02)}if(oe){oe.update(s);let n=null;if(e){Xe.position.fromArray(e.pos),Xe.quaternion.fromArray(e.quat),Xe.fov!==e.fov&&(Xe.fov=e.fov,Xe.updateProjectionMatrix(),fo()),Xe.updateMatrixWorld(),Xe.getWorldDirection(Ko);const r=Math.min(Ko.y<-.02?Xe.position.y/-Ko.y:1/0,450+Xe.position.y);n=q3.set(Xe.position.x+Ko.x*r,Xe.position.y,Xe.position.z+Ko.z*r)}else dh.update(s)&&(n=Xe.position);Za.position.copy(Xe.position);const i=oe.vehicle;i&&U3();for(const r of ni)r!==i&&(r.vx||r.vz)&&(r.update(s,F3,oe.colliders,[],Ft.meta.bounds,oe.surfaces),Math.abs(r.vx)+Math.abs(r.vz)<.05&&(r.vx=r.vz=0));uc.length=0;for(const r of Qr.cars)uc.push(r);i&&(Or.x=i.x,Or.y=i.y,Or.z=i.z,Or.h=i.h,Or.v=Math.abs(i.speed),uc.push(Or)),dc.x=n?n.x:i?i.x:oe.pos.x,dc.z=n?n.z:i?i.z:oe.pos.z,dc.y=n?n.y:i?i.y:oe.mode==="fly"?oe.pos.y:oe.pos.y-1.7,ks.update(s,dc,uc),$o.length=0;for(const r of ni)$o.push(r);oe.mode==="walk"&&(fc.x=oe.pos.x,fc.y=oe.pos.y-1.7,fc.z=oe.pos.z,$o.push(fc));for(const r of ks.people)r.crossing&&$o.push(r);if(Qr.update(s,n||(i?{x:i.x,y:0,z:i.z}:oe.pos),$o),i&&Math.abs(i.speed)>3){const r=Math.sin(i.h),o=Math.cos(i.h),a=(i.radius+.35)**2;for(const l of ks.people){if(l.state==="down"||Math.abs(l.y-i.y)>2)continue;const c=l.x-i.x,h=l.z-i.z;if(c*c+h*h>25)continue;const u=i.len*.27;((c-r*u)**2+(h+o*u)**2<a||(c+r*u)**2+(h-o*u)**2<a)&&(ks.knock(l,i.vx,i.vz),Sn.impact(4))}}t||Qn.updateParked(Xe.position),iA(Be.uTime.value,wv,Fm),Qn.drawDynamic(Qr.cars.concat(ni,Fm),Xe.position,Be.uNight.value),t||(qr.update(s,i||oe.pos,i?oe.camH+oe.orbit:oe.yaw,oe.mode==="fly"?oe.pos.y:0,!!i,H3),sa.update(Xe.position)),fi.update(s,Xe.position),hc.length=0,oe.visibleFigure&&hc.push(oe.visibleFigure);for(const r of ks.people)hc.push(r);ra.draw(hc,s,Xe.position),i&&i.impact>1.5&&Be.uTime.value-Um>.18&&(Um=Be.uTime.value,Sn.impact(i.impact)),t||(Sn.update(s,{mode:oe.mode,speed:oe.speed,altitude:i?i.y:oe.mode==="fly"?oe.pos.y:Math.max(0,oe.pos.y-1.7),onGround:oe.onGround,throttle:i&&oe.active?(oe.key("KeyW")||oe.key("ArrowUp")?1:0)-(oe.key("KeyS")||oe.key("ArrowDown")?1:0):0,boost:oe.active&&(oe.key("ShiftLeft")||oe.key("ShiftRight")),handbrake:!!i&&oe.active&&oe.key("Space"),slip:i?Math.abs(i.vx*Math.cos(i.h)+i.vz*Math.sin(i.h)):0,night:Be.uNight.value}),Mv.update(n||oe.vehicle||oe.pos,n?n.y:oe.mode==="fly"?oe.pos.y:0,Be.uNight.value)),yf++,pc+=s,vf+=s,pc>=.5&&(km=yf/pc,yf=0,pc=0),vf>=.2&&(vf=0,X3(km))}}async function Y3(){Ni.textContent="下载城市数据…";const s=await fetch(Bi+"city.json");if(!s.ok)throw new Error(`city.json: HTTP ${s.status}（先运行 npm run data 生成数据）`);Ft=await s.json(),et("area").textContent=Ft.meta.name,Ni.textContent="安放地标…";const e=await J2(Bi);V2(e);const t=OE(hn,Ft,await FE());ti=await CA(Ft,hn,p=>Ni.textContent=p,t,e);{const p=[],x=ti.lights.geometry.attributes.position,m=(g,v)=>Math.abs(Math.sin(g*127.1+v*311.7)*43758.5453)%1;for(let g=0;g<x.count;g++){const v=m(g,1)<.25;x.getY(g)-e.H(x.getX(g),x.getZ(g))<6?p.push(x.getX(g),x.getZ(g),7,1.1,.86,.56):p.push(x.getX(g),x.getZ(g),13,...v?[1.25,1.3,1.28]:[1.55,1.18,.76])}W2(qt,Ft.meta.bounds,p)}const n=JE(hn,Ft,e);Ni.textContent="种树…",sa=new QT(hn,Ft.trees,e.H);const i=await sa.loadModels();sa.build(),Ni.textContent="计算碰撞…",await new Promise(p=>setTimeout(p));const r=new RA(Ft.buildings);Ni.textContent="布置屋顶…",await new Promise(p=>setTimeout(p));const o=mE(hn,Ft.buildings,r,t);try{const p=await fetch(Bi+"far.json");if(p.ok){const x=MA((await p.json()).buildings,kx());x.name="Far skyline",x.frustumCulled=!1,hn.add(x)}}catch{}Ni.textContent="停车、发车…",await new Promise(p=>setTimeout(p));const a=new DT(Ft.roads);Qn=new IT(hn);const l=await Qn.loadModels();wv=l,Qn.buildParked(PT(a,l)),Qr=new zT(a,l),Mv=new eE(qt,hn),ra=new TE(hn);const c=await ra.loadModels();ks=new RE(Ft.roads,{count:220,radius:170,kinds:ra.kinds}),fi=new uE(hn,r),fi.onBurst=(p,x)=>Sn.burst(Math.hypot(p-Xe.position.x,x-Xe.position.z)),qr=new HT(Ft,a,hn),qr.onOpen=()=>{var p;oe.active=!1,oe.keys.clear(),(p=document.exitPointerLock)==null||p.call(document)},qr.onClose=iu;const h=new FA(Xe,r,Ft.meta.spawn,Ft.meta.bounds);h.solids=N3,h.surfaces=new gE(Ft.roads),h.surfaces.ground=e.H,h.ground=e.H,h.update(0);const u=new eu(Xe);Vi=d3({renderer:qt,scene:hn,camera:Xe,tick:Iv,viewport:z3,night:Bm,lightShow:fi,post:Dn});const f=async(p,x,m)=>{const g=Sn.muted,v=h.active;Sn.setMuted(!0),h.active=!1,h.keys.clear();try{return await Vi.record(p,x,m)}finally{Sn.setMuted(g),h.active=v}};dh=u3({director:u,camera:Xe,player:h,extras:[["KeyZ","Z","录制当前镜头成视频",()=>f(u.toJSON(),u.current).catch(p=>console.error(p))]]}),oe=h,Wt=D3({night:Bm,lightShow:fi,onShot:(p,x,m)=>{et("tour-title").textContent=m,et("tour-count").textContent=`影片镜头 ${p+1} / ${x}`;const g=et("tour-caption");g.classList.remove("show"),g.offsetWidth,g.classList.add("show"),clearTimeout(zm),zm=setTimeout(()=>g.classList.remove("show"),2600)},onEnd:()=>qd(!0)}),Tv();const d=ti.stats;et("counts").textContent=`${d.buildings.toLocaleString()} 栋楼 · ${d.roads.toLocaleString()} 段路 · ${d.trees.toLocaleString()} 棵树 · ${Qn.parkedCount.toLocaleString()} 辆停着的车`,Ka.classList.add("ready"),Xd("香港漫游",`${Ft.meta.name} · 城市加载好了，选一种方式进入。`),window.__game={tour:Wt,THREE:O2,renderer:qt,scene:hn,camera:Xe,player:oe,env:Be,world:ti,city:Ft,cars:Qn,traffic:Qr,graph:a,nav:qr,trees:sa,roofs:o,audio:Sn,people:ra,peds:ks,characters:c,landmarks:t,bridges:n,lightShow:fi,fireLight:Wd,loose:ni,directorUI:dh,director:u,recorder:Vi,record:f,post:Dn,models:l,treeModels:i,enterCar:Av,setNight:p=>ps=p?1:0}}Rv();Y3().catch(s=>{console.error(s),yv.textContent="加载失败",Ni.textContent=String(s.message||s)});
