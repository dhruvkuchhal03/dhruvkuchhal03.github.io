/*!
three.js
The MIT License

Copyright © 2010-2026 three.js authors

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
import{t as ri}from"./index-CBlroEhW.js";var _d=1e3,ef=1001,ff=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,j=1033,M=33776,N=33777,P=33778,te=33779,F=35840,I=35841,ne=35842,L=35843,re=36196,R=37492,ie=37496,ae=37488,oe=37489,se=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,z=37816,_e=37817,et=37818,tt=37819,nt=37820,rt=37821,it=36492,at=36494,ot=36495,st=36283,ct=36284,lt=36285,ut=36286,dt=2300,ft=2301,pt=2302,B=2303,mt=2400,ht=2401,gt=2402,V=3200,_t=`srgb`,en=`srgb-linear`,H=`linear`,U=`srgb`,tn=7680,nn=35044,rn=`300 es`,an=2e3;function on(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var sn={};function cn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ln(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=ln(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=ln(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function un(...e){let t=e.join(` `);t in sn||(sn[t]=!0,W(...e))}var dn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},K=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),pn=Math.PI/180,mn=180/Math.PI;function hn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(K[e&255]+K[e>>8&255]+K[e>>16&255]+K[e>>24&255]+`-`+K[t&255]+K[t>>8&255]+`-`+K[t>>16&15|64]+K[t>>24&255]+`-`+K[n&63|128]+K[n>>8&255]+`-`+K[n>>16&255]+K[n>>24&255]+K[r&255]+K[r>>8&255]+K[r>>16&255]+K[r>>24&255]).toLowerCase()}function q(e,t,n){return Math.max(t,Math.min(n,e))}function gn(e,t,n){return(1-n)*e+n*t}function _n(e){return 2**Math.floor(Math.log2(e))}function er(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var J=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=q(this.x,e.x,t.x),this.y=q(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=q(this.x,e,t),this.y=q(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(q(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(q(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=q(this.x,e.x,t.x),this.y=q(this.y,e.y,t.y),this.z=q(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=q(this.x,e,t),this.y=q(this.y,e,t),this.z=q(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nr.copy(this).projectOnVector(e),this.sub(nr)}reflect(e){return this.sub(nr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(q(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nr=new Y,rr=new tr,X=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return un(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ir.makeScale(e,t)),this}rotate(e){return un(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ir.makeRotation(-e)),this}translate(e,t){return un(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ir.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ir=new X,ar=new X().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),or=new X().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Z=function(){let e={enabled:!0,workingColorSpace:en,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=sr(e.r),e.g=sr(e.g),e.b=sr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=cr(e.r),e.g=cr(e.g),e.b=cr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?H:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[en]:{primaries:t,whitePoint:r,transfer:H,toXYZ:ar,fromXYZ:or,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:t,whitePoint:r,transfer:U,toXYZ:ar,fromXYZ:or,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),e}();function sr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function cr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var lr,ur=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=on(`canvas`)),lr.width=e.width,lr.height=e.height;let t=lr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=on(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=sr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(sr(t[e]/255)*255):t[e]=sr(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},dr=0,fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dr++}),this.uuid=hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(pr(r[t].image)):e.push(pr(r[t]))}else e=pr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function pr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ur.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var mr=0,hr=new Y,gr=class e extends fn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ef,i=ef,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mr++}),this.uuid=hn(),this.name=``,this.source=new fr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new X,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hr).x}get height(){return this.source.getSize(hr).y}get depth(){return this.source.getSize(hr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _d:e.x-=Math.floor(e.x);break;case ef:e.x=e.x<0?0:1;break;case ff:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case _d:e.y-=Math.floor(e.y);break;case ef:e.y=e.y<0?0:1;break;case ff:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gr.DEFAULT_IMAGE=null,gr.DEFAULT_MAPPING=300,gr.DEFAULT_ANISOTROPY=1;var _r=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=q(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=q(this.x,e.x,t.x),this.y=q(this.y,e.y,t.y),this.z=q(this.z,e.z,t.z),this.w=q(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=q(this.x,e,t),this.y=q(this.y,e,t),this.z=q(this.z,e,t),this.w=q(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ei=class extends fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _r(0,0,e,t),this.scissorTest=!1,this.viewport=new _r(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new gr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ti=class extends ei{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ni=class extends gr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=ef,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends gr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=ef,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ii=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ai.setFromMatrixColumn(e,0).length(),i=1/ai.setFromMatrixColumn(e,1).length(),a=1/ai.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(si,e,ci)}lookAt(e,t,n){let r=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),li.crossVectors(n,di),li.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),li.crossVectors(n,di)),li.normalize(),ui.crossVectors(di,li),r[0]=li.x,r[4]=ui.x,r[8]=di.x,r[1]=li.y,r[5]=ui.y,r[9]=di.y,r[2]=li.z,r[6]=ui.z,r[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],j=r[14],M=r[3],N=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*O+c*M,i[4]=a*S+o*E+s*k+c*N,i[8]=a*C+o*D+s*A+c*P,i[12]=a*w+o*ee+s*j+c*te,i[1]=l*x+u*T+d*O+f*M,i[5]=l*S+u*E+d*k+f*N,i[9]=l*C+u*D+d*A+f*P,i[13]=l*w+u*ee+d*j+f*te,i[2]=p*x+m*T+h*O+g*M,i[6]=p*S+m*E+h*k+g*N,i[10]=p*C+m*D+h*A+g*P,i[14]=p*w+m*ee+h*j+g*te,i[3]=_*x+v*T+y*O+b*M,i[7]=_*S+v*E+y*k+b*N,i[11]=_*C+v*D+y*A+b*P,i[15]=_*w+v*ee+y*j+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ai.set(r[0],r[1],r[2]).length(),o=ai.set(r[4],r[5],r[6]).length(),s=ai.set(r[8],r[9],r[10]).length();i<0&&(a=-a),oi.copy(this);let c=1/a,l=1/o,u=1/s;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=l,oi.elements[5]*=l,oi.elements[6]*=l,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,t.setFromRotationMatrix(oi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=an,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=an,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ai=new Y,oi=new ii,si=new Y(0,0,0),ci=new Y(1,1,1),li=new Y,ui=new Y,di=new Y,fi=new ii,pi=new tr,mi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(q(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-q(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(q(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-q(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(q(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-q(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pi.setFromEuler(this),this.setFromQuaternion(pi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER=`XYZ`;var hi=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},gi=0,_i=new Y,ea=new tr,ta=new ii,na=new Y,ra=new Y,ia=new Y,aa=new tr,oa=new Y(1,0,0),sa=new Y(0,1,0),ca=new Y(0,0,1),la={type:`added`},ua={type:`removed`},da={type:`childadded`,child:null},fa={type:`childremoved`,child:null},pa=!0,ma=!0,ha=class e extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gi++}),this.uuid=hn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Y,n=new mi,r=new tr,i=new Y(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ii},normalMatrix:{value:new X}}),this.matrix=new ii,this.matrixWorld=new ii,this.matrixAutoUpdate=pa,this.matrixWorldAutoUpdate=ma,this.matrixWorldNeedsUpdate=!1,this.layers=new hi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ea.setFromAxisAngle(e,t),this.quaternion.multiply(ea),this}rotateOnWorldAxis(e,t){return ea.setFromAxisAngle(e,t),this.quaternion.premultiply(ea),this}rotateX(e){return this.rotateOnAxis(oa,e)}rotateY(e){return this.rotateOnAxis(sa,e)}rotateZ(e){return this.rotateOnAxis(ca,e)}translateOnAxis(e,t){return _i.copy(e).applyQuaternion(this.quaternion),this.position.add(_i.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oa,e)}translateY(e){return this.translateOnAxis(sa,e)}translateZ(e){return this.translateOnAxis(ca,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ta.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?na.copy(e):na.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ta.lookAt(ra,na,this.up):ta.lookAt(na,ra,this.up),this.quaternion.setFromRotationMatrix(ta),r&&(ta.extractRotation(r.matrixWorld),ea.setFromRotationMatrix(ta),this.quaternion.premultiply(ea.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?G(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(la),da.child=e,this.dispatchEvent(da),da.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ua),fa.child=e,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ta.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ta.multiply(e.parent.matrixWorld)),e.applyMatrix4(ta),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(la),da.child=e,this.dispatchEvent(da),da.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,ia),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,aa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return un(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),pa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){un(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),pa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return un(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ma}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){un(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ma=e}};ha.DEFAULT_UP=new Y(0,1,0);var ga=class extends ha{constructor(){super(),this.isGroup=!0,this.type=`Group`}},_a={type:`move`},eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ga,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ga,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ga,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_a)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ga;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},to={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},no={h:0,s:0,l:0},ro={h:0,s:0,l:0};function io(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ao=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Z.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Z.workingColorSpace){return this.r=e,this.g=t,this.b=n,Z.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Z.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=q(t,0,1),n=q(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=io(i,r,e+1/3),this.g=io(i,r,e),this.b=io(i,r,e-1/3)}return Z.colorSpaceToWorking(this,r),this}setStyle(e,t=_t){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=to[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return Z.workingToColorSpace(oo.copy(this),e),Math.round(q(oo.r*255,0,255))*65536+Math.round(q(oo.g*255,0,255))*256+Math.round(q(oo.b*255,0,255))}getHexString(e=_t){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Z.workingColorSpace){Z.workingToColorSpace(oo.copy(this),t);let n=oo.r,r=oo.g,i=oo.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Z.workingColorSpace){return Z.workingToColorSpace(oo.copy(this),t),e.r=oo.r,e.g=oo.g,e.b=oo.b,e}getStyle(e=_t){Z.workingToColorSpace(oo.copy(this),e);let t=oo.r,n=oo.g,r=oo.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(no),this.setHSL(no.h+e,no.s+t,no.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(no),e.getHSL(ro),no.s===0&&(no.h=ro.h),ro.s===0&&(ro.h=no.h);let n=gn(no.h,ro.h,t),r=gn(no.s,ro.s,t),i=gn(no.l,ro.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oo=new ao;ao.NAMES=to;var so=class extends ha{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},co=new Y,lo=new Y,uo=new Y,fo=new Y,po=new Y,mo=new Y,ho=new Y,go=new Y,_o=new Y,es=new Y,ts=new _r,ns=new _r,rs=new _r,is=class e{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),co.subVectors(e,t),r.cross(co);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){co.subVectors(r,t),lo.subVectors(n,t),uo.subVectors(e,t);let a=co.dot(co),o=co.dot(lo),s=co.dot(uo),c=lo.dot(lo),l=lo.dot(uo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,fo)!==null&&fo.x>=0&&fo.y>=0&&fo.x+fo.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,fo)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,fo.x),s.addScaledVector(a,fo.y),s.addScaledVector(o,fo.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ts.setScalar(0),ns.setScalar(0),rs.setScalar(0),ts.fromBufferAttribute(e,t),ns.fromBufferAttribute(e,n),rs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ts,i.x),a.addScaledVector(ns,i.y),a.addScaledVector(rs,i.z),a}static isFrontFacing(e,t,n,r){return co.subVectors(n,t),lo.subVectors(e,t),co.cross(lo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return co.subVectors(this.c,this.b),lo.subVectors(this.a,this.b),co.cross(lo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;po.subVectors(r,n),mo.subVectors(i,n),go.subVectors(e,n);let s=po.dot(go),c=mo.dot(go);if(s<=0&&c<=0)return t.copy(n);_o.subVectors(e,r);let l=po.dot(_o),u=mo.dot(_o);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(po,a);es.subVectors(e,i);let f=po.dot(es),p=mo.dot(es);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(mo,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ho.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ho,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(po,a).addScaledVector(mo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},as=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ss.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ss.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ss.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ss):ss.fromBufferAttribute(r,t),ss.applyMatrix4(e.matrixWorld),this.expandByPoint(ss);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),cs.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),cs.copy(e.boundingBox)),cs.applyMatrix4(e.matrixWorld),this.union(cs)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ss),ss.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(hs),gs.subVectors(this.max,hs),ls.subVectors(e.a,hs),us.subVectors(e.b,hs),ds.subVectors(e.c,hs),!nc(tc,ls,us,ds,gs)))return!1;fs.subVectors(us,ls),ps.subVectors(ds,us),ms.subVectors(ls,ds);let t=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-ms.z,ms.y,fs.z,0,-fs.x,ps.z,0,-ps.x,ms.z,0,-ms.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-ms.y,ms.x,0];return nc(t,ls,us,ds,gs)?(_s.crossVectors(fs,ps),t=[_s.x,_s.y,_s.z],nc(t,ls,us,ds,gs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ss).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ss).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(os)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},os=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],ss=new Y,cs=new as,ls=new Y,us=new Y,ds=new Y,fs=new Y,ps=new Y,ms=new Y,hs=new Y,gs=new Y,_s=new Y,ec=new Y,tc=[1,0,0,0,1,0,0,0,1];function nc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ec.fromArray(e,a);let o=i.x*Math.abs(ec.x)+i.y*Math.abs(ec.y)+i.z*Math.abs(ec.z),s=t.dot(ec),c=n.dot(ec),l=r.dot(ec);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var rc=new Y,ic=new J,ac=0,oc=class extends fn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ac++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=nn,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:er(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXY(t,ic.x,ic.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.applyMatrix3(e),this.setXYZ(t,rc.x,rc.y,rc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.applyMatrix4(e),this.setXYZ(t,rc.x,rc.y,rc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.applyNormalMatrix(e),this.setXYZ(t,rc.x,rc.y,rc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.transformDirection(e),this.setXYZ(t,rc.x,rc.y,rc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=er(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=er(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},sc=class extends oc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},cc=class extends oc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},lc=class extends oc{constructor(e,t,n){super(new Float32Array(e),t,n)}},uc=new as,dc=new Y,fc=new Y,pc=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?uc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dc.subVectors(e,this.center);let t=dc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(dc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dc.copy(e.center).add(fc)),this.expandByPoint(dc.copy(e.center).sub(fc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mc=0,hc=new ii,gc=new ha,_c=new Y,el=new as,tl=new as,nl=new Y,rl=new Y,il=new Y,al=class e extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mc++}),this.uuid=hn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?cc:sc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new X().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hc.makeRotationFromQuaternion(e),this.applyMatrix4(hc),this}rotateX(e){return hc.makeRotationX(e),this.applyMatrix4(hc),this}rotateY(e){return hc.makeRotationY(e),this.applyMatrix4(hc),this}rotateZ(e){return hc.makeRotationZ(e),this.applyMatrix4(hc),this}translate(e,t,n){return hc.makeTranslation(e,t,n),this.applyMatrix4(hc),this}scale(e,t,n){return hc.makeScale(e,t,n),this.applyMatrix4(hc),this}lookAt(e){return gc.lookAt(e),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_c).negate(),this.translate(_c.x,_c.y,_c.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new lc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];el.setFromBufferAttribute(n),this.morphTargetsRelative?(rl.addVectors(this.boundingBox.min,el.min),il.addVectors(this.boundingBox.max,el.max),this.boundingBox.expandByPoint(rl),this.boundingBox.expandByPoint(il)):(this.boundingBox.expandByPoint(el.min),this.boundingBox.expandByPoint(el.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Y,1/0);else if(e){let n=this.boundingSphere.center;if(el.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];tl.setFromBufferAttribute(n),this.morphTargetsRelative?(rl.addVectors(el.min,tl.min),il.addVectors(el.max,tl.max),el.expandByPoint(rl),el.expandByPoint(il)):(el.expandByPoint(tl.min),el.expandByPoint(tl.max))}el.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)nl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(nl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)nl.fromBufferAttribute(a,t),o&&(_c.fromBufferAttribute(e,t),nl.add(_c)),r=Math.max(r,n.distanceToSquared(nl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new oc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Y,s[e]=new Y;let l=new Y,u=new Y,d=new Y,f=new J,p=new J,m=new J,h=new Y,g=new Y;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Y,b=new Y,x=new Y,S=new Y;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new oc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Y,i=new Y,a=new Y,o=new Y,s=new Y,c=new Y,l=new Y,u=new Y;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nl.fromBufferAttribute(e,t),nl.normalize(),e.setXYZ(t,nl.x,nl.y,nl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new oc(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ol=new Y,sl=new Y,cl=new X,ll=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ol.subVectors(n,t).cross(sl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ol),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cl.getNormalMatrix(e),r=this.coplanarPoint(ol).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ul=0,dl=class extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ul++}),this.uuid=hn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ao(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tn,this.stencilZFail=tn,this.stencilZPass=tn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ao().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ll().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new J().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new J().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},fl=new Y,pl=new Y,ml=new Y,hl=new Y,gl=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fl)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fl.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fl.copy(this.origin).addScaledVector(this.direction,t),fl.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){pl.copy(e).add(t).multiplyScalar(.5),ml.copy(t).sub(e).normalize(),hl.copy(this.origin).sub(pl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ml),o=hl.dot(this.direction),s=-hl.dot(ml),c=hl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(pl).addScaledVector(ml,d),f}intersectSphere(e,t){if(e.radius<0)return null;fl.subVectors(e.center,this.origin);let n=fl.dot(this.direction),r=fl.dot(fl)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fl)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,j,M;if(y>=b&&y>=x?(w=s,D=u,k=p,M=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,j=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,j=_)):b>=x?(w=c,D=d,k=m,M=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,j=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,j=v)):(w=l,D=f,k=h,M=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,j=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,j=g)),w===0)return null;let N=S/w,P=C/w,te=1/w,F=T-N*D,I=E-P*D,ne=ee-N*k,L=O-P*k,re=A-N*M,R=j-P*M,ie=re*L-R*ne,ae=F*R-I*re,oe=ne*I-L*F;if(r){if(ie<0||ae<0||oe<0)return null}else if((ie<0||ae<0||oe<0)&&(ie>0||ae>0||oe>0))return null;let se=ie+ae+oe;if(se===0)return null;let ce=te*(ie*D+ae*k+oe*M);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_l=class extends dl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new ao(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},eu=new ii,tu=new gl,nu=new pc,ru=new Y,iu=new Y,au=new Y,ou=new Y,su=new Y,cu=new Y,lu=new Y,uu=new J,du=new J,fu=new J,pu=new _r,mu=new _r,hu=new Y,gu=new Y,_u=class extends ha{constructor(e=new al,t=new _l){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){mu.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(pu.fromBufferAttribute(a[e],t),o?mu.addScaledVector(pu,r):mu.addScaledVector(pu.sub(n),r))}n.add(mu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nu.copy(n.boundingSphere),nu.applyMatrix4(i),tu.copy(e.ray).recast(e.near),nu.containsPoint(tu.origin)===!1&&(tu.intersectSphere(nu,ru)===null||tu.origin.distanceToSquared(ru)>(e.far-e.near)**2)||(eu.copy(i).invert(),tu.copy(e.ray).applyMatrix4(eu),(n.boundingBox===null||tu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,tu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ed(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ed(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ed(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ed(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ed(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,iu),e.getVertexAttribute(`position`,c,au),e.getVertexAttribute(`position`,l,ou);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;gu.copy(s),gu.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(gu);return c<n.near||c>n.far?null:{distance:c,point:gu.clone(),object:e}}(e,t,n,r,iu,au,ou,hu);if(u){let t=new Y;is.getBarycoord(hu,iu,au,ou,t),i&&(e.getVertexAttribute(`uv`,s,uu),e.getVertexAttribute(`uv`,c,du),e.getVertexAttribute(`uv`,l,fu),u.uv=new J().addScaledVector(uu,t.x).addScaledVector(du,t.y).addScaledVector(fu,t.z)),a&&(e.getVertexAttribute(`uv1`,s,uu),e.getVertexAttribute(`uv1`,c,du),e.getVertexAttribute(`uv1`,l,fu),u.uv1=new J().addScaledVector(uu,t.x).addScaledVector(du,t.y).addScaledVector(fu,t.z)),o&&(e.getVertexAttribute(`normal`,s,su),e.getVertexAttribute(`normal`,c,cu),e.getVertexAttribute(`normal`,l,lu),u.normal=new Y().addScaledVector(su,t.x).addScaledVector(cu,t.y).addScaledVector(lu,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new Y,materialIndex:0};is.getNormal(iu,au,ou,n.normal),u.face=n,u.barycoord=t}return u}var td=class extends gr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nd=new pc,rd=new J(.5,.5),id=new Y,ad=class{constructor(e=new ll,t=new ll,n=new ll,r=new ll,i=new ll,a=new ll){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=an,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nd)}intersectsSprite(e){return nd.center.set(0,0,0),nd.radius=.7071067811865476+rd.distanceTo(e.center),nd.applyMatrix4(e.matrixWorld),this.intersectsSphere(nd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(id.x=r.normal.x>0?e.max.x:e.min.x,id.y=r.normal.y>0?e.max.y:e.min.y,id.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(id)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},od=new ii,sd=class e{constructor(){this.coordinateSystem=an,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];od.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ad),n[e].setFromProjectionMatrix(od,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ad),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},cd=class extends gr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ld=class extends gr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ud=class extends gr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},dd=class extends ud{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fd=class extends gr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pd=class e extends al{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new lc(c,3)),this.setAttribute(`normal`,new lc(l,3)),this.setAttribute(`uv`,new lc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Y;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},md=class e extends al{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new Y,l=new J;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new lc(a,3)),this.setAttribute(`normal`,new lc(o,3)),this.setAttribute(`uv`,new lc(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hd=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){W(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new J:new Y);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Y,r=[],i=[],a=[],o=new Y,s=new ii;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new Y)}i[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(q(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(q(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},gd=class extends hd{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new J){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends gd{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var tf=new Y,nf=new Y,rf=new n,af=new n,of=new n,sf=class extends hd{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Y){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(nf.subVectors(n[0],n[1]).add(n[0]),s=nf);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(tf.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=tf),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),rf.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),af.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),of.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(rf.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),af.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),of.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(rf.calc(o),af.calc(o),of.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Y().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cf(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function lf(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function uf(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var df=class extends hd{constructor(e=new J,t=new J,n=new J,r=new J){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(uf(e,n.x,r.x,i.x,a.x),uf(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},r=class extends hd{constructor(e=new Y,t=new Y,n=new Y,r=new Y){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Y){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(uf(e,n.x,r.x,i.x,a.x),uf(e,n.y,r.y,i.y,a.y),uf(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pf=class extends hd{constructor(e=new J,t=new J){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new J){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mf=class extends hd{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new Y){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hf=class extends hd{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2;return t.set(lf(e,n.x,r.x,i.x),lf(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gf=class extends hd{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=this.v0,r=this.v1,i=this.v2;return t.set(lf(e,n.x,r.x,i.x),lf(e,n.y,r.y,i.y),lf(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_f=class extends hd{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new J){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(cf(a,o.x,s.x,c.x,l.x),cf(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new J().fromArray(n))}return this}},ep=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:sf,CubicBezierCurve:df,CubicBezierCurve3:r,EllipseCurve:gd,LineCurve:pf,LineCurve3:mf,QuadraticBezierCurve:hf,QuadraticBezierCurve3:gf,SplineCurve:_f}),tp=class extends hd{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ep[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ep[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},np=class extends tp{constructor(e){super(),this.type=`Path`,this.currentPoint=new J,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new pf(this.currentPoint.clone(),new J(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new hf(this.currentPoint.clone(),new J(e,t),new J(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new df(this.currentPoint.clone(),new J(e,t),new J(n,r),new J(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new _f([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new gd(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},rp=class extends np{constructor(e){super(e),this.uuid=hn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new np().fromJSON(n))}return this}};function ip(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ap(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ap(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(gp(o))}i.sort(fp);for(let e=0;e<i.length;e++)n=pp(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return sp(a,o,n,s,c,l,0),o}function ap(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=lm(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=lm(i/r|0,e[i],e[i+1],a);return a&&rm(a,a.next)&&(um(a),a=a.next),a}function op(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(rm(n,n.next)||nm(n.prev,n,n.next)===0)){if(um(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function sp(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=hp(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?lp(e,r,i,a):cp(e))t.push(c.i,e.i,l.i),um(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=up(op(e),t),sp(e,t,n,r,i,a,2)):o===2&&dp(e,t,n,r,i,a):sp(op(e),t,n,r,i,a,1);break}}}function cp(e){let t=e.prev,n=e.next;if(nm(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&em(r,o,i,s,a,c,p.x,p.y)&&nm(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function lp(e,t,n,r){let i=e.prev,a=e.next;if(nm(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=hp(f,p,t,n,r),_=hp(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&em(o,l,s,u,c,d,v.x,v.y)&&nm(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&em(o,l,s,u,c,d,y.x,y.y)&&nm(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&em(o,l,s,u,c,d,v.x,v.y)&&nm(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&em(o,l,s,u,c,d,y.x,y.y)&&nm(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function up(e,t){let n=e;do{let r=n.prev,i=n.next.next;!rm(r,i)&&im(r,n,n.next,i)&&sm(r,i)&&sm(i,r)&&(t.push(r.i,n.i,i.i),um(n),um(n.next),n=e=i),n=n.next}while(n!==e);return op(n)}function dp(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&tm(o,e)){let s=cm(o,e);o=op(o,o.next),s=op(s,s.next),sp(o,t,n,r,i,a,0),sp(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function fp(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function pp(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(rm(e,n))return n;do{if(rm(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&_p(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);sm(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&mp(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=cm(n,e);return op(r,r.next),op(n,n.next)}function mp(e,t){return nm(e.prev,e,t.prev)<0&&nm(t.next,e,e.next)<0}function hp(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function gp(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function _p(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function em(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&_p(e,t,n,r,i,a,o,s)}function tm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&im(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(sm(e,t)&&sm(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(nm(e.prev,e,t.prev)||nm(e,t.prev,t))||rm(e,t)&&nm(e.prev,e,e.next)>0&&nm(t.prev,t,t.next)>0)}function nm(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function rm(e,t){return e.x===t.x&&e.y===t.y}function im(e,t,n,r){let i=om(nm(e,t,n)),a=om(nm(e,t,r)),o=om(nm(n,r,e)),s=om(nm(n,r,t));return!!(i!==a&&o!==s||i===0&&am(e,n,t)||a===0&&am(e,r,t)||o===0&&am(n,e,r)||s===0&&am(n,t,r))}function am(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function om(e){return e>0?1:e<0?-1:0}function sm(e,t){return nm(e.prev,e,e.next)<0?nm(e,t,e.next)>=0&&nm(e,e.prev,t)>=0:nm(e,t,e.prev)<0||nm(e,e.next,t)<0}function cm(e,t){let n=dm(e.i,e.x,e.y),r=dm(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function lm(e,t,n,r){let i=dm(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function um(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function dm(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var fm=class{static triangulate(e,t,n=2){return ip(e,t,n)}},pm=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];mm(e),hm(n,e);let a=e.length;t.forEach(mm);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,hm(n,t[e]);let o=fm.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function mm(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function hm(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var gm=class e extends al{constructor(e=new rp([new J(.5,.5),new J(-.5,.5),new J(-.5,-.5),new J(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new lc(r,3)),this.setAttribute(`uv`,new lc(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?_m:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new Y,b=new Y,x=new Y}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;pm.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];pm.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function ee(e,t,n){return t||G(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let O=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new J(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new J(r/a,i/a)}let A=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),A[e]=k(D[e],D[n],D[r]);let j=[],M,N=A.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=k(t[e],t[r],t[i]);j.push(M),N=N.concat(M)}let P;if(p===0)P=pm.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=ee(D[t],A[t],a);ne(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=ee(n[e],M[e],a);ne(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=pm.triangulateShape(e,t)}let te=P.length,F=d+f;for(let e=0;e<O;e++){let t=l?ee(C[e],N[e],F):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ne(x.x,x.y,x.z)):ne(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<O;t++){let n=l?ee(C[t],N[t],F):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ne(x.x,x.y,x.z)):ne(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=ee(D[e],A[e],r);ne(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=j[e];for(let e=0,i=t.length;e<i;e++){let i=ee(t[e],M[e],r);_?ne(i.x,i.y+g[s-1].y,g[s-1].x+n):ne(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=O*e;for(let e=0;e<te;e++){let n=P[e];L(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=O*e;for(let e=0;e<te;e++){let n=P[e];L(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=P[e];L(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=P[e];L(t[0]+O*s,t[1]+O*s,t[2]+O*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;I(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];I(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function I(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=O*e,a=O*(e+1);re(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ne(e,t,n){a.push(e),a.push(t),a.push(n)}function L(e,t,i){R(e),R(t),R(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ie(o[0]),ie(o[1]),ie(o[2])}function re(e,t,i,a){R(e),R(t),R(a),R(t),R(i),R(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ie(s[0]),ie(s[1]),ie(s[3]),ie(s[1]),ie(s[2]),ie(s[3])}function R(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ie(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ep[i.type]().fromJSON(i)),new e(r,t.options)}},_m={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new J(a,o),new J(s,c),new J(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new J(o,1-c),new J(l,1-d),new J(f,1-m),new J(h,1-_)]:[new J(s,1-c),new J(u,1-d),new J(p,1-m),new J(g,1-_)]}},eh=class e extends al{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new lc(p,3)),this.setAttribute(`normal`,new lc(m,3)),this.setAttribute(`uv`,new lc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},th=class e extends al{constructor(e=new rp([new J(0,.5),new J(-.5,-.5),new J(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new lc(r,3)),this.setAttribute(`normal`,new lc(i,3)),this.setAttribute(`uv`,new lc(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;pm.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];pm.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=pm.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},nh=class e extends al{constructor(e=new gf(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Y,s=new Y,c=new J,l=new Y,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new lc(u,3)),this.setAttribute(`normal`,new lc(d,3)),this.setAttribute(`uv`,new lc(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ep[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function rh(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ah(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ah(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ih(e){let t={};for(let n=0;n<e.length;n++){let r=rh(e[n]);for(let e in r)t[e]=r[e]}return t}function ah(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function oh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Z.workingColorSpace}var sh={clone:rh,merge:ih},ch=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,uh=class extends dl{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ch,this.fragmentShader=lh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rh(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new ao().setHex(r.value);break;case`v2`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new _r().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new X().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ii().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dh=class extends uh{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},fh=class extends dl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=V,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ph=class extends dl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function hh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var gh=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},_h=class extends gh{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mt,endingEnd:mt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ht:i=e,o=2*t-n;break;case gt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ht:a=e,s=2*n-t;break;case gt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},eg=class extends gh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},tg=class extends gh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ng=class extends gh{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ag(n,t,g,y,r);i[p]=rg(x,o,_,b,m)}return i}};function rg(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ig(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ag(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=rg(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ig(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var og=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=mh(t,this.TimeBufferType),this.values=mh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mh(e.times,Array),values:mh(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),hh(e.settings)&&(n.settings={inTangents:mh(e.settings.inTangents,Array),outTangents:mh(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ng(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dt:t=this.InterpolantFactoryMethodDiscrete;break;case ft:t=this.InterpolantFactoryMethodLinear;break;case pt:t=this.InterpolantFactoryMethodSmooth;break;case B:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dt;case this.InterpolantFactoryMethodLinear:return ft;case this.InterpolantFactoryMethodSmooth:return pt;case this.InterpolantFactoryMethodBezier:return B}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;hh(this.settings)&&(sg(this.settings.inTangents,e),sg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;hh(this.settings)&&(cg(this.settings.inTangents,e),cg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,hh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function sg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function cg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}og.prototype.ValueTypeName=``,og.prototype.TimeBufferType=Float32Array,og.prototype.ValueBufferType=Float32Array,og.prototype.DefaultInterpolation=ft;var lg=class extends og{constructor(e,t,n){super(e,t,n)}};lg.prototype.ValueTypeName=`bool`,lg.prototype.ValueBufferType=Array,lg.prototype.DefaultInterpolation=dt,lg.prototype.InterpolantFactoryMethodLinear=void 0,lg.prototype.InterpolantFactoryMethodSmooth=void 0;var ug=class extends og{constructor(e,t,n,r){super(e,t,n,r)}};ug.prototype.ValueTypeName=`color`;var dg=class extends og{constructor(e,t,n,r){super(e,t,n,r)}};dg.prototype.ValueTypeName=`number`;var fg=class extends gh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)tr.slerpFlat(i,0,a,c-o,a,c,s);return i}},pg=class extends og{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new fg(this.times,this.values,this.getValueSize(),e)}};pg.prototype.ValueTypeName=`quaternion`,pg.prototype.InterpolantFactoryMethodSmooth=void 0;var mg=class extends og{constructor(e,t,n){super(e,t,n)}};mg.prototype.ValueTypeName=`string`,mg.prototype.ValueBufferType=Array,mg.prototype.DefaultInterpolation=dt,mg.prototype.InterpolantFactoryMethodLinear=void 0,mg.prototype.InterpolantFactoryMethodSmooth=void 0;var hg=class extends og{constructor(e,t,n,r){super(e,t,n,r)}};hg.prototype.ValueTypeName=`vector`;var gg=new Y,_g=new tr,e_=new Y,t_=class extends ha{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ii,this.projectionMatrix=new ii,this.projectionMatrixInverse=new ii,this.coordinateSystem=an,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gg,_g,e_),e_.x===1&&e_.y===1&&e_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gg,_g,e_.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(gg,_g,e_),e_.x===1&&e_.y===1&&e_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gg,_g,e_.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},n_=new Y,r_=new J,i_=new J,a_=class extends t_{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mn*2*Math.atan(Math.tan(pn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){n_.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(n_.x,n_.y).multiplyScalar(-e/n_.z),n_.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(n_.x,n_.y).multiplyScalar(-e/n_.z)}getViewSize(e,t){return this.getViewBounds(e,r_,i_),t.subVectors(i_,r_)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},o_=class extends t_{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},s_=-90,c_=1,l_=class extends ha{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new a_(s_,c_,e,t);r.layers=this.layers,this.add(r);let i=new a_(s_,c_,e,t);i.layers=this.layers,this.add(i);let a=new a_(s_,c_,e,t);a.layers=this.layers,this.add(a);let o=new a_(s_,c_,e,t);o.layers=this.layers,this.add(o);let s=new a_(s_,c_,e,t);s.layers=this.layers,this.add(s);let c=new a_(s_,c_,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},u_=class extends a_{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},d_=RegExp(`[\\[\\]\\.:\\/]`,`g`),f_=`[^\\[\\]\\.:\\/]`,p_=`((?:WC+[\\/:])*)`.replace(`WC`,f_),m_=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,f_),h_=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,f_),g_=RegExp(`^`+p_+`([^\\[\\]:\\/]+)?`+m_+h_+`$`),__=[`material`,`materials`,`bones`,`map`],e1=[`__proto__`,`constructor`,`prototype`],t1=class{constructor(e,t,n){let r=n||n1.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},n1=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(d_,``)}static parseTrackName(e){let t=g_.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);__.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(e1.includes(r)||e1.includes(n.objectIndex)||e1.includes(i)||e1.includes(a)){G(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){G(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){G(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};n1.Composite=t1,n1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},n1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},n1.prototype.GetterByBindingType=[n1.prototype._getValue_direct,n1.prototype._getValue_array,n1.prototype._getValue_arrayElement,n1.prototype._getValue_toArray],n1.prototype.SetterByBindingTypeAndVersioning=[[n1.prototype._setValue_direct,n1.prototype._setValue_direct_setNeedsUpdate,n1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[n1.prototype._setValue_array,n1.prototype._setValue_array_setNeedsUpdate,n1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[n1.prototype._setValue_arrayElement,n1.prototype._setValue_arrayElement_setNeedsUpdate,n1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[n1.prototype._setValue_fromArray,n1.prototype._setValue_fromArray_setNeedsUpdate,n1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r1=new ii,i1=class{constructor(e,t,n=0,r=1/0){this.ray=new gl(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new hi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):G(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return r1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(r1),this}intersectObject(e,t=!0,n=[]){return o1(e,this,n,t),n.sort(a1),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)o1(e[r],this,n,t);return n.sort(a1),n}};function a1(e,t){return e.distance-t.distance}function o1(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)o1(r[e],t,n,!0)}}function s1(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case I:case L:return Math.max(e,16)*Math.max(t,8)/4;case F:case ne:return Math.max(e,8)*Math.max(t,8)/2;case re:case R:case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case se:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case z:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case it:case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lt:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function c1(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function l1(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},u1=class extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new cd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pd(5,5,5),i=new uh({name:`CubemapFromEquirect`,uniforms:rh(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new _u(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new l_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},d1=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new l_(1,10,null),this._boxMesh=new _u(new pd(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=h1(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=m1(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=h1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=m1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function f1(e,t,n){return new u1(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:en,depthBuffer:n})}function p1(e,t,n){return new uh({name:e,uniforms:t,vertexShader:Q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function m1(e){return p1(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function h1(e){return p1(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var g1=256,_1=256,e0=512,t0=class{constructor(e){this._cubeMapGenerator=new d1(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(_n(6/i),16),g1),o=Math.min(2*a,_1),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=f1(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=p1(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_n(n),_1),e0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=f1(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},$={common:{diffuse:{value:new ao(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new X}},envmap:{envMap:{value:null},envMapRotation:{value:new X},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new X}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new X}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new X},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new X},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new X},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new X}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new X}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new X}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ao(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ao(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0},uvTransform:{value:new X}},sprite:{diffuse:{value:new ao(0xffffff)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}}},n0={basic:{uniforms:ih([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:ih([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new ao(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:ih([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new ao(0)},specular:{value:new ao(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:ih([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new ao(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:ih([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new ao(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:ih([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:ih([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:ih([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:ih([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:ih([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:ih([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new X},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new X}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:ih([$.common,$.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:ih([$.lights,$.fog,{color:{value:new ao(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};n0.physical={uniforms:ih([n0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new X},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new X},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new X},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new X},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new X},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new X},sheen:{value:0},sheenColor:{value:new ao(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new X},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new X},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new X},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new X},attenuationDistance:{value:0},attenuationColor:{value:new ao(0)},specularColor:{value:new ao(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new X},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new X},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new X}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var r0={r:0,b:0,g:0},i0=new ii,a0=new X;a0.set(-1,0,0,0,1,0,0,0,1);function o0(e,t,n,r,i,a){let o=new ao(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new t0(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(r0,oh(e)),n.buffers.color.setClear(r0.r,r0.g,r0.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new _u(new pd(1,1,1),new uh({name:`BackgroundCubeMaterial`,uniforms:rh(n0.backgroundCube.uniforms),vertexShader:n0.backgroundCube.vertexShader,fragmentShader:n0.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(i0.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(a0),l.material.toneMapped=Z.getTransfer(i.colorSpace)!==U,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new _u(new eh(2,2),new uh({name:`BackgroundMaterial`,uniforms:rh(n0.background.uniforms),vertexShader:n0.background.vertexShader,fragmentShader:n0.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Z.getTransfer(i.colorSpace)!==U,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function s0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function c0(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function l0(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(W(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function u0(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ll,s=new X,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var d0=256,f0=3,p0=20,m0=256,h0=16,g0=3,_0=new Y,ev=new ao,tv=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new d1(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_0}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ev));let h=new l_(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(d0,_n(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?d0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=f1(e,!1,!1),n=Math.log2(e)-f0;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=f1(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=p1(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${m0}u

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
	`),this._integrationMaterial=p1(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:h0}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/h0);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-g0)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(m0*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=p1(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${p0}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function nv(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new tv(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new tv(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new u1(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function rv(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&un(`WebGLRenderer: `+e+` extension not supported.`),t}}}function iv(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?cc:sc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function av(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ov(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}}}function sv(e,t,n){let r=new WeakMap,i=new _r;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new ni(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new J(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function cv(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var lv={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function uv(e,t,n,r,i,a){let o=new ti(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new al;u.setAttribute(`position`,new lc([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new lc([0,2,0,0,2,0],2));let d=new dh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new _u(u,d),p=new o_(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new ti(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new ti(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ud(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Z.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=lv[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var dv=new gr,fv=new ud(1,1),pv=new dd(1),mv=new ni,hv=new e,gv=new cd,_v=[],ey=[],ty=new Float32Array(16),ny=new Float32Array(9),ry=new Float32Array(4);function iy(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_v[i];if(a===void 0&&(a=new Float32Array(i),_v[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ay(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function oy(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function sy(e,t){let n=ey[t];n===void 0&&(n=new Int32Array(t),ey[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function cy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ly(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ay(n,t))return;e.uniform2fv(this.addr,t),oy(n,t)}}function uy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ay(n,t))return;e.uniform3fv(this.addr,t),oy(n,t)}}function dy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ay(n,t))return;e.uniform4fv(this.addr,t),oy(n,t)}}function fy(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ay(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),oy(n,t)}else{if(ay(n,r))return;ry.set(r),e.uniformMatrix2fv(this.addr,!1,ry),oy(n,r)}}function py(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ay(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),oy(n,t)}else{if(ay(n,r))return;ny.set(r),e.uniformMatrix3fv(this.addr,!1,ny),oy(n,r)}}function my(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ay(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),oy(n,t)}else{if(ay(n,r))return;ty.set(r),e.uniformMatrix4fv(this.addr,!1,ty),oy(n,r)}}function hy(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function gy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ay(n,t))return;e.uniform2iv(this.addr,t),oy(n,t)}}function _y(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ay(n,t))return;e.uniform3iv(this.addr,t),oy(n,t)}}function e2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ay(n,t))return;e.uniform4iv(this.addr,t),oy(n,t)}}function t2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function n2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ay(n,t))return;e.uniform2uiv(this.addr,t),oy(n,t)}}function r2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ay(n,t))return;e.uniform3uiv(this.addr,t),oy(n,t)}}function i2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ay(n,t))return;e.uniform4uiv(this.addr,t),oy(n,t)}}function a2(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function o2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?a2(fv):dv,n.setTexture2D(t||a,i)}function s2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hv,i)}function c2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?a2(pv):gv,n.setTextureCube(t||a,i)}function l2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||mv,i)}function u2(e,t){e.uniform1fv(this.addr,t)}function d2(e,t){let n=iy(t,this.size,2);e.uniform2fv(this.addr,n)}function f2(e,t){let n=iy(t,this.size,3);e.uniform3fv(this.addr,n)}function p2(e,t){let n=iy(t,this.size,4);e.uniform4fv(this.addr,n)}function m2(e,t){let n=iy(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function h2(e,t){let n=iy(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function g2(e,t){let n=iy(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function _2(e,t){e.uniform1iv(this.addr,t)}function e4(e,t){e.uniform2iv(this.addr,t)}function t4(e,t){e.uniform3iv(this.addr,t)}function n4(e,t){e.uniform4iv(this.addr,t)}function r4(e,t){e.uniform1uiv(this.addr,t)}function i4(e,t){e.uniform2uiv(this.addr,t)}function a4(e,t){e.uniform3uiv(this.addr,t)}function o4(e,t){e.uniform4uiv(this.addr,t)}function s4(e,t,n){let r=this.cache,i=t.length,a=sy(n,i),o;ay(r,a)||(e.uniform1iv(this.addr,a),oy(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?a2(fv):dv;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function c4(e,t,n){let r=this.cache,i=t.length,a=sy(n,i);ay(r,a)||(e.uniform1iv(this.addr,a),oy(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hv,a[e])}function l4(e,t,n){let r=this.cache,i=t.length,a=sy(n,i),o;ay(r,a)||(e.uniform1iv(this.addr,a),oy(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?a2(pv):gv;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function u4(e,t,n){let r=this.cache,i=t.length,a=sy(n,i);ay(r,a)||(e.uniform1iv(this.addr,a),oy(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||mv,a[e])}var d4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return cy;case 35664:return ly;case 35665:return uy;case 35666:return dy;case 35674:return fy;case 35675:return py;case 35676:return my;case 5124:case 35670:return hy;case 35667:case 35671:return gy;case 35668:case 35672:return _y;case 35669:case 35673:return e2;case 5125:return t2;case 36294:return n2;case 36295:return r2;case 36296:return i2;case 35678:case 36198:case 36298:case 36306:case 35682:return o2;case 35679:case 36299:case 36307:return s2;case 35680:case 36300:case 36308:case 36293:return c2;case 36289:case 36303:case 36311:case 36292:return l2}}(t.type)}},f4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return u2;case 35664:return d2;case 35665:return f2;case 35666:return p2;case 35674:return m2;case 35675:return h2;case 35676:return g2;case 5124:case 35670:return _2;case 35667:case 35671:return e4;case 35668:case 35672:return t4;case 35669:case 35673:return n4;case 5125:return r4;case 36294:return i4;case 36295:return a4;case 36296:return o4;case 35678:case 36198:case 36298:case 36306:case 35682:return s4;case 35679:case 36299:case 36307:return c4;case 35680:case 36300:case 36308:case 36293:return l4;case 36289:case 36303:case 36311:case 36292:return u4}}(t.type)}},p4=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},m4=/(\w+)(\])?(\[|\.)?/g;function h4(e,t){e.seq.push(t),e.map[t.id]=t}function g4(e,t,n){let r=e.name,i=r.length;for(m4.lastIndex=0;;){let a=m4.exec(r),o=m4.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){h4(n,l===void 0?new d4(s,e,t):new f4(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new p4(s),h4(n,e)),n=e}}}var _4=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);g4(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function e3(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var t3=37297,n3=0,r3=new X;function i3(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var a3={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},o3=new Y;function s3(e){return e!==``}function c3(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function l3(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u3=/^[ \t]*#include +<([\w\d./]+)>/gm;function d3(e){return e.replace(u3,f3)}function f3(e,t){let n=Q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return d3(n)}var p3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m3(e){return e.replace(p3,h3)}function h3(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function g3(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var _3={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},e6={302:`ENVMAP_MODE_REFRACTION`},t6={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function n6(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return _3[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:e6[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:t6[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(s3).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(s3).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(s3).join(`
`)).length>0&&(g+=`
`)):(h=[g3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(s3).join(`
`),g=[g3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=a3[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,function(e,t){let n=function(e){Z._getMatrix(r3,Z.workingColorSpace,e);let t=`mat3( ${r3.elements.map(e=>e.toFixed(4))} )`;switch(Z.getTransfer(e)){case H:return[t,`LinearTransferOETF`];case U:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Z.getLuminanceCoefficients(o3),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${o3.x.toFixed(4)}, ${o3.y.toFixed(4)}, ${o3.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(s3).join(`
`)),o=d3(o),o=c3(o,n),o=l3(o,n),s=d3(s),s=c3(s,n),s=l3(s,n),o=m3(o),s=m3(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=e3(i,i.VERTEX_SHADER,v),x=e3(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=i3(i,b,`vertex`),n=i3(i,x,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new _4(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,t3)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=n3++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var r6=0,i6=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new a6(e),t.set(e,n)),n}},a6=class{constructor(e){this.id=r6++,this.code=e,this.usedTimes=0}};function o6(e,t,n,r,i,a){let o=new hi,s=new i6,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=n0[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,F=!!x,I=F&&x.isPMREMTexture===!0,ne=!!i.aoMap,L=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,R=!!i.normalMap,ie=!!i.displacementMap,ae=!!i.emissiveMap,oe=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,z=le&&!!i.clearcoatMap,_e=le&&!!i.clearcoatNormalMap,et=le&&!!i.clearcoatRoughnessMap,tt=ue&&!!i.diffuseRoughnessMap,nt=pe&&!!i.iridescenceMap,rt=pe&&!!i.iridescenceThicknessMap,it=me&&!!i.sheenColorMap,at=me&&!!i.sheenRoughnessMap,ot=!!i.specularMap,st=!!i.specularColorMap,ct=!!i.specularIntensityMap,lt=he&&!!i.transmissionMap,ut=he&&!!i.thicknessMap,dt=!!i.gradientMap,ft=!!i.alphaMap,pt=i.alphaTest>0,B=!!i.alphaHash,mt=!!i.extensions,ht=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ht=e.toneMapping);let gt=I?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,V={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Z.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:F,envMapMode:F&&x.mapping,envMapPMREM:I,envMapMaxLod:I?gt.length-1:null,envMapSize:I?gt[0].width:null,aoMap:ne,lightMap:L,bumpMap:re,normalMap:R,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:R&&i.normalMapType===1,normalMapTangentSpace:R&&i.normalMapType===0,packedNormalMap:R&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:oe,roughnessMap:se,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:z,clearcoatNormalMap:_e,clearcoatRoughnessMap:et,diffuseRoughness:ue,diffuseRoughnessMap:tt,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:nt,iridescenceThicknessMap:rt,sheen:me,sheenColorMap:it,sheenRoughnessMap:at,specularMap:ot,specularColorMap:st,specularIntensityMap:ct,transmission:he,transmissionMap:lt,thicknessMap:ut,gradientMap:dt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ft,alphaTest:pt,alphaHash:B,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:L&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:R&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:ae&&p(i.emissiveMap.channel),metalnessMapUv:oe&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:z&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:it&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:at&&p(i.sheenRoughnessMap.channel),specularMapUv:ot&&p(i.specularMap.channel),specularColorMapUv:st&&p(i.specularColorMap.channel),specularIntensityMapUv:ct&&p(i.specularIntensityMap.channel),transmissionMapUv:lt&&p(i.transmissionMap.channel),thicknessMapUv:ut&&p(i.thicknessMap.channel),alphaMapUv:ft&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(R||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||ft),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&R===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ht,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Z.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&Z.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:mt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(mt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return V.vertexUv1s=c.has(1),V.vertexUv2s=c.has(2),V.vertexUv3s=c.has(3),c.clear(),V},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=n0[t];n=sh.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new n6(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function s6(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function c6(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l6(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function u6(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||c6),r.length>1&&r.sort(t||l6),i.length>1&&i.sort(t||l6)}}}function d6(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new u6,e.set(t,[i])):n>=r.length?(i=new u6,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function f6(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Y,color:new ao};break;case`SpotLight`:n={position:new Y,direction:new Y,color:new ao,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Y,color:new ao,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Y,skyColor:new ao,groundColor:new ao};break;case`RectAreaLight`:n={color:new ao,position:new Y,halfWidth:new Y,halfHeight:new Y}}return e[t.id]=n,n}}}var p6=0;function m6(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function h6(e){let t=new f6,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new Y,a=new ii,o=new ii;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(m6);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=p6++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function g6(e){let t=new h6(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function _6(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new g6(e),t.set(n,[a])):r>=i.length?(a=new g6(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var eb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tb=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,nb=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],rb=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],ib=new ii,ab=new Y,ob=new Y;function sb(e,t,n){let r=new ad,a=new J,o=new J,c=new _r,l=new fh,u=new ph,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new uh({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:eb,fragmentShader:tb}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new al;y.setAttribute(`position`,new oc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new _u(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){W(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ti(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ud(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new u1(a.x),p.map.depthTexture=new dd(a.x,h)):(p.map=new ti(a.x,a.y),p.map.depthTexture=new ud(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ab.setFromMatrixPosition(d.matrixWorld),e.position.copy(ab),ob.copy(e.position),ob.add(nb[t]),e.up.copy(rb[t]),e.lookAt(ob),e.updateMatrixWorld(),n.makeTranslation(-ab.x,-ab.y,-ab.z),ib.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(ib,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new ti(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function cb(e,t){let n=new function(){let t=!1,n=new _r,r=null,i=new _r(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?re(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=dn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?re(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ao(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=A>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),F=new _r().fromArray(P),I=new _r().fromArray(te);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let L={};L[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),L[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),L[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),re(e.DEPTH_TEST),r.setFunc(3),se(!1),ce(1),re(e.CULL_FACE),oe(0);function re(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function R(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ie={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ie[103]=e.MIN,ie[104]=e.MAX;let ae={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function oe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(R(e.BLEND),p=!1);else if(p===!1&&(re(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ie[n],ie[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ae[r],ae[i],ae[o],ae[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function se(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ce(t){t===0?R(e.CULL_FACE):(re(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function le(t,n,i){t?(re(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):R(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:re,disable:R,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:oe,setMaterial:function(t,a){t.side===2?R(e.CULL_FACE):re(e.CULL_FACE);let o=t.side===1;a&&(o=!o),se(o),t.blending===1&&t.transparent===!1?oe(0):oe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:se,setCullFace:ce,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:le,setScissorTest:function(t){t?re(e.SCISSOR_TEST):R(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+O-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||L[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ao(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,F.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function lb(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new J,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):on(`canvas`)}function w(e,t,n){let r=1,i=_e(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?H:Z.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function M(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function N(e){te(e.target)}function P(e){F(e.target)}function te(e){e.removeEventListener(`dispose`,N),M(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&I(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function F(t){t.removeEventListener(`dispose`,P),M(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&te(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function I(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ne=0;function L(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=se(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=Z.getPrimaries(Z.workingColorSpace),r=i.colorSpace===``?null:Z.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=z(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(oe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=_e(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let R={[_d]:e.REPEAT,[ef]:e.CLAMP_TO_EDGE,[ff]:e.MIRRORED_REPEAT},ie={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function oe(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&un(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,R[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,R[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,R[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),j(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&I(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=se(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=Z.getPrimaries(Z.workingColorSpace),r=i.colorSpace===``?null:Z.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=z(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);oe(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=s1(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=s1(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=_e(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=_e(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ue(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,he(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);ge(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):L(i.depthTexture,0);let l=s.__webglTexture,u=he(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)ge(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(u.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function z(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Z.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function _e(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ne;return e>=u.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ne+=1,e},this.resetTextureUnits=function(){ne=0},this.getTextureUnits=function(){return ne},this.setTextureUnits=function(e){ne=e},this.setTexture2D=L,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,P),j(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&ge(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),de(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),oe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),oe(l,o),ue(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),oe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?F(t):te(t))}b.clear(),_.clear()}}function ub(e,t){return{convert:function(n,r=``){let i,a=Z.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var db=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fb=`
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

}`,pb=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new uh({vertexShader:db,fragmentShader:fb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _u(new eh(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mb=class extends fn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new pb,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new J,O=null,k=null,A=new a_;A.viewport=new _r;let j=new a_;j.viewport=new _r;let M=[A,j],N=new u_,P=null,te=null;function F(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}P=null,te=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,R.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function L(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new eo,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new eo,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new eo,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ti(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new ud(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ti(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),R.setContext(r),R.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=j.near=A.near=t,N.far=j.far=A.far=n,(P!==N.near||te!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,te=N.far),N.layers.mask=e.layers.mask|6,A.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;L(N,i);for(let e=0;e<a.length;e++)L(a[e],i);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=mn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,N,i)},this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let re=null,R=new c1;R.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new a_,o.layers.enable(n),o.viewport=new _r,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new fd,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},hb=new ii,gb=new X;gb.set(-1,0,0,0,1,0,0,0,1);function _b(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(hb.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(gb),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,oh(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function e8(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var t8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),n8=null,r8=class{constructor(e={}){let{canvas:t=function(){let e=on(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([j,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,N=null,P=[],te=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,ne=!1,L=null,re=null,R=null,ie=null;this._outputColorSpace=_t;let ae=0,oe=0,se=null,ce=-1,le=null,ue=new _r,de=new _r,fe=null,pe=new ao(0),me=0,he=t.width,ge=t.height,z=1,_e=null,et=null,tt=new _r(0,0,he,ge),nt=new _r(0,0,he,ge),rt=!1,it=new ad,at=new sd,ot=!1,st=!1,ct=new ii,lt=new Y,ut=new _r,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function pt(){return se===null?z:1}let B=n;function mt(e,n){return t.getContext(e,n)}let ht,gt,V,en,H,U,tn,nn,rn,sn,ln,un,dn,fn,K,pn,mn,hn,q,gn,_n,er,J;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,rr,!1),t.addEventListener(`webglcontextrestored`,X,!1),t.addEventListener(`webglcontextcreationerror`,ir,!1),B===null){let t=`webgl2`;if((B=mt(t,e))===null)throw mt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}tr()}catch(e){throw t.removeEventListener(`webglcontextlost`,rr,!1),t.removeEventListener(`webglcontextrestored`,X,!1),t.removeEventListener(`webglcontextcreationerror`,ir,!1),G(`WebGLRenderer: `+e.message),e}function tr(){ht=new rv(B),ht.init(),_n=new ub(B,ht),gt=new l0(B,ht,e,_n),V=new cb(B,ht),gt.reversedDepthBuffer&&g&&V.buffers.depth.setReversed(!0),re=B.createFramebuffer(),R=B.createFramebuffer(),ie=B.createFramebuffer(),en=new ov(B),H=new s6,U=new lb(B,ht,V,H,gt,_n,en),tn=new nv(I),nn=new l1(B),er=new s0(B,nn),rn=new iv(B,nn,en,er),sn=new cv(B,rn,nn,er,en),hn=new sv(B,gt,U),K=new u0(H),ln=new o6(I,tn,ht,gt,er,K),un=new _b(I,H),dn=new d6,fn=new _6(ht),mn=new o0(I,tn,V,sn,S,c),pn=new sb(I,sn,gt),J=new e8(B,en,gt,V),q=new c0(B,ht,en),gn=new av(B,ht,en),en.programs=ln.programs,I.capabilities=gt,I.extensions=ht,I.properties=H,I.renderLists=dn,I.shadowMap=pn,I.state=V,I.info=en}C!==1009&&(F=new uv(C,t.width,t.height,o,r,i));let nr=new mb(I,B);function rr(e){e.preventDefault(),cn(`WebGLRenderer: Context Lost.`),ne=!0}function X(){cn(`WebGLRenderer: Context Restored.`),ne=!1;let e=en.autoReset,t=pn.enabled,n=pn.autoUpdate,r=pn.needsUpdate,i=pn.type;tr(),en.autoReset=e,pn.enabled=t,pn.autoUpdate=n,pn.needsUpdate=r,pn.type=i}function ir(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ar(e){let t=e.target;t.removeEventListener(`dispose`,ar),function(e){(function(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){ln.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ln.releaseShaderCache(e)})(e),H.remove(e)}(t)}function or(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),ot===!0&&K.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ei(e,t,r),e.side=0,e.needsUpdate=!0,ei(e,t,r),e.side=2):ei(e,t,r)}this.xr=nr,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(e){e!==void 0&&e!==z&&(z=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){nr.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*z),t.height=Math.floor(n*z),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*z,ge*z).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,z=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(tt)},this.setViewport=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),V.viewport(ue.copy(tt).multiplyScalar(pt()).round())},this.getScissor=function(e){return e.copy(nt)},this.setScissor=function(e,t,n,r){e.isVector4?nt.set(e.x,e.y,e.z,e.w):nt.set(e,t,n,r),V.scissor(de.copy(nt).multiplyScalar(pt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(e){V.setScissorTest(rt=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){et=e},this.getClearColor=function(e){return e.copy(mn.getClearColor())},this.setClearColor=function(){mn.setClearColor(...arguments)},this.getClearAlpha=function(){return mn.getClearAlpha()},this.setClearAlpha=function(){mn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(se!==null){let t=se.texture.format;e=w.has(t)}if(e){let e=se.texture.type,t=T.has(e),n=mn.getClearColor(),r=mn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,B.clearBufferuiv(B.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,B.clearBufferiv(B.COLOR,0,D))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,rr,!1),t.removeEventListener(`webglcontextrestored`,X,!1),t.removeEventListener(`webglcontextcreationerror`,ir,!1),F!==null&&F.dispose(),mn.dispose(),dn.dispose(),fn.dispose(),U.dispose(),H.dispose(),tn.dispose(),sn.dispose(),rn.dispose(),er.dispose(),J.dispose(),ln.dispose(),nr.dispose(),nr.removeEventListener(`sessionstart`,cr),nr.removeEventListener(`sessionend`,lr),ur.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=dt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=dt),U.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=se===null?I.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Z.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=tn.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(g=I.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=H.get(r),x=N.state.lights;if(ot===!0&&(st===!0||e!==le)){let t=e===le&&r.id===ce;K.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==K.numPlanes||b.numIntersection!==K.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===gr(N.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ei(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):ei(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(V.useProgram(w.program)&&(D=E=T=!0),r.id!==ce&&(ce=r.id,E=!0),T||le!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(B,`projectionMatrix`,e.projectionMatrix),O.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(B,lt.setFromMatrixPosition(e.matrixWorld)),gt.logarithmicDepthBuffer&&O.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(B,`sunShadowMap`,x.state.sunShadowMap,U),x.state.directionalShadowMap.length>0&&O.setValue(B,`directionalShadowMap`,x.state.directionalShadowMap,U),x.state.spotShadowMap.length>0&&O.setValue(B,`spotShadowMap`,x.state.spotShadowMap,U),x.state.pointShadowMap.length>0&&O.setValue(B,`pointShadowMap`,x.state.pointShadowMap,U)),i.isSkinnedMesh){O.setOptional(B,i,`bindMatrix`),O.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(B,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(O.setOptional(B,i,`batchingTexture`),O.setValue(B,`batchingTexture`,i._matricesTexture,U),O.setOptional(B,i,`batchingIdTexture`),O.setValue(B,`batchingIdTexture`,i._indirectTexture,U),O.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(B,`batchingColorTexture`,i._colorsTexture,U));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&hn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(n8===null&&(n8=new td(t8,16,16,k,_),n8.name=`DFG_LUT`,n8.minFilter=s,n8.magFilter=s,n8.wrapS=ef,n8.wrapT=ef,n8.generateMipmaps=!1,n8.needsUpdate=!0),n8)),E){if(O.setValue(B,`toneMappingExposure`,I.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&un.refreshFogUniforms(A,a),un.refreshMaterialUniforms(A,r,z,ge,N.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of N.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}_4.upload(B,ni(b),A,U)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(_4.upload(B,ni(b),A,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(B,`center`,i.center),O.setValue(B,`modelViewMatrix`,i.modelViewMatrix),O.setValue(B,`normalMatrix`,i.normalMatrix),O.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];J.update(n,w),J.bind(n,w)}}return w}(e,t,n,r,i);V.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=rn.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;er.setup(i,r,c,n,l);let g,v=q;if(l!==null&&(g=nn.get(l),(v=gn).setIndex(g)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*pt()),v.setMode(B.LINES)):v.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*pt()),i.isLineSegments?v.setMode(B.LINES):i.isLineLoop?v.setMode(B.LINE_LOOP):v.setMode(B.LINE_STRIP)}else i.isPoints?v.setMode(B.POINTS):i.isSprite&&v.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(ht.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?nn.get(l).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),N=fn.get(n),N.init(t),te.push(N),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),N.setupLights(),L!==null&&L.updateLights(N.state.lightsArray),st=this.localClippingEnabled,(ot=K.init(this.clippingPlanes,st))===!0&&K.setGlobalState(this.clippingPlanes,t),L!==null&&pn.render(N.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];or(o,n,t,e),r.add(o)}else or(i,n,t,e),r.add(i)}}),N=te.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ht.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let sr=null;function cr(){ur.stop()}function lr(){ur.start()}let ur=new c1;function dr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)N.pushLight(e),e.castShadow&&N.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?at:it;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ut.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ct);let i=sn.update(e),a=e.material;a.visible&&M.push(e,i,a,n,ut.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?at:it;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=sn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ut.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ut.copy(e.boundingSphere.center)),ut.applyMatrix4(e.matrixWorld).applyMatrix4(ct)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&M.push(e,i,c,n,ut.z,s,t)}}else a.visible&&M.push(e,i,a,n,ut.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)dr(i[e],t,n,r)}function fr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;N.setupLightsView(n),ot===!0&&K.setGlobalState(I.clippingPlanes,n),r&&V.viewport(ue.copy(r)),i.length>0&&mr(i,t,n),a.length>0&&mr(a,t,n),o.length>0&&mr(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function pr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[r.id]===void 0){let e=ht.has(`EXT_color_buffer_half_float`)||ht.has(`EXT_color_buffer_float`);N.state.transmissionRenderTarget[r.id]=new ti(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,gt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Z.workingColorSpace})}let a=N.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),c=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(pe),(me=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),ft&&mn.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),N.setupLightsView(r),ot===!0&&K.setGlobalState(I.clippingPlanes,r),mr(e,n,r),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),ht.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,hr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}I.setRenderTarget(s,c,d),I.setClearColor(pe,me),p!==void 0&&(r.viewport=p),I.toneMapping=f}function mr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&hr(o,t,n,s,l,c)}}function hr(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function gr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ei(e,t,n){t.isScene!==!0&&(t=dt);let r=H.get(e),i=N.state.lights,a=N.state.shadowsArray,o=i.state.version,s=ln.getParameters(e,i.state,a,t,n,N.state.lightProbeGridArray),c=ln.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=tn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ar),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ri(e,s),d}else s.uniforms=ln.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,I),d=ln.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=K.uniform),ri(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=gr(N.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ni(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=_4.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ri(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ai(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=gt.textureFormatReadable(e.format),t.__typeReadable=gt.textureTypeReadable(e.type)),t}ur.setAnimationLoop(function(e){sr&&sr(e)}),typeof self<`u`&&ur.setContext(self),this.setAnimationLoop=function(e){sr=e,nr.setAnimationLoop(e),e===null?ur.stop():ur.start()},nr.addEventListener(`sessionstart`,cr),nr.addEventListener(`sessionend`,lr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;L!==null&&L.renderStart(e,t);let n=nr.enabled===!0&&nr.isPresenting===!0,r=F!==null&&(se===null||n)&&F.begin(I,se);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),nr.enabled===!0&&nr.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(nr.cameraAutoUpdate===!0&&nr.updateCamera(t),t=nr.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,se),N=fn.get(e,te.length),N.init(t),N.state.textureUnits=U.getTextureUnits(),te.push(N),ct.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?at.setFromArrayCamera(t):it.setFromProjectionMatrix(ct,an,t.reversedDepth),st=this.localClippingEnabled,ot=K.init(this.clippingPlanes,st),M=dn.get(e,P.length),M.init(),P.push(M),this.info.render.frame++,nr.enabled===!0&&nr.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&dr(e,t,-1/0,I.sortObjects)}dr(e,t,0,I.sortObjects),M.finish(),L!==null&&L.updateLights(N.state.lightsArray),I.sortObjects===!0&&M.sort(_e,et),(ft=nr.enabled===!1||nr.isPresenting===!1||nr.hasDepthSensing()===!1)&&mn.addToRenderList(M,e),this.info.autoReset===!0&&this.info.reset(),ot===!0&&K.beginShadows();let i=N.state.shadowsArray;if(pn.render(i,e,t),ot===!0&&K.endShadows(),(r&&F.hasRenderPass())===!1){let n=M.opaque,r=M.transmissive;if(N.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)pr(n,r,e,i[t]);ft&&mn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];fr(M,e,n,n.viewport)}}else r.length>0&&pr(n,r,e,t),ft&&mn.render(e),fr(M,e,t)}se!==null&&oe===0&&(U.updateMultisampleRenderTarget(se),U.updateRenderTargetMipmap(se)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),er.resetDefaultState(),ce=-1,le=null,te.pop(),te.length>0?(N=te[te.length-1],U.setTextureUnits(N.state.textureUnits),ot===!0&&K.setGlobalState(I.clippingPlanes,N.state.camera)):N=null,P.pop(),M=P.length>0?P[P.length-1]:null,L!==null&&L.renderEnd()},this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){se=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,V.viewport(ue),V.scissor(de),V.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(o.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(tt).multiplyScalar(z).round(),de.copy(nt).multiplyScalar(z).round(),fe=rt;if(n!==0&&(r=re),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(ue),V.scissor(de),V.setScissorTest(fe),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=H.get(e.textures[r]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}ce=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=ai(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,_n.convert(c),_n.convert(l),a)}finally{V.bindFramebuffer(B.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let f=ai(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,_n.convert(u),_n.convert(d),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(B.READ_FRAMEBUFFER,o);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(p),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),V.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=_n.convert(t.format),_=_n.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,R),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){ae=0,oe=0,se=null,V.reset(),er.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Z._getDrawingBufferColorSpace(e),t.unpackColorSpace=Z._getUnpackColorSpace()}};function i8(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new al;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=a8(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=a8(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function a8(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new oc(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var{cos:o8,sin:s8,PI:c8}=Math;function l8(e,t,n,r=14){let i=[];return[[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([a,o],s)=>{for(let c=0;c<=r;c++){let l=(s+c/r)*c8/2;i.push({cx:a*(e-n),cz:o*(t-n),nx:o8(l),nz:s8(l)})}}),i}var u8=(e,t,n)=>[e.cx+e.nx*(t+n),e.cz+e.nz*(t+n)];function d8(e,t,n,r,i,a=1,o=8){return Array.from({length:o+1},(s,c)=>{let l=(r+(i-r)*c/o)*c8/180;return[e+n*o8(l),t+n*s8(l),a*o8(l),a*s8(l)]})}function f8({hw:e,hh:t,r:n,x:r=0,z:i=0},a,o=0){let s=l8(e,t,n),c=s.length,l=[],u=[],d=[];for(let[e,t,o,c]of a)for(let a of s){let[s,d]=u8(a,n,e);l.push(s+r,t,d+i),u.push(a.nx*o,c,a.nz*o)}for(let e=0;e<a.length-1;e++)for(let t=0;t<c;t++){let n=e*c+t,r=e*c+(t+1)%c;d.push(n,n+c,r,r,n+c,r+c)}if(o){let[e,t]=a[a.length-1],o=l.length/3;l.push(r,t,i),u.push(0,1,0);for(let a of s){let[o,s]=u8(a,n,e);l.push(o+r,t,s+i),u.push(0,1,0)}for(let e=0;e<c;e++)d.push(o,o+1+e,o+1+(e+1)%c)}return p8(l,u,d)}function p8(e,t,n){let r=new al;return r.setAttribute(`position`,new lc(e,3)),r.setAttribute(`normal`,new lc(t,3)),r.setAttribute(`uv`,new lc(new Float32Array(e.length/3*2),2)),r.setIndex(n),r}function m8(e,t,n){let r=({hw:e,hh:t,r:n,x:r=0,z:i=0,d:a=0})=>l8(e,t,n).map(e=>{let[t,o]=u8(e,n,a);return new J(t+r,o+i)}),i=new rp(r(e));i.holes=t.map(e=>new np(r(e)));let a=new th(i),o=a.attributes.position,s=a.attributes.normal;for(let e=0;e<o.count;e++)o.setXYZ(e,o.getX(e),n,o.getY(e)),s.setXYZ(e,0,1,0);return a}function h8(e,t,n,r){return new gm(e instanceof rp?e:new rp(e.map(([e,t])=>new J(e,-t))),{depth:n-r,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelOffset:-r,bevelSegments:4,curveSegments:40}).rotateX(-c8/2).translate(0,t,0)}var g8=(...e)=>i8(e.map(e=>e.index?e.toNonIndexed():e));function _8(e,t,n){let r=e.attributes.position,i=e.attributes.uv;for(let e=0;e<r.count;e++)i.setXY(e,r.getX(e)/t+.5,.5-r.getZ(e)/n);return e}function ex(e,t,n,r){let i=Math.round(t*16),a=[],o=[],s=[],c=[],l=(n,r)=>new Y(...e(n/i*t,r/10*2-1)),u=[];for(let e=0;e<=i;e++)for(let t=0;t<=10;t++){let n=l(Math.min(i,e+1),t).sub(l(Math.max(0,e-1),t)),r=l(e,Math.min(10,t+1)).sub(l(e,Math.max(0,t-1))).normalize();u.push({p:l(e,t),n:n.cross(r).normalize(),across:r})}let d=(e,r,l)=>{let d=a.length/3;for(let f=0;f<=i;f++)e.forEach((p,m)=>{let h=u[f*11+p];if(a.push(...h.p.clone().addScaledVector(h.n,(r??m*2-1)*n/2).toArray()),o.push(...l(h).toArray()),s.push(f/i*t,p/10),f<i&&m<e.length-1){let t=d+f*e.length+m,n=t+e.length;c.push(t,n,t+1,t+1,n,n+1)}})},f=Array.from({length:11},(e,t)=>t);return d(f,1,e=>e.n),d(f,-1,e=>e.n.clone().negate()),d([0,0],null,e=>e.across.clone().negate()),d([10,10],null,e=>e.across),tx(r,a,o,s,c)}function tx(e,t,n,r,i){return e?(e.attributes.position.array.set(t),e.attributes.normal.array.set(n),e.attributes.position.needsUpdate=e.attributes.normal.needsUpdate=!0):(e=p8(t,n,i)).attributes.uv.array.set(r),e}function nx(e,t,n,r){let i=[];i.push([e,.03,0,-1],[0,.03,0,-1]);for(let e=1;e<=10;e++){let t=(-90-(180-n)*e/10)*c8/180;i.push([.07*o8(t),.1+.07*s8(t),o8(t),s8(t)])}let[a,o]=i[i.length-1];for(let t=1;t<=48;t++){let r=t/48,s=n*(1-.55*r*r)*c8/180;a+=o8(s)*e/48,o+=s8(s)*e/48,i.push([a,o,-s8(s),o8(s)])}let s=[],c=[],l=[],u=[];return i.forEach(([e,n,r,a],o)=>{let d=Math.max(0,(o-11)/48);for(let i of[-1,1])s.push(e,n,i*t/2),c.push(r,a,0),l.push(d,+(i<0));if(o<i.length-1){let e=o*2;u.push(e,e+2,e+1,e+1,e+2,e+3)}}),tx(r,s,c,l,u)}var rx=`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`,ix=`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`,ax=`#1f1d1b`;function ox(e,t,n,r=200){let i=document.createElement(`canvas`);i.width=Math.round(e*r),i.height=Math.round(t*r);let a=i.getContext(`2d`);a.scale(r,r),n(a);let o=new ld(i);return o.colorSpace=_t,o.anisotropy=8,o}function sx(e,t,n,r,i,a,o=400,s=rx){e.font=o+` `+i+`px `+s;let c=e.measureText(t).width;c>a&&(e.font=o+` `+i*a/c+`px `+s),e.fillText(t,n,r)}function cx({n:e,segments:t},n=.06){return ox(e*2,e*2,r=>{r.fillStyle=`#fff`,r.fillRect(0,0,e*2,e*2),r.translate(e,e),r.scale(1,-1),r.lineWidth=n,r.strokeStyle=`rgba(40,52,48,0.3)`;for(let{type:e,a:n,b:i}of t)e!==`border`&&(r.beginPath(),r.moveTo(...n),r.lineTo(...i),r.stroke())},480/e)}function lx(e,t,{label:n,title:r}){return ox(e,t,i=>{i.fillStyle=`#efe7d3`,i.fillRect(0,0,e,t),i.fillStyle=ax,sx(i,n,.55,.78,.52,3,500);let a=i.measureText(n).width+.95;sx(i,r,a,.78,.52,e-.55-a),i.fillStyle=`rgba(31,29,27,0.38)`;for(let[t,n]of[[a,.98],[.55,1.3],[.55,1.62]])i.fillRect(t,n,e-.55-t,.022);i.fillStyle=`#cf4b2a`,i.fillRect(0,t-.92,e,.42)})}function ux(e,t,n){return ox(e,t,r=>{r.fillStyle=`#f7f5f0`,r.fillRect(0,0,e,t),r.fillStyle=`#6b675f`,r.textAlign=`center`,sx(r,n,e/2,t/2+.42,.86,e-1.2,400,ix)})}function dx(e,t,{name:n,initials:r,badgeRole:i}){return ox(e,t,a=>{a.fillStyle=`#f7f5f0`,a.fillRect(0,0,e,t),a.fillStyle=ax,a.fillRect(.6,t-1.65,1.15,1.15),a.fillStyle=`#f7f5f0`,a.textAlign=`center`,sx(a,r,1.175,t-.9,.5,.95,500),a.textAlign=`left`,a.fillStyle=ax,sx(a,n,.58,1.55,.84,e-1.2,500),a.fillStyle=`#6b675f`,sx(a,i,.6,2.32,.64,e-1.2),a.fillStyle=ax;let o=e-3.1;for(let e of`31121312213112211321121231121`)a.fillRect(o,t-1.1,.028*e,.6),o+=.028*e+.045})}var fx={0:[[[[.32,.02],[.02,.1],[0,.6],[.22,1],[.54,.82],[.56,.2],[.34,0],[.24,.06]]],.82],1:[[[[.1,.18],[.3,0],[.27,.98]]],.5],2:[[[[0,.25],[.15,.03],[.42,0],[.55,.22],[.4,.5],[.02,.96],[.62,.92]]],.84],3:[[[[.04,.1],[.4,-.04],[.56,.24],[.2,.46]],[[.2,.46],[.62,.48],[.54,.94],[0,.94]]],.82],4:[[[[.36,0],[.18,.36],[0,.66],[.3,.66],[.64,.62]],[[.46,.36],[.42,1]]],.86],5:[[[[.55,.02],[.14,.05],[.08,.42],[.38,.38],[.56,.62],[.4,.93],[.02,.9]]],.84],6:[[[[.46,0],[.1,.3],[0,.76],[.26,1.04],[.56,.82],[.4,.5],[.06,.66]]],.82],7:[[[[0,.05],[.3,.05],[.6,.02],[.36,.5],[.22,1]]],.8],8:[[[[.5,.16],[.26,-.08],[.02,.2],[.3,.46],[.58,.76],[.28,1.08],[0,.78],[.28,.48],[.52,.2]]],.82],9:[[[[.52,.16],[.24,-.08],[0,.26],[.24,.56],[.52,.2]],[[.52,.16],[.52,.6],[.4,1]]],.8],"/":[[[[.45,-.08],[.05,1.1]]],.7],n:[[[[.04,.42],[.08,.98]],[[.08,.72],[.26,.36],[.5,.42],[.5,.98]]],.74],o:[[[[.3,.42],[.02,.44],[0,.96],[.34,1.04],[.56,.74],[.44,.4],[.24,.42]]],.74],w:[[[[0,.44],[.12,1.02],[.24,1],[.38,.54]],[[.38,.54],[.46,1.04],[.6,1],[.76,.42]]],.8]};function px(e,t){e.beginPath(),e.moveTo(...t[0]);for(let n=1;n<t.length-1;n++){let[r,i]=[t[n],t[n+1]];e.quadraticCurveTo(...r,(r[0]+i[0])/2,(r[1]+i[1])/2)}e.lineTo(...t[t.length-1]),e.stroke()}function mx(e,t,n,r){let i=[];for(let a of e){let[e,o]=fx[a];for(let a of e)i.push(a.map(([e,i])=>[t+e*r,n+i*r]));t+=o*r}return i}var hx=Math.PI/180,gx=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),_x=(e,t)=>e.map(e=>e*t);function e5({elevation:e,azimuth:t}){let n=ri(-4,4,e),r=1-ri(-6,4,e),i=1-ri(6,34,e),a=1-ri(-12,4,e),o=Math.min(62,Math.max(27,e))*hx,s=Math.min(236,Math.max(82,t-28))*hx,c=new Y(-Math.sin(s)*Math.cos(o),Math.sin(o),Math.cos(s)*Math.cos(o));return{pool:4*a*a,sun:{dir:c,color:_x(gx([1,.975,.93],[1,.82,.6],i),n*(.54+.05*i)),spread:.11},lamp:{dir:new Y(-.62,.8,-.42).normalize(),color:_x([1,.85,.66],.74*r),spread:.13},sky:gx(gx([.47,.47,.475],[.45,.44,.46],i),[.075,.077,.086],a),bounce:gx([.05,.048,.044],[.016,.014,.012],a)}}var t5=e=>{let t=0,n=.5;for(;e;e>>=1,n/=2)t+=n*(e&1);return t},n5=e=>e-Math.floor(e),r5=Math.sqrt(3);function i5(e,t,n,r){let i=e.map(e=>[...e]),a=new Map,o=new Map,s=e=>Math.round(e[0]*1e4)+`,`+Math.round(e[1]*1e4);i.forEach((e,t)=>o.set(s(e),t));let c=e=>{if(!o.has(s(e))){let[t,n]=e;for(let e=0;e<3;e++)o.set(s([t,n]),i.length),i.push([t,n]),[t,n]=[-t/2-n*r5/2,t*r5/2-n/2]}return o.get(s(e))};for(let n of t)for(let t=0;t<r;t++){let[i,o]=[t,t+1].map(t=>c([0,1].map(i=>e[n.a][i]+(e[n.b][i]-e[n.a][i])*t/r)));a.set(i+`,`+o,n.type),a.set(o+`,`+i,n.type)}let l=[],u=[],d=(t,n)=>Math.hypot(e[t][0]-e[n][0],e[t][1]-e[n][1]);n.forEach((t,n)=>{let i=t.length===3?[t]:d(t[0],t[2])<d(t[1],t[3])?[[t[0],t[1],t[2]],[t[0],t[2],t[3]]]:[[t[1],t[2],t[3]],[t[1],t[3],t[0]]];for(let[t,a,o]of i){let i=(n,i)=>c([0,1].map(s=>(e[t][s]*(r-n-i)+e[a][s]*n+e[o][s]*i)/r));for(let e=0;e<r;e++)for(let t=0;e+t<r;t++)l.push([i(e,t),i(e+1,t),i(e,t+1)]),u.push(n),e+t<r-1&&(l.push([i(e+1,t),i(e+1,t+1),i(e,t+1)]),u.push(n))}});let f=new Map,p=[];for(let e of l)for(let t=0;t<3;t++){let[n,r,i]=[e[t],e[(t+1)%3],e[(t+2)%3]],o=f.get(r+`,`+n);if(o)o.d=i;else{let e={a:n,b:r,c:i,d:-1,type:a.get(n+`,`+r)??`grid`};f.set(n+`,`+r,e),p.push(e)}}return{flat:i,triangles:l,edges:p,faceOf:u}}function a5(e,t,n,r){let i;return(a,o)=>{i||function(){let a=atob(r),{flat:o}=e(),s=o.length;i=[Float64Array.from(o,(e,t)=>o[t-t%3][t%3]??0)];for(let e=1;e<t;e++){let t=i[e-1],r=i[Math.max(0,e-2)];i.push(t.map((t,i)=>2*t-r[i]+(a.charCodeAt((e-1)*s+i)-128)*n))}}();let s=i[0].length;o??=new Float64Array(s*3);let c=Math.min(1,Math.max(0,a))*(t-1),l=Math.min(t-2,Math.floor(c)),u=c-l,[d,f,p,m]=[i[Math.max(0,l-1)],i[l],i[l+1],i[Math.min(t-1,l+2)]],h=e=>f[e]+u*((p[e]-d[e])/2+u*(d[e]-2.5*f[e]+2*p[e]-m[e]/2+u*(1.5*(f[e]-p[e])+(m[e]-d[e])/2)));for(let e=0;e<s;e+=3){let t=h(e),n=h(e+1),r=h(e+2);for(let i=0;i<3;i++){let a=(e+i)*3;o[a]=t,o[a+1]=n,o[a+2]=r,[t,n]=[-t/2-n*r5/2,t*r5/2-n/2]}}return o}}var o5=e=>{let t=0,n=-1/0,r=1/0;for(let i=0;i<e.length;i+=3)t=Math.max(t,Math.hypot(e[i],e[i+1])),n=Math.max(n,e[i+2]),r=Math.min(r,e[i+2]);return{far:t,low:r,height:n-r}};function s5(e,{mesh:t,points:n,side:r},{radius:i,color:a,fold:o=1,material:s}){let{triangles:c,faceOf:l,flat:u}=t,d=o5(n(1)),f=o5(n(0)),p=i/d.far,m=c.length*3,h=new Map,g=new Int32Array(m);c.forEach((e,t)=>e.forEach((e,n)=>{let r=l[t]+`:`+e;h.has(r)||h.set(r,h.size),g[t*3+n]=h.get(r)}));let _=new Float32Array(h.size*3),v=new e.BufferAttribute(new Float32Array(m*3),3),y=new e.BufferAttribute(new Float32Array(m*3),3),b=new e.BufferAttribute(new Float32Array(m*2),2);c.flat().forEach((e,t)=>b.setXY(t,u[e][0]/2/r+.5,u[e][1]/2/r+.5));let x=new e.BufferGeometry;x.setAttribute(`position`,v),x.setAttribute(`normal`,y),x.setAttribute(`uv`,b);let S=!s;s??=new e.MeshStandardMaterial({color:a,roughness:.9,metalness:0,side:e.DoubleSide});let C=new e.Mesh(x,s);C.castShadow=C.receiveShadow=!0,C.frustumCulled=!1;let w=new Float64Array(u.length*3);function T(e){n(e,w);let{low:t}=o5(w),r=v.array,i=y.array;_.fill(0),c.forEach((e,n)=>{e.forEach((e,i)=>{let a=(n*3+i)*3;r[a]=w[e*3]*p,r[a+1]=(w[e*3+2]-t)*p+.01,r[a+2]=-w[e*3+1]*p});let i=n*9,a=r[i+3]-r[i],o=r[i+4]-r[i+1],s=r[i+5]-r[i+2],c=r[i+6]-r[i],l=r[i+7]-r[i+1],u=r[i+8]-r[i+2],d=o*u-s*l,f=s*c-a*u,m=a*l-o*c;for(let e=0;e<3;e++){let t=g[n*3+e]*3;_[t]+=d,_[t+1]+=f,_[t+2]+=m}});for(let e=0;e<m;e++){let t=g[e]*3,n=Math.hypot(_[t],_[t+1],_[t+2])||1;i[e*3]=_[t]/n,i[e*3+1]=_[t+1]/n,i[e*3+2]=_[t+2]/n}v.needsUpdate=y.needsUpdate=!0}return T(o),{object3D:C,setFold:T,radius:i,flatRadius:f.far*p,height:d.height*p,dispose(){x.dispose(),S&&s.dispose()}}}var c5=Math.sqrt(3),l5=`giigiicgaikiecemgamai8eom8aoaq6mkmqae86oioeq6g6qm4aas6sei4q4m2u88umou6kq2qc6i2ue2ieu0o8wp09wg2gum0q0w6wab50rjtw32e2wui0if10v0g0w`,u5=`4031v0001v131kv1i17v191dv2i20v1o1wv1u1sv0306v060ev432zv1f24v1u28v1x1lv0u1av101qv291zv0c12v3u36v333bv1922v4o3yv2u2lv4r3av2o25v2c31v130qv000bv0f0pv2x3ev462uv2i2tv4u3vv1i2bv362cv2r2xv3x3fv0i0ov0r0dv2l2qv462lv201ev2f1vv3f2vv4x3yv4u37v1f18v0u0dv3631v0f06v262uv2x2gv2939v4934v0x1gv0x0lv1i1yv2i31v130lv1o2gv1x2ev1o1cv101ev0u1mv2317v4o3gv432tv1l19v332bv202tv2o35v0x11v4x3cv4r3wv1l2ev1r1gv0x1rv261tv402iv2l24v2f3dv492qv090mv393vv0u0ov3c3yv1316v3f27v4x4om4i3em0i0hm4u32m2u24m030am433dm2x1om402tm492lm3o2tm2o2am0f0vm2c1am101vm0300m2c2im0907m503um463hm0f0em0o1im391zm3937m0c1dm2u1tm3x27m0o1mm0i14m162am533wm2f26m090tm4l3hm0l1gm4r35m3r2mm1i1mm030fm131gm4c33m0r10m2o16m0i09m192km4f30m361ym0u1em2f3zm1o21m2x21m0r0zm0x1wm1r25m564xb4x4jb4i44b433ob3o3jb3i42b404gb4f4vb4u55b5359b5952b504sb4r4eb4c4bb493nb3l3rb3r47b464lb4l4pb4o56b`,d5=(e,t)=>e-e%3+(e+t)%3,f5=([e,t])=>[e/2+t/4,t*c5/4],p5=[];for(let e=0;e<128;e+=2){let t=parseInt(l5[e],36)-16,n=parseInt(l5[e+1],36)-16;for(let e=0;e<3;e++)p5.push(f5([t,n])),[t,n]=[-t-n,t]}var m5={m:`mountain`,v:`valley`,b:`border`},h5=[];for(let e=0;e<810;e+=5){let t=parseInt(u5.slice(e,e+2),36),n=parseInt(u5.slice(e+2,e+4),36);for(let r=0;r<3;r++)h5.push({a:d5(t,r),b:d5(n,r),type:m5[u5[e+4]]})}var g5=(e=_5)=>i5(p5,h5,function(){let e=p5.map(()=>[]);for(let{a:t,b:n}of h5)e[t].push(n),e[n].push(t);let t=(e,t)=>Math.atan2(p5[t][1]-p5[e][1],p5[t][0]-p5[e][0]);e.forEach((e,n)=>e.sort((e,r)=>t(n,e)-t(n,r)));let n=new Set,r=[];e.forEach((t,i)=>t.forEach(t=>{let a=[];for(let r=i,o=t;!n.has(r+`,`+o);){n.add(r+`,`+o),a.push(r);let t=e[o];[r,o]=[o,t[(t.indexOf(r)+t.length-1)%t.length]]}a.reduce((e,t,n)=>{let[r,i]=[p5[t],p5[a[(n+1)%a.length]]];return e+r[0]*i[1]-r[1]*i[0]},0)>0&&r.push(a)}));let i=r.findIndex(e=>e.every(e=>e<3));return[r[i],...r.filter((e,t)=>t!==i)]}(),e),_5=2,e7=a5(g5,75,.001199,`hnx/gHl/hnV+gI98h5J8hm56dI90k3x0box0bXV4Z4h2mXhzZ3l5mYZyoIJzk5h2kmd3bGdyaJd1mZR2mGp2n3RygKRyoI94W4Fzb6FvYGhwd1lyXJFzWnJyVYVsZV1mrIJml1xuYGBqn19woZ5qZKRnV5VmdlFjh65zq21wnaqgsXmrToCcsXapWKBSq2Z7ToymTnuXXVyjZ1WvZaqsp6Oop12RVmCcfLaas4+KgEaeiLaRYcH+vZLPg7l9yYf5Uo2Jg4KAnYdza5l0kJp3WINxnGx1fqNyg3d+iXN9UXmDbGRyfqZxnZF3ZYd3ZHh4elt3h5V6WJpgYKJolJx1frSKYl9osI5+qYBsWY9wlohziXt+gmx2omFxX16HVYFtfEp4ZZl2WZNvm15vq2p2cY5zbXl6aFtmYV2FXn92XXBzq3BthLSGgUyEb2Vya4J5VpFqhnJ8YGRun2NxdlVua1aLnHpylnpzZZZ3VolrloFynGh0oZN3lWl3ZHt5ZYp2b55yfLKFUX2DlpZ2Y6BuWIBxrYRmlnN2h7KCsZFtnZZ2n3hznHZzY2lyUoiKaF9sV3FyaVeMfZB3d09fa4p1hLB3nYRzqG9wgraVpmCCcYp2hE2MZmBueXl+UXWEm2VzUYWLZlmMUX+FqYduhWp3X4t2ZHR3g3uAWYtwg41+XbKsXGCJiXB7a5F0eld3fFFripd6Y2ZxqGt1aIx2cZFyo4d1t4+bXW10gJJ6WGKGmXxzsIqNrniJZZJ4g3R9nIFzZKeMand5poJzeo93lp11pKCKXJV2ZIJ4V212lWV2mF9ybXJ1nHN0onlyhbeHibWRolqTTn2aToKeoKejTo6nraCpeES5w43hyIPzXrbKsomkZqquZFetsXeqsXWmWl6fVWGbgLeLfXt/hnl/fHR5jHV8d5F0fZR2Y1uKlleHV7XXeoWCf4eDeouCgHCEeW2DeZOGjXGKbIOIk3SMlIyHmniIZoiHmoiEZnmLX32FbWaGbZqElJqEmWmDZ2qEZ5eDYIyEgVuDYG99poCAk158oZl/iKp1pXB3p4+CrXx1mqVzU3xwaKR4oKJ3X6J8YF9un1xnrG1fh7JcelF+VJN5a1GHS3OVsoiIS3iXrGFcU5p9sYGJsoyLma+TiLqRsFyOZlaFVqGEpqiLikiFSWKDc7F0ekiC06F+aUeFhkNwdDSbrnt8fX6BYniJl2eFcGSFqX57YpSCglyEfImDdo6CsIqElJ2AglmCYm6DnHmHnYiEhad6eWuFq2lbo19gbGKEhkqCnqN1TWduVX93qXNzaXeMd4WCfZWKXKB+nKiFrYB3fbNmnWd9qW5vY6J6U5Z5kHKMlIiGl6dxmqmEo4KDpJGCVJB4fkp/drBqkZyGlX+GrXFmeY6EoZ58X52Bia5ri7N/Y4WGaYaJnWqCrHlyaX6KYpiDXmt7apeEnYaEnHaHkmGBh01/sIeBamiGoGBvqYF8UXptaY2Fe0x/TGZwYmiAYIeDY4qFnpmBroB+mKN4qpCBjrKAhHCHhrRYlnaLfE99YnuIV5F8gkiEWJ+CkHaKc69wmqJ4h4eCsI+GZJuDsIKAkLCDsIaBVndye5eJonWDnY2DfIWBqHZ3fXKCv4Fnn6aIdpCFlm+LhKtxgbJddWiFnpt/VpZ+mXSJkG+MXHiBXlZqpJSCgW2GpqODZoOITGdvT32EnW6EfIyDY36Iqlx7l4qFWX17h3GIamF/ZFx7p2t0nn+GqpR/apyEZ6J9k4+IY42EXYeCgUZ5ekmCWqSIsouIsoeIalSIsYCIYll8ZrF6bUCPdC+SxYF6SWOEsF2RjLiUS3aWSnuVn6uPqKaIh0d7g4WCeoeBhIyHdIuEim6JhGuHla6EZaeBw5CIgH9/gYB/f4GAgIGAf4CBgX+Bf3+BgIGBgIB/f3+AgICAgICAf3+BgIF/gIGAgIGAgH+AgYB/gH9/f4J/gH+BgICAf4CAf4KBgH+AfoGBgICAgX6BgX6CgICAgICBgYCEf4CDf4GBgX+DgYCAfoCDgICFgH+LgH+Nf39/f4CBhX5+f3N7f4R/f3N6f3+bgYGAgYh9gIN+eYR9c4h8jYh9iH1/f39/fYJ/goB/f3WYe32IgoB+kJlNjG10hoCDkl5igYSBgIB/gIF+fn9/gIJ/gX+AgYGBgX9/gYCAgX+Bf4OAgYCBgX+AgIB/gICAgIF/gX+AgH+AgH2QgH+Gf4F/gIF/gH+DgHqNgYCCgH6BgYB/gICAgYCAgX+AfIOAf4CBfX6Uf3+AgH+DgYGAgYCCgH+Af39/gYCFe4OAgH9/gICAf4CCgIGAfn6KgIB/gX+AgH+GgYCAf3+BgYGAgH6DeoR+gIKAgICAf39+gH+CgIGAgYGAgIKAgIGAgH9/gIB/gICBgoCBf4KBf4J/f3+DgX+BgYCCgICBgIGBgHuagYF/gIKAgICBf3+AgYOAgH+BgIB/eYSAf4CAgX+Sf4CAgX+AgIGBf4CCgoB+f4B/f39/fH2CgH+DgYGBf4F+gIGAgIR/e4R/f4KAgIGDgIB/gIB/f3+AgYCAgX+CgIGAh4p0fIN9gYGAgIB+g3+Agn6KgYCAf4CBgX+BgICAgH9/gIB/g3mBgICAf4F/f4B/gIGAgHuDgHuAfn9/gYCBgIF/hoV/f3+AgICBf3+AgIGAg32Afn9/fn+AgICBgH+Af4CBgX9/gICBgICAg4CAgYB/fn1+f4OAf4R+hn1+gIh9h3yBc359kGVwj2Fdi4tvgHOFjYh7dId7f3R7gXV8e4R+foJ+hX6AgICAf4CBgIGAf4CAf4GAf4GBeoJ/fn5/j5drf4CBgIGAgX+AgH+AgYGAgIF/gIF/gYCAf3+AgYF+gICAgIB/gYF/gYB/gIB/f4F/gYGAgICBgIB/gICAgIF/gICAgIB/f4F+gIGAgX+Bf4CBgICDf4GBgICAgICCgH+EgYCEgICBf4GCf3+BgYGEf4CGf4CMgoCMgIGBgYCChn2AgXV8gYZ/gXZ+f3+Tf3+Cf4d9f4WAeYV8doZ8ioeAhnt/fn9/fIN/g4F+gnSOeX6IgIB/hYZah3J1hH+BiGtigIN/gH+AgICAgYB/f3+Bf4GBgH9/f4GAgIF/gICAgYJ/f4CBf4F/gIJ+f4B/f3+BgYB/gICAf4CQgIGKgYGAgn9/gICEgHuLgICCf4CEf4KAf4CAgX9/f4F/fYJ+gYGBfn+Nf4CAgICDf4CCgICCf4B/gYCAgICDfoJ+gICBgICAgYCBgH9/fX6IgYB/f3+Af4CGgIGAgYCBgH9/gYGGeoOBgH+AgIB/f4CAgICDgYCAgH+AgICAgH+AgICBf3+Af4B/gIB/gYJ/gX9/f4GEf4GAgICHgIF/gH9/gHuRfoGAgH+AgIB+gX+Af4R/gICDgYCAeoN+gH+AgYCPgX9+f4GBgIB+gYCAgoF/f39/gYGAfn6EgYCAf39/gYOBgIB/f4SAeYJ+gYJ/f4CDgH+BgH9/gYGBgIB/f4CBgH+AgoJ4foF/gH+Af3+Af4CBgIGMgIF/gYCAf4CAf39/f4CAgIJ+g36CgICAgH+AfYKBgIB/gnqGgXt/gYB/gIF/gICAhIOCgYGAf4GAgICAf4CAg36AgICCgYCAgICAgIF/gYCBgIF/gIB/gICAg4CBgYB/fYCAgYV/gYd/hXx9gYh+hXyBdICAiG1shnBeh4V2gXSHioZ9dYV7gXR8f3d8eoN+foKAg4GAgIB/gYB/gH9/gYF/gH+BgH9/e4N/fX9/iYxsgYB/gX9/gICAgIGAgIB/gH9/gX+Af4GAgIB/f3+Bf39/gICAgH+Af4CAgIB/gYB/f4CAf4B/f4CAgH9/gH+AgIB/gYCAgX9/gH+AgICBgYCAgICBgH+AgIB/f4CCf4GDgIGFgICBgH6CgYGAgICFgICIgH+JgICMgH+AgX+BhH1/gHV8f4WAgXN9f4CNgYCAgYd/gIN+eoR7dIR8i4Z/h3uBgH+AfIJ/goB+f3KNenyJgoF/fn1ihXN2hH+DhXNhf4OAgIGAgIF/f4B/gYB/gH+BgICAgIGAgH+AgIF/f4GAgYB+gICBgH9/gX9/gYF/gICAf4GAf4CLf36Kf3+AgYGBgICBgXuLgIGBgYCCgH9/gYCAf4GAgYCBfYF/gH+BfX6LgYB+f4CEgX9/gICAgIGAf4B/f3+DfIGAgICAgIB/gX+DgYGBfH+IgICAgYF/gICIgH+Af3+BgIGBgH+FfIGBgIB/gYCBgIB+f4CCf4CBgIF/gIB/gYF/f4B/gYF/gYF/goCAf4KAf4GAgH+DgICBgICFgH+AgoB/gXiMgoB/gICAgICBgIGAgYOAgICBf4CAfIGBgIGBgYCOf4GAgX+AgIB/gICAgX9/f3+Bf3+BfICGf4CCgICAf4J/gH+BgYN+fYJ/f4SBgoCCgIF+gIB+gH9+gICBgYCBgIF/f393fIJ/gIGAgYB+gYGCgYCKgH+Bf4CAgYCAgYB+gIGAgH+Ag3yBgIB/gIGAf4KAgYCAgHuGgHl/f4B+gH+AgYB/hIOCf39/gYGAgIF/gIGAg32DgIGBgIB/gICAgYCBgH9/f3+BgIB/gICAg3+AgoCAfn1/f4V/f4SAhn2AgIeAh3uDc39/hXFsgnphhYF4gXOFiYZ+d4R8gHV9gXZ9fIR9fIN/g4CCgICAgICAgYCBgH+BgYF/gIGAfIJ/fX6BhohtgIB/f4CAgIB/gH9/gH+AgIGBf4F/gX+AgIF/gYB/gYF/gYCAf4B/gIB/gIB/f39/gX9+gH+AgYB+gYF+gYB/gIB/f4B/gICAgYCAf4GBf4CAgICDgIGDgH9/gYCDgX+BgYCEgX+Af4GBf4B/gICFf4CIf4CIgn+KgYB/f4GBhX1/g3Z9gYWBgXR9gH+Kf4CAgIV+gIWBeoN+eIN9iYmAiHuCfn5+e4SCgoCAgm+HeH2JgX9/e3hphnB1hICBf3hlgYKBgICAgH9+gIB/f4F/gYGAgYF/gX9+gICAgH+BgIN/f4CBgYF/gIB/f4F/gH9/f4CBgX9/gH+Jf4GJgIB+gYB/gICDgXmJgH+Df4CCgYB+gICAgH+Af39/fIKAf4CCe36Kf4CBgICEf4GCgICBgH+AgYCAgICEfoJ/gIB+gH9/f4GAgX9/fn+If4CAf4CBf3+GgIB/gIGAgIB/gICFfIKDgIB/f4B/gYB/gYCFgIB+gH9/gH+Af39/gYCAf39/f3+BgYCAgYKAgIB9gICFgX+AgIGHgYCAf4GAgXmKf39/gIB/gIB+f4B/gIOAgICCgH9/fIGAgH9/gX+KgX9/f4GAgIB+gH+BgoF/gIB+gIF/fH2FgICCgICAgIJ/gIF+gIN/e4J+gYKAf4GDgH+BgIF/f4GAgIB+f4GCgICBfXx7fYJ/gH9/f4B/f3+DgX+JgIF+gX9/gICBf4F/gH9+gIB/gniCf4CAgH9/fYCAf4F/gXuGgXuAgYF+gICAf4B/hIOEgYCAgX6AgICBgX9/hH+DgH+Cf39/gICAf39+gIGAgIF/gIF/gIB/goGBgX9/fn+AgYWBgYeAhH1+gIeAh3uGdoF9g3VtfYJohIJ6gXKEiYh+d4R8g3V8gHd9eoOAfoJ/g39/gICAgIF/f4B/f4B/f3+AgH+AeoF/foCAhIFtgICAgIB/gIGAgIGAgIGAgH9/gH+Bf4B/gX9/f4F/f39/f4B/gYB/gYB+gIB/gIF/gIGAgYF+f4GAf4CAf4F+gIB/gYB/gH9/f4CAgX+BgICAgYCCgICBf4GAf4CCf4CEf4CGf4GCgYCCgYCAf4KEf3+Hf3+IgICKf4CAgICAhXyCgnR7gIiBg3N7f4GMgICBgoV+gYV/eYN+eIJ7jYqAiXeDfn+Be4OAg4GBg2uHc3uKgYGAdnNxg3BvhH+Df31mgYKBgIB/gIB/gYB+gYB/f3+Bf39/f4B/gIB/gIB/gYOAgH9/f39/gX9+gX9/f4CAgH+BgIF/gH+Lf36IgYGAgYCBf4CCgXaIgYCDgICDf4B/gIB/gIF/gYGAfoJ/gICCe32LgYGAgH+FgIB/f4CBgIF/f4GAgYCFfYKAgICAf4F/gICCgICAeX2JgH99gYB+f4CHgIGBgICBf39/gICHfIGAgYCAgYB/f4B+f3+DgYCAgYCAgIGBgYGAf4B/gYF+gIB+goGAf4KAgYCAf4GFf4CBgIGGf4B/gX9/gHWJgIF/gYB+gYB/gYB/gYGAgICBgIGAfIKAgIGAgICLf4F/gH+AgIB/gYGAgoCAf3+AgIB/en6HgICAgYB/gYKAgICAgIKAfICBgIOBgH+EgIF+f4B/gX9/gICBgH+BgIB/e3l+fIJ/gICAgIF9gICDgICIf3+Af4GAf4CBgH9+gYGBgIB/gnmAgYB/gIGAfYOBgH5/gXiHgXl/f39+gIB/gIB+hoWEf4B/f4GBgH+Af4B/hHyCf4GDgYF/gICAgYF/gICAgX9/gH9/gIB/gn6AgoB/fH6AgIWAgIaChHyAg4qBi3aHc4B9gHdpfIRqhYB8hG6DiYh9doJ8gnN8gnV8eoN/fIOChIGCgIF/gH+AgIGAgYGAgIGAgIGAfIJ/fX2AgX9wgICAgICAgH+AgICAf4B/gICAgIF/gYCAf4F/gH+AgYF/gIB+f4CAf4B/gIB+gYB+f39/f4CAgYB+gX99gX+AgYB+f4B9gYF/gICAgIGAgYB/f3+EgH+AgYB+gICCgYCCgIGFgYCAgICCf4CAgX+DgH+IgH+IgYCJgIB/gX+BhnuAgnV8goiCgnJ5f3+NgICBgIV/gIWBd4V/doN8jox9jXWDf36AeISBhICBg2eCbHmNgX9/d3F4gHRshn+BeoBof4KBgIB/gX9+f4F/f39/gIGAgIB+gYF9gYGAgICAf4KBgIF+gYB+f4F+f4F+gYB+gIGBgH+AfoCKgIGKf39/g4CBgYCCgXSHf4GBf3+CgYB/gICAgH9/f4B/eoKCgYCBdn2NgH9/gIGEgYCBgX+AgX9/gX+AgICDe4KDgIB/gYB+gX+BgoGAd3yKgYGAf4B/gX+FgH9+gYCAgYF/gYCFfICCf39+f4B/gYF/gICCf4B+f4F+gH+AgH9+gYB+gIB/gYGBgYCCgYOAf399gX+FgIF/gICGgYB/gYB/gnSHgX9/f39/f4B/f4B/f4OAgICCgIB/fIGAgH+AgYCMgH9+gYCAgYB+f4CAg4CBf4CAgX+AeH2GgICCf4CAf4SAgH9/gYJ/e4J+gIWCgIGFgH+AgYB/f4B+gIF+gICCgH+Ae3mDfIKAgIF/gYB+gH+EgH+KgYF/gIB/gYB/gYF+f39+gIB+gHp8f4B+gICAfYGAgYF+gnaEgXp/gYF9gIGAgYB+h4eCgYB/gIB/gIF/gYCAhnqDgX+Cf4B/f4B/gICAgICBf4F/gX9+gYB+hIGCgYCBfX2AgIiCgomAhn2Agop/jnSHdH97fXpreYhxhoF9gmp/i4p9doR9gnV6gnR9d4SBe4OAhX+CgH+AgICAgH9/gH+AgH+AgX9/eoOAfYCBgX1zgIB/gIB/gIB/gICAgX+AgIF/gH+Af4CAgYB/gYCAgIB+gYB/gYB+gYB+gYB+f3+AgYF/gIB9gH9+f4F/f4B+f399gYF+gH9+f4CAf3+Af4B/gIGCf4KAgIB+gH+CgICFgICHf3+CgICDgX+Bf4KDgICIgIGKgH+NgYCAf4CAiXuBgnJ6gIyDgnR4gYCRgH+BgIV9f4eCdIaCeIN7kI53jm58fX+BeISAhoCEhGR7ZXmKgYGAeHGDfX1qhoCEeIZtgYOBf4CAf4F9gYB+gYF/gH+BgIB9gH9+f39/f4F/gYSBgICAgIB+gX99gYB/f4B/gICAgIF/gYCNf36JgYGAg4GDgICEg3GEgICDgYGBf399f4F/gICAgYCBe4OAfn+Ccn2Nf4F/f3+EgH+BgIGBf4F/f4B+gICFeoKCf4B/f4B8f4GBgICBcn6JfoB9gYCAfn+HgICAf4CBgH+AgH+IfIKCgIF/gYB+gIB9f4CDgYB/gH9+gYF+f4GAgIGAf4B9gH9+hIGBf4ODgYCAfn+GgH+CgIGIf4B+gYCAg3KGf4B/gIF8gIB9gIB9gYOBgICDgIF+e4GCgIGAgX+OgYF+gICBf4B9gH+Ag4GBgH6Af4GAc36FgICCgIB/gYOAgYF+f4SBfYGCgYWBgIGEgIF+gIB+gYF/gH+AgICBgIF/fXiKeYOAf3+Af4B9gIGDgYGKgH9/gICAf3+AgIB9gIF/gX+Af3x+gIB9gH+Ae4KCf4B/gnSEgXl+gIB9gH9/f4B9h4WAf4GAgH+CgICBgIGAhnmBgIGDgYB/gYGAf4B+gYB/gH+Af4F9f39/hH+Bg4CAfH6CgYmBgImDhnqAhI1+km2Ccn58e4FseIh3hoJ/hWh6i4l6dYR6gnJ6gXJ8d4Z/eoWDhYCDgIB/gIB/gICAgIB/gYF/f4F/eoF+fH2AgXh1gIB/gIB/gIB/gH+AgIF+gH9/gYF/gX9+f4B+f4B/f4B/f39/f4CAf39+f39+gYF/gH+Af4B/gIJ8gX9+gIB/gIF+gIB+gIB8gYCAgYGEgICAgICEgX+Af4B/f4CEgX+HgIGHgoGDgYCEgIGDgH+Df4CJgH+KgIGNgIGBgYCDg319gn53gYd9gX11gIGPgICBgYN9gYZ/d4N8fYB6goZwhHdzgH6Ae4F+g4OAhnJuZ3x8goGAeW+Nc49yg4CDcJJ2f4GBgYB/gX9+gIB9f3+Af4CDgYCAgIF+f4B/gX9/f4KBgIB/gIF/gIB/gIB/gYF/f3+Af4B/gIGOgIGMf3+AgoCAgYCFgnl+gICGf4CBgYGAgX+AgIF/f3+BfIGCgYCDc32GgYCAgICGgICCf3+CgICAgICBgYCIfIKBgYCBgICAgH+EgYCBdX2DgYB/f4B+gYGHgIGAgICCgIGAgIGIgH+BgX9+f4CBgIF9gICEgICAgIB/gH5+gX9+f39/gYCAgIGBgYCCgYOAgIF/goGFf4CBf4GIgYCAgIGBgnh/gYB/gX9/gX9/gICBf4KAgX+FgH+BgICBgYCAfoGPgICAgYGBgX9+gICCgoGBfoCAgIB/d36AgH+DgICAf4KCf3+AgYF/foF/gIOAgH+HgH+AgICBf39+gIB/f4CDgICAfHmOfYGAgYB/gYB/gICHfoCMf4F/gICBgYGBf4CAgYB/f4CBe4eBgIGAf4F/foJ/gYB+gnl9gYB9gIB+gIB/gX9/goN9gX9/gYGDgX9/f3+BhHp8gICDgICAf3+BgX+Bf3+CgIB/gICAgIGAgYGBgX+BfX6AgYeAgod8hH59g4Z4iHJ3foB4cpBzcpGBgn19hHZvgoV0fIF5gX12gnx5eYF+fIJ/hIGCgYB/gIB/gIB/gIB/f4B/gICAf4GAfX+BeW9+gICAgIGAgIGAgIF/gICAgICAf4CAgIGBgYCBgIB/gYB/gYF/gIB/gYB+gX99gH+Af4B/gX9+gIB8gICAgYB/gH9+gH9+gH98gICDf3+CgIGCgICCgIB/gH+AgICEgIGGf4CJf3+Df3+FgX+CgYGGgYCIgYGLfoCMf3+Df4CChHx8f4B3gYV7gYN2hIORf3+DgYJ9gYSAeYB7gIB6fYFvf3pxfn6Ae4J8goCBgntrbX9zgICBfnSOdJR6goGEc5V+gYGBgICAgIB+gYF8gYGAgYCBf39+gIB/gYCAgICAgYKBgICCgICAgH9/f4B/f3+AgIJ/gX9/goKOgYGKgYCAgYGCf4CGgn18gICFgYCCgH9/gIB/gH9/gYCEfYB+f4CEdYCBgYGBgYGFgIGEgX+CgYB/gYB+gX+IfYGCgIB/gIB+gYGEgICCdoF/f4B9gYCAgYCHgH9+gICDgX+Bf4CIfoGCf4F/gX9/gYB7gH+Ef39/gX9/gIF8f4CBgICAgIB+gICAgYGBf4ODf3+Bf4GFgYCDgX+IgIB/gYCBg3x9gIB/f4B+f4B/f4B/gX+Af4GEf4CBf4CBf4B/fYCOf4B/f3+DgIB/gICBg4GAgH+BgIB/d4B9gYGEgIF/gYN/gICAgICBgX+BgIOAgICFgIF/gICAgIGAgIB/gH+Ef4CAgXuOfYB/gIGAgICAf4CEfoGLgYB/gICBf36CgYB+f4B/gYCBeYiFgH9/gYCAfYB/gH+BgXx8f4GAgIF/gIGAf4CAfoF9f4B/f3+Cf4F/gYGBfn56gIGFf4B+gIGBgIGAgYCDgIF/gX9+gX+Ag4CEgoGAfn+AgIR9gIV8gn58hIF3gnhygH54c5N8do+FgH19g4FsfoB0gX94gYF3gX14e4F7fYF9goGDf4CAgICAgIGAf4GAgICAgH+AgH9/foCAenGCgIB/gH9/gH9/gICAgH+AgIF/gIB/gIB/f4B/gYGBf4CAf3+AgYGAgICAgIF+gIB/gYGBf4F+gIB+gIB+f4CBgX9/gIGAgIB9f4CAgYGBf3+CfoCBgIGAf4GBgH+EgYCHgX+GgYCDgIGFf4GDf4CEgIGJgoOKfYCMgYCBgYCDgn98gYJ4gYN7gIN3g4WOgX+DgIJ/f4R+fIB4gX54eHxxen9yf4CBfYB7hIF/hINqdYBsgoCCf3qMdpKCgYKFdZGDgIKBgIB/gH9/f4B+gH9/f4CDgIGBgIB+gIB/gIF/f4KBf3+AgX+AgIF+gYCAgIB/f39+gIGAhIOLgoKLgIGBgoGBgYCGgoF7gICEf4CDf4CAgICAgIF/gIGBfYGAgYCDd4F+gICAgYGHgX+CgICEf4B/f4CBf4GGfX9/f4CCf4CAf3+DgoGCeoB8gH9+f4B/gIGIgICAf4CDf4CCfYCHgICAgX9/gIF/f4B+gICEgYF/f4GBgX9+gYGAgYB/f4CBgIF/goCCgYGAgYB+goCFf4CCgH+If4B/gICDgX99gIB+gICAgYB/gYGBgIKCgYCEgICCgYCAgH+AfIKNgYF/gYGCf39/gYCCgICBgH+CgYCAe4F6foCDgH+Bf4GBgYCAgIGAf3+AgYF/gX+Gf39/f4GAgX+AgICBgYGCgYB/gX+PfYF9gH9+gICAfoCFe4CLgH+Af4CBgICCgIGAgYCAgH+AfYaIf4F/gH+Afn+Af4B/goB7gYJ+gIB+gH9/gYB+fX98gICBgYCDgICAgH+AfoB8goGEgYCBf4CCf3+Af4GCgH+Af4B/f4CAgIKBgYCBfX5/gYR8gIN8gn99goB4fntvhoJ3dpKCd4mIfnx6goZwe392gH94gIN2gYF5fIB6fYF/goKBgIB/gIF/gH9/gX+AgICAgIF/goB/gH9/eXOHgICBgICBgICAgIB/gIF/gH9/gIB/f4CAgYB/f39/gYB/gYB+f3+AgIB/gH59gIGAgH9/gIB9gYB9gH9/gYB/f4F/gYCAgH9+gYCCgYCCgIGAf4GBgH+AgYB/gYGDfoCGgH+HgIGDgICEgX+CgICEg4KGhISKeYKMgIGDf3+Eg358gIN3gIR7f4N4hoePf3+DgYN+gYV+fYF5gIB7eX5ze4Fyf36BfoB9goGCgIhte4NpgIGBgn2Ldo+IgoCDdo2GgYGBgICAgIF+gYB+gIGAgYCCgX9/gYCAgICAgH+AgYN/gIJ/f4KAgH9+f4B+gIGAf4B+gICAg4aNhIOJgH9/goCCf4CFgYB8gX+EgICAgYGAgICAgH+AgH+Df39/f4CEeYN7gIB/goKEgIGEf4CCgYB/gIB+f4CHf4F/gIB/gIB/gYCEgICCe4J5gIJ+gIB/g4KHgICAgYCDgICAfYKHf4CBgIB/f3+AgYB/gICEgH9/gICAf4B+gH+Af4CBgYF+gX+AgYGCf4KAgICAgYGEgYCCgH6HgYCBgYGBhH99gICAgX99f4B+fn9/gYGAfoCEgYCAfn+AgIF/d4CNf3+AgYCCgYF/f3+DhIGBf4CCf4B/fYF4gYCDgIB+gYOBf4CBgYGAgYGAgIN+f36FgYB/gX+Af4F/gIB/f4CCgH+AhIOMf39/gICBgIF+fYGFeoGLgIF/gICCgYCCgH+Af4B/gH+AfIKMgH+BgIF/gIJ/gYF/gYJ5gIF/gYCAgICAgIB+foB9gIB/f3+BgIB/gIGCfn98gYGDf4B+gIGAgYCBgX+CgIF/gYB/gX+BgoCEgX+CfX6AgIR8goR6gn18gX55fX5whIB4do6HeoiHfH98gYlwfX52gn56gIN5gYB3foF6fYF+goCDgICBgH+BgICAgIB/gYB/gICAgH+AfoCAfXiIgIB/gIB+gICAgICAgICAgIB/gYB/gYB/f4B/gIB/f4F+gIB/gIB/f4B/gIF9gH9+f4CAf4F+gIB/gIF+f4CAgX5+f4F+gIF/f4CAgIGBgICCf4CAf4GAf4B/f3+EgICHgX6HgX+Cf4GEgICDgX+Dg4KIhIaKd4KMgX+BgX+ChHx7gIF6gYV6gYN5iYqQgICDgYV9gYV+fIB3f4F6eX11fYF2fn2CfYF8hYKAgolvfoVrg4CDhIKIe4mKgoOFe4iFgIOBgICAgH9/gIB9gH9/f4CBf4B/gIB+gIB/gIB/gIKBf3+AgX+AgIB/gYF/gX+AgIF/gIB/iIeNg4SJgIGAg4KCgICGg4F+f36EgYCDgH9+gIB/gIB+gICDfYF9gH+DeYJ+gYGAgoOGgH+BgX6Ef4CAgICBf4GGfYCAgYCAgIB/f3+EgoGDe4N7f398gYB/gYSHgIF+foGDgX9/e4CIfoGBf399gYF/gIF+gICEgICAgX9/gIGBf4B/gIB/gH9/gIF+g4GCgYOBgIB9g4KDf3+CgX2GgH9+gYCCgn6AgH+AgIB/gX9/gYGAgIOBgIGEfoGAgIKBgIB/doOPgYB+gYCEgH99gICBgoGDf36BgIB/foF4foGDgICAgIN/gICBgIOBfoCAgIGAgX2EgIF/gIF+f3+AgICAgICDgIF+hoaLfYF9gIB+gH+AfIGGd4KLgICBf4GBf3+Cf4B+gYB/gICAgX+MgIGAgIB/fYCAgH9+gYJ8f4CAf4B+gIB/gH9/foB+gYB/gX+CgIB/gH+AfoB7goOFgIB/f3+CgIGAgIGCgH9/gIB/f4B+goKDg4GCfX6AgYZ9f4R8hH19gYJ4fX5whIN7e4mGfYKHf359gYdzfH93gYF4gIF4gX94e4F8foN/hIKDgIB/gIB/gYB+gICAf4B+gYB+gIB+fn5+f3uIgIB/gICBgIB+gH9+f4B/gIB/f4B+gIB/gIB/gIB/gX9+f4B+gICAgX99gH98gIB9gYF9gH98gYF+gH9+gX9/gIF9gYB/gIB/gICAgoGCf4CAf4KDgX+CgIB+gICDfoKGf32Hf4CEf4CGgIGDgH+FhISFh4iLc4KNgIGDf4CDhX17gIF4gYZ6f4B3jJCQgH2DgIh9gIh/e4F4f4B5eXx1fIFzfH6CfYN9hYGEgYt0goNqgoGDhISGfYSKhIGEfIaHgISAgICAf4B9gYF9gIF8gH+DgYF/gIF+gIGAgIB/gISBf4F+gICAgIF9gH9+f4B/gICBgH+AiY2Oh4iKgH9/g4CEfYGFgn6BgX6Ff4GCgIB/gICAgICAgICBfYF/gICCd4R9gYB/g4SHgICEf3+DgIB+gIB+fYGHfYJ+f4GAgIB/gH+Eg4CDe4J8f4B9f4B/hIWIgH+AgICBgIF/eYKHfIF/gYB+gH9/gH9/gIGDgIF+gICAgH+AgYCAgYB/gIF9goGAhIGCgIOAgYB9gYKDgIGBgHyIgIGAgoCChH2CgYF/gIB8gIF+f4CAgISAfoCDgYCBfYCAgIB/b4KOf4B/gIGCgIB+gH+BhYGCfn6DgH9/f4J3f4CFgICAgISAgYCBgIN/f4F/gIN+gH6DgH9+gICAgYF/gIB/gICBgICBiYmNfYJ9gIGAgIF+eoCFcoKNgH9+gICBgH6CgYF/f4B+gH5/gXmOf4CAgIB/f4GBgH9/gYF9gYB+gYB/gIB/gIB8f399f4CAgH6BgIB/gICAf4F9g4SFgYB+gIKCf3+AgH+BgIB/f39+gX6Ag4CFg3+Ce31/gIV7god6hnx8gIF5fYFxg4F6fIWJfoCHfYB8gYl1fn54f4B6f4J4gH54fYF5fIJ/hIKDgIB/gIB/f4CAgIB/gH+Af4CAf4CBfH+AgYCIf4CAgIB/gICAgIF/gYB/gIB+gIB/gH9/gYB+gIB/f4F+gYB/gIB/gIF/gH9/gX98f39+f4B8f39+gYF8f4GAgH99gIB+gIB+gYGAgYGCgIB/fYCBgIGBgICBgICEfICGgnqGgYGDfYGFgH+DgoCEhYSFiIyKboKKgH+BgX+Ehn15foJ5f4V5f4N6j5SNf3+GgYd7gIh7fYF0gYB4eHt2fIJ2fn2CfIJ9iIOBgYx5ioZuhIGEhoWFfoCOgoKGfYSHgIWAgIB/goB/f39/gX9+gIGBgH+AgIF+gH+AgICAgIR/f4CAgYJ/gH9/f4F+gIF/f4CBgIF/jJCMiImHgYB+hYGCf4KGhH+BgH2DgICDgIF+gIB+gIB9gH+EfoJ9gICFeIR9gYGBhIaFgIGDf3+EgIB/gYCAfIGGfYB+gX9/f4CAgX6FgoGEfoR7gIF8gIB/hYaGgIB/foGEf3+BdYKHf4F/gIB9gIF/gYB/gIGEgH9/f4B/gIGBf4B+f4B/gIB9gIGAg4GEgIWBf398hIKEgICBgXuEgIB/gYGDhXuCf4B/gH98gH5+f4B+gIN/fYKDf3+AfoF/gICAa4OMgYF/gn+DgIB+gX+ChYKCf3+BgIF/g4F4foKEgYB+gIWAgICCgISAfoGBgIN+gXuDf4B/gIB9gH+AgICAgIGDgIB+io2IfYB9gH9+gIB+eIKHbYOJgIGAfoCCf3+CgIB+gYB+gH+AhHSMf4CAgIB/fYJ/gIF+gIR9f3+Bf4B+gIB/gIB/foB9gIF/gH6CgH9+gYGAf4B8hISEf4F9foCBgIB/gICBf4F/gYB/gICBg4ODhIGCe3yAgYh7f4Z5hX16gYF4e4JxhYR8f4OKgH6FfYB+gIp3e3x3goB4f4F6f4B3e4J5e4WBhYKEgICAgICAgIB/gIB/gIF+gIB/f4J/f39/goGKgYCAgIB/gICAgIB/gICAgICAgIB/gIKBf4GAgIB/gX+AgX+AgIGAgICBgYGBf4F9gIB+gIGBgYGDf3+BgH9/gH+CgICCgICDf4CAgoGCf4F/foGCf4GEf3+Af4KEfoKFgH2BgH+Ef4GEf3+DgX+Cg4F+iImAcoGAgYCCf36DfYF6f4x9f3t5fY1/i496f36Bfn96gYJ7h314jH18cHN+dox7gH5/gn97goB/fZeCmId4gYGBgIGBgYGLfYOCfoaKgIB+gICBf4CBgYGCf398gIGCf4CBgH+DgIB/gICAgYF/f4GCf3+AgYCBgYB9gICBfoGDgICAiYx8hod/gIB/goGBfYCEgoSBgH2CgIGDgH+AgICAf4CBf4CCgn19f4GEgoR5gICBg4WBgX6EgH+DgYB/f4CAfYKDgn99f4F+gH+Bf3+DgYCDhoN7gH+BgYGAg4aBgICAgICDgX+EeIGBhIB8gICBgH9/f4CCgIGEgIGBgYB/gH+DgIB/gIF/f4CAgYCBgoCAgYF+gYF+goKAgICCgHuAgH+Bgn+Cg4KAgH+CgH+AgIGCgICAgICAfoCEgIGChYB+gIB/b4F8f39/gYGDgICCf3+CgYGBf3+BgIB/jIR+foCEf4CBgYB9f3+CgIB/hX9+f35+gH6AgYB/f4CBgICBgICBgIGBgICAhoh9hH58gICAgH+BeIGBc4B+gICAf4GCgYCBgH+Af4GBgH+BhHiEgIGDgICAgYCAgICBgImAf4WBgYCDgICBgICAent/gH+AgH6CgIGAf3+Ae4Z/g4aDgYB+gIGDgX+AgICCgX+AgICBgH6Bf4CCgoCBgH98f396f3x5f4J5fHh7c496jYOCfYKLf4OHd3qBfpV/c3d9jH19fo5+gIt6hn56gH98gIGBgICAgIB/gICAgICAgICAgICAhX6BgIB+gYGGgICAgICBf4F/gICAgH+AgIB/gICAgH9/gH+AgIGBf4F/f4GBgH9/gX+Af4CCgn9/gH98gH+Cf4CCgYCAgIB/gIGCgIGCgICCf4CBgYCDgH+Bf4CAgICDgIGEgICDfIKBgHx/f3+Ff4KCgIGDgn+DgoJ7hYp7cYF6gIGDf4GDfYR5fYyBgH16f4uAiI50f36DgH56gIB6iHt4in19c3eDeYp/f39+g399goF9f5CGloR/g4CBgYN/gX6HfYCAgIOJf39/gIB/gICCgICCgYF9gICCgYCCgYGBgICAgIB/f4B+f4CCgYCCf4CCgIGAgH9/gICCgIB/h4x4hYd7gIB+gYGAfYKDg4J/gH6CgIKFgIGBgICAgYB/gH+Cg4B9gYCDhYN6gYGDg4WBf4GDgH6Cf4CBgICAfYKBgn9+gIB/gIGDgH6Cg4CBhoN+gIGDf39/goWBgIB/foGBgIGEeIB8g399gYCBgICBgIGBf4GDgH9/gICCgYGDgIB9gH9/gYCAgYCEgYGAf4B/gH+AgoB/gIGBgX1+gIGBgYKCg4F8goGCgIGDgICAgIB/f39+f4KCgICDg35/gIB/cYF3gIGAgX+CgYCBgIGAg39/gH+AgICAi4GBfoGCgIB/f4B/gICBf39/g36AgH6AgH1/gICAgYGBgICAgIB/gIKDgICAhIl6hH9+gICAgIGBeH+AdIF4gIB+f4CDf36Bf4GAgH+AgICChXl9gH+BgIB/gX9/gICAfoeBgISCf4CBgIB+gICBent/gICAgX6CgICAgoCCfoWCgoN/f4B9gICBfoB/f3+BgICBgYGCgYCCgIGCgICAfoB9gH15gHx6fYJ7fXp9dY1/ioKDgoKIgYGDenuEfZCFd3eAint/foqAfYl+hH55gYF8f4J+gICAf4CBgIB/gIF/gICAgIB/hH6Bg4B+f4GDgIB/gIB/gX+AgICAgIF/gICAgICBgICAgICAgH+AgICAgICBgICAf4GCgICCf4B8f4F8gIGCgICBgIB/gIB+gYCBf3+BgICCgYF/gYKDgIGAf4KCgIKEgH+BgIOEfoGDf32AgICDfYCCgH6Dg3+Eg4F+hYh8cn94gX+CgX6BfoF8foiBgHx7fomDh4xzgICCgH58gYB6iX15iH1/d3eDeoiBf3+AgIB7goF9gYmIkISDgX+BgIOBhH2DfoGCgoCHgIKAgIB/gICCf4CCgX97f4GDgICAf4CBgIB/gICAgYJ/gICCgIGBgYB/f39+gIJ+gIGBgICAhop3hIZ7gYB/g4CAfoGBgn+BgX2Cf4GDgH+BgICAgICAf4CDg35/f4KEgIF7gYGBg4Z/f3+Df4CCgICAgIB/foGAg39+gIJ+gX+BgH+DgYGBg4B/gH+CgIF/hId+f4CAf4GBgH+DeYF8hH9+f3+BgIGAgH+DgYOEgIGBgH+AgICDgH98gIF8gIF/gIGBgoCAgYGAgIB+goJ/f4KBf35+gICAgX+BhH99f3+CgYCCgYCBgH+CgIGAfYCDgIGBg4B/f3+BdH91gH+BgIGBf4CBf3+CgoJ/gH+BgIB/hoCCfoGEgIB/gYF+f4CCgICAg4CBgIB/f36Af4B/gICAgICCgYB/f4GDgIB/hId6hH5+gIB/f4CCeYB9doB4gH9+gIGBf4CDgYCBgYCAgX+Chnh7gIGBgH+AgYF+gICBgYSDfoKCgICBgYCBgYCCfXyAgICAf3+DgIB/gICBfoOBhIaAgYB+gIGCgH98f3+Cf4CAf3+Bf3+BgIGAg4CAgIB8gX98gH17f4F8f3t+d4mBhoKDg36Fg3+Ee4GEgIuFd3mBiH5/foqCgIp+hH18f4F+gICAgIB/gYB/gICAgH+BgICAgICBg4CCf4CBgYWCgIB/gYB/gICAgIB/gICAf4B/gIB/gIB/gIGBgIB/gIB/gIB/gIF9gICBgYCDgX9+gH96gH+CgH+DgICBfoB7f4CBgICBgYGBf4KCgoGCgICCf4CAf4CDgYGCgIKFfYGCgX6Bfn6Ef4GCfoCDgn+FgoCAhop7d4B1gICBf4CBf4F8gIaBf359f4eEhIhxf32CgIF9gYJ7h3x8hX2AeHyFfIeCf36AgH97hIB+gYWHioKGg4GCgYZ+hHuDfYGBg36EgICAgICAgYCBgICCgIB9gIKDf4GBf3+CgYCAgIB/gIB/f4GCf3+Af4CBgYF/gX9/f3+CgIB/hIl1g4R4gX9/g4B/foKDhn5/f36BgYOFgYGAf4B/gIB/gICChH9+gIOFgYF7f3+Cg4WAfn6Ff36Cf4CAgICAfIGCg39+gIB9f4GBf3+Agn+CgYKAgICCgH+Ag4WBgYB/gICAf4CCfYB6gYCAgIGBgICAf4GBf4OEgICAf4GAgn+Cf4B4gIF7f3+AgYGDgoF/gIJ/gH9+goGBgICEgH2AgICAgX+ChH59gYGCf3+Bf4CBgIJ/gIGBfYKDgH+CgoCAgYF+dYB0gICAgn+DgICCgX+ChH+Afn+CgICBhIGGfoGBgICAgIJ+gICBf4CAgoCAgH+BgX6AgYCAf4KCgYCAf4CAgIKEgICAgod4g399f4CAgH+AfIF6eH91gYF/f4CBgICAf4CBf4CBf4CBhHh6gICBgIF/f4B/gYCAgIGFgYODgIGCf4B+f4CCfX+CgICBgX+CgICAgX+Bf4OEgoWAf4F+f4GCf4B8f4CBgYCAgIGAgH+DgICCg4CBfn5/f4B6f358f4B7fXx/fIiDgoCFhHyEg32CfoOFgYaHe3yDhn6CgIWCf4d/hH56gIB7gYB+gICAgYB/gICAgIB+gICAgIB/gYCBgYCAgoaCgYCAf4CAgIB+gIB/gIB9gYB/gICAgICAgH9/gICAgYB/gH+BgIB9gYCAf4CBgIF9f4B6gICCf4GCgIB+gIB8gYCBgICAf4CCgYGAgYCBgICAf4CBgYOFf4CBgISFfYKBgHyAfX+GfoGCfn6Egn6EgoKAiIl8fIFygn+DgH+AfoB8gIWDgH97gYWDhIhyf3+BgH98gYF6h317hX+AeX2EfYSDfH6AgIB8hYB8h36KhoGGg4CCgYN/hXqAf4CAhH2EgYOBgICAf4GBgH+DgH97gYOEgICBgYGAf4B/gIB/gIN+f4CCgH+BgoGBf4B/f4F9f4GBgX99hYh3goB6gYCAgoB/fYCBhH2AgX6Cf4OEf4CBgoB/gICAfn+DgX5+gIOFfoJ+gYGBg4WAf4CDgH+AgYB/gIB/foKBgn9+gIJ9gX+AgX6Cg4GCfoGBgICCgIGAhIeAgIB/f4GCfoCEgIF5gX+AgICBgH+AgH+DgIOGgICAgH58gIGEfn94gH98gYGAgYCCg4B+gIJ/gYGAgYCBgYODgH2BgIGBg4GChXx+gn+DgYGBgIB/gX+CgIKBf4GBgIKCf3+BgICAe4BxgIGAgoGBgYCBf4CAg4F+fn+AgIB/goGFfoGCgICAgYB/fn6BgYKBgH+Df4GAgH6BgICAgICCf4CBgIB/gYSDgIB/g4Z4g39+gYB+gYGBgH97fIB1f4B8foGCgH6CgICAgIGAgX+ChXt5gYCBgICAf399f4CBhX2GgICCf3+BgICBgICAfX+CgYB/f36BgICAg3+DgIGEhYV/gYB+f4GBf4B6fn6DgIGAgICCgYCBgH+Agn+BfoB8gn98gX59f4F+gH2Be4SFfoKDg3uDhHuBgYaDhIOFen6ChH2Af4aDgIeAhH98foN8gYF/gIB/f4CAgIB/gICAgICAgIB/gX6Df4CAg4d/f4B/gIB/gYCAgICAgIB/gYCAf4CBgIB/gICBgIB/f4GBgIGAgH9/f4GCgYGDgYB/f399gICBgH+CgYGBf395f4CAgX+CgYGDgIOCgYKDgYGBf4CDf4KFgYGBgYSGfICCgn2CfH+DfYGBfn+DhH6HgYOBhYh5gX50gIGBf3+Bf4F+gYSCgX59gYSEgoVzf3+CgX9/gIB6iH18gn2De3+GfIWEfH6BgH55goB7h36FgoOGhICAgoV8hHp/fX+AgnyCgIGCgIB+gYCCf4GBgoF+gISEgIGBgH+BgICAgIB/gYGAf4CBgYCAf4CBgICAgH99gX+Df4F/hIZ2gIJ7gX9/hIB+foGBhXx9gX2BgYKGgICBf4B/gICAf36DhIB/gISEfYB8gICDgYR/fH6Ef3+CgICBgIB/fICBgX+AgIGAgYGBgH6Bg3+Ce4KBgYCBgH9/goZ/gYCAf4CBf36Cf4B9gH+CgYGAgIF/f4CCgYSFgX+Af4B7gX+EgIB5gIF7f3+AgIGCgn99gYGAgYB+gYKCgISEgX2AgH+Agn+Chnx7gICCf4CBgICAf4CAgYKBfYCCgICBgX+BgICAfX91gH+AgX6Cf4GBgICAg4B/fX+Bf4CAf3+GfYGCgIB+f4F9foB9gYKBgX+AgoGAgH+Bf39/gIGCgYB/gIB/gIKGgIB/gYR4hH9/gX9/foCCgYB7fIB4gYB9gICBfoCCgH+BgH+AgICCg3p5f4GAgIB/gIF+gICAhH2EgIGDgICCgIB+gYGCf4GEf4B+gn6Df4B/gX+EgIGFg4R/f4B+gYGBfn6AfYCCgH+AgH9/gH+BgoGChX6BfH9+f4B7gH98f399f36AfYOFfoCChXp/g31/f4WBg4GGfH6Egn6DgoSEgIWBg316f4B7gX99gIB/gIB/gICBgIB/gIB/gICBf4CBf3+BgoZ9gICAgIB/f4B+f4B/gIF+f4B/gYB/gICAgICAgH9+f3+AgYB/gIF8gICBf4CBgICAgIB+gYCAf4GEgH+CgIB8gICAf4GAgICFgIKCgYKAf4GAf4GDgYOGf4GAgYWEfoF+gH2AfX6EfYGCfX+Cg3uHg4KBgIV3f394gn6BgX5/fYB9gYKDgX57gYKDgYRyfn2BgX9+goB7iX6Agn2Ae36HfYGFen6AgoB8hYB6hXyCfoSHhH+CgIJ8g3t9f3+BhHqAgYKDgICAf4CDgH+Df4B/gIODgH9/gICAgIB/gIB/gYF+gICBf4GAgICCgIB/gIB9f4CEgIB9gIR2gYN9gn+Cgn9/fIGBg4B7gH6BgYWHgICAgICAgH+AfYCBgn+AgoWFfoF8gICCgIN+fX6Df36AgICBgIB/fYGAhH6AgIKAf4CAgH6AhICAeoSCf4CCf4B/foN+f4B+foGAfoCCfX9+gH+Bf3+BgH+BgICFgoaGf4GAgYB9gYCGgICAgIF+gIGAgICCgoF+gYJ+f4GBgYKBgIKCgn2CgIB+g4CAhH57gX+FgICBgX+AgYGBgYGDfYGAf4GAf3+CgIF/fn91gICBgoGCgYCDf36AhH99fX6BgYB/fIOJfYCAgICAgoF+fn9/gYGCfn6Cf4F/gn2CgYGAgIKDf4B/gICAgYWEgIB/gYR2g35+f4F/gX+Bf39/fH14f39+fYCCf32AgIGBf4CCgICChX15gYB/gIF/gYB9gYCAg35/g4CAf3+DgICAf4CCf4CEgH9/gH+BgYCAgn6Cf3+Ff4J9gICAfoKCfoGBfX6CgH+AgYB/gH6BgH9/g36Afn99gn57gH59f4F/gXyCfn+Ge4GCg3uAg3x+gIN9hIGEfH+Eg32CgoOCf4eAhX99gYJ6gIB+gICAgIB/gIB+gIB/gIGBgIB/gH+BfoGAg4R9gIB/gH+BgICBgYB/gH+AgICAgICBgYB/f4CBgIGAgYCAf3+AgIB/gX+BgYCDgYCBgICCgICCgH6CgIKBgICCgH9/gH9/f4GEgYOBgoCAgICBf3+DgYKFgYCAgoaFfIGAgn6Ae3+DfICBfX+DhX2FgIKBfH94fn54gX+Bf39/foF+goOCgH58goN+foV1fn6Agn+BgH55iHyGgX2EfoCHe4GGeIB+gXx6gX96hIB9eoOEhYB/f4N7hX19fX+AhH6Ag4GDgIGAgYGBgICCgICDgoOEgX99gICAgICAgIB/gIF9f4CAgX5/gYGDgH+Bf4B+gICDgIF+f4N2gYN+gH+Bg4B8fYCAg4B6gX6BgYOFgYCBgIB/gYGAfn6Cg36CgYSEfIB8gIGEfYJ/fH+Df31/f4B/gIB9fYGAgoCCgYGCgIB/gX2Cg3+AeYGAgYCBgYB/f4KAgICBfYKCf3+Afn9/fn6CgICAgIF/f4CCgYWGgICBf4B/gX+EgICCgIB/f4CCgoGAgoB8gYJ/gX+CgoKDgYOBgX6AgIB/g4CAhX54gn+EgICAf4B/f4GBgoOBfYCAgoKBf3+AgH9/fH12f4CAgn5/f4CAgH9/hIB9fICAgICBeoGHfoF/gH+AgIB9f3+AgYKBgICCgoGAgX+BgICAgIKEf4B8gICAgYSGgICAf4R5g4CCgIB/gICBfn5+fH96gYF+foGBf4CAf3+BgYCAgX+Dg313f4GBgH9/gH58f4CAgn6AgH9/gYCDgH+AgX+AfoGEf4F9gH6BgICAgn6DgH6HfoB+gICAgIGAgH+Afn+CgIJ+f4CAgICAgX+BhX1/fIF8gH57gnx+fH9+gX6EfHyGfYCAhH59g39+gIR9goKCfYGFgX2CgYGBgYSChHyAgH97gH59gIB/gICAgX+BgIB/gH9/gIB/f36BgICBfoR7gICBgYGAgICAgICBgYB/gH+AgICBf4CBgYCAf4F+gH+Cf4B/f4F+f4GCf4CAfoGDgICDf4CAgIGDgH+Df4GBgICAgYF/gYGFgICCgIKBgIF+foCDgYOGf4CAgYSFfYB/gXyAfX+CfIKDfYCBg3qHg4SBfoJ7fn56gX9/gH5/e4B+gYKAgXx7gIF9foJ0fn2BgX2AgX15hH6Ggn+CfoCHfIKHd39+gnx8gH55g4F8fIOChIB/f4N9goB8f3+Ag359gYODgH+Af4CCf4CDgYCCgISDf4B9gYB+gICAgICAgn9/gIGBgYGAfoCEgIGBgYJ7gH+EgX+AfoN4gIN8gICBgn98fIGAgoB7gn1/gYWFf4GCgICBf4CAfoGAgICEgYWDfIB6gICDgYKBfYCCf3+AgYCCgICAfH+AgX6FgICAgYB/gXx/hICBgIB7gYCCgIB/gISBgIB/f4CAfn+AfX5+gICBgICBgH9/gH+FgoWEgICAgYCBgX6Ff4CEgH+CgX+Bf4CBgX98gH9+f4GCgIKCgYOCgn2Af4B+gn6AgoF5gH+FgIB/f4CAf4B/gYCDf4GAf4F/f3+BgICAfn14gYCBg4CBgIGDgIB/gX58en99gICAe4GCfoCBgYGAgX99f4F/gYCAfn+AgYB/gX2BgICBgYGFgYF+gICAgoSFgICAfoN4gn+CgICAf4CCf3+Afn55gH+AfYGBf32BgYCCgICBf4CCg4F4gIF+gICAgIB+gICBg39+gX9/f4CCgYGBf4KCgYKEgYF+gX+AgICAgn+DgX+Gf4F/gICBf4OBgICCfoCCf3+Af4B/gICAgX+Bhnt+fYJ7gXx6gXx8fYGAgX2Df3+DfoB+g398g397foJ9goCCf3+FgH6DgIJ/gISBhH2Agn96fn9+gICBgICAf4GBgYCAgICBgIB/foF/f4KAgIN7gICAf4CAgICBgIB/f4CAgIGBgH+Af39/gH+CgX9+gIGBgIGBgIB+gICCf4GDgYCDgYCCgoGAgH6Ef4GEgX+Af4B+gH5+f4CEgYF/goF/gIKAfoGCgYSEgIJ/g4WCe4CAgnyAfH+CeoCBfX+BhHyEgYKBfoF6gH14gn6Af399fIJ/gH+BgXp9gIB/foN0fX2Ag32BgXt8g32IgH6Df4GIf4GId4J7g3x9gX55gYJ8foJ9h39/f4J8hIB7gH6CgoJ9goGEgICBgICCgX+Cf4GDgoOCf398gH9+gYCBgICBgIB9foCBgH9/gYGEgICDgIF8f4KEgIB+foJ3f4J9gICAg39+e4GCg4J6gX6Bg4WGf3+BgICAgICCfX6BgH+DgoSCgH96gIGDgISBfX+Bf35/gICBf4B9fIF/fn+EgH+AgIF/gX2ChoB+gH17f4CAgIGBgoWAgICBfYGAfoGAf39+fn+Df4B/gICBgH+DgoaFgICBf4CBgYCEgn+Bf4GAgICEgYCAgX97goB/gYGEgoKCgIGCgXyCgX99hYB+g4J4gn+Ef4CBgICAgYKAgoOCfYB/gYGAfn+DgICAgH12gICCg3+AgH+Bf36AhX98e4B/f4CCe3+BfIF+f4CBgH99f39/goCCfoCBgX9/gX6CgICAgIKDf4B7gYCBgoWEgICAfoF3gH+DgICBgYCCf39/f315gICAfoGAfn9/gICBgICBgYCChIB4gIGBgIB+gX19gIGAgX9+gX9/gH+Ef4CBf3+BgIGEf398gX6AgICBgX6DgH2Hf4CAgICDgIJ/gIGAfYCCgYF/gIGCgH5/hH6Ag31+foF8gHt9gXx+fYCAgH+Ff3+Efn9+goF8g4F9fYF6gYKCfoGFgICDgYGAgIKEg3yCgn97gX18gICBgICBgICAf4B/gICAgICAf3+Bf4GAfYF7gICBgICCgICAgICBgICAgICCf4GCgYGCf4GCgICBgH+DgICBgICAf4GBgICBgIGDgH+Cf4GBgIGBgIGDgX9+f4B/gIB8gICEgIGBgIF/gIF/f3+DgYOEgYGAgYeEfYGAgn6BfICAeoGBfH9/hXmFgYOBfoN7gH56gX+AgX+AfYCAgYGCgHl+gIGEfYJ1fn6AgX+BgHl8gICFf4CFgIKGgYGHeYF7hHx/gX56goN7gH58iIB+foF6gYF9hH6AgoB+goOCgICBf4CDgICCgYCDgYSDf392gIB/f4CCgICAgX5+gIB/gX9/f4GEf3+Cf4CAf3+EgH+BfoN5gYJ+f4GAgX58e4B/gIN5gH5/goWEgYGDgICBgICBfYF/fYCFgoWCf394gX+CgoN/e4CAfn6AgH+BgYCAfIGBfYGCf4GCgIGAgXx+hn6AgX97gYGCgH+BgYWAgICCfoGAfX6Af4B9fn+CgICAf4GBf4CDhIaDgICBfoGBgX6Ff4CBgYCCf4CCgYGBgX99gH9+f4CDgYKBgoOAgn5/f4B9hX6AgoJ3gX+EgH9+gIGBgIB+g4GCfYB/gIKAf4GBgICBf313f3+Cgn2AgIGCf39+g398eoF8gX+BfYCAfoB/gICAgX5+f4CAgoKBfn+BgH5/gX+BgH+DgIGDf4J5f4CBgYSEf4CBfoN5gYCCgICAf3+EgX9+gH14gYGAfYF+fX2Af3+EgICCgH+CgoJ4gIJ/gICBgX9/f3+AgYF9gX6Bf4CEgICBgYCAgYOEgYF/gICBgICBg32EhH6FgIJ/gICCf4OBgH6BfX+AgIB/f4KDgH9/hYB/hnx7f4J7gXp+gHuAfICAgn6EgIGBf397g4F8gYF7f4B9goGBf4KFgX+BgH+CgICEg3+Eg358gn9+gYCBgICBgICCgICAgH+BgYCAfYCCgICAfoF7gICCgICCgICCgICAgICBgICBgYCCgIB/gX+DgIF+f4GDf4CAgYCAgX+DgH+BgYCCgX+CgYCAf3+EgYCEgX58f39/f3x8gICEgICBgYGBgYJ/foGDgoSFgIOBhIWCe4B/gnt+fH+Ae4F/fICAhnmEgoOAgIN8gn54g3x/fn5+fIF/gX+DgHt/gYCDfYF1fHuBg4CCf3uBf3+HgH6Df4OGgX6Je4J5hX2Bfnx6gIR7goB8iYB8fYF7g4B6hICBgYF8hISDgICCgIGCf3+CgIGCgoSCe31ngX5+gICBgICAgH+BgIGAgX6AgH+DgICEf3+DgICCgIF/foF3f4J7gYGBgn5+fIF/goJ6gn2AgoaEgICCgICBgYCDfH6AfH+Eg4WBgnx4gIGCgIR/fH+AfXx/f4GDgIGAfYB+fn+Bf4CBgYOCgX1/hoB+f357gYGAgIGBgoZ/gH+BfYF/fYCBf35/f4CCf4CAgH+AgYCDgoeEf3+Cfn6DgX+Egn9/foCAgH+Ef4CAgH98gX+AgYGDgYKCgIKAgn2BgIB9hX59goN4gH6DfoGBf4CAgYJ9goOCfYCAgYSAfX6CgIB/gX12gYGDhIB/foCBfoB/hH58fIF9gIGCfH+AfIF/gICCgH+AfX6AgYGBfYGBgoCAgX1/gIGCgYKDgYB1gH+Bg4eEgYCBfYB3gICDgICBgICCgX9+f355f3+Cf4B+fn+AgIGDf3+CgICBgoB5gIKBgICAgn+BgICAgoF/gX2CgYCEgICBf4CCgIOEgIB/gX6AgICAgX6Bg3yHf4GAfoCDf4OAf4CBfn+BgH9+f4GAgICAiIB/hX58gIR+f3p/gnx/fn+BgYCEgoCDgX99gIB8goJ8fIB6goGBgIGFfn+EgYCDgYCFgn2Eg39+g35+f3+BgYCBgYCBgIB/gIGBf4CAfYCAf4KAfoF6gICCgYCCgICCgICBgICAgICCgH+Cf4GCgIGCgICBgH+CgX9+gH+Cf4CBfoGCgICCgH+AgIGAgX+Cf4CDf35/f4F+gYCCf4CEgIOBgoF/gYF+foCBgoSDgISCg4iAe4F+gX6Ae4B/fYB6e36AhneCgoOAfoN6gX56hH1+gX2AfICBgX+EgXqCgn2Ee39zfXx/gn+Bf3qDfoCFfoCEgYWIgn2GfYN6gn6EgH58gIN7g358iX97foB7gYF8hoCAgYJ9g4WBgICCgH+Cgn+BgIGBgoV/gX9xgH9/gICDgICDgYCAfoGBgH9/gIGEf4GBgH6FfoGDgICBfoJ3gIJ+gH+Egn5+e4F9gIR7gX5+g4eDf4CCgICCf4CCe39+fIGFgYZ/gn94gIGCgYV/fH9+gH2AgX+CgH9/e4B+fIGCgYGCfoWDgX1+iIB9gn57f4CBf3+DgoZ+gIKBf4J9fH5/gH98fH+Df3+AgIF/gH+Eg4mAgIGAfH6FgX2EgH6BgIGBf4GCgoCAgX9+gX+Bf3+DgoOAgYSAgnx+gYGCh399gYR4g36Df39+f399gYGAg4OAfYF+gIR/fYGBgH+Cgn13gH+DhH2AgX+CgH5/hH57fYB9gH+CfX5+fYB/gICCgH+AfX6Cg4KAfoCAgX9/goCAgYCCgYKCgH99gIGDg4eCgICBfYB4fYGEgICCgYCCgH5+gn54gYGBfoF9fH2AgX+CgYGCf4GBgoR3gIWCgICAgYCAgICAgH99gn6BgH+CgYCDf4CBgoWCgICAgIB+f3+Cg32ChHqEgYJ+gYGBgIV/f36Be39/gIGAgH98gH6AiH98hH56goF9gXqCgHuAfn+BgoOFgICAgX57g4N8gIJ8fn97goGAgYSGfoCDgn+Dgn6EgICFhH+Agn99gIGDf4CCf4CDgICCgICCgICAfoCAf4J/foB7gICDf4CDgICCgICDgX+CgIGDgICCgH6AgH+CgICAgYGCfn9/gIKAf4CDgH+AgICAfoGCgIF/gYGCgH+CfoKFf31/goJ/gH+EgoKBgoN/fYF/foCBhIeCfn98g4d/fYB7gnx8fIB9fIF7fYGAhniBgoSAgIN7gn15gn5/gH19fYCBgn2CgXyBgX+DfIB2fXuBhYGDgXuDe4CFfICEgYWEhHyGgoN7hH+HfXx8gIV8gn98iYF5fn57goF8hn9/gIF+hYWCgICDf4CCgIGCgX6CgoSAgYKcgoF+gICCgIGCgH+Cf4F+g4J/f3+DgoCBgoN9f4CDgH+BfIF4f4F7gn2Cgn5+fIB7gYN6gX5/hImCgH+DgICCgIGCfYCBeoCAhIV/g3x5gYCDgYR+fICAfnt+gICCgIGDfIB+fYCAgYOCf399gHx6h4F9f318gIJ/goGCgod+gH+DfYB8fn+Af35/fYGBgIB+gH5/gYCChomBgICDgX98gn6DfoGCgYCCgoCBgYGAgIB9gH+BgYCAgoKBg4KAgX1+fn9/hYB9gIR4gH2CgH+Af35/foJ/hISCfIF/gIF/fX+BgIGCg354gIGBhX9/f4CCgXx/hH97f4J8gIGDe4B/fIJ9gYCDgYCCfIGDg4KAfH+BgX+AgX1/foCDgoOBgIOHgIGDhIeAgICDfH93fIGBf4CCgICDgIF/gHx5gH+BfoF9gHx+gICDgH+CgX6BgoF4fYF/gX+Cf3+Dfn+AgoJ9gn2BgYCEf4GDgH+BgYODgIGCgX2AgoGDg3uAhXmEf4GAgH+BfYKAfoGBfoGAf4KAf318f35+h4F9hIB6gYOAgHyDgnyBfX6Bg4OEgoCCgH98gIB8gYJ8fH58gYCBgYSFfYCDgH2EgX2EgX+Gg3+Cgn5+gIGDgICDgYCCf4CCgH+BgX+AfICAfoCAfX97gICDgIGDgIGEgX+DgICDgH+DgYGCgICAgICCgIKBgICBf39+f4GCgYCCgH+BgH+CgICBf4KAgX+Cf4CCf4CCgIB/g4CAf3+DgoOCgYF/f4OAfYCDgoWBgYF/hYeAfIF+g31+fIB/fIB7en9/hnV/gYN/f4N5gn56gn2AgnuAfn+BgX6CgnuEgXyCe351fXp/g4OBgH6EfIGBfoCBgoWFhXqGg4J9hH+Ifn5/gIV9hH59hoB5fYB8gYB7h4F/gYJ9hIeBgICEgH+DgX+CgICAg4R/gICLgoCAgIGDf3+DgoGBfoCAgoB/gH+DgICAf4KBfoGDgYCDfoF3f4J9gX+Bgn5/fIB+f4V8gn1+hYd/gICCf4CEgX+CfH9+fYF9g4V+g354goGBgoR9e4B+f3yAgYGCgIGCfYB8e4CAgYGCgIB9gn19h398gX97gICCf3+Cgod8gICDfYJ+foB/gIB8fH+Af36AfoCAgICEhIl/gH+BgYB/gnuCfoGCgIGBgH+DgYF/gH9+goKAgICDgYSAgIN/g31/f3+BhX17gYV5g32Cf3+Af399foF/g4V/fIB+gYJ/fIGAgX+Bg3x2gH+DhH+AgICBf35/gn97f4B+gX+DfH5+fX9+f4GDgYCAfoB/g4OAfYB/g4CBgn6AgYGBgYOCgICHgH+Dg4eAgH+EfH55fICCgYCDgH+Cgn6Ag394gYCCfYF8fX2AgYCBgYCDgH6CgoR5gIF9gICBf4GEgX9+gIB/gXx+gICCgH+Cf4GBgoWCf4GCgX+Af3+CgX5/hniBgIF+gYKAfoR/foGDfH9/gYB/f35+gX5/h4B8gIB7hIKAgX2Dgn6Df32Cg4SEgn6AgYB8gYJ9gIN8fn98gYGBgoSCfn+Cg32Cgn2CfoCGhH+Cgn5/gH+Df4GDf4GDgICDgYCCgoCAfYF/f4J/fn97gICDgX+DgH+Cf4CEgICCf4GCf36Ef35/gYCDf4CCgYCBf359gIGCfn+Df4CDgX+Cfn+BgICBgICDgX+Df3+Cfn6AgH+BgX+GgIKAgoKAf4GAfYGBhIaCf4F/hIl9fH98gX1/fX9+fYJ8fICAiHZ+g4R/foN6hX57gn1/gXx/fn+BgX2AgH6CgnyBeX52fXt/hYOBgYCCfYGBfn+BgoSEhXqDhoF+goKKfXx9foV9hH59hoB3fH18goJ7hX9+gYJ9hYd/gICCgICCgICCgX+CgoZ/f3+CgX9/gH+EgYCCgYKBgIJ/gn+Bf4CDf4KBgIGBfoCDgX+BfIB4f4B+gn+Cgn9+fYF7gIR7gXx/hImBgICEgYCDfoGDe4CBfIF/goZ/hn16gYKDgIV+fIB/f3t/f3+EgICCfIF+fYF+gYKAgIF/gXx+hH97gn57f4KAgYGCgod7f4GDfoF/fICAgH9/fYCAf4B/f319gYCDhYl9f4CCf3+AgX6DgH+BgIGBgIGCgYCCgYGAgYCBf3+Bg4OBg4KAgnx/f36Ag397f4d6gX2Cf39/gH5+gIGAhYZ/f4F9gYJ/fX9/gYCBhH15gYCChH5+f4CCgX1/gX57goF/f4GCfH59foJ9gH+EgYGCfX+AgoN/fYF/gICBgXuBf4CCgYKAgYKEgICEhYd9gIGCe356fIJ/f4CCgYGEgX9+g317gH+Bf4F/f3x/gICDgH+DgX+DgIR5foKBgYCDgIGEfn+AgYF+gn2AgYCDgIGEgH6CgoOCgYCBgH2AgYCEgnuAhniCgYN/f4CCfoJ/fn6AfYCAf4KAf399f36AhX96gYJ6g4GAgX6DgX+BgH2BhIeBg4GBgIB8gIJ8gIJ9e319goF/goKBfYF/gX2AgXyBgIGFg4GFgn99gICDgX+DgICDgICDgYCBgICBfH9/foGAfH98gICEf4CEf4CEgYGDgICEgYCCgYGEfn9+gIGEgYGAf4GCf359gICBgYCDf3+BgYGAgICBf4KBgH+Ef4CCfn+Af4CAgoCAf3+DgYOAgoJ/gIKBfYCDg4aAf4KAhId9fIJ/gnx+e4B+e4B+e35/hnZ7gYSAf4J5g358hH1/gX1/f36DgX1/gX6DgH6Ae3t3fXx+g4R+f3+CfYB/fYF+goOChXmAiICCg4KKf3+Af4Z+hH59gX52fn59gYF8hYF9f4F/hIh9gICDf4CDgX+CgH+Bg4WAf4CBgoCAgICDf4CFgYOBfYCCgYCAgICFgX+CgIKAf4GEgIGEfH93gIF9gH6CgYB/e4F+foZ9gX6Ag4l9f4CDf4CEgYCDe39+fYF8hIZ9hH56gYCEgoR8fH9/gHx/gYCEgYGDe39+fIF+gIKCgIKCgnt+hYB6gX17gYCCgIGDg4Z6gX+DfoF+fn5/gIB/fYB/f36AgH99gICDhIl9f4CEfn9/gnyDfn6BgICDgYGCgoGAgIB+gIOAgYCDgYKBgISAgn2Af399g358gIZ6gn2Cf3+Bfn9/f4KBgoR9fIB/f4SAfoF/gIGChX55gIGChH6Af3+Ef3yBgX57gX6AgX+EfH99fIB+gYCDgIOAfn9/goN+fYB+gYKAgXyDgX+Dg4WCfoB/gICCg4l/gH+EfH15fIB/gIGEgH+CgoCBhH15gYCCfoF/fn5/gIGBgIGDf3yDgYR4gIJ/gICDgIKFgH5/gIF+gXx+gICEgICDf4CDgYSAgIKBgX2Cf4CDhH2Ahnd9foB/gYCCf4SAfYCBfH9/f4F9f35/gH9/hIB6f4J9g3+Cf4GCgX6DgH1/goWAgn5+gX98gYJ+gIV9fX19gICCgoOBf4F/gH2AgX2BgIKEgoCFgoCAgYCDgICEgX+DgICDgICCgYB/fYJ+f4B/fn58f4CEgIGEgYGDf3+FgH+Df4CEf4CDgH+CgH+Cf4GAgYCCfn19f4OAgICCf4CCgH+Dfn6BgYGBgYGCgYCFf3+Af32BgoCCgX6HgYKBgoGBfoOBfYGCg4d/f4KBhIp9fIB+gXx+fH9/fIF9en+Bh3Z7g4OAfoJ5hH58hH2AgHqBgX6Af35/gYCCgXx/eHx3f3x+goN8f4OAfIOAf4J/g4SDhnuAh36ChIOLfX+AfoZ/hH6Af4B3fH1+gYJ8hYF9gYN/hId7gICFgICDgYGEgoGBg4Z+fn6BgYCCgIGDgIGDf4OAgIKAg4CCgH6EgIKBfoN9fIGDgX+BfH95f4B+gn+Agn9/fIF9gIV/gXx/hol9gYCDgYGDf4CCe36AfYF9god+hn17gYKCgIR8en6Af3t/gICDf4GCfYJ/fYF+gIOAfoKAgXt/gYF6gn58foKCf3+DgYZ6f4GEfYKAfH6AgX5/foF/f36AfX18gYCFhYt8gX+Bf3+CgnyDgICBgIKAgH+CgYCCgoKAgYN/gX+CgoSBgYSAgXx/fXx5gn56fod7gX2Bf3+Bfn1+gIOAgoZ4fYF/gIOAfIB+gn+Ch315gYCChYB+gX+CgH2AfoB8gn+CgICDfH97fYF+f4GEgIOAe36BgoR7fYF/goGAg31/foGCgIKBgISBgICFhIh+gICEe3x6e4N/gH+DgYGEgYCBhH56gX+DfYJ+fXyAgYCDgICEgX6Ef4V6f4KAgICCf4OFfn+CgIKBgHx/gYCEgH+DgICBg4SCfoF+gH6BgYCFhHp/hnl9gYJ/f4KCfoN+fn6BfX9/f4R9fn5+f36BgoF6foR7hH+BgH+CgoKCgX1/goV9gn+Ag358gYN8f4J/fH1+gIKBgYKCfYB+gH1+gHx+f4KEhIGFgX99f4GFf4CEf4GEgICEgYCDgn9/fYF/fICBfH5+gYCEgH+Ef3+FgYCGgYGGgICEgYCGf36AgYKCf4N+gIGBfH17fYN8f3+Ef36Dgn+AgICBfoKCgX+Efn+Cfn2Bf3+Bg3+Ef32DgIOAgIB+f4KCfYCBg4V+f4OChYl7fIF9gn1/fH9+fIJ+eX5/hXd2gYJ+fn95iIB+hH5+gnt/gH2DgH5/f4CCf35/eXh7f3x9goJ7f4GCfoF/f4B+g4OChHx8iX6DhYWJfYKCfYaBhX9+fIF4fX1/f4N7goJ7f4J/hIV4gH+Ff36CgX+BgX+Bgod9fn6EhH+DgH+FgH+GgYSBfoGAg4CCf3+Ef4GCgIV7foCEgoCDe3t5fn9+gn+BgIKAfYF+fIZ/gH2Ag4Z7f3+Df3+GgIGCe32AfYJ/g4d8iH19hIKEgYJ7fH9+gXx9gICDf4GAfYB9foF9gIKCgIKCgXp/f4B7g359gYGCgoGDgYR3gICDfYKAe32BgoGAfYB/fn+Df31/gYCEhYh3fn6BfnyBgnuAfn6BfoKBgIKBgoGBf4KCf4OBgICCgoKAgYN+gn1+fnlyf397fYl+gX2Af32Cfn6AfoKCgIF4f4F/f4SAfoF/gH+CiH59gIGCg399foCCgHyBfIF9gn6AgIGEfoB8foKAgX+Ff4SAfH6Bf4F7f4F+gIKBgH2AgH+Bg4R/foN/gIGFhId5gICFenp+fIGAf4GGgICDgoCAhn59gICCfoKAgH2AgYGBgICDgHuCgId8foOBgX+DgIKFgH+Df4F/gX99goCDf4GDf36Cg4KAf4R6gX1/f4CFhHp/hHp5gIB+gYCDfoF/fX6Ce3+AfoN8fXyBf36AfoF6foV+g36Cf4OCgoCDgH98g4R8g39/hX5+f4J/f4WAfXqBf4CCg4F/gYJ+f3+Af32AgYOEgoKGgYKAgH+EgYGEgYCFf4CFgYCDg4GBfoB9fYB/fXx+f4GFgIGDgIGFf3+Gfn6Kf4GDgICFfXyCgYCAgIR/gIJ+fXp+eI9mf39/gYCBgICBfn+FfYKDgYGBgX6De32If3uFh4OLgXyDgIB+gX9/fIOEfoF/hIN7eoGChId3f4F9f399gH99fYB9en2DgX1zf4B9fHt6h4CBhIF/gHt/f36Bf4B9gH+Ef36AeXZ/hIB8goF7fYKDfoJ/goB/hIB/g3t6in6EhYSHfIGEe4SFhH+Dd4B6fnqBf4R/foJ6fYOAgYJ4f4GDgICBgYCDgX6Dg4R7fXqUhYOIgIGCf4GFf4WDf4GBhIGFgX2EgoF/e4l8fYGAgYCEenl8f3x+gIB/fIN/fYF+fIaCgH99g4R2gH6BgICFfn+Be32AfoJ+goN7iYCBgoKAgH95e36Bgn1/gYKCgIKBfoF8foJ/gIODe4GDgX19e4N8hYB9fYGCgIGCgH93gICFfIKBf32DgoB/goF9f3x/fH2DgoKChIR3gH6AgXyCgX1/fX6FfYh2gYF/f4B/gIOCf4F/f36CgIF+gIF+gIB9eHZyfoF9e4eCgnuAf36Dfnt/fYKEgIB5f4B8fYKAgYF9g4GEjH9/gIJ9gYJ+gX6AgXuCeoGChHyBgYCBgH97foB9gIGFfYKBe36Ef396f4F9gIB/gIB+f4GAgYF/eoiLgH+CgoR5gICHfHiAfYJ/gICFgoF/goGCioB+gICKfYGBgn1/gYF9gYCCgX2Ae4h9foCCgX+FgIODf32Df4OAf319gYKBgYCEf32BgoB+foZ4f32AgYCFg3t9g3t4gH9/gIKCfYGAfX6Ff36AfoR+f3mCgX2CfIF7fId+hH2DfoCEgoGDgH9+goN6gIB9hX+AfYR+fYOBfXuDfYCBgYB/gYF+f359gH5/gISDg3+Ee4N/gIGEf3+Ff4CDf4CGgoCDgn6CgIJ9gIB+fXx/gH+DgICDgIGEgICHfn+IgIGGgICCf32Cg4R4foKCg4N6e3l9dZJwgX19gH2Bf3p+e4ODfYCCgoF/fnt/cH+TgniEkIuMgXqBgoJ+gIJ+dIGBfYF+hIJ4d4CFhoZ2f4F7gYB7gIB7f4N8d3yGf3xygYF7fnx8iIGChIJ9g3t/f3yCfoF9g3+EgH59enWChYB8gn57fYKHfYJ/gYJ8hIF9gnx5i32DhIaAeYOGfYKDg4CCeIGAfnqDfIN+e4R7f3+BgoB1gYCDgXx9gYJ/gHyAgoJ6fXfWioiGf4GEgYKGf4WHfoGAiIqCfnt/g4J9fJB/e4N/gX2EfHiAfXx/gXuAfIKCf4F7fISDgX1+hYF1gH17f4GFfoKAe3yCfoF9g4R4h3+ChYR/gYB7fH6Bg359goB/gIODf4F9f4F8g4OBeXyAgXx9e4F8hICAfoGBgoGBgX52f4KEfIB9gHqEg4F/gH98fnl8fnuChIGAg4Nzfnx+hnmFgXl9dIGMfI5zhYF+gYGAgISAfYGCgHx/goF7gIB9f4B6d3B6foJ+e4eDg3l7gXmDfXh+doKCgH95gIF+eIOCgIB9gYCFiIKDg4R1goN9f35/g3l/e4KGhXyAgX+EgYJ5foJ/f4CDfYOCeH6HgH96gIB8gX+AgH58fYGAhoV8dZWef4GEhYJ1gH+FfHiCe4F+gIKEgoJ7gIKBhoCBfXyHfIOAhn19g4R5goCAgHx/fIaCdn2BgX+FfoR/gH2DfYGAf4B+hIJ8foKDgX5/gYF8e4Z9gn9/gICEgXp5gH10gYF9hYGAeH+Bd4CEfYCAf4WCfXF4f3yAeYN+gIR9hH2EfYOHhIGDfX5+goF7gX9+hX6BfoGBfYOBgXqDfX+Bgn98gIB+gIB/f35+gIJ+goCDfIKBgYCDgIKFf4GCgYKIgoCBhICDf4F9gIGAf3uCgIGEf4GDgICEf4CGgICFgIGFgYGAf3yBg4hzfoGGg4Z0gX2Hgnucf3x4goCAgX1/e4N/fIGAgoKBgXqBc32FgXqBioaKgnh/gYN9gYGAeoCBfIB8hYR5coyKhIJzfoB+f4B7g4B6fIB9dnqEfn9zf357f319hIODi4N9gHt9gHqDf4B9g4WEfoB+fHiFhIR9goB7eYeLfoJ/gn9+hYB9gnx5h3yBgIJ7e4GFfICHf4GDeoGCgn6Df39/eoF/fYCBgn93f4CDf313gIKBgHp/goJ3g3d8hoSBgH+Ef4CGfYqHfIGBh4aEg3iBgoV4hYKWeoB9hYF+fXqBgX1/gnx9e4KBfYF9e4CGgX59g4B3gnptgYCFf4CGe3eAfIF+goF2hIGEhIN+gX57fnx+goB9gYOBfYOCf4B8f4F+hId/co6Of319e4OBgoCAfX+AgoGBgHx5gYCEeoOAeHSHgIGAgYF9f3p9gH6DhYaBhIB0f316dm6PgXl7eICCgn6NhIR/goGAfoKDfYODgHuAgIF9gYF8gYB8g4CUgYKBfIOGhnh9g3uBgnuEeYKBg4B6fn99domDgYF8g4CBiIGEgolng4N8gn59gXuAe4GIg3l/gICHf4F8fYF9gIGDeYeDcXqKgX59gIF/gYKAgX98f4CAhIl8gYGMgIGDhIF2f4CGf3uFfIF+f4GFhYVvf4KChoKDgX1+fIF/gn6AhoR/gYJ7gX5+fISBeYaGgYGDgIJ9gXx/foCBgH59hoZ/gX+Dgn6Bgn98f4KLgHx9gYCAgX14gH12goB/goGAe4GDeH6DfH5+fIGEgnd3gnuCeoF/fYOCgnqHfIeJhYOFgHyAg4F5gX19gIKAfoCAfX6Cgn2Ffn6Bgn9+gIF/f399gXyBf4N/f39/eoGCf4CDgH+DgYCDf4CHhIF9goKDgIB9f4F+gn2DgICDgX+Df4GFgX+EgICGgYGEgYB6gHyBiYxpfIKGgYl2hH6IgH2PgHltgn1/hXx+fn6CfH+DhYeAhXaEgnt5gXyCfX17g3d/fn98g4N+gIWDfIF9goJ6eoqIf3xyfoJ9gH99hH57fIKAf3l+fIB2f4F8gHuAgoKFiYSAf32BgHuFf4B/iIaKgX2Af3qIgoJ9g4B+e4aNfYKBgYF+g398gXt6gnuBf4R6foGFfnyGfICDfH6Ig36EfoCAfYGAf3uAgn96gH+DgXdsgoN/hH9/fnx4e3xUgYGCgIGDgICFe4WHfICAg36DhXaCgol4fn+IeoJ/i4N5gHuEgH+BgoF9fYGBfoJ+fn+Ff319goF3g3JZf4CDgoGIfnh+foOAgYB3goKFhIZ/g397gX16gIB/gH6DfYOFgIF8foF+fISCe4aIgX1/e3+CgIGBfYCBgIGFgn56f4CGfYGCe3eEgIKCgYB9gn6FgnuDh4eAgH10f3l4eHiIg3t9f3x/f3+MhoiGgoV/gYCBfIKFhHiCgoF8fX56gIF8hIKTgYKEfIGGiXd+gXyDgX6Hf4KDgYB9f4F/eYiEgX98goKEhYOHhIp4gYKAgXp3f3uAfoCKgHqBgYCHgIN8fYF/gX+FeYWHe3mAgYF8gYB8g4KCgYB8f3+EgpB+f353gX+DgYN4gICEgHuFfIOBgYCHiolofIOBgoKFg3+De4GBgH+CiYmIg4F3gnt+foKFfYSFgYCFfYJ9gXuAf36BgH99h4t+gYGGgnx/goB8e4GJgX1/gICBf4F4fn54hIN9gYV/foSCfHqBg355foGJg4KLgXqAfYCHe4CHgHmHfIaKhYSFf3uCg4J8gXx+foCDf32Bfn+EhH6FfX2Bgn59goF+fYF9f39+foN+foJ+e4GBgICDgIGEgIGBgYGJhIF8goGEfoF/fYGBgYCCgH+DgYCEgX+CgIGFgICCf36BgoBzgnl/iYuJfYGDgop9gHuDfH+IfG1dgXaBh3l/fn+FeYKAjYuAhHKHfHyGgXmChIOCg3R6fIJ8g4B+eoOAfYR6god8eIaEfHV1goF7foN6h3x7f4R+iHp6foF4gHt6goCBg4SFiYSAfn1/gHuGfn6BiYiJfX9/gHyLgYGAhIKBeIOQf4N+goJ/hH17gHt8gX2Ae4N5foKCfneFeISCf4GHhX6FfnyCfoCAf3uCgoB9gYGEfHFujYqBg3yCfX55fnt+hISBgYCEgX+Dd4GFeoN/hISChXGAgIt6fYOCeIR6h4SEgH2GgHuAhoB+foGAgIJ9fHyGf4J8gYJ6h21ngYCEgYCDgXh/fIKAgH10fYGHh4R8hIF8iHx5gX6AgH15fIGEg4F8gYJ+foeDeoWEfXx/gICEe4OCeYKAgIOBgnx7gYCCfYR+hXh/f4R/hIF8gXqEgHqBiop9gH14f3RwfXeFhnd9fn6EgICIiouJhoOAgICCeH+GhnWIgX96en57fIN6gX2IhIKDfXyKjnR8gXqAgnqEeoKBgoF+f4N9eYeChIJ8gYGEgoOIh4iGhYN/fW9qf3qBfoGCgHiAfX5+fYF9gYJ+gICEd4WIhXx+foF9gYJ9gIGCfoB7f4B/g5V8fIKAgH+DgYJ5gICDg36JfYKAgH+Dh46KfIWBgYOGgX+CfYSAgH1/iIyChYJrgXp9fH6GfIOBg4KCfoR8gXqBfn6Afn5/ioyCgH+DfnR1gXx6fIKHgHx8gH9/gYN8gH17hoN9foZ8fIOCfHmDhHt9e4CFgH2OgXyAf4CDgYGGgHuJe4SLhoSJgXuEg4R/gXl/e4OBf3yBfnqCh4GHfHuAgn57gIF/f4B/fX5/fIN8fIB9gIGBgYCEgH+DgH+DgICDhYN7hIODg4N9gn9/hX+DgYCDf3+Fgn6FgIKBg4KAgn5/f4F0gXd+iImLfICEfYiEgXeBeoKHf2lcgW1+jnyAgXyCeIaAkIl6fWuXgXqEgXqBh4SAf3J0doN+hIB9e4KBf4V2gId8eYaCend5h4V8eIZ5i3h3hYN+knl6eoZ7fXV1g32Gg4WEiIaAfX5/gX6JfX+Ch4eMe3+BgnuOgoB9gYGEdn2LgYSChIN+hHt3f3p/gHyBeIJ4gIGCfHeFc4WAg4CFhICBf3uCgIF9fnp+gH2AgICDg2+Tkot7iIGAeoB5fnl/h4SCgX6FgX+Dc3iDe4V/hoSBgW6Ce4iCeoKGeYZ1gYSIg32MgXh7ioN/gYGBhYR9e3uDeoJ5fn98e3aUgX+Cg36EiXd8hIWAeHd2fIaJh4N2iH95jnh6f359f4N4fIGEh4R6g4V/d4eAeoSCfICAgIKBe4WEdIZ/fIR+gnt+gX2EfoOAh3l+goV9hoN5gXiBgXZ/joh2fnh7gHFvfneEinh6gXqFeYKCkomWiIJ8g4GBdXuBfGyagXl1dYB7eYZ3gniEhoSDfHuIm3F9gHeCgXiBeoSBfn9+g4N8eIaBhoR7hISBg4SIgIiJg4N/fWtogXx/goGDgHmBfoJ+fYV+goN9gH+Ad4KGiHl/foB9hoR9fIGCeYF3gHyCgaB/eoSAgICEfoF+gYKDhH2IgIWAgX6CjIaOeod8f4WHhoN/fYOBgX1/jYuQiYRnfnV4fn+IeoKBgYOCe4N8gHV9en58eoJ/jYd9gX6GfnJ5gXh3e4GFe396f4N+hIh8fYB9iIR5fIZ+e4OAf3WDhXaAe4KCgHqGfXqAgIKCgoGEgnmFfH6GgYOJgX2IgYKBf3iAeoOEfXqCfXuBiIGBe3p/gnp8g4WBfH2DfH+BfoN9fYB/f4GBf36Cgn+DgX5+gX1/gYR8hISBg4N+hXt/hoGFgX99gX97f357gIJ8gYN6gHuBf4Z/gnyAgIeKfIB+c32Pg3+DfX2FgoGYfXd7h5GFh3ODfYOAiYJye2WZi3mFgH+FfYF+e3Ztc35/gXh7gH1+ioVweHx5g3t9dGp+koF7dJB3kHp7kYF+ln55cJeBeG1xf3KOjoeAeYqCfImCfYyJeoWBfnuMfIiBgXKShYd8eHaKd3KBin+DiIJ/gXR4dYmDgX9+fXx6fIKDeHmCfoiEeYKJgneBdoeIdoB+eYN/d2+FgIB7hHqEiYJ5iYyEe3t+hIB5f4GCgH57gX19dm96g4N9f4GAfG56dHqWd3qGg4hufYKGf3GPe297iIyDeIF+koF9doGCd4x6dnF+gn6PgX96fXp5koB+jn9/c257hYeKg3dxgHKAk3x7gImAf4V7fn+AkoF5i4GBcn2Af359eoyAeYCChIeIe4d+eo5xe2yIgX59in9/jYF8jYZ4j4R6gX2Cg36BjIFwcml+gnuGhYR/hYFziXeEeICDkoyeg317eXyCdXN/dli2fHBxc3l+c5F1g4CDeoSEdYCLhIN7f36BgoCFgH6Dd3ODi4R7gHyAjYJ9gYR9jYiKe4OKeoV+gX+Jf4R/d4GBhoB/fYN8jIaBjYJ9fn98enSAk3x+eHeBjIJ+eXiCdYt1fXp7foyDf3x9gX98dXCAgIJ7gXaIjH6CgXx7h4N9hYl4iYeJhIaAioCBhIV9h4iNgYaFeYB3dIaNgH6AgIN9hH59gHx/dYZ6eYp/i4NwgH17fXp+fXF0fX6BeYh6gIN6hIuCco6BhXt7dISGg3t+jXqBjnl+fICAg4CDfoR+d39/e4KDh4F/f3N/eXiKe4qIenWFd4KChoaGeYSEeYOCgnyBd4F7gHh8h4GAfIaDe4iChH5/gnyAeYF+gIF8f399fX94g357f4SAgIOBjIKAi32AgHeEgIF+foCAgYCCgIB8g4B9goSKgYGAgn+Ee4x7foJ/eIeJgHyAfIGDgYKQf3x7iIeKg3aIfoJ9hX55jXKNhHiFf36AhIF8fHZ3eYGGgX18fYF/g4V2f357foOBfXWEhoJ9eoV6hn5/hoOAi35/dYyCfXR4gnqKhIWCgoaAfIJ+fIaKfoCBgXyPfYCDg3qMgIF+f3iHeXiDg4OBgoSAgnp5eYGBfX2AfYF9f4F/fHuBfIWFgYGEgX6BfIGGfoF8fH+BfHSEgYB/fX13g394iYiIgn1/fX99g4F+f4CBf398d3mBf4N9hIKAg3N9dIWHeH2Tf4Z2hIF/g3uLgHZ7hoeJgIF/h4J+e36BfIJ7fnd9h36CgYB/WX5hhXuAhYSBf3iAgIaJhH94f3uGiH1+f4F9gIF9fYJ/iYR8hYOAd4KGfoOAeoV/gIGBgIWHfoF8fY53fHeKgH+CgoJ+hH1+g4R7h4J7gH5/gX+CioJ3fXGCgYCIfXyEgX11hHiGd4GCfJVwgn98gn9/eXp+nnllgHh2eX+CeYZ3gX6CgoWCe36GdYF7gX6Af32AfYJ+f3iEhIJ9fIKAhYN9gYB+hISGfIuCf4SAgICIfoCAf4CAgnyAf4V7hIWDhYN+f4B8eXyBhHmCgH2BhYN9fnyIe4F4dnd9hGp+f4ODf4GBgHaBgYCCgnqHhYSAf4B+f4V8gIV9goaHiIZ+gIOAgH5+f5KAgIKGfoB4e4GJfYR/g4B9f4F+f3+AeoF8e4R+iYV3gICBgX+Af3d5fIOAfYB5gIF+f3iBdYmChX6Ad4eEf4KAg3aGhnqCfYB/fn2Bfn2Af4GAg4KDgXyBh3iAfXuLfYSKfHuEe36DfoWGfICCfH+BhH9/e3x+gXx+goOAfICBfYGBgYF9fn5/foB+f39/gX+Afn98fn99gYGBgoF+hIJ+hYGGg3yCf3+AgYCEgH9/gX96joBqgn2EhX19fYGCfIluhX6AeYWGeoF/iIB2g4GEf4F7iW6DhIKUgYGAfoF7kIVgdGuVfnx/gYB3gn58eIeGgX59f4J9goF8gHqAfYeAf3OAhoJ9fIV9hX16hIF+iHt+c4qCfXp5f3eJg4SCg4d+fYB/f4eJfYGCe3uOfYF/g3qKg4B7enqFeHuBf4KCg4GAgn18eoaEfnx9fX99gIGCfnuBgoKIg4CBgn1/e4GHfoF8foGCfnSGf4F8f4F7f4B9hnaNhYCAeIV9g357gYGDg36OenuAf4N/hYB/h4B4eYSCbHLLf4F9inxvgXiKf3x+i36HfoJ/hYJ9fX6CfIJ8f3OCg4N9f4B/O4hOhnx+gYGBgXl8gYSIgH58gHiHhXx9gIB9iHx1hIR2hIF8gYGAeY6SfoJ9fYF/gIF/g4SIf4J9dYOKfHiLgX2AgIJ+g3uAg4F/hIF8fH+Ae36BfoF8fnKCgYKGdn2DdoB8g32Ren+Db4dng399gIB/ent9koxbf318eYKCfIZ8e4KAg4OAe32HaYGDfX5+fH5+foOAg3uFg4J9e4OAhIF+fn6Cg4aHgYiBgoR8goGBfYF+gIJ/gHt+hnxxhISFgoF9gYGBeX+Ag3mHgH2Bg4F+fn2JfYB8fnGLiXSCi4WFgH+BgHKBgYCAgn2EgoKAf3p5e4Z9f4J9hISFjYF8gIN/gX99e4hugH+Bfn98eYGIe4aBfn5/gIF+gICDfYF9fYF/fod+gIGEgH+Cf3x7iH5+fX9+gn59fnWBeIeEgHyFd4OGfoJ9eHORgniEhYSAe4SDfnx/gIB+g4B/hXx/jHuIenyHfYeJfXiDfYCFgIWGfICDfYGAgn+CfX9/gX19goKBfoCAfYCCgIGBgYCAfoJ/gIB+gICAgIKBfntygX6Bgn5/hIJ/hH+Egn6FgoB0f352gH92f4R0z3ktfHtieoSChYiBfmWNkXSFd2mLf4qElXF6gYuOgYuEeHt+fomWiHqCdnmDdZpRgoaDgIuEdnuCfpaBhH+DdnqDiXqCjXmBdGyBjHd7dm+FjniCgIyBg4Z9j3iBiI17c5mEdnuBdmqGin6Cb4GAg45/fpN8gY2BbnV5gY+CfHCEho1+cG6Ei3RzjXiDiXmBdXeBdZWChYx/h3Z/dH+AfI6DlH2HcICBdnaCdZOEcn9/e5CDcWmEgX91gYyGdnqBe3aIe3KChIl5dnuEfn13gn+Bh3N4iXqDdXqBeZtyh3OKi31ykHeBiXRkeW2Ed3mAfnqDdX9/jniBe4uCgI2Dc2qAe4qMgn94xn6siY1+jniCenKEkoKGc3qCcm2Fhol/hI5/hI16j3l6jniCjnmDg4CJi3p9gI+BcX9+loCGiXuDcnmCdGiEfn91i3mChY17jH2BiXqCgYuGg4yDcXaCcmiChImIhY57ZpWAgY6TkXeQeWl5dnqDc3yAhnh4dYdydXmBhH2AgIuBf46FcX+AeI2CXpeAgYuEgYuEinqCeG+DjXiCiXF+i3qBe4F5joKDhGt9b39/gYqMgY2BcX9/iI6AgYJ0mX+HjXmDf354inJ9iYt6e3OFjHmDeHl+gI6ClYOFdmN9g3V6gH91c2h/f4J4enKEjHiCfntsenGAkHiAkYGEkHt+jHmDhI1/dWlzf4GGgI+Cdo6GinmAdX1/ind+gouEf4uCgZCCcXCCfn54gYqFd3mBkm+DgI2CfoN8doiCc5iCcWyIhXKUi3V9gYaKhImBjXeFf4yKgI2DcYB/b3+Aio18gniEcHV5e5iBc2uGd5OHk4CFeJKGfI2CeHaBfY6AdnmBinmCgY+Dg42EiniBhnWAdYB+gIB2gYB3gH55gn9zeYGBdH2AjXmCiX+BdnGDgIB9gIB+f4B6f4KCm3R5eop0fYKGgX+EjHp4eoKAgXqGg32CeIOPgnyFfnx/gnF6eYGYfoOAhIF+eoJ8hYV6gH2BhIKFfYCBgYyBgH5/f4GAgoJ/eoaDf3+Aen2Ag4B+foJ/fnx5goGBg35+fIqCgH1+f3uDg4GAgIF/fn9/hYiDgIKBdYKDfoKAgHyEgYF+doCFfn59f4GDgYCAgH9+foSEgIB+gH9/f4GAf39/foKBf4F/f4B+f4KBf4F9f4N/eHqCgIF/gHyDhYCAhm6IfYCBhHmEhIKEgYF+gIJgf359gYF/g4KBeoOBjIWBjpJggYJ/i3+FgHuEf35/inZ/foB+hICAf4GAf4B/enyBf3yBgYF/i4aGgX9/goGBe39+gYGBg35+fn2DgX59f4B/j5p2doh9goF/gICCgY2KfYKDf4GAgIF/goGCfYKBgZFrfHqEfoFwgIB/gYF/goB+g4F+gH1/gX6EhICAeHqAgX6Fgn+BeIKDe3+NgoOWe3l5gYB+gYGAgIB6g4Nzf31+f4d8foJ/g3yFgIF/foCCdISHf3yBgH2BfoKCfYGEgoJ+gIJ/gX9+gIKCg4KChHZ/gIF+gH2Bf39/f4F+gX9+hYJ7gn+Bg4B/f36CgIB+f4CAe4KAgoB/eYF/f4F+fIp4eXd+fIKGgIB/eHh/f4F5gH6BgIGAcoNhh359goF+g4GCinaNfoGCgH+Ahnt/hYSDfn9/fYOBf4GAgoN/f4CBgX2CfYJ/foJ/hH1+gIF6gX2Bf319eIWFf4B/gIOAg3+AfYeDf32Dh4ORf39/eH6IfHuBe4CBf32Hf36Af4F+gYF/hH9/eYOFeIOEhYiEfnqEgIGCgYCBf4KBgIOAf36AfoCAf39/goCAgICBfoCCgX+BgX+AfYCAgH6Bf4B/f3+ChX59gYKDgYODgX9/gnp/f36CgX99gX+Ffn16gYGCTYG5fYB4fIGIfnyEloJweoZ/i4dyfnaCdoSPfnSHfXd/h2Z6e36ReYZ/j4J/dHeSf3t+f3aBioGEfXd+fZF+g4B8eoeBfoR8doaEe4aBfYaDgYN9fIF7enpxfYSAgHt+gYuCgn15hYGEf4V/iIJ9fXl8jImGfnuCc4eIf35/hX6FgXx8dIeDe4N/fIaGf4R/hH59gIOEfXp/foJ/gYKCgHqAcoV9h4B/goJ+fn1+goJ8gH19dICCgYB9f3OEioJ+hW6Kc4SGfXiBiYODgH6Ce3pte4SBe4Z+iYGCenaIjY5vgIt8fYZ9foKShICEg3x6lXGCgYN/f4N+fXuAfX18d4CBf3WGgX59hIJ9f3p+e4WDcoGAeYWCiYF+d4iJfXh5gHt7o8VieJ9vgoN8foWCgoyEe4eCfnp+hIJ9eYSCe4Z9iopzfH2BfHtxe4eBfnh/gIN8gIN8fnZ/gHeBjoV/doB/fXuIf3iAf3yBeXyIfYSLaHZyh4B+g4B/fIZ5iol0hH56f412fYB5gnmBiIJ+fX2Da36Xf3aAfnaBeYiBhIyHgIJ9e4qBgYR+hIKEf4SCb36JhoN+fnWCfHd/g4CAfnl+f4JugnyDfoR+gYGDeoSAfnx/d4iGgIN9dYd6e359d4pscnR9fYeFgH+Edn5+goJ/goCBeoaCeXt3kICAfYR+f4aCe32JeYeBfnp+joGBjn+NfHp9fn2CeIyEhYGAfYV8fXh+f317fX9+kIGBgn19fXmAg357d4mEfXh9gICFiXuEgIeDhICBhol9fIWAeX6EeXaCeYZ/e3uJfnuAg4F8hIJ/gnuAdIWIdIaKi4uIhX2HgnqEfIJ/fX+Bf31+hYN+f3t+hYB/foKAfnyBfnmGfIWDfYGAg4N+gIGAgX6HgX+AeXt5g4GGhoGCgYR/f3R/g3+Cf4F7eYOLeX9+gX6IgHqNd4N6moNtfnODf4ePfIiBgJdyfHJ/eYuIgHJ5gHJ8mFyLcXaKdYd+joV4fW6DdXaEfm+BjYKEfWt3fZN5iYN7dZKDe4l2eHOAdY6BhI+KgYR7fHx5bnhoeIiCeXOAgYt+hX1yj4SEfol9loR6eXJ6komNgHiDb42JfXx+iH+Hg3l4cYqId4iIcYqPeYR+iIN6gXWGfXZ6eYV+hYGCgHR+X4x5jIJ+h4Z5gXl5hod4gXh9doKEf3+AgHJ9jIZ6d4eGXYOUenWFj4WEe4GHen19d4mDeIZ+j4GDgGuCi6RyfI+BdYt4hX2Ni3+Ghn94n3OIhoR+fYd9fHd/fXl7eYB/fnN/foGCcIV6dnB/domJaoeEcomDj4Z4WqOldXd1fXZ6dlmTgoqDgYR5eoeFgYp/eIuHenR/ioR7cYqCdIh9goaHf3h9dn12dYyDe3OAfYZ3fYV5fXJ+enSCkYZ5foaEf3J+dnOChnR1cnR+eo6KQWpoiYR8jIJ+eox4ooCGiH91gJFven12fHWDkYJ8f3WCY3mgf3KAf3CDc4+DkZiVfIZ8dpmCfYZ5hoCEfYqFiY+AjIV4f3J8eXB/h4R9enF6jYt2f4N6e4V9fYCLdY2CeXd+c46MfYV8dY13fXh3dXx/c4eRe4uEe4KGfIOKgn2KiYOBdYyEd36AjoR/dox9eYmIh3mNcoqCfHN+nH5gjoV3f3R7fHmAcpqJhn+AeIh9f3WCfHh4f319j4V+eYSDgHJ8h353eoyFf3N9hoF/j36MhICDk4KLhJVudo2Ad3t+dnKCeIqAeXaEgHJ/iYR5jYF8gnOCcIuMcIyMkoqPi4eNgW1/dYJ7gXh9gXh+ioV9gHZ8hoN8eYaAf3mDfXOKeoiHfIOAg4R8foGDfIKKdoWFdXh8ioR7ioCBfYN+eHB9h4OAfoF3fIGAdoSGfnmJe31ycoZ8h4N+hISDcnqHgnqGkXqGhIaJg4F5h4t/iod9cIeOc4dof3SDaoJ6l5ZveIx6h4CEc3iOjI93hHeIeoOBiJCNgXd5iGdugYmEg3yIhXiCg4d+bYWBgX2JeYh9dJB+e4B8cWuKgXp/hXd5doB7fYmLhoiDen90hoaFfXiFgoN2hX2WiH6DfoKYgXqAen99h3iJhIV5h3mAfIKCg4N/i3yOeIB3fnyDfYWEe4B2foWBgHWKf4B1h454coR8dIh7XG6deoWDeH6HeoODaYZuioJ/fniBfHWNjZRwnJGTh4ByhHJ3fHt2eXWGe4F9aHt+e4F7gnqGhYR+hYOAfmp3go1/fYF4fIF9fYR7f3+Rg4iCh3+HdYV7hmJ4c4Z7fIJ4bl2WiG6LhHmAhXyKkGd0jX6PfoCBeX93j32KgHSAjneEdW6Cc4aAhoeKeYGAgHx+gnt9iIeJh4WGZX12g3iHiIZ9eIl7g4x4d4RohoV0soyCeoZ/gX1+jIaAZ4iLeYJ6ioaEhIR9gIaEfnt3f4aBsYtNiIKEhYKEgYaMc3SKf3mAgH99gnh+fYCEhn2Ah32AgXt4iol/c32CeYF/foR6i4ONj36DgXqCf4SDiIKAe4h7hYWHhHh/hYZ2hIZ8d4t9mISDgn1/eoF+hHeCgnuPfXqDgISKdYSAaoB9hHd7in6BeXR1fHuJfICBaHZxc4R8ioJ7fYaEgpOKgISDhYF8iISFhIR9hIiCZH50eId8iYaBeoF7hXmAhoN/h399YZGFe4aBdHWIkHyDhIN8h5BsfYl8hHqIhoV+hoWCe4F5eIF5f4l/e357en57fIOQe4qNgYSKg4CGfoWAfoSAfH6CgoOAe4B+g3eCiIeFf4eMgn6MgH2AfIB9f4F9eIGAfIZ+QFpjgoF/f4eChHiAfoCCfHx+f4B3fIF8fn1/goR7eXmCeIN9foSEiYmBdnqDe3WKknd7kYqIdoKCiImFiYqAb36CeZVkgnSAcoKAgJJ6eIlvj4qEW3WNiI97d3qceoaCjJGSg3d/gXl2go6FeXOBh3iBhYSAeYCEhHmJfYd4eYp8e4N/c3SEhHh8gnh6doN6dIeBh4iCfnpwiIeFeHuCgoZ1i3yUh3iBhnyUgneCeYCAgn+Ig4h3hXl+fIB+gomCkHmKeH94e3yCf4aGen91gIWCgXuGf397h4p/coKAgmZ6ood4c4ppaYCPfIF+b4J6hnl/gXSCd3KZhJF2kXWRiIRmhXZ+fYWDdXeEeoJ/XnR1fH96hHmFhIh9hoWBfXV7hYqCf4B3gYCCe4V4hXuOjIOBi3uGdYOAjWVpeYZ6fYV4e3qGfXGRg3qBiXqGlFl5jn6Yf4WCeYB3j3uGgXSBkHV+eniBeYSDioKOdICBgnl/gnl/joeDjoiFc4B8enWAh4eDcol6hot3dItyinx3ooqKeoeCgHx9h36FYYWBeYKAg4WMhYWAkIqHfX16gYiCjItsjouCkYuPhYGMc26Cg3mDgn58hHp/fIR/hXl/hnl9gnl4iYmDcoKDeYB7fYN4gIKHiYCDgnaFfH98hoKAdIV7i4GBhXmAhIB5hoWAe4l9hnFzgG5+fYB2fXR5gX1ueXqBhIGJeIKEdH6BhnV7iHh/cnN0hHaIfIF+aoGceYSEhoWBf4eEiYuIgoqFhn9+iId/hYaBhoiEcX6BeoF8iYeBeYKAeHiJiIeAg4WAc4KAf4WCcYBxj3aIhYF5gohpeYl5fm+LkI2IjImDeX95d394gIl9fnp1f3tzdYSGdYGHf4uIiX6Hf4aBgIaAenyBhIeBeYB+gneBhoiCg42Eh3qKg3x+fIF6foB8e4F4fICBan6EfYWBeoqDhneDhYSCfH2Agn5+e317gnOAg4h1eHaDen2EgIWCioh8fXyAeXCEknh7oomFUYGuhoiGhYeBcXuIcqNffneBeH+Beox9d5ZXlZKJRXOhgYmBfIeQeoSCiYqNg3qCf3l9hZuGe3OIhXqBhIKCfnmFjXeFgoVzfYR7eoKDd3l+hHqAgHl/eoN+dIR0g4iDf3dxhoaHeXp/foJ5hXSKhXWAkXmJg3uBeX+BgI2Egod7hnp8fX9+goeBj3yGeH97e3uBgIiDfn16foeCgHiCgoF5hYiFeIGCiFeHk4B/W5Q1ZYeYfnuGfWh+hnl4gXWAd3Kdfot9hWyLmpwdhXqChHh/eHl/eoCAZmWGfn57h3mEhIeAhIaCf3t8gIeFgX94g3uFfIN8jHiJhn6Ci3uBeH6BgHZ4fH15fYF7fX+EhHqDgnuCi3eCqTd2gZ6WfYV+e316i3uCgXeCjnZ+fXt+fm57kX+JcIB8hHqCgXuClId/lIp/d4CDe3eBh4iBXYSPf4V+YpJ7oH6EiXuDeoWDgH19f3qFb4OCeoGCfomHhIOBqY6ceXx9gImAeop6jYyCnZKcfnyOfHCHg3qChHx6gnp/eoV5hXt9h3t7f3x8hYeEdIeEen98foZ9f4WJiH6BhnqDen56h39+b3uHiHuDg3l+fXt7hIWBfIeCgWt7WCZ3foB4gHd+hoVoen2Chn2FeHmFe36BhHmAh3t+eXJyiXCJfYV8fHuCe4KFhYeCf4mCi4eHd4OChn98h4Z7goWBhIaEeX2Ffn2FhoiAe4CCbm2Zg4eCf4Z+c3WIfYeAdn95kXmAhXx2fnpTdX92dWqCooehioqBen5+eH57foh7gXR4gHdydIN9eXiCfoyDiX2FgIaDfoeBeXyBgoaCen+BhXqBg4qCho2BiXqEhHt9fX18foB4gX90fH1+sKqcfIV/dYp/hHqCh4J/eXyBgX9+f391hnGDgolwXHxlhH6IfH6Gfoh7enmFkX93fH+Ecox5r2hyfYqHfouGdZ9/lW+LjnuGeHuIfYyAhoe1eI+CqYh9gI6IpWRZd3iGfWh2h3qIfnqEkl5/enJ3hXuCg4SIj5aWjXl7h5OGgX2AfIKIeX16hXuBa32IiYmFcX5rgYp/iXN1goeCeH16fYqIf2tyi253lnRyh3uCen6Fd5Z4goyFhnyAe355fY2Ck3mAcn2DeHqEfYqCenmJf4qCgHd5f4GAf4qJd3iGbal7hm5usYfIgnd4gH1/SUBWinB9jH6Fe4tsfouCbWp8cVPNiXqIU3VmeH16eoGGepqDeHuCinqAf4qCgYaGf32Df4mFg319hX6GiJOGk3Z1hHCFjnx+dXqIfnl+j5WUgomGenqEjm1zgHyGi3l8aa59hGhkg42Bd3uFjnt8jX2Fg3iPfYB9jIGUiXJ4lZmBhXyGhHuFeY6Dd4p8d3mIf3l8fYuEoY6AfYqHooB8e3Jzd3mEdneFdYCBjG2Ef499eX+Jj1+Dg4OIaYBtb36Gf4p/foiCeoyFcYttgXd/eW50iXqDjWyFhHyEfH55h3t/fnuFcHuJfouIjI2CeH6BhpCHfH2GiH6Ah3uDfn90i21/mpp7fmiAhX2Ci3GEgoeIhYCHeXyAlZxdhH55fX5/go1neHp+jXV7gYKUeXmIiXuGiHx9bYp3k3d8g4yDeXiEeXqIf4uGgIl9ill0eXt1hXiDfoyEgYiFgYiCdnmHgHx+f4qFeoCHnHtxgImGfoB9gY99fIl8d3x/dnt6i3GHm5uOlpyFkIR4boRle4mHdnuHdH6DgY9+inNyiXN4b4Rqemx3fJN9jnyAfouBgImEeHuCf4uCeH2Eh3uCgYmBhI57iXd2hnx8enyDf356hH10gX59opJ5eXuCd3V8hXyCiZB6eHqBfYB3eIKAVm1Li497gYGFdYR9hYaCgXeChImBf4V+hYiEdnqBi4V0hHeCgnh+inmHgXmCfYGDhoZ+hHmAh3qCfniJl3+Qgnd8hIZ+hH98dYqEe4N7f4J8fIWKe35+g4J5gHl9eXx9hIJ9fn9+foV5gIF1fX2GfX98j3uBeXJ8fomAgn2Ff4F/gn2Gf36HfHl5fXyKfXqAiISMfIB/goV9gYKHfXt6foV6hIB7hHmBeICHh359g4N+gn2Eh4B6gnuBfX6DgH96g3d/h4h+hoCDg4N8gHWei36Kd4Z7got7gH2AeYeEjoGIhHl+foeFeXqQeYJ7goqNfn2GgIJ3h3+EiIB5goN9g3t+gXeAfn96hHiBf312doGAe3h/hIOGgIR+fX+Hh4Z9fX+AfX5/e3R6hYiCgId3e4R/hIKEe42AeYeFe3d9hn97fYCHeYF/hYeFfHt+baKPe4eBgnuDfYB5foF5fHuGfHmBhod8e319hXiCfXaQh3h5g3qGeoiXgYd/g4B9i4F7f4J7h3mEhIN4god+gX54c3p7i3x9gH6Fg319gXqHenZ7doeHfHuEgoJ7e42GfYF4h4mAf3+BhYmBjH19g3d9enKAhH59dnh9hoiAfn+AgYV/dYB+e4OBhIV6f4KEfYB4gIR+gHx6dYGAgIiDiqGWeIJ7fYB9kopqgYGDfIeFeImChId/en96fn6DgHyFfIWDeHaBhIh/hYeBgnd+gH+FeoWBiIl8eoh7gXuGg3x5gH+AhIh/dIZ6gnl/goN5gIt3gnd/homChn+AgIOBg4Z+gouFfYmAeIGVf4CBg4WBdXmCfXOFhoB6hn58e32BfX6BfH2Cf4WCfn2JgnuIeX+GgnyCgX1+goSAg3mBg4N8e4GBgn2Df4GJgISFfoV8hX98foN8d4B7d4GAjHZ8hoeCg3+Df39/fH97g4OCbIhrb4t5h3Jdj41/i32Id4R6i4eFfW6EiouBe5CBfY2Fb3WIg4t7hHF/g3F7knmLenOBd4KMiIt6iXeBfnaKfGSQmnyQhnJ4gIZ/hH16foaBdYJ2foR5fYWDe395hoFyg3R6cHx6hYd7e31+fox0goRue3qJfH55k3aEe2p9f4x7g32KfXyBhH6HfHuNeHd7eHiPf3p/kYWPeoF/h4h8gYeJd3Z8fYd6in94hHSFdX6RjH18g4d/hHqGi356hHiAd3iAeXtuhXN9iYp7kXyJfoZ6enOYk4COcYRapJ+QfoJ8dI6GjX6GiHN8eouIfIaPc4J6k4qZe3qLgIVvi4CEin55hoR4hXh/gm5+eoB5hHKCfXp7c4V+eXmBjYaFfod6fn6PjI17foGAeHx9eXB9iomCfY5/boZ+i4WDd499e4mOenN/jH57fn6Mc4WBgYx/e3p/b7OQdYp/enuDd393eoB2eneMd3OIiYx5eXt3gXWDfXeNinJ2enaOfJCMgIyFhoB6kYN7gIZ7kHSGg4Zzgox8hHtxcHaBkHmAf36IhnyAf3CNd26Ig4F9eHuDhIV1fpCHeoNykIeCgX6DhIyCkHqBhHJ9fG6CiIB9dHWAioZ+gH+AgIh8bol9eoaCgHx8fYWDeoRxgYd7g3p0d32Afo2DhJ2YaYd0fIJ9koV6f4GFfYqIgpB4iI6CdYB4gH+FiHt+dZqLeHWDiIp+iomChW97gIGLfYV8kYeAdY18gnaPhXp2gIB8h4x/c49vg3KAhIZ2fJR+hG1+j4mEjnyEf4h+hIt+e4+KfI2EeHmQfnuCf5CFbnaId2qKi356jH18e3t/fnmBenWKfoWAe3yMhXyNeICLg3mEg3mAhomChnaBhoZ7en+EhH6Je4OPhoSEeoh5iX95gIp4f287coqDfnKBi4aFjH+Ef4GAeHt1goSDcouUk41z1JyofWeDeJqdpHuGcG+AdpR8cGuChoN8a2qDfZZ/j3ZvdJuFeJiJbKxxmn12mICBbm2PdpWEnpJ0cpxzaoJPeZuUf1x8c3aHl01okHaUfXWOmUlohH5+fX6Og42Ln5SWh3Z6i46Jgm+JeYKbfYFvh36LRoiNnKmUe3FtfI13jnJ5eY51e39uhpSdfXVZj4dshWxQjHuEc3eKdY5qipWTiHeNdX2Geph/oHtxZn+OdnWGepF8bnmae5GDhX9yeHySdpmJb22MbqRuhG99lZVscXRjjJJgtZyujHp9mniCW4Jdd5mMaGBwi2l7lniSdYSKfYBue36VaqN1cH2ShHmBe5GFgZGIhX+LdZmCgHClnXyCmJ+Ih3FkhG2JkXxva2+PfXl/lJGOkKGYcGyBe3mOhniKgXVwdnB6lVddjp6HaX2WkHxxmHyGamiDhIZ9pWxsjmJzk597jXuQh3qRd5V+eJR9bWySiISCdZWArKNacpeVoIpufGlUcWyEb3CIYX+MiXODdZt9dXuWgVqJg4WXgJZ4V4OPf454eY6Hc5Z6eJh6oGZugHprhnuLmlB8hXqUe3B8hX58bWqDWIKUdZiIoKt+cX2IlaKRbmqCiH9/inmBlYt8lGR4j4iIfWh1hHuQh2uJgo6QoHmFdW+BknJ0jI19gnyDcXakeXp7mWVvpn+FbmuHknyQiX16d6OElnV0kqKGb22FcGqEe5mNfop0llBrfG+AkGaPdZN7f42Qf4iCb2yHloJ5dpaFdn2TjHl4fJeHeW59dZV3fYF6c3GFbGVvkmCGmY15lZCBjn19g5RueZt7a3uSan+Ph5B9kHpzkXF2endne3JjdplwmHt3e5F/fZCEcnKCepSDdHqKjXx/e413f41nh3Rui3eIc3uOiImIjWIflYN4iISQcW59e3J9hn2DhpGFdXV+jntwYnmDaYNjio9/hW95aIKBjYyDgmiEjZKDfomGhZSIcXKJfZOGh2h/iGd3mGmTb3eIc4GSjJJ4jHGAa3OOfWKTlnmXimp1fpSAjIB1d5eGb4Fwf4d1eJaIe4N5h4Vsh3FuZXF1hIt8d3V5e49tgYpjenWMd312oHOEc2J6hIl+h3yNeH+Bg36Ge3aVdXJ5cnmUeH5+lIyTdIF/iY53hISNdHJ7fI55kX93hm2Kbn2YlH18hop9hXiLkX92h3SAdHmAhYNth2p9j5J4lXCRfox8cHKQmIKWekBDbX9ueod8bZSIm3yRjGp4g5iOfJWHaoN1kHiLenWRgotpkXOHkH14hIl2iHKAhmZ4en1xiWqBiG56aYOBcXGAi4uHf5N3fX+XlJR6fYB/bnR3dWd7jZCChYyAaIV1jomBf5GCeJaNdG5/kn56fn+Ra4WAh5WAeHZ7YnJwe5GDcXOBcoB1dYBxe3OReHCIjpR1eHpzhWyDdHKAjmxzbXSKfJKAhpOFj4V2mYJ7fo53kW6JhY1qgJt6iHdrcnKImnh+f3yOiHh7gWyVdmmQb5WNd32GgYhxepyHcoJykI2CgH6GipSFmHiAiWh6c2aDjH1+bW9/jY+Bfn6Afot6bICBdo6BcHKGeo6FcIRzfpJ2iHdqa4CCgZGDe5OIhHxnfIJ3ioVxgICIfJGKbYJ6jJSAb391gH+IjHR/dpSOcm+Di5KBjo6AiGN5gIGQeJF+iYaCc5N7gnCQiXNvfoB5i5N9bYCDiGt9hotuf4+FimN5i46CjXaFgId8ho9+hJiPepSCcXOEc3R/fJCIbnOTd2OOk393kX17fHR/dnmDdn2AgoeJeH6RiHqTc3+ShneFhXWAioyDiG6EiYt5dYCIhX2LdoSOh4uGeI56kX52cnx1fY6saoOAdnt7joyDjoSFfoGCb3Z3hYiFkneNknZ3cY+LcXp/foOJgHWLc316fYF+eICDiIJ4eoCDdIeEh4F5foV+goKBf4p+h315h4COeoGGgYWBiYZ4dH+BeX9rhoKCf3t/g36Bg3p+fnyCfn2Ah3V6goN7f4N7h4J/hIOGg4J9goOBf3x3f4d/fHt8fn2Ecn6HhIWIg3V2gIaAgoB5f4Z7e3eAfYSKeHhzgoR2in9uf3yCgISBfYd6foWIgoKDg3uDf4OFi3yFen2FfYCEfYeDfnuLgYOEfnx1iISHgYaBe4KFe4x4gH9+gYV3gnt3hllneYiNgX98hoaGeYB1goWDeXt8hXx8fn2FeXZze3p9f4aBgIl+gXuGg4J7goKEhoV+gYB+gIaCgpdshXiEg4eEiIF2hYOBi36CfYWFfX2BgoKDgIeHdn2BhH5/hXh4hYFzfYB9h3ZtgIWDfHuHiH2BgX2Gen2EgX56fmN8iX18hYd+fX6FfHuEdoWHeoKAeoKEhIN6fIB9hop5f4SIiYN5gX58eoCDhYCDfX6EgH+Agod+fIZ/gHuDh359eYh8dn6Hf4eCgISCeYOGdYSIh4B/fH94gYN+iHWAeHyGfH99g3+CeX+Dd36IgIODg4WCgH2Dg4iHeIOFg36AhIN+hHRzhXp+goKCfn19c32Hgn+Ch31/g3mGfH1+h395mHSMf398a3uCfHuDiH99gnWJeH+GfnuEhX6CgoiLjHt7gYeDen+BeX19hYCEfIiChXqDeXp7goCGe4GEhX+CfoJ8eX+EcG5/f4KEfoeAiH54hICCb3x8f4Z5fYN5fICFeXp5hXiChIN9goN/iYV9e4V9eoWGfHuIfHyGhIR+g4V0hIhvgIV2eXl2fYqAiX2Df4WDgYOCfICFgIKFf4SDgX2FgIZ+eYhziIJ6g4WDgHuFfXN+h5fNiHB7eYqCfH5+f316gXyCfIKBfHyDgIN4c3tpbnePgomAkHuGfXt7fYt9f2eCgpKJgZB+fJGCYnmSgZN8hXB/kWN4lHqJc3R/eYmvepiFkHl+cneDalqWj3t5mmhvfpF/noB7dpiGZXlxfId2f497foh1gItakHFvaXN6iJJ5dnZ5e4ldgZlfeG2BcnqBk3SHc2KCiYB0hYmJe4x2gYGCcmWUbXiAZnJ/eoR4pJB8dH6CiJV1gI2DcHiAgJh/mnh7inKTfnWfjXeDhYyGgoGPkXSBiHeEcXVugIF4jXKEhZuBkXuBfox5c3iBnn+Hd7THeneIfYh5cZ2Sjnt6lXF6epGCgJKCYHt3jHR6dWiKhpZvkXiClXZ9hY5si3OKi2t4fH9oiHOEfY1tdXqDc3aClpF5hJh6j3uYkqCCeXt7cXV5cGqEgI+DgpKCcXdoko9rfJJ+fo55bnCEj3eAinyQaYCRfZCCenRuhHB8gZWAdHZ8bXx9b3d1bXadcmyHhaN6e35og2yBbnWHj3Z8c3V9fZF+fZKDooeDmXyAf454kXmFg5hjgpp9lHJmbXuDkHeEeoeTjHx6c2afZWegdJqQcnx6fJRrgJODZnx8jox+iYCLfpKEknWEjGqDc2aIkHZ/bnaEeoR7gn17fJd7c31xfIt/cnaGeox/X4B+fZB6k2pvdXd+e49/gZKAbn55fYdxiH6EfHiMh5WHd3eAfpWJaHd4jYCLkHqAgZKFbXKIgJKDhIx9k16AeI2RfJWQiH9+dpiBf2mTlG11fH5ufpSFhHV+hnGRhJVug5F8kWF+fox8jH18folxf4eCfJJ/f5CBcnZ+dHZ9gpeIanaRbWeVj3WAjXiBf3h6e450e410hYx8b3eAh4mTf3qXg3yJh3mFh46Li3GOhZWBfXiOhIaEdYx9kZOAfJd9lnV9d310d4CIeHh1fXeCjYx/k4KAhH15aXh8f4GJfICOhn6LeYCIfn14foqCj35/en2CgId5eHiCgYB9eXl9goV+hXh5eY6JiISIcpNxiYN6gYiFaX+YfY16iYV2dn+FdYBpkIiBgXZ+kHyOhXp8e3mFgICEh3N3goKAc4ZvhoOLiYeJhIN8gISFhHR4gIeHgX1wg4CQboZ/g4aIgnd8eY10hYZ8fYJ9fHF2fIeJfn1ph4h7hYNjhIGBeoCRfoZzgomDg4OEf3qEgouGlnp9dn2EenuHeop+e3iJgYeFg4Jzf3+NgpKQb4GPdI1wgXp/hod0fXx3hI+hjICBg4N/h3mGeIF0iIt+fHNzg3d6fXeFeoR8f3h0gISSeIp8f3mGfYV0gIaLgIuFhIN9e46GgIKGjHyBhYl/hYVvgHmGkn96e4eOgn15hIWGf4eIeHuBe3uAhnZ1fIRpgHp+h3Z2foeCeXqIi352jH6UeXiBhYR0lHV9iX55hop8gnuOgnyIfYKAg4N3dIyJhYZ7fIiAhoh8hI2GiYZ4gXd3eXl8mYKVeXmDgn+Deo53fomEgXSDhH2Mgod9c4CCfop8gId8eYCDeYKShnx+gIB0dIuAhnF7gHyXe3x6i4GEdnmBdICBgIqKgYmAgHqCh4qBeHuBgn58f4qHhn6Bh3x9hYd7f3l8hn6JhHyEiXyMjXx9fHh9hnl6fH+Og4aFgXuCenh/iYB3i36BcnyKgXeJjYF8fIh9jHZygIeBc3iDeHqGh4WKeIt6hnh5f356h3+Hf4B3hYGPgHt2b3yIj36GdY+ZfIKOgnx8iIaLfn57fIZ7gX91dnl/fXRyhnl9h4Z7hIWBg35+hYl4gImFeXuGd3yDhod6hod8iIl7gH51e31ue496kH1+foqAf4iEeXmIfoyKeX2Okn94eYh5goNvh4R0hYWEfnqGhYKJen+Lg4F+h4B9fXx9e3t8hYNphYWFent/f4GLg4GJd3p+goJ5fId9iIF9f32EgYt7fHmBfn6Ce3t+jYN7f3h9eI6Mg4ePd4x1hYN7e4BtcYCXfIx3hoF8g4WDe393j4SEgHZ+kXKVg3x5gHmGf4KChHp+gYCAY4tvgYeUhoaGgIR7gISCh3R7f4WLgYB0iIGPdYZ9goeGgHmAcoZuh4Z+fYGEfHRyfYaDg39uhYV/gYRmiYl/dnmnf4d0gYaBgIaEgHuBf46Gknt8eH+CenmIfop9fXyFfoiEhIV3f3+Mgo6Rd4CQeod1gXx/hIN2eX97foGJhn58hYGAjWeDfH96ioR+e3Z4f3qAgHeIfIZ/f3tyfoCTeIh7f3yDb4dxfYuNb5GHhId8e4iFgHuGiICChIZ/foVtfnmEj353dX+KfoB9goWEf4WHf3uDfX1/iIVzdIZrgXl9g3x7fYiAe32BiX54ioKLe3uChIZ5kHF0gn96g4R+iHyKhYKGioB3h4Z6c4mLhIZ+fIqChYR+gYeHhoN8f3l8enl8j42ReXqBhIGBeYt4foeGgHeEgoCWhH+EeIKBfYp7fod6hoCChIN/hnp5gX92b419gnh9i36rfH57i4OBfXqBeIF/foiLgYmAgnx9hYeAf3yEgX58fY6IgYKChn1/hoN9gXh8k4mEgn+ChYONh4CBfnp7gXx+gIGKgIOFhoF7e3Z9hoB0h39/eHyJg3mMiYB8fIaAhn1xgIV+enqBfXiGh4uMeol4gnt8gYJ+iH6CgoNzgISSgXR+d3yBgIN+d4uOe32SfnuBh5GEgn9/fYR9g316enuAfXV3h3x+hYN+hIR/f3uBh4NygYl6fHyFen+ChIZ4hoV/hIR+f3x4gXxxfI55jn18foh/f4aFd3mHfZCJenaVkYdxeIV5hIJ5gYZ0g4KDgXyEg4GIe32FgoGCiHx7eXyBfH6BfI1qiYKGe3l/f36FhYKDeHp9hYF8f4SChoSBgHyFfomBgHyCfHyCf36AgoWKf3t+foeGhnyReIh6hYJ+fW9kf4KDf4Z8hYF+jJNzfn9+gYeNgXl+hW6KgXx8iXuJf3+Egnp+f3+BZJCBfYmahYWDfoZ8gYODh3aEfoOMgYJ5jIGHeIR8goqCfn2CeX56goGBgImGfntxgISBhYN0hIKAcINvkoOQfHKUfn93g4OBf4CEe4CCeoyCjYB6fIGAfHuEfIV8fX+Af4WChoV9f4CFgISGfoSIeoZ9f32BhIF/eYGBgIOBgn9/g4CCqEp3foB8goSGgHp+fnyAin2JfYSAgIB3fnmPe4V8fICBZo14d4uEUpqGg4WDfYWEgHuEhYKChYV/d4V1fXaCiIJ1bnSDgoF+g4SEgYmAfnuDfnyDiJh/bol6f3p+gnx/gIZ8eoCChIB6dXx7f3uEg4l+lmZqfoF6g4WBin+GiH6GjYd1hYmBb2+KgoaBgIuChIF/f4eHhYF/f3t/fXx+bp6GeH6Ag36Ee4Z9fYCOgHeBf4WRg32EeIF/fIZ7f4OAiYh3j41bhndug4F8cIyCgnl+lX+ZfHuAi4F8fn2DeYJ9goGRgot9f4B/hoV/gHuBgH6Af4eAhYGAg35/g4J/f3t9m5KBgn2DgIaRhYCAfnx/gHt+gICEgYCBhICBfnx7gn9zg36HgICDiYGMgYF5fYR/gYZ7god6fHqCfXuGgZGMfYV2gnyAgIKAhX2Bhop1eoiOgn2Hfn94folygImCfXuIfn2Ah5iCgX2BfIR/gnx9fXuBfnl7gnx+hoKAhISBfXiDhn92fIldfICCfICAgoZ7goGBg4CBgH18g4F4fIh3in98foV/f4aBenmDdo2FfHKNhYV/e4N+hYR+e4J1gn6Be3+BhICEf4GAhYWCi356enyAen+CdY92ioKCfH1+hICBhX99hYSDfXx+foKEgH2CfXx/gIl9fn+Cf32BgX+AhIKEfn+BeYOEgWuWfoN+goGAg3x2goN/gYN9g4F/hZB0foKAgn+If32Aeox3g3p9iYaMgIGDgH1+gH+AaIuRe4h9g4GEfIB+gYGAh3iCg3yLgYN6ioSDe4KAgYt/gH6Cf39+gX6Af5CDfnlxhIF/g4F5goGBZ4R3lHeVe3B4gIF5gYGCf32AfIGBfIeGjH99fYF+fXuDfoV+foJ/foWDgoN+g4GBfn6Eh4WJfoF+gX5/goF+d4B9hYF9goKEgYCAi3N1fIF+hYGGgH9/gH1/iICGgIKBgX52gHmGfIN+foKAd4SOeYqFaJB8g4aAf4GBgYCAgn+BgoGAc399fn2Din92c3OBf4B+gYCBg4Z/f32BfX2BgpSKbYSDf36BgH6Bg4R+foF/hYB7fYB+gICEg4Z+hH97fHyAgYGAiYODiICJg4N4g4Z8c3CFgoSCf4mAhIJ+f4WEgoCAgH5/fn9+Z4mFfIB/gYCBfoJ9gnmOfXuCeoaFg3+AfIR9fYZ7gIGAf4h2hotshXp3goF9boOIgXt+kn93fX1/i4J4gH+CfoKAgHWYg4V8f4GAg4J/fHyAfn+Afnp+hIB/gX2Bg4J+gHx+hoiMgn+CdYePgX6Ef35/fn2AhYB+f3+Bfn+Cfnt6e3t8gH6HgICChYOHgIB6foGBfYJ/hIN8f4CCgHqCe46KfIV4gX2Bf4CAhXl/goZ2d4aJfIOJfYF9goVzf4eBgHmBgH1/e5eAfXx/gIGAhHx9f3yBgH5+gX2BgoKBg4GAgHt/hn98f4tjfoKAfoKAfoB/g3+AgoGAgIB+goF6fId6iIB9foSAf4ODfHuEd4yAe3GChX+JfoZ/fYV9en17gH6AfoOCg4B/g4KAhX+Bg4F+fHuBfX+AcYqEhICCfnx/hX19hX18i4qIe3x+gX+DfXp/e31/fISAfYKCgH99foGBhH5+f4CDd4OFd2eVgIF/gX6AiY5/goKCg39/gX5/fot8gYSCiHiJf4CAdZd4gHuAh5CRf4B+f4CCf4B9b4GZd4Vmfn+Be3mAgICBiHl8jnWDfX14jIGAgYJ/goZ/gn+AgId/gYJ/fJJ5eXNtg35/gX56f4F/a3yAkHeHe3NzgYF5fn2CgX1+gIR/foWNj32CgYN9f3+GfYaBgYOBgIGHgoR7gYF+eIGEjYaKgYKBfoGBgn5/fH19hX57gYGDf4B/Z6N4fIJ+hXyLf4GAfYGAgISBgYGEenl0hHV/goGBf4KAhHqSe4aHkXx0goh8fYKEgoR+fnuAgH9+dXuBfn9/joB5eHOEfn99foCCgoR+e4KAgYGBfIOOa4GIf4B/foCBhoF9gYKAiH1/fox/f4KBgYh7bpyVfnuBgICAhYiEiIWEe4B5goJ8gYGHgYZ9eIKCgH6BgICCgYB/foCBgIKBd2+CfoKBf4OCg4J/jnSKf4CBdIJ1g4F/gYGAe4h9goF9d4hxgIZ9gXyBf356bneOfYCBjH5nfHx8jIF2fYGCgIGAdXOhg4SBgYN/gX9/e4B9gX2AgHCBhH58gIB+gH6Afn9/d3mPfoKBa4GKfn6Af4F/fX9/hnx9gIF9dYCAe3h7eHqAgYCAgIGBhIKEg4F5gYGBfHeChICAfoKAfnqDcYGIe4h3f35+fH98f31+eIR4eH+HeIKAgICHhHiBdoB/g3Z8foCBZYd/fX58gICAg317f31+foKBfX+AgX6AgH6Afn9+g4CAjYeJgYJ+goF+e3+Bf4J/f4GAgIF8f355fYp9i36Bf4WBfoOFf3uKeoqDd3Z5iHmCfox9d3h0e3t9fnx/gIJ/gX19iIGChHx8e4R/fHx9f4B9d4GLgn6AfXyAhH5/f357iISDfH98gYCBgXx/fICBf4KBfIGDgIB7foOBhn13foKCd4OOcn+RgoGBgX5/hop4gH5+hIB/gX9/gIV9f4KAhYCJfoKAeYiBgnyAi5iefoB9foB/foF+d3+ccIBzfH2DenmAgX1/iXiAlHZ+f4F4jIGAgIKAg4J/gYF/eIZ6foGAc4pzenJnhH9/gH95gIJ/dniIjH92fHJxgoJ5gn6Bf3l9foOBfIqUk3yCgoKAfnyJfYmBf4N+f4WHgIV6g4J/fYOChH2Pg4GAf4KAgn9/eoB7g35/gYKAf4KAdJJ5fYKBgoKJfoKBf3+BfHuBg4GCfHduiHeAgYCAf4WAfXqLfImJjXd6g4p9gIOHgoF9gH2BgoCAeHmFfoGBj391bHCHfIB7fn2BhIJ9fYCCf399f4GNdHuPfoKBfoCBhoF/gYR/in18dY+Jf4GBgYd8eJCQfXqBgn1/iIiLiIl9en5/eoGEjJGIgIV9eX2FgX5/gIR/gH2BfoGBfYKBg3KEf4R/gIKAgoCAlHeKfoCCcHpzg35/gIJ+eot/hH+Ae4VygoR8g32DgIB8enuTf4B/iYZuf4B/ioFzfoKAgYOBb4N8hIGAfoSBg36AfoF/gnqDgHiBgH18foCAgn9/fX9+hX+CgYSCbXuGgHx/foGAf39/gn9+foF9en9+e3h5fXiBgYF9f35+jHyBhn55goGCf3p/hYB+foGAf32FbH6Deop2gX6Af358gHp+eYF/dn+Ie3J7foCKhXqJeHl9iHN6foGBanSIfIB9g4GBhn56eXt9f4KBfn+Af36BgX+AfYF7hH5+h4GOgYOAgIN/e32Cf4GAgIF+gIN8f4F6fYt7jn6CfYSEgISFfHqMeYqAe3N4hoR1dYR0fXp6eXl/gHp+foSAfXx9hIGCgX1/eoN/f3+AgIF8fIOMgH6AfXt/gn+Af359goKAfX98gIKBgYCAfoGCfoCCfYCBgX9/f3+BhX94fn+Dd4WVdI+AgIOAgX+BhId4eYJ0g4KCg3+AgIhzf4N+g4iPfoCBfYCHgXp/h5mVfoGCf3+Bf4B+inyYcX16gX+EfHt/goCAiHqEl3WAgIN6j4GAfoKAhX+BgH+Benx3f4CAd4hygH1ihoB/g4F7f4CAh3OGhYRxgHNzgX55hH9+gHl9fYV/d5GSkYF7f4N+fHWIe4aAfoaAfIeHg4V/gIGAgYd+gHuMf4GBf4GBgoF/fH92gYB/hoB8f39/fIl+foJ+fYqJfn+Cf3+AeXCMf4KFf39tiXSAgYOBfYR/e36Kd5CLhXOGgYeEgIOFgYF/gX+Bgn+BfHeGf3+AiYJyRml9foB+gH+DhoCBfYCCgICBgoKNg3mPf3+Cfn5/hIJ+f4R/iYB9gIeMf3+CfoeDgIOHfXyAgYGBjYuLh4x8fn6EfYCDip2YgYWCfH2FgoF/gYaCgoF/gICDf4GDgHJ5fYWBf4GCgYGClnOLfoCCcXJ2g39+f4OAeop5hICEfoV1goJ9gH18gIF9jX2Qf36Bh4pzfX59h39zf4CAfoOBdo9shYKAfISAgn+AfoGBg36Dfnx/gH58f4B+gYCAgH9+jIN8fX+CcXl8gH+Cf4KBf36BgX9+gIJ+fYF9fXl2gXx8goGAfX53jnSEg395gIGCfX+AhYJ/foGDfn+HYXtpfYVzf32Af4B9fHyAe4CDdIGMgWuEfH+LhH2Hfnp9iXR6foCDbHSDfoB+goCBhHuAeX19foCDfn6Agn+DgH+Bfn98g4F9gX2DfoR/gYKBfH6Gf4B/foCBf39+gYB8eol5jH99foaBe4eHenGMeYuBfXR1gIZ3e3h0hHR8eniCgXh+fYSBfn9/goCBgH5/foJ/fn+AgIJ8hIKMgn+BfXuAgoCAgIB8goODfX99f4KGhH+Dgn5+gIOBgXx7f39/gnuCgn9/f32DhIKEc5t6fX+Cg4GAgYB9jHWYfHyOgoN/goZ4fYJ9d4GVgX6Dc3yGgnuBfW9eg4GEgH6AgYGAlHeRfoCHg4CFe3h/goGCiHiJfoWEgIB+k4RyfYOAh4CHgIKAfnR8f36BemdziItjhYGAhYJ8gH+BhXWFg4JugH93gHt+h4F+gXd/e4SCbqB/kId7f4OBd26CfIp8e4R/e4qHhIeAgYF/e4GEgGl7foGCgYCChIF+eoB6gYGAiIF5f36Cgn5/e4KAcISKgn6Cf36CiYeNgYKFhIVzfXmAfn+Ce4WBfXqJcZZ2hH6MgomKgYJ6gYF/g4F9g4GAg3V/f36Dg4Rwq4SDgH+Ag4CDhYCDgn59gH1/h3uLhnaLgH+BgXx/h4CBfYSAiIN8lH19gX6Cg4eGgIKEf3qDg4CAjIBwgIJ2gYF9foKDgmySgoWDf4KFhIGBe3yJg4GBf32Agn2Gc3F3f4aFfn6DfX+FdoF/f36DgYOKhIKAfYOAeoh1fn2MgYN8g4J+hHx+hIF9lXeKf3t/hIF7fX+AgoRugXt9fISAfI+Bg4SCe4SChYKBgYB9hYCGf3iBgn9+f32BhIJ/gH6AiHt9gH+DgY1/hIKBgn+GgH2Af4B/gYGEfIB+f3l0g3p/hICEhnuAgo2IhIN8foGBgHuAhIOBhX58f4CAfZdwf39wgnt+fYB+fHyEgoN+eY6BhH6OinuHg3+DhYKBgoF+gH6CgId7fn5+fX+Dg3qChX2EgX2Ef3yAgYOBg4CCf35/goJ9gYd8fIWAfYR/gICEf36BgH6AgIB+hYJ+d4d5jYN4fIaBfIqDc2qAdpF2gH11fYR5fm58h36Bf3eBhHV+e4WBfoB9g4GBgn+AgoN8f3+AfoB+hXuKgoCCfXt9gIB/gIF8gYJ/f35+gIGFgICCgYB9gYKAgXx7gn6AgHuDg4N+gX+ChoF9epCCfYCCgYKBgX2CiXB8en2Rg4KAg4V9fYKAbnuQgX+Ddn+GgXuAgnd5g4KFgH2ChIGBjHqLg4SGgYGFfXyDg4CBhnSGf4qGgH1/hoJwe4OBgoCEgICBgn5+gH+BhWZ9iJJohYCBhIR+f3+BfXp/f4F1gYJ8gHt/hIGAgnl/eoKDbpxzj4l3fYR/dW98eoh5foSBeouDhYaBgX+AeH6Ff255foCCgX+EgoKBfYF8gIJ/goOAgH+BhHqBfYGAc36MgX2Cgn1/jouGfYGEhId1foJ9foGCe4KChHqHdJJyhIWJgYWNe4KCgIN/g4F+g4GBgXqAgoCBf4Rzk392g4CBgICEhICDgH56f3+Cg3qIhXuHgX2Cf36Bg3+EfYOAiYV6knt6f3uAf4GJgoODgHuBgoGCgH5yeX95g4J+goKDhWqAhIeGgoOAgYKAfHeKgoGBgn6DhHuFd32CfoSEgX6Dfn6HeoSAgH6Dg4OIgoN+foOBe4lxfnyPgoN/goJ+gHyAg4GAjXiHgH2Afn97fX5/fH9tgXx/fYKBf4p9g4GCfoJ/hIF/gX99g4OEgHqGgYB8gH6BgoGAgoCBgnyAgH6EhYl/goKBg4GGgH6AgH99g4GEfn+Afn5xgHuCgYKBgnl8gYqBgoF4fYCDf32BhIGBhnx+gYB+iYeNgYBvgHx/fn6AfnyFgIN9eo1/g4iHiHqGgoCEg4OBf4SBgX6ChYmAgH5/f4CBgnmDh4GHgn6Cf32BgYCBgYKCgX6Bg4N+g4V/foOAfoSBgX+CgICCgH+Bfn5+g4B+d4Z3jIN5fIl/eYqBdGl4eI5yf4B2foF8gnx/hX+Af3t/g3l+fIR/gH98gIKBgYF/f4OBgH+AfX+AhHyFgIKCfHx+gX9/fn97goKCfH1/fYN+goKDgH18gISBgHx+gH6AgXqDhIN+gXyChIB9gIyBfoGBgoOAgXyAhXR4e36PgoKAgYJ+fIF/c3+OgH6CeYCDgXyBgnt/goOFgH6AgYGEh3qHgn+GgYCFfnyEgoKBiXSLgYqHfn19f4FxfoGAgoWFf4GAgn9+gH2BhXeBiZVtg4KAhIR9gX+BfX6AfIF4gYN9gHyAg4J/gH6CeIGAcJhrkIZ2fYGCeHB1eYh4fIKAd4yAhYiDgIF+eICFfXR4fYCDgX6AgoKAfIGAgYF+fISHgX6CgnyDfYKAd3+KgXuBgH2CioaCfYGAg4h0foOAfX+CfIOAg3yJd4puhIOEg4SNeIKEgYB+goN/goKBfH6CgH2EgIJxjIB+gYGBgoKFg4KEgX58gX6Ag3uEg3yEgH6BgXx/hIOCfoKAiYR6int6gHx/gIKIf4KAgXyBgoKBfX14doB+hIJ4gISDg3GBhIaFgYKCgoKAfXqLgYOBgH2CgnyGe36De4CEgH6DfH+FfoeEgX6EhX+Hg4KAfYGBfoRsfnyOgoN/g4N/g3x/hISCh3qDgH2Afn9/fn6Adn9tgHt/fYOBgYh3g4SDfoN/goGCgH6AhIWEgXyEgYB8gH6AgoOBgn+Af3yAgH2Dg4WCg4KCgoGIgnyBf4B6goKHfoCBgIFwfn2BhIB7gnt6god/goF3f4KBgXyBg4KCgX1/gIB9hYOMg3xygH6BfX6BgH2EfoSFfYp7gYSFhHqGgX+BgoR9gYiCgH6DhYOBf35/fX+DhHmFhn+EgX2DgXyAgoODgoGDgX1/g4J/g4WCfoKAfoCAgYKCgX6BgH+CgH5+hH+AeIJ2jIV4eod/eIuAdW1yfYhvgIJ8f4B9gn6AhH6Afn2Cfn+Ce4GBf4B8g4GBgIF8eIKHgH6Afn6CgnuFgIGDfnp8g359gIB3hoCCfn2Ae4B5gYGDgX9/goKBf3yAgn2AgXyBg4J9gX2ChIB/fo11e4CBgoKDg318gnd+eoGJgoKCg4V8fYGBdYSLgn6Ce4GBgnyAgn+Dg4OIgHyCg4CFhHuHgn+FhIOGf36EgoGCh3aQhYqMgIJ5e4BzfIOBgoSCfYCCg3yBgX6Dg32CjJxxhIJ/hISCgH6CfH+AeYN5goSAgXuEg4KAf36Den9+cpNkkIZtfoGAeXNyeoh2fIN/dY19hYmHgoF+f4GBe3l4fIGBgn6Dg4OBe4F9gn99d4COgH6BgXx/e4CCd4SEgX2CgXyBhoaEfICAh49ygoWCfYGCeoB/hHyFe4hrgoKCgoWOgYGDgIB/goCBg4GBfX2CgX6De4Fuhn+Bg4WBg4KGgoGDf3x+gXyCgnyFgHyFg32CgXyBgoKBfIGAiINzh3t5gH1/goOIgYKCgHyBgoKDfn98doGCgoR7goKDgHKAhYmLgoODg4OBfX+JgoKDgX6Cg3yCfICCe4CAgX2DfIGHgoaJgX2FhXiHgoOAfYKAgYBrf4CKg4R/hIOAgXyAg4KDgnqFgXyCe4GAfX+Ab39vgXyBfYF/goV4g4OCfIB/hIOAgICAhIGFgnuDg398gH2Cg4KAgn+BgH1/gH6FgYCCgoSBg3+FgH6CgIB6gYGIfYKAg4ZugHyAgYF8gHl8hYR8eoB2e4CCgH2Bg4KDgHyDfn+AgYF/hnhxgnuAfn+Ag3yCgIOGfId+g4SFhHuCgYCBgoN5hYiEgnyBgIKDf35/fYGChXeJhICEgX2CgH2CgoOBgYKEgXyBg4N/g4KDfIGAfIKBgoGCgH2BgH2Bf39/g36Cent0i4Rze4h+eYt7eXBsfoFxgYF7gH97g36Bg36Bfn+Cfn6Ee4F/gX9+hX6Bgn99eIGLfn+AfH+DgnyFgIOFfnx9g397gIF1hn+FfYB8fIB/gYGGgH6AgYSCgHuDf32Dg3t/g4KAgX2BhH94gYpye4GAgYODgX17g3p9fIB/g4SBg4R/fIGAdYqCgXyDe4GBgHyBf4CGg4GKgnyAgoCFg3qIgYCFgoKHf32EgoOCiHWWhoyShYZ7dn93foCBgYWCfoCCgn6AgX2Bg4CCkqR5g4KAhX+DgX2BfH6AfYB8g4OCgHyFg4KBf32BeoF/dYtdioRlfYGBfHdteoVzfIB/do1zhoiKgYF9gYB6fXx5fYCCgX2Eg4KDfYCAgH96eYGQgHyCgX2AfYKBeYF+g3yBgn6Bg4SHfICAipZ4g4WGe4CCe4GAgnuHfoFqg4GCgoSSg4F8gn98hIKDg4OAfn+Cgn2DdYFshX+DhISDgoKFg4WBgH5/gH2Agn6DgH2CgHyDgH2Ag4KCfYKBgoFwhXx2g3yDgoKIg4CBgH2Eg4GAe4CAdYKGhIN/hIODfnV6hYmOg4KBg4J/fIKHgoKDgnyCgXt+fICAeX+AgHyEe3+CgIKQgX2FhHeLhIKBfoGBg3loeYB9goN+gYN/gHyBhH+EgnuDgH2CfoCBfH6CZX92gHuDfIKBhIJ7goSDfYB/goGAgX2DhYJ/gXyEgYB9gnyBgoOCgn2CgH2BgXyFgn+HgoSAgXyDgXyBg394goCLfYR/iI5vfn2Cf4CKgnmFgIF9dn95foCCgXyCgoOBgHuEgIB+goCBiHJygH2BfYCAgn2AgYODfIN7goSFgHp/e4F4goV5hoiKgH2CgoCCf32AfX6EhneMgn+AgnyCgH2AgoKEgYODgHyCg4OBgoOCfoGAfoGAg4OBgX6Dgn2CfX6BhISBgHV1ioVweIp+dop9eXNqhH5yhIR+gX98hH2AhH6BfXyDgH2AfIJ/gYB7hX+CgIF9fYGMf4CDfYCCf36GgoGFf3p+fYB+goJ8gIGAgH59fYKCgoOAgH6AgYKDgH6CgX6CgX6AgoF/gHyChIB0gIV3foGBgoODgX1+gH16fIB6gYGCgoGAfoKBdYp4gn2BfIB/gX6CgX6JgH6Jf3+Cgn+Dg32FgH+DhIGFgH6CgoGAhXuWhIeThYd9dYB5foGDgYSBfIGAg39/gH2Agn6AlaWCgYGAg32AgX2Bfn9/f399gYSBf36EgoJ+gn59fYB9fIFegYJlfoF/e31ue4Bxf4KAd4tuhISLf39/gIB1fX58fICCgn+EgoKCfoKAgYJ8gYCJgn2AgH6CfoGBfYR9gH2AgHyBhIGEfYKAjph/gYOFfYCBf4F+gn6EgnptgYGDgH+RgoJ+fYOCgYKDgYGCf36Af32EbIBwgoGAhYWGhIGDgYKBgXyDgH2EgX2DgX6Cgn6CgX2BgYOBf4B/e4Fwg315gH6DgYKJhn97gX6BgoKDen+EeX+IgYGAg4GAgHl4g4iQg4J/goKBeIN+gYSEgX2DgX19fH9+fYCAgH2Cf4J+gICOgX2EhXiOgoKBfoGBiXFteoN6goJ+hIGCgX6Cg4CDg32EgX6BfoCAgX6DY4B+gnyDfoCCg4N6gYOAgIF+goKCgH6BhIB8gH6ChIF/f36AgYGBgX6DgH+BgHyCgX6Gg4GDgnuAgH2CgYF+goCKgnyIipF2f32BgX+IgHyJf4KAdYGAfIGCgH6Dg4GAgHyEfoB/goKCi254gX2BgICCg32BgoKCfoN7goKEgXt6gIZwgoB8hIiLgX2CgYGEf3+CfYGDg3mNgYKBgn2BgX2CgoKBg4KEgX6BgYGBgoKAfoGAfYF/goKAgXx/gH2BfH+AhIKCg3V5h4ZveIl8eox5eXtohXd0gYR9f397gYB/gn+Af4B/gX1+foB+gYF/fYGAg4KAf4CMf36Bf4GDgXyEhIOCfHiDe4J/h4KAgYOBgnuDf4KGg4N2gX6BfoKDgHx/fn+EgHuAg4KCgH6Eg4B3gIR5fIGAg4GBgH6EgHx6foB9g4CCgYKCf4GCdop0f3t+fYCAgH6Bgn2EgnuFgH6DgX6Eg32GgoCCg4GGf3+DgIGBg3agg4ueiYx/cIB+gX6FgIOCfoN/gX1+gH1/goB/ma+ZgoGAgn59gHx+fX99fIB6f4CAfX+DgoB+gn58fX97h3ZadoVefYJ+foNpe3lvfoCBdY9fhIiOfn5/f4F3fX56fYGDgH+GgYGBfoGChISAg4KGf31+gX2DfYGBe4N+gH2BgH6Dh4F+fYKCk6KOgYOHe4N6foB/gn2Eh3RsgoGDgn6UgIB7fIKDhIKDgIGCfYB/gX6BWoJ0f36AhISHhYOCgYN/gHyGfn6EgX6BgH2CgX2Cf3+CgoCAfoJ+cYVwgX9+gHt/hIKJhYJ8f3+BgIGBen+FdoCOgoKAgoJ/fnl1hYaZgIJ+gYCEeoZ7g4B/gH6DgXyAfoCAfn9+gH6DfH+HfH+Sf3yEhnmWgoKAf3+Ck11zfYF6goGCgIKBgH6Cgn6DgnyCf4CDf36BfnyGW4CMf32CgIGCgYF8gYGCg4F5gICCgXqCgX94gX2AhIOCgH6BgoGCgX1/gX1/f32EgoKJg4GDgHyCgX+DgYJ+gn+OgHmIlKF9f36Bg4N+gHyDfYKBdICCf4GBgX6CgYGAgX6EgX+CgYN+kl6Af3+DgH+Hgn5/gYGBe39zgYKCf315g4Z1gIN+hYeTf32BgYGDgnuDfYCAhXuVgoGCf32BgH+Cg4GDgoGAf32Bg4GCgoKBgIF+f4J+goB8f31/gH19f399gYB+hXR2gIhmdYxkdI5heoFihnN2goN9fn97gn5/gX9+gH59gX98gIF+g4N8fYN/hYSAhIKHf32BfoCBhH6AhIGBbV6Of4B9hYF+gYR/gHqLf4KDg4J4gXyBgYKDgn18gn6Bf32IgYKFgH2Df4N+gYKCgICDgIGFgX+GgH+CfYN9f4GCgX+EfoCBfoR3gYKFf4CCf4GEhYB9gH5/gIKEf4KBgX2Hf4CCgYCHf3+CgICEhHyifoSgh42DcoCBhH6IgX+EfoJ8gH98fn99gH5/kqCof36DgYR6f397foN8fYN7gH5+gIN9gH18f4F6goB6hnRjdYFmg4J7iIVuhX1yhIGEf3pqgYePfoB+gYJ/f3+AgIGAf3+BgICAf4GBhIKAgoKMgIF/gH+EgYCAfYJ3gH2Cf36ChIF5f4GBjZeXgoKGgoCGgYF7gn6DiHZzgIGBfnyOgIF6fIGEg4F9gH6Df4B+f3+CYX6HgX+Ag4WFgoCDgICBgX6DgH+CgH+DfYGDf4CEgIGCgX6CgoB+dYF1gX6Cfn1/gYWHgIN9gX5/goB/fX+BeYKPgIGEgoKBgH17fn6WgoJ8f3+DfoF7gYKCgH2CgH6GfoGBgoKAgICCfYF8e3uKf3+CgISVgoGBhICBjmSDf4CAgIKDgoGDgH+Ef4F+gYCDf4CDf4J+gH6GZX+Xf32EgX+Df4N+f4GAioF0fn6DgH5/gnxygn99hYGEfYB6gYCAfoB9gIF8f36Df4KCg4GBgX5+gH2AgoKAfn6DfH5+kJyRfoJ7hoJ2gH5+f4B7c4CDfYKBgIB+gIB+f3yDgH9/foJ+kmaRgYB+fn6Df4CAgIKBen9xgoGFgXx5hYB7gYB+gIOTgn+Af4KAf3yEgIKCgn6TgoJ8gH2Af4B/gIKAgoF+gX6AgYGBgYGChYB9gYJ8gX56f399fn59goB8gIN9iHl4cX1nf4Reen5ckIxkg3R4hIF8fYR5gH98gH59foN4f4J8hIB9g4F/gYGGg4F/iIJ8gH+Af3+ChH9/g39/fXNbgn+BgYF9gYKDfX6Jf4V/gYJ5gX+AgYN+f311f316gH2OfoONf3yNfoOPg36MgX2Ng4SJgnyMfIKPfH+KfIGKgnyRfX5+gICAfoWRgYKIf4OJf4B+gIKJfoWMgYWMfXyQgn2KfYCNf4GLfICLeomidXieiJCPcYCPiniYgX2LfYV4f4N6gHuFf4WCg4q0f36Ce5N3eItydot0cI55enp8eId/ioB7in96kYJ5iWxmbIBnkH95i451iHN2in+Eh3R8fYqVgoCDgYOHfoGEfH+DgIB8f4OGfoCGgIB7hYGQfYqBfoGIgX+Df4J7gXyJgnyGgIF7fIJ9hImhgYGIgn2HiYB/gH2Cg3J1gIF6e3qHfISAgn6HgYNzfX6Cd4iEgYSIbX6QgIKHgYJ7f4KAgX+AgX13gH2DfoGGd4WNgIGGgn1xf36HiYCAc351f36HgnqBf4OLe4aFf4F+f4B9fYJ6e4OWg4WIgoJ9f3+DfXOHgIV9fYGFgYCAgIOFgnyEgnuEgYCEh4KFgIuLfICDfHuDf4GEf4uIg4aBiHuHim+QgYCJg4GFf4SKfoOFfYp7gX6BgIqZeIh7fYB/dX6ggH2Bgn5+gYKFgICAlIFogoKCg4CBgntqgn5zgIGBeoVrgYVxeodtfYpsgnuFfIhng4N+f39xgXd1hX+CfnZpfoaAgoeae4dtgIN+f352fn9yc4CGe4B0gHpvgoNwgXx1fX57gH91gnucfoBwfoCCg36Bg4R5eoBngYaHe3dsfoR4fYp0d3iSgXp5goJzgn+DfYBzeYiUhIF0f3V1gH11gH5xhIJxg3x/gIh5gH91jH9+hYR8f3hyfX97fnZ5jH16foR8iHx4cH9vhnFviHFti45uf3h6hX9+doh4fod5fX98fYdyg4V5i4B+gYGAgYCGgIGBiYFzfn6AfH+Ah3x7iIV9kJhT`),t7=(e,{radius:t=2.2,color:n=`#a9b7b0`,...r}={})=>s5(e,{mesh:g5(),points:e7,side:8},{radius:t,color:n,...r}),n7=Math.sqrt(3),r7=`001e021c021q021o0a0s0c0q0c0m0e0k0u1g0w1e0e1a0i181c0q1c0o0w0a0w080s060u040o1i0q1g1i161i140e120e100s1i1k0y0a0q0a0o0k1e0i1g0o0q0q0o1q0i1q0k0a0y0a0w140i120m1c121e14160e1a0c021m021k1a0a0c0u001m0y0y0y101a0s180u1618141e121e041a0618000y020y0m0g0m0e1s0a1a1e181e120w140u001202100w060u08120812061a0u1e0s1k0e1m0i1k0i1m0g0s120o0i0m0k1k0a1c101q021q041e0c161e1s0208161e0a1a1c0k180y0c1s0i141406160o0y0s16120y160w140a160a120q0o10081q0a1o0g16160y16101s0u121k1q0g1o0i1a0g1i0u1k0u0w1a0u1e0u120u100o1m141212121806100a1m0q0y0w1g0u1g0s1q0m1g061q0o0i0y0u0w160u160s021g021e1m040y0e0y161c0m1e0k0y000s0a0i1s16160g0q0e0y1o0u0q1s0s1q1a161o061m06001602160m1o0u1m1m0o041206100w18080q0w161s0m12040o0u0s141i081e0i1m0y0e160a121e0m0i1m0a1g0s1a0e1k060y1e16141i0m0u120e1k0m0e1e1g0m16060i0u160i0u0g0m1i0g1i0y141i101s0q0q0q140y0y0g1c0u0y0q1s051n000x1r1f001300071s0j1s17000v1s0l0b1s0t1j001p0z1d1b090n0f1s1s0w1s0g1s001c00`,i7=`0003v0609v0c0fv0i0lv0o0rv0u0xv1013v1619v1c1fv1i1lv1o1rv1u1xv0o20v1a23v2629v2c2fv2i2lv2o2rv2u2xv3033v3639v3c3fv3i3lv3f3ov0p3rv3i3uv3x40v4346v493pv4c4fv4i4lv4o4rv4u4xv500jv5356v595cv5f5iv5l5ov5r5uv5x60v0g63v6669v666cv6f5dv6i6lv6o2yv6r0wv6u6xv2v70v4c73v6x76v793qv2v7cv537fv3r6qv5y7iv167lv2o7ov3d7rv747uv417xv802kv8386v898cv061hv4o6wv8f7yv358iv8l8ov0u8rv8u8xv3e4av1g90v935kv9699v9c1yv9f9iv6v4tv6u76v9a67v9l9ov9r9uv9x6dva0a3v4ja6v7j0yv5ra9v4a8ev8qacv9wafvaialv1c8mv3f1yv386tv2raov4harv8qauvax9evb0agvb3b6vb9bcv4f7dvbf4sv7lbiv31blv5f94vbobrv07buvbxaev5o9kvc00nvc38dv65c6v2ibqvc972v093iv5pccvc99mvcfciv8dclvcocrv0z8tvcucxv0l98v48b5v0nd0vd30ev0e28v0id1vd64yvd9dcv9ldfv29divbldlv3xb2v105xvaudov4j7hv6xckv1rbbvd36pv5udrvdmduv9rdxv7f05v3s22vdde0v1ne3v23e6v1lc8v599wvaodove9c4v4gecv1nefvdcatvai17v0r71v9aeivcqcjvcod5v6e6bvelabv58cyv74cxveobpv8xa0v327sv2ve0vbre3v80dxveradvbfcrv2g62v24dtvchdjvbheuv39exv2l45va6cnv4xaqv7q2tvf0czv2if3vf3dgv36clvf6eavadd7v3ndsv6mf9v3zahvbkfcv0o9ov6mffv639zvb9eyv3bfivcidkvfle5v0792vej68v5u3bvexbev0j2ave63kvb91pv054kv502av98c1vc71kvda95v3l3uveh15v7h58vbu0av7deev6j2hvbz9jv4casv6521v6dd0vewcsv01bdv9oe4v2xe2vfoayv280hv878vv20c8v0c6qvb0ahvfrfdv5o8pvei4wvea8sv5db7vdt1sv1r3nve80av7w7bv982qv4b7av1ifuvd7fxv7lakv7zg0v35bmv3z5bv727evcnfivfiezvee3gv5vg3v03bcv5673vg61dv93f0v6lfvv2lg9v419sv8ugcv9zd2v8mg8vbigfvdceuvejfbvblazvg9b8vfbfyvd3csv1j6bvcce6v5983v1060v7u4dvdmg1vcvf2v60fsv9x0hvaoauv1zcbvc90sv3s2yveue2v4686vehfvv0r9ovf0dbvd64vv3oedv4la8v7maav5d87v7v4mv4z2sv4ufbva28svardavf381v1ccevfsgiva6fiv69fwv2o99v8j85v6xcovau8nv4s5jv9ub2v42glvdj27valfzv7a4mvbf5jv1hcdvate2mckgom132mm1r5vm5gf2m42b1m7u4gmeramm994vm1144m5jgrm3idtm9pflm9cfomcl8am6f9um5senmerbzm1bg4m6vgum06cdm4l7gm9x28m280km5t37m8da7m2r4vmei6nma38kmfdgfmg08gmd8esm7lfdmdkcpmbr1nm2jeqm91bwm0f6qmgb44m58gxm3t2wm8zgem93bgmdtg4mdcbhm1v7tm467km0edkm169hm3i24m0r3tm2u0smcxd9m9u3ym2oc2m0pc6m7kgimci77m3o7vm0l52m6ifbm5bglm6kfgm3ec4mel1bm1a5mm33g2m5e85m3xgmmac4ym6sf8mgbb4m631km206pm0x8ymgf0vm49c3m3q4gm2zewm2kgbm6raamey5wm30a5mdzdvm8u7kmeqdhm7menm4cczmcd5nmacaum4cdbm5cb3m93dem0j9zm56cwm3mh0m8lh3malfsmd097maxdgmfmdhmez1tm0nh6m656emfbd8mfibdm9ec9mbah9m6f5am61gjm701ym2c61meobsm1hg7m4o5im8fdzmfobnmc4f8m6696m6vhcmea7tmc8e4m5rg5mbng2mbx8pm0ecpmb19tm4rctm43b3m8f42m8za5m5504mb8dym2xd4mbrfmm86b3m4kfjm1xecm6r8am8c7am9j1bm4t6ym7x8im7eatm0g22m71eem8jglmfvfhmaqhfm69ekm13ffm3acmm747gmbq15mdhdnmbsegm66d2m1w3gmga82m8o1em7ighm3l1pm1c5om6xcrmeud4m754mm1ghimf2hlmafagm0oe4m7qaqm0bhombx9hm08e6m9c1vm8mdqm9ocbmfcajm4xawm493gm1j6emdug1m87gdm05hrm2c6km7ra0m29hum2c14m79a8m00b9m8tf7mf4dvmbe4km3a5tm5obxm29cgmc48bm3v0amfcgjm1mfvme75nm6fdxm6jfzm2phxm6n6am2r99m8r8ym9e9mm7rfpmbk6smal2hm8jgem7de1m9hanm5y44m90i0b90hibg6hibg6h5bdoh5bdohgb7ohgb7ohzbhzi3bc2i3bc2h8b50h8b50hvbchhvbchgob76gob76hebhei6bgwi6b4pgwb4pgrb5ggrb5ghlbcvhlbcvgxb55gxb55i9bhti9b01htb01h9b1qh9b1qh0b3vh0b3vhqbbuhqbbui2b`,a7={m:`mountain`,v:`valley`,b:`border`},o7=(e,t)=>e-e%3+(e+t)%3;function s7(e=r7,t=i7){let n=[],r=[],i=new Map;for(let t=0;t<e.length;t+=4){let r=parseInt(e.slice(t,t+2),36)-32,i=parseInt(e.slice(t+2,t+4),36)-32;for(let e=0;e<3;e++)n.push([r/2+i/4,i*n7/4]),[r,i]=[-r-i,r]}for(let e=0;e<t.length;e+=5)for(let n=0;n<3;n++){let a=o7(parseInt(t.slice(e,e+2),36),n),o=o7(parseInt(t.slice(e+2,e+4),36),n);r.push({a,b:o,type:a7[t[e+4]]}),i.set(a+`,`+o,a7[t[e+4]]).set(o+`,`+a,a7[t[e+4]])}return{vertices:n,lines:r,type:i}}function c7({vertices:e,lines:t}){let n=e.map(()=>[]),r=new Map,i=[],a=[];for(let{a:e,b:r}of t)n[e].push(r),n[r].push(e);n.forEach((t,n)=>{let r=new Map(t.map(t=>[t,Math.atan2(e[t][1]-e[n][1],e[t][0]-e[n][0])]));t.sort((e,t)=>r.get(e)-r.get(t))});let o=new Set;n.forEach((t,a)=>t.forEach(t=>{let s=[];for(let e=a,r=t;!o.has(e+`,`+r);){o.add(e+`,`+r),s.push(e);let t=n[r];[e,r]=[r,t[(t.indexOf(e)+t.length-1)%t.length]]}s.reduce((t,n,r)=>{let i=e[n],a=e[s[(r+1)%s.length]];return t+i[0]*a[1]-i[1]*a[0]},0)<1e-9||(s.forEach((e,t)=>r.set(e+`,`+s[(t+1)%s.length],i.length)),i.push({loop:s}))}));let s=({loop:t})=>Math.hypot(...[0,1].map(n=>t.reduce((t,r)=>t+e[r][n],0))),c=i.reduce((e,t)=>s(t)<s(e)-1e-9?t:e);c.map=[1,0,0,1,0,0],c.front=!0;let l=[c];for(let{loop:t,map:n,front:o}of l)t.forEach((s,c)=>{let u=t[(c+1)%t.length],d=i[r.get(u+`,`+s)],f=e[s];if(a[s]=[n[0]*f[0]+n[1]*f[1]+n[4],n[2]*f[0]+n[3]*f[1]+n[5]],!d||d.map)return;let p=e[u][0]-f[0],m=e[u][1]-f[1],h=p*p+m*m,g=(p*p-m*m)/h,_=2*p*m/h,v=f[0]-g*f[0]-_*f[1],y=f[1]-_*f[0]+g*f[1];d.map=[n[0]*g+n[1]*_,n[0]*_-n[1]*g,n[2]*g+n[3]*_,n[2]*_-n[3]*g,n[0]*v+n[1]*y+n[4],n[2]*v+n[3]*y+n[5]],d.front=!o,l.push(d)});return{faces:i,beside:r,folded:a}}function l7(e=u7){let{vertices:t,lines:n}=s7(),{faces:r}=c7({vertices:t,lines:n}),i=[],a=[],o=e=>{let n=e.map(e=>t[e]),r=(e,t)=>(e[0]-t[0])**2+(e[1]-t[1])**2;return((n[1][0]-n[0][0])*(n[2][1]-n[0][1])-(n[1][1]-n[0][1])*(n[2][0]-n[0][0]))/(r(n[0],n[1])+r(n[1],n[2])+r(n[2],n[0]))};r.forEach(({loop:[e,t,n,r]},s)=>{let c=r===void 0?[[[e,t,n]]]:[[[e,t,n],[e,n,r]],[[t,n,r],[t,r,e]]],[l,u]=c.map(e=>Math.min(...e.map(o))),d=u>l+1e-9?c[1]:c[0];i.push(...d),a.push(...d.map(()=>s))});let s=i5(t,n,i,e);return{...s,faceOf:s.faceOf.map(e=>a[e])}}var u7=2,d7=a5(l7,55,.004,`n26lmnZiiWt6lW5qkoF+kYKCkoNrlIZpeXJydnKCiHluiXtydINwc4eNiI1thpSWkY5nlJFeenCBe3GGZ3SPbHVqjn2GkX2CeXGAaHl5kYN8lIRrgHCIhHB2ioVli4d1a5Bhb41lkX+Fkn9/fIlwfYeObnd5b3dufZB0fZByk3FtlnFrfJJ/kH9ymG2afYBufX56d4KRd4B/c3WCcnFwc3Rxk3eAk3mGm3yNloFlkoiCkYtub5CVam+Ub29hfoFueoBom3mdmH5niJSHjJJmhZONgpZ/dYKLc4RndY2EcoyCc4tzdYxzfnyEjoeNkIaEd45ycneRcZhWdpJle5CGcXNub5SKkXmEepF+cHFmhneRho9gY5CfeHWMknt9hX6JgHZye3+KeX9rf5GRfpOJfoWJhX2UgmdphWx/i3tjeH90e3uJX4GbdG9pcY5qcIuAe46PboWPa39xeHN1eHNxfn6BgH51em+AeHd0e3uSfpOJhJB2boiDgIF8cX9wboSPbI1leZF4boppjYF3g391d4KEe4Jxl3RllXdleJJ5go9xendodYd3d4uNkpiVjYyMe2eWcneOkIKFkH+HaYJhemqSd2xocHeKdY9zdpF7m3iUlXxmfG9xd3FycYlvk3x6k36BfHOPk4Jse3Z1aIyUhZd2hYCPfnySeZCDd42DZ3txjXx2kXxydYt1fW+IjnGHfHKJhG6FkoB/bHZvcW5oiIRvf5CHcYmIhneIc4mHf5WEjoKGeo2HiopyfHFygW5zfXqUbHmMZYyVh4iJenyLhYqOdIGMgIWEbZOZeJ2fZ1ije6CehJ+Wg2KTe2aagp+PalajmJCUWo6qeZ2VXHaoYWybl4eUf1qoWoGAZpOWaaihfaOVnnCMjWyMkoKCk4RqeHJ9iXpyc4V8h5B+ko9ie3GGaXV/kH2AeXF8aXmCkoN5gnB9i4ZubY9kkX+EfYeKbnd0fZB0lXFsfZF6kIBylm6KfX94d4CGcnSEcnJwk3iHmn2BkYmBcJCGbW93fIFsmnuFiJSHg5WBdYKHdo2Dcox9c4x7f3yDkIeKd497dXp8c5Vieo+HcXJvcJN/kXmDeZCHbXB6kYBxhXaGh45rZZGKdXV9knp4hH6MgHZyen6EfpKIh2ltm35wf4WHh36Ig2p6inpseX18kHp8ZYVzc21ocIx3e4+HbIJ8dGpicJVvfm2HeHN0f36Eem98eXmBfpOJgop/hJF/kHmJbYeEgIF6cIF8k45pfJB8gJOAboxle5F0bYh2jn+BgYB+eYJ7lnZlc3N3d5J0hI9penhtmXuJdoqJjpSFj4yGi5Jre2l/cXaHkIKFi4VwkH6IlG9saoJmj3+EeWt+cHaLdpB8d3pwmnmLlIZrhYiAfG13eHB5eW+CkYVwcIlwk32DenN+k4NsenZufX9ydYKGaouEfZV1dZJna3RoeHFxhJaBiYB/fn2EbnBkd459eZGEdoyIaHp2e3KHfoF2aox8jXqAkXxxdouFk36CcYBwdnOHfm6IlIJ3d49ykIVzjXN/eZVjlHtsfnN9eXh8i398eZCFd4yIf3h/g22Cd5F+i4pxkXB5cpCCk39+bnZxiYeBf5OLk4tpmo6NcW9oiYRuioR8b3eFfo+CgW2AaXd4coqJgYF4iHeDeHNyc4qDdY2ElXRof5V9d21rj4KCj5eLkYaIgpV6bXR1c49saHl2lnJ4bnN7cJCGlYd9do2GeZN2l26GjoZ9epdli5h0dHN7coiIhm6Lc3F4kYKEe29ydnB/f6CPeXJ9kn6CeYx9eXCBhXpweXGFkoF6gX9/iIp7jo6Jfm6Hfo1tgnttknJ2anVrhppvcnSBlYdnfpGGe3B9gW5yho5wfXyJiH+KgoJvkX2Ff5SKgJWCdHRybHiEmHZkcHFtZYuNc25pkIV9iYh9g399eX5/dI19mJGMhI18k3+AkIeIenVxhYZ7j4iFdnB5kIR9aX2OfH+IdIRtk3t6iYGDeZyMcoRseXCDbYtndnOHkH6GeI97kn6Ad393j4R0d3N8cnB4cIp8fJF7knmJcHxshHtvfJODf2x0kYiHfoxteZF+iIVyj49xc4J+fpOJdIt0b417gYaHdZBzbIppdZRnf351gIR9dY52b4d9fZOGd5N4h2hfkn6Hb5KDdIeCbHeBeJuMgIN/knt8hG6GcYuLhHaEd5uIknF6joF/e46KcXePf32BbXuIhG6GkHGLaVmQimt0k3mFenCEem97j3OHcXWNcIuGfm+Ie3yMhYqLfXyIjot+hot7eG97d4uLd4l8jmSgkYKDg3eNep2DdnKEf4eIdXB7kHKEk36Ae46HdYCLeHCBi42BknCAd3J9kX6IlHx5gH5+apGEkIKGdYCIeGaKfJKDl4eHj4eMgYR/f3CKj3mDj3GOa3yPfYaTgoWFfH98boh/j3mLg3eFdY2GeXF9iH2BhIqBcnaJkXp8dnGCgnZ8cXmIknR9foeFfYSQdn+Ed4qLbXx6cnF3jW+EboiDc3F/eIF7dXCEdI59a2yJg52Fg2KLcISCfG59jYKDd4uIgZZ0e2iFkYOFkIiHfpWHj36MgJ6Df3x/hHWBepCIgXF8e3ONhGCMnXqMfoSIe4x8j3mKcoyHa1iPfI2CenGIhJSLfIeEjo2KeHB4f4ODlICBd4GHf4WHf4eNfZ+HhYKEkn97d4uJeIF9cHSNkXx9cneNfpKLjXCGdm5xhX6Rkn15do6EdXOGgIaMjoaAmI6EcouIc4iHkXeIlHp1jIeDeIqDe3KGc4x6dXV/doOBhGx8hnaOl3CFj45+dpF/kn+BfJOAYIyHeZyMgICEeXJ9m4+OYXWMjY2QaH+Re46JmJCLd3OFh3WAkYt1c3WCkIN+hoCRhnyBYm2LgHCMd3aBloaFgXCJkXmLnXCQc3h7e4SCb3R/j3OAjo2GloWGj3iKhZ+NhnaIj4OFjm6JfnyLcomEf16KfW9/cIx+iH17j36EeHWIjXeDcIWDgIaIdXKIjY2Ng3eQWoGHYIKOYoyRZIyUZoySZ4yVZI6SYpGeZZSXaZKXbZGWbpGVb5CUb5GTbpKXbJScZaesaaeaaaiba6qtd56feJyfeZyWeZyUep2RfJySfaCTfqOTf6WkgqKNgp2Qg52ShJ6Yhp+LkZqMk52Mn3GEiHl/inhwjXl/h3p0c4Z+dIVydYl2dIl/c4iGdId9hpJ+io1/iZBwh5aIhZZ/hZSFh5SHjn6Ej3x+gm90hHB+jIN/Z5F+e4x+foeRfIpxfoaKb3mIcHeDfY91fH2EfX2BdoGLdn+Be36LfYOFdYGMfn2EcXp9cneHaaeYhnaGd3d8f3mAgXhyen2KfoSHhn2HeYx1boWGenN/cYFyb4d9jIJ+d4uGfXdzjXt8e4GIf36Bf4OGf4F/f4CBf4GCf3+Df4CCgIF/gYGEgIGEf4GEfoF5gYGGfoN4gYCEfX6HgYGBf4CBe35/f4GCgoF/gH9/gICAgX+CgH+Afn+DgH58f4CCgICIgYCAg32Jf36HgH+Af4B/gICEgX5/gYCEfn+Df4GDf4KBgoCDfoGDgYB/gYGBiH5+gYGCgoGCf359gH+Bf4CAgYKAgICAf4J/foCAhXqLfX6FfX+Bf4CCe4R+eXt+goKEgIGEf4CHiXx+e4CFfoJ/gX+KgIB8gX+BgX6Af4GHgX+AgYB/goGCf4GAgIGAg39+gICAgICAgH95h3WQf32Ef3+AgX+AeIGMgIB/gICAf4CDgH96gICJdod/f396f39/gIGAgYCDgH1/gICHgIJ9gH+AgX+AgYF8gIOEfICAgH+IgICCgIB8eIF9gIGFf3+Dg4GAf4J8gIF6gH+EgH+Df3+Df4CBf4KDgIJ/f3+BgYF8f3+AgYGCgH+AgH9/gIGFgIF4gn2EgYCBfoCDgICAf4CBgIB+gH+CfYGCgH+HgH2BgYGBf36Hf4CCgIJ/g4aAg4B+gHl+f399gICAgH5/gYSHgHp/goOCgX6Agn+Agn6AiH1/foCEf4CBgYCAfoCDf4KBf4CAgH95f4GCf3+CeoR/fX+Cf399foF6gIB/f4B/gXuCgICBf3+Af4CCgYB/goB9f4B9f4B/f3+AgYGBgoKEgICDf4N+goJ/f397gIB/f35/gYB/gIJ9gYCCf3+DgICDgIN7gYB9eYd+f4B8gYB9gX97gX9+gIB/eoN/gIl/eXR7fYt7foaAfniAf3h+gYWAenR6h4N+d4tzf4Z/e3h1eXt/hYJ+gHR4eH+DfYV/eop+f4V+h319fX59fn+AfoGCfoCAgIGCgICCf4KDf4CHf39/fX6AgICBgICAgX+Cf4CAgH+BgICEgX2HgH9/gX9+gH+Ef4GCf4CDf4GBgICBiH99gYGAf4CAgIF/gYGCfoF/gnuDf35/fYKAf4CCgICFg36AfoF7gYCBgH5/gICBgn+BgYCAfoF+gH+AgoCAf3+Cg3qFgIF/goGBfIGDgIF/gYB/fn6Cf4CCgICBgYCDeYN+gX+AgIGAgYF/gH+BgX5/gICCf4CDfH6QgH+AfoGDf4N/f4CDgYCBgIGBgH+HgYOFgoCBf4GBgH+Dg4aFgHyPf4J/f3+Cf39/gYJ/gICBf39/gICCgYGAgYCAgYCAgICAf4GDgICDf4F/gICCgX+GgICAgYCCgICAf3+AgH9/fX+FgYCBgH2BgICFgH+Fhnx/gIJ/gH+AgICAgIGHgH+AgH+AgIB/gIGDgH9/gYKFgIGHgn+AgX6AgX9/gn9/f4CCiHx9gICDgH+AgIN/gIGAgYJ/gH+Bf4CCf4J/f3+Cf4CCgICGgoGCgH+BeoN/gH+CgH2DgYCDgICBf3+Bf4CCfoGBgIGGgIB/f39/gIGAgH6Cfn9/gYGBfoCBgoGAgH+Bf4KAf4CAgH+Ef4CAf4GAfH+AgH+BgH+BgX9/gn+Ff4CBgH6CgIGBgoCBgH+Af4GBgIKCgIB/gX5+gYGCgoKBfIGAfoB/f4GBgIGBf3+Af4CBiYV9goGDgICCgX+CgX6BgYKAgoGAg4CAgIB/gH+Bfn9+gH+Cf4CAgYCAf4CCgH6BgoKBgYCAhYN/f4B/gICAg4GBgX+CgX2AgX+Cg4GAfYJ+g4GBgIB/f36BhYB/gYGCgX6Dgn+IgYCBf4J+fX99gYF/f4CAgYGBgYGAf4t7f4CAfoGAgICAgYGBgICEgYB/foF/gIF/gH+Agn19f4GBgICFgH+EgIGBgYGDfYCEgIGAf4KEf4GAf4F/f4CCgYCBgICBfYB/gH+DgICAf35/fX6Af4CCgICBfoCIgoGAeYd8gIOEgICBgX+AgICAgH+AgYB/h4N8gICCfoB/gICAgICDgICBgn+BgoKAgH+BgH99f35/f3+Ffn+AgH6Af4Z9gICGgYGAgICEgICBgYCAgYCAf4GBgYGCgYGDf3+AhIGAgoGBgIGAf4CAgIGFgH+DgX+AgIKCf36Af4CDgIB/gICCg36AgIGAgICAgYGAhH6Af3+Bgn6AgICEgn2FgIGCgH+BgICAgICBgX+AgXyAfoKGf4CAfoGAfoB9gYF/gYd+f39+f39/gIB/goB/gH9+gYN+gYF/goB/foF+gH5/f4B/f39/fn+BgIF/fHl0foCBfoF9f4F/gIKAf4B+gIB/g4B8f4CBgYCAgX9+gIGAgYF/gIB9gYN/f4KAf4F+g3p5f4B/goB9foR+gIGAgH9/goF/gYF+foKAf4B+gIB9goGAgYB9goF9f4GAf4B/f4KAf4F/foF/gIB+gIGBgXt7goCAg4F+gYB/f4F/f39/goF+gYB8f319gX99fYJ9gH+AgX9+gX9+gYCAgYCAgIB/gIB9gIB9gIB+gIB/gYF/gIB+gX58f39/f4B+goF8gYF9foF9gIB9goB/goF8gX9+goB/gIB/gYF9gn+Ae3x9gISAf3p+gIF8gIJ/gYB+f4B+gX+Af3x+f3+AgH5+f318gX9/f4R9foF+gYF+gH+Af35+gH59fnl7g3x8gYCAfoJ/gX9/gX99e3p1f4B9f4F/gIB/gn9+gX9+gYGAgIB/fIB8gICAgH9+f39+gIV9fn98foGAgIJ/gIB+goF+f4GAf39+gICAg398goOBgIB/f3+AgH+AgYB+gH9/gYB+hIJ/gYB/f4CAgYF/foCAgYF+gIB+f39+gYB/gH9/gIB9foB/f4F9hH5+g398gn19f4B/gX+AfId8f4Z9f4B+gH+Ah4N8fnt7gn99gIF6f4J/hYN8foB/gIF9f4B/f39/gYB/fn98f4F/fH18fn59gX9+g4KAfoB9gIB/iXx6f35+goB9goB+gYF+goB8g4N+goGBfoZ8f4B/gn9/goB9f4F9f4GAgHt8gIGAg39+gH9+goF/f35+goF8fn9+f4GAgYCAgYB9goB+doKDeIGEe4iBe4d/eoV/eoV+eoV/eIV+fISBfIR+eoR/e4N+e4R/fIJ/eoN+d4N9eI9ueouCeomCeJFvgol+gIl9foeAf4iAfYZ/gId/f4aAfoaBgIx8gIiAgYZ/f4Z/foh/fIaCg4SDg4aAgn6Bf4CBgYCDgYB/gIGCf4GAgICEf4CCf4GAf4GAf4B/gYB/gICAf4GFgIF/f4KBf4GAf4J9goCAgYCAgICDgH9+gIF/gYKCf4B/gX5/gIGEgX+BgYB+f3+Bf4CCgoGBgYGBf3+BgIF/gH9/goF9gIB+f4CBgX5+f36Ae4p3f4CAgH5+gICAgIGDgYB/gYCBgIGAf4GDgIJ/f3+AgYGDgICAgoB/f4GAgH+CiHx5goCIgICDgoCHfoCAgIB/gICEf4CFf3+BgH+Af3+DgICDgICEgX99f3+EgX96gH+GgYCIfoB/gICAfH1/gH+Ef39+f4GCgICAf3+CgICAgICEf4F/gX+CgYCEgIGDgYCIgoCGgH9/f3+Bf4GDgYCBf3+CgIGFgH+CgH+EgIGEgICDgX+Bf4CChn19gH+Ef4CEf4B9gIGBgICCf4CBgH+Cf4GBf4F/iX2Ff4GIgYB/gICDfIJ/e359gYCHgYCFgICEhX58gIGFgX+AgIGFgIB8gICAf4F/f4CGgYJ/gH6Af4CBgH+Df4B+f4F+gICAgYGCgH96gH+OgX+Gf4GAgICBeoWHf4CBgX+AgICGf4B8gICHeoV8gYB7gICBf4CBgICEgIB/gH+Ff39/gICAgYB+f4F7gICEgYGAgYGFgX+CgYB9eoF6gICEgYGEf3+AgIB+gIB8f3+EgICCgH+DgICBgH+BgICAgICCgIB+gYCAgH+DgYCAf4GBgX+CgIB8gICFgYCAgYCEgYCCf4GBgH99f4CCgH+GfoGHf3+Af4CEgYCGgYGBf4B9gYJ+f4B9f3x+gIB8gICAgYCBf4GGgH1+gIGFgICAgX+BgX6Ahn9/gIGFgYGBgYGCgYGEgIGAf4F/gIB8gH+DgICDfIN9gYGCgIB7gYB7gH+AgYGBgICDgIGBgoCDgH+Df4CAf4B8f358gIB9gH+Af4CEgYGGf4CFgX98f4CBgIF9gIB9gH+CgIB/f4B+gIGDgICCgICDgH99f4B8e4N/gIF9gIB/gIB8gYB9gYB/eoR9f4h8eXt6gId5gIV9f3x+gHp9f4V+fXl6hIJ/eoJ1f4Z+f4B2e319g4KAgHt2fIGBe4GAfIeAgIWAg398goB/gIJ/gX+FgIF/gICDf4GAgYCAgX+Gf4KAfX6AgYCBf4CBf4GBf3+AgICAgICDgIGIgICAgH+AgIGCgICCgYGEgYCAgYCDgX5+gH+BgYCBgICAgIGAf4F+hICCgH9+fIF9f3+DgICEgX9+gIB+f3+AgIF+gIB+f4B/gH+BgIB/f4GAgICAf4CBgX6Jf4CAf3+BfYGEf3+Bf4CAf4CBgYCBgIGCf4CEf4J9f4CCgH9/gH9+gICCgICAgYGAgH+EhH6JgIB/gH+AgH+CgYCEgICBgX+CfYGFgYCFf4CBgICAgIGAgYKKfIKLgIF+gYCDf4GAf3+BgYCAgYB/gYCAgH+CgICAgYB/f4CAgYGAf3+GgICCgICBgX+GgICBf4CAgoGBf4B/f4CCgIKHgIGAgYCCgIGFgH+Egn99gIF+gIKCgICBgICGgX6BgIGBgICAgYCDgYGAgIGEgIGEgICAf4CAgIGBgH9+gX+DhH98f4CDgIGBgICAgoGBgIF/gICAgICCf39+gYCAgICEgH+Df4CBgIB/f4J/f4CBgX+Gf4GCgIGCgIB+gICAgX+BgICHf3+AgX+AgYB/gH+CgYCAgX+Bf4KBgH+BgICCgYCAf4B/gIGCgIB/gIF+f4B/gICAgYCCgICAfn+GgIGEf4GAgH+BgH+BgIF/gIB/gH+Af4GBgX+AgH+Ef3+Cf4F/f4GAgICCf4CAgICAf3+Eg4F8gIGGf4GEgIGBgIGAf4B+gH9+f3+AgYGBgICAgIB+f3+BgYGAgIB/f4CEgIGAgYCEgH+BgYR/gIF/gH+BgH+DgH+DgH+Cgn+CgICAfYGAgIGCgICBgH+Cgn5/f4CBgICFgIGFf4CAgYCAgH99f4GAgIB/f4CBgIJ/gIN9gX+AgX9/gIKCgIB+f4GEf4B/gH+Cf4B/gIGCf4F/gYB/gICDgYGEgICAf3+Cf4CDgICBgH6GgYCAgX+BgX+DgICDgIGBgYB+gH+CgIF/gIF/gYB9gICBgYGAgIGHgH+AfYJ8gX+FgIGAf4GBf3+CgYCAgYCAg4J+gH+AgH+BgH+AgH+DgICBf4B/gICAgX9/gX97f39+f4KDgIB/f4GBgIR8gIGEgIB/gX+Ef4B/gH9/gICAgIB/gX+DgH+CgICBf4CBf39/goCAf4CAf4CEgYGDgX9/f3+Cf4GAgYGFgH+AgYCDgIGBgX+BgH+Bf4CDf4CAf4GBgH+BgICFgX+GgIGBgICCgH+CgH+Bf4B/gH+Af3+GgYB+foJ+gIB/gIB+foJ8gIF/f39/gIB+gX99gYGAf4N/gIGAf4B/gYB+gIB+gIF/gIF9goF/gYB+goN5gH+Bf4B+gYB/f4B/gX9+gICAgYB9gYB/gICAgIB8gICBf39/f4CAgYB/gIB+gICAgXt5gIB/gH99gIR9gIB/f4F+gICAgIB+gH9/gIB/gIB+f4B9f4CAf4F+gH+AgX9/f4F/gIB/foJ+gICAgH+AgH9+f39/g4J+gH9/gX9/gICAf3+AgIB8gYF7gIB+gYB/gYF+gIB/gYF8gIB9gYB/gICAgIF/gH9/f4CAgICAf4CAgIB/f4B+f4B/f4B/gX99f39/gYF+gICAgIB/f39+gIB+f4B+f39/gYF/gX9+fX58f4N+f3x7f4B/gYB+gIF+gYB/gIGAgX5/gIB+gYF/gIB9gYB9gIF+gYCAf39/gIF/gYGBf39/f3x8goB8gYF/gX9/gYB+gYB9gYJ4gIB/gX+AgYB9f4F/gH99gIGBgIB+gIB+f39+gICAgIB8gIJ8gX9/gH9/f3+AgH+AgIB+gX9/gH9/gIB+f4F/gIGCgIF8gH+AgH9/f4CAgIF9gH+Ag4B9f39+gIF9gIF/gIF/gIB+f4F+gX9/gICBgIB/gH9/gICAgH98gn5+f39+gH99f4B+gH9+foF8gIR8gYB/f4GAhIJ7gYB9gIF8f396gH9/g4J9gH9/f39/f4CBf4F/f4CBgIB+gYB+fn59gYF/f39+g4B+gX5+f4CAg398gYGAf4GAgYCBf3+Af4B+goF/f39+f4J8gIF9f4B/f4F9gIB+gIB9f39+gH+Af4CBgYF/gH9+gIB9gIB+gYF9gH6Af4F/gIB8gIB9fn+CeIGAe4N+e4J/fYN/fIJ9e4J/eYZ9eYN+e4N/fIJ+fIN/fYJ/fIJ+fIN+fIV+gYJvfoR9foZ8foBwfod+f4h9gIZ+f4V+gIZ/gIZ+gIV+f4aCf4h5gIWAf4R+gYV/gYZ9goKBgoSBgoKBgoB9gICAf4CDgIB+gICDf4B/f4CCgICDgICAf4GAgIB/f4CAgYCAgX+Df39+gX+BgX+AgH9+gH+AgIGAgX+DgIB/gYB/fYGCgIGAf4F9f4GDf4CCf39+gICCgYCDf4CBf4CCgIB+gYB/gH9+f39+gH9/gYF/f4F/gIGAf4B1gIGAgICAgIGAgH+CgX5+gICAgIGAgH+DgH+BgIB/gICDgICAgICAgICAgICEg316gICFgn+DgICEgX+AgIB/gH+DgH+CgIGDgIGAgYGDgYCBgICCf4F+f4GBgIB+gIGEgIGEgX+Af4B/fX9+gICCgYB/gX9/gYCAgIKCf4CAf4CCgX99gIGCf4CEgYCCf4KEgYCGgIGAgIF/gIGCf4F/f4GAf4CBgIGBgIGBgH+DgIGEf4F/gYGCgnx+gYCCgICBgYB9gH+BgIGAgX+Cf4GBgX+AgH6AiHyDf4CGf3+BgICEfYJ/f39+gICEgICCgH+Dg399f4GGf4F9gIGCgIB/gYCAgH9/gYCCf3+AgIGAgYGDgICAgICAgIB+gICAgH+Cf4F/gICKgX+IgYB+gH+Bd4iCgYB/gIGBgX+FgYB+gICCe4N7f39/gX9/gYB/gX+BgIB/gIGCgYF+gYCBf4CAgX9/gH6EgYCAf3+Df4GCgH9+fYB9gn+Ef3+FgYGAgIB9f4B+gYGCgICCgIGCgH+AgICBgICAf3+DgX99gICAgIGAf39+gYB/f4CCf4B+gYGFf4CAgICEgICCgX+BgIB/gYCCgICEgICGgYGAgICCf4CCf3+CgIB+gYN9f4B/gXx+gH9/gIB/gIB/gH+FgH1+gICDgICAf4GBf4J+g359gYCFf3+Cf4CAgH6BgX+AgICAgH9/gIGDgH+BfoB9gX+Af4B9f4B+gICAgH+AgIGCgH+Cf3+BgIGCgYCAf39/gYF/gX+AgIF/gIGDgH+DgYCBf4B/gYCAgH9/f4CAgYB/gIB+gIB/gH+CgH+DgH+BgIF9gIB/fYJ+gIF+gH9+gIB+f4F+f4B/fYV8foV7fX14f4N6goV+gXt/gHt9gYN+gHp4goJ9gIJ3f4N+goF5fH18hIJ+f356f4CDfIJ9f4R8gIN+gIB9gYB/gH9/f3+DgH+BgIGCgIGBf4CAgICFgX9/f4GAf3+AgYF/gYB+gYCAf4CBgIGCgIGEgIB/f4F/f4CCgIGCf4CCgICAgICBgn9/gIGBf4CAf4CAf3+CgX9/g3+DgIGAgIKAfn+CgH+CgIGAgYB+gYCAgIB/gICBgYGBf4GAgYB/gYB/gICAgX+AgX+JgYB/gICBfoOCgYB+gYB+f36Cf4CDgX9/gICDgIF9gYCAf4GBgIF/gICBf4B/f3+BgYGFhX6FgIGBgYGBgICBgICCgX+Af4CAfYCDgYCEgYCCgICAgH+BgYCJfYSFgH9/f3+BgX9/gIGAgH+Bf4B+f3+Bf4F+f3+AgH9/gYCAf3+AgoGDgIB/gIB/gIGFgYGBgYGCgH+AgYB/gYB/gH+Hf4CBf3+BgX+Cf4CDgoF/f4B/gYCCf4B/f4CBf4CAgH+BgICAf4CCgH9/gX+Df4CEgH+AgX+BgH+BgICAf4GBgYB+gICEf39/gH+Bf39/f39+f4GCgH+CgIGAgH+BgH+Cf4CDgICCgH9/foB+gYCCgX+EgIGEgICBgH+AgH+BgIGAgH+DgYCBgIB/f4CBgICBgICAf4GBf4CBgICAgH+BgICBgIF/gH+DgX9/gH9/gYB/gH+Cf4CCf3+BgICFgYCCgICAgYGAgYGAgX9/gYCAgIGBgn9/f4B+gIGCgH+Bf4F/gX+AgICCgYGBgIB/gIGFgoF9gX6EgoCCgYCAf4CBgIF/f4F/gIGBf4B/gIGAf4CAgIGEgH+BgYB/gH+DgYCAf4GDgIF/goOBgH9+gYGAf4GCgYGEgIGBgH+BgH+EgIF9goCBgYB+gICBgX9/gYCAf3+FgYGCgIGAf4B9goF+gX+BgICAgH+CgH9/f4N+f4GBgICBgH9/f4GAgX+BgYCAgIB/gH+AgYCAgIB9f4CAf4CBgH+BgICBgYCDgYCDf4B/gYGEgIB/f4GBgIGCgICBgH9/gICAgIGDgH9/gH+AgYCAf4CCf4B/goCFgICAfoB9gYCEgH+BgIGBgYGCgICBgH9/goF8gIGBgIGAgIB/f4CCgIGAgICAf4B/f4GAfoB+gYB/gH+EgIB/gH+Af4J+gICBgIGAf4CDgICBgICAf4CBf4CAf4CCgICCgYCAgYCBgH+Bf4B/gYB+gYCCf3+CgIF/gIGCgX9+f4CBf4F/f4GDf4CEf4GBgIB/gYGBgICDf4CAgICDgYCCf3+FgH+BgICBgYCAf4CAgX+Af4GCgX+Gf4F+f4J/gIGAf4F+gYJ9gX+AgYF/gH9/f4F/f39/f4GAgH9/gYCAf4F/gIF/f39/gIB/f39/f39/g4R9gYGEgYB+gIF+gYCAgIF/gIF/foB/gIB/gICAgIB/gH9/gYB/gYCAf39+gIB+gH+Ag39+gIB+gIB+f4B/gIB+gH9/gICAf39/gIB/gYB+gH9+gYF/gIB/gX6BgYGAgIB/gn+BgYB+f4CBgIB+gICAfn2AgYF/gYF/gIF+f39/gYB/gIB/gH99f4B+gYB+gIB/gIGBgIB+f399gIB/f4B/gICAgICAf4GAgH9+gIB+gYGAgH+BgYF+gYB/gYB/f4B9gIF/f399gYCBf3+BgIF/f4B/gYB+gYGAgH99f4F/f35+gYF/gX9/gH+Bf3+AgICAf4F/gH+Af3+AgH9+f39/gYGAgICAgoJ/f4GAgICAgIB/gYB/gIF9gX59goGBf3+Af4CCgIB+f4B/hIZ9gICAgIB/f4B+gIF/f4F/gH9/gICAgIB+gIGAgIF/f39+gH9/f4GAgYCAgIF/gICAgYB/gICBgIF+gICAgICAgX+FgH+AgIGBgYF/gX9+f4B+gYGAgIF/gYB+gH+Af39+gYCAgH9/gICBf4GAf39/f4CAf4GAgICCgYB/gYB/f4KAgIGAgIB/gIF/gIB9f4F+gIF+gX+AgoB+gYF/f4B9foB/gIB/gIB9gIF/gYB/gYCBgYB/gH9/gIB9f4CAf4B+f39+gIGAgIJ/gYF/gX9+g399gICAf39/f4CDgYB/f4F/gYB+gYCAgYF/gH9/gICAgIB+f4B+gICBgH99f4B/gYCCgICBf4GBf4B/gH+Bf4CBgIGBgX9+gIF9gX9/f4GAeYJ9fYJ+fYJ+fYF+foJ+fYN+fIN8fYJ+fYB9fYF8fYJ/fIJ+fYJ/fYV8fYV9g3h6foR9foN9g3p3foZ8foR8gIN+f4R+f4R/gIJ9gIN+goV+f4R5gYN/gYJ9gIN+gIR+gYN/f4J9f4GAgYF/gIB/gYCCgICAgICBgYCAgIGCgICAgYCAgX+AgYCAgIB/gICAf4GCgYB+gICAgIGAgYB9gIGAgH9/f4GBgYCBf3+AgICDgICAgH9/gX+CgYCBgIF/gIB/f3+BgH9/gIB/gIB+gH+AgIB+gIB/gYB/f3+BgICBgH+Ag317gH9/gIGAgH+BgYCCf4GAgIGAgH+AgIGAgIB/gICBf4CAgICBgH+AgIB/f4CBhH96goGDgIKDgICCgIGAgIB/gICDgIGEgH+BgICAf4CBgICBf4CAgH+AgX+DgIB/fn+EgYCFgIGAgYB/f4F+gIKCf4B+gIGBf4CAgICAgICBgYCDgICBgH+AgYCAgH+CgX+FgYCGgIB+gX+BgH+CgH9/gYCBgYGCgICCgICCgIGBgH6BgYCBgH+Bg358f4GCf4CAf39+gIGAf3+Bf4GBgICBgIGBgYF/iX18f4GHgYJ/f4GCfYJ9fX99gX+DgICBf4GCg398f4GDgX+AgH+BgYB+gH9/gIB+f4CCgYCAgIB+f3+AgICDgIB+gYF/gICAf4CBgYB/f4CHgICFgICBgH+CeoZ9gICAgIB/gX+Cf4B/gYCDfIR8gYGBf4GBgICAf4CBgIB/gH+Bf4B/gIGAf4F/f4B+gIGCgICBgYGCgH+AgIF/fn9+gIGEgoGCf3+Af4CAgH+Af3+CgH+AgH+CgYGAgYGBgICAgYGBf4B+gYF+gYCBgYGAf4CAgICBgX+Afn+CgICBgICCf4GBf4CAgICAf4CCgH6DfYOJf4CBgICBgH+CgH+Bf4F+gIF+gIF+gX1+f4F+gICAgIGAgH6Cf39+gIGEf4F/f3+Af39/g39/gYGEgICBgH+Bf4GBf4GAgICAgIF/gH+CgIGCfoJ9gICAgYCAgYB/f4F/f4GAf4CAgIGBgYCBf4CAgH9+gYF/gIB/gIF/gIGAgIGDgX+EgYGCgYB+f39+gIF/gYF/gIGAgIB/gIB/gIGBgYGBgYGCgH9/gIF/fIB9gX+AgYF/gIF/gH9/gICAfoN8f4V8f391f4J6gYN9gH59gH17gIJ/f4F0hIF9gn55f4R/goN8fX98goF+f4F7gICAfoF/fIR6gYR/gYB/g35+gIB/gIGCgICAgH+BgH+AgYF/gICEf3+Afn+AgYF/gH+Cf4CAf4CCgYCAgX+BgIGFf4B/gYB+gICAgH+AgICCf4CAgICCf35+gICCf4B/gYF/gYCAgIB/gYCCgIGAf39+gH+BgYGCgYGCgYB/gYB/gICAgYB+f3+AgH+AgICAgYB+f4CAf4B/f4GHgICAgH+Bf4OBgICBf4B/f4CCgYCBf4F/gICCgYGAf4CAgn+AgH9/gICCgYB/gYGAgICDhH+Df3+Af3+AgYCBgICDf4CAgYCBfH+BgYCEf4CBgICAgIF/gICIfYODgYB+gYGCf4F/gH+AgIF/gYCAgYF+gn+BgX9/f4F/gICAgIGAf4CDgYCCgIGAgYCHf4CBf3+Bf4B/gIGAf4CBf4GGgH+BgIGDf4GCgH+Bf4B/gX9/gISDgIF/gYCBgH6CgIF/gYB/gICBgIB/f4CCgH+BgIGAf3+BgIF/gICAgX+BgoB+f36BgYGAf4CAgICBgYCAgX+DgICBgYB+gIF/gIGDgX+BgYCBgICAf4CAfoCBgICFgICDgH+BgoF/gYF/gH9/gn+Ef4F/f4F/gIB+gIKAf39/gX+BgICBgICAgYCCgIB+gX9/f4GBf4GAgYB+gYGBgIF/gYCBgIB/f4CDgIGEgH+Af3+Bf4CAf4GAf4CAgIB+f4F/f4F+gICAgICAgICBgIF/f4GCf4B/gIGAgICDgX+AgIGDf4CCgH+AgYCAgX+AgX9/f4F/gH+AgX+AgYB/gH+AgICAf4B/fn+GgYCAgICDgH+BgYJ/gIGAgICAgICDf3+BgICCgX6BgIGBf4CAgYGDf4CAgIGCgH5+f4CAf4GDfoOAgH9/gH+Af4B/f39/gICAgYGBgYB+gYJ+gH+Af4F/f4CBgX+AgIGCgIB/gYGBgYF/f4CAgICAgYCAgYCCgICCf3+Bf4KCgYGAgYCAf36EgICAgH+AgH+Bf4CCf4GAgIB+gH+CgYCAgYGAgIGAgX+BgIF/gn+EgH+CfoF+gX+EgICBgH9/f4CAgICAgIGBgIF+gH9/gIB/gIGAgYCBgYGAgIB/gX+AgICBgIB9gIB/gIGAgYCAgYF/f4B9f3+CgH9/gYCEgH9+gIF/gYCAgoCAf4CAgIGBf4CBf3+BgIGAgICBf3+Af4CBgYCBf4CAgYGDgIGAgICCgYB/gYCAgICCgH9/gIB/f3+DgICCgYB/gICCf3+EgH+FgYCAgIF/gIGCgICAgYGAgICAgYGEgIB/f4CBgH+AgICAfoB/gICAgYB/gYF/gICAgX9/gIB+gH+BgICBgIB+f39/gYF/gIB/goGBgIB+hIaBgoCEgX+Af4CAgICBgH+AgICAgICBf3+AgH9+f4B+gIGAgIGBgIGCgICBgIB/gIGAgH59gIGAgIF/gIB/f39/gIF+gICBgICAgIGAf4CAgIGAgH9/gIGBf4CAf3+AgICAf4CCf4CBgYCAgYCAgIF/f3+AgYCAgIB/gYB/gYCBf4B/gYGAf4B/gYB/f39+f4CBgH+Af4GAgYCAgX9/gYCAgICAgH+AgYCAgIGAgH+Bf39/gYCAf4CAf3+Af4GAgIB/gX+BgYF/f4GAgYCAgH5/gX+Af4CAgH+BgICBgICBgIB+gYF/gX58gYF/gIB/gH+AgH9/goGCgH5/gIGAgIF/gIB/gIF+gH9/gX+BgH+AgICAf3+CgH9/gYB/gYCAgICAgYGAgIB/gIB/g4aCf4GAgIB/gn9/gH+BgICAgICBgIB/goGBf39/gH+BgIGAfn9/gYF/f4CAgIB/gICAfoB/gYCAf39/gYB/f39/gIGGgIB+gH+Af4CAf4F/gX+AgH+Af4B/f4F/gIF+gH+AgICCgIKBgIB/gH9/gYGBgYCAgH+AgIGCf4B+gH5/gYCDf4CAgYF+gICAgH9/f4F+gH9/f4CBgoF+gYJ/gIB+gIB+gIGAgYB+gYCAgICBf4CBf3+AgIGAgIB+gYCBgoB+gYB+gH+BgX9/f4B+f4CAgX9+gICBgYCBgYGDf3+AgYCAgYCAgICAgIB/gIF/gYB/gH9/gYB/gIB/foKBgIGAf4CEgYCBgX9/gYB/gIF/gYB/f4B/gIB/f3+Af4F9f35/e4N+fX9+fIF9fYF/foB8foF9foJ7fIB8fYJ+fYF+fYF9foF+f4J+foJ9foJ8gnl/foN6foN7hXmAf4V8gIN7foJ9f4J+gIN9gIJ9gIJ+gIR9gYJ7f4R/gYJ+gYN+goN9goB+gIF9gYF/gIF/gH+AgH+BgICBgYGBgH+Af3+BgICCf4GAf4B/f4CAgX+AgIGAgICBf4F+gICAgX9/gICAgIB/gICBgX+Bf4CAgYF/foJ/gICBgIB9f4GBgICAgIB/f4GBgIKAgIGBgICBgICAf4CAgIGAgICAf4B/gIB+gIGAgIF/gXt+gIB/gICBgIB/gICAgH9/gH9+gIGAgICCgH9+gH+AgICCgH9/gIGAgICBgX+Bf357gIKCg4ODf35/gYB/gYCAgH+CgH6BgIGCf39/gX+Af4GBgYCBgIGBgYKAgYB+gICFgICCgH+Af4CAfoB9foGCgYCBgX9/gIB/gICAgYCAgICBgIB/gICBf4CCgIGAgYKDhH+JgH+BgIF/gIGAgYB/foGAfoCBgIB/gIGAfn2Cf4CCf4F/gYCBgXx9gYCAgYCBgIGAf3+AgIB/gH6AgH+BgX+AgIB/hn96gIGFgH+BgH+Df4F+gH9+f3+DgICBgX+Af4F8gICFgIB+gIGCgIGAgYGAgIB/gICAf4B+gIGBgIGCgIGAgYCAgH+AgYF/gIGBf3+AgIKHgICGf4F+gICBfYZ6gICAf4CAgIGEgYCAgICAf4F6f3+AgX9/gICAgX+BgH9/gICBgYB/gH9/gX+AgYGAf3+DgIB/gH+BgICCf3+Bf398gYCDgYGCgIGAgYF+gIB+gIF/f4GBgICAf3+Bf3+AgIB/f3+CgIF/f4CBgIB/f39/gX+Af4CBf4GAgYCCgIF/gH+Cgn+AgYCBgICAgIB/f36BfoKLgIB+gIGCf4CBgIGAgX+Af4N+gIF/gH9+gH+AgYB/gH9/gYCEgX9/gIGCgH+BgIGBgIJ+g399gICEgICCgH+AgH6BgX+BgoB+gH+Bf4CCf3+BgH59gYGBgIB/f4CAgICAgYCAf4KBgX+BgICCgYCBf4GAf3+AgH9/gYB/gX9/f4CCgICEf3+Af4CAgIGBgX+Af39/gYGBgYCBgICBgYCAfn+BgH9/gICAf4F/foF+f4F/f39/gH9/gICAgH9/f4N8f4J7hIN1gIB8gYJ9gn19gH59gYN+goR3gYF+hH99gIF8gYF9foB8goF+gIF8gH6CfIB8gIN5gIJ8foF/hIJ8gIB/gX+DgYCAgH+Bf4CAgH+Af4CFgYF/f4J/gH+Bf39/gIF/gYCAgH+AgIGCf4KCgoB/f4F/f4GBgIGBf36CgYCBgICBgX9/gYCAgH+Af39/fn+BgICAg4B/gYCCgYF/f4CBf4CAgICAgICBgYF/gH9/foCAgIGAgYGBf4CAf4CAgICBgIGBgICHf4B+gICBfoGAgH9/gIGAf3+AgYGAgX9/gYGCgYB/gYB/gICAgIGBgH+Af4CAgICAgoCEg4CBgYF/gIF/gICCgYCAf4CBgICBfX+BgYCEgoGBf4B/f3+AgX+GfoOAf4CAf3+BgX+AgYCBgH+AgIGBgICBf4F+gIF/gH+AgICAgH9/goCCf4GAgYB/gH+GgICBgICAgoCAf39/gICAgYGIgICAgICDgYCAgICAgYCAf4F/gIKDf4CAgIGBgH6Bf4B/f4CAgICBgYCAf3+BgH+DgIB/gICBf3+AfoJ/f4CCgH9+gYCDgICAgICCgICBgIB/gX+Bf3+CgYCAgICBgH+Bf4CBf4CBgIF/gIB/gIGBf4CEfoKBgICBgICAf4CAgICAf4CDgYCBgIB/gICAf4CCgYF/f4GBfoB/gYB/gICAgICAgYF/gH+BgH9/f3+AgYB/gIGCgICBgYCAgIGDgYGCgYCAgYCAgYCAf4B+f4B+gH+BgX+AgIF/gIGCf3+Bf4F/gYB/f4GCgIB/gYCAfoGDgoF/gH6EgICAgIKAf4B/f4GBf4B9gIB/gIF/f4CBgICAgICCf4B/gIB/gH+Df4CCgIGCgIGAgISAgH9+goGBfoR/gYGDf4KBgH+AgH5/gYF/goGAgICAf3+BgH9/gYGAf4CCfoGCgICBf4GAgoB+f4GAgYB/f3+Cf36AgIB/gICBgn9/gYGAgH9/gX+Af4CAgH+Af3+AgIGAf4KAgIB/gICBgICAgH+Bf4GCgX+Af39/gH+DgYGAgYCAgYCBgoGAgX9/gYF/f4CAf4B/gIB/gYCDfoCBf4F/gYOEgH+DgH9+gICDgYB/gIGBgX+AgICAf4B/gIB+gIGAgYGAgICAf4CBf39/gYGAf4B+gYCAgIKAf4GAgH+BgICBf4CAgYF/gIGBf4B/f3+BgIGAgH+Af4GBf4CAgX+AgICAgICAgYCDf3+CgICAgYB/gIGBf4GBgYF/gH+DgYCAgIGBf4B/f3+Cf4GFgICBgYGAgIGAgYGBgIB/f4KEgIGAf4CFf4GBgH+Bf3+BgICAf4F/f4GAgYCEgYB+gYJ/gIGBf4GAgYB+f4CAf4CBgICAgH+AgIGBfoGBf3+AgYCBgX+AgIGAgYCBf4F/f39+f39/goOEg4OEgYF/gX9/f4CBf39+f3+AgH+BgYGAgIF/gYF/f4CAf4B/gYB/gH9/gIGAf3+Bg4B/gX9/gX6Af4F+gYGAgH+AgH+BgH6AgYCAgIF/gYB/gICAgICAf3+BgX+AgIF/goGBgICAf4GBf4B/gH9/f3+Af4F+gX9+f4CAgICAgX+AgH9/gIB/f4F+gYGAgX9/gYCBgH9/f4F+f4F/f4B/gICAgYGBgICBf39/gYGAgIB/f4CBf4B/gX+BgX+AgIB+f4CAf4CAgYCCfn+CgIGBf4F/f3+Af4GBf39/f4F/f35/gYF+gIF/f3+Bf4CBgYGBgIF/gICCgIB/gIB/gYCAgICEgX9/g4GAgICAgYB/f4B+gYGAgYB/gIB+goGAgIB/f4CBgIB/gIF/goOEgX+Af3+AgIJ/f4F/gIJ/gYCCgICAgICBgYCAgIGAgYB+gH+BgH+AgoGBgICAf3+BgYCBf3+AgYF/gIGAgYCAf36GgYF/gYCAgIB/gH+Af4F+gIGBgYF/gICAgH+BgYCAgYCCgH+AgIGCgYCAgIGAf4CAgIGBgn+CgIB/gH9/f4GBf4GDgH9/gIF/gX6AgYB+f4B/gICAgoF/foJ+gIF/gH98gIB/f4F+f3+AgH+BgYGDgYF/gYCBgYCAgH9/gIB/gH+AgICAgIB/gH+BgYB/gYB/gH+Af4B/f36AgH+Bf4F/f4B/gX9/g4J/gH+Af4F/f4B/gICAf4B/gIB/gH+BgYCCf4CBgYGAgICAf3+Bf3+BgYGAf4B+gYF+gYCAf4CAfoR8foF+foF+f4B9f4B9fYF+f4J7f4B9f4B9gIB+foJ9fYJ+foB/gIF8f4R8f32Ef4J6f4J5hX+Ef4J7foJ8gIN+gIR9f4J+gIN/gYJ+gYJ9gYB7gYF+goB9goJ9goN9goN+gIN+f4KAfoGBgIGBgIGBf4B/f3+Af4GBgYGAgICAgH+AgIGBgICBgIGAgYB/gYCAgn+AgoCAgIF/gYCAgYB/gYCAgIGAgICAf4GBf4CBf4CAgICAgIGBf4B/f4B/gH9/gH+Bf39+gYCAgIB+gYCAgH9+gICAgIF/gICAf4CAf39/g3yAgICAf3+AgIGAgH+CgICAgICBgIB/f4B/f4CAgIGBgICBf4GBgICBf4B+gICBf4B8gICEhYmGfn18gICBgIF/gIGDgYCDgH6AgX+BgICCgn6Af4CBf4B/gH+BgYCAgH+FgIGDgIB/gH9/f4F/f4GCgYGAgICAgH+Bf4KAgICAgH+DgICAgYCAgYGBgIGAgoGCgYCLgYF+gX+BgICBf4F+gH+Af4F/f4GBgICAf3+Cfn6CgICBgICBgn97f4CCgICAf4B/gICAgICAgICBgICBgYCBgX+Ag4F5gn+HgYGAgIKBfoF+f4F9gH+DgICBf4GBgoF+gIGDgoCAf4CBgYB/gIJ/f4CAgICBf4GAf3+AgICAf4CBf4CAgIF+gH+AgIGAgIGAf4GHf4KGgYCBgICCgYN5gH9/gYCAgH6CgIB/gIGCgX96gICAgYCBgIB/f4GAgIGAgIF/gIGAgIKAgIGAgH9/goCBgn+CgYCBgIGAgYGAf35/gH+EgICDgYGCf3+BgICAgICBgX+BgICBgIB/gIGBgH+AgX+AgX+AgIF/gICBf4B/gIGAgIGAf3+Afn6Bf4B/f4CBf4CCf4CBf4CAgICCf36ChICHf4J/gICAgYCAgIGAf4GAgIR+gX+BgH99gICAgICAgYCAf36Cf39/gX+DgIF/f4GCfoB+gYB8gYGDgICBf4GBfoGAgIGBf4CAf4CAgYCDgYCBf4F+goGAgYCAgYB/gIB/f4CAgIODgIGAgIB/f4CAgX5/gIB/gYGBgH+AgIGAfoGBgH+CgIGCgYCBf4B/f3+BgIGBf4GAgIB/gIF/f4CCgYCAgICBgIB+gICAfYB9gX+BgICAgIGBgIB/gIGAgIF7fYJ5iIV6foB8goJ9gIB+gIB7gIJ+gYp5goJ9hH1/f4N+fYB9gIJ8goB9f4J9gH6AgIF+foB2gYF+eIWCiIVzgYCBgICCf3+BgYGAgICAgYGAgICDf3+AfoGAgIF/gYGBf4GAgICCgYCAgICAh3+Gf4CBgH9/f4CAgIGBf3+CgIGAgYCAgH5/f4CBgIF+f3+BgYCAgn+BgoGBgICBf4GAfn+BgICCgICBgX+BgICBf4F/gYF/f4CAf4GAgYCAgYGAgIGAgH9/f4KGgIGAgICBgIOBgIB/gH9/f4CCgH+BgIB/gICAhH6Af3+BgIGBgH9+gICCgICAgICAgYGDhH9/gH+BgX9/gYCAf3+BgYF/gX9/fX+AgICDgIGCgIF+gIGAfn+Gf4OBf3+AgICAf4CAf4B/f4CAf4GAf4F/goGBgH+Bf3+AgICBf4CAgoGCgICAgICAgIOHgIF/gH+Bf4GAgYCBgICAhX+If4CAfoCDgICCgYGBgIGAgICAgYeAgYF+gH+BgICAgH+AgYB/gYCBf4F/fn2AgYGCgX+BgH+Bf4F/gICBgH+AgIF+f3+CgIGAf4CAgH+Af3+Af4CCgIGCgIGAgH9/f4GDgICAgYCAf39/gH5/gICCgYGEgIKCf3+BgoF/gYCAgICAgn+Df4GAgIB/gIF/gIKBf3+AgX+Af4CBgICBgYCAf4F/gIB/f4GBgIB/gICBgIB/f4CAgYCAf39/f4GEgn+Df4CAf4CAgICBgYGAgYGAf4B/gIB/foB/gICAgH9/gICCgYCAfoCBgYGBf4B/gYGEfX9+gH+CgYCCgH+Bf4B/gYB/gICAfYGAf4CAgICAgX+AgICBgIGAgIGAgH2CgoJ/gICCgIB/gYWBgYGBgIB/fYCAgIGCf4KCf32Afn6Af4CAgYCCf4F/f4GDgH6AgH+AgICDgYOAf3+AgIB/gYB/gX9/gIB/f3+Af4B/gHd+gICAgIGAf4CAf4F/f4CAgH+AgICAgYGAgX+AgYCAf39/gIGAgYCBgH6AgIGChIB+gICAgH6Df4B/f3+BgIB/f4CCgICAf3+AgYCBgYF/gIGAfoGBgYCAgIB+c4aFf4CDf39/gICDgIGBgICAgIGBf39/gIGBf4F+gIGAgX+AgYB/gX+AgICBgIB/gX5+gICAgYB/gX+Af4CAgYCAgX+Af4B+gH+AgX+AgH+BgH9/gYF/gH+AgoB+f4GAgX+BgH+Af36Bf4F/f4GAgYCBf3+AgX6Bf4CAhH59gICAgICBgYF/gYGAgICDgIF/f4GAgICBf4J/gIB/gIGCgH+DgICFgH+AgICAgYGBgICAgIB/gIB/f4CEgX+Af4F/f3+Af4CBf3+AgYCBgn9/gX+Af4J/gH9/f4F/gH6CgIB/foKAf39/f4B/gICAgoB/gH9/goOFg4OGgH+Cf3+AgH+AgoCBgIF/gIKFgH9/gH+AgICAgX+AgYCBf4CCgICBgIB/gICBgn9/gICAf4F+gYCAf3+Af4GAgH+Cf4CAgH+Bf4CAfn9/f3+AgYCAf3+Cf4CAgH9/gH+DgICAgICAgYCAf4CAf39/f4CBgICAgoB/gICBf4B/gYCBgH+AgIGAf4B+gIKAf4F/gIGAgX+BgX+AgIGAf3+Af3+AgIGAgICAgH+AgH9/gH+AgIF/gH+Af4F/gICBgIF/gH9/foCAgYCCf3+Cf3+CgIB/gH+BgICCgH+BgIF/gn+BgIJ+f4GAf4CAf39/f4CBgoGCf39/gYB/gIGAfoKGgICAgn5/f4CAf4CBgICBgH+Bf4B/gYGAgICAgIGAgICBgH9/gICAgYKFgIGBgYF/gX9/gICAgH+Af36AgICAgoCBf4F/gH9/f4GBf36AgIGBf3+Af4B/gYGAfoB/goGBf3+AgIF/f39/f3+FgH9/gIGBf4GAgIB/gH+AgH+AfoGAgICAf4F/gH+AgICAgYCBgH9/f4B/f4CBf3+BgH+AgICBgYB/f36Af4GCf4KCgYF/f4CBg36Af39/gYB/gICAfn99fYB/gYB/g395f4B/f4B/gH9/gIB/f4CBfn+BgIB/f4B/gICBgYCBgIB/gICBgICAgYB/gICAfX58f4GBgIGBf355gH9/gIGAgYCAf4CBgYJ9gX9/gn+BgH+AgIB/gH+BgIKAgH9/gIF9gX+Af4B/gICAgYCBgIGAf39/gX+AgIGAf39/gX1+gYR+f399fn99fn9+gX9+gIF9f357f4B8foB+foB9f4F+gIF+f4F+gIN9gIJ8fYCDgX53gH93goOCfYB7f4F6f4F+f4B9f4N+gYB8gIB9gYB7gYF+gIB+gYB/goF+gYJ7gYJ+foR/foJ/f4GBgX9/gH+AgoCAgX+Bf3+Af3+Bf4GAf4GAgH9+gICAgYGBf4CBgICBgICAgIB/gYB/gICAf4CAgH+AgX6BgYCBgX+BgoCBgYCAf4F/gH+AgYB+gIF/gICAgIGAgYGBf3+AgIB/f4CAgICAgIF/f39/gICAgICAgIGAgnyDgYB/gIGBgH+AgIGAgIF/f4F/gX+AgYCCgIB/gH9/f4CAgH9/gYCAgIGBgICBfYF5gYCDh3yNfX58gYB/gH+AgX+Bf3+BgICAf4B/gICAf4GBf4CAgICBgYGAgYB/gIGEgYCDgICBgYCAf4F/gIGCf39/gIGAf4B/gICAgYCBgIGBgH6AgH+BgICBgH+BgH+EfYWBgYCAgIF/f4CAgH+Af4GAf4CBgYCAgICBf3+CgH+CgIB/gIGAf35+gYCAgH9/gYB/gIB/fn+Af4CBf39/gICBgICAgIJ6goGEgYCAgYCBf4F8f4B/f4CAgYCBf3+Bf39+gYCDgICAgX+BgYGAgoB/gYB/f3+BgYCAgIKAgIGBgYGAgICAgYCBgIGAf4CBgIB/foSGf4GDf4B+f4CCgYF5goCAf4KAgYGCgICAgYCAgn17gICAgICAgH+AgH+CgIB/f3+BgICAgICAgICAgIB/f4CCf4B+f4CBgH+Af3+Af358gX+CgYCCf4CAgIF/f4F/f4J/f3+AgICBgIGAgH+Af4CBf4GAf3+AgYCBgYGAf4F/gICAf3+BgYGAf3+DgIGAgH+CgYF/gIB/gH+Bf3+Afn+ChH59f39/gIGBgICBf3+BgH9+gIN9foKAgX9+f4CAgYCAgIF/gICCf36Af4CDfn+Af4CBgIB+gn9+gYCEf4CBgH6BgYCAgYB/goB/gYB/f4CCf3+AgH5+gYCAf4F/f4CAgIF/gIB/gYCDgH+BgoCBgIGAf4GBgH6Bf35/gIB/gn9+gICCgH+DgYCAf4B/f4GAgYB/gIB/gICAgIGBf3+BgYB/gH+BgH+AgIB/f4B/gX5+gIGAf4CAgYF/f4F/gH9/goJ7f356hod9gH57gYB9gn9+gH99foB+g4d/gn99g3yAgIB9fX59gYB8gIF/gYF/gICAf398g354gX98e4CDfYltgIB/gH+CgIB/gH+BgICAgX+AgoCFgYCAgIGAgYCBf3+AgIF/gYGAf4CAgICBiHiHgoB/gIGAgICAf4B/f36Cf4GAgYCBgH5/gH+BgICBgIB/f3+BgIF/g4CAgYCCgX9/gH9/gYB/goGBgIGAgYF+f4CAgICAgYCBf3+Af4CAgIB/gICAgIGAf4OFgIB/gH+BgIN/goCBgIJ/f4B/gICBgIB/gYGBhXyEgICAgn+AgIGBgICBgICAgYJ/gYCGg4GBf4F/gIF/gH9/gYCAgH+AgIGAfoB/gX+DgICBgYCAgIGAfn2HfoN/gYB/gICAgICAf3+BgYB/gYCAgH+AgIB/gYB+f4GAgH9/gICBf4CCgIGAgIF/fYWFf4CAf4CBgX+AgIF/gH+AhH9/gX+BgIKEgYGAfn+BgIF/f4F/g4p9gYCBgYB/f4B/f4CAgYCAgIGAgn+Af3+Cf3+CgIF/gH+CgH+BfoF+f4GCgX9/gYCCgH+Af3+AgH+AgICAgYCCfn9/gX9/gH+BgX+BgICBgICAgIF/gIB/f4GCfoGEfoCCgH+AgIGAgICAf39/f4GCgICAf4GAf4B/gIGAgIB/gIGAf35/gH9/gICBgICAgX9/gICBf4CBgICAgYCAgICBgICBgX+Bf4CDgIGDgYB/f4CAgICAf4CAf4B/gYCAgX+AgIF+gYCAgH9/gIB/gIF+gIGAgH9/gYKBgIGBeHuBf4CEgICBgIB/foCAf4GAgX5/gIF+gICAgICAf3+BgH+Af4B/f4CAgYCBf4GAgH+DgYCBgIN+gH9/gIKAgH+EgH+BgIKCgIGBgYGDgX+AgoF/gYCAgICBf4B/gYF/gICCg4V+gICAf4B/hH98f4B/gICAgYGBgYB+gniAf3+AgH+AgICBgH6AgYCBgICAgYGAf39/gIGAgIKAgX6Bf4CBf3+BgICCgIGCgH+Gf4CAgICCgYF/gICAgX+BgYGAf39/goB/gICAgX+BgIGAgoKAf4CAfoCAen+JgYCDgn9/gX+EgX+AgYB/f3+AgIGBgICAfn5/gYCBgIB+gYCBf4CCgYGAgIF/f39+gYCAgYKBf4B/gIGBgYCAgYF/f39/f4GBf4CAf3+DgH+AgH+AgIKAf4CAgYCAgYGAgICBgICCgIGBgYGAgH9/f4GAgIGAgIGAgICBgYF/gICAf4F/gICBgYCEf3+AgYGAf4GAf4GBgIB/f4GDgICBf4KFgIGAgIF/f4GBf4B/gICAf4GBgoCCgIF/gIF/gIGAf4B/f35/gICAgIGBf39/gICBgICAf4B/f3+BgICBgX+AgICBgICBf4B/f4B/gYCAf3+FgX9+gYGAgIB/gICCf3+Af3+Bf4KCgH+BgIB/gYCBf4CAgIGAgYF/gX+Bf4CAgIGAg39/gYCAgX+Bf39/gX+AgYCAgICBgX9/goF/gYCAgYGBgYCAgIGBgH+BgICAgoCAgoGCgYCAgIGBgYCAgYB+f36AgYF/f4CAf4GAgH9/gX+AgICAgICAfoCAgIB/gH+BgX+Bf4B+gIB/f4CAf4B/gICAgYGAgICAf4CAgYCAgICBgYGBgH+BgH+BgICBgIF+gH+Bf4GAgICAf3+CgH+AgIF/gH9/gIB/gH9/gIGBf35+gYF/goCAgICAgH+AgoGCgYCAgYKAgYCAgYCAgICAgIF9gIGAgICBgYCAgX+AgIF/gH+AgH+AgIF/goF/gH+AgIB/gYCAf4GBgICFf4GAf36AgIKAgICAgIKAgICAgICAgoCCgH9/gIGBgX9/gICCgH9/goCAgICBf4CBgH+Bf39/f4GAgIB/f4CAf36Ef4GAgX9/gYCAf3+AgYF/gYF/f4F/f4GAf3+AgX9/goCDf4GAgIGBgX+AgICCgIB/f4GAgH9/gH+Bf3+AgoCDf4GBgYB/gIGAgX6Cf4F/gIGBf3+BfYF8e399f4F/hYCCgIGBfn+AgIGBgICBgYKCgH+AgYGAgYF/gYGAgYKAgYCAf4CBgIB/gICAgX9/eoB7gH+AgH+AgIGFgX+BgIGAgH9/gn9/gYF+f4GAf4B/gX+Cf3+Af4F/gH+AgIGBfoN9gICAgYCBf3+AgX9/f3+AgICBf4B/gH+AgYB/gYCAh4N8gH5/gH99f4B9f359gYB/gn97gX99gH99gIB+f4B9f4B9f4J9gX98gYF9fYN/gXx6g3x7foR/foB7fn59gIB9gIJ9gYF8gIB+gYF9gH58gX17fn+AgH9+gIB+gYB+gYN/gYZ9gYGAgYCBf3+BgYCCf3+BgIGBgYGAf4GBgH+AgH+BfoGBf4GBgICBgYGAgoGAgoF/gYCAgYB/gYCAgoCAgYGAf4B/gH+AgIF/f4F/f4GAgYB/gIGBf4F/f3+Bf4F/gICAgH9+gIGAf4CAgICAf4F/gH+BgICAgH9/f4CBgH+AgX+DgH9/gH+AgICAgH+AgH9/gX9/f4F/f4F/f4CAgH+BgH+Af4GBgH+AgH9/f4CAe4R8foCDe3N2hYGGgICAgYCAgICBgYGCf4CBgYCBgYCBgYCBgICAgICAgYCBgIGBhYKBgYGAf39/f3+AgICAgICCgoCAgX9/gYCBf4B/gICAgH+CgYGAgICAgX+BgYGBgIKCfYF9gICAgYCAgYCBgIF/f4B/gICBf4GAf4J/gYGDgICDgYKAgX+BgoB8gICAf4GBf4CAgIF/gYB/gH5/gH+BgH+AgX+AgYJ4hH+FgYGBgYGBf4B/f4J9gICCgIF/gYGBgIJ+goCDgYJ/gYOBgYCAf4F/f4B/gIGAf4GAgICAf4CAf4CBgICAgIF/gYCAgICAf4CBfoWFfoSFf4CBgH+CgoJ7gH+Af3+Af4CCgX+AgYKAg317gH+BgYCAgYF/gYCAf4B/gICAgYKAgYF/f4CAgICBgYOCgn+Agn+BgIGBgICAfoF9gICEgYGCgIGAf4GAf3+Bf4B+gYGAf36AgH+AgIF/gH9/f3+CgIF/gIJ/gYF/gH9/f4CAgICBfoCAgH+BgYF/gH+DgICBgYGBgIF/gIGAgoGDf315f4GAgYCBf4CBgICBgIKBgX18gYCBgX9+gIB/gIF/gX+Afn+BgX9+gH6BgICBgICAf4F/gIB8goCFgH+Af4CAfoCBgX+BgX9+gH+BgYGBgIGAgH+Af4CAgX+AgYB/gICAf4GAf4B/gYCAgIB/f4CAgH6AgICAgIGBgH+BgIF+f39/gH+DgIGAgYGAgH+AgH+Af4GAgoJ/gX+AgIF/gIGBgICAgX+Af4CBf4GAf39+gICAgYCAf4CBf3+AgYCBgYB9fn96h4WDgH1+f4B+gYB+gIF8foB+goiBgX99gX6AgIB9gYOAg4N+goB9gIF9gn+AgYB+gXt4gX99gX2EeXiVgoGAgICBgH+BgIGBf4CAgYJ/goCGf3+AgoCBgH9/f3+Af39/gH+BgX+AgYCBgH6JgICAgIGAfoCAgYCAgYGDgICAgICAgYCAgIF/gIB9f4CAgICAgX6BgYF+gYF+gIGAf4F/f4CCgH+AgYKBgYGBgYCAf4CAfoF/gIKBgYCAgYCAf4GAgH+BfoOFgIGAf4CCfoGAgIB/f3+Af4CBgYGAgIB/gYCAgH6Df3+Af4CCgH9/gX+AgICAf4B/hH9/g4F9gYCAgH+AgH+AgICBf4CBgX6AgIB9f3+DgIGBfoCAf4CBfn2EgIOAf3+AgH+BgIB/gYCAf4CBgIJ/gYKAgYCAgX+AgH+AgIGBf4F/en6EgICAgYCBfoB9gIGAgICBgIGAf3+Af4GAfXx2fn9/foOCf4GBgYCAgICBgH+Agn58f4F+gYKBgX+Bf39+gICAgH+Bf4F/gYKFf3+AgYB/gH9/f4B/f4B/gICAgIF/f3+DgIGAgH+Af3+AgH+AgICCgICCgYCBf4GAgICCgICBf4GBf3+AgH+AgYCAf4KDgYCDgICAgIF9gICAgYGBgX+Ef4CAgYF+gICBfoCBgH+BgH+BgYCBgYCAgYCAf4B/gYF/f4GAgX9/f36AgIGDf4KBgICBf39/foGEgoCEgH+BgYCAgICAgIB/gICAgH+AgICAgIB/gICBgYCBgIGBgn9/f3+AgYGAgYCAgYB/en2AgH2BgIGAgYGBgIB+gYCAgICBf3+Cf4F/gIGBgYB/f4CAgICBgICAf4B9g4CAgICCgYB/enZ9goGBgYCAgIF+f4GCgH6DfoCBfn+CgYF/f4CAf4B/f4GDgICBgICBgYGBgYKAgH+AgICBhoF8f39/gYCAf3+Af39/f3qCgX+BgYF/gIB/gIGBf4CAgH9/gX+AgIGBgIGAgoF/f4GAgYGBgYGBgH+Af4CDgIGAf3+AgICEf4GBgIB/gH+BgICAgYF/f4B/f4CBgIB+gYGAgYB9gH+BgICAf3yHf4CBhH2AgH6DgIGAgIGBgYGAgX+AgIGBfYCCf4GAgYB/gIF/gIB/f4CAgYCAgH9/gIGAfX9/gYGAgH+BgICBf4CAgX9/gICAgH9/gICBf4F/gYGAgICAgoB/f4CAf4GAf4CAf3+Bf39/f4GAgYB/gICAgICBgYGBf3+DgICBgIGCgIB/gYGBg4CFgICAgICBgH+AgYCDf4CAf4KCgH6Df4KDgICBgX+AgH+Bf4GBgIKAf4CCgX5/gYB/gIB/f4CBf4CAgICAgIGAgX+BgYCBf4CBgICAf39+gYCAgYCAgIF/f4B/gIB/f4CAgX6Af39/gICFgHx+gX+BgH+BgH+AgX9/f4B/f4B+gH9/gIB/gIF/gYCAgYGAgYCBf3+CgIB/gICAfoF9gICAgIF/gH9/f4CAgIB/gH+CgH9/gH9/f4CBf4B/f36BgYCAgICCgH+Bf4F/gX+Cf4B/gX9/gIF/foF/foF+gICAgYB/gYB/gIGBgIB/gX+AgX5/gIF/gIGAgIB/gIGAf4F/gH9/gYCAgICAgH+BgH+BgICAgIB/gYCAgH9/f3+Bf4F/gX+AgIGAf3+Bf4B/gIGBfoGBf3+CgH+Af3+BfoB/gICCf3+CgIGBgIF/f4CBf4SAgH+Bf4CBf4B/f4CAf3+Af4B+gICBgYF/hIF8gX+Af4CBgICAgICAgIB/gIB/gICAgYGCgYGAf4GAgIGBgYCBgIGAf3+EgX+AgIGAgYB/gIGAgYCAf4CAgICAgYCCgICAgIB/f4GAgoGCgIGBgIGAgIF+gH9/f4CBgoGAgX9/gIGBgn6AfnyEgX+AgYGAf4B/gYB/f3+AgIGBgH+AgIB/gIGAgH+Af4CAgYCAgICAf3+AgICAgH+AgYCBgH18gIB/gYGBg4CEf4KBgICAgIGAg32BgX5/f39/gYCAeX59gICCgYCAe3+BgH9/f4GAf39/gH+AgH+AgIGAgH+BgH+Af39/gYCBf39/gX+AgH+Bf36BgX+AeoR/gICBgIGBgYOKgICAgYKBgIGCgICAgIKAgX5/gYGAf39/gYF/gIGBf4GBgH6Ag36IgICCgYCAgYCBf4GBf4GBgIF+gH+AgYGAgH9/f3+Ah399gH9+f36AgH5/gX+AgoB+gn19gYB9f4F+f4F+f4F9f4F+gH9/gYF+gYF8f4J8g3x8gnp6gIF8f397gH97f4F9gIB9f4F9goB9gn9+gX5+f3x8f3x+gX6BgIB/f4B9f4F+gIOAgIB8f3+CgYF/gICAgIF/gICAfoCAgYCAgIGBgIF/gYB/gX+AgYGAgICAgYCBf4GAgIGAgIGAgYGAf4GAgICAgYCBf4CAgH+BgX+BgX+AgICAgICBgIB+f4F/f3+Bf4GBgICBf3+AgIB+gICAgX9/gICAgIB/gIGAf4GAf4B/gICEgICAf4CBgH+AgICBf4CAf4GBgX+AgICBgIB+f4GAf4GCf3+AgIGBf4GAgYCBeYN9eoSFfH94gH6DgYCAgYGAgYCDgH6BgX+Af3+Af4CAgH+AgICAf4CAgYGBgYGAg4CAf4OCgX+AgIB/f3+AgX6Cf4CBgYCAf35/fYCAgIGAgYCBgH+AgH+AgIGAgICAgn6Efn58gICAgICAf4CAgICAgH+CfoCBgIGBgYCAgoCFgoGCf4CBgYB/f4B+gICAgYB/gH+AgH+AfoCAf4CCf4CAgn6AgYCAfoN7hICCf4F+f4B/gYF8gYF+foCBf3+Bf4CBgX9+goCCgYF/goB/f4GAgIF+f4CAgICAgH+Af4CAf4B/gICAgIB/gYCAgYCAgIGAgH9/fYSEgIKDgYF/gIGBgX97gIB/gYGAf4CCgIB/f3+Bhn58gIGAgYCBf4CAf3+BgX+AgICBf39/f4F/gYCAgIF+gICDf3+Af4CBf3+Af4CAfoJ+f36Cf4CDfn+BgYCAgYGAfoGCf36AgIF/gICAgH+BgH+AgYCAf4CAgICBgH+BgIGBgX+BgIGAgYB/gYOBfoCAgIGBgX+Af3+AgICAgICBgYKAgHx7gICCgICAgH+Af4F/f39/gH5/gYF9gIB+fn+AgH+BgIF/f32AgH6AgICCf4B/gIKCf4GAf4F+goGEgICCgYCBgH+AgIGAgIF+f4CBgX+CgH+BfoCAgIF/gYCAf3+Bf4F/gYCAfYJ/f4CBgX+BgICBgX+AgX+AgX9/gH9/gIB/gIF/gH6DgH+Cf4GAf4GBgICBf3+AgICAgIF/gIGBgICBf39/gICAgX9+f4B/f4B+gICAgH9/gYB/gICAf4B+gX98gHt8g4WFgH1+gYB9gYB/f4F8fX99goWFf358gX6AgH9+gYKAhIJ9gIF9gIJ+goGAgX5+hHp7gX6Af4CBf3iJf39/goGCf4CBgH6AgICAgICBg4GFgIB/gH+BgYF/gYCAfoCAgICAgH+Af4GAe3+GgIGAf39/gIGBf4KBgoGDgYKBgICBgICAgICBf3+Af4CAf3+AgICBgYF/f4N+gX9/f4GBgYB/goCAgICAgH+Af4CAf4GAgICBgH+Bf4CAgYF/gICAf4F/fYSDf4CAf3+AgYJ9gH+AgIKAfoCAgX+AgH+AgIGBfoCCgICBgn+BgYF/f4GCgH+AgYGAf35+gYF/f4GAgIF/gH9/gYCBgIB/gIF/gYSAf3+Cf4CCgYGAf4B/fnuDf4N9gH+BgH9/gYCBf3+Af3+AgIB/f3+Af4GBgICAf4B/gICAgH+Bf3+Df4F/gICAf3p1gIGAgICDgH+AgYCBgYCAe316gYCBfoGBgoCBgH+BgIB/gIGAgX5+gYF/goCAf4B/gIGBgIF/gYGAgn+BgYCIfoCBgICBgH+Bf4CAf4F/gH+Bf4B/gX+BgIB/f4F/gIGAf4CBgX+CgIGAgX9+gX+AgICCf3+AgX+AgYGAgn+Bf4CEgIKCgH6Bf4CBgYF+gX+Af3+AgIKDgIGBfoCAf4F/foF+gIB/gIF/gYCAgIGAgYB/gICAgX+AgICBf3+AgYB/gICEgICAgYF/gYCBf4KHgoCDgICAf3+AgYCBgIGAf4B/gICBgIB/foCBgIGBgH+Af4CAf4GBgIGCgICAf4GBf4B+fX+Ef3+DgX+Af4CAgIGAf4GBgICBgn+Df3+AgH+AgICBgX+BgIF/gIGAgICBgIGAgH+CgICAdHSAgIF/gYCAf4B+gYCBfn+FgYKAfHt3gICBgYF/f4GBgIGAgICBgYGAgICCg39/f4CAf4GAgIB/gICAgYGAgH+BgX9/gX+Cf4F/gICAf4GBgH5/gYCAgICBgYGAgX+AgX+BgYGAgX6CgICBf39/gYKCgX+Cg4F/f4F/f3+CgYF/gH6BgIB/gYGBf4CAgYCBgYCAgYGBgICBhIB+f3+Af4B/g32Gf4CDgX6Bf4CCgYB/gX+AgICAf4GAf3+AfH6AgYCAgYF9gYGCgICBgYCBgICAgICBgYCAfYB/f39/f4B/gX+BgYCAf3+Af3+AgICBgIGCgH6AgH+Af4CAgIB/f4B/gn+AgX6AgH+Bf3+AgICAgX+Af4CBgH9/f4B/gIB/gYGAgYCAgIGAf3+AhIKDf4GAgIGCf4GAfoJ+gYB/foKBgIGDfoOCgH+Af4CAgIGBgH+AgYGAgICCgoGCgICAgoB/gH+Af4B/f3+AgH+BgICBf4B+f4CBgH+Af4B/gYGCgICBf4CBf4B/gICAf4F/gIF/gX+Afn2Cfn1+gH+BgICBgICBgICBf4CAfX17gYCAgICAgIB/f4CAf4CAgIGAgIGCf4F/f4CBgHx3gYF/f3+BgX+Af39/gIGAfn+BgX+BgYGAgIF/f39/gIGAgYCBgn6BgIB/gYCBgYB/gICCf4CBgX+BgX+AgX9+gIKAgH9/gYGAf4B/f36AgICAf4CBf3+AgH9/gYCAgICAgH+BgIGBf3+AgIGAgICAgX+AgIGBf3+BgICAf4CAgH+AgICAgICAgH+AgYF/gYCBgH9/gICAf36Bgn+Af4CAgICAgIF/f39/f4CBf3+AgH9/gYKBgIF/gH+AgYCBf4B/gIGAf4GAgIF/gYCBhYF7gIF/fYCAf4CAgICAgIGAgH+BgIB/gX9/gIJ9gYCAf4CBgIB/gICBf32Ef4GBgH5/gYCAgICAgIF/gH+BgICAg4GBf4GAf4CAgYB/gYGAgIB/gH+AgH+BgIGBfoGCgH+BfoCAgYB+f3+BfnyCgIB/gH+Af4GAf4CBgYGAgX+AgX+Af4CBgIGAgICAgn+CgYCAf4CAgIF/f4GBgICBf4CAgH1+gYCAf4J/goKBf4J/gICAgICBf36Bf35/gYCBf3+AeX2AgYJ/gIB+e4ODgIKAfn+BgX+BgYCBgIGAf3+AgYF/gYB/gICBhYOBgH+Af4CAgYGAgYF/gIB/eoGAf4CAf4B/f4SIgH+AgoJ/gX9/gIB/gYKBgIGAgYCAgn5+gICBf39/gYN/gICAf36KgYB/gICAf39/gX6AgICAgICBgIB/gIGAgIGAgoB8hH2AgX99gIB9gIB/gH9/hIB/h359gn9+gX99gH59gIB9gIB9f4F+gX9+gYB8gYF9g3p9g3x/f4B9f318gH1+gYB+gH9+gIB9gIB+gH9+gX1+gXl/fnx/f4KAgX9/gYB+goF9fn6AgYB9fIGCgX+BgICBgX+BgH+AgX+Af4CAf4B/f4GAf4B/f4GBgIGAgYCAgIF/goF/gYJ/gYF/gYKBgX9/gX+BgH+BgYCAgIGAgX+Af4GBf4B/f4CAgYCAgH+Af4B/gYCAgIF/gYCAgH+Bf4GAgIGAgICAgIB/gICAgX+Af4CAf4GDgICAgICAf4CAgH+BgX+AgYB+gIGAf4CBf4GBgX+AgIB/gIF/gICBgYGAf3+BeoSBfn6EgH1/gH5/gYCAgH+AgICAgYKAf4CAf4CAgX+BgICAf3+Bf4CAgICAgIGAgYGCgIKBf4CBgH+AgIB+gIGCgYB/gICBgIGBf39+gn+Af4CCf3+AgX+BgICAgICBhH6GfH16gYCAgYCAgIGAgIB/f4F/gIGAgICAf4GBg4CEgYGCgIJ/gIGBfn9+f4CBf4CBgIGAf4B/gIB/f39/f4CAgIGAgX9/fYJ7hX+DgYGBgX+AgH9/gYGAgYKAgX+AgH9/f4B+gn+BgYF9hH+BgYGAgYJ/gIF/f4CBf4J/f4CAgICBf4GAgYCAgICAgIF/f4CBgIGAfoeBfYSDf4CBfn+AhH97gYCAf4GAf4GDgICBgoKBh3yAf36AgH+AgYB/gICAgIKAgIF/gYKAgYGAf4GAgH+BgIGDgYCBgICAgIGAgYCAhYR+fn+DgICCgIJ/f4CAfn+BgICAgIGBgH+Bf3+AgIGBgICBf4CAgX+AgIGAgIKAf39/gIF/f4CBfoCBgH+BgIGAgX+DgIGBgICBgICAgH+BgICBf3t9f4GBgIGBgICAgICBgIGAgH9/gYB8gYJ9gYCBgYF/gX+Bf32Cf39+f3+Cf4CAgH9/gH+BgIB+hX+Af4CBf3+Af4CCgoB/g4B9gX9/f4CBgIGBgH9/gIB/f4F/gYB/f4B/foGAfYOAgoCBgIGAf4F/f4CAgH+Af4CBgYCAg4F+gX6AgH+CgYGAgX+Bf4B/gIB/gIGAgoF/gICBgICAgIB/gYCBgICBf4CAgICBgH5+gIGBf4GBgIGAgIF/gICAg399f3x9gYGFgHt/gX+AgYJ+gIJ9gH59gYKFf358gnuCf4B+f4GAhISBf39/gYSAg4F/gn99hHh/gXx9f4CBgX2BgoCBf3+BgX9/gYGBgICBgYCBhIKAgH+AgYF/gH+BgH+AfoGAgYCCgYB/gn+AfIKFgX+AgYGAgH+AgYCAgYCCf4B/gYF/gH+AgICAgYF+gH+AgH+BgH9/gYF+f4F+gYCBgIJ/gICAgYCAgIKBgIJ/gH9/gICAgIGAf4F/gYCAgICAgICAgH+Bf4aCgIB/f4CAgIB/gYCAgH+AgYJ/gIGAgYB/gYCAgX+BgICAgIB/gH+BgH+AgIGAgIF/gH1/goB9gX+AgH+AgH+Cf3+BgICBgYCBg4GAfn2CgYGDf4B/gIGAfHyCgYF/gH+Bf4CBf4B/gICBgYCAgIJ/gYGAgoB/gH9/f4GAgICAgICAgoCDgIGBgIF/gHx8gIGAgICAgYGBgIGAf4CBfX9+f39/f4OCf4CAf4GAgIGBf4CAgH5+gYB/goGAgoCAf39/gX+AgICBf4F/hH+Ifn+AgYB/gH6Af39/gX57f4GAfYOAgYKCgYCAgH+AgH6BgX5+gIGAf3+AgYF+f39/gYCBgICAgICBf39/gICBgH+CfoODgYCBgX9/foJ8gIGAgICAgIGCgIB/gIGAgX9/foB/gH9/f3+Bf3+BgH+BgX+BgIGAgYF/f4CAgIGAf35/gX+Cf4CBgYCBgH9/fYWFg4CDf3+AgICBgIB/f4CAgIGBgIB/gH6AgIGAgIB/gX5/f4GAgoB/gH+AgH9/gYF/gICCgYCBgX+DgIGBgYCAfoCAgYB/gX+Bf4GCf4GAgICAgH9/f4B/foB/f4B/gYKBgYCAgH+AgICAhIOAgH+AgIKAf4B/gICCfn6DgX+Ag4GEgYCAgIGAgIB/foKDf4GBgH+AgYGBgYB/f39/gIB/fH6DgH9/gH+AgIGBf35/goJ+gH6AgX+AgICAf4CAf3+AgH9/gICAf4GAgIF/gYN6gICCgIGAgYCCgX+BgH+CgoGAgH6BgYCEgICAf4F/gICBgICBgH+AgIB/gIB/gH+AgIKAgYF/f4B/f4GAhH2CgIGAgoCAgH6DgICBgIGBgX+AgIB/gIKBf4CCgYCAgoB+gICAf3+BgICAgYJ/gICDgICAfYJ9gYF+gICBgH+BgX+AgH2AgIGAf3+AgICCgICAgYF/f4CAgYF/gX+AgIGAf4GAfn5/f4CAgIGAgIB/f4GAgICCgYKAgoB/gIGBf4CBgICAgYGAgIJ/gH+BgIGAgIGBfoR7gICAgIGBgX+Cf4SCgYGAgIB/f4GAf4GAf4B/gIKDhH+AgoB/gH+AgIKAgH2AgH6BgICAgYCAgX+BfoCDgYCAf3+Agn+AgIF/gIF/gICBgICBgICBgH5/gH+BfX2DgH6AgICAf39/f3+BgX9/f4CAfXx6f36Af4B/gIGBgH+AgoGBgIGAgH6CgICBgIB/f4J7gH+AgYB+gX6AgYCBgH+BgH+Cf4B/gn9/gICAgICAf3+AgIGAgn6Df3+BgX9/g4GAgIB/gH+AgIGAf4B/f4F/f4CAgIGAgYCAgX9/gYGAgYCAgX6AfoF/gIGAf4F/gICAgICCgH+AgYGAgIB/f39/f4GAgICAf4B/gX+BgH9/gIGAf4CAgYCCgIGAf4CAfoCAgIGAf3+Bfn6CgX6AgICAgH6Af3+Bf3+BgICAgoF+gH+CgYKCf4CBgICDgIB/gYGBf4GBgYF+gX+Af4J/hIF7gH+Af4F/gYF/gX+Af4CAgIGAgH+AgYOAgICAgIF/gYB/gH+Af4GAfX2BgIGAgIGAf4GAgICAgYB9gH9/gIGAgn+AgYB/gYGAf4CBgX+AgIGBgYGAf4J/gICAf4CBgYB/gYB/f4KBgX6AfH2BgIGAgYGAgICAf35/f39+gIGAgX9+gIF/f39/gH+Af3+BgIGAgICBgH6BgIGBf4B/gIGBgICBgH9/f3+BgoJ/f4CAgYB/gIKBgICBf36CgICAgX+Aen6CgYKBgIB+fYGBf3+Af3+Bf4B/f3+AgICAf3+AgYCAf4GAgYCAgoOCgYCBf4CAf3+AgH+AgYB/eoGBgICAgIGBfH9/gH+Bgn5+f4GAgX+AgH+AgX+AgICAgH5+f39/f4GAgIWDf3+AfH6Ff3+BgICAgICBf4GBgIB/gH9/f3+AgICAgH+AhIJ+hXyAg3t/gH5/gH5+fn9+goB+hH1/g31/gH5/gH9+goB9gIF+gYB/gX5+gn98gn99g3yCgnuBfn58f319f31+f39+f39+gHx9goB+gn5+gXx/f3qAf398gYF+f4B+gX5/gICBfn5/gH19fn+Bf39/gH+Af4CAgYCBf4GAf3+Bf4CBf3+Bf4CBf4CAgYGBgIGAgYCBgYJ/gYCAgIB/f4GBgX+AgIF/gH9/gX+BgYGAg36CgICAgYCAgYCAf4B/gIGAgICAf4GBgH+AgICAf4F+gH9/gIB+f4GAf4CAf3+AfoGAgIB/gIKDgX9+gH+BgYCAgICAgIGBf4GBgH9/gIF/gH9/f3+AgIGBf3+BgYB/fn9/gYB/fIKCgX6Bgn1/fXyCgYCAgYGAgYCCgH+BgH+AgX9/gX+AgH+BgIGAgYCAgYCBgYGAgYKAgoOAgX9/gICAgIJ+fn6BgYCAgIB/gX5/fIGAgIGBgYCCgYB/gIGAgIGBgYB/fn+Cf4CAgYF/gICAgH+Bf4GAgICAgICAgIGAgYB/gn6DgH+CgICAgICAfoGAgYCAgH9/f4B/gYB/f3+BgH6AgH+Af4CAf4CAfIN9hIB/gIF+gIGAgYB9gYN+foCDf4F9f4GCgIF+g4CBgoF/hn+AgICBgICCgH+AgIB/gH+BgIGAgIGBgH+Bf3+AgYF/gYCAgIB/gIB/fIWAf4WAgIGAf4CBhH59gX6Bf4F/gIKAgH9/f4CAhH2CgIGAgX+AgX+AgICBgX+Bf3+AgH9/f4CAgICAgYB/gYCDgoGCgX+AgH+Bf4CAhoCBf32Bf4CCgIF/gIB/gIF/f4CBf35/gH+AgYF/gX9/gH+AgICBf4F/gIB/gYCAf4GBgICBgH+AgYCBgIB/gIF/gH+BgIB/gYB/gIGAf4GAgH9/gIGBgIGCgICBf4CBgICBf4CAgX1/gX9+gYF+foB/gYCAgIGAfX2BgIB+gX+Bf4CAgIGAgIKBfoKAgn9+gX+AgICBgIGAgoB/goB+f4CAgYCDf39/fX59f4GAgX+Bf4CAgIGAgX+Af4KAgIB/gX5/f4CBgH+BgICAgH9/f4CBgIB9f4GAfn+DgICAgIKAgICAgH+Bf4CAgYCAgYCAgICAgYGBf3+AgH9/gICAf4B+gn1+gX+AgYCAgYGAgH+AgIB/g35+gHuAf4GEgH2BgH1+goF/f4J+f4B8gICEfn58g32AgH9/gYKBhYGAgX9+gYSAgoN/g32AgnyCgX2AgIJ/f32CgIGAgoCAf4CBf3+Af4F/gIB/gYN8gH+AgICBgYGAgICAf3+AgYGAf4CBf4GBe4Z+gIF/f4CBfoCAf4B/gX6DgICAgICBf4GCgICAgH+Af4CAfn9/goB/gIF/gIKAgYCBgYCAf4CAgYB/gYGAgIGAf4GAgIGAf4B/gICBf4B/gYCAf4GAgIGAfYSBgIGBf3+AgYF+gX+Bf4GAgIKAgICAgH+AgIGBgYGBgH+AgICBgIB/gH+AgH+Af4B/gnx/gIKAf4GAgYF+gYGBgYB/f4F/gH+AgX+Af3+BgICBgYGAf4CAfHuAgYJ+gIB/gYCAgICBgH9/f4GAgYCBf4GAf4GAgoCBgH+AgICAf4CBgYOBgYCAgICBgX1+f4B/gH6CgIB/gH+BgIB/foB+f4CAgIN/gYGAgX+AgYGAgIF/gX5/gIB/gn+AgIB+gICAgYGBgIGAgYCAhX6CfX2BgICBf4CAgIGAgH9/gH+AfoKBgYCAf4CAgH+Bf4B/f4GBgX+BgIGCgH13gICCf4CCgYCBf4GAf4GAgX6Ag4KAf4KBfn+Bf4CBgYF9gICAgIB/foKBf4CBgIB+foKBfoKAgICBgYF/f39+gX9/gICAf4B/gIGAgIGBgH5/gYCAgIGCgYCBgIB/gX+Bf4R+hH5+gYCAf4B/gH+Cf4B/gIB/f4CBgYGBgICDgYGBgX+AgIB/goCAf4CAgYGBgICAgYCBgIJ/gH6DgICBgYCBf39/gIGBgICBgH6DgIGAgICAgX+AgH+BgYCBgIGBgX+CgICBf4CDgYF/ioZ+goGAgICBgH+CgIGCfICDgX5/goaJf4CBfX9/gICAf4KBgICBgIF/gn+Cgn9/gYCBf4CBfX6Cf36AgIGAgH6BgH9+gIB/gIGBgIGAgICAgYCAgYCBf3+AgICAgX+AgICBf4RxgH5/gH+AgICAgX+Cf4CBhICCgIF/gIGBgIGAgX6BgX+AgICAf4CAgICAgIGAgYGBgX9/goF/gICBgYCBiIF6foCBgH2DfX6CgYF/gIB/f4GAf3+Cf3+AfX+Df4KAgYB9gYGBgYCAgICAgH+AgICCgYB/fYB9gYJ+f4GAgYCBgIGBfn6CgICBgX+AgH+AgICAgICBgYGAgYB+f4GAgICBgH+AgH5+gH+BgYGBgX+AgH+BgIB/f4CBf3+AgYB/gIGAfoJ/gX+BgoN+gIB+gYF/gIB/hH2GgX9+f4SCgH+CfoOAf3+AgICAgX+BgH+AgYF/foGCgn+Bf4GAgYB/gH+Af4CCf4GBf4GAgX6BgICAfoGAgICBgH9/gH+DgX+AgICAf39+gH9/f39/f4CAgH9/f32BgXx/gX+BgYCCgYCCgICBgH9/fn5+gYCAgICAgYCAf4F/f4CAgICAf4GBgIB/gICBe4OBgYGBgH+Bf3+AgIB/gIF/fn6BgYCAgoF+gIGBgIF/gH+AgICAgn6BgYCAgIGAgX9+gYCAgYCAgIB/f4CAf4J+gYGAgH+Af4GAgX9/gH5/gICAgIF/f4GAf4CAgX9/gIB/gICCgYCAgH+AfoCBgYCBgX+AgYF/gIB/gYB/gICBgH+BgICAgIB+gICAgIF/gYB/f3+AgIGAfn+BgH9+gICCf3+AgIB/f32Bf4GBg4GBgH+BgIOCf4CAgX+AgYCBfoCAgICAgIB/gYGBgX+BgoJ/gYGBgIF9gH9/f4CAgIGAgX6AgX+AgoKCf4F/f3+Bf4CBgYCAgICBf36BgH+BgH+Agn+Af4CAgIB/gICBgH+AgoCAgH9/f3+AgYB/gX6BgX+AgICAf3+Af4CAfoB+gICAf4GAgYB/gYCBfnuAgX9/gX9/gIGAgYGBgYCAgYCAgIB/f4CAgICBgX9/gH+AgH+BgIGAgIB/f39/f3+Af3+AgYGBgICBf4KBf4OAgISBgoGAgYCAgHyCf3+Bf4CAf4CAfoCCgIKAgoGBfYGAgIGAfoCAgH+AgX+AgYCAgIB/f4CBgX+Af4CAhIKDf39/gX+CgYCAgH9/gX+Af4GAf4CAf39/fn59gYCAgYCAgn+AgICAgX1/f4CAgYF/gH19gICAgH+Af4OCgX+AfoJ9gYCAgYCAf4CAgX9/f4CBgIGBgX+AgYCAgYB/g4N/gnuAhHyAgH5+gn1/f39+g397hn2DhH5/g359gn9+gX9+gX9+f4F9goB/g4B/g39+gXyBgnyCgH1/f31+gX5/gX5+gX+AgHuAf35+gX2AgHuAgHmCgH5+gYJ+gn5/gX1+gH6Bf36BgXyAfoCCgYCBgX+BgX+Af3+Af4CAgYF/gIGBgIF/gIF/gYCAgIB/gICBgYCBgoB+gYGAgICAgYGBgIGAgX+BgICBf3+AgH+AgH+CgIGAgIGAf4GBgICAf4CAgIGAgIB/f4GAf4CAgICAgICBgYB/gH9/gIB/gYB/gICAgH+AfoGBgICBf4GBgICBgICBgICAgH9/gYCAgICBf4F/gYCBf3+BgIGAgICBgYGAf4CCfIGCgHx/gX6Ag36CgIF+gICAgICBgYKAgX+AgICBf4GBgYCAf4CAf4GAgICBgX6Bf4OCg4OAf4CAgH+AgYF/gICBgICAgoCAf4CBgICAgH9/f3+CgH+AgH+AgX+BgIGBfYGBgIKBgH+BgYCAgYGBgX9/f3+Af3+Bf4CAf4GAgH6Agn6CgICAgYCAe4KAf4CAgYCBgYCAf4B/gIB/foCBf4B/gX+BgX+Ae4J/hYCAgIGBgIGAgYB+goCAf4B/f399gX+Af4GAgn9/gH9/gX6CgYB/gIGBf4B/f4CCf4F/gICAf4B/gIKAgIB+gICBgICAf4GBf4CBf4Z/fYSAf4CAf4B/gn1/gIF/gX+Bf4GCgYB/gYCBhX6DgH+BgH9/f4GAgICBf4KCgIGBgIKAgYB/gIB/gICBgX+DgH9+gH+BgIGAgIGAg4CAfX6Bf3+AgH+CgIGBgICAgYF/gYGBgICAf3+BgICBgICAf3+AgH+BgYF/gICBgYB+f4CAf4GBf4B/foB/f4CBf4CCgYCCgIGBf3+BgYCBgYGAhIOCf4KCgoB/gX+Af4B/gIGAgIB/gYCAgIJ9gICAf4CAgYB/f3qBgH5+f3+AgIB/gICBgH+BfoF/gX99gH+BgX+Af3+BgH+BgX9+gYCAgIGAgX+BgH5/goB/gIF/gICAgIB/f4F/fYeBgICCgYGBgYB/gX9/gICAgX+BgH9/goB/gH+Bfn2AgICBgH9/f4GAgYCAgICAf4F/gICAf4GAf4CAgYCAgH+BgICAgYGBgH6AgIB/f3+AgH+Af4CAgH6Agn5+gXyAf3+DgH2CgX6AgoJ+gYR9gn5+gH6De4B+f3yCgX6AgoCBgoOBf4B9gIWBgIGAg35+g3uCf3x+gIOBgn2AgIB/gIGBgH9/gX+Af3+AgYCBgYV8gICAgYGAgX9/f3+Bf4GAgH+AgX+AgYCAfoR6gYCBgYB/gYGBgIKBgn+BgYKAgYB/fYGAgICBf4B/gICAf4CBf4CBgIB/gYJ/gX+Bf4GAgn+AgYCAgoCAgYCAgICAf4CBgICBf4CAgX+BgYGAf4CAf4CAfoV+f39/f4CAgoB/gH9/gICAgYGBgYCBgIB/gICBgYGAf4GAgX6BgYGBgICBf4GAgoCBgH6AgYF+gIF/gH+AgX9/gICCgX+BgX+Af3+AfX2BfoCAfoCBf3+Afnt/gYF/f39/f3+AgH9/gX+BgH6AgICAgYCAgYGBf39+gIKBf4CAgIGAgIGEf4F/gIF/gICAgIGBf3+CgYCAf4CAgYCCgYGAgICBf4KAgYGBf4CBgX+Af3+BgH9/gX9+gH+BgIGAf4B/gIF/gX+AgYCAgXx6f3+AgYF/gH9/f39/gYKEgIGBgIGCf4GBgX9/gYGDgYCBgH5+gIGAf39/gH96gIB/gYCCfn+AgX+AgICAgH6BgX+AfoSBgYCAgX+Af4CCgYCAgH+AgIGBgIF/foGBgX9/fYOAgH+Afn9/f3+AgIGBgYB/gICBf4CAf3+AgIGBf4CBgX+Bf4CBgICCf4F/goF4gYB+gH+AgYCBgYF/gYGAf4B/gX+Af39/gIGBf4CAgIB+gICBgICBf4CBf4CAgYF/gICBgH9/fICAgICAf4CAgYGBgIGAgH+Af4GAf39/gICBgYB/gIB/foB/f3+AgYCBgIF/gYCBgICBgoJ/f4CAgIGAgX+CgICBfoF+gICAf4OBgICAgIB/f4GAgISAf4CAgYGBgYKBgICBfn9/gIB/fYCBf4CBgYGAgIF/f399fn+DgH5/gYF/gIGAf3+Af4B/gYGAgYCAf4GBgYGAf4Nyf4CAgYKBgH+AgICAf3+ChIKCfn+Bf4KBgIGAgIGAgH+BgIGBgYB/gYCAf4CBgIB/gIF/gIGAf39/f4F+g4B5f4F/gH+Dfn6BgICAgX+BgX+AgYF/f4GAfoCEgX+BgoB9gYB+f3+AgICBgYGAf4GAgIGBfoJzhoR4gH+AgH9/gIB/gICBgH+AgICAgICBgH9/gICAf4CAgYB/gIB/gYB/gH+AfoCAf4GAf4B/gICAf4CAgYCBgoCAgICCgYCAgYCAf39/gIGBf4R/f4GBgIB+f4CBf3yHf4CAfoF/f4CCf4OAgYCAgICBf4GAgIGAgIGBgIOCgXyBgYB/gX+Af4CBf4CBf4CAgX+AgICAgH9/gIB+gIB/gH+BgX+CgIGBf4CBf4GAgIGBgIGBgYB/gIGAfX5/gX6Af36AgH9/f3+AgH9/f4F/f4CBgICAgH+AgIF/gX+AgYCAgYGAgX6Af4CBf4CBf4GDgIB+f4GAf36Bf3+BgICAf32BgH9/gn9+gIB/f3+BgH+AgYGAgH2Bf3+AgICAgn+AgICBgn2AgYCBgIB/gYGBgYCAfn9/goCAgH99gIGAgX+Af3+BgICAgYF/goF/gICBfoCBgH9/f4GBgYF/gH+AgICAgICCgH+BgICAgX9/gICAf4GAgX+Cf4CAgH+Bf4CBgIGAf4CAf39/gX9/f4CAf3+BgIGCfX6BgIB/g4GDgYCBgYGEgX9/f3+AgIGBgYB/f4GCf4F/gIF/gYJ/f4CBgX9/gYCAgH9/gYCAf4B/gIGBf4CAgYCCgIB/gIJ/gIGAgH+Bf4CAfXyAgIGAgX+Af4J/gYKAgn97gICBf4GAgYCBf4GBgIGAf4GAgX6AgIGBgYCAgYGAgICAgH9+gYCAf3+AgIGAfoB/fn5/gICBgYCBf3+Af39/f4GAgIGAf4F9gICAf4F/f4CAgX+BgIF/gICAgYCAgIGCgX+AgYGBgn9+gH9/f3+Af4SAf4GAf4GAgYCBf4CAgICBgYGBgICAgH+BgoGCf4CBfoGBgIF/foCDgYCBgIGBgIGCf4CBgYB/gYB/gX9/gYGEgYCAf4F/gICAgYCBf3+Af4GDgH+BgYGBgX17gICAf31/f4CAgX9/gH6FgX+AgH+Bf39+gYB/f4GAgYKEgICAf4J8gICAgICBgX9/gICAgICBf4F/gIGBf4CAf4CAf4CAgH6CgnyBgX1/gH9/fn99gn1/hH6Cg36Agn5+gH59gX99gIB+gX+AgH9/gX5+gX6Agn6Cgn6BgX2AgX1/gH6Af4B/f35/f3qBf39/f31+gH1/f3yCgH99gYF+gH9/gH6BgH2Bf3t/gICBf39/gICAf4CAf4CBgYGAgH+AfoCCgIB/f4CBf39/f4CBgICBgIGAgICAgIF/gIGAgYB/gX+AgICAgIB/gYCAgYGAgIGBgX1/gH+Bf4B/gYCAf4GAf39/f39/gYGCgH6AgH+Af4CAf4B/gYF/gYGBf4GAf4CAf4CAf4GAgIR/gH9/gIB/f39/gICBgH+Cf4GAf4F/gICAgICCf39/gICAgICAgYCAf39/gH+Af4KBgYCAgH5/gn6BgH+AgYCAgIGBgYB/f4GBf4CAgH6Af4CAgICBf4CBgICAf4B/foKCgYKBgX+AgICAgIJ/f4CBgIB/f4CAgYB/gIGAgYF/gYGCgYCBgH+BgICAgH+Bfn9/gIOAgIGAf4GAf4CAf4KAgYGBf4GAgYGBgIGAgH5/f3+AgYGAgICAfYGAgYCBf4CAf4GAgIGBgIF/gH+Af4CBfn+CgYCBfYGAhH9/gYB/gYCAgX9/gYKAf36BgH99foGBgH9/g4CBgn6Ce4F/f4GAgH9/gYF/gYB/f3+Bf4F/gICBf3+BgICBgIB/gIGAgH9/gIB/foR8gIV/gYB/gIGBhH9/gX+AgIGAf4B/gH+Bf4GAgX+BgIGBgICCgX+AgH+AgX+Bf4F/gH9/gYGAgIGAgIB/gX+CgH16gIGBf4CAgH+AgH+AfX+BgH+Bf4CCf4GAf4CBgYCCf3+AgICBgIB/gICAgH+BgYGBgIB/gICAf4GAf4GAgX+AgX+Bf4CAgICBgIGAf4CCgIB/gICBgICAfoCAgX6AgICAgICCf4GAf4CBgIGBgH+AgYB/foCBgIJ+gICAgYF/f4CBf3+DgYF/gYCCgIB/f4GCgYGBfoGAgX+AgIGAf4CBgIF/goCAgoKAf4CBgH+Df4GBgX5+gYCCgX+BgH+AfoCAf4CBgIaEgH+AgH+Af4CBf4B/gYCBf4F/gYCBgYF+foCAfX+BgYCAgIGBgH+AgICAgH+AgYCAgIF/gYCAgX+AgH+AgIGAgH9/f4B/g31/gICBgYGBf4KAgICAf4F+gn+Af36BfX+CgH2AgX2BgYKAf4KAgX1/gH6BfX+Af3+Bf39/goOAhIGAf4CAgIKBgIB/gn5/gX2CgH6AgYF/gnyBgYCBgIGAgYGBgICBgYCBf4CBfoF9gIB/gIKAf4CAgYB/goGAgYF/gICBgICBgIJ5f4CAf4GAf3+Af4CAf3+Af3+AgICBf4GCgH+AgYF/f4CAgX+BgH+Af4GAgICAf4F/f4GAf3+AgYB/gXx+f4F+gICAgH9/gICAf4CAf4B/f4B/gICAgICAf4V+gIGBgICBgYCAgYCAf4CAgYF/gYB/gIB/gICAgoF/gH6AgIB/gH9/gICBgICBf4F+gHx/gIB+gH+AgYGAgn57gX6Af4GAgYF/gIB/f3+Af36AgYB/gYGAfX59gYF/gYCAgICBf4CBf4CAf4GAgICBgYCAgH+AgYCBfoB+gYB/f3+AgYOBgICBgYCAfoOCgICAf4GCgICBgYGAfoF/gn+Cf39/f4GAf4B/gICAgIGBgIB/gYGAgYB/f3+AgYB+f4CAgH+AgIGBgICAgX58goOAgH+AgYCAgIF/f4CEf3+Af4CCgYGAgIGBgH6BgH+AgIF/gIGBgIGAgYKEgH+AgIGCgYGAf4CAgH+AgH+AgYGAgISAfoCBgICBgoCEgH+AgIB/f4F/gH+BgX9+f4CBgYCCgIB/gX+AfoB/gH+AgH+Bf4F/gICAgYCAgH+AgX+CgIKBf4CBgIB/gX+Cgn99gH9+gICBf4CAf4CBfn+AgIGBf3+BgH+Af4GBgYCBgH6BgIB/g4B/gIB/goB/f4B+gYJ/gn+Bf35/goGBgYGAf4B/gH+BgIB/f4GAgIGAgIF/goCAgX+BgYCAf4GAgIB/gICAgH6BgICAgYCAgYGBgIB/foCAgH+CfoF/gH6AgICCf4GBfYCAgH9/f4OBgH6BgH+AgICAgIB/gYCBgICBgICCf4CBgH9/gH6BgX+Af4CAgIGAgICAgICAgH+AgX+BgH6AgYB/gYCAf4CAgX2NgX9+f3+AgICBgX+Cf4GBgIKBgIF/gIGAgX9/gH9/gIGAgICAf4CAgICAgYB/gICBgIF/gIGAgICAgICAgIF8gICAf36CfX6AgYCAgIGAgIGAf4CAgH+AgIKEgYB/gYF/f4B/gYCAgYGAf4GAgH6BgYCBf4Nhhod3gICAgICCgH+AgICCgIGAgICBf3+CgIGBgYB/f4CAgIF/gICAgICAgYGAf36BgIB/gIGAgH+BgX+Af36BgIGAf36Af4GAgIGCgIF/gH+AfYF+gH+AgIB/gH+Af3+CgIB/gIOBf3+Df4N/gICBgIB/f4CCf4CAgICAf4GBgn+AgIGAgYCAgIF/gIGBgIGCf4GBgH+BgICBgIB/gH+AgICBf3+BgIB/gYB/gX+AgH5/gH9/f4CAgH9/f31/gXyCgICBf3+BgYCAgIGBgIB/gIGBgH9/gIB/gIB/f3+AgIGAf4GAf4CBgIF/gIF/f4GBgYCBgH9/gH6CgX9/gYCAfn9/gH+AgoCAgICAgYB+gICBf3+BgIB/gICAgYCAgX+CgH+AgX+AgIF/gICAgIJ/f4GAgICAf4B/fn+BgX9/gIGAgYCAgoKBf4CAhX9/gH+BgH+CgICBgH5/f4CBgH+Af4CBgIB/f4GAgH+BgIB/gH+AgH9/gIB/gYGAf4F/gIB/f4GAgX+AgH9/e4F/f4CCf4CBgH+Af35/f3+Bgn+BgYCBgn+Bf4GCgYCBgH9/gICBgYB/gYJ/gH+Af39/f3+CgIGAgX9/gIF/gICAgYCBgH9/gICAgoCAf4GBgH9/f4GAgIB/f4CAf35/gIGAf4CAgH+Af3+AgIF9gH+AgYCBgYB/gYB/gIGAgX+AgIB/gH+AgIGAf39/gIGAgIB/gICAgIB/gICAf4CBfX1/gIF/f4B/gIGAgH+Af3+AgH+AfX+Bf4CAgH+AgX+Af36AgYCBgICAgH+Af3+Bf4GAgIGAgX9/gYCAf3+BfoF+f4GBgYB+gYJ/fX6Af4CCgH+AgX+AgoCCgIGAgIB/e4CEgH+AfoCCf4B/gX+AgYB/gIB/gYGBgIGAf3+BgYCAgH+AgH+Bf4CAf4B/gYCAgoCCgIGAf4CBgH9/gX9/fYJ/gIGBf4GAf36Cf4CAgIF/fYGDf3+BgICAgIGCgICAgYN9gH+BgYB/f4GCgH9/gIB/gX+BgH5/gYGBgH+AgYGBgH1/f35/gn6AgH2AgH9+gn5/g36Dgn5/goB/gYF9goB/goB+gIB+gn6AgoB+g4B/gX+CgH+Df35/gX5/gH6AgH+AgH+AgHyCfn9+gH6AgH1/gX6Bgn2AgIF+gX+AgXyAgHyBgH6AgH9/f39/gYB/gX9/gX+AgH+BgIGAgYB/gICAgH9/gIGAgICAgICAgH+AgICBgX6CgH9/f4GAgX59gIB/gIGBgH+Af3+AgH+AgICBgIF/gICAf4CBgYB/gYGBgICBf4B/gYCBgIB/gH9/gICBgX5+f4CBgH+AgH+BgIGAgICAf4GBgICAgH+CgICBgH+AgIB/gYF/gX6BgICAgIB/gIGBgH+Af4CAgH+AgIGAgICAfoGDgH5+gICCgYB/gYB9f4GAgoCBf4CBgX9/gYCAgICBgX+BgH9/gH9/gIKBgYB/gIGBf35/gICAgH+AgoB/gIGAgICBgYCAf3+BgH+AgIB/gICCf4B/gIGAgYGAgYGAfn9+gIB/gIB/gYCAgICAgH+Afn9/gX9/f4CAgICBgICAgX+BgICAgYGBfYKBf4CAgH+AgH9/gH9/f3+Bf4CBgH+AgH+Bf3+AfYKBhIB9f4CAgIKAgoB+gn+AgIF/gICDgYCBf4F/gH+AgICEgIOAgIB/gIGAf3+Af3+BgIGAgH+Af4B/gICAgICAgYCAgYCAf4GBf4B/foN8fYJ+f4CBfoCAg36Cf3+Af4CAgIGBf4F/gICBgn6Df39/gIB/gYF/f4CBgIB5gX+BgYGAf4B/f4CAgYCBgXyBgn52gX6BgICAf4F/goCAgH5+foF/gH+CgX+AgH9/foCBgX+BgH9/gH+AgH+AgYB+fn+Af4CBgIF/gYCAfoB/f4GAf4CAgYCBf4GAgIB/foCAgICBgH9/gYGAgYGAgICAgYB+gIOBg4F+gICAgH+Af4CAf3+AgYF/gIOAgICAgYCBgX9/gIx7f4B+gH6BgIB/f3+Bf4CAf4KAgIB+gH5/gYCAf39/gICAgICBgH9/gYKBgICAgn9/gICBgYF/f4CAgIB+gYGAf3mAgIGAgIB/f4GAgYCBgIB/gH+BgX+AgX+AgIGAfn9/gYCBgYGBf4F/gICCf4F/gIB+gH+Bf4CBf4GBgICAgX6Bf3+Af3+AgH6AgYCAf39+gn+Af4F/gX6Ag36AgX6Cf3+AgX+BgH5/goJ/gISAgX6Afn6AfH+Cf39/f3+AgIB/gYCAgH5+f4OAgIGAhICAgn+Df32Af4B+goGCgIF/gICBf3+AgICAf4B/gYF/fIJ+gH+BgYCBgYCAgH+Af39/gICBgH9/gYCAgIB8gYB/gICBgIB/gYCAgX6AgIKAgYCAf3+AgICAf3+Af39/foB/gH6BgYF/gICAf4GBgX+AgIKAgICAgYB9gICBgICAf4GBf4CAgIGBf4CBgYCAgH+Af4CAfoJ9gICAf4GBgYCBgICAgICAgYGBf4GBgH+AgIGBgYCAf4GAgH+BgIGAgIB/gX6AgICAgIGBgIGAgIGAgH9/gIGBf4CAgIB/f4CBgYCBfn5/f4B/gICAf3+Bfn19gYF/gICAgIB/gX+AgYCAgICBgoCBf4CAf4J/gIB/gH+Bf3+BgICBgoOBf4CAf4CBgIGBgIGAfoGCgIB/gH+BgX+BgYCCgICBgIOAgICBgICBgYCAgIB/gICAgIF/gIOBgIB/gICAgIGAgICAgICAgH99f4N9gIGBf3+AgH+AgIGBf4GBgYGAgICAgICAgYGBf4B+f35/gIF/f3+AgYCFgICAgX+BgH+BgH+BgIGAgn+DgYGBfoJ+gIGAgH9/gH+CgYGAf4CAfoB/f4F/f4B/f4F/gX9+gICBf4GAgX9/gICBgYCAgH+AgYF/foCCgIB/gIGAgX+BgYGAgYGBgYB/f4GAgX9/gIB/f4CBgYCAgYGAgH+AgICAgYGBgIGCgIGAf4B/f4GBgICCgICAf4CBgYB/gICAf4B/fX9/f39/gX+AgH+BgYF/gX+Af4CCf4CAgH+BhoB8f4CAf4CAgIB/gH6AgYGAf4CBgYB/f3+AgICAgYCBgH+AgICDgIB8f4B/foF/gIB/gH9/gIGBgIF+foCBgYF/gYGAf4F/f4CAfoF/gYB/gX+BgYGBgIGAf4CAgYB/gX+AgICAf4CBgYB/gIB/gIGAgIGBgICAgH+BgX2IgYF+gYGBgH+Bf3+Af4CAf4GBf4CBgYF/gIKAgH+BgH5/f4GBgH+AgYCAf4CBgYB/gH+Af3+Bf3+Bf3+AgX98f4GCgn+Ffn5/f4GAgIB/gYB/gH+Af4GAgYGDgIGBgYCAgYGAf4CBgH+AgX+AgYCAf4B/hICVfH6FgICBgH5/gYGAf4GBf3+BgH9/foGAf35/gICBgICAgYB/gIGAgIGBf3+Af4F/f4CAgYGBf39/f4CBgYGAgIGAgYCAgYB+gIB/gICBgIGBfoF7gIGAgIF+f4GAf4CBgYCCf4J/foCBgIJ/gICAf4CBgIGBf4CBgYCAgIKBfYB+gICAgX6Bf3+Bf4CBgH+BgIB/gICAgX+AgIF/gICAf3+AgH6BgYCBf4GBf4F+gICBgIGBgoB/f4CAfn5/fX5/gH+AgoCBf4CCgX9/f3+AgYGDgIB/gICAgICBgIB/gIGBgYGBgH+BgH+AgICBgYGCgIGAgYCAgYCAgIGAf4CAf36BgIGAgYF/gICBfoGAgIB/gYKAgH99gYCAf4F/gIGBgIGAgYB/gX+Bf4B/gIGCgYGBf4CAgYCAgIOAf3+BgX+Af4CAf4CAgICAgH98gIF/f4CAgIB/gYGBf39/gIGAgX9/goGBf4B/gX+AgH+Af4CAf4CBgH+BgICBgIGBgICBgX+Af4CBfoGAfHx8foCAf3+Af4GBf39/f4GAf4CBgX9/gH6CgIB/gH+AgICAf4CAgYGCgICAgIGAgYGBf4CDgICAgH6AgH+Af4CAf4CAgICAgIB/goR+gICBgIGBgX+BgICAgH+Bfn59gH+BgH+AgYGAgIGAf4GAf3+AfoGAgX+Bf4GAgH9/gYGAgX+AgYF/gICAf4GAgH+AgIB/gICBgIB/gYB/gYB/f359gX+AgX+Bf4CBgIGBgIB/gYF/gICAgIGBgIGBgYB/gICBgIGAgICAgIB/f4CAf39/f3+AgICFgICAf4GAgX99gIGAgYCBgH+BgICBgIGBgICBf4CAgYCCf4GBgYGCgH+AgIGAgIGBgICAf4GBgIKAf3+Bf4CAgX+AgYKAfoGAgIB/gIGAgYCBgX+BgICAgoGCf4GAgIF/f4F+f4CBgoGAgH9/gX5/goB/gYB/gYGAgoB9gIB/gICAgICBgH+Bf39/gICAgICAgH9/gH6Af4CBf4F/gIGAgIB/gIB/gIB/foCAgH9/gX5+gX9/gn9/g3+CgoCBg4CAg36Agn6Agn9/gX5/gIF+gH+Ag36AgX+AgICBgYCBgH6Bf32BgICBgH6AgH6AgX+AfX6AgH5/f36BgH6BgH6AgH9/gX9/gH+BgX9/gX5/gICBgYB9f4CBf36BgICAf3+AgICAgICBf4CAgIGAgICAf4F/gIGAgYKBgICBgICAgYCAgX+Agn9/gYB/gX+AgICAgYCBgYGBgIB9gH+BgYGBgYGAf4CAf39/f39/gICBfoCAgH+BgIF/f4F/gIJ+gIB/gIB/gIB/foCAf3+Af4N+gX+Bf4F/f3+Af4CBgIB+f4CBgIF/f4GBf3+AgX9/gIGBf4CAgIGAf4B+gICBf4CBgn99f4F/gIGBgn9+goCAgIGBgYJ+f3+Af3+Af36Af4CAgIGBgIGAgICAf4GAf4CEfn6BgICAgYGAgYOAfoGBgIB/gICAgYB/gIGAgYB/gYGCgH+AgX6AgICBgH+Af4J/gIB9gYCBgIGAgIGBgYKAgICAfoCBgIGAgIF/f36AgH+Af4GAf39/foCCgH+AgIGAgIGAgIF/gICAgH+BgICAgH+AgH+Af4CDgX9+gYF/gIB/gX+BgoF/foCBgIGAf4GAf4GAgoCAgIB/gIJ+gYGAgYCCf4F9gIGAgIB/f4GBgICBf4CAf3+AgIKAgIF/gICAgICBgIN8gIJ8f4CAgICCgoCBgYCAgIGAfoB/gX5/gIKAgoCBgICBgX6CgH+AgICBg4V3f4B+f4B/gIGAgIGAgX+AgX2AgICEf4B/gIB/gICBgX+Bfn+Af39/f3+Bf4B/f4CCf3+Af4GAgICAgICAgIGAf3+BgYGBgIB/gX+Af4GAf4F9gX+Bf4CBfoCAf4F/f4CBf4KBgICAgIGAf4F/f4CBgX5/f4B+foCBgoF/gICAf4F+gIGBgIGAf4KAfoF/f39/f4CAgIGBf4Z6f4B/f4CBf39/gIGBf4CCf4GBgYB9gYGBgH+Af4CBgYCBgICBgIGBgX+Bf3+AhH6BgYGCgH+AgH+AgICBf39/gXyAgX+BgYCBgH+AgYCAgH+BgH9/gH9/gIGBgIB/f399f4CBgIB/gH9/gIGAgICBgIGBgYGAgIB/gYGAgICAgIB/gIGAgICAgH5/gICAgIB/f4CAgH+AgIKAgn6CgH6Bf3+AgH+AgX6AgIKAgIKAgX2BgX+Bfn+Cf3+BgX6AgIKAgoGAfoCAf4KCgH+AgYCAgH+CgH6AgH9/f4J+gYCAgoCAgH+Af36AgH+BgICAfIF8gYGAgIKAgYGAgICAgICBgYB/gICAgICAgIB9gIGBgIF/f4CBgICAfn+BgX+Af4GAfoCBf4CAgIGAgYGAgICBf4GBf4CBgYCBgIB/gIB+f3+AgIGAg4F/gYGAf3+Af4B/f4CAgH+BgX9/f4F/gIKAgIGAf4F9f4CAf3+BgIF/gIB/gIGAf4B+gYCAgICAgIGAgIB/gX+BgH+BgX+Af3+CgX+BgYCAf4CBgICAf4GAgICAgH+EgH+Bf4CBgX+AgX+Bf4CBgH+Bf4GAgIGBfn59gIF/gH+BgX+Bf4CAgH+AgH+AgIB/gYGBgX+BgH+AfoF7gIF/f4CAgYGBgYGAgYF/f4OBgICAf4J+gH+BgIF/f4GAg4GAgIB/f4B/gIKBgICAgICBfn9/f4CAgYJ+gYGAgIF/gICAgYCBgYB/gIB/f4B9gIR+gH9/gH+Af4F/f4CDgICAgICDgIF/gYB/gH+BfoB+gIB/gX+BfoCAgYKCgICBgIGDf4CAgYF/gH+Agn6BgYB/f4F+f4CAf4CAgYGCgICBgX+Af3+Af4CBf4F/gX+BfoCBgX+AgH+Bf4CAgX9/gICAf4CBgX+BgX+AgH+BgX+BgYKCfoCCgICAgICAf4J/gIB/gH+AgH9/gH+Bf4B/f4CAgICAgn5+gIGBgICAgYCBgYB/gn+Af4CBgYCAgICAgYB/f4F/gH9+gYCCf4CBf4CAgIGAgX5/gIGAgH9/gIGAiIF9gICAf4CAf4CBgIB/f4CAgX6Cf4CAgICBgIGAf4GBf4F/f4GCf39+gX9+f39+gICBgIB/f4CAf4F/f4CAf4CBgIF/gH+AgYB/gX+Agn+Bf3+BgIGAgX+AgX+BgIB+f4CBgIF/gYB/f3+Af4CBgX6AgICAf3+AgIGAgICEf36BgYCBf4CAgH+Af4GAfoB+gICAgIF+gICAgYGAgYCAgYGCgICAgH+AgYF/gICAgYF+gIGBgIGAf4CBf39+f4CBgIGGgIB/gYCBgICCgH+BgIGAf399goR9gX+AgICBgIB/gICAgYCAgIKAgICBgYCAgICTfXyDgH+AgYGBgH+Af4CCgIGAgH+Bf4F/gYGBgIB/gICAgICAgH+AgIGAgH+BgX+Af4CBf39/gYCBf4CAgIF/gYCAf39/gIGBgICCgICCgn+AfIJ6gH+AgYCAgICAf3+Af4GFf4B/foJ/foJ+gICAgYGAf4CBgH9/gIGAf4KBe4B+gX+AgIGBgYGAf4CBf4GBgIGBgH+AgICAf3+AgYCAgYGCgYCAgIGAgIB/f4CBgICAf36AgH+AgYB/f399gYN/gH+Bf4B/gX+BgYCAgIF+gYGCgH+AfoCAgIB9gICAgIF/gIGCgH+Bf4GBf4B/f4GCgICAfoCBgH6CgH+AgIB/f3+AgH+CgICCf4F/gX+Af36Af4CBgICAgH+BgX+Bgn5/gH+BgIB/f4KAgIB/gICCgYB/gX+AgIGAgYCAgYB/gICAgoB/gICAgIF/gH+BgH+AfYCEgX+BfoB/gIGAgH6AgH+Bf3+AgH+AgIGAgX9+gYCBgICAgH+Af4GAgIB/f4F/f4CAf4CAgH6BgoCBf4F/gX+BgYGAgIB/gH9/gH+BgH+CgoCBf3+BgYCAgYGBgIF/gYB/gIKAgYGBgIB/f4GCgH+AgYCAgICBgoCAgIF/gICAgX+Ag4N9gIGAf4B/gIGAgX+Af4CBf39/gYGAgYGAf4GAgICAgIKBgICAgYCAgYCAgX+AgIGAf4GAf4B/gICBgYCAgYCAgIGAgIB/gX9/f4CBf4F/gYCBf399gH+BgYF/f4B/gH9/gYGAgIGBf4CBf39/f39/f4CAgH+BgIB/gIGBgYCAgICAgYGBgIGAgICFgICAf36BgX18f4KAgIGAgIGAfoJ/f3+Cf4B/gYCAgYCAgH9/f4F/goGAf4CAf4GCgH+Bgn+BgoB/gIF/gYGAgICAgICAgIB+gICBf3+Bf3+BgIB/gH+AgH+Bf3+Bf4GBgIB/gYB/gIGAgICCgIGAgX1/gH+Bf4CBgH+Df3+Bf3+AgX9/gYB/gYF/gX+AgIGBgICAgYCAf4CAgICAgH+AgIGCgIB/gX6BgH+Afn9/gX6BgX6AgoF/gH6AgX+Bgn+Bg4F/g4F/gn+AgoGAgn+AgYCBgoCBgYCBgICCgICCgYCAgX6Af36Bf3+Af4CAf4CAfn2Bf32Cf35/gH+BgX6AgH5/gX1/gX2AgH5/gH9/f4CAgYB/gX+AgIB/f3+AgYGAf3+Af4GAf4CAf3+Bf39/gICBgH+Af4CBgIKAgYKAf4CBgIKAgIF/gH+BgICAgH+AgYB/f39/gIB/gIGAf4B+gH+BgYGAf4CBgIGAgIGBgYB/gIB/gICAgX9/goJ9f4GAf4B+gH+Af4GAgIF/gIB+f4GAgICBgYGBgYCAgIB/gIB/gYCBgICAgICAf3+Bf4CBgICAgH+BgYB+gICAf4CBgH9+gYGAgIJ/gIB/gIF/gYCBgX+BgYCBgYCAgYGAgYCAf3+Bf39/gIGBgYCAg4CAfoGCgH+AgH+AgoGAgIB/gX+BgICAgICBf4CBgYB/goCBgYCAgICAgX9/f4CAfoB8gH9/f4F/gX9/gH+Af39/gIGBgYCAgYCAgICBf3+Bfn+BgYCAgYGBfoCAgIGAf39/gYCAgH+Af4B/f3+Af4GAgYB/gICAf4GAgoB9gIF/gYGAgoB/gYGBgIF/f4CAgYGBgIGAgoCAgIGBf4GAf4CAgICAgIB6f39/f4CAgH+AgICBgYCAgX+AgH+AgICBgICAf4B/f4B8gIB8gYF/gIKAgoCCgH+AgH+Af4B/gYCBgICBf3+BgYB/f4B/gICAf3+AhYh1gYGBgYCAgX+AgIB/gIF/gICBfoKDgH+CgIGBgH+Agn+Bf39/gIF+gICAgIGBgH+Af4CAgH+AgICBf3+BgH+Agn99gH+AgH+AgYGAgICBfoF9f4F/f4CBf4B/foCBgIGAfoB+gYCAgX+BgX+Af4CAgICBgH+AgYKBfn+CgICBf4B/gX+Cf4B/gYCAgIOAf4GBgYCAgYB/gIN6gYGAgH6Af4GAf4GCgH+AgICBgX+AgH+AgH9/fn9+gYCBgYCBgH9/goKCgYGAgn+CgH+BgIGAgICAgIF/gICBgX9+gH+AgICAgH+Bf39/gYCBf4GBgoGBf4CCfoCBgH9/gX+Af4CBf4GAgX1/f4CAgIB/f4CAgIGBf4CAgH+BgX+AgH+Af4CAhH+CgICAf4B/gIGAgICAf4CBgn+Af3+Dfn6AgICAgX+BgIOAf4KBgX2Bfn9+fX+CgICAf4CBgH9/goGCf39/gYKAgYCAg3+BgIGDf3+Bfn9+f4CBf4B/f4GBgIGAgYGBf4GAgIGBgoOCgH+Af4CAf3+AgICBf4F/gYCAgX+BgYCAf39+gYB/gICAgIB/gIGAgICAf4GAgYCAfn+BgICAgYCAfn+AgH+AgX5/gYB/gICBf4GBgIGBf4CAgYCAgICAf4CAgX+BgYCAgICBf39/gH+AgYGBf3+Bf3+AgIJ7gYF/f4GAgYCAgH+BgIB/gH+AgICAgH+AgICAf35+foGAgH+AgYB/gH9/f4B+gIF/goGAgYF+gYB/gX+Af4GDgIF/gICAgICAgX+BgH9/foF+gH+Afn+AgH59gYB+gYCBf4GAgH+BgIGAf4CAgIGBgIB/gIKAgIGAfoF4gH+BgH+Bg4GBgIB/gICAf4CBgIGAfoB+gIGAgH+BgIGAgX+BgICAgIKAgICAf4CAgIGAgHp9f3+AgICBgIJ/f4CAgH+AgIF/gYCAgICBfX9+gIN/gIGBgIB/gH9/gICAgICBgYGAgYF/gH+AgH9/f4B6f4B9gYGCgIB/gH+Cf4B/g4GBgIGBfoCBf4CBgIGBgICAf39+f4CAgX+AgH+AgX9/foCAgIF+gICAgICBf4GAgX+BgICAgIF/goJ/f4GAgH+AgICAgoGAfoGAgIF/gX+AgX+Af4CBgICAgICBgYB+gYCAf4CBgIGBgIGAf4CAgYGAf3+AgICBf4CCgICAf4CCf4CBgIGCf4B/f4CAgYF+gYKBgIB+gH99gYB/gYGAgYCAgH+AgYB/f4CBgIGAgICAfH+CgICAgIGAgIF/gX+AgICAf3+AgYGBfoCAgICAgYB/gICAf4GCgYN8f4CBf4B/gICAgH9/gH+AgICAf4CBgIGAgYF/f4CAfn+Afn9/goB/gH+AgICBf4CBf4GCgoCAf4B/gX+Af4CBgIB/gX9/f4GAgICAgYGBgYGAgH6CgYF+gIB/gH+AgH+BgIGAf3+Af4CBgoB/gICAgH+AgH+AgYCAf39/gYGAf3+BgIB/gIGAgICAgH9/gH+AgIB+f4CAfoGDf39+gICAgX9/gIF/f39/f39+goF+gIF/gICCgIB/f4CBf4GAgYCAgH9/gIGAf4CFfoB/f4CAf36BgYCBgH+BgH9/gIB+f4KBf39/gICBgIGAgYCAgIF/gYCAgIF/gICAgYB/gYKBgICAgICAf4CAgICAgYCAgIB+gYF/f4GAf4GBcIZ3gH+BgYB+gICAf3+AfYWDgIF+f4CAgIKAgH+Af4GAgIKCf4GAgYCBgIB/gX6AgYGAgX+Cf3+AgIKAf4GBf3+AgX+Agn+BgYF+f4CBf3+Af4B+f39/gICBgH9/gICAf4GAgX9/gYCBf39+gH+AgICAgH6AgH+Af4CAgICAf4CBgICAgX+AgYB/f4CAgIGAgYCAgH6AgX+BgYKBgYKBgICBgYB/gX+AgH+AgYGBf4CAgX+AgX+BgX+AfoGAf3+CgYCAgIB+f4F/gYCAgIGAgICAgICAgX9/f3+AfoGAf4CAgIGAgIGAf4GBgICAgH+Af3+Bf4CAgICAgH+AgICAfX+Df4B/gX+AgH+BgYGAgIGAgYKAgIGAgX6Af4CAfn9/f4B/gICAgX+AgIGAgH+AgYGAgH+BgIF/goGCfoF9gIF/f4CAgH+Bf4GBgIF/goCAgICAf4B/f4CAgH+AgICBgICBgICAgIB/gYGAf3+AgIGAgH+AgH+Af4CBgH+AgH+Bf4CAgn+DgH+AgIGBgH+AgIGAgIF/f399f4B/gH+AgYCAgIGBgICBgH6Bf4CAgYCAf4GAf4F/gIB/gX+AgYCAgIGAgICAgICAf4B/gIGAgIGAgYCBgH9/gH9+gIF+f4CBgX+BgH9/f4CBf4CAgH+CgICBgICAgYCAgH+BgYB/gH+AgX+BgICAf3+AgYGCgICBgH9/f4GAgX18gICAgICBgYGBf3+BgIGAgYCCf3+AgoCBgIGAgIGAgoB+gYCAgYB/f4B/f3+Ag4F/f3+AgICAgYF/gH9/foB+gX9/gYB/gYGAgH+AgH+Bgn+AgYB/gX9/gIB+gX+AgIKBgYB/gH+AgX6AgYCBgYCAgH+EgYB/f4F/gIB/gICBf39+f4CAgH+AgICAf4CAf39/gIGAgIB/gIF/f4B+goGAgICBgoCCgn9/g4CAhIGBgn+BgX+BgYCAgX+BgoB/gn+Agn6AgH+AgH6Agn+BgoCCgICBgIGBf3+Cf3+CgX+BgH+AgH6AgYCAfn6Af36AgH6Bf3+CgX+Bfn5/gH6BgX+AgX+AgX5/gH+Af4F/gIGAgICBgICAgH+AgICBgH+AgICBgIGAgIGAgICAgIKAgYCAgIGAfoCAgIB/gICAgYGAgIF/gICAgX+BgH6BgYGBgYF/gICBgIGBf4GAf4GAgIB/gICAgIB/f3+Af4CAf4GAf4GBgIGBgICAf4CAf4CAgH+AgICAf4J/gH+Af4CAfn9/f3+AfX5+f4GAgICAgICAfoCAgIGAgH+AfoB/gIGAgICAf4CBgIGAgYF+gIF/gICAgYGCgH9+gYCCgIF/f4F/f4CAgYGAgH6BgX+AgH+BgICAgIGBhIR6gIN/gICBgICAgoJ/gICAf4F/gICAgH+Agn+BgYB/goGCgH+BgYCAgYGAgYCBgIB/f39/gn+AgICBgIGAgIGAgH9/f4B/f4CBgYCAf4CAgX9/gICAgICAf4CAgICAgYCAgIJ/gYGAgICBgICCgH+Af3+AgH+Bf4GCgYB9gYCBgICBgH+AgYCAfoCAgICCgIB/f4CAgIB/gICAfoJ+gYCBgIGBfn94f4GCgICAgICAf4B/f4GAf3+CgIGAgICAgICAgYCBf4F8f39+gH+Afn+CgYGAgIGAgIGAgIB/f4CAgYCBgYCCf4GBgYCBgYF/gIGBe3uJf39/gIGAgIF/gICAgIB/gH5+f4J+gYF/f3+BgIF/goCCgH+Af3+AfoB+gYCAf4CAf4CAgIGAgICAgYB/gYGCf35+f4CBgIGAf4F/gYB/fYCBgX+BgICAgH+AgYKAgICBfoGBf4CBgIGAf4GAgICAgYB/gH9+f4CAf4GCf4CAgIB+gIGCgIGAfoN+f4KAgYB/gIGAf4CAf3uHf4F/gH6BgYB/f4GAgIGCgIB/f4GAgH9/gICAgIGBgYCBf4GCgIGBg4CBgICBg3+AgICBgX+AgH9/gICBgIGAf35/gIF/gX+AfoGBgYCAgH9/gICAgH6AgYGCgIB/gIF9gICAgYB/gH+AgICAgH+AgYGAgICAgH9/goGBgYB/gICBf39/gICBgX+DgH+Af3+AgIF/fYB/gYGBgoCDgX+BgIB+gX+AgX6Af4GBgIGBgX+AgH+Af4CDgICBf3+AgIGAf4B/f3+Bf4CAgYCAgYCAgICAgH5/gH9/gIJ+gYCAgoCBgH+AgH+AgH+Af4F/g4CCf3+AgIF/gX+AgX9/gX6BgICAgIB/f4CBgH9/gH+AgYCBf3+BgIGBf3+BgIGAgICAfYKEgIB/f4B/gYGAgICBgICBgYCAgICAgH+AgIB/foKAf4B/gYF+gYCBgIGAfoB9gIF/f4GBgYB/gYCAgIB/gICBgIB+f3+AgIGCgYGAgH+AgICBgYF/gICAgIB/gYGBgIB/gX+AgYGBf4CAgIGCf4N+f4CAf4F/gYB/f4CAgIF/gH9/gX+BgICAgH+AgX+Afn+AgYCAgIGAgH+Bf4B8gIJ/gIB/gH+AgIB/gH+AgYGAgYB/gYCBgH+AgX+Af39wgIGBfoF/gIB/gICBgICBgIJ/f4CBfoGBgYCAgICAgX+AgYGAgH+Bf4F/gYCAgYCBgYCAfnd8gIB/e4ODf4CBgIGAf4F/gICBgIF/gYCAfX9+gYB/gX9/f4CAgIGAf4GCf4CAf3+BgICAgICBgYCAf4F9gH9/gIGAgICBgYCBgICBgYGBgH+AgYB/gX+AfoCAgYF/gYB9f4B/gYCBgIGCf4CBgX+Af4B/gYCAgIGAgH9/gH+Bf4CAgICCgX+BgX+AgIGAgICAf3+Af4CCgH+BgICAgYCBfoGEgYGAgX+Af4B9f4B+f4B/gICAgH9/gYCAf4CAgICAgn+BgIB/gYJ/gYCAgIGBgH+AgICAgn9/f4CBgn9/foGAf4F/f4CCgH6Bf4B/f3+AgH6BgYCBf3+AgX+Ae3+FgH+AgH+Af3+AgX9/gYF/gH6CgX9/gH6AgIGAgICCgIB/foKBgYF/f4F/f4B/gIGBgICAf4GAgIJ/fn+BgYGBgH+Af4CAgYGBf35/gH9/gICCgIB/gIB/gYCCgIB/gX+AgIGAgIGAgIB+f4GAgH+Bf4GBf4CAgIGAfoCBgH+AgIGBgIGAgIB/f4CAf4F/gICAf4F/gICAf3+Agn+BgICBgIGAf39/goGAgICBgH+AgICAgIGBgIGAf39+f3+BfIB4f39/gIF/gIGBgX+AgIGAfoB+gH9/f4GBgIGCgYGBgYCAgn+BgICAgICAgIGBgHyCgH+DgX+CgYCAf4F/gIGBfoCCgH99fYB/gIGAgYCAgH+BgIGCf3+AgICAgH+Af3+CfoCBgH+Af3+Af3+BgYCAgICBgH9/gYCBf3+Bf4GBgX+AhXyFfoF/f4GAf4CAgIF+gH56f39/foGBfoF+gIGBgX9/foGBf3+BgICAgIGAgn6EgH+AgIGBgIGAgH+AgH+AgYF/gIGBgIB/f3+AgYCAgIGBgICBgYCBgYB/gIF/gH+AgICAgoCCgH9/f39+gYKBgH+AgX9/gH6AgX+AgICAgIGAgYCAgICAf4KCgH9/gIKBgICAfn+Bf4CAf3+Af4GBgIF/f4B/goCBgIGBf4F/gICAf4GAgIGBgIGBgYCAgH+BgIKBgIGAgX+Af4GAgICBgYCAgYCAgIGBgIGBgH+BgYGBgIB/gIB/gX+BgICAgIGBgYCAgICBgIGBf4CAfoCBf4GBgYCAf4CAgIGAf3+AgH5/f4B/gH+Af4GAgYCBgYGBgICBgX+Bf4GAf4CAf4GAgICBf4F/gH9/gYGDfoOAgH+BgYB/gICAf4GBgIGBgX6AgH5/gICBgX+Af4CAgYB/gYGAgIGBgICAf4CAgYGAgIB/gX+BgH+BgX9/gIGBgX+Af4F+fn2DgYGBgIB/gIGAf3+Af3+BgIB9gYCBgICBgICAgH9/f4GAfn9+gICBgoGBgYF/gH+BgICAgICAgYF/gICAf4GAgIF/gYGAgX+AgH9/gICAgICAf39+gYCAgX+AfoGAf4GBgIB/gYCBf4GBf4CAf4CAf39/gIB/f4GAgIGAgH+BfoCBgICAf4B/gH+AgX+BgH5/fn5+f4B/gICBgIB/f3+Af4CCgIB/gICAgICAgIB/f4GBgYCAf4CAgIGBgYCAgYCAgYB/gYCAgICAgH+BgIB/gIB/gH+Af4GBgX+BgYGBgICAgIF/f4CBgIGCf4F/f4CBgIF/gICCgYB/gn99gYB/gICAgoF/f4CBf36AgX9+gH9/f4F/gX+AgIB/gIGAgYCCgIGAgICAf4CAgIGAf4F/gX+BgH+Bgn6Cgn+Cgn6BgoCCf36CgICBgn+Bg3+BgX+BgX+BgIGAgYGAgIGCgYCBgIF/gIGAgICAgIB/gH+CgH+AgH+AgICBf4KBf3yDgICAgICBgn9+gH6BgH6Agn2AgX6AgX5+gICAf4F/gYB/gH+BgoGBf4GAgH+AgICBgICBgH+AgICAf39/f4CAgX+AgIKAgYCAgIGAgIGCgICBhH9+gH+AgICAgIB/gIGAgH+Af39+gICAgICAgYCAgX9/f4CAgIB/gIGBgICAgYB/gH+Af4B/f4CBfoF/f3+AgYCBgIGBgH+AgIB9goCBgIGAgYCAgICBgIJ+gYB/gH9/gYCAgH+BgICAfoGAgH+BgH+AgIF+gICAgH+BgX6Afn+Af4CAgYCAgIF9goGBf4GAgH+BgICAgX+AgYGAf4GBf4GAgYGAgIB/gIB8goCAgYB/gICBgYGBf4GAgX+BgX+AgIGAf4GCf4CAg4F/gIB/gH59f3+BgICAgH9+f4CAf4B/gIGAgICBgICAgH+BgICBgYGAf4GAf4GCf4CBgIGAgIB/foCBf4CAf4F/gIB/foGAgIB/gICAgICBgX9/gICAgYGBgYB+f4CBgICAgYCBgICAgYB/gIGBgIB+gIGAgX6Af4GCfoB9gIF/gH+AgYGCf4B/gICAf4CAgICAgICAf4CAgICBgIGAgICBf4B/gYB8gIB9gIGAgIGAgYCBgH+BgICAf4CAgX9/gIB/gIB/gH+Af3+Bf39/gICAfnuIgIKAf39/gIGAgIGAgIB+gX99gn+BgH+CgYF/f4CBgX+AfoCAgIF/gYCAf3+AgH+AgICAgH+AgIB/f4CBf39/gH98gYGAf3+AgX+Bf4GBgH+Cf4GBf4CAf4CAf3+Af4CAfoF+gX+AgX+AgYCAgYCBgH+AgIB/gICAgX+BgYCBgICDf399f3+AgIB/gIGCf3+Af4CAgYCAgX6FgIB/foCBf4CAf4CBgICAgICBgIB/gICAgIGAf3+AgICAgX+Bf3+AgoCAf4B/gn+BgIGAgICAgICAgICBf39/gX19gH+Bf4GBgX+AgX+AgIGAgYB/gYCAf3+Bf4CAf4CAgIGBgICAgICAgH5/f4CAgIB/gYCAgIGBf4CAgH+BgX9/gYGBgICAg3+AgYCAgYGAgYGBgH+AgIGBgH+Df4CBfn+AgH2AgX6AgYOCgIKCf36CgIB/f4CBgYF/gX+Af4CBgYCBgICBgYCBgIF+gX+BgICCgYCBgIF/f3+Af4CAgYCAgYCAgYGAgICBgYCCgX+CgYGBgYGAf4GAf4GBf4GBgIGBf3+BgX9/f4B+gIGAf4B/gYF/gH+AgH+BgX+BgH+AfoGGgICBgIGAf3+Af4CAgICAf4B/gYGAf4KBgX+AfX9+gYCBgoOBgIB/foCAgYF/f3+BgIB/gX9+f4B/gYGBgYB/gH99gIGAf4CAf4GAgYGAf4B/gICAgICAgH97f4B/gH9/gIGAf36AgYB/f4B/gH9+gYB/gYCAf4B+gYB/gICAgYB/gIGAgIGAgYGAgH+BgH+AfoB/gYCAgIB/gIB9gX9+gX+AgICAgH+Bf4CBf3+AgICAgIJ/f4GAf39/goKFgIB/gICBgIN7gIGAgIB/f4CBgYCAfoF+f4CAgICAf4F/gX+AgIGAgIGAgICBf4CAgH+AgoSBgYB/f4B/f4F+gYGAgICAgICAgH+Bf4B/fX99gX2Df4CAgICBf3+AgICBgICAgYGCgYF/gYB/gH+AgX+DgIB/goCBgICAgYGCgYCAg4CCgICAf4CBf4J/f39+gICBf3+AgIGAf4B/gICAgICAgICAgIGAf4CAgX+Bf4CBgICAgYCAgICAgH+BgICAgX+Af4CAgoCBgH9/f4F/gIB+goGBfoGDf4CAgICAgn9/gH9/gICBgIB/gIGBgIF/gH+AgIGBgIB/gIGCgYCAgIGBgIF/gYCCgIB/f4CAgYF/f4CBgYGAgYF+gYB/gIGAgH+BgIF/gYGAf4GAf4CAf4GAfX+CgIGBf4CAgIF/f4CAgICBfn5/f4CAf3+BgICAgIB/f3+AfoGAgYV8f4B/gIB/f4GBf4GAgX+BgIB/gH+Af4CAgIKAgYCAgH9/f3p9gICBf4GAgICBgH+AgICCgoB+gIGBgH+AgX+AgH99gH+AgYF/f4GAgX+AgICBgYJ/gYCAf4CAgYB/gH+Af4GAfoF/f4CAgYF+gIF/gYCAf4B/gIF/gH+AgYCBf4CAgYB/gIF/gYF/f3+Bf3+BgX+AgIGAf4B9f4CBgYGBf3+Af4GAgYCAf4J/gIJ/gYCAgH+Cf4B/gICAfoCAf4GAf3+AgIB/f3+Bfn+EgH+AgICAgX+Bfn6EgIF/gH56gIF/gX+Af4B/f4F/f3+AgYKAf4GBgIGAf4B/gYB/gIGAgX+AgYGAf4B/gYGAgICBf4F/gYGBgX+Cf4CBjH2KgH+CgYCAgICBf39/goB8gICAfoB9gYF/gH+AgIGAfoKBf4B/gIGAgICBgYCBgICAgICBgH+Af4GAgIJ+gICBgX9/gYCAf4GAgH9/gICAgICAgIGAf4CAgH+Bf4CBf4CAgIF/gYCBgX99gIGCgICBgH58f35/gIGAf3+AgICAgICAgICAgoGBgYGAgIB/gICAgH+BgICAgIGAgIB/gICCf4CBgX+BgIB/gX+AgH+Agn+BgH+CgIB/foB+gH6Bf4B/f4F/f4CAgH9/gIB+f4CAgH+AgICAfn9/f4GBgICAf4GBgICBgYGAgX9/gH9/gYCAgICCgH9/foGAgYGAgIB8f4B/gIGBgICAgYGBgIGBgICBf4GAgX+Bf3+AgICAgYCAf4B/gYCAgX+AgICBgIB/gH+Bf4GBg36Df4F/gICAgICAf4CAf4ODgIB/gIGAgYB+f4CAgYCAgYCBgICBgH+BgICBgH+BgYKAf4GAgYCBgICBf3+AgX+Bf4B/gICBgYF/fn+BgICAgYCAf4CAgYB/gICAgH9+gIGAgIB/gIGAgIGBf4GBgX+BgIF/gX9/f4CBgYF+gYGAgICAf3+BgH+BgH6AgIGBfn9/f4CAgICAgIF/gYCAgH9+gIB/gIGAgX+AgYB/gIKAgIF/f3+CgICAgICBgYCAgoB/gYGBgX+AgYCBgX9/f4CAgX+BgX9/gIB/f4GAgIWFgIB/gICBgYCCgoCAgH+DgICBgYGAgIKAf4GBgYF+f39/gYGAgYB+gICAgH6AgoGBf4CBgYCAgIB/gIGBgIB/gIF/gH+AgYGAf3+AgH+AgX+BgYF/f4B/gH9/gYB/f4GAgoB/f4CBhHx8f3+BgIGAgICAgH6Af4CAgYB/gICBgH5+gIGBgIGBgH+Bf4B/f39/gIB8gH+AgIGAgH9/gYF/gYF/gYGAgn+DgYCAhICCgoCAgICAgX+BgICAgoCBgYCBgX+BgICAgICAgn+BgYGBgICAgIGAgICBgH+Af4CBgH9/f4CAgICAgH6AgX+BgX+Af4GAgYB/fn2Af3+Agn+Agn9/gYCAgX6Af4B/gX9/f3+AgH+BgICBf39/gX+Af4CAf3+AgIB+gH+AgIGAgICAf4GBgH+CgICAgIGBjH17f4GAgX+AgYCAgX5/gX+BgYCBgIB/gICAgICBf4GAgYGBf3+BgX9/gYF+f4CBgYJ+gICAfoCBgH5+foCAf3+AgH6BgIF/gYB/gH9/gICAf4CBgICAgYGAgIGAgIGAf4CBf39/gIB/gH+AgICAgICAgX+BgH+AgIF/f4F+gIF+f3+Af4GAgYB+g4CBgoGAgYCAgYCAgICBf3+AgX6AgYCAf4GBf4GAfoF/foCAgICAgH9/gYB/gIB/f4F/f4GAgICAgH+AgIGBgoGAgICBgYB/f4GAf4B/f4F+gIB+gICBf36BgH+AgICBf4F/f4B/gICAgX+Af4B/gYB/gICBgICCfoCCgICAgH+Af4CAgH9/f3+AgICBgH+AgYGAgYCAgICBgIB+gYF/gYGAgICCgIF/f3+AgICBgH99f4GBgYGAgYF+gYCCgICAgYCAf4CEgIGAgIB/f4CBgICAf3+AgX+BgICBgYB/gICAgYCBgX99gX9/f4CAf4KCgICBgX+Af4CAgIB/gX+AgIGBf4CBgIF/goF/gYCAgICBfn6DgICAgYGAf3+AgH+AgH+BgYB+gX+Df4B/foCBgIB/goGBgIB/foB/foB+gIGAf4CAgYCAgICBgICBf3+Bf3+Cf317gICAgICAgIF/gH+Agn6AgIB/foGBf4CAf3+AgoGBgH9/f4GAf4CBf4B+gIB/gYB/f3+AgYGAf4GAf4CAgH+Bf4B+gYGBgYGBgYGBgIGBgYCBf4CBf36Df4KBgH5/gICAgYKAf4CCgIGAgH+AgX6Af3+CgICAgH+Af3+AgYGAgYGBgYCBgH+Af4CBgICAgIGAgICAgYCBfn95f39+gX9/f4F/gICAgX+BgICBgYCAgH+CgIB/gYB+gH+Af4GBf4B/gYGBgYCAgICBf4GAgH9/gYGAgICAgICCf4B/f3+BgICCf4CAf4CAgYB/gIGAgYCAgX+CgICDgYB+gH2EgH+Bf4GBgIGBgn+AgIB+f4CAgH+Af3+Af4CAgIF/gH+AgIGAgYF/gH+BgIF/f4CAgH6AgH+BgYF+gYKAf4CAgX+AgICAgIB/f4CAgX9/f39/gYB/gICAgH+Ag4CDgICAfoGBgH9/f4CAgIGBf4CBgIKAgYCAgIF/gIGBgX+CgIB+gICAgICAgICBgH+AgYGAgIGAgICAf4F/gIGBgH9/gYGBgIGBgIB/f4B9gIB/gICBgX9/gICBgH+Bf4CBgIB9gH+AgH+AgYB/gH+AgYCAf4B/gICAgIB+gYCCf4B+f4CBgYGAf4B/gYCBf4GBgICBgIF/gIB/f4CAgICAgX5/gH+Bf3+AgH6BgYGAf4B/gH+Bf4CAf4CAgYF9gIB/gICBgICAgIGAgICBgICAgIGAgICAgYCBgoGBf32MgICCf4CAgIB+gICAf4CAf4CAgICAgH9+gICAgICAgH+BgICAgH+Bf4F/gICBgYCAgYB+gIWGf4CBgYCAgX+Bf3+AgH+Af3+BfoCBgYCBgX6Bfn6CgYGBgH9/gICAf4GBgIGAf39/gIF/gIB/gICAgn+DgoCCgYGBfoCAf36Af3+Ag4GAgIGAgH+Af4B/gIF/gICAgYB/gH+AgYGBgH+AgYB/f4CAf3+BgH+Af4GBgYCAgH+AgICAgIGBgYB/gH+AgIGBgICAgH9/f4CAgX+BgH+AgYCBgIF+gYCAgH+AgX9+foB/goB/gICBf3+AgH+Bf4CAgIB/f39+gIB/gIGAf4GCgICBf4CAf4CBgX+Af4CAgIJ/f4F+f4CAf3+BgH+AgIF/gH1/gH+AgH+BgICAgYCBgH+AgYB/gICAgYGAgX9/gIB/gH+CgIF/gH9/gYGAgYCAf4CAfYN/go92gICAgIB/gIGAgH9/f4GAgYGBf4F/gYCAgIB/gYGBf4CBf3l+gH+AgX+AgICAgYB/gICBgIB/gX9/gYCBf4CAgIB+gH+BgH+BgX+BgIGBgoGAf4KBf4B/gn+Af4CAgIB/gX+Af4N/gICBgYF/gICBgYCAgoCBgYGBgICAgICAgYCAf4CAgIGAgYF/gIB/gIB/f4B+f36AgX5+fn9/f3+AgH9/gX9/foCBgYCCfn9/gIKAgICAgYGAgICAgYCAgYGAgYGCgYCAgH2BgH+DgX+CgoB/gIB/gICDf3+Bf394f4B+f4GAgYCAgYCBgYCCf39/gn+AgH+BgIGBfoCBgYCBgYGAf4CAgYGAgIGBgH9/gYGAgH9/gIGAgYB/g4CDgX6Bf4B/f4B/f4F+gH+AgYF/f39+f4F+gICBgICAf4GBgH+BgICAgIJ/gIGBgYCBgIGBgICAgX9/gYF/gIB/gIB/gH+AgH+Af4CBf4CBgIGBgIB/gICBgIF/gYGAgX+AgH9/f4CAf4F+gH9/gX9/f356f32AgH+AgICAf4CAgX9/f4B/f4CAfn+AgX9/gIGAgH6Bf4B/gX6Bf4KBf4B/gIB+gICAf4CBf4CAf4CBf4CBgX+AgH+BgICBf36BgIGBgYR+gYCAgYGBgH+BgICBf4CAgH+AgIGAf36Af4GAgX+BgICBgICBf4CAgYCBgIB/f39+gIGAgIGBfn+AgIF+gYGBgH9/gICBf4B/gX+AgIGAgH+AgH+Bf4GBf4CAf4GAgYCAgICAf4F/f4B/gH+BgICAgYB+gYCBgX5/gICAf4B+gIB/gIKBgIGAgX+AgH9+f4CAgH6Af4B/f39/gIGBgIGAgICAgH9/gIB/f3+AgH+AgIGBgIF/gYCAf39/gYCBgYCBgX+Af4CAgX+Bf4F/f3+AgIJ/gH9+gH+BgIGAgICAgYGAf3+BgICBgoCBgYF/gH+Af3+AgIF/gYB/gICBgIGAf39/gYCAgYCAgICAgICAfoJ+gIF9gICAgH+AgIB/f3+Bgn+BgICAf4CAf39/gIF/gICAgoF/f3+Bf4GAf4B+foGBgYCAgYF/gn9/gH+AgH+AgYKEgIGAgH+BgIGAgICAf4GAf4GAf3+BgX9/f4CAf4CBf4CAf3+AgIJ/gIGAgICAfYGAf4GAf4GAgICAgH5+f4B/gIB/gYGAgICBgYCAgIGAgIB/gH+AgYCAf4B/gICAgH+AgICBgYB+goGFgX+AgX+AgYGAf4GBfoCBgIB+gX+Af4GAf3+AgX+BgIF/gYCBfoCAgYCAgIGAgICAf3+AgX+AgYCBgH+BgoCAgn+BgX+Af3+Bf39+f4CAgX6DgYCAgICBgIGCgYCAf3+BgICCgICAgICBgICAf4GAgICCgICCf3+CgX6BgIF+gH6CgH+Af4CBgYCAgH+Cf36CgX6Af3+BgH6CgH+BgIGAgICAgYCAgYCBgYCAgIB/gYCCgICAgICBgICAgYB/gYGAf4CBgYGAgICAgYGAgICAgICAhX+BgX+Bf4CAgX+AgICAf4KAgIB/gICBgYB/gICAgICAf39/gIF/gYCAf4CAf3+Af39+gICAf4KAfH+AgIB+f3+BgIGAf3+Bf39+gH+Bf4CAgYB/gICBf3+Af3+AgH9/gIB/gICBgH+Bf4GCf4GAf3+Af39/gIGAgICBgn9+f4CAgX6CgYCAgoB8goGDf4F/f4GBgIB/gICBgX9/gICAf4CBgYF/gH9+foB+f4CAgICBgIGBgYKAf4CAgH+BgX+AgICAgYF/gYGCg4GAgX9/gH+CgH+Bf4B/f4B/f3+BgIGAgYF/gYCAgIB/gICBgICBgoGBf4GAg358f3+AgYF/gIB/foGCgIB/gIJ/gYF+gIJ/gIGBf4F/gIGAf3+AgH+BgICAgIB+gICAgIJ/gIGBgICAf39/gIGBgYJ9gICBgX+AgH+Cgn+EgYCAgIGBgIKBgH6AgYF/f3+Af4CAgIF/f4CBgYJ+f4GBgICAgIF/gH59gIB+gX+AgH+BgYB/gIGAf4CBf3+Bf4B/gICAgX+AgoCAgH+Bf4B/gIF/f3+Af4CAgIGAgYKAgIGAf4B/gH99gX+CgYCBgYF/gICAgX+AfX6BgH9/gIB/gICAf4B/f4CAgYB/gICAgYCCgYGAfn6CgICAgIB/gICAgYGBf4GAgYCBgH+AgH+Af4B/f39/gH9+gIGBgICAf4GAf4CAgH+BgoB/gICAgYCBgYGAgICCgICAgIGBgYCDgIGBf39/gH+AgYB/gIKAgICAf3+Bf3+Afn+DgoGAfYCAfn9/gICAgYF/f4CAgH+BgYCBgH+Ag4CBgICAgn+AgYF/gIF/gH+BgICAf4CBgIGEfn9+gICBgICBgIB/gIB/gICAgICAgICAf4GAfYGBgYGBfoKAf4CBf36Af36BgIF/gIB/gICBgYGCgIB/gX9/gICBgIF/gn+BgH+AgYB/gIGBfoF+f4F/gIGCgIGBf4B/f36DgH6AgYKBgICCf32CgH+Af3+CgoCAgX6Bgn+Bf4CAgIGCgoCAgX+BgH+AgIGCgX+BgYF+gICAgH5+goCBgYF/f3+AgH+BgIF/gICAf4CBgIGAf3+BgICAgIF+gYKCgoB/gIB/f4B/gX+AgH9/gH9/gn+Bf39/gIGBgICAgH96f4GAf4F/gICAgYF/gYCBgH9+gIF/foGDgH5+gYF/gYGBf36CgYCAfoJ/gIB/f3+AfoB/hIF+gYKAf4GAgH+AgX5+gIGAgH5/gH9+gYGAf4CAf3+AgIGBf3+BgIJ/gH+AgYB/goF/gICAgIGAgH+AgIF+f4GAgIB/gYCAgH+AgICBgYCBgIGAgIF/gX+Afn9/f4F+gH+AgIB/gIF+gX9+gX+AgICAf3+Bf4GAgIGAgIF/gYCAgIB/f39/gICEgIB/f3+AgIB9gYCAgYCAf4B/gIB/gH+AgICBgICBf4F/goB/gX+Cf4J+gIGAgIGBgX9/gIOBgYCAgoJ/gH+CgoKAf4CAgYF/gYGBgIF/gX6Df3+Bf4B/foCBgICAgICBgH+Bf3+AgIGAgoCBgn5/f4CCgICCgoGCgICAgYCBgYGBgoCAgICAgIGAf4J9f39+gYGAf4KAf4B+gH+AgIKAf4CBgICBgIKDgYGAgYCBf4CAgYB/gH+BgICBgH6AgH+AgH+BgICAgICBf4GBgIB/gYCAgX+AgX99gIGAgICBgoB/gIB/gICBgICAgIGAgIGBgYCBf3+Af319gICCgICAgICAf4GAgX6BgIB/gIF+gYCAgIF/gIGAgIGAgIKAgIKAf3+AfHt9gYCAgIB/gIB/gIB/f4CCf3+Bf3+AgX5/gYCAgIGAgH6AgICBf3+Af4CAgIGBgIF/fYJ+gH6BgICAf39/foCBf4GAgYCAgIKAgH+Af4CAf4J/gICAgX+AgISCgICBf4GAgH9/f4CBf4GBgICAf4GBf4CAgICAfn56gIB/f4F/gIB/gH+AgIGAgoCBgn+AfoF/gYB/f4B/foF+goCDgICAf4B/gIGAf4CAgH9/gICAgIGAgIGAgICBgYGBgH+BgIGAf4CBgIGBgYCAgH9+gICAfn+BgYF/gIGAgH+BgYB/f4GAgIB/gICAf3+Cf4GAgIGBgICAgIGAf3+Af4CAgIOBfn6BgX6AgYF/f4CBgIGCf4CAgX58f36AgH+Bf4GAgX+Af3+AfoKAf4KAgIF/foCBf39/f4GAgH+BgH+BgH+AgH+BgYCAf4CBgICBgYCAf3+BgICAhHyCgYCBgICAf4F9gYKAf4CAgIB9gIB+f4GAgIGAfoF/f4CAgIGCgICAgYB/f4B/gICDgYCAf4GAgIJ+gICAgYF/gH+BgH9/gIB/gIKBf35/gICBgIB/f3+Af3+BfoGBgX+BgYB/gYF+foGBgICBf317gH1/gYB/f4B/f4CAgH+BgICBgoCAgYGAgIKBgYCBgICAgICAgIB/gYCAgX+Af3+AgYJ/gYB/gYF/foB/gYB/gH+CgX9/gIB+gX+BgYF/foN8gICAf39/gH9/gH9/gX9/gIF/foB/gIF/gYCAgYGAgYJ+gICBgn+AgH6Af4CBf4F/gICAfoGBgYB/gH5+gH+Af3+BgH+AgICAgICAgYGBf4CAgYCAgYCBgYCAgH+Af3+AgICAgYCBgICAgICAf4GAgIF/f3+Af36Bf4GAgIB/foGBfoKCgYJ+f39/gYKAf4CBgYGAgYCBgICBgn+CgH+BgICBgIKBgYCBgYGAgH+BgYGBgn+AgICAgoF/gH6Cf4GAgIF/gIF/gIB/gX9/f4CAgX99gX6AgIF/gH+AgH+AgYCCgoCBgICAgYB+foB/gIB/gYGAgICAgICAf4CAf3+BgIKAgICAgH+AgIB/gICBgX+CgIF/gH9/gIGBgYGBgIB/f4F/gIGBgICBf4GBgH6BgX+AgX9+gYGAgH+Bf4CBf39/gIGBgICBgX+AgX9/f4B/f4GBgICBgICBgICBgYCAgYB/gX+AgYB/gIKBgICBgYCAgYCBgX+AgH9+gH+AgX6BgICAgH9/gYB/gICAf4CBgIB/gYF/gIGAgoCBgYCAgn+BgX+AgIGBf4CAgYF/gH+AgYGDgYCBgICBfoGDf3+Bf4J/f3+BgH+DgICAgH9/gIB/gH9/gYCAf4F/gYCAf4CAgYCBgIGAgICAgICAgH9/gYGAgX+AgYGAgH6CgH+BgoCCgoCBf3+AgX+BgX+AgH6BgYCBgH+AgYCAgIGAgYCBgYB/gIF/f4GAgH+Af4GBgICBgICAf39/gICAgH6CgIF/gX9/gIB/gH+AgX6AgH+BgX6CgH6BgH+Bf3+Af4CBf36AgICBgICBgH+BgX5/f4B/gICAf4GBgH99gH+BgYB/f4GBgYCAgH+BgYGAgIGAc4WGf4F/gH+BgYCBgICBgH+AgH+AgH+Bf4CBgH+AgYB/gYCAgH+AgYGAgIB/gYCBgIKBfoGAf3+BdXt8gIKAgYGAgH+BgIB/gYF/gH9+goGAf4CAgIF/gICBgYB/gH+AgICBf4CAgYGAf4CAf3+AgIB/f4CBgICBgYB/f3+AgIGAgICAf4CBgH6Ag4F/gIGBgX9/f4CBgH6BgX+CgH6BgICAgICAgYCAgICAfn+AgH9/gX+AgICAgYF+f4CAf4GAgICAgICAgoCDgoB/gYF/gYKCf4GBf3+AgIB/gIF/gH+AgICBgH+AgYCAgH9/f4GAgIGAgYCBgH98gH99foCBgICBf4B/f4CAgX9/gYJ+foCAf3+AgYF/gICCgn9/gYCBgoCBfoB9gIKAf4CBgYCCf35/gH5/gH6Af35/gICCgIB+gX+CgIKAf4GAgH9/gYSBf4CBf4B/gIB/f4CAgICBgYGAf4F/gYF/gICCgH+AgX5+gX9/f4CAf39/gYCAgICAf36DgICAgH2AgYCAf4GAgIGAgYJ/f4CAf4CBgH+Bf4KAgICAgICAf35/gYB/gYF/gH+BfoCAfoCBf4CAgYCBfoCAfoB/f4CAgH+AgH+BgICBf4CBgICAf3+Bf4CBf4GCgIGAgIGBgIGBf39/gH+Cf4CAfoGAf4CBf39/gYB/gH9/gH9/gYCAf4GBgIGBgH9+f39/gICBgYGAgYCAgH+Af4CAfn6BgIGAgYKBf3+BgIF/f4GAgIKAgIGBgH+BgICAgIGAf3+AfoKDgH6Bgn9/f4CBgICBgn6BgH2AgYB/gYF/gICAf4F/gYB/gH+Af4B+gYCBgIB/goOHfn5/gIGBgICAgX+Bf3+BgX+AgH+BgICCfn+AgIF/f3+AgIGCgH+AgoCAf4B/gICBgH+AgH9/gIKCgYCBgICAgYB/f4CAgH9/gH+BfoGBgYF/gIB/gYCBgICEf4CCf39/gX2CgH6CgICAgIKCgH+BgIF+foCAgIGBgH+Bf4CAgYB/gH6AgIB/gYB+gX+Cf4B/gIF+f3+Af4F/goB/gYKAf3+CgYCBgH+AgYCAf39/gIB/gIF+gYGAgYCAgYGBg4CCgIB/f3+BgH9/gIGBf4J+gICBf4GAgIB8f3+Af4CAgH58gICAgIJ/f3+Bf4B/gICAgIGAgIGBgIGAfn5/gH6BgH+AhHx+gH+Af39/gIF/f4GAgH+AgoCCf4B/gX+AgIGAgIB+gH+AgX+AgYCAgH+AgYB/gIF/gH+Bf36BgH+Bf39/f4GAgICBf399gICAgICAf4GBgYGAfoF/gX9+gIGAgX9/f3+BgICAgX6BgICAgICAf3+AgIGAf4CCgYB9gX9/gYCAgYCBgH+AgX9/gICAgH+BgYGAgICBgoCAf3+CgICBgICAfoGAf4CAf4GAf4B/gICAgH9+gICAf4CAf4GBgH5/hH+CgICAgoCAgYGAgH+AgIGCfn6BgX+CgIOAf3+Bf4CAgH+Bf4CBf3+BgIOAf36CgX+BgYCAf39/gICCfoGAgX+AgYB+gIB/gICAgYCCgX+BgYB/f39/gX6AgIB/goJ/gX+BgICAe4V3gYF/gICCgIB+foCAf4CBgX+AgIF/gIB/f4GAgICAgX+BgICAgICBgIF/gH+BgIB/gX6AgIGAf3+Agn99f39/gIGAgX9/gYKBgIKBgICAgICAgn6Bfn6AgYCBf4GAf4CAgH9/f4B/gIGBgH9+goCAfoCBgH5+gICAgICCfoCAfn6Af4F/gYGAgICAfYGBgH+Bf3+AgICAenR5f4CBfoJ+f4CBgIGBgX9/gYGAgIB/f4CAgH6AgYCAf3+AgICAf3+AgYKAgIB/f3+AgIF/gHaKfoB/f4F+gIKAgYCAf3+AgYKBf4B/gYCBf4F/gH+Bf3+AgIWDgYCAgICAf4CAgH9/gICBgYGAgX+Af4CCgH+Af399f36AgYCBgICBgYGAgICAf4GBgICAgn6Bf36BgX9+gIB/gX+DgH+AgYF/gICAgYCAf4CCgYGAgIGAgH+AgICAf39/gIF/gICAgYCAf4B/f35+f35/gn9/fX+AgIGAgH6Af4F/foGAf4CAf4B/goCBgICAgYB/gH9/gX6AgIB/gIKAgYF/gYGBgICBgH9/g4F9gIB/gYB8gICCfn2AgYB/gYB/gICBfoGAgICCgICAgH9/gX+Bf4CAgICAgICBgICAf4F/gIGAgIGBgX+AgYF/gX+AgYGBgIGBgYGBgH6BgIF/f4CAgIB+gH+AgIKAgH9/f4F+gX+BgYCAf4GBgICBgIB/gICAf4GBgX+Bf4GBgICAf4F/gYF/gIB/goJ+goF/f4F/goGAgICAgH9+f4B/gICBf4CAgYCAgYB/gH+AgH+AgIF/gX9/gICBfoB9fn+BgICBgICBgIB/gIF/gIGBgYKBgYCBgX+AgIB/f36BgIB/f3+Cf4GAgIB/f4GAgIJ/gICBgYCBgICBf3+AgH6AgIGBf4KAgH+AgICBf3yBf4CBgIGBgH+BgICBfoCAf3+BgIGBf3+Bf4CAf4GCf4CAgIF/gICAgYCBgX9/gICBgH9/gYCBgICBgIF/gYGBgIB/gIGAf4CAgH+AgIB/f3+AgICBgIGBgIGBgICBgYB+gICAf4F+foF/f4B/gH+Bf4GAf4B/gH+Bf4CBf4GBfn+BfoJ+f4KBgoGAgIB+f3+BgH5/f4F/gIB/goCCgYCBgIB+gIB/gIF/f4CAgH+AgIGAgX6Af3+AgX+AgIB/gIGAgYCAgH+AgICBgYB9f4CAgIJ+goCAgYCAgYGAgIF/gYCBf36Cf4CBgICAgYKAgH9/gIB/gYCBgoB/gYCBgIF/f4GBf4CAgIGAf4CAgIKAgX6AgYF+f4B/gYOCgYB+gYCBgYF/f4B/f4F/gH9/f4CAf4GAgoCAf3+BgIB/gYCBgICAf4B/gICAf4GAgH+BgICAgYCAgIF/gICAgIGBgH+AgYJ9f4CBgIGBgYF/gYGBgYKBgYKBf4GAf4GAgYCAgIB/f4KBgICBf4GBgIB/gX6Af4B/gX+AgYCAgYCAgIB/f4CAgX+Af4GDgYGBfn+AgH+BgICAgYB/gn9+f4GAgX9/gH+BfoCDgIB+gYCAgYB/gICAgH9/f4CAgH+AgICAgX+Af3+BgIB/gICAgIKBfoB9gn+BgYCBgX+AgoCAgn9/goB/f39/gIB/f3+AgICBgYGCgYCCgIGCf4CBgICBgYCBgICAgIB/gX9/f4GAf4CBgICBgX+CgX2Cf39/gH6BgIKAgIF/gIF/gH+Af3+AgH+Af36BgX9+gICAf4CAgH+BgYCBgH+BgX+CgH6AgH+Agn6BgIGBgX9/f39/f3+BgYGAgYB/gIKAf4B/gIB/gYCAeoKCgH+AgYCAf4CAgoCAgIGBf4B/gYB/gYB/gX+AgH+Bf4CAf4CAgoB/gIF/f36CgIF+f4F/gH6CdXp/f4GBgH+BgIGAf39/gX5+gH+BgICBgICAf3+BgICAf4F/gIGAgH+Bf4B/f3+AfoCAgICAf3+AgICAgYCAf4CAf3+AgIGAf4GBgoCAgYF/gYF9gYCAgIGBgoCAgYGAf35/gXyBgH+Bf4CBgICBfoB/gYGAgYCAf4F/f4CAf4KAgIF/gX+AgICAgoCBgoGCgoGAgYCAgICAf4CAf3+Bf39+f39/f4GAf4GBgICBgICAgICAgH9/f4CAgICAfoB/gH9/gX+Af4CAgIGAgICAf4F+goF/gIGAgH9/gIB8gICCf4B/gIGBf4GAf4F+gH+AgYF/f4CCfX99f39+gICBfoGGf36BgoB/gH2Df4J/gX9/gYGAgIaBgX+BgICAf4CAgIB/gIB/gH9+gYCAf4CBf39/f4CBgX5+f39/gIB/gHx+gH+AgYCAfX6BfoCAgX+AgIGBf4CAf4CBgIKDf39/gIB/f4F/foCAgICAf4CAgYCBf35/gYB/gIGBgH+BgIF/f4CAgIB/fX6AgICAf39/gICAf4GAfn+BgYCAgX+BgH6BgX+Af3+CgIF/f4B+f4B/f4GBgH+BgICBgYCAgICBf4CBfoB7f39/gIGBgICBgH+Bf4GAgn+BgYB/gYF/gX+Bf4CAgIGBgYCAgIGBgICAgICBgYGAf4CBgICAf4CBf3+AgH6AgICAf4GCgYGCf4CBf3+Af4CAgICAf3+AgX2BgXyAgICBgoCAgIGAgH9/gIB/gICAgn9/gH6CgICAgIGBgYCCgIF/gH+BgYB/gYGAgIGAgIB/foCBgIKAfYCBgIGAg31+f4F/gH+AgICBgYCAgIKBgIGAgIGBgH9/gICBgICAgIB/gn+CgYB/gH+AgIB/foGCgIB/gIGCf4GCgYF/g4CBgYCAgIGAgICCgH6AgYGAgICAgH9/gH+CgYGCf4CAgYGCgH+AgYCBf4B/gYF/gICBgIB+f4GBgX9/gIB/gYB/gH+AgICAf4CAf4CAgYCBf4CBf4B/gICAgH+AgoGAg4GBgICBf4CAf4CAf4N+f4CAgICAf39/gYCBgYCAgIF+gH9+gIB/gIB/gICBgICBf4B/gIB/gIKBgH5/foGCf3+Aj3Z5gYGBen9/f4B/gH+Af4CAfn+BgYGAgICBf4GBgX5+gH9/fIWFf4CAgIGAf3+Bf3+BgIB/fX6CgIGAgIGAgH+Bf32CfoB/gICAf4GBgYCAf4CAf39/gX5+gH6AgYCBf4CBfoF/gIGAgn+BfX5+gH+AgH+Af3+AgYN/gH5/gYCAf4B/gICAgX9/f4GAgIF/gYGAgIGAf4CBgICBgICBf4CBgH9+gICBgX+AgICAgIB/gH6AgIF/gYCAgICBgICAhHyFf4B9f4CAgIJ/gX1/gICBgIGAgIGAgIGBgoGBgX+AgIF+gICAgIJ/foGCfX+Cf4J/f3+AgIGAf4GBgIGAfn5/gIKAgoGBgIB/gICAf3+AgYF+f4CBhH6EgH+AgoCAgIJ/f3+AdIlrfn+AgYCAgIKAf4B/gYGBgIF/gH+AgX9+gH9/gICAgX6CgICAgYCAgX+Bf4GBf4CBf4GAgIGBgIF/h3t6gICBgn9/gIF/gX+Bf4CBgIB/gYCAgoCAf36AgYB/gIB/gH+AgH+Cf3+AgX9/gICCgIGAgICAgYCAgIKAgH2AgIGBgH+AgX+Bf4GAgIGAgIGAgIF/gYGAgIGAhYeDgoCAgYB/f39/gH9/f3+Bf3+Af4CBgIB+gYGAgICAgH5/gYF/gICAf4B/gYCBf4B/foGAf32EgX+BgICAgICAf4B/gIGAgYWAf4B+gICAf4J/f3+BgoCBgYKBgX+BgH+AgYGAgYB/gIGBgIB/gIGAgIB/gICBgICEgX+AgICAgH+Af3+BgIKAgICAgH+AgIGBgX+Bfn58gIJ/gX6BgH+Bf4GBf4B/gH+AgYB/gH+BgYCBgIF+f4GAgIKAgYCAgYCBgYCAgH+AgIF+fn5+f3+BfH6Bf4CAf4CBgn6BgICAgIGAf4CAf4F/fn+Cf4GAgYGBgIGAgICAgH+BgIGBfoKBgIB/f4F/i4d6f4CAhIN9f4CBgIGEf36AgICAgIB+gX+BfoCBf4GAgYGBgIB/fIGBgICAgH+AgICBgX+Bgn+Df4CBgIB/gICAgIGAf4GCgH9/gH+Ae4N/f4CBgH+Af4B/gIJ/gIF+gIB/gX9+gH+BgIKBfoF+f4B/f4CBgYJ/gIF/foF/gIGBgH+BgYB9gYF/gYCAgIGAf3+Bf3+Ae4J/gIGBf3+BgYCBgH9/gX9/gH+Bf4CBgIB/f4CAgoF9f4CAgH+AgIGDgX5/gICAgX9/f3+BgX+AgH+Af4B/f4GAf4GAgIGBgH+AgICBgYF/gIGBgH6AfoCAgIGAgYCAgIF+fX9/gX9/gn2DgH9/gIB/f4B+f4F/gH+DgoCAgIF+gX2AgICBgICAgYGAfoGBgX9+f4B/gn+AgYGAgIGBgYCAgICAgIGBgn19gYCBgICAfoB+gH+BgH9/gIGAf4CAgIF/gH6AgYGAgYCAf4GBgIGBf4CAgIB/f4CBgX9/gH+BgIGBgICBgIF/foCCgX2DgYB/fX+Df4GCfH+AgH99f4GBgH5/gICBgYCBgYB/gICBgICAgX+BgYGAgYGAgICBgICAgIF/gICAgX+BgH+BgICAgoJ/gYCCgIGBgYCAf39+gH9/f4F+gH9/goGAf4CBf4CAgICAgH+Bf4GBgH+AgICAgYB/gICBgn99gYGAgX+CgIKAf4CAgH+Afn+AgH+Af4CBgICAf3+AgICAgYB/gIB+f4WEf4CAgYCAgH+AgYGAf3+Bf4CAgICAgX+AgoB/gIGBgICAgIB/f4B/gX+AgYF/gn9/f39+gICAgIGDf4GAf3+BgYCAgoCAgoF/gYCAgH+Af4CAgoB/gICAgX+AgYCAgH+AgICAgX+BfoCCgH+BgYB/f4CAgICAgICAgH+Bf4GAgoB/gIF/gYCBgIGAgIKAf35/gYF+gIB/gIKAgYCAf4CBf36AgX6AgYGAgICBg4F9gIGAgIB/gYCAf4B/gH+AgIGAf4B/f4CBgYCAgoCAgX9/gICAfoB9gIB/gYF/gIGAgICAf4CAf36BgX+BgIB/gICAgH6CgH+Af4GCgIGBgYGAgICBf3+CgICAf4CAf4F/gYB/gICBf4GCgICDgICCgn6AgoCBgIB/gICBgH+Af3+AgH6BgX9/gX+AgH+BgH+AgH+BgIB+gH9/gH9/gYB/gYB/gX2AgX+BgH+Af4CBgIB/gYGAf3+BgIGBgH+Af4CAgICAgH+AeoGBgIGAf4CAgYCBgIGBgIB/gX+BgH+Af4GAgICAgIF/f3+BgICAf4CBgH9/f3yEgYF+f4GAf3+BjoiGf3+Bf4CAgH+AgYGBf4B/gX+Af4CAgYCAgICAf4CBgH6AgX5+gIB/gICBgYGAgH+BgICBgIGAgICBgIGAgYCAgIB/f4KAfoB/f4GAgX+BgIB+gIKAgX+AgICAf39/gICAfoWBgIF/gYGAgIB/f4CAf3+Af4CAgX+Bf4F/gYOBgX9/foF/gH+Af4B/gn9/gIB+gICAgICBgoCAgoGAgIF/f4GAf4GAf4F/gn9/gIGAgICBf4CBgH+BgH9/foB/f35/f4GAgYGBf4CAf35+gH9+foKBfX9/goCAgH+AgYGEgICBf39/gYCAf4B+gIKAf4GAgoKCfnt9fn2Af4CAfn+CgICBgH9/gYN9gX6DgIGBgYCBgn59gYCAf4CAgH+AgH+Af3+AgH+Bf4CAgYB+gICBgIB/gX1+gX9/f3+AfXx8f3+BgYF+gH9/gIKAgICAgH+BgX9/gIB/g4N6foB/goCBf4GBfYCAgIB/gYCAfn+AgYB/gIGAgH5/gICAfn+Bf4F/gn+AfH9/gICAgIF+gYCAgICAgYGAgICAgIF/gH6CgYCCgYGBfoGAgIGBgX+BgYCBgICAgICAf4CBgYCAf4B+gH16gX+Af3+AgoCBfoGBgICAgH9/gH+AgYGBf4F/gYGAf4CAf4CBf36CgICBgoCCf4CAgYF/gIB/foGBgIF/f39/gIGAfoCBf4B/f3+BgX2Agn9/gIGCgIGBgnyDg3mAgIF/goGAgYCAfoB/gIJ9gIGAgH6AgH6CgH+AgX+BgoKCfoGCf4KAgIB/gH+AgH+AgICAf4CBgH+AfoN+f4GAgX9+gH+AgH+BgIB/gIF/gH9/gX9/gIB/gICAf4CAgIF/gYB/gIB/gH+Bf4F/gIGBgH+BgYKAf4CDf4KCgYB+g4KAgH+AgIGAf4CBf3+AgH9/f4CAgYGAgoGBf3+AgH+AgH+AgoGAgH+AgX6Cf4CAgIGAgH+AgIB/gYGAgoB+gIGCgH+Af4CAgICBfn+Af4B/foB/gICBgICBgYCAgYB/f3+AgIF/gH9+f4GAfYN7gYCAgH+Af39+gICAf4GBfn+AgIB/foCAgoB/gX+EgH+AgIB/gYGBgX+Bfn9/f4CAgX+AdoeGgIB/gICAgIGBf4F/f39/f36Bf4CAf4CAgH9/gH1/f4CAeoGFgX9+gYF/gH5+f39+f4KBgoB/gYCAgH9+gICAf3qGfoB7gICCf3+BgH+AgICAf4J/gn9/gICAgIF/gX9/f3+BgICAf4F/gIB+f4CBgIB/gYF/goB+gH+AgH9/goCBgH6Bf4CAgIF+gICBgIGAgH+AgH+AgICAf3+AgIGAfoGAgX9/gIGAfn9/f36CgYB+f3+BgYCBf4GAgH9/hX+BgIF/gYCBgICAgX+Af4B/fn6AgYB/gH5/gH+Af4GAgICAgICBgH+AgICAgYKDgH+Bf4CBgICBfYGCf4CAgX5/gYCAgIGBgX+BgICCfoCBgIF+gH+AinyFgYGAgoB+gICAgH+AhX2Ff39/gIF+gIB+f4CCgICBgYGAgIGAgoB9foB9f4CAgXuCf4CAgICBf4F/f35/gH9+gIGAfoGCgH+BjHh1gICAgICAgX6AgoKBfoGBgYGAgH+BgoGBgH6Af4CBf4GAf4CAgH+AgYGAgX9/gYGCgYCBf4GCgICAf4CAgICBgIB/gYGAf4GAgIGAgYCAfYJ+f3+Cf4CAf4B/hYiGf4CBfYCAgICAf4GBgYB/goGAgIB+gICAgX6BgYGAf39/f4CBf3+AgYB/gICAgICBgIB/f3+Bf39/gIGAf4F/goKBgH+AgYKAgICBgYGAgYGBf36AgICBgICBf4GAgYCAgIB/gICBgYCBf4CBgH+Af4KBgYB+gYCDgX6Af39/gYCAgIGBgICBgYCBgoF/gYCBgICBf4B7fYB/gH9/gX98gIB/gICBgICAgH+BgIGAgIGBgICBgIF/f4CAf4CAf4CBgICBgIF/gH+Af3x+gn9/fX99gYGAgYCAgIGAfoCAf4CBf4CAgYCBfoGBgYCAgIF/gYGAgIGBgIGBgIB/gX6Cf4CBe4N+hIZ6gYGAgYB/gH+AgICEf4B/gYCAgICBfn9/foGBfYCAf4CAgIGBfYCAfn+AgICBgIB/f4GBgX+BgoCBgX+AgIF/goCAg4iHgIKBgIF/fYN+gYB/gIGAgIF+gYCBf4KAgH9/f4F+gYCAgIJ/gIF/gYGBgIF/f4B/gYGAe4N8f4GCf4F/gIB+gYSCgIB/f4WBgICAgH+Ae399foF/gYB/f4GAgYCAgIKAgH+AgH+BgYCBgIGAgYF/gIGBgH+CgICCf4CBf3+Af4GBgIF/gX9/f4GAgIGBgYGCgICBgYCBgH9/gIB/f3+Bf4KAgYF/gX+BgYF/gH+AgYCBgH9/f4F/f39/f4GAgH9/gH5/gX+BgH6Bf4GBf4GBgX6AgX+AgIB/gICAgH+Af4CAf4CBgICDf4CAgICAgH+Af4B/f4B/gIB/f4B/gYKBgH+BgIB+f3+Af3+BgX9/gH+AgH+AgYGBgIGAgIGAgX+AgH+Bf4CBgH+AgYGBf39/f35/f4B/f3+Cf3+CgH+Bf3+AfH+Dfn+Be4CDf4B+gIGAgYF/gYF/f4CAgX+Af4CAf4CBgIF+f3+Cf4GAgIJ/gIGAf3+Bf32BgH5/gH+AgICBgH+BgIB/gICAgIB9foB9gYB/f36Ef4CAgIJ+gYKBgX+BgIB/gH9/gYB/gH+Af4KBgIB+gIF/gnx8gYB/gYCCgICBgICCgICAfoGBgYF/gIB/gYGAgYCAf4GBgIF+f35+gIqGgIF/gICBgYOAgICAf4GAgH+AgICBgH+AgH+CgIB/gH+AgICBf4CAgIGAf3+CgIGBgn+BgH6Af4GAgIJ/gICBgoGCf4CAgoGAgICCgICAgYGAgIGBf3+AgICBf39/gIJ/gH+BgICAf4KEgIF/gICAgIF+gH6AgIB+gYCAf4B/gIGBgX+Af4B/gH+AgH9/gIGAf4GAgICAgH+BgYCAgIGBgH+BgYGAgIB/f4CBf35/f3+BgYB/gH+Af4B/gH+AgICBgYCBgX9/f4CBgIKBhIJ+gX9/gIJ7gYCAgX6BgX+BgX+AgIB/gYCAgICAf3+AgH9/gH+AgIGAgYCBgYGCf4B/gIF/f4CBgH9/gYB/gICAf4CAgIGCgICCgYCDgoCCg3+Cg3+BgIGAgIF/gIF/gICBf4CAgIKBgH+AgX5/gICAf3+AgYCAgH+AgIGBgIB/gH+Bf4KBf4KBf4CBgIB/f3+Cf4CAgYGBgH9/gIGBgX+CgICAgIGBfn6BgH9/gICAf4CAf4CBgYCBf39/gYCAgoB+goGAgYCBgYJ/gICAf4CBf4F/gHyDgX99f3+Afn6BhYOCfoCBgX6Af4GAgYF/gX5/gYCBgIGBgH+AgYB/f4CAf4B+f3+BgICAgIB/gH+AgIGAgIGAf4CAgICBgH+BgIF/gICAgX9/foGAgYCAgoF/gYB+gIB/f4CBgICAgX+BgH+AfoV+gIGAgH+AgICCfn9/gYCAgX+AgH9/fYCAgIGDf4GAgYCAgYCAgH+BgYGAgYGAf4B/gICAgIGBgoGBf36BgH9/gYGBgH+CgICAf4J8f4GAgIGAgYGAf4CCgH+AgICAgH+Af4CAf4CAf39/f4B9foCAeH1+gIB+foGGgYKEgIB/gYB+gICBfoB/gICAgYKAf4CBgX+CfX9/fn+Bf4B/f3+CgYF/f4F/gX6CgYCBf3+Bg36CgICBgICAfoGAf4GAf4F/gHyDgICAgIGBgICAf4KAgX1/f4B+gH9/fX2AgH+AgIN8gICAf39+goJ+gICAfn9/f4CAgoV5fH+AgH9/fX+BfoCCgH+BgH+Af39/gH2AgYB/gIGAgH6AgH6AfoCBgIGBgICAfn+Af4B/f4CAgYCAgYCAgICAgICBgX+BgX6Bf3+Cf4GAfYB+gIF/fn6AgH+Bf3+BgIB/f4CAfoKAgoKHgX6Cf4F/gYCAfoCAfn+Ag4GBgYKAf4CAgX+Af4J/gIGBgIB/f4B/gH+BgIGBgYCAgX+BgIGBgn9/f39/gH5/gIB/fYKCgYCBgH6Af3+AgH+BgX+CgH9/gX5+goCDgH+BgYF+gIB/f4CAf4GAgIF/gn+Af4GAf4GAf3+AgH6BgICBgH9/gH+AgICBgICAgH+AgYB/f4GBfoCAgX+BgYGAgH+AgIF/gIB/gH+BgICAgIGAgH5/gX+AgYCBgYCAf4GBgYCAgYKAfYGAgYB/gH+Bf4F/fYGCgICCgIB/g4OAgIGBgICAf4GBgH6BgIF/gIGAgH+AgYGBgH+BgIB+gX+Bf4B/gYB/f4B/gICAf4B/gYF/f4CBg4B/gICAgIB/gH+AgIOAgICBgIGAgX+BfoGCgIB/gH+AfoCBgYCAf4GAgoCCf4F/gIGBgIF/f4GAgIGBf39/gICAgYCAgIB/fn9+fn+AgH+AgIKDf4B/gIB/f4J/f4F/goGCf3+BgH9/d4WGf3+BhIGBf4GAf3+Af4GAhHqAgYCAgH+Af4GBgX9/f39/gH+Af4CAf4F/gICBgH+AgYCBgIOBgICBf39/f4GAgn2BdoB2gX9/fYF/gIF/gIF/f39/g36Cgn+BgH+AgIB/f4CAf4CAgX+Af3+Bf39/gICAgICBgYJ+gX5/gX+Af4CAgX+BgYCAfYCAgH9/gIB/gYGBgYGBgICAf4CBgH+AgIB/f3+AgH+Af4B/gYCGf39/gIGAf3+Afn9/gIB/f3+Af4B+f4CAgIGAgICBgIGBgYCAf4CBgICCgICAgICAgYCAgYCBf4F/foCAgYF+gIGAgH9+gYB/fYGEgICBgH6BgICAg4GCgX9/gICAgH6BgICAf4B/gX2Af3+AgYKAgYCAfn5/h3uQf4GAgYB/gIF+gYKAgH+BgH6BgIB/gn1+gH9+gYCAfYR+gYB/gIGAgX6Af4CCfoCAf3+Af4GCgIGAeoCHgIGAgICAgIF/goGAfYGDf4GAgIGAgoGBgX+BgH+BfoB/gYCAf4CBf4B/gYCBgoGBf4GBgX5/gICAf4F+gIF+f4CBhIGBgX+AgoF/gIF/f4CBgYGAgICBgICAgYGBgoCBf4GBgIB/gYGAgICBf3+BgICBfoKAgYB/f4CBgH5/gH+AgIGAgIGAgICAgIF/f4B/gIGBgH+Bf39/gIGBf4B/f4F/gn9+f39/f3+AgYB/gX+Bg4CCgIGBgH+BgIGAgYCBgX+Af3+Af4GAgICBgYCBf3+Bf4CEgYCBgoCBgIGAgYCCgX+AgH+Af3+AgYF/gX9/f391foGBgH6Ag3x5f4KCfn98gX9/gIGAgICAgYKBgIB+gIGBf4GAgYCAgYF/gYGBgICBf399fX+AgYCAf4F9gX+AgIKBhIGEf4CAgICBgICAgH9/g4B/gIGAgICAf4GBgIB/gICBgICBf4CAfn+BgYN/dXyHf4B/gYCAgYB/foCCgICBf4F/f4GAgYCBgoCAfX5/gYCAgH+BfoGAgYCAgYCCgIB/gYCBgX6BgIF+gH9/f4CBgYCBgoSBgH+Afn+BgIF/gH+Af4B/f4F9goJ/gIB+f3+Af39+gH+Bf4J/f4CAgICAf4B8gYCBgIGAgYB/foCAgIGBgYCBgYGBf4J/gYCBgICAgIB/gXuAgYCBf36AgX+Af4F/f3+BgX+BgIJ/f4B/gX+AgYF/gIF/fn9/f4CDgICAgYGAgIB/f35/gIGAfX6DgYCAgYGBgYF/f4B/f36Bf4GBf4GAgX9/gYB/gH6AgISAgYCAgYOAf4F+gYB/gIJ8gYB/gX9+gH+AgIGAf4CBgX+BgYB/f3+AgYCBfoB/gIGBgH6AgIB/fX5/gYB/gYB/f4KAgIGAgYGBgH+CfoKEgIB/gYKBfn9/gH+Af39/gn+Af4GAgH9/gYCAf39/gIB/foKCgIGCgH+AgYGAf4GAgYB/foGAf4CAgX+BgYGAfoKAgIN/gX9/foCCfn+Af3+BgYCAfYCCgX+BgIGAgICAgH+AgYCAgYB/gIF+gICAgX+AgH+AgH+AgYF/gH2CgX6BfoGAgH9/f4F/f3+AgYF/gYGAfoB/gIB/gIGAf3+AgoB/f4CAgIB/gH+BgIF/gICBgH2CfoGAgYB/fICCg32AgYOAgIB/gIKAgICAf4GAfoCAf4GAf4CAfoCAf4CAgX+AgoJ/f399gIGBgIB/gX+BgIGAgIB/gH+Af4F/gIF+f4GAgn9/gn+Bf4CBgH+Af3+AgH+AfoB/gIB/gIKAf32BgH6Af4J/f4GBgH+AgYCAgYB/gIGAgYB/gYB/gYGAgYGBgH+AgYB/f3+AgYF/f4GAfIKGgX+AgYGAgIGAgn+Af4B+f4CAf4CBgH9/foGAgYCAgYKAf4F/gH+BgH9+gYCBgX+BgYF/f36AgX9/f4GBgICBgoCAg36AgYF/gH9/gX9/gIB/gH6BgICAf4F+f4GAgYCAgYF/gH6Af4GBgnyDgH9/f4F/gIB/gICAgICAgIGAgICAgIB+gH+Bf4CBgYGCf4GBgICAgYGAgYGBgICBgH+Af3+AgIB/gIB/f4CAgICBgYCDgX+DgYCBhYKAfoCBf4B/f39/gIB/fn6BgoGBgICBgICAgH+Bf4CBgH9/gICAf35/gH+AgH+Af4N/fYN/gIF/f4CBgYF/gYGAgH6AgIGBgH+AgoGAgH+AgIB/goGAgIGAgIGAgICAgIF/f4GAgICAgH9/foN7gH9/gX9/f3+AgIGAgYGBfX1/g4KAf4B1gH6Af4GAgYCAgn+AgX6AgYCBf4GAgH9/gIB+foB/goB/gX+BfoF/f4B/gn1/gICBgICBgICAgH+Af3+AgICBf4CAgIF/f3+BgYB9gIKAgICBgIJ/g4B8f4B+goCAgIB/f3+AgICBgH+AgIOAgYKAf4CAgYCAgIGAfn+AgICAgICBfX+AfX+AgH+BgH+Af4CBgIKAgoCCgYB+f4CAf4CAgH+BgoKAgIB+f4B/gH6AgYCAgX+Af4F6gIGAgICAgICBgH5/foB/gH9/f4CCgIGAgICAf4B/f35+fYKBeXyCgn5+f36Df4CCgYB9gYF7f4CAgIF+gICAf4GAgYCBhISEf4CCf36DgX59gYCAgH+AgICAf4CBf4B/gYB/goGFgoB/gIGBgH9/f3+AgICBgXyDgYCAgH9/gH+BgICBgHx/gX5/gIKBf4CDfn6AgoJ5gYGBf399goGAgn+AgYF/f4CAfH6EfIF7gH+AfoB/gH+AgYGAgYGAf3+Agn2AgoCAf39/gH+BfoCBfoCBgH9/gIF+gH+BgH9/gICBf3+AgIGAgICBgH+Ag4B8gX6Bf3+Bf4GAfIF/gH9/fH6Cf3+BgYF/gIGAgIF/fYKAf4CHgX2Bf3+CgoGBfn9/gX+BhH5/gH6AgYGBgICAgYF/gICAgICAgH6BgIF/goGAf4KAgIF/gH9/gH+AgH+BgH5+gICAfIKAgH+Bf36BgH+AgICAgIKDf4CBf4CAfYR/gYB/goF/gX+AfYGAgn+AgYCBgH5/gYJ+gICAgIGBgH+Af4KCgICBgoB/gICBgX+BgIGAgn6AgICAgYGBf4CBgH+Af4GAf4CAf4GAgIGAgIGAgIB+gIGBf4CAf3+AgX9/gX9/gICBgIKBfoCAfoGBg4B/gYKBf4F/gIKBgYF/goSAgIB/gICBgYCCgX9/goB/f3+BgICAgX98f4CAf4CAgICBgn+AgX+Af4CAf4B/gH+Bf4B+gIJ/hYB6gYF+f3+BgH+Bf4N/gYCAfn9/gIB/f4CAf4B/gYCAgYGAgYF/gICAgYGAgH+AgX+BgX98gICAgX+AgICAf36Cf4CBf4CAgH9+fIWEgX9/foCEgoB9foF/gH+AgIB/gIKDgH6CgYF/foGDgYGAg4GBgYGCgICAgH+AjW97f4B/gYGCgICAgH1/gYGCgH5+gH+AgYCAf4GBgYGBf4CAioGJgH+Bf4F/f3+BgYN+c4VxgICBf4GBgX+BgYCBfYGAeYGDg3yBgYGBgH6BfoCBgYF/gIB/gIB/gICCgYF+gICAg4KAf36AgYCAgH+Agn+Af3+Bf4KAgIF+f4CAf39/fn9/f4CAgICAgYKAfoCAgICAgYCAgX5+gYCDgH18gH+BgYGAgH+BgH5+fYKAgIB+gn+AgH99gICBgICAfoCBgYCAgH+AgYB/gIGAgIGBgYCAgoCBf4F/gYGAgH9/gH5/foGAe4KEf4GAgICBgYKAg4KCgH+AgYCCf36DgIF+f4CBe4J9gYCBgYB+f4J/f4CAg4KHf3+Bf4F/f39/f4CCgYGBgYGAgIGBgX6BgIB+f4CBgYR7foCBgICCf4CBfn+BfYGAgH+Bf4KDf4CAeYWIgICAf4CAgX+Ag4F+fYOBgYF/gH6CgIGAgH6BgH9/foKCf3+AgIGAgICBgX5/f4GCgYGBf3+BgH+AgICAgIJ+gYCAgoKAgYB/goCCgX+Af4GAgICAgYCAgIKAgoKCf4CAf4GBf4CAf4B/f4CAgIGAf4F/gIKAgH+BgYB/gH99gYF/gH9/gIF/gYCAgH9/gYB/gX+AhX1/gIF/gH9/gIKBgICBf4CAf4CAgn+AgIKAgH9/gYCCgH9/gIGAf4CEgIB/f4CAf4GBf4CAgIB/gH6CgoF/fn2DgoCCf3+AgICBgYB/f4CAgX+BgYCAgYCBgoCAgYKGgIB/gICAgn58gIKCfX58f4CAgH+AgX+AgX+AgYF+gIOAgoCBgICAgICBgYGAgIGAgYCAf4CCgH9/goB/f4F/goGAgIeDfoCBgIGBf4CAgIGBhXt8f4B/gYKAgYCAgIGBgIKEgYF/gYCAfX+CfoGBe3yGgYGAgYCAgoCAf3+CfoCBgH6AgoB/f4CBgnx/fX+CgIGAgIB/goF/f4B/f36BgIB/gICBf31/f4F9gYCAgYCAgYJ/f3x9gIKAf4B/g4B/gYGAf3+BgIB8gYKBf39/f3+Af4F/gX6BgoSAfoJ/f4CAfYB8gIKBgICAg32BfoKAfoGAgYGAf4CAf4F/fH6FgICAf4B/gH6Bf4GBgIB/gIGAgX+BgYJ/gX2CgH+BgICBfn+AgYKAgIB/gYB/gH6DgH6BgH+AgICAf4GAgH+AfYCBf39/gH99f4CBgn+BgX5+f39/gICAf4GAgH9/gH+BgYKAf4GCg4GAgn+AgH+BfYV8gYCBfnyCf3+AgH+AgICAfoCAgICBf3+AgX6Af4CAgIB/g4CCf31/fn9+gIGBf4GAgoOCf39/f36BgIB/gYGAfoB9f4ODfn5/gn9+gICBgX2Af4GBgICAf36AgIGCgICAgYCDf4CBgYCBgICCgX+AgoF/f4CAgH2Af4CAgICAgICBf4GBgYB8f4F/gIB+gYF9gIF/f4CAgICAgX+AgIKAgICAf4F/f3+AgYB/f3+AgYCBf4GAgYF/gH+BgX2AgoGCgIOAf4GBf4KBgYCBf4GAgIB/fn9/gX5/f36Cf4CAgoF/goCAgH+BgYGAgH6AgIB/gH2Bfn6Bf4CAfYKCdoOKg4GBf4B/gYCAgICBgH+AfoB/gX9/gICBgYF/goB/f4CBgoCAgHt+gHt+gYGAgYCBgoKAgIGBf3+Cf39/gICBgH5/f4CBgICAgYB/gICAgICAgYKAgICBgYCAgoB/gYGAfoCAf4KAgX+CgIGAgICAgIB/gH6Cf4CBf4CBgH+AgH+AgYCAgIF/gYKAf4CAf3+AfoGDgYGCf4CAgYB/gH6BgH+AgICAf4F/gYCAf3+Af4B9gH+Af4CBgIGAgYGAf39/gICBgX9/gICBgICAf4B/gIB/gIB/gH5+f3+BgYB/f4GAgH5/gX+AgYCAf4CAf36BgICAgoOAf4GDgX+Af3eHgYGBgYCAgICBgICBfoB/gX+Cf4B/f3+Af4CAgX+AgYGBgoCBgYCBgICBgIGAfYGBf39/gIF/gH9/gH+BgIGBgIGBf36BgX+BgoOAg4KAgn6DgH+AgYGAgICBgHuBgIF/gYB/gIB/gIB/gIB/gIF/gH6AgYGBf3+BgYCBf4N/foGAgIGBgYF/gIGCf4GBgYCAgH+AgH+Af3+BgICBgICAgoCCgH5/gH+AgH+Bf4CAgYCAf3+AgoB/eoh0g4GAf4KAgIF+gIGAgYCAd4CFgoJ7g4BjgX5/fX+AgIJ/g4CAgoCCgIGBf4GAgH9/f4GAgICBf3+BgX+AfYCBfn+AgH6BgH+AgIGAf4GAgIKAgYCBf4CAgICAgX+BgX1+gH+AgICAf4B/f4B+g4F+gICAgIF/gYCBgIGBf3+Af4GAfoCAf3+AgYCAgH+Bfn9/gYF/gH+AgIB/f31/f359gYB/gIB+gn+BgH+BgoGAgIB/f4GAgYCBgoGAgYGBf39/f4CAgYCCgX+DgYCAfYF7fYGBgICBgYGBgH6CgYGBf4CAgH6Agn+BgIGBfoCCgoGCf4CBh4SCgX58foCEgIGEgX97hIJ4f4GAfoGAf4F/gICAgICAgYOEfoCCfX+AfIGDgIJ/gIGAgIGBgn+BgIGAgIGAc4B+gYCAf4CBf4B+f4CAf3+Bg4F8f4CAgIGBf4CCf4GAgX2Bf39/gICBf4KCgICBgYV3gIGBf35/f4B/gH+BfX5/f4CAfH6EhIV6gYCBf4GBgX+Ag3+AgoB/foF+gH5/gICBf4B8gICAgICAfoKBgIB/g397foCCfoF9goGAgYKAgH+Bf39/gIB/gYF+gn6BfoF/fYF/eoF+goB/fX2AgYGBf3+BgICBgYCBgIKBfYGEgXyCf4F/gYGBf4GBfYGAgYGCgoF/gIKCgH6BgIR/gIGBf4GBf36AgH+BgH+Bf4F/gIGBgYCAgIGAgIF/gH5+foOAfoOAgYGDfn2BgYCBgX+Bf3+CgICAfoKAgIOAgH+BgIB+gYGAfYCAgH6DgYGAgX6AgIOAgIF/gX+Af3+AfoGCf4B/f4B/f4CAgH9/gICBgH+Cf4B/goCAgICAg4CBgX9/gICAgIF/goCAgX+AgoB+gX9/gYCAgIGAgX99f4KBgH+AgX+AfoGAgH+Bg3+BgoKBfYGAgH+AgYCAgIJ/gH+AgX9/gICAg32CgH+BfYCBgYB/gH9+gYKAgYB+gIB/gYB/gIGAgH6Bf3+Agn+BgH+BgH+AhIJ5gIGAgICAf4CAgICBgYCAgIB/gH+AgX9/gH+Bf3+BgICBgoCAf3+AgYGAfn5+gn6BgYB/f4CBgICBgYGAgYCCgoB/gIGAf4GBgYB/g39/gICCgoF3gIF/gIGBgIB/f4CCgH+EgIF/gYCAgYCAfoV7gYF/fn9/foCAfoGCgYGAf4GBf4KBgH5/gIKBf4CDf39/foOBgYGBgIGBgYCAj3+JgX+AgH5/f4F/gIGBkX6QgH+AfoF+goCAf4F/f4GBeYF+gIB9gX6Af4CAf4CAgYF/gYCBgICAfYB/gIJ+gICBgoJ/gH2AgH99foCAgn+BgYGBfIJ/gYB9gH+AgIGAgH5/gYGAfX+Af39/gIGAgIB/gYCAf39/f4GDg312f3+Af4CCfoGBgoGCf4GBf3+AgH+Af4F/gYJ/f4GBgH5/f4CAgX+BgX+BgIJ/gIB/gYGAgH+AgICBgH+AgYCBgIB+gIJ/e4WBgIGAgICCgYCAfYF8gH+AgICBfn2BgIGAgX+Ae4N8gIB/gYB+goF/gICDfn6BfYCAgIB+fn99gYB+gICBgH+AgYB/gH6AgIB/f3+AgYKAgYGAgH9/gYB/fYCBfoKAgH5/f4GCgIB/fIODgICAgH+AgIB9g4B+fYOBgICBgIGBgIKCgYCCf4CBfoGBgH6AgYGBf4GAgH+AgYCBf4CBgIGAf4CAf4F+gIGBfoGAgICAgYGAgICBgIGAgYCAgICBf4GAfoCAgoB/gYGBgYB/gX+AgYGAf4CAgH9/gYCAfIV8gYCAgYCBgH5/gICBf3+BgIGAf4CBfoCBfoF/gIGAg4J/gIB9gIGBgICAf4B/foF/gYGBgIF/gIGAf3+BgICBgIGBf4CAf36Ef4GBgYCCf4CBf4GCgH+AgYCBgH5/gH2FgH9/gYCBgH5+goGAgX9/gYGAgYB/gYGAf3+AgYCJgYCBgH6AgX57gICAfH95gYCBgICBgX+AgH55g399gYGCgH+BgoCAgYCAgn+DgICAgIB/foKCgICAgYB+gYCAgYCAgYKBf4B/f4CBf4GAgH+AgX2BgIGAf4OAgYKBgH9/gYCDgICBgYB/f4CAgoGBf32Ff4J+gH6CgIGAfYCBgX6Bf4F/gH+BgYKBgYCAgYB/gYCAf4CAgYGBf4CBgICCgH99goKAf3x9f4R+gYGAf4F/gYCAf32AgH+BgIF/gYCBgIB/gIB/f39+goF/f4B/f4CAfoB9gX2Bgn+AgIB/gYCAfoN5f4GAgH+Agn6BfoB9gIGBfYCCf4GAfH+Df32Ff4CAgH6Agn+CgIF/gIGBgICAgYF/foF/gn6AgYCBgICBgYGBg4F/gYGBgoF+fn6FgIB/gICBgIN9gH+AgYB/foF+gIGBgn17gICBf3+Af359gYGBf4CBgIB+gX18gX5/gIGCf3+AgoGBgIGAfoCBgIGAgIF/fIGAgH2AgICAf4CBgIGAgn6BgICCgn6Bf3+BgYGCf4KAgYB/f36DgX9+gICBgIKAgYCAgH+AgICCgICBf4B+g4KBf4GCgICBfn6BgICBgH9/gICAgX+BgX+AgIJ+foGCf36AgH+AgICAgH+Bg4GAfoGAgIGBf4F/gIGAfoGDgH9/gn9+gYGBfoCBg4B/gICAfoGDgIGAgIGCgX9/gX6Bf3+Bf4GAgICAgYGCgICBgYCBgIGAgIB/hYR/hICCf4OAgYF/f3+AgH+AgYCAgIF+f4GDgoB+f39/f4GAgYKBgYKAgICAf3+AgX9+gH9/fn6Afn+BgoF+gX+Ae4J/goKAgIF+gYKAgYCCgIF/gH9/f4J/gICBf4KBgX98gICAgYF+gIKCgX2Af4GAfoGBgoF/gX9/e4KBgICBgIJ/gICBgX2BgYCBfn9/gH+AfoCBgX+Bf4B/gICAf4CBf4GAgX+Af39/f4CDf4OAgH9/fn99gIGAgH+AgIB/goGAf4GAgICAgYB/gIKBf3+AgIB/gX56gH+AgYGBgIKAgX9/gIB9f4GAfoCAgYGAgICBf359gX5/gIF/fn+BfoB+gYCBgH+BgIGAf39/f3+BgIGBgYGBgIGBgX1+gYCAgYCAgX+Afn9/gH+BgH6Bf4B+f4GAgIGAgYF/fX+BgICAgX9/gH9/gX9/gYB/gH+AfoGBg3+Bfn+Af4B/f35/f36AgIGBgICCf4GAgIGBgIGBf3+Af3+CgH6Bf3+AgH9/gH+BgIGAf31+gn+Cg3+Df4V/gX2CgoCAgoCAgn9/g36CfoCAfoCBf3+CgH+Bf36AgH9/f4CAfn+AgH9/gH+AgIGAgIKBf4CAf4CAf4GBgIB/gX6BgH+AgICBf4GAgICAgX+BgH9/gICAgH+BgIGAgICAgICBgH+AgIGAdod3gICBgH97fYJ2foGBgYGBfYKCg4B9d4CegIGBf4GAgYN/gYl1gX5+gICAgYJ/gH2AgYGAf4GAgH+Af4CAf4F/f4GAgX1/gIGAgX+AgH6AgICBgIB/f4GAgICAgIB/f3x+gYF/gIF/f4GAgYCAgX6FgYF+goGAf3+Afn5/f36Af36AgoCAgIGAgH+BgIGAgICAgICAgICBgH+Bg4CAgYB/f3+CgX58gH+AgYGBgoCAgIF/gH6Af3+Af4CAf4CAfoB/f4CBgn+AgYCAgIKBgICEgIGAf4CBgoGAf36Af4B/gYKAfn6Bf4F/gIB/f4KBgH+AgX+AgYGBgn5+f3+DgICDgoF3hYF1gICCgIJ/gYCAgX6AgIGAgIGDf4KCfYF/foGDgIJ/goB/f39/f4CAgICAgH+BeYJ8f4CAfYB9f4F/foB/f3+Bgn99f4GAgIB+f4GAgIOCgH1/f3+AgIGBfoKDfn2CgX19gYCBf4CAgIKBgH+Bfn5+foCAgIGCgoCAgX+AfoJ+gIGBgn9/g3+AfoB+gYCCgX99f35/gH6AgIGBf4CAgYCBgoB+f4B/gH9+gYKCgH+AgYGAf4CBf4CBgn5+gX2Af39/gYCBfoF9gYB9goKCgYCBgIJ/gYF/gICAgYGCfoCDfYGEf3+CgoKCgYB/f4GBfn+BgX+Df4GBgoB/gIN+f4CAf4B/f4CAgICAgoB/gIN/gYGAgX9/f4CAf4CBgIB8gIJ+f4N9gICCf36BgICCgX+AgICCgYGAf4KAfIN9gYB/gYB9gH9/foJ+gYGBgYGBgICBgYF/f4CBgICAgH2AgIKCgIGBgoCAgYCBgIGBf3+Af4GCgYCBgIGAgYGAgX+BfoCAgH+BgH+AgX9/gIF/goCAf4CBgX+AgYCAgYB/gH+BgYGAgIGAgIB/gICBfn2EgYGAfn9/gIF+gYGAgYOBf4CBf4CBgICChX2BgYGAeoCEgICAf398goB+foB+gX+BgoB/gX5/gH6AgYGAgICBgX9+f4GAfoB9gYB+f4CBf3+AgICAf4CBf4CBgH+AgoCAfYGBgoCAgICAgIB/gICBgICBgICBgIGCgIGDgICCgYCCf4CAfn6Af4GBgYGAf4GDgHyAgn9/gICEhH9zfoGBgYB/gIGAf4GBfYF/gIB/f3+Af4CAfop/foKAfoGBf4CAdoyGf4CAgICBf4GAf36AgICBf3yDf36BgIKEgYGDf3+BgYGBfIF7f4CAfYCAf4GBg4GAh4GFgX+Af4F/hH9/gH9/foKAfYKBgIB8gX2AgH6Bf4GBf4B/f4B/gIB9gIB/goN6gYF/g4F/gH6BgH99gICAgX5/gX6Af39/gYB7gIGAf4CCfn1+gH+CfoCAgYGBgH9/gH9/g32Cf4KDf36Dg391gH+Bf4GBf4B/hICDfoGCf4B/gX+CgICBgIF+gH9/gICAgX6BgIGBgX+AfoJ/goGAgICAgYCAgIF/gIGAgX9/gH9/f4J/gIN9f4GBf4CDgIGAf4B/gH+Bf4B/gHyBgYCBgIKAfYF/f4CAgIF/gIGAfoCAgYCAf4CCf4GAgX6Afn6Af4CCf4GAf4KBgIGCf4B/foCDf4R/fn+BgYGBgH+BfYGAgn+Bfn+Af3+Cf4GBf4KBgYGAfoCBgX9/gIF+gIJ9gIKAfoF/gIGCf36Dgn+AgIGAgYCAgIKBgICAgH+Bf4GBgYODgYCAf4GBgYGAgnyEgX+BgICCgn5+gIB/gYGCgYCCgYCAgYCAf4R/gYCBf3+AgoB/foCAgX+BgIB/f3+Bf39/e4Z8gYGBgIB/gIB+gIGAgIF+gIF/gYCBgYCAgYCAgX+AfYKCgH97f4GBgYKBf4CBfn9+f4B+gIGBgYKBf39/f4CCf4B/f3+BgX6EgoCAgYCBgYGEgIGCgICAgX+BgoGBgXyDf4GAgH+Ag3+Ag4F/gIGBgICAgYGAgoCAgX2CgH+DgoB+gIGAfoWCgoOAen53gX9/f4F/f4CBgYB5h316goOAgX+CgoB/gYB/goGAgICBgX6Bf4KEgX+BgX9+f4GAgIGBg4OAgICAf4B/gH+BgICAfoGBgIB/gYGAgIB/f4GAfoCCgICBf4CCfYJ/gICFgoCEf4B/gn+Af4CBgICBgYCCfn5+gH+AgICAgn9/goCCf4F/f4CBgYGBgX+Afn6Bf397gICCf35/fYN+f3+AgIGAgYCAfX+CgYGAgX+AfYCAgn+Af4CBf36AgIGAf3+AfIB+gX5/gH2CgoKBf4GAgICBgIN8gIGBgIGAgX+Bf4CAgH9/gIGAf35+f4KBf4GDgYCAf4B/gICAf39/f4B/gYB/gYCAf4N/gn1+f4CBf4CBf4CAg4GAf4CAhIF+gH6Cf39/gYKBfoJ+f4B/gICAgIN5gICBgX59gX9/gYCBf39+foB/gIF/gYGAgX99gIKBgYGBf4CBgICAgX5+gX+Agn2DgYGBfoGEf3+BgH+Bf4B/gH6CgIGAf4GAgX1/f36CgICAfnx+gX+AgYCDgoKAgIB+gYGBgIB/f35/gIB/f3+Bf4F9gYB/fIGBgYGCf3+AgIB/foCBgX+Efn+BgIGBgIJ9gYGBf4CBgICAf4OCgICBgYR/f3+AgIGAgH+AgYCBgICCgIGBg4CCgH+CgYF/goB9gIF/gICBfn5/gX9/f4CBgICAf4GBgX+Af4F/f3+AgYKAf4F/gX9/gX6AgIZ+gH1+gX6Bf4KAfn+BgH9/gIGBgYGAgICBgoB/f36BfoB+goB/gYB/gX+AgYGBgn9/gYCBfn99foKAgIGBgH9+f4KAgYCAgICAgIGBgX+Af4CBgX+Af4J/f4GAgIKBg4B8f4CAgoGBgn+Bf36CgIB+gH+BgYGBgIGAgoN/fn9/gH+Af3+BgYCBgIB/gICAgICAfn+AgIGBgICCgH+AgIGBgYGAgH9/f35/g4CAfYGCgYCAgH1/gYCAgH+AgIN/f4CAgX6AgX+Ag4B/gYGBf4CBgX+Bg4B8goCBgYGAgICAf3+Afn9+gX+Af4GAgH+AgH+BgIB5f32Bf4CBgIGAgIJ/f4CBgYCBgX9/fn1/gIB/gX9/gIF/f3+BgYGDf4CAgX+AgX+AgH5+gH6AgYCBf4GCgH6AgIGAgoCBgIGCf39/gYKAgICAf4GAgX+AgIGBfoF/gHqDf36Afn5/gH+AfoCBgYCCgX+BgICBgYCAf4CBf3+Af3+Af4B/gICAf3+Af4GBf4B9fn5+g4B/gn6Df4GBgIGAf4GBgX+EhX+BhX6AgH6AgH9/gIB/gIF/f4GBgIF/gICBgH+Bf3+Bf4B/foKCgH6AgH+Bf4B/gH+BgICBgX+CgIGAf4CAgX+AgH6Af4GAgYCBf3+CgH+Bf4CAgICAgICAf3+BgIOAiHmMgYF/f4F9fIJ1gIOAgYCAg4F9f4B+fICMfoCBfYCAfoCCiZVvgn9/goGBfoKBf3+Bgn+Bf4CAgn+Bgn6Cf4F/f4CAf39/gn+Af4GBgIGAgYB/f4GBgICAf4GBgYCBf3x/gX99gICAgIGAf36Bf4GBgn+AgYJ/gH+AgIGCgICAgIGBf4CBgICBf4B/gH+AgICAgICAf3+BgH9/g4GCgICAf36BgH58gX+BgIB/gIB/gn9/gYGBf4GAgYCBgH+Bf4CAgICAf4CCgn+AgoJ/g4KBg4KAgoCAgX+Af3+AgYGBf4CAf3+Cgn+Bf4GAfIGDgHyCf3+BgoCCgYGAf32DgoCCgH94hIF7foCAfoGAf4GAgIGAf4CAf4CCf4KCfYJ/gYCBgYJ9f4B+gYCBgIGBgX+CgIGBhX2EgICBf4F/fn9/gH6BgIGAgoB/gYCAf4GBfYCAgIGAf32AgH6AgIKCgICGf3+AfnmAgYKCfn6Cf3+BgIGAfX9/gIJ+g4CCg359f4CBfoCAgH+Ag39+g399foF/gH+Af4GBgoGEgICAf39/gIGAf4F+goB8fn+Bf4B9gYGAgICBf3+BgICAf3+AgX99gX2AgYCAfoB/g4CChIB6h4J+f3+BgH99f3+Bf4F/gHx/fH+EfoV6f3+Ag4OBgH+Bf4CAgIGCg4CBgYWCf4GBgYSAgIB/gYCBgH+AgICBgH6AgIR+gIB/gICAgX+AgICCf4B/foR8gYB/foKCfX6AgIKDgX+Bfn6AgICBf4CAf4J+gIB/gIB/gn9/goCAf3+AgIKAgX+BgIOBgICAgYCAgH+Af4CBf4CAgX9+f4F/gH5/gIGAf4SGgICAgoGAgH+BgYCAgX6AgYCAgIGAgYCAgICBgYF/gYF/gIB/f3+Ag4F9gYCAgICAgICAf4GBgoCBeoV5g4OBf4F/gIB+goB/foOAgH5/gIGAgYCAg4OCgICAf4WAgICAgH5+gYKBf39/gIGBgX6Af4GAfoCBfn+BgIGBgH6BgYF/fH+Hg4CBf3+BgH+BgICBf39/gIB/gICAgYGAfn6BgH6CgYCAgYB/f4B/gH+Afn9/gX6Ag3+Cg4GAgn+Bf4GAf36AgoCBfoCAfH+CgoGBgICBf3+Eg4FygYGAf4CAfoB/foCDfoF+gYJ9gIGAgH+BgH6BgYCBf35/foCAgIKAgIB/gIOAgIGBgH+AgIKCf32CgICAgoKDf4KBgICCgYCAdoB2gICBgIB/gIF/g4KCg3+Bf4CAf4CAgX9+gYGBfoCAeoGCfn5+gICAgICAgIB/gIF9gYCAgn9+fYGAhYV1gH+BgYCBf3+Bfn97foCBgX6Agn+AgYCAgYB3gX+Bg4CAfX98gICBfYCAf4CBgIGAgYB/gYCAf4KCfoGDf4WOf39/gICAgICCgYCDf4GAgH+AgIB/fIGDgIJ/f4KBf4CAf4GBf3+AgH5/gYJ+gIF+gH+BgYCBgICBgH+AgIJ9f4CAf4R+g4F6gIB/gIGDgoKBf4CAgn9/gHyAgYGAgIF/gH+Af4N+gX+AgX9/gIJ+f36Bf3+Cg4B+fYWAfoCBgYGAgH2AgX+BgYKAgn6Afn2AfoCCgIKAgIJ/gICAgH9/fIB+goCAfn5/gH+BgICAf4KAgH+BgH6CgYB+gX59goF8gIGBgIF/gYGCgICDf4CAgIB/gH1/gICBf4CAgX+BgX+AgYWDgICAgX+Af4CAhXuFgoGAf4GAhIB+gICAgn+AgICBgIGAf4CAgIF9goCBgICBgH+AgYB/f39+gICCgICAgIGBf3+Agn+CgX+Cf39+gX+BgH+BgIB+gIB/gH+Af4F/f4GAfoCBf395gH9/gIGBgIF/f39+gYGAgH+AgIKCgX+AgIGBgYCBgYGAgH6FgIF/gH6AgH2Cf4KBf3+AgYCBgoB/gX2DgYCBgH9/hIB7hYF+gIGBgICBgX9/gIGAgIGAgICBgH+BgH9/fIOCgYB/hIGDf3+Af3+CgICAgIF4int6goOCgYCCgn9/gIF/gYGBgICAgoF/f4GDgIF/hIB+gYCAgICAhISBf4GBf4CBgYB/gX+BgH+BgIKAgIN/gYCBgIJ/gHyBgH+CgIB/foF+gYGAg4CCf4F/goCAgH9/gYCBgIF+fn99goGBf4KAgX+BgoGBgYCBgH5/gX+AgIGAgH+AfH55f39/gIGBe4N+gX9/f4B/gYGAfn+Cf4B/foCBfYJ/hIB+f4B/f3+AgoGAf3+AgoCAf36AgHuCgISDgIF/gIF/fYN8f4F9gH+Agn5/foF9gIGBgH+CfX9+fYF/gIGCf3+AgH5+gYCBgIGAgIGAgH+BgoB/gYR9gYCAgYF/gYCAgICAgYCAgYB/iIJ+gX6CgICBf39/f4R+gH9/gYB/f4J9gYCBg3t+f4CBf4GAgICBgYCBgH+Bf3+Ag4J/gX+AgYKCfn+BgIGAgH9+gIGBhXuEgX+Ag4KAf3+AgIF/gYGBfYGAgH6CgICBg3yBfoGBgoKAgYB7gYCAgICDgICAf4GBg4OAgICBfoB/f4CAgYF/gH98gYB+fYCDfoCAf3+BgICBgIF/hH2EgYB/gX+AgIF8f4CAgH6BgH+AgIJ/gICCgIB/f4CCgH+Bf4CAgYCAgYCDgYGAfYGBgH+Cf4CCgX9+foCAf4GDgYGAf4GAgYB/gn6AgX9+foGAgICBgX+Cf4R+gICAgoB+gYCBgYODgXt9gHt+gIGAgICBgIGBf4B+gYF/fn+BhICCfn5/f4GAgoGBgoCAf3+BgH+AgH5+gICBgIF9fYGCg4F/gIB/e4J/gIGAgIOAgYCAgYCBgICAgH+AfoN9gIGAf4KAg4B8gYCBgoCAgH9/gYCCfoGAf4CBgYGAgYF/hIR+gIB/f4CAf39/gn+DgICBf39/f3+AgICAgYGBf4B/gYF/gH+Bf4F/f4GBgH6BgYCAfIWAf4GAfn6AgH9/f4GBf4KAgYCAgIGAgIF/hH+AgH9/gH9/gIGAgYF+goCAf3+CgoGDgX+Bf398gICAgIF/gYB+gICAfX55gH9/gIKBf4CBf4J9gIGBf4F/gIGAfX9/f4CBgX+BgICAgYF/gX6BgYCAgX9+f4F+f39/f4CAgX+Af4J/foCBgH+AgYB+fn6BgYGBgIKDgIB/gX+AgICAgYB/gX+BfXx/f32Af3+BfoCBf3+AgYCCf4CBf4CAf3+CgICAfn+AgH+BgICBf3+AgH+CgYCAgYB+f398hn5+g36DgoCCgIGCgYB/g4B+hIGAhYKAf3+AgH+BgIGAgH+BgH5/gX+BgH+AgIB/f36AgICCgH+AgIGAgIF/gYCBgIGAgICBgICAgH+AgYCAf4B/gIGBgX6BgYCAf32Bf3+AgX9/gH+BgIF/f3+AgoCBhnyHgYKAg4B+hICOgYF+goGAfoCBgn59gn+BgYGBfoGBf36CeXiLgYB+f4CAgYJ/gX1/fn+Af4F/f3+Af4B/f4J/f4CDgYF+gICBgYCAgH6Bf39/gYCBgIGAf3+AgH9+gH6BhH97gICAgX+AgX+BfoGDgoGAg4CBgX6Bf36AgH+AgH+BgH9/gH+AgICCgICAgIB/gIB/gIGBgH+AhISCgH9/gH+BgICCgH+BgICBf39+gIB/gIGAgIB/gICAgYGAfn9+foCBg36BgX+BgYGAg4V6gIB+gYCAgX6Ag3+Bf4B+gIF+goCAgYCBgICAfIOFg3aEgX+Bg4J/gYOAfX+EgYGAgX57g4J/gICAfoF/gICAgYCAfoGCf4GDfn+De4F/gIB/gIB+gIF9f4B/f4B/gH6Af3+Ag3+BgIB/f4B/foF/fYB/gIGBgn+AfoB/gYB+fYB/f4GAgH2BgH+BgYGBgIODf36AfnSGgYN/f3+Bf36Cf4CAfn9/f4GAgn+BhXl+gX9+f4B/gIGAgXx9gX59fYB7gH2Bf4CAgIGDf4CAgIKBf4CAgX+Bg4B+foKAf4B+gX58gIGAgYF/fX6AgH9/gn9+gX6Bg36CgYKAgIGAg4B9g4KAgIJ/gIB+gYCAgICAgYCBe4CFgYF8fn5+g4KBgIGBgoCBgX+Bg4CEfoN+gn+CfoCAgIGBf4F/gIB/gIGAgX2AgoF+gYCAgIJ+gIGAgIGBf4B+fYV2gYB/e4R/f32BgYGDgH6BgX2Af4B/gYGBf4R/gH9/gX9+gX+AhX+CgYF/goGDgn+BgICBgIGAf4GAf3+Af3+AgYCAgYCAf3+BgYKAgX+AgIWIgICBgn9+gYF/gn+Bf4B+gICBf3+AgoJ8gICAg3+Af39/gH+Af4GBg4B+gIGAgX+AgIGAf4F/gIB/gYJ/gYGCfoF/gIB/gYCBgIOBgICAgIGAgX6CgoR/goCCgoN+gIB/fn1/gX9/foF+gIF+gn9+goCAgICCgYCAf36BgH59f4CBfn+Fg4F/f4CAf4CAgIB/gYGBgICAgX+AgYCAf36BgH6Af4GBf39+gYGAgIGBfoCAgoCBhX+EgX9/gH6AgYB/goCBgYCAgX+AfICIgICBgIKBgX+Afn6BgIGAgYF/f4KAgYCCf4B/gIOBf4CBgIGBgnmCfX+BfoGBfn+AgICBgICAgIGBgIF/gH2BgYCBgH6Df36Af36CgYCAfn+AgYCAe31/gIB/fX9/f4KAhIKCh3uAgICBf4KBgn59f4F/f4GBeYKCgXyBgIOBf4B/gICBfoCAf4B/goB9f4F/gH6FgIGBg4J/gH2AgX99fH+CgH+BgH1+f4CAg4J8goCBgH+Af4B/gIB/fn+CgYB/f35/gYCAgIGAfoCAfX2CfYKJf35/goF8gIF/g4CCfYGCgIB/f4GCgIKBgIJ/gX9/gICAgIGBgIGAgX6BgYJ7gYB/gICAgH+CgYB/gIGAf4V5gIGBgIKAgoB+gICCgYSHgIGAf4F+f32BgH5+gIN+goCBf4GBgIKBf4CBgH9+gX+BgHt+gICBgoB/fIR+gH+Af3+AgH6AgIGAgIGCgYCAfn2AfH+CfoZ+gH+Bf4B/gH+BfIF/gH+AgIB/f32CgICAfYR9f4CAf4GAgX9+gIB+goB+gYJ/foF/gICCfX+DgIB/f4CAgH+BgIKCgYF/gIB/f4CAgIaBgH+Af4GBgYCBhn2BgX6AgICBg4B9gYCAgYKBgX2Bf3+BgYF/f4N9gYB/gIB/gIB/f39/f4F/gH+BgH+Bf35/gnyEgYGCfn5/f4GAgIGAgIF/gIJ/f3+CgH+Bf4GAgX+Af4GBfoB7gIKAgoJ/fn+Afn5+foCAgYCBgICCf4CAfYCBgH9/gYCAgX2EgYF+gYCCgnyDgoGBgH+Bgn6Agn+Ag32Df3+AgX6Ag4R9hICBgH+AfoCAgYB/gX+AgICCgIGAgIF/f4CBfYCDgoOAhn+GgX+Bf4F/gICAfYJ2e31/hIKCgH+Cg4B9goF+gIGCgICBgn2AgIGCgICAg4F9f4B/gYCAgYF/f4F/foKAf4CAgYCBfoODf4B+f4GBgICAfoN9f3x+gX6EgYCAfoF/foB9goCCgIN/gX+AgYGAgn+BfoF+gIB/gX+Af4KBg4CAf4CAgICAgICBgX9/fn+AgYCBfXx7gIF/gH+AeYF+f4CBgIGBf3+AfoGDgYCAgYB/gYCAg4B7f39/f35+gn+BgH+Bg4GBgX5+gHyBgIaGgIF/gICBfIF5f4J+f4F/g4B/gYB/gH+BgICAf36AgISAgIB/gIGBfn9/gIGAgH99gICAgIGBg4CAgIN7gn6AgIGAgICAgIGBgYKAf4CAhoJ/gX+AgH9/fX+Bf4N/f4B/gn+AfYF+gH+Agnp8gYGBgH+Bf4B/f4GAf4CAgIF/goR/gICAf4CCgICBgX+AgH9+f4GAhH+DgoGAgoGAgIB/gH+BgIB/gH+Cgn+BgIKAgXt/foF/gICBgISCgoCBgYGAg4J/gIB+g4KAgYB/fH9/gIGBgYCAgYR6gYCBfICDf4GBf3+AgICBfn9/g3+Ff3+BgYCAgoN+f4CBf32Bf4CBf4B/f3+EgICBfoCBgIN/gIB/gIGAgH6Cf39/fn+Cf4CCgYB/gn1/gH9/f4GDf35/gIB/f4F/gH6BfoCAgX+AgICAgYCBgoB/gIJ/f4J9foB9gIGAgX6Af4CAgIGAgoB/gH9/gYGBgIGAfYGAgoCBfoCAfoGAgoCBgYCAgICAgH+BfoB+f4GBf4B+foGAgIB/gX+Bd4OEgX9/fYJ/f4CCg4GBf4CBgICAfYR7gH+BgYJ+g3+AgIGAg4KAgn1/gn6Bfn9/f4CBgYKDfoCBg4F/fn+AgICAfoCAf3+BgICAf4B/gYCBfYGAf4KBgIB/f4GBfn6Af4B/gIB/f4CBhYJ/eoR+gX9/gH6AgYB9gH5/gYF/f39/f4CBgX+AgYGBf35/gH+Af4CBgH+Af4GAgXyEgYODf4CAfn9+gYJ/gIGAgICBgIGAfnx9gX+Df4F/f4B/fYF8foGAf4CBgX+BfoB+gYB/fn9/gYCAgH+AgYCBgIGAgn5+gX+Afn9/gICAgH9+f4GAgH+BgIGAgYCAgIGCgYCAgYKBgIGAgIGAgIB/gYCAhICAfoB+f35/foB/f39/f4GBfn+BgX6DgIGAgYGCf4GBf3+Bf36Af3+BgICAf3+AgX+AgIB9gIB+hIF8goCCf4GCgIGAf4CBhIF+gICBgIN/gX6AgYB/f3+BgIB/gIF/gYGBf4GCf3+BfoGBgH9/gIB/gICAgIGAf4GAf3+AgICAgYCAgIGAgICAgICBgICAgIGBf4CAfoCBfn6BfoGBgIF/f4CBf4F/goCAhoCBgX+BhYN5goCIgYJ+gX5/fX+Dgn1+goGDfoGBfn+Bf4B/fHOMgX6Bf4CAf4KAf3+BfoCAgICAgYCAgICAf4CAfoCEfn6DgYJ/f3+Af4GAgYGBgICAf4B/gYCAgYCBfoCDg314f4CAgIB/gYCCfoGEgoGAgoKBgICCgICBf4CAf3+Af4CBgYGAgYGAgICAgH+BgH+Bf39/gIGAgYGBgIB/fn+Bf4CCgn6Bf4CBgICAgH9/gIF/gIGAgH+BgH+Bf4B+foGAgYCAhIF/gYCBf41vgYCAhIGBgn+BgoCBf4CBgH+Ag4CCgnyAf39/fIKNhXWMf4CBgYCAf4SCfYGBgIF9gXyAhIGJfn+CfYGBgYF/f4B/f3+AgYKCgH+Bf4F/gX6BgYF/f4F9gYCAgICBgX+AgIKAgX+Ef4GBfoB/foB/fX6Bg4SCgn9/gH+Af39/fIGBgYGAgX6Bf3+AgIGBgYWBgICDfX6Jh4d6f36Afn5/gICBgH+AgYJ/gX98i3p5gIF/foCAgICBgX19f4B9fn6EgYCAgIJ/goCAgIB/gH9/gYGBgIGAg4F/fYJ/foB+hH5+gH+Af4CCfoGBgYCBgYGBgYCAgX6AgICAf3+BgoN9gH5/f3+Bgn19gICAgICAfn+BfH+Hf4F/gX2Afn58gICAgICBgX6Eg32DfYJ8f3+AgIGCgX+AgH+BgH+BgICBf31/gYN/gYF/foJ4gICAgIGCgIB/fIN4goB+foGAfIGBgIGCgX2Bf32AgICBgX+Bf4V9gIGAf35/f4CAgn6Df4CBf4J/gH9/foV/gIGAgH+Af4F+gICDgIGBgYB/gICBgH+AgICCg4CBgIGCgoF9gIB+gH+Af3+Af4GBgX9/gYR9gICBgn+CgH+AgYF/fn+AfHmCgH+AgICAgX+AgICAgX+AgYCCfoSDgIB/gX9+gIGBgICCgYCAf4CAgn+Bf4J/gYCAg4J/gICAf32CgIF/foF+gH+AgH9+f4CAgIB/f4CBgH6AgH18gH9/f4CFg4KBfn+CgYCBgYCBgH+AgH+Af4B/gYGBgH9/gX+CgX9/gYCAgIGAgX+Af39+goB+hH2DgYKAg39/f4B/gYB/f4ODfoF/inyCgYCAf4KBfoGCgHmHfoCBgIGAf3+AfoCCgIGAf4GAgIB/gH+Af3+BgH6BfX9/f4GCgYB/f4B+f4OAgICBgH6AgISAgX98gH+Cfn9/gIR/fnyBgn6Bf4CAgICCf39+gYGAgIJ+jWmCf4F/gIB/f397gH+AfoGBf36AgHuDfoF+gH+BgIGAfYB/gYCBgYF9fIGBgH2Gf3+AgYCBgH+CgX5/foCBgoJ/gHx/gIKBgoN9gX+AgX+AgIF8f4CCgoGDf4CAgYGBgYCCgX5/gIGCf4GBfoCCfn5+hoB+gX+Cfn2Bd4mAf4CBgX+AgIKAf4KBgYGBgH+AgYCAgICAf3t/gYB8gIF+gICAgYCEfn+AgH6BgIV3f4GBgYB+gX9/gIF/f4CCgYKDf4GBgX2Bf32DgIB/g4KBgYB/f4J/foB+f4B/f4CAgX+CgH+AgYCBfoV7gH+Bfn6CgH2Bf4CAgYF/gYB+fXqAf4CCe458f4F/gYCBgIF+f4B/gICBfYCAgIKBgICBfIZ+gYCBfn+CgYB+f35+gH+Af4OCfoJ/gYGBen6BgIGBgIKBfn9/f4N+f4CBgYB/gH+BfYV+gICAgX+AgICAhIN8hoCCgICAgYF+gYGBgIJ/gIGAgn+AgX9/gIB8gX6Bf3+Bf4CAf4CAgH+Cf4CAgH9/gYCAfn6Cf36Cfn6CgIB/f4CAgH+Af4KAfn+AfoCEgIJ/gIF/gX+DfIB/fn+Bg4CCgYF+f36AgYCAf3+Agn+BgICAgn+BgoGAf4CBf36IgoKAgH2AgH2Bg4KBf4F/g4F9gYCAgIB+f3+AgICAhIJ5gYB6f39/gIGBgoB/gYB/gICAgX6AgH9/gYB/gIGEg4GAhX+FfoF/fX+BgICCfHhoeICCg4KDhH6BgoR+foN9foKBgYGAgX19f3+BgX+AhYJ/gYF+gICAgIGBgYCAf4B/f3+AgICBfYyGf4GAf4CAf3+BgIN+gH2BgX6Af4CAfYCAgH9/gH1+g4CAgn9+gn9/goCCgH+AgYGEgYF+gYJ/gIeEgYKBgX+Af3+AgYB/gICAg4CCgn6AgH+AgYKBfHt6gX9/gIB/goCAgICCgYB+gH+AgIF/goN8f4CBf4B/f4F/f4CBgX9/gX6BfYB/foGCgYCAgIB/hoCGfn99gYCBhoB+gIF+gICAgH+Bfn2AhX2AgH9/gH+Af39/gYCBgIB/gH+AgIB/gX9+gYJ7g4F/gYF/gICCgH+AgoCBgICBhIF8gYCBgX9/f39/foGBf4B/f4CAfoGBgX+AhYB/gH+AgYGAf4B/gH9/goCBf4CBhIR/gYCBgoCDfn9/gYGAfn+BgX9/hoGBgX+AgICAf4B/f4GBf3+AfYCCgX6CgIF9gICEfYKAgYCBf4GCf4CBgn+Ag4GBf4B/f4KBgYJ/foCAgH9/f4CAfYd9foB/fHuFf3+BfoCBgH+AgICAg36EgICBgYB/gYB9f32DgH1+gYGAgIGBgoGDgX6CfoCCf3+BgIGBgICAgoB8gICAf4CCgICCf4CBg35/fYGAgX+DgYGAf4KAgX+AgH+CgX5/f4F/gIKBgX+BgIJ+gYCAfoR9fX15gIGCgn5/f3+AgX+DgIGAgIGAf3+AgH+Bf3+BgH+Af4GAfYKAgIKAgH9/gH+AgH+BgYGDgICBgYCBgYGAgYGBgIB+fYKKgICBfIl9gX9/goGAgYF/gYCBfH57f3+BgYJ/gIKBf3+AgICAhH57gn+AfYCAgICCf4GAgYB/gYCBf4CAgYCBgX+Af4CCgH+AgIGAfoF/f4GBf4KAgICBgIB/f4CAgH+Bf4CBgICAgoGAfoJ9gIGAfn2BfYF7f4F/gIGBgYCBgYGBf4GAgX+Af3+Af36AgYCBgoGAgIKBgX2EgoF+f4CAfoN+gICBf4GAgIB+gICAgn+BgICCgoCBgIB/fH97f4CAgICAgH+AfoF9gH+AgICAf4CBgIF/gH9+gX+AgH96gYCAgH9+gH+BfX5/gIKBf4CAgX9/goCAfX1/f3+Bf4CBgX+AgIB/gX+AgH+AgX+AfYJ/f4GBf3+Af4CBgIB/f4CCfoCAf3+CgICBf39/gICAgYCCgX+BgH+BgX+BgH+BgH9+gH9+gnx7gH2DgIKBf4CCgYCAg4B7gn+CgIGCgICBgH9/gIGAf3+AgX+BgYKAgIGAgICAgH+Bf4CAgX9/f4CBgH+BgX+Bgn+AgYCAgH+CgH+BgIGBgIB/gYCBgH+BgYCBgH+Af4CAgIGAf4GAgX+Af4F+gn+Ah4KAgYB/gYV3goGBgoF+gYCBen2EgYGAgoGBgYF/foCAgH+Af32Eg4F/gYGAgoCAgX6Bf3+AgYGAgX+Bf4CAf4J/fn+EgYCBgoCAgIGBgICBgICAgIGBgX+BgIGBf359e4GCg3t3gYB/f4CAgoKCgIGEg4CAg4OBgn+Afn+AgICAgICBgYF/gICAf3+AgICAf4B/gYF/gYGAgYB/gYCCfYB/fn9/fn+Df4CAgYB/gIGAgX9+gIKBf4KBgH6Af4CBfn97f4CChIB8hYJ4gX+AeoN3gYJ+hYGDgn6Bgn+CgH9+gX+AgX+AgHqDgIGAfH2KdY6CgYCAg4B/f4N/foOAgIF0g3qDgnuKf4GCf3+BgIJ/goGBf3+EgX6Df4GDfn+BgYB/foB/f4F/f4CAf4B/f4CAfoGBgIKBg36AfIF8gIV+f3+CgIOAgn9+f36AgYB+gYN+gYGAgH1/gYCBfoKBgoaAf36Bf4GDg5B0f3uDgYGAgICAgH+BgIGAfn57goKHfX+AgH+Af4GAf36AfYJ7g4KFhICEgH+Bf4CCgICBgIGAf4GAf4B/g4GAfoKBfn+BhH19gICBgH9/gIGBf4CAgYeAhoJ6hH19gIKBgYOAeoN9g39+gYGBjH1+f4CBgIB/gICAgYSGgX+BgH+Ag3V6f4GBg4F/fn2CfoCEfoB9gYCBfn6BgoF/goGAgIB+gICAf3uBgoN/f4B/f4J1gH+Af4CCfoB+fX+Bf4GAfoSAfIOFfn+AgX6Cfn2CgIKAgH+DgoWDf399gYGAfoB9gX+AgYF/gn6AfYKAeoh2gH+Af3+Afn6Be3yEgoCAgX+BgIGAfoKAgICAh355gICOgoJ7gn+AgX+BfX17gIB/gH6Bf4x3gIB/gX+Bf4F/gYCAgIGBfXh6gICBgX+Af4CBgIKBgH+Af3+AfoKCf4B+gICAgYCBf4GBgH+AgoKAgn2AgYOCgIGBgYF/gICAf32DgH+Af4KCgIF+gX9+gIB/gYGBgH+CgX1+fXx8gIGAgoOEhYF/gH+Bf39/f4GBgIGBgICAgYGAgIGAf3+BgX+AgIGBf4B/f4KBf4CBfn5/hH+AgIB/gYN+gICBgH9/g3+DgYOCgX9/hnV5gICBf4SAfYGHhX2EgIGBgoB/fYKCgYCDf36Af4GBgICAf4CAgYF+gX+Ff4CCg4N/goF/gX99e4B9gIGAgICAf4F9hYN8gIGAfn5/foZ4f3uCgn2BgIGCgICBgH1/gYOAfIF4goGKf3+AgYGBfX53gICAf4GCiH94gYd4gYCBgIGAgIGBf36BgIF/goGBfoN/f36DgIGAgYKAgH+BgH2BgYKCiol6fnt8gYGAfYR/f4GBgH+Bg4F/gICAg4CGgICAf3+Ag3+CgIB/fn9/f4F/gH+Bf35/oYZ5gYKAfX6Da5Z8gX+AgICAgIKBf4KBgX9/gIB/f4CBgIGBgX2Cgn13gYGBgH6Bgn+CgYGAgIB/f3x/f3+Af3x8gIKAgICBfH19goGBfYN7gHyCf3+Dgn+BhIGCf4GAgoKEgICBgn+Af4CAfYOKgYKCgH9/gYh9gIKAfYCCfX6Af4KAgH5/gYR9d3OEf3+CfoR1gYCAf3+BgX+Cfn9+f4GAf4B+e4SEgYB+goWIgICAf36BgX+BgoCAf4KCgIGBfIh+gYGDeH2AgIGAgICAgICBfYN7gYB/fIKAgYCAe4F8fn+AgICAgIGAgYd8iYCGgICBfoR7gIGBf4J/gYF9gIB/gX+AgYGAgYCAgYCBgIF/gH99iISXgIGBgIGBgX2BfX99e3yDfHuDf4B9gH+AgICAgIGDf4CBgoOFf4F/f4CAfX+BeICAgYCBgoJ/f3+Bf3yCfoCAf4CAf4GCgYF/jIaIgX+AgX+AfoCFf4CCgn6AfXx/gn6DgX+AhYF6g4GBgYN8gYGAgIB/gYJ+f3l9gIGAgICBgH9/gICAfoN/gX9/f4F/gICAgIKEhIGAgn+DgoGBf4GBgIB/gXeSgIOBgICDgoKCg4p3fId6gISCgH+AgXx5f4GCgYCAhYF+foCAgICBgnmDf4GBfYGCgH9/gH+AhouMgYKAfoCAgYCAgIF9fXt+f4CAgX+AgH+Af4F/gH99hX59gnt9gICAgYGBf4GAgYCDgYGBgISAhI2KgH9/fn+BgH+AgIF+gYKAgn+ChYKCgYGAf4CBg3h+gH+BgIJ/gH+AgIKEgX+Af4CBgICBe4l2gX2AfX+AgIGCgYCAgICBgH+BfIB9gXt7gIF/gYGBiX+MgIF+gH+AiH6AgIB/gYGAfn+AgH6BfoKFfoB9gYCBf4F/f3+AgH6BgIB+gYCAg36BgoF/g4F9f4B/gYCAgIF/gYGBgIB/hHl+g32Bf4CAfoB+gH2Af4F/gn+AgYCAgICBeoJ+gIGBfn+Af4B+gYCAgIF/gYB/gYKCfoCAgICBf39/gX6BgH6Bf4CBgYV+gn6AgYB/f4CBgYCAgIGAfoCBgYCBf4CBg4GCfYKAf4F/goCAgH+Bgn+Bg4OBfoF9f4KBgIKAf4CAgIGBgICAeYN6gIGAf3uCf4GCgICBgIGBf39+foCAgICAf4CBgYJ+fX2Ef3t+foCAgoF/goCFgIB/goF/gIGAg3+AgICChIF6gIGAf4GAf4GAgoCBgX6Ce4GCgICCgX+AgX+AgIGAgH2AgH6AgX+Af4OCg32CgYR7f4CBc4eBfX55goGCgn9/gIF/fn+CgIOAgIGBgYGAf4GAg4KCgYGCfn+AfoJ/goCCgn+AgYF/gIF/fYV/gIGAfn6DhoJ7f3+CgICBiYB+gX+Ad5J4f36Bg4J+gX6BgICAfHd6fX6CgoCAfoGCgYCAgoKBg4SDjnt4gH+EhICEf4KDfYGAf4GAf36CgX+Af4CAfX+Cf3+AgYJ+gICBf4J/gIGAgIJ/f4GAgICAgIB/gICAf4CBgoGChYF8gH+Bgn6BfoN1gICBgYCCf4F/gIB/gYCAgX6Cf4CAgYCAf4B/gIB/gIOBf4CAgH97gICAfIB7gIKBgYGAgX+AgIOBgoCGfH6Ef4GBgIN9eXx9foKBgICAgIF/e4B9gYB/gICAgH9/gICBgIGAgoCAgn18gYGAfYB+f4F/fH9+gYF/gIGAgYGBf4CAfXp9gIF/gIGBf4CAf4CBgIGAgX+AgH+BfoCAf4CBgH6AgYF/gIGBe4CBfX6Bfn+BgX+CgIGBf3+Cf3+Bf4CAgH+Cf4CBgH+CgH+BgH6Af318f4GBfoGCgnSEgX5+hX1/gX6BgYKBgX6BgICBgICAgYF/f4B/gYJ6gH+Af4GBfoCAgICBgICAgYB/g4GAgYCAgH+BgIGBf4KBgIGAgH+BgICAf39/gIGCgIB/fn+Afn+Bf4CBgIGAgH+Af4F+gICBh36CgX+BdoGAf4CAgIGAgX6Ag35/foGGgYCBgYCBgH2CgYB/gIGBgYN7gYGBgYOAgH+AgYB/gIKAfn+BfoGAgoCCgoJ9foCBgYKBgH+Af4CBgH+AgX+BgX5+gX9/f4GBen+Cg3h+f4GAgX+Ag4GCgYCDhIGAhYSAgIGBgoB/gIF/gIGAgYKAg3+BgYGBf4CAgICAf4CAgYOAgIJ/f4KDfYF/f4CBfoGBgYGBgICBgYF/f4B9f4SBgIOAgICAgYB/fYB7fYGBf358k4ZxgX6AfW+OgoGBgoSGgH+CgoCAf4B/f35+gYF/gYGCf39/hHp3dop3gIGBgoB/gICAgoGDgXx/fXWJf3mBfn+CfoGBgoJ9gYCBfn2DgH6AgYGCgX6DgX6Bf3+BfoB9gICAgYGBgX+BgIF/foKDg32Aen5+fY+Cg3yDg358h4CAfH1/foB8gIR8gIKCgn6CgICBgn99g4OAgICCfYGEc3uHfHmBgIGBgH6CgIGBgYGBgoKBfIOKfYKBgYCBgX+Bgnt9fIF6h4aFgoGEgIF/gX9/f4GAgYGBgn+AgYCAgoGCe4R+e4CAgICAf4CAgIGBgYKAgoB/iJJqhX9vhHt8gYCAgYCAeIN5f3+BfoGBfYaMgYCAgICBf4CBh4OCf4B/gH5/g4SHgYCBgoGBfXmCdYF/foF/f3+Af3yCgYCAgn5/gICBgICAgH2BgoF/foGBfn6JgYCAgICDgIB/fYF/gYJ+fYZ+eoCBfYB+g3qFfnuEgYCAgn2ChX+IfoGBgH99foCBgICBgYKAf35+e4OAgoN1gn9+gYF/gIB/gH+BgoGBgX6BgH+BgIKCgIGBin58eoCLgIF2gH5/gn6DfHx0gYCBgoB/ao90f3+Bf36Bf39/hIJ/foGAfIGCgIB/gICAgH9/gYCAf4CBgYF+fYCBf4KAgH6DgYKBf4KCgX+Af4B/g3yBgIOAgICCgoCAgIGAgX2EgIGAgH2Df39+gn59gYCAf4J+gIGAf4R9gX18gH9/g4GDhYOBgoF9f4GBg4B/f39/gIGAgYKAfYCBf4CAgIKAf3+AgoB9gIOBgH6Af399fX6CfX99gIKCgX6AgH+AgYB/fn6Af4F/dYCBgYOBgH+Ag4CBh4CFf3+CgYF/f3+CgYGBgYCCfoGCgICAgYGAgYV2gICFgXuGlY58goKBgHx5aXtwgYGAgn6CgYF+hoJ9gICDgH9/goJ1fn6Cf3uBgH+CgICBfX5+gYCCeYd6d4qEfoGBgH+BfX9xgICAfX+Ah4eAjI5ygIB/f4CBgIB/gH+Cf3+AgoGBfIN/f4CBgX+AgoKBgH6BgnyDgYCAl49venN4gYGAeoJ9gX+Af3+AgoN+f4CBgYJ8gX+Af39/gX6AgX6CgICBgoODgIGAf4CAen+EgYCAfHyChXNzgICDgH6Cf36AfoCFgoB/gH9/gICBgH+Af3yBf39+foF9f39/gIB9fn9+gICBf32HgIGAf316f4OBgIF/en59hIR/e4Z8gXqCfnyFf3+AhYKDgoGBgn6Ef4KAf399fYCBdYWXgYB/gICBf4aGf4CAe4GCfX2DgYJ/gX6AfIt/fHZ6gYF/gnKFgn9/gYF/gIN/gX2AgH+CfYCBgYN/gX1/hXyJgH+AgIJ/gH2AgYB/f4KDfH6Ef4N/gX+CfoN/foJ/goGAfoF/hIN2goB/foGBf4CCfIJ8fH6BgIB/gIF/gYN/gYOIgH6AdYJ4gYCAf4KBf4F4gH6AgH9/gYB/gn+BfoCAfoCAfIJ/gY5/gICAgoCAgnuBfH5+fXuHhHyIfoB/foCBgYB/gIKDgYB+e4SIf4B+gYB/g3uEeIGFf35/hYKCg31/gHyAgH9/gH2Bf4ODf3+AfoaAhX6AgIGBfYN8foCDhHuCfHx+hHiCgYKAh3lrf3+Bgn6Cf4CBgICBfoCFeYCBgH+BgYCAgH1+gX6AgYGBgX+AfYF/gIGAg4GEhoF9g4CAgIOBf4GBgIGBgIKRfoKDfICGfX56fo9weH+DgICAf39/g3h5goOCf4B/g4N7f4F9f36AgXh/goCAen+DgIGAgH+AiH+BgoGCfn+Af32AgIB+fHeAfIF+f4GAgYCDgoF/f4CBgH2Bgnx6g36BgIKGf4CBf4KAfoB9h4GHh4KDgYCBgXyBgYF/f4B9gYCAgIGAiod/gYKCgIKBg4CGgH+CgoR8gH6Ag4GBgX6AgYF/gIB+fI9mgX6Be4F/f3+Bf4GCgIB/gX+BgIJ6f3t+f4F/gIGAhn+Kf35+gICAf4GBf4J/gYCBfoB+gHyAeoSIg4F+gIF/f4F+f4GAgX+Af3+Afn+AgH+BhIJ7hn18gX9/f4CBf4CBgYOAgIGAf3iBg36DgX9/foCAhHh9f4J/gX6BgIN6f4CBeYKEgH9/gYCBf39+gX9/g4CCf4B/gIGFgH+Af4GBfoOFf4GAgoCAgn9/gYR/gH+BgICCf35/gICBgH+AhH99gICAgXyGgoKDfISAgICBfoCCf4CAgIB/g4KEfH97fYGEgIZ/fYCCgICAgX9/gnyFf4CCgoN/f4CDfICBfn+Agn5/foJ+foCAgX+AgIGAgYF+fXiAgICAgIGBg319gn+AhYJ+gYGAgYGBgIODh4N4gICAgICCg3+DgH+AgX+Ee4KDf4WAgH+Af4F/gH5/gnqDgYB/gYGAhIKGgnl/foJ6goF/Y4aFf4KBgoSDgoGCgYCAgICAgIOBgIJ/f4CAgH+DhoSDfoGBe4GBe4SDgYGAgH+Af4GAgICBf4KBgICBfn6Dk4Fzg4GCgIJ+jYV3gICAg4KHgH1/iYGBgoB+gYCDdXJ1gIGBgYN/e3+Af4GBf4CBgIWEhHt6gH+Ef4J+fIGDfoB/gYGBfX+FgX+BfH+Cgn6Af35/goCAgIKBeoZ8gIGBgoCAgYCAgIGAgH6BgIB/gIODiICDh4Z7gIF+gX1+gn58gYGAgoCAgH+Af3+Bf4B/gH+BgIGAgIGBgYGBgYCAgIB/fYB/gX2BgICBen5/gYWBgYGAf4B9foGAgIWHgH6EgYKAg4F/dXZ7f4KDgIGAgX+AeIJ8f4CAgYB/foGAgIB/goB/goCAgn9+goGBfoB+gICAf39/gYKCfoCCgX6AgH+CeYJ5gYGAf3+CgYGAgYB/gH+AgICAgoCAgYGBgn6Cf39+foJ+foJ9foCBe4CCgH2CgoCDgICBgH+DgICDgICDgICBgn6Dgn+CgX6BhHyAfH1/gICAf4GBfnx0gIN+gn9+g3+DgYCBgICCgYB/gH9/gH+AgICAg3h1f4GBgICAgICAgH+Bg4GBgYKCgYF/gn+Bg3+DgoGAgIB/gICAgICAf4CBgIGBgH6BgICAfoGCfoGBf4OAgIKAgX9/f4F8gH6Ae398gH+Adn6GgoGBg4J/gn+BiIF9d4GIgYGCgH+AgH+CgX+BgIGBjIN3gICAg4KAgH+BgICAgYB/foCAfoKAgICAg4N+gIGAgX9/gICAf4GAgYCAf4GAgH6BgX+BfoB/fH6Ai3eAgH+AgIGAh4OBg4CCgYKBhYWBgYF9goF/gICBf3+AgoCBgYF/foCAgH9/gYCAgoGAgoKAgoF+foCBfYGBfoCCgoCBf39+gICAgoF/foB8gISDgIWCf36Af36Be4J7f4CCfn93inyEf4CCgXyDgYF/h3mAgX+EgIKAgH+Af4CAfYF+eIuCgIGAhH56gIF+gIGBf4GDgX9/iX99f3yDfneOgn5+f4GDfYCBhIR8f4GCgHyCf4KAgH6Bg3+CgoGAe32Bf4J+gH9/f3+Af36Cf4J/gIGBhH6Bg3yFeIGLiH6Efnt8goGCeX1/gIB7foB/gIGBgX1/gIGBgX97fnuCgH+Ef4WCfXeFf4WEf3+AgoCAfoCDgYB+f4GCfYKFf4CAgYGCgoGAgnp5fYJ7hYN8e4R9gIB/gH+BfoCAgICAgIF/f4B/goGGfYN+eoCBf4CAgH9/gH+AgIKBgIKAh4J5fYB9g36CgoGAf35/dHxzfn+DgYGBeX6HgH9/gH5/f4CChH58f4CAgX+AeYGGgoB/gX9/gX6EeHh6foB/f4CBgH2AhIF/goCAgH9+gICBf3yDgYKCf39/gYCHf4GBf4KCfn5+iIN3f4KAfYZ/d4F9e36BgHqIfXmCgoCCf4B7i3qFgYF+gX9/f4KCgH+BgIF/f31+f4F+h319gIF/gH+Afn+BhIR9g4GAf3x/fICAf4J/gYGBiX+CeH11fn52f3+Agn2Ae3pzgYGAgX6BcnuKf39/gICDf4GAhIJ/f4GCf4SDg4CBgX+AgH+Agn6BgICAf3+Bfn+CgIB+goCDgICCgYCCgIGBgICBgXyBgoODgH+CgYGAf3+AhIKBf4CAgnqHgH+Bgn5/f4CAgIJ+gH+DfoZ/g3uBgIGAhIGBg4SBg4B9gYCAgYCAgIGBgICAgYGAfYGBgICBgH9+goCAgIF/f4WCgH+AfH99eIF6fYCBgoOBgICCf4B+f4F+gHt8f3+AfoOAgX5/gX99g351g4GEfoGCg4F9fn6DgH+Bgn+BfICAgICBfn+AgIptgIGCh3WDiYl2gICBgH52dodzgICAgH9/gn19gH+FgYCCgoF8g4B/gYSEeICGgYCBgICAfYB8gIKCfoOCeoV+gIJ/goKAf35/gIB/foCChoKBgoF3gH+Af4B/goCAf4CBgIF/gYCCfISAgH+Cf4CAgYOBgX2Bg3mEgoJ/fYB1fnt/gH9/gHmDgH+AgX2BgIOAgIGAgX+Gf39/gYF/f4GCgX+Af36CgYB/f3+AgIB/a3yJgn+AhH2Fi2+AgIGDgYCBgX6Bf4KMg4CBgIGAgICBgICAgX6DfX+EfoGCf31/fYF8gYGBf3+BgX2Ff4CAgYRtf4KAgYCBe359hYOAhHuEgXiEfXuBgHyAg4OChIGDiHiCgIF/goB+gH6BiHt3g4GDgICBg35/gYCBfYCDfHmFfoGAf31/goCCfYB0goF8f3+Jf35+f4CAgYGAgoCBfoGBfn9/g4J+fn58iHqEf4GAgoGAf3uAgX+AfoSCen6DgnqEfn+BhYSBf4KBgICAf4CBhINygX9+foGAgICAfYGAfn+BgX+Bf4F/hIGDdIKCgICAdnxyf4GCgoGBfX95gX9/f39/fYN9gX6Af4GDf4B/gIF+eXp3gIGBf4J/g31/fnuBiH+Dgot+gH99f4B/f4CAgoCDfoR/dXuEf4B8f4CAgn6Ddn2FgX6AgoKBf36AhnyCf4CAf36Af4CBgYGAeXl6hH6Af4B/goR3gYKAg3qFfHeBhn99f4F+g3h5gYGAf35+gIGAgYCAhICGfIOHf4F/f4GAf3t+gX+BfoGAgHyBf4GBf4CAgYGBhX57fYF+g4J/gIGBgH5/f4GIf4OEfnuBfYB9e3x8g4CSf35/fnp9iXiBgH+CgX+BgYR7fYF+gYB/enp6gX+Ae4OIf4CAf4CAinl+hIJ9gH+AgICAgX5/e3p/fYF/gYB/gX+Bg4CEfYSEf3+Dg354f35/fYGHgICAgIF/f4GBhG+Dinh+gICBfn6CgYF/gIF4goGDf4F+iomBf4CBgIGBfn97gX6ChIV8gICBg4F+f36Af39/gH6BeXx1gXuBeoCAfYCCf4KBf39/gX6Dg4WFfn6AgYB/gX6BgnuHfoB9gH+Ad4GIgYB/goCAfIB+h3uAgX5/g4CCgYCBfIV+f4GBgH+AgYCAgIB+gYB/foN3gIJ/gYKAgYGCgYGAgoGCgH+AgoN/gH6AgH5+f4KBi3p2foJ/gHx/e356foCAfYKEf4CCf3+Af39/gn9+gYB/gICAgX+Cf4GBf4CChIOCgH6AgH+DgIGAg4KEgX+Cf4GAf3+Af4B/f3+Bhn98fYF/fIGAfoN+f4J/f4F+gYCAgH6DfYKAg4OCfYJ6fX2CgoZ/f4GDfn+BgICBhH2Gfn6BhoB/gIGDf4CCgYKAgX19gICAgYB/f4CAgn2Ag4N/d3R+f4KAgYCChH13f4CBg4F+gICBgX9/gIF/goKFgH+AgICAgn98gYCAgH6EfYGDg4J/goGAgYGAf3+AgXuEf35/gn9+gYSDgnp+gIB4gICBjH+TgoCEgoODgYOEgH5+gn9+f4SCf4OAgYB/gYCEhH+Af3+Bf4GDe4KBgIOBgX+AgYF/f32AgoCBgH+Af3yCjnR1gX6DgoCAhIB9f3+BiHiCgH9/kH99gX+BgYCAboKCgYB/g4KAeHp/gYB/gYKCfYGDdH+GgYCCfoF+f36AfoKBgYCBgYCBgX5/gHmAgYGFgH6AgICBfYN/eIx7gIGAgoGBgIB/gH+BgH6AgH+Af4GCjH9/fIZ2f4CBhYN8gH6OgYF/f4GDgIF/gYGAgoCAgICCgX+AgoN+gIF+gYGCgYB/e4J+gH6Bf4OBe3mFgISBgoGBf35+gYOBgYqAhYCJgYCCgYB/dn+IfoKBgX+BgYB9e4N7gYB/gYGAfoB/gH+AgoGChH+AgX1+hH+Ae4F+foGAf3+BgYCAgYCAgn+Bfn+CfIV5foB/f4CAf4B/f4B/gYCAgICAf4CCf3+BgH6AfX9+gIF/f4R+fH+CfYGAgH2BgoGCf4F/gICDgYGCgX+AgYCCgICCgn2Fg36ChH1+fn5/gn9/g3+CfY17f4d/g4V+g36BgoKDgoGAgH+AgYB/gIGAgH9/iXp+gYGAgICAfoCCf4F/goCBgX9/hICBgX+Ag3+HgH+Af4CBf4CAf4F/gYCAf4CAgH+Af4CAgICBf4CBgIKCgYOBf39/fYJ7gICBfoB/f3+Af36EgoGAg4N+gX+Cg4F9eIJ2f4GAgYGAgn+AgH+BfXyAhYZ3gYCCgYKBgX+CgIF/gIGBf4KCf4CAgoF/hYF/gH9/goGAgICBf4OAf4CDgn6BgICAgoGAf4GAfn16j36DgIB/gYCAhYGChH+BfYF/hH+BgX+AgIF/gIB/gYB/gX+BgH+AgYGAgIGBfoB/f4B/gnx/hX56fIB/fIGBf4CBf4GDgH1/f4CBgoF+gIB8gYKCgIF+gH6Bf3+AfYR8f4CChIV8c3aTgIF+hH+KhIR/mHeFgH6BgoKBfoF+gH5/foF8gYF/f39/hX97g4F9gn9/foCCgYB6g398gH2EjIGMgXN+fn+CfoCChoN3gYKJgXqAgYOAgnqBhYCBgYGAen2CgoN6gIGAgYGBgXx8gIN9g3x8fIKBg4CEgHSFfYJ9e36HeoWCfIOBgoJ+fIOFgIGBgn1/gYCCgYNxgXd+gICDgIR/fH99hYWGf3+BgH+BgICDgoKBgICEfYF/gIKAgIR9gn+AgX5/d4J3f31+foN7gYCAgYB/gICBgICAgYCAgYCAf3+Lg4B+fn2EgoCAgICAgYCAgIGAgIF/dHaPeIKKf4ODgX+AgX9/cnJpf3+AgIGAf39+foB9gX5/fn2BhIF+gIB/f39+fX+EgoB/gYGAh4CEg3d8fn9/gH+Af3+Bg3+Ag35/gICBgH9/fn6AgoCBgIOBgYB/f39/f4GBf4B+goJ6gIB/fIZ+fX97e357f3+Af356hn2Gf355iXyEf4OBgoB+gIGBgICAgYGCf3+BgYCAgniFgn99f4F/foGAg4Z/goKDfH57f4GBgIOCgYKChICEfHyGenx4gX9/f4CBfISKfoF/gYGCk3+YfoB/gX6AfX6AgX2AgoOCgYODgoCBf4B/f39/hX6Bf4CBgn+AfH5/foGBgYGBgIKBg3uDgH9/gYCAgH6AgoJ/f4GCgYGBgYF/goGCgYB/h4OEf3+CgH+AgYB/goJ7gn+CgYN/hHx/gYCAhoGBfoCAgYGBgIB/gICAgICAgH9/gn9/fYF/fYCDgn+Af4CAgoF+gIKBf3+Af4F/hIh1gIGAh4OBgoCDfn9/foF+f4CAf39+goR/gICAgH15gX55goGNgH+DhX95gn1/g4GAhICCfoB8f4F/gX+BgHmKf4KCgYh9aHeAfYOBgIB8lI2TgYCAgn+BfH6Bf36EgIKCg4N+eYOAg4eCf4SDfIB9gYCAfoJ9g4GAhH+CfoN+foCBgoN+gH6LgIB/foCAgH2Ad3mRgYCAgYCBf4GAfoCAgICAgH6BhH9+gH+DgH+AgIKAgX6Cg4GCg4F+bHmLhoiGgX+BhYaTgYGAfn5/fo59f4CAf356gX2Af4GAgIKBgX+Af3+BgYJ8f4F/fn5/e39+gIGAgH1/hHh/gH+Cf4CAf39/fH+Lg4B+gH+Af4CAf4GAf4CCfX6NgYKCgH+BfYF5fn9+gIF/f3+Bf3+BeI5tgIF/f4CAen58gn5+g3qFf3+AfXyAf3x/foCBiYCHinuCgIKBgoB/f3+Bh4F2g39/f39/h3x+f4KBfYGDgH57gYGAgICBfn59fol5gICAfIiLf4F/gH+Agn+BhoGCgX2Bf4GBhIF/e3p4h3yEgH9/gIB9f399goCAgoCAg4N/gXuDf32BhoF+f4SAgn+AgYB/eIN7gYJ8gYKAgIGBfn+Af4B/gH6CgIGAgoCDcHuJf3+AondofoSDgX+GgIKBfn+BgH5/iIOAgH+BgICAf4GBf4N6fnp/f4F/goB/goCBhH6Bhn6Bbahhfn9+fH9/gICAgn5+gIV+fH5+gX9/gYF+g36BenuCgX19fX2DfoGAkHaEf39/gX+Bf3+Ef4B/f3x+gXx/gYCBgoB7g4J8fX2De3x+hoJ7gIB+g4aEgX+Af3+AfoCAgX5/hIKFfYKDgH6BgX+AfXp1f39/f4CAgn+AfoF+gICAf4J/gX16gIB7gn1/hYKAgYGAgYSBgH+DfHuBiH54im6Ng4aQfoGAe3R6jXyIgnuAgIB+eIp/goJ/fn+Be4B4gYCBgICCgICAf4CBh3p/g4B5f3+Af35/fn6DgH9/g4V/f3+BhIGAgX+CgYKAf3+BgoJ6goCBf32AfIGBgYGDf4F9eIN+hXl+goGAf4CBgoF/fYB2hX+FfYKArI5wgYGAfoCBhIl5gYGEg4hzgH+AgoJ9f4CBgIGBgYB/dW+ffoJ/foJ+e4GCgYCCgIGAgIGBgYOEfXt8foJ+gn5/g32BfX98gICAfH+FgIJ/gH9/foGAjXx/g318g4GDgIN/fYV7gICBgH5+gH9/f4CAgH6AfIaDeIOEg4KCf4CAf4CBgIOAgYCAf4KFfoB9gYB/e4F+inBtgIl+f359hnyEgYCAgIOAfn6CgX+Af35/gX19gn+BgICAhICDf4J/f36Chnt8fn9/g36Bf32BgoGGgH6BgYGAf39+gIGAgIF/g4CAgIWAfX52fIWBgoF/goKAgYB9f4CBfYKAfoGDf4KBfX5+f4WBfYB/gIGAgIF/g4CFgX6BhIJ7foKFfn+Bf4B/fYCCf39/f4CAf3+AhX2Gg4B+e4GDgICAgICBhH+Ef4F/gX5/gIGAgn+AgYCBeoCGgIGAf4F/gIF9goGBhXyAgoGAgYCAgH9/gH+BgX+AgIGDf39/gX+AgISBf36Bg4CGfIKCloGDgIJ/gYOCe4SBgIB+gH+AgICDgIKCgICAf4CBgoB7gIGBfYJ/hH+CgYGBgH6AgX6AgX5+gIGBgIF/f4CAdH2AgYCEgH+Bf3x+f4CAhnp9f4CAfXx/hH5+gYKAgoSNgoKBgIJ+dXt8gICAgICAfoCAfYOBfoGAgH59fn9/gYCAgIKBgIJ+gICAcntyf4OEfn+AgoCBf4GChn2EgIGDgH9/gICAf4KAgX+AgIB/gIKCgYB/fnWDgIB/hYJ7goCEgX9/foGCgH+Af4CAfoB/gn+Bf4J/goF/foJ9goKBgoJ+hIV+fX+AgIWAfnmFf4SAgH9/gIB/gICBhJRuf35/gYKAgH+CgYaLeoZ/f4CAgoCAf4F9gYCAf4F/gIKBgIGAfoKBgHyCgHx+gH6AfYR/gICAgICBgYGBfoGBgX5+fH+Ef3x9f4B/gYCAgH9/gIGAf4B/gYB/gH6AgIGAgH6CfoB+gIJ9f4J8foF/f36AgX1/gn+BgICBgH+Bf3+DgYCDgX+BgX6Cgn6DgH6ChIKBfoKDgX6AgnyCgoaCgIKCfol8goN8gYN+gICCgICAgICAgH9/gIB/hH2CgICBgIKAf4F/gH+BgH+BgoCAgoGAgYGBgYCJgoB/f4F/foKAgICBgICAgn+BgH+CgYCBfoCCfoCDgYN/gYCAfn6Bf4R9gH+BfoCAgICBh3+Eg4GBhoN9gH6AhYB+hoV2f4CAgYGBg4CAgYF/gXt7dYR7gYCBgoJ+gn+BgIB+gYGBgIF/gYGBhot6f35+goR/gX+BgX6AgYGAgIOKgn6AgH+Ag36Bf4GBgH54hIKLgYF/gH9/hYGAgoKBe4GAgH+BhH2CgX1+gYGAgH+AgH6Bf3+Af4CAgH+Af4B/gICAgnt/h3x3f39+gH+AfYCCg4SEeHZzgYB/goKAfoF+goGCgYB/foB/f4CAeYZ9hn2DhoeCe4KCgIGAgoCFfH2BYZF5gXp+hYGCgH9/f4CAfId/g36DgIGAg4CAiYF9gYB+gH+Ag4J4gH1/fH6FhIZ2fo+Lf36Dfn1+j3Zzg4ONg319hIR/gHyAhYGAgYGCe4aFfn1+gICAgICAf4KBgoCCgn97fn9+gIR8g358fYOCfoOIeoKCeoN7h4aEgIKFf36AhH5/goOCi4NogHt+gX+Df3qKe4R9hYB+gICAgYGAg3+Gf4GBhYGDfoGAgIGAf4SAf4GAfIF+dYeEfHyAgISAgX9/gH5+f4GAf4KCgn5/foCAhId0goCBfXuCg3x+f39/gH+Af4GDgoF/d39/fYSGe4OEgX+Agn+CjoGef4KCfn+AfoF9f4J+gH9+e3yBgYR9fX9+f36AfIF9gH+CgICAhIKCgYB9hIGBf4GAgYB/hICAhX+AgIB/gIGBgIGAhH+Cg4OCgoR5gIB/f4KAfn9/f32RgYB/gIZ8gYJ8gIB8fYF/foJ+gnuHhH58gH2BgIF/gX+AgICBgH+DgYGAgIGDgIGAfIGNf4F9gX+BgYKAh4iCgYKCfIJ4gn9/gIOBgYGDf36BgoB6dX2EfoCAgH+Ag3x+gYCAgIKAjXh7f3+AgX+DfX+BfIGEg4SAgIKAfIB+goCBf3+Afn2Af4B/gYCAfIGBf4F/hHyAf4GCgH6BgYCAgIGAgYCBgYB/f4CCgYKAf39/gYF+gH+AhYd+foCAgn6CgIB/gIF8gYGBgYF+hICAf4B/goGBe4GDf3+BgICAgX+BgIB/f4GAg3p+gH+AfICEg3mCgIGBf4J+goB/f4CAfYF/jISBgH+BeX2Ag3qDgYCAgIV+goSDgIKAgIiAgYCAfnx7fnyBf3mIfn6Ag3d+gnyAgX9+g4GCfoF/gX+AgX5/g3eOfYR+e4iAd3uMfYCBe4OMhn+Jf3+BgoB/doGAf318goGFiIB+eYODh4WBhYWCfH98gICAe4R9gYJ/hH2EfoR/gIJ/f4eCgH+EgX+Bfn6CfX19fH+IgYB/gIGBgYCBeX+Cf3+AgYV7goF/f3+CgH+AgYN/gn6AgoKBgYF+dn6FgYaGgX9/g45/gICBgYOAgJh2f4F/gYB8gIF+f4B/f4CDf4KAgHyCgIODfn+Af39+foCAgoCAfYB9f3l7hH+CgYCAgH9/eoByg36BgIF/gn9+gX+Bfn+AioaGgoSBfX5/eIdrgYGAf3+BgoGAgIJ/gHGIgoB+gYCAf4F7gICBgX6DfoGCfn6BgXuBfIB/hHyJhH+DgIKAg4F/gYGAgoF9fn1+f4CBj3d6gH+Bg3+BgYB/goGCf4CCfX+AfIyDgoWBhICCfYJ/gYCAgnt/hoGBfICCf4SBhX6BfIB8h3qDf4B/g31+f4F6f4CAgn9/g4GDgX6Bf39/g4F+f4KAgYB/foCAeX+JgoJ5f4CAgYCCgoF9gYF/gIF/f4F/fn+Afn2Ff39/fIWOfoSGfH+DgYODgH9+fYCAfX2Df4CAgYGAgIB/gHp7f35/gYCAgYCAf36Cg4F+gYOBjXCIfn5+fX+BgIB/hHx8gW+Hg4N6gHt/gICBf4B/gXqCgXx+fH2EfIB/iH1+gIGAf4CBe4GAgICAe39/f31+gIGAfn9/hYdyf4J9fX9+gYJ6gYF+hIeNgn+AfX5/gX+BgX2Eg4GGf3+Cf4GAgIF/fXtqgX+CgIGAgH+AgICCgYB/gXeCg316hIJ9gXyAhYWEgYCAgIOAfn+Cf358k3pygX2EgX1/gn+BgIWDfYWLgXuAgX+Be4GFgoCEf39/eIF8gH6BgoGBf4B/gICAgXx/gnd6gIF/gICAfYCFfYGAgoKBgICAgYGBgH5/g4B/f3+BgIZ/f3+AgHx9fX+Af4OBgIV6eIWBf32Af3+Af4R+gX5+d3p+hHmJfISAZXeBf4CBgIKEf4OKhIKFin93gH6BgIN/f36Af4B/gn6BjoWRgIKCfIKBfX9+f3+Dfn5+hH2AgIR9eHV7foB/gH6AbYRxhIGBgIB/hn2DgIF/gYCBf4F+fIeEg3t9hICAgoCBeod0gIN/gn99f4CAfoCAgn6BfnuFe4OBfn+BgYF/gIB+f4GAf4CAfIl/fYKAgoJ/hYCCdXhrh5SCe4R+hX2GfoCAgoCBe3+FgIGBf3+AgX54g4CBgIB/hICCgYGAfoB/hHl/foCBfoeBgn+Bfn+Cgn6BgX+BgH2BgIF/f4B/f36Eg4Z+goB6fIWBgYB+gIODgX59goCDe4V9e3+AfISAf3x/gX9/e4F+gYCBgH+BgX6CgX+Ch4SAfYCAgYF/f4KAe4KCe32AgYGAf4J/hoKJhYKAgIaAf4J/f39/fYCGgIB/gICBf4CBgoCAf4B/f32BgYB/foCAfn1+gICCjIl9hn19gn9/gICAgYF+gH5+gIN/foCAgn+AgH6Af3+Ag36GeYKDiHt8foF8f35/fISBgYODh399goCAgYWAgYGAfn2Cfn97gH+BgYCAg39+gIKAf4CAgnyAf4F7gX+AgYB/gX+Bd4CIf36CgYCCfXx9foCAiX17gH+AfHyCg3x/gYCBh4OAg4eBgn5+f4h2gIGBfoGBfoGChH9/foeBe4d+fX+CgYCAgYSBgoSBf4B/goFzgYR/f3+Agn+AgIR/g3uDgoaDgoCAgIB+goCBf4CAf4GAgX6Cf3x+fHuDgH9/gIOCgICDgIF/gYKFgICAgIGAgYCBgH6CgICAg35+gX6BgYKDhIWAg4SFgX+CgICAhoGHgoJ+goGBf3+AgYCAiHl4en55gICBgYCDhIKHhnp/gICAg4F/g4OBf39/gIGBgoR/gICAfYKAgnt/gHyAfH+Aeod8gIKAfn+AgYOBgn+Af39+fYB9fniFf4GAgIJ8gYGAgH+AgX9/f3+AgIGBfn6BgX+CfYN/gIF+gIJ9gYCBgH9/gnx+gn+AgICBgn6BgoGDgoCBgYCCg4CChHt/gX6Dfn+CfIKEgnp9gXt+gX+EgICAeoaBgIR9gYB+gIB+gICAf3+BgICAf4GAgnmBgH9/gX+BgH+BgICAgH+BgH6Bg4CCgYGCf4CGgH+BgICAf39/f4CAgH9/f4F/gIF/f4B/fn+AeoR+gYGBgYF/fn+AfYJ7gX+AgICDf4B/gn+DfX6BgH5/f32Bhn58iIh4gX5+gH9/gIF/gn+BgoF/dX6Ef39/gX5/gYGAgIKAgYF/gIKAfoF/hpF4gIF/gIF/gYCAgICAgYKBf4GHgH2DgH+AgX+EgIGAgYB8fIOKgIGAgIGAhoWDg4SBeoKAf32CgIaFhn58gYCBgn6Agn+AgX+AgYB/gH+Af4GAgoCAgXx+gX1/f39/g4CAfn+BgYiFa3BygYCAgoWAfoR7gIB/g39+gH9/f3+Ad4WAhHZ9hIV9iIh4gH+AgH+CfnqBeH2Bgnl8k3uVgIGBgYGAeI54hm+Af4CBgYOEiIR/goF+gIGAh4SKe36EenuAfISBeoF9fX2Cf36Bi2mHgoV3gnp9g4B7fYF+hH6BgICBe4OBfHp9gH+AgICAgIaBgn2Cg353gYCBfIF9g4N7foOFfYKCfYGAe4J7i4uNfX+IgH1/hH17gYKEhXmNfX9+gn6FgYN0g4d+gH50gHyCf4GBhHmCgIN/gn1+gIF+f4GAhHuDgYCBe4V/inyUfIJ/gH19gYB+gYCBf4CAf3+Af4B/gYB/f4V1gXyFfXmHgnt6gX+BgX+AgoSBg4J/eoJ6foOBfXuJgYGAgYCBjoqVgIGAf4GAgH+Bgn+BgX6Bfn2Dg4d8fYCAgIB9fYB/gYGBgYCBf4aAgIKChn5+f4KAf3+AgX9/gXt/fn+AgH5/gYSChYF9gIV+gYV5gICBgYKAf399fXSBgH2Cgoh9g4B8goB8foF+e3+BgoODgoGCg3uGgYSAg4F9gYGCfoCCgH6BgICCgICBgoKNf4B7f4F/f4WAhIiGgX2Cd4dzgYF/gIOAf4KDe36AhoR7fXuHgH5/gIJ/jnt/goCAf36AgHh1fX6BgX+AgYKBeYKDhIGAgIKBfoF/f39/f3+AfIV+f4KAf31/fXyBgICAhH1+f4GEf316f3+AgH9/gIGBfn6AgYKBgYKBgICAf4CAgICAgoV7f4CBfoCEgH6AgH58gn6BgX+CgYCFgoCAhISEfH+BgX+CgoCBgX6BgICAf4F/hXt4gH9/e4GFg4WIgYB/gIR9gYCAfn6AfH17joCAgYCDe3t9gnWCgIGAepGGe4iKgH+AfomLgICAfXh+fHyCeIJ/fX2DfoWVgXl9gH98g3+Be3x9gICBgYV/gnyEeYV/g4SFf4CBf4KBdYODeXyEf32Ag4CAeYB5foCAgYKGgnJuen1+gHx5ioh/dX16f4F/foGCgYN+gnyCgYF8gYGAgXyBfoaEf4F/fX6AgIF9foCCgX5/gIGAf3+AdoOCgIF/gId6f35/g3t/gYF/foR+g36AeH99g4OBfYN+gIGFgoGBf3eBgYN/gIOBf3x/f4F/goF/gX+BgIB/eoCEfYOBeoGDgoiFfYB/foF+foCCgH+BfYR+fH+Ghn5/foKAf4CBen51g35/f3+AgoF/foCAgIF/h4d8gIV/gH+AfYRqf3+AgIF/foGAf4B9hHaTgoF7f4F/g4B7gn6CgH+CfoF/e3qFgnqDfoB+cX2Bf36EgoOCgX9+gH+Bg4J/goB+fn+Ahnt5gX2ChIF/f36HgX5/f4CBfH6CgoSHmpp8inl9foN8gYB/gnx7g3+DfYCDfoR/hXmAgYOFfnyBgYCBiXZ4gIqAf4CAg32BhX+FgoJ/f4J9hH9+gIKCgIB/gYB/f3mKgIN2gIB/gH+Ag4B/f4F/f4F/f4GAfH2ChIVqf3+AdYiag4OBeYCAf35/foCBgH9/e3eCf4CBgXyAgIGBhHFsgH5/goCAgoSCgH6BgICAfYR+iG+LgH+AfX5+gIF/hnZ4f36FhYN7gHx9gH9/gIN/gnyHgXt8foCBeX96eoR3gICAfoCCg4B6f4CAdXp6f31+f4CAe36Diod0fYF+fIF/gX99goJ/gYOIgICAgX2Df4CAioaJhIOHf4GBgIKBgYGBg4lpfn9/f4GCfoKBgX9/f4GBgIGCgIR7goR/fn+AgoGDf4GAgYCAgICCfn95fnx9d4SEg3p1i3GBg4mDc4aFfoF+gH9+fnyChn2Gf3+Bc319f4KAgYGBgIGAfoN/e36AfHFygIB/fn+AfIZ9eoB9hICFgYGAg3+Bgn2Bgn6DfoGBfISBgICBgnt/fH+Cf4h9foZ1c493en1/gIGBgIF/g4J/fHuFdX6Bb4J/aXKNf32Af4CAg3+MgnWHenl4f4B/gISAf3+AgYF/f3+Ah3+AhoeHeYWBgn1+gXuFfoCAhn98gYR+a2h0fYGBgH2AhIZ8iH9/gYCBhnyBf4F+gH9/gYJ/fIODg3yDhHyDgIOCc355gYCAh318gICAfIB/gX9/gHV+foOCfn2AgIGBgH6BgIOBgYB/eIZvf3+DgoF9hX6Bc5OahY2Qb4p9f4KBgIKAgX9+gH+FgIGAgX6Cfn5+gX6AgIGBhYSGfoF/gIF7f3t8gIB/gId6f39/fHt/gYCAgYGAgnyCgICAgYCAeYSHg4V5hICBgIF9gH6AgIKFfn97hIKEfop6fICAe4J9gX1/g32CfIR9f39/gYF/goCDf3+AhIeKf392g4GAgIKBen9+eW9+gYB+gIGBiYaEjYF7gYGBgIGAgH2BfIF4f3+AfYGEfoGBgn5/gH2AfX6Af3+Bfn5+fn+DgX+Bd4iAgX6AgH99gICAgYCBg3+BfIB/f35/gn+Af3t+foGBg4CEgIaDgXt7foJ6fn6AfoOAgYWBjIJ4gIB+gIKAgICAenyAeoN8gYCBf4GAgIR7f4SAgH6BgXyBgYOCgICBgYCAgn6Df4GJen1/goCBfoB7f39/fH+JgH+BhICEhX6AgIGBi4KHgYSEfXuAjI56gIB/f4OAgYB9hn2Edo1+eIl5gn99gX6BgYKCh4mAgn+Cj4SOf359f4F/gH6AgoSBgIB/hYeGgX9/gn+AgYCAgICAgX+AhYCAgX1/gXyJgIGBf4GAgIGAhYCDhIGGgICAf36AgYB/gX+AgYOAhYN+g4CBgYSDiYp/g4KDf4GBgHt/ioaBg4B/f4F/foF+gIKBf2yNfYB7gH9/gH6DiYOBhnt/gX+Ag4KAhIGFgICAg3+Df4R+gIGAfIGAgHp8gXyEfXuHeoWAf4B/fYKAgIGBg4GAgX6Bg398e3+FfoCAf4J9f35/f4B/gICAgYCAf3+Bf4CCgH6Df4SAf3+AgH6Af36AgX2Agnx8g35+gH9/gYCCgH6DgX+Agn+Dg4CDg31+hHuAf36Afn6Cf357fn58gX+AfnqDdYCIgIF+gIB+gIB/gH6Af4F/f4CAgH6AfYGGg4B/goF/goKAgX6AgX6BgoCBgH+AgX+AgX57gYB/gIF/f4CAgYB/f4CBgIB/gYGAf3+BfoF/fIR9hIF/gICAf3+BfYF/gYCBf36BgH+Ag3+Cfnx/enmBf3t/gH96lJVxf4B/gYGBgoJ+gIGCgX9+e32Lf36Af31+gn+Bg3+CgYCBf4F/gYKAenGKfYCBfoCCgX5/gH+Bg4N+gXtygX6BfoGAg36DgYGBhoB+d4WHgYCAgoCAhIaEgIOFfIF+gn2Bf4aBgoN8goCCgICAgYCAgX5+f4CAgIB/gIB+f4GAf3p8gn6Bg39+hICBgYR/eoaBiICegYB/goSCgIR7gYGAgIB/foGBfoCAdoODeHx5fYhsioJzf4CAgX6Df32Afn98fIB+c3GAgYKAgIKBb5RsgHl+gYJ/hoODhHeDgX+AgX+CgoiTfICEdn+Ke4WBe399fX+EgHyBc5KWhYKBgHx6f396fIJ9gn+AgX6BfH18gHp8f4B/gH+AgYJ/gX2Agn99gYCBf3yBgIZ0dn+GfoKBfoGAf4J9cXeLfH6LgHyAhX97hX6Df3yNfoKAg4CHfX2Ih4l9fIB+goGAfoJ/gXd7gH2BgHuBfoB9goKAgn9/gX+BfoeBinyBhoJ0f35+goCAgX2AgICAgIGCgX+Af39/fIR7g36Ge4aMfXt9gX+AgYCAhYJ/fYaCgn6IgIKCgH+Ef3+AgYGAhYKDgIKAfoF+gYCAgn2Bgn5/eoWCgoV/fH+AgISAfoB+gX+AgYB/e4OAgISAhoGBgIF/gYCBf35+gHt9gYCAgH6Cg4eCfX2Bgnx5e35/gIGAgYB9gn2AgnyGfXmEgoWCg4F7hH99fYF9d318l46FgIGAhXSHgYGBgIB9gIGBfX9/fn9/f39/gYGBhYaJfH+DgX+CgoGBdoZ9gXyAeJNpgoCAgYGBgoN+fnqEhIB8gICFf4B/fYOAfoF7gX+BgXuAgHuEfYCAgICAg4OBeYSCgoN/gICBf4CBgX+Af4B/gX+Bf4GBf3+Ah3h5gICBg3x9f4ODgn96f4F/gYGAgYGCf4CBgIGCgoKAgYCAf32DgYCAf4J6foB/foCGgIGAfoB8gH+Cf36AgYGDf4CAhIWGfn+ChIOAgX9/gIB/f3+Af39/gXt4g4CAf4N+eIx9gYCAgYSAf4B/f4CAdoh4nIF6gH+Af31/foCBgIGAiW2MeHaDgIKAiXyIgoGAiYyZeICEfYOAgH2EgoeIgXx8fIB9gn6BfXx7f4B/gICAgn+Ae4SChod/gIN7f4CAfIKCen6MgH+BhIB+jXttfYCAg3yDdllsfXd9foB6joWAdHt1gICBf3yDgH1/gHt9gIR2f4GBgXqCgoSEgYB/fHyAg4F9foCCgX9/gX9/gIB/gYGCf3+AfIN6gXx9gXl5gX6Bf4N+hH+Bd4F/g4N/f36FgH+Bf4CBgn2DgIGAgIOAf2uNfoCBgn+Cgn9/f4J/hnGEfYJ/fYOBgoeAfoCAfoN+f3+BgYCAfoJ/eoKTh36AgIF/goGBfXx4f3x9f3+AiX57gYB/f4KAfX97hXt0foF/hHiDgoKAgICBfIF/gX1/goKJhIJ8f3+Ag4B+gX6DfoCAfYKCenOJhHqFf39+dIF8eYB+gYJ/gYF9gYGBgoJ/gH+AfH+AcoKIfX9+hoB+fXyLgH2Bf4CAgYCAh4GFfYR5hISHf31/gX9/foB8gn6BfYGAg4KChXaKhIGCfXx7gH9/hIJ6gIOKgYN+iXl9hX6Agn+AgoN7gX1/gYJ+gH+AgICBhH2NfnqKgoGBgIGChX9/f4CBgIGBf4CBfHuBhIB5f4B/foCHhoKCeod6fn6AgH+AfYCBgH6CfoGAf3p9g36Bgn+Kf3+Agn9/gIaBfIZ/fYmJfYR/f36AgXx+e4GCf4CAmnRsg4d9hYF+f319gYCAfoN/iISHfn18fH+Cf4Z5eYp+gYF/fIB/goJ8gICAcmZvf39/f4J/eYB/h3qHfX+Ee4GBfYKAgIGCg4CHf3+Agn6EgIGCeYN0hIWGf4CAgIKBgYGAdIuhfoCBgYCAf4N/goCBgH+BfIGIfod8h3ucfX1/f4OAfoCBgYKAf4GDfoB/b4CFfX+Ef317hZGZgoODeIV/fYN+gH+Af36BfHuGfn9/foJ/gIGBgoN/foB/gYF/gHiBZJlxgn+AgICAfnx+en2AhYGDf3+AhH9/gICAg32BgICBfYKBfoCBgnyCfIGBh4V3gH18d511fnqDgn+CfX6DgIR/gYCHdZlpVmdve3yGf4CAgYB/hoN4fnp9dH6YgYCAgn9+foCBf4CAfn+CgH2Cf36BdYaEhX99fXSJf39/hn5+f4CBjJGJf4KAg31/hH+EhYF+gH+AhXuCfoB/gX2Ag3+Bg318gYCBinx/gYF+fHiMfoJ/hH98gIKAfX+Cf31/f3yFgIGCfn9/f4GAgYGAfoOAgIGAfXeBgoCBgoB9gn9/gIeNcWeJdop0gYKBgIOAfoB/fHt/f4KAg3yDfXx9gIB/gIB/foOJgYKAg4J9ioNmgIGBfoN7f4N/e3mBfYB+hICDhHyEfn+BgIGAgYR/eYF0gX+BgIB9f3qAfnl/eX96gYCCdY9pfH+Af39+f31/gX6Cg4F/goKAgICAgH6CgICAg3+AfIKAhIB/gYB/fYV/fHB6gH9/f4GBeoJ/kn91e4CFgYGAf36AfIN+gH+CgX6AgX+BgX6Bf3+AfYB9gYF/fIJ/fYF+gYCAdIKBf3+Df4B9f39/gYB/f3+Bfn6Cf4KAgX6AfX1+f4GBg4CEfIF4gXt+fYJ+f3t+gIGBgX+BhHh5gYCBgYN/gYB/fHuAfnx4f4CAhn+AgoWBf4J+fYF/foJ+gYOBgH6BgIKAhn6Bf4GDfHyBgH+AhIF9gX+Af3yAfoGAiH2BgX5/gX6Bh4KCfIyKfnuAhX+Rf4GAfYSAgH97hX2AeoSBhoVwhHt3fnyAg4OBjoV7gX+BhYSFgH55fYB/gn+Cg4F9goODhH2AgX+AgICAgoCAf4N/f4KBiHl8hHuDhoN6f39+gYN/gX+BhHyFgX+CgH5/f4GAf3+Afn5+gICAgYN+gH+Ag4KAgX+BhYGAfoCBf4GDgYd/gIGAgX+Af4KAgYOAfHyIf4J9gICAgYCBh4KAgX5+f3+BgIGCh36Cf3+AgYB/foF+gIB/gYGBgnx+gnyCg4CEfnuJgoCAe4J9gH5/gYB/gH9+goCBfYCFf3+Bf4J+gIGAgX+Af3+Af39/f39/fYCAfX19gYODgIB/gH2Ag3yCgnt+f319gX58gIGCgoCBgn6CgX+Cgn6Ag3+DhH19g319g4J+gX+Af4F6gYF6f4B+fnuAe3aEfoF/fn6AfoB/f4F/gH+Af3+Af4GAfoSGgH+BgX+Agn+AgICBgYF/gH9/gX1/gHyBgn10gH2Af4CBgICAfn+BgIB/gX+Af4F+gIB/gYGAgIN+gYB/gX+BfX9/en+Af4B/f4CBgIGAgIB/f3+BfHuAfYGAfYF/d3eKgoCAhH+ChIR9goB/fnyAgX+Hf3+AfHuBg3+Bg3+CgH+AgIKAgICAfnWHg359gIB/gH2Ag36BgoKAgX17gXx/f4CAgH9/f4GAiIKGeYWCgIB+gICBj36MdnyBfYF9hHyBhXB/eHd+f4GAgIJ+gH9+gn1/gICBgIGAfoCAgYF/fHB3hIKCgX+Agn9/hIh+gH9+gY6BgICBgoWDhIJ9f3+AgH+AgH9+foCAfYKLfX99d4WIe36NgH+BgH+Af36BgH19fIiAdIZ5gYCAgIJ/lGmfgJGFf4GCg398f3t/gH6AgH+Ad3p8foR+fYN/fIV9fH6AfH6Efn+EepCPg4CCgX97gH99gYV+gn6CgICBf317gXx9f4CAgIGBf4F+fn6CfIGJf4KAhnyFiYt/c3iIgIWDgIKBg32BeHR7gYSCf39/gYJ7gnx6f4N8f4R+hHqEjX18hHmWf4N9gIR9gIB/fX54gHt+fHqBf4GAgICAgn+BgH+Af4WEgYCCg35/fn9/gICAgX6CgYCAgX9/f4CAf4CAfIN/hYB+f4pzfX5/gX6AgIF/g4R9d4mIf36GgIGEgIJ8f4B+gYGBgoCCfoGAfIF9f4CBgH+AgX+BfoiBg397f4CAgIOAf4F+gH6BgH+AeYR7f4OBh3yEgYF/goGAfn5+gXp7fn9+f4CAgoV9e3uBhHZ3en59f35/gX9/gXx/gn+Dfn92f4SIgn9+gH99en9+fXx8cXB0fn6Aen6Af4KBgIJ+gYF/foF9gH6BfoCAgIOAgIl9bIKMgICAgoGCfWyFgnl9hIePgYGBgYB/f4F7doSDhIB9gIOEfoCBfYJ9f3+RgX+Afnp/fn2CfYF+foCBgYGCgIqFgYB/goKCgX+AgX+Af4GAgoCCgYB/f4KAf4B+gYCBhH59gIODf399foB/gIB/goF/fH+CgoOBfoJ/f39/gn2AgYB/gYV1gH+Be4CCgX5+fICAgn6BgHyAgIWGgoF/gn2EfX1/gHiCgIGBgn1+gYGAgIGAfnd4g39/jIh7cnZ3f4CAgYR/gYGAf4F/foSHd4N5gH+Cf36BeYh/gYKBfXV7jX57gYGBhHp5gH2AfIR6f4SAe4N6fYCHhIKRgX58gIJ9gX6CgHt7gH+Af4B/foGCg3yAd5pth4SJf4KCgXyBg4aAf3+Agn5/lH93foZ9g3l/h6Oihn6Of4F9gn5/kYSIf4GAf4CCgHqAfnyBfYR8gYF+gX6Af4KEgX+Af4CAgn9/gIB/gIGBgIGBgYCAiYF/gIB/fIJ9emhzgH5+gICAgIJ/g39/hniOg4WCf4CEfoGBgX+Af31/fn1/foB+hHiDfYCCf4CBf4CAf39/doR7gIGAgX1+hH97fYCCgIWAf4GAgICAfoSAgIGDh32Df4GAgX+Af3x9fnt9gIF+jIF6foCAfoOAfHqCg3d7f4F+gHmLgICAgYB/eX+BgX+AgoCFgIiFgYCAgYB9gXyBgICAe3+AhH9+gHqFgH9/d4iYe359goJ/fH99gYKAgYB9f4CAgIF+eoCGfIJ7g4F/gH+Cf3+AfoCAgIJ/hYCEbniCfY2Lf3p7gICAdoJ8gX+Bf4B+hH+CgnyAhnqBfnyBgYCBeYR2hm6Fg4J8jYB9iXh/gYCBgn5+gIB/gX9/f4CAgoKBhouFgHqDf4F/goR8gYCDgoB/f4B/f3+BdoGEg3+AfoCBgH+DhX9/f4N6foGAfn+AgIB/gn2CfYJ/f5OHgYB/h4eGgH5/gX+AfnyGeIuCfoaLe4N+f36Bgn+Be4KGgIB/fXt/gYN8gn9/foB7gICBfYN9iYV/gIB6fH9+f4h0goJ/gIKAfIF/gn5+f4B/iIyMf4GAgX+Bf4V9fnSFe36KgYGGfIGBfIGKfnmHfoCAgn6EgX9/c4B3eX9/f4B/f4CAf4GCiXybf4GAgIGAf4J/g3+AgIF/eIB2foiDeoSAeXqBgYJ9gIGAgIGBfoCAfn2Bcn6Cfn6Ef3x7e4CDgYGBfIR/gIN9gIB/f4OBdH2HfoKAhoWCf3+AgIKBgICAgH+Bf3l+dYeGgYCBf4B/e32Be3iHhpCBgICAgX6CgIGAe3t/foCBgoGBgIGBgYB/gIKCh3x0hX5/hnOJc3d3gH5/eH6GdHuEgIOCeJJupY+GfH6EgH6AgIB/hX6DgoN7coaOf4KAg398gICAgIB/f4GBf36CdneFgIGIgH9/gXB+f3+AhoB/gYGAiIuGf3+Df4CAgYGBhIJ+gIB/e36EfX+AgX9/hICBg39+f4B/ent+gIOAhX6FgoF/hYJ8gIKAen2CfoB/gH2Ff4GBgX+AgIJ6f39/gIN/gYCAfnqNf3+BgX99goKAgYGGe3Z+goVlgYCBf39/gIN/gIJ4f4B/goGDf3uCgX+BgIF/e35/gYGAgYB9enJzgYB/fYV/gICCfHx9eoF/f35+goCEgIGAgIJ/gXV9h4F4gH6AfoJ/f3t9gXh6goKCfn1+jXKIfn5+gHuFfn6Bf4N7iICCf3+AgH+AgH+Bf4B/f3t4foKMg4B/gIKBeol8fYZ+gYGBgH+BeHqAdXx/hX6AgIF/f3+Af4OBf3+Ag4B/gIB/gn+Af3+AfoN/f4F/fn6CgYV9gH+BfIV9f4GFf4J9fYGAgYB/f4CCe4GBgIKBgn6Bfn6AfoCAg32Jc35tf35+fIKDfnx/gIGAgH+AfYJ7f4CBgoF9gYF/eHuBhn+DgH5/hIB+iol8gIN/foKBeoR6f4CBgYCBgIODhIF6f3+DfH+CgH+AgH+Bf4CAfn2Af3+AfoZ+fICBgH9/hYOBfXR/f3+Cf36DgYCAg4R/f4B+e35+hXx/f3t1gICAeX2FgYCAj3lvg32BgIOEfn59f4F+gH+AhoZ9hIiIgXV6gICAgIF/fn9/gYKAf4B/hX2Ce4KIhX6EgIGBgoF/f4CAhXOEeoN9gYGAf4CAgX+AfH98gIJ/goaBgoGBgIGAe3d+ioN9gH+AgYF/gYN9gH9/f31/f4B+g4J/gH6CgoaCf3x+gH6AhIJ+gX9+gIGAgH+ChX6CgIGBgH+Bdn+CgICBgIKAfoJ+gX6GhoeFgnuGf4CAfYJ+gH2AgoB/gIGBgICAgIODfYGAgoCDgX5/f4B/goB/gYB/gIGAgH99foF7hYGEgH+AgH2Bg319hXp8gIB7f398gn+Agn9+g3uCgn+Bgn6ChH2CgYB/goB+goF8gn5/f4J+f4B9gX6AgHp+fXmAfX2AfYB/f39+fn+Af3+AgIB/gH9+fIOCf4F/gICBg4F/gIF/gH+AgX6Af3x/g3qAgHxzgX9+gICAgYB/gYF/gH+Bf4GAgIF9f4B/goOBin2CgICBgH+AgIGBfH6Cf4CCgH6BgICAgX6BgH6Af3+DfYOAgYKBdXWKgX+Cg35+gX5/gYCBfIB/gIGEgH9/f36Cgn+AfoCAgH1/gIF/f4GBgH6Bgn+Af3+AfXx/gH9/hYN+f4B+gH9+f4GBgn16gYGBg4CGeoWCgIGBgoB/f3mFdXuEf4F7f4V/inSGcGRngICAf4GBgH9/gX1/gIB/f3+AgIB/f4CBdnJ2f499g4B/g39/goV+j3qBd4Fyf4CAeoOFhYF8gn9/gH+Af4KAf4GAh32LgoF+fXaYe4OJfoCCgYCAgYCAgICBfYSCgI6AgYKAgIKBiHeDi4OGgIGAg399g3yDgH2BgX+Ae32DgoV5hYR2fYN/fYKCe4KFfYSGdXd0enx8gX58gYF/hIN/gn6AgX+Cfnx9hHt/f4CAf4B/f4B/f4B/f3+GfoKAf4WKfXmEjH13e4GGf4GBiIGCg3x6hIh5gICAfIJ+fnd5gHl7g4J8hnx9gIR+hHt+g4SAgYF/gIGBgYB7gH2AfoB+foF/foGAf4B/gH+BgIKDgX+CgIB+gYB/gIF+gYJ/goGAgH9/gICAgIB/fIOAe4V0hIF/f36DfYN/fn+AhoR9fJOdf4GCgIGDf32Gf4CAgH+Afn+AgIGAgnyCgX6Af4GAfYKAhICAhH1+goB/f4OBf3+AgYCAgYCBfIF9gIKCin1/f4CAgYGBgH5+fnp9gICBgIV+f4R8fHuEhG91dH6DgYGAgIJ/foGBgX+Cg4l/fH2Lg35+fn5/hH9/h4CGcH5/f36Cfn2CgIKBfX2GgYF/goB/foCAgH99f4B/gYF/fXqIgICCgoCAhnJ8gniBjW6cgIB/gIKAf3yBfYd8g399gIKCgYCAf4OAgImFgIF/g3uEgH6CfoOCgH+AgYB/g5KXfnqAfoCBgYGAgX+Af4F+f4B+gX+Bf4CBf3+Ag36Cgn5/gIJ/gn5+f39/gIB/gIF7gH+Ag4SAf35/gICAg358f35/gG+Gf3+BfYOBgICBf3+CgoCAgHl+f4OEgYCBeXiCgIN+kmV7f4GAgH9+f4CAgIGAeYKDgn6BlIZ8bmp2gX9/gIKBgXx/foGAg4OIbH+Hf4CBgoB/fYl7gIKBf4x+kXyBf4KBhX16gH6Be36Bg4R6foJ8e4OFeH54gH99gYF/gICAg3x+gIKAgICAfYGCg3l9bXuAeH6LgYKChoB+g4N7goB/fX17eIWPgIN+gnl6fYiHiYWMgoJ/gXh/iYSJgICAhH+Bfn2AfH9+gId9gIGBf4GAgYGCgIGBfYJ/gYGAf4CBgH9+gICAf3+AiH6AgICAeYB9gId/gnyBf4B/gX2Agn6AhYCGhIeGf4B/gHyJf4CAf31/f4F/gICBgXuCgX6Agn+Bf4CBgIGAiYyFfoGAhH1+gn18g39/foODgICAgn6Bf4N+goh7j3aHgIB/gYGBf3x+gH1/fn+BdYKFgYCAgoB8fH6CgnJ6f4F/fXiQgYGAgH+AdYCDgIN/f4GBfn6HgX+AgX5+gIV8f4CBhH9+hoh8gISEf4F9hnxmfX1/gYF+gHx9gYCAgIJ+fn+CgH+AgH2Cg4B/g4GAgYJxf3+BgYCAfoCDhYOBd4OCgoGNgXRvgICAdod2gYCBg4CAhX6AfIByhnqAfn5/f39/WZtbf4J7gn2Adod+gYSKgICAgn5/fn9/gYJ/f36AgYGAgYB/g3V/f4KBgH1/eoCDgoCAgYGChX6DcY5/gn+AfoKBf3+CfH2AgH98gISAgIJ/gH+BgYCCfYF/f4OEgn+AeoaJfoCAf4GBiXWJc5F3gH+DfoJ9f4CBf4ODhYOAgIGAZ5OJf4F/hIB/foF+gX6AfoN/hYKBgIB8gX94jY93g4F/gYGAfYF9gn2AgICAhZCGf4N+gn+AgoJ/hHZ+g36ChHyHfoGChHeEfYGEf36BgIWDgYKAb3hzhniAgIB/gIGAgIKBhIF7f4GAgIGBgYKBgn5/gICAgoF9foCJfYJ9gI6Nf3h+f4CAgYCAgICBfn+Dh4F+gH+BgH9/cnhygX+AfIKBg4R+gX6AgIOAgIKEgIB/foJ5gIB+gH9/f4B/gYF/fHl9mHWUg4GBgICAiYCEhX+Me6V0f4CAgYB/f4F/fYB8f3+AgIOCfoKBgIF/hH+Ak21vgX6Hg3mDcXh1gICAdX+GdHmNgISCjWGVlYiDf4KDgYCAgYKAgXyDgIZ+iHh8foB+gn58f3+Af4CBf4F/gH+BiXuRh32FgYCAhpBwgYGAhn+AgYB+foKAhH2BfoKBgHyAhIR/gYCBe4CBg4CBgH1/gn+DhYB9foB/eIB+f3t/i4CCgoGAgoN+gIGAeYGHf36BgH+Df4KBf4CAgX1+gYGBgoB/gIB/fYGEg4J9gn2CgIB/gYGDhnp5mXKQf4F/gX+Af4CAhoOBgIGBfYSBgXmAgX9/gIGBgHqBgn+BgXyAbnuXf4CAe4OBgIN/e3l8fYJ9fn+AfYaCgYCAgIGAe2p9mYJ6fX9/gICCgYCCfnV2g4GHgIV/iniPgIJ/iYCCfoGAg4Fzh4CCgYGAgH9/gYCAf3+AgX19g3x5goJ/gX9/dY56fIWBgICAf4B/enyAc32KjHx0goB/gX9/gIF/f4CCgX9+gn5/gH6CgYCAf4KAgYCAgoCAfoKDgX+AfoR/fn6BgYB+f36Af4F/gIJ/hIB9f4CAf3+Afn5/gX98hoKHjnyIgH5/eoaMf35+gIKAf36AfpV6f35/goF/f4GBe3yBg4GEf3+ChICBhXlug4J/f4KAeYp6gH+AgH6Af4GAeoZ+gIGAfYl/gX+BgH9/gYGAgHyAgH6AeYeBfX6DgYCAhICCiHR+fn6AgX2BgH+Ag35/f4F/eoCChIN9enKPf4B/dnyNfn1/anV1gHx9gYKBfoF+fYB+gIB/hYN+e3qBdHt+gH9/gn+BgYGAgIKAgIGBdIaEeoaEgX2EgH5/goCAgICBfoCCfIB6f36AgoCAf4CBgH5/f3+AhoyDf3+AfnyAdHqFkIB4f3+Af4CAgIN/gnyAfn9/f4F/gYB+foGDgIKBgICAgYF9hICBgYGAgIGBe3+Cg3+Bf4CAgICAdIGDgIGAfoGBfYWBfYWGg3iDhn2AgoCBe4N+gH+AgICAfYB+gX+Ag4N9hIB/goCCf4GAgICAgH+AgIB/gH9+gH9+gIF+iX+Cf4CCgYCBgH97gX17gYJ8gH9+g39/g399g3x/gX6AgX+AgX6CgX5/gn5+g4F/goB9gYJ+gn9+gH59gXp7f3V9f4B+fn6BfoGAf4F/gIB+f39/f4GAfISCgYGAgIF/gYGBgYGAfoB+gH9/gXx/gHqBf357gH6AgIGAgYGBgICAf4F/gH+Bf3+Af4GAgIN/hX6Cf31+gH+Afn9/gX+Hfn+AgIGBf4CAgIGAgH+Af36Bf4V/gX9/fH6Dfn6BgoB/gH6AgoF/gIGCf4CCf4CAfn2BgX1/gIF/f3+Af4B/gIB/gH+AgIGAgYB/gHyBfoJ/hIJ+gH+AfoZ/gIGAf398gYB/iYKDeoSCgYF/gIGAcnN8fHeKgYJ/fIR/eJGDgoaTgYCAgoCAfn6AfYB/gIGAgIJ+gYB/gYCAe5KSen50gX2Agn6BgH59gHNuhnV5gYB/cIaKhYF+f3p/fnt/f4CAf4F+jXqEg4KBg3GKeXx8gICAgICBgYCBgn9/f4OAf4N8gYKBgYKAg32Ch313f4OCgoKBhHyEf36BgH+BfX6Ag4N+goN8gIOAfoGBeoJ/fIF3fH98fHt8gn59foJ+g4N/gIKCgoCBgoB/hHuDgYJ/f4GAf3+BgH9/foCCfoGAcYeBeXOOgYeDfXl+gIGAhYKAgYd/iYGCgX6Af4J9hH99eZOLgYF/hXt6foGBgXx0g4OBf3+BgH+AgYJ8f36AfYGAgoB/gH9+gIB/gn9/f4KCgX6CgIKCgIB/foCAfoGAgICAgH5/gH+AgICBf4CBfnuAiX+AfYODgIGAf4GBf3yBknF3fYGAf4OBhHuJf3+Bf4CAfoCCf3+Agn+EgYGAf4CCfoOAhYKBf31/hICBgYCCf4B/gYGAgoF/gIR9gIOBfoN1gYCBgYCBgICBgoB9f4B+f4GAgn18fn+AeXBfhH+Pf3+BhYB+foB/g3+CgoOFg3qGg3+Bf4CChoGAhYqBfYR+foCAeIOAgHyAfH6Gf36AgYF9f3+AgoCAfoGAgHqCmYF2gH+Agn+Bgn14fYOAhnmCgYCAgYGBgXp/hnt6g3+AgYSEgIGBfn+Af4Z9f4CBgomFf4CBgYiBf4F/goCBiHqJfnyAgYCAgX6BgX9/gYF/f4CBf4F/gYCCgIGBh32CgYF+goV+gH9/fYF+f4B+g4F7fX18gYd+f31/gIB/hIR6goGAfnmGfICBfIV/gIB/f3+DgX6ChH+BfoaEgIB/e3aIfoN9in5zgYCAfX6AgIB/gX+AgJKJgn9+mIBwhoV/f3+AgICAf3x/gYCAh3+IdXaNgYGAgX+CgIR9goF/goJ/foCHgYGAgn+Bf3+Af4GBgYN+foOBeYB5fHx2gH59goOAfoJ/gX2Cfn+Afn+Af4CCdnNziGqOe3h6foB/hoSDiH59f3+BgoB+f4yJg4OAg317fX+CiIV7gYN/fXiEgoCDgICAhn+CgX6Bf4GBf4iAgH9/gX9/gICBgH9+foB+gYCAgH+BgIKBgYGAgX6Agn+Af4CAfoCDhIqLfoV/f4GBf4B9gX97f4l1fnyEf4KEiIGCgICAfn2Cf4CBgH9/gX+Cg3+AgICAfoKBgX5/iIOCgH+AhIF/gHx+goB/goGBf4CAgYJ/gIF+g4J5jXN2gICBgX+BgH+Af4B/gYB+eIKGf4F/hH9+gH6EfYqRgIGAiICQgoCAf4CAhYGCgISBg3+BgH2DgH+BgH+BfIJ9gH+Bh4GAf5B6e4l+fIR9h355fIN+gH6Af4B8gH9/g4GBfn+Bg4F+gH2AhoGCgn58fIh9foB/gX99f4GChYKBgIJ9g3R8hn6Af4CCoItkgYGAgoJ+gn+BfIJ/foOBe4J/gICBh22igIOEgX2CeYODfIl9gYB/f36AfYF/gICBgICBgYCBg32Bg3+Df39/gHx/gIGGhIGBgIB/hXyFfYB1gn+AgIB/fn+Cf3p/gXx+g4OBgYCBgIGBgoCBgICAg3Z+gX9/fYKFgH6BgIB/gJKXjXB9dYSKf4J7f36AgIWElod7f39/eYmDfoCAgX+AfIR8f4CBgYJ/hoKBfYJ7goR6iX6QgICCgYKAgoJ/gHx/f4B/gIN9fYSBgYCAg4OBgIWSh4J5gISFe32Gh4l+eX6Af4GBfpl7gIJ/XFxviXWIgH+Bgn6Af4CBgn+Df4GBfoKBf4KAgn+Bf4CBhIKAeXqEfoB9iIOJf3p+gYCAf4CBf4CAgH6Ch4KLfX6Bfn6AfX94goCAgIODgoB/goGAgIKAhIR5gIF/dYRggICBfXqCgX9+foCBfIWEiICHf3+BgH+Ah4GChYqCg2h7gn+AgH+Cf4CBfH9/gYCAgn+Bf4F/g3eJhIGAcH+Nen2MhoF+iYiDgX+BhIKDmI+BgYKCg3yGhICGf4KCf3+AgIGBf32CfoR9hn2BgIKBgX6AgoF/gIB/f4GBfn6CfIKEjHyBgIGAgoh8goB/goZ8gIGDf4CChn2BfIR/f32Df4WBgIGAfoJ9hX6EfoB/gn2DgX2AgH+BfYF+gHyAhn+IgYCBgoSBgoGBhYOBfoCDgn+CgIGBgn+AgnyCgIF/gYJ8gYGBfoKCiIB/hoCIf4GBgYCDg36Ag3qSgH+AgICAgH+Ag4Z+gX+Af4SFg4N9f3+BgIGAf3aLgYF/gX1/eYiMgIF/gIKBgICBen91gIF/f3+BfIeAgIB+goB/dnxvgnZ5f3+Bf4F+hICBeXNkgH+Ef4V+g32CeoN8hoCBgH+BfniCgn+BgYB/gH+AgICBgIF/gIGAh399gICAf4CAhHyCfoaCgIGBgYCBfoCAe3+BgId4gICAgICBf4OAgIGAgIKAf4CAgIGAgH9/goKAgYCAhICBg4F/gYGCgIN/fnp6gYGAfoF/f39+f4KAhoJ7gYGCfYGBf357hYF9eod/in+Lfn9/hICFfX9/f4CBf4CBc4eAgHyAgYGAgYB/hoGBgYOEgIF/goGAdnKJgIF8f4GAeIhtf4F/gYCBgH+AeIODgH2CdYd8gH+AgICBf4CAgXt/gIB/eXyAgX98gH+AgX+ChH92gH+BgH6DgYB+f4F/gYCAfYB/g4iFfX2MgYB/hISGf32AdYKKfIN+gIGAfoGAgoKBf4CAf3+Bfnh8d4CEgIKAgICBf39/gIN/f4B/gICAen5+f36Cf4GAgn+AgYF/gIiGfX19gX+AgIKAgH9/gHtxgH5+gHt5gICAfH2AfX6AeYR3goCAgoCBgHyGfnt/gX+Af4N/gXuAfoOCgIF6gH6Af4F/gn6Cf4KAf4J/e3+AgoCCfn+Af4CAhYF+goCAfoF+fIaCfIeCe4N9h4GDgYCAhYCCgH6AgICAfoSCgIGAhYN/hIGAgoGDgH9/gYB/gIB/gYF/goF9g4F/gYJ/jXx+hICBf4CAgH57foJ8gYN/gHx9hX2ChH5/hX19gn+AgX9/gnt/gn2AgH+Agn9/gXt+gIB/gX9/hH2AhnZ8hnV5fYKBfoB+fn9/foF9fn6AgICAf36Ae4OCf3+BgH+BgIB+gIF/f4CBgICAfoCCfoOAe4WDgIB/f4CAgYB/gIGAgYGAf4GAf4B+gIB/gX9/g32Bf3yBf3yBgYKCh32Df4J/gIB/gIGAgX+BgYCBgICBf4GAgX+AeXuEgYCDfH+DgH+BgYGAgYKDf4GAgX+AgICCgX59f3+BgH6AgH9/f4F/f4B/gIJ/gIB+foKCfYGAgXyCf4OAfYSBgICBf32Bf4CAdIt5e4OAgH9/gn+BfXmHi3x4fYF+fIKBdYKChZWVgIGAgIGBgYCAfIN/f4CAfn+AgX+BgYGAi4uJfYCGgn5/gn9/hnh+e4KFgYyKfn+CgHx4iYKBf31/gH2CgIGAgX5/jHl+goSAfnx/eXx9f4CAgYGAgYCAgn+Af4GAfYF6gYF/gYN+gH9+d319foF/foCBeYeFgYCBf36Cf35/g4B/hYF9foSCfoOCeIF6fXt0f36Cfn5+gn1+gYCAhYKAgYGBgICBf4B/g4KEf3+AgICBf39/foCBgH+CgIGBgICBhHx7goV5gXp4f39/hoCCgIN+iHt9gIB/goN+goCAfH6EhIB/g315f4OAgHyAgoKBgYCAf3+AgoR/gIB/f4KBf4CBf4B/gICBg36AgICEf4CAfYCJf39/fYF+gYCAgYCAgYCBf3+CgH9+goCBgXp+h4B/fYiFgIF/gH9/fHmCfHZ9gn6DgIB7hYKBgH+AgX+Bfn2CgH+AgoCBf4GAf4GAfoOAhYGAf3yBgoKAg4KDgICAgYGBgIGBgYF/gYV9eYCGfoB+foGAfICBf4WAgH+AgYCBgIB+gH9/d4qiiH6FgH+Ahn1+eoCCgYCBhYCDiHeChn+CgIKBhISBgIeDf4J/fYOCeod9f3yAd3uGgIB/g4GAfoB/gIB/gX6Afnl8hYl5gIF/gICAfoF+eoKBgXyDf4B/f36AgH9+enqAgYCAhICCgYCBgIF/f4SCgICAfIV/fn2Bg36DfYR+gX5/g29wf32BfoGAgYCAg3+AgX+Af39+gH9/f36Cgn5/inyHgH9/hIV+gH2BfoCAfYF/gYV8fn58gIR8gH1+f4CBgXuCf3+Aeo2EfYOAe4d/gX9/gn6Cgn+AgIKBeYd+goCBfX2Me4J+Y5eGgIGAfoGAfoB/gYCAhYOKgX5/bHh+hoyFgICAgoF/gX2AgIF+h4CFe3uDf4CAgX+Af4CBgIJ/f399f3lxgIKBfYODgX6BgoCAhYF9foKCeX91fn17gH9+g4CAgIF9gIOBgYJ/f4CAf4CCfnN1hnt+hHp9gICAhYCDiHx/gX9/g4B+f3yGgoB/hH18foOAgXx8gYGBeHx+goKDgICAh4F/foB/f4KAf3qGgYCAgIR+gH6CgICCfX98gX+AgICAfoCAgYCAf4CAgoCAgIB/gn+EhIGFfIeCgIB/f4R7g397gIV+fXZ5gn2Eg4F/gH+BfX+AgICBfoCAf4CBgICAgIJ/f4J/gH9/e4B+f3+Ag4J/gHt+goGBh3+EgH9/gYGBgIR9hIN9bYp1f4B/foGAf4GAf4KAf4CAfX+Ef4F/goF/gX+Bg4iHgYCBg4WDgYGBgX+AiICBgIF/gICBhH6DgH+AgoGCe4KAf3+Bg4V/fYh/doWDfoGBgoKAfoN+gHuCfoZ+f4CBfoB/gH+Bg4KAfnyChYCBgn9/foaAf4CAgYCAgX6Bg4GCiHqAfnlzgYt/f4GBf36LgIGBhIGBgYCAfYJ+e4SCfIZ/gIB/kXmTfoOAg3uDgn+DfYF1gIGAgHx/f4J+gH6BgH+AgYB/gX1+goN+gX9/gH+Ah3qCgYGAgIGBi3iLinV/gn9/gICAfn+Cfn2Agn2CgYCCf4GBg4CBgX+Bf4GBgXx7gX2BgIOAgYF/gICBenV1hHqIhHaLf4J+fn+BfIKDl4Jwf4GAgIOMf36AhH6AeoODgX6BgIKAhYJ/fYJ+f4B/dnGUgH6AgIJ+hYR/gHyBf4CAhYOAfYSBgH+AhIB/e4OKhIR5goqAe3x9doWFen+AfYOAeZJ5gIOBmJiIeHqFgIGAf4CAgIKDgICBf4F/f39+goJ/gX5+f4GBgX+BenyBf398gnp0f36AgYCCgIGBgYCBgoJ+foSEgICBfn+AgIF4gICBgoSBhIF/gH+Agn+Cfn+BgX+Ai3yCgH9+gHt9fn9/gYB/eYZ8goCFgH6CgICAg3+Bg4x9fm2Bf4CAgIGCgH+Bf4OAgYB/foCEf4KBhYKChYB/dIOJg36Ch3l+hIeHgn+BiYd3fXt7hYGCgYCAgX99f4OCgYGAgIKBf32BfYOAgYCBf4CAf3yBgYF/gICBgIN/fn+CfYV5iXx+gn9/hoCBgoKAen+Bf4F/hYCAgnF7foGBgH6Bfn+FgH6AfIR9hX6Bf4F/g3+BfX+Bg4CAfYKAf31/hICCgYCAf36Bf4J/i3qGfYZ/gYCBgIB9gICAgICCgYGAf4N9gH9/fYGAhoF4hIGCgYGBgoGDgoB/gX+Hf4GAgYB/gIGBg4F+f4CAfoaGgYWAf4B/gIB/eHx/gH+AgH2Bg4yCgYCBhH6BgIGAgoeDgYJ+f4CBfYaCgYGAgYGBhZKDbHmRfoOCgH9/hH+AjoR6gX+BfoWAf36CfYF9hYCEg3+AfXyHgYCAf4GAgIB+gYGBgH5/gIKBgYCAgYF/gICAhHh/f4x9gYCBf4F/f35+fYGAfYyGgX+AgX9/gIGAgH+AfoB/gX9/fYOAgIGBg4GAgIB+goGCg4J/goB/hH2Cf3p/gX9+fn9/fX56f4GBg4R+hIKAfoKAf39/g4KAeoCCg32BfX+AiXqBfn9+f4GBgH6BfneJgH6AgX2AgYGBfYR9fn6Af4F/gICAfnuJf4J9f4CAend2fn6BgIGBfn+AfoZ/gIGCf3Z7gYCBhIF/f4GBfn6BgX+BfHqAgnxygoCAg3+BfX97gH+Cf32DgIGAf4V+f4CAfoR+jYFthYGCgoCAiIN5f3yAfICLfoOAf4OBfoJ/goR/foN/f3p/gnqBg35/f4B+gICBgYGBgoF+gYCAhn5+fXt8f32AgICAfoCCf3+BdYV7gH1+f4B/gICBgYCBfId8gn5+dnaFgICBgXx+gH9+cX6IgICAf4F/g4CFf3yBf3+AgoR8fnx+f4KBgYF9gH6AgIF/g36BgIGAf4CCdoZ6gICCgYCBgIF/iX59f39/gX6AfYOBeYeDfX98g4GDgICAiIGDfnx/gIJ/foKAgYF/hYODgX9/gH+AgX+Af4CBgYB/gYN8gYKAgYN/g4OAh3p+hH6AgH+Bf4B+f4GAg4KFeX18iXuDhHx+hHx7gn6Ag3x+gnp8gX16gn5+gXt/gXl9f4CAf3+Bf36Ago2GhY+HeX+CfH+AfYF/fICAgIB/foCAf4F/fIOBgYB/gIF/goGBgYCBf3+AgH+AfIGAfIV/foSFgIGAgIB/gYCAgICAf3+AgICBf4CAfoF/h4B+gYF+f31/f35/goB/hn2Cf4KBgICBgICBgIGAgICAgYCCf4GAfYOBgXN6f36Bf3+AgYJ+gIB/g4OEgn9/gYCAgH+Ag398gYGAf4CAgICAgICBgICAf4CBgX+AfoOAf4J/enyCf4CAfoN/g4GAfYODgX6Af4OEfoJ/gIF/gYCBeoR/gYl7fn6Ae3yBeoFyhod/gIGBgICBf3+CfYGAf39+gIF+gIB/gYGBg4h9fH6Ogn6AgX6Agn9+fIKEh4l6gYB/i3p3g4OJf36Af3+BgX+AgYB/iHt9gYOCf399en+BgIKAgYGBgH+BgH6Bf4B+f398gYCBgoJ9gH1/eYJ9f4F/fH9+eYd9gX9/gICCgX9+goGAg4F/foKAf4GBfIF1f39+gH6CgHx/gYR9gn+Agn+Bf4OBg4J+gIJ/fYSFgIF/gIKBgH+Af4CAf3+BgIGBj3qBhH6AhoJ6hoB9gYB/g3+DgX+BgXt6gH9/goN+goB/fnqFgoGAgXx5f4KAfnyBgn+AgYCCgYGAhoSDgICAf4KBf4CDgX9/foKBhX2Af4CAf3+BgH9/gX+BfoB9fn+BgoKAf39/f3+Af4GBg3+BhH+Ag3+Bf4WCf4B+gX+Afnx+fXh1gn6Bfn5+fYh/gICAfoF/f4B/f4GAgIGCgIF/gIB/gIF/gn9/fnuCgYKAgX+BgoB/goJ+gYGBfoJ+gIKAfn6EgX+BgH+AfYGCe4iDf4GAf4GCgIN/gH9/gZCYhH6EgICAfoZ/fIKEgoCChX2AhXp/e4R/foKAf4V+gIODgYOAfoOAe4V7f36AfHuAf39/gYSBgICBgYB/gX+Af3x8fn2EgX+BgoF/f4J+fIR8foGBgYKAfnp+f35/fH9/goCBg4CDgIGCf4CBgoGDf4F/foR8f4CAiXl8foR/gX+Afnl0f39/gYCBgH9/gXx+gYCAf4F/gIGBgYCBgoB+f32BgH9+g4R7f39/fYB/fIB+f4SAfX99gIN/gn6AgICAfnx/gX+BgoCBf32AfISAgH9/gIGDgn2BgH+Bf4F/gYCBe4R2fX2AfIiFgYCAgICAgYB/gIGAfH+Agn+BdXuHh4V+gICAgn+Cfn2BgH+Ag36EfICCgYCAgn+BgIB/goJ/f39/eYV9foF+fIF9gICCgIB/goGAf4OAfX55f39+goB+g4F/goKBf4GCf4B/gH+BgH+CkZOZhH9+hX+Bf4B+gICDgXp/gICAgoJ+fnuEg4B/gn99f4GAfnuBg39/eYN9gYCAgICAhICDgH5/fYJ/f3mGf4CAf4h1f4CBgX9/fn97gYCEgH6Af39+gICAgH+BgIGAf4CBhIGChH+Bf4WBf4B/f4F9gn98f4SAe3t8f3+AfYWBf4B/f32BgIGAgICBf4CCf4GCf4CAfoGAgn9/fX57f4GAgoCAfn2Af4KAg36BgICAgYGBgYGChICAd4aAgH+AgX+AgYOBfYWBf4B/gICBfoB/f4OBgIGBeX2BgYKCgIKAgX+Afn+Ahn+AfIJ/g4CChHuBf3+BfoSBen2AgICAf4WAgoF/g4OBfX1/gYB+fYSAfn2AfomEf4B/fn5/gICBgYKAgH5/g3+CgoB+goWDf4CAgYCAgn9/hIF/gHWAf3p6gIiJf4CBcnmZgIGAgoJ/gYF/foR/foOCfYOAgH9/g4WFf4KAfXyEhH2Be3x+f4GBf3+BfoKAgXt/f4CAgYCAgX5+e4aBf4B/gICBhXp9goCCgICCiXqCgnyAgYCBf3+AgH6BgH1/gnuBgn6CgYCAgYGBgoGAf4F/f3+BgYB+gYGDgYF/gIF/e31vgYGAi3tzgIF/f3+AfYGCcHeBgYB/f3yGf4CBgX+Agn+Ff4CBgYOAgoGAfIOCf4CBf3p8fX+DgYF+g4GAf36Bf4GAg4CBgIKDgYGCgoGBcoB7foV8g4h9fn6AfXyAfYJ4fYB/hW5+gYKAmZCReISAgYB/gn+BgIKCfoCDf4CBe4F9f4GCgn6AgICAg4F/fH2Bf35/f398fYCBgYCAfoCCf36AgoB+fYOCfn6Bf3+CgoB9gH5/f4OAgoCAgX9/g3+ChICDgYCAi36egH+BhoB9gH9+f3+AfIKAgX+EgH+Agn+AgH6Cg4h9e3iDgH+Af4N/f4GAf4KBgH+BfnuAfoF/fYt1gYB/fYOFf3+FhHiAf4GEg32BhoB7fH59g4GCgYKBf36Af4GAgX5/f4OCf3+BfoF+gX6CgIB/fn2AgICAgIB+f4KAgH+AgIVwhX59gIKAhH9+gYJ+fYCAf36AhH+Bf2p7gIN/f36AfnyEgYCBfoJ/goOBf4J/g32Ff3+BgIF+f4KAf4CAgoCBgICAfn+Cgn+ChYF7foWAgX+Cf3+AgoB/gICBgICAgIJ7gIGBf4OBeoR+fIV+f4GAgX+AgoGAfX+CgICAfoCAgH+DgX9/gX+Af4Z/foaGfoN/gIGAfoV+gICAfn2AhYWDfoKAg4CAgIGBgISEf4KCgH+CeoxzgH99gIF/hImGeH+NfoOBgH+BgYCAf5GYf3+DgYR/gH6Afn5/gX+CgYB/fn2DgoF/gYCAgX+AgYF/gH6Bf4F/gYB/gIGBfoCAjHmEiYOAgYCAf3+AgH9/f4J+f4aIfoCAgH9/f4KAf4J/gICBf36BfYN/gH+Ag4GAgICBgYOChICAgIKBg4CBhoJ/g4CAfYR7fHx7gIN+f4SAgn+Bf4R/fn9/f4SAfHqAgX+Cf36AhH2Bf39/f36AgIKCgHmFf36AfHuAgICAfoN9f4B/f4KAgYB/g3+CfoJ9gIGAjXqOgICAgYGBgYCBfoiCgYJ+hHyBgYGBfn6CgYGAf3+AgYGAe36BfId7hH9/goGBfYF/gYCAgH+AgYB/f4F+f3+DfIJ/fnKAhYGCgIB+hoF6gH5+goGGfoOAgIGAf4KBg4GCf4F/fHp/hH9+goB6gYGBgYCCgIB/gYN/f4B/hH1+fH5/f36AgICBfn6Df4F/fIB4gX2AgH+BgYB/f3+AgIeGgn5+enyDf3+AgH2AgYCBenuCgH9/goF/goB/fX6CgICAgIOCf32BfoKAfoSCgICAgICBg4CBgIKBgYCBe4SAgYGCf4CAf4CAhnyCgYGAgYCAf4KCcYeAf4N7goGDgYCChX6Bf4B+gIB/gIGAgICBhIJ/gYB/goGAgIB/gH9/gH+Bg4N/hIR/g4KAgYSDgXp+hIKAgYCBgYCAgYF/hIGEgoGCgXyCgnl/gn58gn1/gn2Agnt6gX99gIB9fYGBg4mBfn+Bf35/f3+AfYSDfYSCfX+CfoCAfX9/fYB9gH+AgYB/gYB/f4J/gIGAgYGAgICAgYGBgIGAgIF/fYF/fYR+foOCf4GAf4B/gYB/f4B/gIGAgICAf39/f39+gX5+gYB+f36Cfn6Cg4GAgn2Bf4F/gIF/f4GAgYCCgoCAgH+Cf4F/gYGCg4WBf3+Bfn+Df4KBgYJ+g4KEf4CAf4B/gH+Bgn59f4CAgH+Af39/f39+f4GCgH+BgX99fYN/f4F+e3x/gYGAgH+AgYCAfod/f4CBgoOAf4KBgYGAgX+BeIV9fYJ+gHyAe3t/goF8gYN/gH9/gYF/gX+AgIJ/gIF/f39/gYCBgYCBgYKBfn2Fgn2Dgn+BgICAf4GAhYSFf4GBf3uIfH+Lf35/fn6Df4GBgH6AfoSEgoKAfYKAfYF/gIGAgYF/gYGAg4CBgIB/f399gIF/gIN9f39/fIJ+fH99f4B9f4J6gX+BgX6CgX9/goB/g4F/gIJ/f4KBfn97f4B/f3+DgH99gISBgn+AgoCAgICAgoCCgIKAf4KFf4B+gIGCf4CBf4GCgX+BgYGBhoB9goCCg39+hYF/gIB/gYCCgH6GgXt8gX+Af4GAgX5/gH6Bg4CAg318foKAgX6Cg4GBgIKAgn+BeoiFf39/f4N+f3yCf3+AgX+Cg3+Bf3+DgH6BgYCBf4CCfH97g36Bf3+BgH+BgYCAgX+AgX+Cg4OCg4B/f4N/gYF+gIGAf36Afn57gYCCgICAfod4gH+AgH5/f3+BgH+Af4KBf4B/foJ/f4OAhH9/f39+goKCgoCAgICBgoCAgIB/gIF/gYOAf32Af4F/f4CBfoGBf4WCgH5/f3+BfYJ/gIB+goWAg3+AgIGBfI+EhYOEgoCBgnyAg3qAfYSBgIOCfIR+g4N/gYGBfoKAfIJ9gX5+hIN3f3+BgISCgYGBgH+Af4CAf3x/gH6Df4CAf4CAf4KAfoF/foKCf3+Bf31/gX9/foGAgn+BhYGCgYCAf4CAgYGCgH+BgIF+f4CCgoB9f3+Agn9/fX17gICCf39/goGBgX18goCBgX2Bf4B/gX+Dgn6BgX17gH6Ag4J9fn+Be4B/eoF9fYJ+foB+goN8gX6AfoCBf3t/fYB/gX6Ae3l9doZ4gIGAf4OCgnuBfYCAfoOBgIB/fYN1f3uAgIOAgIGAgIKBfoCAgYGBf4GDgn6AfYGFhIODgICAgn2If4CCgYB/hXp9fYGAgIN/gICAf3+AgYF+gH5+e4OAgIB/foB7gX+Bgn+Ag4CAfoGAf4F9gH5/goOBgX+BgoCCf4OCgICBfoCAgYGCg4B/g36AhIGAfoB/gX6BgXx+gYCAf4B/gH6CgoCAgX59f4J/gH6Agn+Be4F8gICCgH+AfoGCgYGAgIOBfnyDgICAfotyf3+Af3+BgIB7g4GBgX5/fn1/gIGBgICAf4GAf4CBgn+Dg4CCgICCgYF+f4B/gIB8foOBf3+BgYCAfYZ+gH+Af3+Af3+AgH9/f4ODf4CCgYB/gIJ+gn99fX98gH+BgoN/f35+gICDgYCAgYCAgYF/gIJ/g4GAf4GAfoF+f4CAf4GAfYOCgH+AgIGBfH98fYSBgX9+fH2AgYGAgIJ9gYGAgICCgoCCgoOCgYGCgXyAgoGBgIKBf3uAgH6BfYR/hYN/hIN/f3yAg4KAf4OAf35+fX6GgH+Bf4GBgH+BgISDfX+BgX2AgX6BhIF/gYCCgICAf4CBgX+AgXqDf359gYGKgYF/f36EgIB/goGBgIF/foF/f4SCfYJ/f4J/hICAfoOAe4KDgXx/fnx/gYB/fn1/foKAgH2AgH+BgICAf3x/f4WCgH+Af3+BgX2AgX6CgH6AfIJyf3+Bgn+BgH+Afn5/fn5+g4CAgn6CgICBgYGAgX+Bf3+Bfn+Cf36AgYGBgYF+gICAfoF3gIF/hn92gIJ/f4CBg4N/d36Gf3+Af36CfoCBgn+AiHyFgYB/gIKAg39/goKHf3t/goCBfn2AfoF+gYB+f32AgYCAgoGBfoKCgICAhIF/fH18fIV/hYR8foGAgn59fIN+gIKBgXmDgoGChYOGeIN+gH9/gX+Af4CCf4KCf4B/fH99gX+Bgn9+gYGAg4CAg32Efn+Af4F+f3+BgoCBgIGBgYCBgYB9foKBgH+Af35/gYB+gYCBf4F/g4CBf399gYCBgoB7gX9/gX+JgH1/hn9/f397f4GBfoOAf36BgICBgH+BgH+Cg4OBfX2BgIF/gIN+gX6BfoJ+gYGAfX2DgYGAfYeBg4KBgIGGf3+BgnyDfYSAgICCgn9+gYB+hIGBgYKCgH5/gIGBgn+AfIKDf35/f4J+gH6BfoGBf32AgX+AgICAfoR+fn+BgoF5gYGCgYCBgH5/gYSBf32CgYB/goCAgo6AgIGBfn6BgHyDf4GAfYN+gH5/gYF/gX+Df36BgYCAfoN/gH5/g4CCgIKBfn6Cf3+CgYJ6gIGAgoGBgH9+f4CBgX+Bf4F/gIF+gH+Af4J/e4OHe4J/gICAgYCCgoB9gIKCgH+AgX+BgYKBgX+BgX+BhIN6gIWEf4CAf4B+fYF4f4GAf3+Ag4OBgYCBgn6AgH+Af4KBgYGAgH+AhYN4gYCAf36Ag4ODfIGDf4GBgIGBgoGCfIOLgoCAgoN/gH6AgXuAgH6Dgn6Bf3+CfoB/f4F/f4B/gICBf32Df4B/gYKAgIB/f4CAiH2FhoSCgICBgYF/gYF/fYF/g4KCf4CAgICAgYKBgIGAgIF/gICBf4N/gIGAgn+AgIB/goGDgoB/g4GAgn+BhoKAgoGAe4d4fIB9fYOAfISAgYGAf4N/f39/fYSBfHx8gH6Af4CBgn+AfYGBgIB/f4CBgH2Gf4CAfHx/gIB/f4KAgIGBf4GBf4KBg4GDgYB9f4F/hYCLf4CAgIB/gIGBhYGBgIJ+gICAgoB/gH6EfoCAfn1/gICAfYF+foaGg4KDgn+AgIJ/gH+BgH6Af4F/goF9f32Cf4J/gHaKg4KBgX+Ag4F7gX2BhICCf4KAf4KBfoKAgYCAf4CAf3yBhYF/g4B9f4B/gH9/gYGBg4F/gYGAgX9/fYKAf31/foCAfn+CgH+AgoJ8gn9/f4CAgIB/gICBf4OEhH6Afn6AgX9/gH6AgX9/fXyAgYCBg3yAg4B/f36Af3+BfXyDf36AgYKBgoJ/gICBf4GAgn9/gIGAf4CBgniJgICAgX+AgYGAg36AgIB/gICAgYKBbpN6foF+hYB8gIF/g4GAgX+BgICAf4OBgIF+hICBgYB/f4GCgICAf4CBgIB+hIR9hIOCgIOBgIWBg3t6foF/goGAhIKAhIF/ioGBiIGFgH16hHx8gn18gnx/gn5+gX17gH18f32Af4CBf4WAf35/f36Bfn+Bfn+BfoCBfX+DfoCBe4GAfICAf4GBgIKBfn9/gIGBgICAgH+BgIGBgIB/gH+BgICBfYN/f4J+gIOCf4CBf4CAgYB/f4B/gYCAgH+AgYCAfoB/gYCCgIKAf4CBgH9/g4CBf4eDgIGAf4GAf4GAgYF/f4CBgX+AgH+AgYKCgISGgoCBgYCAgYGAgIJ/gH+BgX+Agn5+gX+AgX99goGBgICAgX9/f3+BfXp9f4GAgIB/gIKAgIB+f36AfoJ/foGBgYCBf4N/f3+AgIOBfoN+f3+Af4GBeYF7foF+gXuCfXuAgIGAgYKAgIGAgH+BgIGBgIGAgH+AgICAgIF/gH+BgIOBfoCCgX6Dg36Ef4CCfoCCg4OCgICAfHqDe3qGf4CCgIGBgH+Af4CAfoqJhYGAf4J/fIGBfoF+gYKAgICCgH6BgH+Bf36AgH6AhYF8f36AfYGBfH95gYB/gIGAgIGAgIJ/goCBg4GAg3+Af4OBgIJ/fYJ6gIGAgH6Bfnx+fIiEg3+BgoCBgIF+goCBgYGAfoOCgX+AgIKFgICAf4CCgYCBgYCCg4B9hIKAhIF/g4F/foB+gn6Bf3+AgH2AgYB/f4J/gYB9gH2Bg3+AgoB9gIJ/f32Bg35/gICAgoCChn98gICBf4GBf3yBf4F/gYF8f4ODgICAf4CAgIKDgH6BfXp7g36DgYCAgICCf3+Cg39+goCBhISChICBgYCAgIGAgIB+gICAgX98gYCDgICBf4V8gX+BgIB+fn6AgYF/gIKDgYB/gICAf4KAhIOAf3yBhIWHgIGBgIB/gICCf4CBgYKAgIKBf3yAgH+AgIGBf4GBfoKCgH5/gIF/e4OAgYF/gYCBgIF9gX9+gIN9hYOBgYCAf3uBgXl+foOBf4J/fYSAhIJ/gYOBf4OCfoJ9f4CAfoOAgICAgoKAgoKAgYGAf4CAf31/f36DgYB+goKBf4F/gIJ+f4GBgIF/gH5/gICAfYF/gn5/goGCgYGAgH+Ag4CBgIF/f4J+f36BgIB/gIGAgn9/f4B9f3+AgICBgH+Af353f35/gICBf4CAgICAgH+AgX16fn2AgoJ9fn+Aen99fIJ/fICBf4CAgYN+gn2BfYCBgISBfoGCgn+AfYF9h3Z6gX9/fYqGgnyCfX+CgIJ/gICCfYJ8gHyBgIGBgICAgICAgX9+gH+Afn+Bgn2Efn+BgoKDgYB+fnqFf3+Af36BiX14foGBgIB/gYCDf35+gn9+fn6AfoB/f319gYF/gIB/goGAg4GAgYJ/foF9f36Bg4SDg3+BgYGCgYKBgIB+gICBgn+Cg4GBhIF/goF/gIKAgH+AgXyAgH9/f4B+gH6Ag4GAgX5+gIJ/gH6CgoCAfoGAgIKAgYCAeoiHgH+BfoF/fn+DgH+AhHSNf3+AgICCgIB9hYCBgH1+gHx/gICAgH+BgYGAgYF/goCDhIWAf3+AgICAgH9/gIF9foKAf4CBf4CAfoN8gICAfn+Af4GBgICAf4GAfn+DgIGBfoJ/g4F9gH5+gIB/g4CAf31/foKFgoCBf4CAgYCBgYKAgYCBfn+AfoCAf4CBgIKBgIKCgIB+gn+Bf39/fYR/gYB/f4CBgICBf4J/f3+Cf4B/gX+AgoOAgICCgXt/f3+AfoSAgHuBf4GAfYZ/hIGBgod/f3uAgoGAfYGAgICBfHuGf4GAgYB/goCBhIODf36Af35+gn6BhIN+gYGCgH9/gYCCg4B/gX2Bf3yAgH+Gf4CAgICDgIGAg4KAgICAgIJ/goCBfoN+gH+AgIKCf4OBeoSBgHx/f31+f4CBf3+BgIOBgX+AgICBgYCAf36Bf4GAgICAf3+Bf3yAgH+CgH6BfYJ5foOAgX9/f4B/foCAfn1+gH1/g4GBgH+AgX+AgYCBgIGBfoCBfn9+goCCgH+BgIGBgYB9gIGBg4F8f4KAfn+BhIJ9fn+Bf4B/gH6Cf4CCgn9/hYCDgIF+gIOBgoCAhYGFgXuAgH6BgH+CgH55goGBfn+AgICBg4CBgYGCgIF/gYB/foF+foJ/g4N+fn6AgX58fYCAgH+AgYCCfYCBgoCFeYF4gYGAgICAgX+AfoGDgIGBf4CAgYCDf3yCf4CBgYB/hHyDf39/f4J/foGDgH+AgIGBf36AgIB/foGBfn+BfoCCgoCBgH+CgIOAgoCBgH98hH+CgYF9gH+BfX+FgIGChYF/gIF5gH9+fYKAgH2Cf39/gYGAf3+AhIJ+f36BgICAgIB8gYKAfoKAgH9/f3+BgIKBf4OChIOBgoCEf4F/f3yAfoF/gYGBg4B/gIGAg4GBgoCAf3+Bf4OAgX59f4CBfn5/foN+f36CgYCBfn6BgIF/gH9+fIN+foCBg4J/gYOEgn19f3+AfIeGfn+Cf4B/gH6BhImEgIGBf36AfnyCgYB/f4J/gXx+f4GAgn6Ef39/gYB/f4GAgH+AhX+CgICBf3+Bf32AgYF9gICBgH+Bf4GAgn+AgIF/gIGAgH5+gYCAf4KBfYWEfYSDgICCg4B/gn6AfYKDf4B9foKAf36AgH6BgYCCgYF8gIGCgIGAgYB+foJ9f4CAfn6BgoCAfoCAg4GBgH+AfoKBgH+BgYGAh3yEf39+gH6BgoF/f4CBf4OBf4CAgYJ+f4GEf3+AgYJ+fn5/gHqCgX2BgICAfoCAgYF/gIF/gIF/gIKAgH99gIB/goCCgIGAf4GAgoCDg4OBgYGBf3+Bgn+AgIOAgoGAgICBgYB/gIGAgIF9gICAgYCAfoB/gYCBgoB/gX9/gISGgoGBgYGAgoGAg4GCg3+AfIR9fn9/gIF/fYJ+gYB/gIB/fn+BfIOAgH18f35/fX+AgH9+fn6BgH9/f4KDgH6Cf4CBgH+BgoB+fYJ+gIGCgYCAgICAg4KAgH9+gH+AgoGGgH+AgICBgYKAhYB+gICAf4F/gYF/gX6DgYGCfoCBgH+AfIOAf4OCgYCCgoCAfoCBgYCAfn+AgIB/gIB/gHyDfoKAgXyGgX+AgH9/gYB9gHyBgYGAgYGAf4F/gIKBgoCAgIF/fn6Bg3+AgX+BgIGBgYCAf4F/hoF/f4F/f3x/fYKAf3+AgYGAf36DgYF/gIF+f358gICBf4B/gIB/gX+EhICBgICBf4CAgH5+gn+Af36AgYB/f39+gn+Bf4CCgX9/fXx/gIB/foGAgIKBgH+AgIB/gn9/gYKAf4GAf3uBf4J/gIF+gIF8gX6Bf4B/gICAf4CBkoh0foN+iHl4gX+CgX+Af4CBgYGAgIKBgIB+g4KBgX9/gIGAgYB+f4B/f39/h4CBhIKAgYSDgIOAbI2HhYiDhoSAhIJ/hIOBjXt8hH59g397gYB8gX99gX6AgX2AgH58gIB+f39/gH6AfnyBfX6CfYCAfX+AfoCAfn6AfIGDfH+EfHuCen19gYB+gH2AgX9/f4R+gX9/f4F/gIF/gICBgICAgYCAgIGAgYGAgYCBgIGAf4B+gIB/gX+AgIB+f3+AfoB+gIB/gIB/foB+gH+CfoCCgIB/goaFf4B/gIB+f4CAgYKAgICAgIGBf4CBg4GCgICDgICBgICBgIB/gH+CgH+CgYKCgX6AgYF/gH9+f4GBgICBfoGBgYF/gn98gYGAgYB+gIGAgIB/f39/gIF/f39/gIB/f4GBgX+AgIKBf4F/gH+AgH+BeoB8f4B/gH2CfX1/gIGAgYCAgICBf4GAgYGBgIGAgH9/gX9/fIF9gICBf4GAgIGCgn2AhHuHgYGBgIF/gIKCgIGAfHt/e3yGgIB/f3+BgH+CgX6BiH9/goN/f4CCf4GBf4CBgIGAf4CCgn2Bf39/f39/f36Ahn96gH+AfoF/gXt4f4GAgYGBgYB+gYCAgX+AgoB+gYGBf4KAf4KBgH97gIF/gH6BgXx/hYSBgX6Agn+Bf4F/gYF/f4GAf4KEgYF+f4B+gH+Af4KEgIGBgYKCgX+AgX+BgoB/goF/gIGAgH+BgH9+gH5/gIB/foGBf35+f4CAgoGAgX58f4KBgH6AgYCAgH9/goCFf4aBgICAgIJ+f3yCgYCChIJ6gICBfn+Cf3+Af4GBf3yAgHh6iH6FgICCgYGAgYGBgoB+gn+Bg4F/g4N/f4B+gYB/gYCAgH9/gYB/f4GCf4GAf4J8f3+Af4B/fYCBgIF/foGDgIGBgICBgn+BhoB9fn9+hYmJgH9/f4F/gYB/gIF/f4SAgYJ/f36BgICAgH+BgICBgIKAgYB+gH9+fYGAgn5/f4CBgICAgIF/goB8hIKCgoCBgX5/gHx+gIOAgIOBf4OAhIJ8g4SBfoKAfYJ+f39/foF/gIB/goOBhoKEgICAgYGAgH2AgYB/gYB+f4F/f4KBf4CAfIGCgICBgIF/f4CAfYJ/gYCAg3+CgH+Af4GBgYGDgICBgoB+foCAgX+AgH+BgICDfoB/f4CBf3+AgIF/fn56gYCCgYB/gn9/gYJ/gH+Bgn59gH+AgYF9fn+Afn1+f4CAfYKAfX+EgoJ+gXyCfH+AfoSAhIOAgn6AeX6Ah4CEf4GBiH6Ag3p/f39/gIOAfoCAfX9/fnuAgYGAgICAgICAgH9/foB/gIOBgn2FgYGDgYKBf4CBenyFf4GCgICCg4B+foGAf4GAgH6Af4B/hH9+gICAf4J/fn58gIGBgYGAgX+BgYCAf4OBgIB9gH1/g4OCgYCBf4B+f4GBgYB/gIGCgIGBgX9/goGCg4CAgH+AgX+BgH+BgYCAgIB/f36BgoCBgn99foGBf32Agn5/f4F+f3+AgIB+hoJ9gIB+gIKBfoGEf4KAhXmJgH+AgIB/gIB+h4R/gX19g3uBgICBgIGCf4KAgH+Agn6Bg4CAgYCAgYF/gH5/f4B/foF/gX9/gYCCgIJ/f35/f36BgX9/gIF/gYGBfH6EgIB/gn+BhIJ8f4CAf4GBhIR+f35/gH+Jf4F+f4CAf3+AgISBg4F/f3+Bf4B+gH5/gIGBgICAgH+AgICAhICCfYOBgn+Af3+BgICAf4CBf39/gYCBf4GAgoF+goGDgHx/gICBf4GAf32AgH6Af4OBg4SAgYR+gH2Cg4N/foKAgH9+fHyCgICCgICAf4GAgoaFf36BgX1/gn6Cg4F/g4GEgYGAf4GBgn+BgH6BgH1/gX+EgICAfoGDgIGAhYSAf4KAfoGAf4CCf4F9gYF/g4CBfICCe4B/f31/gH5/gYB/fn6BgIOBf3+AgYCBgYGAgX2AgICCf4CAf4CAgH6AgH+Cf3+AgH5+f4GAgn6AgX6AgH6Bf3x8g3x/gn+BgIGBgIF/gYGCgH9/fICEfH2AgoCDgYB/gH+AgIGBgoKBgn99gYJ+foCBg4KBf3+DgIB+f32AfYGCg36Ahn+DgIB/gYOBgoB/hYKEf32AgoGBfn6AgIB8gH5/f36AgYGAgYGAgYGAf39+g39+fn6BfoSAhIJ/fX9/gYB+foKBf4GBgIR/f4CBgIKBfIF6f39/gIB/fn96fYGBgH+BhICDgH+HfHiMgX5+gn+BfXt/f3+Af4CAf4CAgICBfn+AgoGBgICBf4KAgH+Bf39/goB/gYCAgIKAgn+Bf359gYGAgn59f3+Af4GEgIGAgn+AgX98gYCBfoJ9gH5/gICCf3+AgX6AhIJ+f3+BgYCAgYF+gX+CgYF+gYCAf32BgYCEf4N9hIOBgYGAgICBgX6CfYJ/gYKAf36BgYF/gn+BgoKBgH+Af4F/f3+AgIGAgICAe4F/gH9/gICBf36AgH+Bf4GAgYGAf36BgoB+hoGAh3p+gH5/eYuSf3+AgIGAgoCAgoKBgICBgH+AgH2Bf4GBfoKAf32AgYB/gX6Cfn2BgH+Bf4J/f4GAgoKBgIB/fn+DgH6Af4F+f4B/goCCgIGAgIGAf4B/gIB+gIB+f4F/gIGAf4N+foSCf4GAgH+Cg4OAf4CAf36BgX+BgH59gX6AgIGBhIF+gIGCgYCAgn16f4B/f4GAf3+AgoKBgYCBgoCCgH6BfoGAgIB/gIB/g4CGgYB/f39/gYKBf4CCgIKAf4CAhYGAfn+BgYGBgoOAf3+BgHyAf4CBgX9/f4CCf4F/gH9/gYB/gYGBgH+AgYKCgoOAgIB/f4CBg36BgYCAf3+BgYB+gH+AfoCBg4KAgICBf39/gIKBgIF/gIGAgIF/gYCAgH9/goCBgYCCgYSEg39/f4F+g3+ChIB/goGBfn2Bfn+DgYCDfYOCgIB/gICAfoCAfoSAf35/gH5/gH9/gYJ/fX+CfoF+fYCCgH6BgICBf35/gIF+f4GAgICCf3+AgYGAgoGBgH9/foGAgYGDgX+BgIGBf4OBgoKAgH+AfoKBgICBgX6DgIF/fn5/gICAfYCAf4GFgICAgn+BgIGAgH+Af3+Af4CBgYF+fnt/foKAgH6BgoGAgX2BgH5+gXuAhIGAgIB+gYF/f4OAf4CAgYGAgH+Ag4J/gYB/gYB/goB/gH5/hn2Bf4CAgH+AfYJ+f3+AgH+Cfn2Af4CAgIGBg3uAgYKBgH+AgIGAf4CBiYR9gICBf4CBgHt8gYGAf36AgYGBfYaDgn9/f4CAgX+Ag4CFfn+AgIN/gYJ/gYGCgICAgn+AgIGBf356fH9+gYGBgn9/gH99gH+BgYB/gIGAgYKCj22Gf4CAgYWBf4CBf4GAgYB/f4B+gH+Af4B+gYGAgH+Bf39/gIB/g36AgH9+inyDg4J8g4SBg4OAgId/gHx/g4GBhIKAg4J/eXt+gH1+f359gH99gX59gnuAgXyAgX97foB+f36Afn+Afn6Bf39/fn6Afn6AfX6AfYCAfYGBfoCBe36AfXiBgoF/gn5+gIGAf4GBfoB/gICAgYCAgICBgn+AgYCAgICAf4F/gIKAgICBgX+AgX9/gH9/gICAgYB/gX+AhH+BgICAgYKBf4CBf4CCgYF/hn9+f4GAgIKBf4GAgYB9f4CBgoCBf39/goGDgIGCgIGAgIGAg4CAf32Cf4F/f4CAgICAgX+AgIB/gH5+f4CCgYB/f4CCgYKBf4CBgIGCf3+AgYF/gIGBgYCAgYGAgH+CgYCAf4CAgYJ/gIKAgIGAf4J/fIB8f35+fn2CgH+CgYGBgYF/gIF/gH+AgICAgIB/gICAgIB/f4B+gH+Bf4KAf4GBgn6AhHiHf4F/f4F/goCCgYCAfX5+e3yDgICBgIGAf3+Af4GBhXt5gYOAf4F/fYCBgIKAgIKCgYCAgX+Cf39/gICAfYB9h3p/f3+AgIGCgoB7goCCgYKEgYF/gYGAgX+AgYCBgoF/gYF/f4B/f4B9gYCBgn6AgX2Ah32AgoCAgX+CgYB9foJ/fYJ/foOCgH+Af3x7f4F/f4CDf4F/gX+DgoGAg4GAgoGBgoB/f4B/gX+AgX5/gX9/gH+AfoGAf4B+gH6Bgn+BgX98f4GAf3+AgX9/gIB/foGAgoSBgX+Af4GAgH6DfoF/hoR4goGCgH+Af3+AgX6AgHx/f3OGhYGGfoCCgIB/gIGBgH59gYCBgn9+g4GCgH9/gICAf4GAgICAgIGAgICBgIGBgYN/gX+Bf39/gH6AgYB/goKAgICAgYCAgICAgIF/gX9/gIJ+gYKBf3+BgICAgn6BgYOAgIOAgH2BgYB/gIGBgYCBgIGAgH5+gIB+f4GBgIB/gIGAgICBgoB/gIF+goOAgYCCgX2BgXt9gYGBgIGBfoOAg4KAgIGBf4GAfoF/gICAfYF/f4CBg4N/iIGHf39/foCAf3+AgX9+gIB/gYGBgIB/gYF/foCAf4F/f3+Bf4F+f4J/g35/goGCgIB/gH+BgoGAgH6Af4CAgICCf4CBf4F/gIOBf4B/gYCAf39/gYF/gIZ/f36AgX5/goB+gIGAgX2AgX5+foCAgoF9f3+AgICCgH6FfoCAe4GIgYJ9h3uFjHyAgIGBhYJ+gYB/fHx+gICEgYGAhXx8g3iAfYCAgIGAgIB/fYB/f3+AgYGBgIGAgIF/f4CAf39/gICAhHqDf4CAgYGBgYF+fHyAgICAf32Af4eEf4GAf4KBgYCCf3+Ag3x8f39/f3+CgX98gIGCgIGBgYB/goCAf4GAgIF+gH2Bg4CDgX+AgYF+gIOBf4CAf4CBf4GBgYB+goCAgYB/f4F/f3+AgX5/gICAfoGAgH+Agn9/f4B9gIGAgICAgoCBfYCAgX+Afn+Ah39+gYCAgIJ/gH2DgICBhHyCf4CBf4KBgoF9f4CCgX6Ahn+Bf4CAgICAf4CAgoGAgX+CgoCAf4CBgH+BgH6Bf4B9foOBgIB/f4GBf4J+f4B/foB/gIF/gH+Bf4J/gYGCgICBgYCAhoSDgH9/gX+AgoKBf3+CgYGGgH+AgYB/gYF/gYJ/gYGBgH+AgX+CgX+Af4KAf4GCgYF+gX+AhICCf4GAgICAgH9/gYCBgIGAfoF+gYB/gIF/gYCAgYGBgXx+gYGBgIOBfn6AgICBfoGBgYJ/gYR9fn2AgYKAgIKAgIGBfn+Df4CAgYGAgYCAgYeBfYB/gH+Ag3yBgYJ+g4KFf39/gIGAgn9+gH6Bf39/gX+AgYF/gYGBgYCAgoF/gYB/f4KBgoGAfoF/gICBgIF/foKAfIKAgH1/fn9/f39+f39/foCAgYGBgICBgIB/foB/gICBgIF/f39/gX2Af3+Bf4CAgX5+foGAgn+Af39/foCAgX1/gHyBgoCBf39/gX+AgX+AfoCCf4CCeYKCgICCf4CAf3+AgIB/gYCBgoCBgIN/f4CAgYGAf4GCgX9/gH6AfoCBgX+AgYKEgYF+f4N+goCAg4CDf36AgYCBf36CgoB8f4B/foCAgH+AgX9/gICBf4CAgYGAfoGBf4CAgoF/foCBgH9+foGAgYB/f4F/gIGAgICCfX99gYCBf4F+gH18foCAgICBgoGDgH+Je3iMf3+AgoCAfX99f36Bf4GAfoCCf3+AgH9/gYCAgX6Af4CBf4CAf39/gICBf3+Cf4J+goCBgYF+g3+CgIB/gH+Bf3+DgYB/g4B/hoN/gYF/foGAgX6Af4GAgH+Bf3+CgoF/fn6AgYCAhH9+gIKBfoKBgYCAf3+BgYCAgYGAgYJ8gYGBfoGAgX9/f4F/f3+AgYB/gYCAg4CCgIKAfn9/gYKBfYSBgIGAfn6AfYCCgH2BgYCCgH6AgYB/gICAg3qEf4CAgYGAg4B8kHJ6gICBh4BwgH6Cf4GBgX2BgX+CgYB/fn+Af32Bf4CAf4F/gX6AgIGAfn2CgH+AgICAgIKAgIB/gYKAfoB/f3+Bfn9/gYCAgICBgYCBf4GCgIGBf4B+f4B+gH5/f4GAgIKAgIKAfoKBgX+Agn9/gYOAfoGBgH+Agn9/fYF9gX2CgIB/gIGAgYCAgICBhHl1f4B+f4CAf36BgYB/gICAgYCAf36Bf4J/foCAf4GAgYCDgH+BfoCBgoGBfoKAf4KCgYB/hIGAgIGCf4F/goF9f3+Bfn9/gX6BgH6BfoCAgIGBf4GAgIKAgIGAgH1/gYCAgYGAgIGBgIKBgYGCgYOBf4CAgIB/goCAgIJ/goKAfoGAgIGAgYGAf4GAgX9+f3+Af4F/gX59goCAfoCBgYKAgYGAgn9+gYJ/gYCAgn9/f3+GfHyHgX6AfoKAgYGAgIGAfH9+f4GAfn9+gH2AfX+Af3+AfH9/gH9/gICAf3+Bf4CCgICCfoB+f4F+gYF/gYGBf4GBg4B/gH9+gH+BgYGEf4B+f4F/gIGBgoF/gICBgIF/goB/gX+EgICAfn+Af36AfYJ/gYGCgYCAgYCAf4GBgYCAf3+BgIB/gn9/gYGCgICBgX+AgoCBe3yFgX+BgH1+gYGAgICAf4KAgIKBgX+AgICAf4GAgn9/gH+AgICBgIF8gH9/hn6BgICDgH5/foGAf35/gYB/gH+BgICAgICBgH2AgIB/gYCAgYB+f4CCgXqKgYCBgYCAg32BgX+Af3+Bf39/gISCgoB/f4CBgICAgX6FgYF/gICBf4OAgH+AgYF/goB/gIGBgIB8foB+f4CAgIB9f36BgH6Cf3+AfoCAgIB/fHuFfoKBgYaFgICCgIF/gH9/gYCBgYCAfoZ4g4CBgIB/f4F/gIGAg35+gIF9gnOBg4GAg4WBhH98goGAf39/goCAgoCAgoKCdYWBgIGAgIB+gYJ9gn99gnqAgn6Af4B+gIGAf4N/f36Af4B/fn+Cf4CAf4CBf4CAfn+AgX58e4CBf3x7gnSDgH9+f39/gYB/gYJ/gH9/gICAf4CAf4CAgIGCgIGBgIB/gYCAgX+BgYCAgICAgH+AgIGBgX+Af35+gH9/goGBgIGAgIB+f4GAgYGAgH+AhHx9f4GAgIF/gICBgIKAgYGAf3+Bf4CBf4KFgIGBgYCBgIB/g4CFgH+BgH9/gICBfYSAgH9/foF9foCBgYCBf4CAgIGAgn5+goF/goGEgICBgIGAgX9+f39/gYF/gYB/f4B/gIF/gIF/f4KAf4B/fYB/f39+foF/gX6AgX6CgICBgYGAgICBgYCBgICBgYF+f4B/gH9+f318f3+AgYCAf4GBg3+Af359gYCAgIB/gIKAgIJ/fn6AfH2Cf4CAgIGBgICCgX+AgYB/goKCgICAf4B/f3+AgH+AgH+BgX6AgICAf36AfYF7jXqHgH9/foB/g4ODf4GAfoKCgYB+gIGAgYB/gYB/gn+BfoKBgIKAgYF7gIJ/f3+Af36BhH6BgX+BgoGAgICAgIB/gIJ/f4GDgH9/gH55gX+Af4GBgYCBgIGBgX6AgIB/gYCAgYB/f4GAgH+Bf4GAgYCAgX9+foOCgH+Bf3+AgYGAf4B8gYGAgX+AgoCAgH9+foB7gX9/gIB/gIGAgoCBgYB/gX99gICBgIGBgICAg3+Ag4aCgnqGfoSIgH+CgX+Af3+BgYF/goCBgoCAgoCAf4GAgIJ/gICBgIF/gH9/gIGAgICBf4GAgIGBgIB/f4CAf36AgIF/gIGBgYCDgH6AgYB/f36AgIV8gH9/gYB/gX+BgYGCgH+AgIGAfn+AgICBgH+Af4B/gICAgIJ/gn+AfoF/gICBgH+Af4CAgIB/gIB9gYGCgoCAgH6AgX5/f4F/f4F/gIKAgYB/gYGBf4KBf4B/gIB+foCAgIKAhIB+hH6Hf39+gYB+gH6AgIGBgoF/f4GCgIGBgX+Bf4F/f39/gYGAfoB+f4CAgn+BgX+Bf3+Bf4CAgYCAgICAgoGBf36AgIGAgH+Af4CBf4CAfoCAgICBgIB/goGBgIGCf4J/gYB+gIGAf3+Bf39+gIGAgIB+f4CAgoGGf4OCfoJ/eYKEgIB8gn6BhIB7f36AgoB9gn6BhYWBfIKBf39/hYB9hXp7gH6AgIKAfoF/gIB9gH+AgIGBgIB/gYCBgYB+fn9+f4GBgHuCf4F/gICBgIGAe3+BgICBf4CCgYKCgH+AgX+BgX+AgYCAhH6EgH+BfoGAf4OAgIGCgYCAgIB/gYGBgIGAgIB/gYCAhIB+goCAf4GAf4CCgX5+gH+AgX+AgX+AgYCBgYB/f4CBgYCBgH+AgH9/fYF/gH+BgIGBgH99f4GBgX+AgH9/gICAf4B/gIB/goB/gH+Af4GAgH6EgICBgoGDf3+AgIB/g4B/eX6FgISCgYGGgYCCgIGCgYGAgH9/gYCDg4GAf3+AgIGBf32Af4KAf4CAgYGAgIGBgIJ+gIB/f36BgX+BgH9/gICAgoGBgYB/gH+BgICDf3+Afn9/gYGBgX5/g4OFgYF/foCAgX6Cf4GBgn+Afn6ChICAf4CBf4J/gYB/gH+BgX9/goKBf4GBgICBf3+Bfn+Bf4CBfYF9goCBf3+BgYGAgn+AgH+AgICAgIB/gH+AgICCgIKBgYF/f4N+f3+BgYGBfoCAgH9/fX6BgYGAf3+AgICAgYJ/gH6BgH6BgH99gYGAgH+DgH+AgH+BgICBgYCAgX6BgICBgIGCf4CCgIB/gYCAgIKBgIGAgH+Af4GAgX+BgYGCfoGBfoCCgH+BgH6Af4CBgH+BgYKAf4CBgIF/gYGAgX6BgYCAf4GBfoF/f31/gH+Cf3+CgH9/gIGBgH6BgYB/f36AgH+CgX+AgoCCgH+CfoCAgICAgX9/f4B/foiBgX+AgH+BgH+BgYGCgIB/gX+AgYKDf3+AgYGAgH+CgICAgH9+gH+Dgn+AgoCCgIJ/gYKBgn9/g3+Df35/gH+Af4B/hX2BgYCAgH6Bf39+gIGBgYF/f39/gYGAgH+Af4OAgYF/f39/gIF/f4CBf4CAf4KAgH+CgYF/f4B/f4CAgICBf39+gIF/goCEg4KDf4GIhIBzgX5/gH+Af35/f4CAf4CBf4B/foF/gH9+f4B/f4CBf4GAfn6Bfn+CgYCAgICAgIGBgYCBgoF/gIGAf3+Bf4CAgYCCf4CBgX5/hoKBgH+Af4B/f36BgYCCf4CAgX9/goN/gX+BgYCAgYCBgH+AgIB/f3+Af3+BgICDf4J+gYKAgH9/gX9/gH6Cf4CAgYCBgICAgICAgYCBgYCBgX+Bf4GAf4KBgICAgH9/foGBgYCAgn6Cf3+Afn+BgH+Agn+Ef3+AgYCBg39/gH50gH6BfoKDfn+BgX9/f4CBgoCBf4CAf3+Af32CgIGCf4F/gH+AgYCAgH5+f36BgX9/f4CBfoGAgYCAgIF/fn+Cf4B9f4CBgH9+goB/gIB/gn+Af39/gIB+fn6Af4B/f4GAf4KAf4KBf4B/gYGCgoKBgIGAgICAgYGBgYKDgH+Af4F/gYKAgYGBgH+BfoN9foB/gIKAf4B/gIGBgH+Bg4CBfn2DfoGBgYF/gIF9gYKAgIB+f36BgICBf3+BfoGAf4CAgoB/gH+AgYCAgIGAgIB/fn9/f3+Af39/gYGBgYF/f4F/gH9+f4CBgYF/gYCBgIGBgYGAgX+Agn9/gICAgYGAgYB+gX+Af4GBgICAgYGCgX9/gYGAgH+AgYGAgYF+gX+AgIGBgX+AgICAgIN6goCAgH+DgX+BgoB/gYCAgIKIf4KFgICAgYGBgH+AgH+AfoCBf4GCgH+AgYCAgICAgIGBgYB/f4F/gX+BgX+AgYGAgIGAgIKAf4GBgn6Afn9/f4F/gX+BgH6Bf4B/gIGAgH9/gICBf3+DgYKBgYCBfoCBf4CBgIGCgYCAgH+AgICAf4CBgH+BgH+Cgn+AgICAgICAf3+AgX9/f4CBgoKAfoJ/gX+AgICAfXqJf3+Bf4CAgYGAgIGAgIKBf4CAgYB+gYGBgH+Agn+AgoGBgYB/foGCfoB+foaKgH+Af36Af4F/f3+BgoB/fn+Bf4CAgYGAgXyDgYB/gH+CgoKAgICAgX6HgICAgICCgX2AgICBgH9/gH9+foGCgX+AgIB/gIB/f32Df4CAgIKAgYOBgYGBgH9/gn9/gYKAgoB/fn6AgYKAgH5/f4CEf4CAf4GAgYB/gIGBfoKBgICAgYB/gIGAgX+AgICAgICAgH+AhIZ2gIGAgIB/gIB/f4CAgYF+g4B+eXl4g4F9gYGBhH9+gYGBgIGAgoB/gYKAgoB/g3+AgX9/gX9+f35/gIB+hHt+gnt+gH59f4B+gH+AgH9/f3+Bf39/f3+Af39+f4CAgH9/f3x8fX+Cf32Ajnl+f39+gH5+gIGAf4J/f4CAgIGBgYGAgICAgICBgH+AgYCCgYB+gICBgIGCgH9+gYGAgIB/gIB/gYB/f4CAgoB/gIGAgICAgYCAgICCgICAgoGAgX+Af4CAf4CBf4CAgH+AgoCAgH+AgH6DgIF/gICAgYGChIGCgX6Cf4GAf4GAf4KBgYGBfoN+gH5+gYCBgIGBfoKBfYB+gn+BgICFgIB+gYB/gIGAgoCAgICAf4GBgX+BgICBf4GAgIB/f4F9gH9/fYF/gH+Af4CAf4CCgYF/gIB/gYGAf4B/gYCAf39+gYB/f4B/g4B9f4GAgIGBgYCBgoF+f31+f4F/gICAgICAgX+Af39+foCDgYCBf4GBfn+Bf4CAgIGBgYCCf4CAf4GBgX6Cfn5/goB+gIGAgIB/gICAf4F7fnqFgICBgH+BfIR/gH+BgX+Af4F/gICAf4GBgIGBgIGBgYCAgICBgIF+gYCBf4F/gIGCgIJ/gIB+gICBgIGCgH9/gIB/gIGCgICBgX59gIB9gX5+f4CAgYCAgYCBgX+BgYCBgX+AgYCAgYCAgH+BgH5/gH9+fIOAgIF+gX+BgX+AgYF9foGBgH+BgX+Af4B/f4B+gX+AgICAgICAgIKBf4GAfHyKgIKEfn+Bf39/gH+AgIV9hYKGeoKEf4GBf4OCgYCAfoJ+gH+AgYGAgICAgICAgIF+f3+BgYCAgYGAgICBgIF/gYF/gYCAgoF/gICAf3+Cgn59gH9/gH+AgYGAgH6Cf4CAf4B/gIGBf4CAf4CDgn+BgYCBf4GAgX2BgIGCgYGAgYCCgYB/gIB+gn+CfoGAgn+Af4CBgIGAgYGBgYF/gICDgH+BgX+AgH18gIF/gIGBf4J/gIJ/gH9/f4F/f4F/gIGAf4CBf4B/gn9/fn2Hf39/f4CAgH+AgH9/f4GBgYCAf4F/f4B/gIGAgYGAgICAf4CAf4CAgYGBgICBgIGAgH9/gH+AgICCgIB/gIGAgH+AgICAgICBgICAgYGBgYGBgICAhYCAgH9/gIGBgH99f4GAgIJ+gYGAf39/gH98f39/gH5/f4F7gICAf4GCgIB9f4CBhIF+f4GAgoB8gIGAhoOAd4l5gIF9g4B/hHh6gIB/f4B/gIB+foB/f3+AgIB/gH+CgIB/f39/gn+AgIGBgH+BgYGAgYGAgn5+fX6BgYB+f4CBgYGCfoGAf36AgYGAf3+BgXyCgH9/gICAfYN9gICAf4F+gYCBgYCAf4CBgoB9f3+AgYCAgH+AgX9/f4N/gICCf4F/f4KAgX+AgX9/gYB/gYGAf39/gX+AgX9/f4SBgH+AgoCAf4F+gYF/f3+BgoCBf4GBgICAgIGAgYGAgIF/f4GAgIB/gIKAfoCDgIB/f4J+g4B/fH6BfoR/fX6Jf4KAgX9/f4CAgYF+gX+BgICBgH+Af4CAf36CfYJ+gYKBf4B/gH+AgICAgoKAgICAgIF/f4B/gICAg4F+gIGBgICBfIGBgICAf4B/gICCfoCAhIN9f4CBgYCAgICAgIGAf4GBf4GBgoGDgoGAgICBgICAgIKAgH+AgYCBgIGBgn9/f4GBgH+DgICAgIB+gIJ/gYB/gIGBgICAgH6AgICAgIGBgH+BgICAf4GBgYGAgoB/f36AgH+Af4GAf4F/f4CBgH+AgYGAgIGAgH+AgIB/gICAf4CAgYF/fX9/f4CAgIF/goCAgX+Bf4CAgX+AgICBgIGAf4F/goB/gIB/f4CAgYGBf4F/gIF/gH9/gYCAf4CBgH+AgICBgYKAf3+AfoCBgICAgH+AfoGBgH+Af3+BgIF+f4J/gH9/gIJ/f4CCgH+AfoGAgoGAf4GBgIGBgICCf3+CgICAgIGAgYCAgoCBfoCBgIB/gIGJgYGAgYCAgICAgIB/gYCCgYCAfoCBgH+BgICDf39/gICAgICBf4B/gICBgX+BgX+Af4CAgIF/goCAgH+AgX+BgH6BhH6DgICAgICAgX5+goGBgYCCf4CDgX9/f4CBgIB/gYF+gH+BgYCAgICAf4CAgYKAfn+BgIGCf4F/gICAf4CAgYCFgIF/f36AgIKDgYSAfX6CgYGBgYGBgX+BgICAgYF/gYCBgICAgX+Bf4GBgYB/gICAgYCAgH+AgYCAgYB/gIGAgYCAg4B7gn+AgYCAgYB/f4CAgYKBgoCAgYOEgYB/f4KAgICAgYCAgIGAf4CBgoB+foCAgIKAfoCBgYGCgIGAgYGAf3+AgIB/gYCAfoCCgICAf4GBgIB/f4KAgYKDf3+BgIGAgYGCgYF/f4CAgICAf4ODgH6AgICCgICCf3+BgICCgH+AgH9/gYCAgX+AgH+AgYCAf4B/bpCIgYCAfoF/gH+BgIGBgYGAgH+AgoB/gYCAgYCBf3+Af4CBgICCgYCBfoB6gIB/f4GCf4KAgIF/gYCAf3+AgH+BfoCEf4CAf4CAgH+BgYCBf4B/foB/gICAgH1/f4CAgIGBgYKAgIGBgIJ/gH+Af36AgICAgoN9gICAgIGCgIB/gIB/gYCAf3+AgYCAfYOFgH9/gX99gH+CgYCAgICAgICCgIKDgIGAf36Af4B+gYKBgH9/gICEgIGAgICBgYGCgIB/gICAfoCAf4KAgYGAgH+Bf3+BgX+BgYF/foCAf4GAgoB+gYB/gH9/f4GBf4GAgoCAf4F/gIF/gH+CgIKBgH+AgIB+gIGBf4CAgYCAgYCAgn+Af4CBgH6AgX5/f4CAgYCAgIOBgYGAf4F/gH57gYB/gH6BgoCAgX+BgH+BfnuBfo19gX+AfoKAf4CBgIB/foCBgIB/f3+BgH+Cf3+CgICAf39/gYCAf4CAf3+Cf4CBgYCAfoKDf4F/f4CAgYCBgoB/gYGBf35/gH+CgICCgIGAgH+Bgn2DgIGAgICAgYGBf3+BgIGAf35+f3+AgH+Af4CAgH+Bf4CCgIGBf4CBgX6AgX+Af4J/gH9/gYR/gH+BgX+AgIGBgoZ5gIGAgX+BgH+BgH99gICAgIGAgICAgX+AgIF/gYCAgH9/gYCBfn6FgX9/foGHgn6AgYCBf4F/f3+AgIF/gH+BgYCAgICBfn6FgYF9gYB/gYB+f3+AfH2GgICAgICAgIGCgYB/fn+Bfn9/gH2CgYCBf4CBgICCfYCBgYB/f4CAf4CBgH+BgYB/gICAf4KBgYCCfoF+gICBfn1/f3+CgX+Af4CBf4F/gYCAf35+gIKAgICCf3+Bf4F/gYB/gYF/g4CBgHmFgYCAgH9/f39/gIB/goF9g4F9doV7fX9+gX5+g359gX+AgoKBgYF/gX9/gYCAgYGAf39/f4B/gIB9gX58gnx6g3t9gIB+gH9+fn9/f4CAgIB/gIB/f39/gH+Bf36Af4CBgX19f4CAf4B8hol4gHx8gIB9gICAf4CBgH9+gYCBgYGAgICBgIGAgIGBf4CAf3+AgIGAgH9/f4GAgH5/f4CAgH+AgIGBgYCAgoCBf4CAf4GAf4F/gIGAf4CAgYGAf39/f36AgX+Af35+gn+AgH+Bf4B/gIB+gICAf4GBgICBfH9+gH+DgH9/gYCBfoSCgH6Af4KAgIGBgYCAgYB/gYCAgIKCgH9/foB+gICAgIKAgIB/f39+goGAgH+AgYCBgIKAfn9/f4CAgH9+f4B/gH9/gH9/gH+Afn6Af4CBgIGBgIJ/f4CBgICBgYJ/foB/f359gX5/f35+gIB/f4F/gIJ/foKCgX+AgIB/gYGBgX+BfoCAf3+BgIGAgIB/f4CDgIB/f4OEgH2Df4GBgH+AgH9/f35+gYCAgIGAgYB+gICBgoF9e32HgH+Af4GAgIKAgIGBf4B/f4F/f4GBgX+AgYCAgIB/f4GAf4GBgn98gYCAf3+Cf4B/gIB/gYGAgYCBgICAgYGBgIF/gIKDgH5/gH+AfoCAgX5+gYCAf3+CgIB/gH9/gH9/gICAgYCAf3+AgH+AgICBgoB+fIeEf4GBgICAgICBfYF7gX9/f4CAf4GAgIB+gH6Cfn57gYGAf4GCgYOAgoB/fn2FgIGCgIB/gICAgICAgIF9f3yLe4GAfoCCgn+BgoCAgYB/gYCBf4GBgX6Cf3+AgYF8gn6Cf4F+gICAgH+Af3+BgIGAgIB/gYF/gH+Af4CAgoB/gIGAgYCAgn9+gIKDgX9/gH2Df3+BgICBgH9/f4CCfoCCgICCf4B/f3+AgYCCgICBf4CAgX9/gH+DgYF+f3+Af3+AgH9/gIJ/gH9+gIGCgICBgYCAgX5/gH+AgICAgICAgoCAgH9+f4GAgICBgIB/f4F/goCBf35/e36DgYKAgYB/gH+BgIB/gICCf4GAgH+BgYB+gYCAgIGAf4CAfoKAgIGAf4CAgoCDf3+BfoCAgYGBf3+BgH+AgH6AgIB/f39/f3+AgIKBf4F/gICAgH+Be4N+f4KBgoCBgIB9gYCAf4F+f35+gH+Bf35/gX+AgH15d4h4gIF/g3+BgH9+e4F+goF8gX9/goB+gYGAgIF/f5d2gIF+gIKAg3t0gH5/gIGBfoB/f3+Af3+BgYGBgIJ/gIGCf4B/goCAgIB/foN+f3+AgIGBgICAgH+BgICBgYKAfYeKgIGBgX+AgICAgYB/eYKCgYCBgICBgYB8f3+BgYF+gICAgICAgIGAgIF/f4GAgH9/gYGBgIGCgYCCgH+BgH6AgX+BgYCAgICBgYCBgICBgICAgH+AgX+AfYODgICBgICAf4B/fn+CgICAf4F+f39/f39+gX+BfoOCgH9/gICBgYKBgICBf4CDfoCAgIB+hoCAgH99gIGAe3uGgICBgYGBgIB/goCAgICEgICAgIGBgYF+fnuCfoWBgICAgYGBgYCBgIGBgX9/gH+BgH5/f4CAgIGBhIJ/gH9/g4B/fHyAgICAfn9+gX1+gX+Ag4F1gYCBgICAgYGAf4CCgoCAgH6Ag36DgICAgIGAgYCAgX5+f36AgYCEf4F+gICBf39/f3+BgIGBgYGBgYGBf4CAgIB/gH9/gYB/gYGBf4B/gICCgYB/gYKAgIJ/f4N/gIGAgX+Af4GAgIF/fn9/goB/f4CBgICCgnt9gICBgYCCgICDgYCBf35/f4CAgICAgICAgH+AgH6AgIGBgoCCgIGBgYCAf3+BgICCgICAgH9/gICAgICBgIKCgIGAgH+BgX+Af4B/f4GAgICAgYGAgICAgn+AgH+AgH+AgYGAgn+BgIGAgX+AgYCAgIKCgYB/gIGBf4CBgYB/gX+CfoCBgoGGgICCf3+CfoCBgH+Afn9/goJ+fXiHgICAgICBf4CAgIGCgH+AgICBgYCBgYCAgH+DgIGBgn9/foCAgn+AgYGAgn+Bf4CBgICBgX+AgX6AgH+AgYGAgICBf32Df4B+f3+BgIB/gH+AgICAgICAgIGBf39/gIGBgYF/gYB/f4CAfoGAgH9/gICAf4GDgIB/f3+AgYCBgX+Bf3+EgICBfoCBgICBgYV3f4R8f36AgYCAgYCDgH+Af4GBgYJ/gH+AgYF/gIJ/gYGBf4GAf4CBgYCBgICBgIGBf4CBgIGBfYN+gIGBf4B/gYKAgYCAgYCBgICAhoKEgIB+gH+Af4GAgH9/f3+Bf4CBgIF/gICAgICAf3+Df4GCf4GBgICAgH+BgH+BgIGAgYCDgYF/f4CAgICBf3+AgYKCgICAgYCAgICBgH2AgX+Af4CBgYGBf4CBgH+AgYF/f4CAfn+Af4CAgIKBgX5/gX+AgICBgICAgX+BeYSGf4CBgnt+foCBgIB/f4B/gn+AgYCAf3+Bfn6Bf4KBgIGAf4CBg4GCgYN9gX9/gYB/gH9/f4GAgH+AgICAf4CCg4SEgH9/gIGAgH+Bf4GBgIB9foGDgYF/fXuCgIGAgICAgIGAgIGAgYF+gYCBgX+AgIGBgH9/gX9+gIGBf3+AgICCgIGDgYCAgX+Cf4KGf4CAgIF+gIB/gIGAf3+AgYCAgIOCf4CAgIF/gICBf4B+f4B+gIOAgYCAgICAf4GAgICCgIB+gYGCgH9+gYB9gH+BgH9/f4GAgIF/gYCAgH+AgIF9gYCAf36Af4KBgH+AgH5/gYF+gX9/gYCAgYCAf4KAfn+AgH+AgIGBgYKAf4GCgoB/f4CBf3+AgIGAgYGBf4B/gIKEgICBf4CBgX5/gIGBgYCDgIF/gIB/gYF/f3N8hIZ4gYCBgICAf36CgYB/gn+Cf4KCgIB/f4CAgH+AgICAgICDgIGDgICBgIF/gYCBf4B/fX+CgIF/gYB+f3+AgIGAgH+AfnyAgX+BgYGBf4B/gH+Af3yCgYB/gICAf4GAgYB/f4CAgX9+gICAf4KCf4F/gYGAf4KBgICAgIGAgYB+f4CBgYJ/gX+Cf4KBgIGAgH+BgX+AgYN8gH5/gICCgoCAgYGAgYCCf4GAf3+Bgn+CgH+AgICBgIGBfoB/fYSAf4B+eoSFgH+Bf3+Af39+gYCAgYB/gYCAgICAgIGAgIV6gYB/gn+AgYB/gICBen1/gYGBf4GAfYGCgICBgIGBf4J+foCAgICAgYF+gIKCf4CAf4CAgIGBf4CCgYGAgH+BgIGBgH+AgICBgICAgIGAgICDgYGAf4CBgH+BgICAgX+AfXuIgH+BgXyBf4KBgH+AgICAgIJ/gYCBfnuGgYGBgH+AgX+AgYJ+gIF/f4GCe4N9e4ODgX5/fH9/fn+Ahn97goB+gYCAgX9+f4B/gYB+gX9/foF+gX99g3t4hHx6fn59f4B/gYCAgYB+gH+AgICAgYCBgIB+gX9/gX5/gX5+gn+AhIJ+gYh9foB+f39+gX9+gYCBgIKAgYGBf4F/f4CAgIGAgYB/gYB/gIF/gH+BgH+CfoB+f4CAf3+Bf3+Af3+Af4CCgn+BgYB/gICAf4B/gIGAgICAf4KDgICBf36Cf3+AfX9+goCAgYB/gX9/gIGBgICAgIF/gIKBf4B+gX+CgIGAgIB/gIKDgoCAf4CDf3+AgX+Bf4GAgYCAgoCBf3+Bf4GAgYB/gYCAgICAg4CAgIB/gIGAf4F/gH9/gIB/gIGCfoJ8foKAf4CBf4GAf4GAfoGAgYGAgYCAf3+AgIJ+gYKDgoCAgH9/f4B9g4CDgH2Af4KBgICBf4N+f4V+foGAgIGAgICBgX+Af39+foGCf4GAgYGBgH+CgIKAgX6DgIF9gICAf4GCgICBgX9/gX9/gIKAf4B/gH9/goGCgYGLgIB/gICBg359f3+AgX+Cf4CAgYF/gIF/gYCAgYCAf3+AgH+AhX59gYGBgIB/foCBfn9+f4CAgIGAf4GBgH+BgH59gYGEgICBgoCFf4B/f39+gYGAgoCBgYCBgYB/gICAgYCAf4GAf4F/f4GAgYCAgYB+e4mGf4CBf4CAgYF/fYB8f4GCgX+BgICBfoF/gn+Eg4CCf4B/gICAf4N/gH9/gIGDf4KCgICAgIB/f39+f4F9fYaMeoN7gICCgIGCgX9/gIF9gH+AgX+BgIF/gICBgYF+gIGAgIB/gIGAgICAgYCAgICBgoGAgn+BgICBf36Bgn5+gICBgoGAgX+AfoKEf4CAgXx9gIGBgYCAfoGBgICBgICCgH+BgH5+f4CAgIGCgICBgIGAf4B+gH6BgYB/gYCAgYGAgICAgYCCgYB9f36FgIF/gX5/gICAgIF+gICBgYGAf4F/gH5+gICAf4GAgIGBgH+BgIB+gH5+e36Af4CAgYGBgIB+gH+AgYCDf4CCgICAgYCAgIGAgIJ+gX+AgIGAf4F/gIKCgIGCgIGAgIB/gH+BgIN/gYF/gYCBf4CBgIF/f36CgYB/gIJ/gX9/gH+BgYN8goB9gIGBf3+AgYCAgYCAgIB/gIF+gYF9gIGAfX1/fZZ2gYGAhH58gX9+fIF9gIF+f4CAf4B+f4CAgYGAkG+KgYB9gHp+f4J0gYCAgH+BgIF/gIGAgIGBf4CAf3+AgoCAf4B+gH6AgICAgoZ9gIGAgH+AgoB+foGBgYGBgYJ/gH6BgH+Bf39/gIGAgICBfIR+f4CBf39/gn9+gYCAf4CBgICBgYCAgH+Ag3+Af4CAf4CAgIB/gH+AgYCAgX+BgH9/gYCAgICAgH+Bf36AgYGAf3+BgIGBgIF/fYSFgYCAgICBf4J/gYF/gX+BgICAgICBf4KBf3+Cgn+DgIJ/gH+BgH9/gn9/f4GCgYCAfoGBhIGBf4CBf4KAeoOHf4CAgX+BgH+Af4J/gn+DgX+CgH9+gYF9fnuFfYKAgICAf4CAf4GAgICAgoGCgYCAf4CBgH+AgIB/gn+AgIGAgYCBhH+HgX+BgYF/f4GCgICAgX56f4GAgH+Af4GBgX+Cf4GAf4CAgoCCgYKCgIB/f4GCf4B/f39/gn+DgYKAgIB/gICBgYOAf3+AgICCgYKAf4B/gH+CgICAgH6AgICAgIB/fn+CgYF+gIGAgYCAgYB/f3+BgICAgIB/gYCAgIGBgX5/gICBgoCAgXx9gH+AgH9/gIGDgIF/fn5/gYKAgYCBgICCf4CCgYCAgH+AgICCgX+Af4F/gIB/gIGBgICAgoCBf4CBgYB+gX9/gIGBf4CDgIB/f4CBgIJ/gICBf4CBgYCAgH5/foCAgICAf3+AgYCAfoKCgH5+f4J9gISBf39/f4B+gIKBgYGBf3+AgIGBen54gYCCf4CAgICAf4GAgYCBgYF+gnyIgX+AgIF/gYJ/gIB/gYB/gX5/fn6BgICBgYGDf4B/f39+gIB/gn9/f4GBgH+CgoCCf3+AgIKAgH+Af4F+gH+AgH+Ag4CEgX1/gYCBf35/gIGAgICAfoGAgYB/f4GBgIGBgYCAgH+BgYF/gICAf3+BgIF+gH6BgIGCgICBf4CAf4CBgn2DgYCAgH9+gH+Bf4B5gYZ+f4B/f4GAf4CCgICBgYCAf4B/gH9/gH+Cf3+Af4CAgH+CgX+BgX+AgIGAgoB+gYCCgYGAfoWHgYCAf3+BgYCAgICAf4CAgH+Af3qEfn9/f4CAf3+Cgn+AgYGBgH+AgIF/gH+AgYGCgICDgX9/gH+Af4GAgYF/gIB+gIGAf4CCgICCgH9/gX6BgIGAf4CBf36Af4CBgoGCgIB/gICBgICBgYCCgICAgIGBgYGBf4CBf39+gX5/f4B9gX6CgoGAgYCAgX+AgICCf4CDgYCAgnmBgX6Af4CBgYGBf4CBgX+AgYCBf4CEf4F6gIF/gYGDf3+BgIJ9f4CBf4CBgICCf4GAgICBgH+BgIGDf4N+gIGBf39/gIJ/gX9/gH1/f4GBf4GAf3uDfoB9f3+BgICAgIGBgICAgIKAgYB+gICBg3+Af357gn59f4CAgX6BgYGBgIGCf4GBf4CFf4B/gX2AgICBgYCBgIB/gYGDf4GAf4F/gH9/hIGCgYGAf36AgYJ/gIGCf4GAf3+BgIB/gn6Df3+AgoGAgoF/gYGAgIGAf3+AgYGAgIGBgIGAgIJ+gYB+f399gX+Bf4CBgoB/gIB+f39/gYCAgYCAgIB+gH+BgIGBgH+AgICAgX+AfoGBf3+AgH+Afn5/g4GCgX+BgYGCgICAfoCAgnx9gYCAf4CAgX+AgX+CgICAiIF6iXGDg3+CgYGBf4GAgICAgoCBgYCAf4CBgICBgoCCf4GBgYGCgH+AgIGAgH6Bf4KBgH5/f358gH5+f36AgICBgIGAgICBfXqFgYGCf4CAf4CBgX+BgX1+gIKAf4CAf4B/fYB9gIGAfn9/gYCAfoCDf3+Bf4GBgICBgYCCf4CBgIB/gICAgIB/f3+BfoKAf4CBgICAgIGBgYJ8f4GBf4GBf3+BgX9/f3+BgH+Bfn+Df4CAgIGAgX+AgIGAgH9+fYCBf4KAeoF8gX+BgX9/f4GAgICCgoB+f4CCf4CBgICBfYB9goF/gn18gIF/gYGBeoN7f4CBf4F/foCAgICBgH9/gICBgICCgIGCf4CBgIGBf3+Cf4KBf3+Cf4CAgYGBgICAgYCAfn+Cgn6Ef4B+gICAfX6CfoCAgICAgIKCgYB/gYB/gISEgYKAgIKCgICAgIGAgIB/f4CAgn+DfoCDgICAgH9+foCBgX9/gYF9foN9f4SBfH6EgH19gYF/hX9+fXqCf3x9gH9+gIB/gIB+fn9/foB+f398foF8f4N3gXd3goF8gYN9gIF+f4B/f4F+gH9+gIB+gIB/gYB/gYB/gYB+g358g4aGfoR+gH9/f39+f35/f4CAgIGAfoB/gIB/f4F+gIGAf3+BgYB+goCAgoB/f4GAf39+fX+Af4CAgH+Bf4CBfoF/gICEgIGCgIB+gIJ/gYF/gICAgX+BgH9/f3+Bgn9/gH6Af4B+gIB+gIF/gH+BgoF+goGAgICAf3+BgICAgYCAgICBgYGEf3+AgH+Ef4KBgYGAgn9+gn5+goGDgICBf4KCgIB+goGCgIF/gYGAg4CBf4GAgH+BgYGAfn5/gH6BgH9+gICAgIGAf4CBgYCAgICBgICAf4F+f4B+f4CAf4CBgn+DgH5/gIB+gn6Ag36BgYB/gICAgIJ9f4N+gX+Bf4B+gIGAgoB+gYCAf3+CgICAf4GAf4CFgYB+gH6Bf4B/gH+AgH+AgIB/f4B/f4J+f4J/gn9+gYCBgX+BfISJgYCAf4CAgYF9gICAf4CAf4CDgIF/gICBf4CAgICAgX+AgH+BfIB5gYB/f4GAgYGAf4F/f4B+gYGAgICBgICBgYF+gn+HgICBf4CGgICBgn5/g4B/gX+Ef39/gH+AgX+Bf3+BgoCBgH9/f39+f3+AfoGAfIWLf4B/gX+Bf4CBgn96gH+AgICBgIGAgIOBgH+Egn9/gYKCgICBgICCgoB/gX+BgoCFgX9/gYB/gIF9f4GAfoqGfYN4fn+EgYCBgIB+f4KAgIGBgH6BgX6AgICAgX9/goCAgIF/gH+AgYCAgICAgYGAgIB+gX+BgoCBgIF/g3+AgIB/gYB+g4GCf32CgYCBf3t+f4B/gICBf4B9f4CBgX2BgH+AgH9/gX6Af4OEgYCBf3+CgIF/f39+g39+gYGBf4GAf4CBgYCBgH59gICGgIGAf4F/gICAgH6AgIB/gIB/gX+AgH+Af39/gH+AgIGCgIGBgYCAf3x7e355gIKAgoCAgYCBgIF/gICAgH9/f4GAgoF8gICAgYB+gYGAfoKDgH+Af4F/gIGCgYB+gX9+gX+AgIF9gH+AgYB/gH9/gH+AfYB/gIGBgIB/gIF/gICAgoOAgIKAgX9/fn6CgoCAgIB/f4B/gX9/fH5/gYB/e3Z3lHWEgn6Ag358f31+fIF7f4J8gYB/gYB+gIJ/gIJ/gnSCgYF/fn1/e4h2goB+f3+AfoF/f3+Af4CAgYCAf4F/gIGDgX6Bgn1+gIGBf4N8f39+gIKAgX9+fYB/foGAgYF+gX2Af4CAgYB+gIGAgH9/gX+HgYB/gIGBhICDf4CAgIGAgIF/f4GBgH+Bf4F9gICBgH9+f4GAf4GAgn6Bf3+CgICAgoGBf3+Agn9+gYCBf3+AgIF/gH6BgIKAfoOHf4CBgIGAgH98f3+Bf4CBgICAf4CAfoKAgX6AgH5/gYB+f4GAgYCBf4CBgX+DgYB/foF+goCDfoCBgIF+f4iCf3+BgICCf4GAgYF/gIKDgH5/gYCBgX+Bf3yHf4ODgYKAgYF/gH+BgYGAgH9/gYCBgH1/f4GCf3+Bg36CgH+BgX+CgX2If39/gn99f3+AgYCBgX5/gH+BgIGBf3+Bf3+BgYCAgn99fn6BgICAgH9/gICBgH59fn+Bfn6DgX+AgICAgIB/gIF/f4GAgYGAgn+BgYB/gX6AgYGAgIB/goCAgICAgIGBgIKAgYF/gICAgH+AgIF/gH6AgIB/gIF+f4CAgYB9f4CAgIF/gHp9gYGAf3+CfoKEgICAgX6Cf4B/gIB/f4GAgYCAf4CBgH+Bgn+Af4GAgH9/fn+Af3+Bf4GBf4B/gYCAgoGAgIGBgYCAgIGDgX9/f4CBgYF/gYCAgH9/gX+BgYGAgYCBgICAgIF/gICAgYOCgIGAgYF+gIF/gIB+gICAgIGAgYGAgoGAf4KCf4F+gIGAgYGBgIB/gYGAgICAgIF+hICHgICAgICCgIN/gYCAgICAf4GBgH+Bgn+AgIGCgICAgYB+f4CBgX+Af4GBgH+CgH5/f35+f4CBgICAf4GAgH+CgICBgIODfn9+gX+AgYF/gICBgn+Ag4N9f4CBgH+BgoCAgIB/goB/gH+AgICAgYCBgYCBgH5+gYCAf4B/gYCBf36AgH9/gIF/foCAgIGBf4B8g4WAgH5/gX+CfoCBgYCBf4GBgoJ/gH+AgYCBgICAgYCBf4CAgYB/gIGBgICAf4F/f3+CgIF/hIKAf4CCf4B/gIKAgIGAgYCBgICAgn6KgH6BgIGAgICAgIB/gYGBf4F/gYCAf4CAgH9/gH+AgYCCgICBgIGAf4CBf399gYCCf32DgIB+gIGBgIGAgIB/foF+f4F/gYF/gIF+gX+AgYCAf4CAgICCf3+AgH+AgX+AgICBfoB+gIGBgYF/gX9/gH6BgYCBf4CCgX+Bfn+Cf359hH2CgYKCgX+Bf4CBgH+Agn+AgICBgYCBfYF+f3+Cf36BgYB/gIN+gYB+gIGAf4B/f4KBgX+Af3+AgH+BgIKBf4CAgYCCgICAgICBgYB/f4KBgYCAfn6Gf4J8gICBgYGBgoGAf4CAgH+Cf3+CgYGBgIGAf359gIGBf4CAfoCBgICBgH6Af3+BfoGAgIGBgH+AgH+AgICAf3+BgYCBgYOBgH+BgoCAg4CDgYCBgH+AgIJ+gIB/f3+Cf4CAgYCBgICBf4CBgoB+gYB+f3+Bf4B/gICAf3+BgIGAf39/gX9/gH9+gYB+f4GAgIGBf36Bf3+Agn6Af3+Bf4GBf4J+f3+AgYB/f4CBgICBgICCgIKCf4CCgICCgYCCgYCCf4B/gX5/gIGBgIF+gX+DgIGAgIB+f4GBf4CAgIGAh4qBfnuRgYCAgoB/gICCgH9/goCCgYGAf4GBf4CBgIGBgH+Agn+BgYCAgYGBgYGBgICBgIGBgYB0foB+f4B/gX+Bf4CCgH6Bf36FgX6AgYCBgIGDf4CCf319gH+AgYCCf3+Af4F/gICAf39/gYCBgYKCgIGAgH+BgIGCf4KAgICAgIF+gYCBfn2GgYCBgIGAf4CAgICAgICBgH6Af39/gIKBgYCAgYGAf4CBf4B/gH6DgICAf4CAgICCgYCAf39/foCBf4KCfHt8gXx9gIB/gIB/gX+AgYN/gX+AgYCBgIGAf4CDgICAf3x6gX+Af36AfYF+gYCAgIJ9f4KBgYGAfoGCgYKAf4GCf4CBgYGAgIF/f4J/f4F/gH+Afn6BgICCfn+AfoKBgICBgICEf4GAgH+Af36BgYOAf4CBf4B/gYF/gIB+hIGAf3+BgICBf4CCf4B/gIGAfXyDgYCAgH6BgICBfn6BgYCCgIF+goJ9gIOAg4SAf3l4gHt8gX19gH9/fn5/fn98fn+Afn58foCAgIB9gIB+gIF9fYF8eod7eo13gIN7gIB8gIB+gYF/goCAgYGAgYCAgoB9gYCAgYCAgYB/hH99g4SGgIKAgIJ/gYF/gX99gX+Df4GAf4F9f4B/gIKAgIB/gIJ+gYF/gX9/gH+Df4GAgYCAgH+CgX+BgH+BgICAgH+CgICFfn+BgH+BgIF/f4CAgIGAf32DgYB/gX9+f39/gX+AgIF/gIGAgX9/fn+AgICAgYB9gIGBgIF/f4OAgoB/gIB/gX6CgIKCfoKAgIKDgH+AgIF/gICAgIB/gICCgICCgH+Agn+CgICAgH+DgX+AgYF/gH+BgH+AgH99gICCgH+BgoODgICAgYGAf4KBf4CBgIGAgYGBgIB9gIF9gYCCgoCFgYCAgoGCgX9/fn+AgICBgICAfoJ8f4N9foB/gIB/gYCBgIB+gIKAf4CCgYF/f4B/gICEgIB/gX+CgH+BgIGBgIGAgX+DgX59gIF+gIGBgIB7gICAgYCEeoaIgX+AgICBhH1/gIGCf3+CfoGCgIB/gIGAf4GCf4GBf3+BgICBgYJ5g3+BgICAf4KCfoB/f4F/f4CCgICCf4CBgn59f4CFgICAf3+DgH+CgIB+f4GBgX+EgICCgX9+gICAgH+Af4CBf4CCgIGAgICAfoSDf4GPfoOAgYCBf4GAgIJ6f4CBgYCAf3+Bf4GEgX+Efn9+f4GDgH9/gYF/gX9+gICAf4GEgX+Af4B/gH9+gIOCgYiCfoB7f3+FgYCAgYCAf4F9foCAfoCBfoF/gX+Agn+AgYKBgYB4gYKAf4B/gH+BgH+BgIF+gYCCgH+BgoCBgX+Af3+CgYCAgX+EgH+BgICBgH1+gH9/gH+BgIB/f4CCf3+Ff36BgIJ+f4B+gYCFgIF/gICAgoF+f357gH5/f4CBf3+AgIB/gYCAgH59gYCGf4CBf4B+gICAgoB+gH+AgH+BgICBgn6BgYCBgICCgIGDgIF/gIB9fn58fIB2gICDgYCFf4CAf39+gX9+gH9/f36AgH57goGBgIF+gX9+gYGBgYCAf4CAgYCAfYCFgX+BgH+BgIJ+gYCBgYCAf4GBgH5/f39+gIGBgIJ/gX+AgIGDfYSFgH+AgIGBf4CDf4CAgIGBfYJ+f4R/f358gYGAg21whW2DgX9/g399gH17gIN+gYF+gYN/gYB8f4GAgYF/gX6Af4B/foB9eol5gYF+gX+AgIF/gYGBgYGBgIGAf4B+gH58gn+Cf4CAgIB/f4V8gIGAgX+Bf4B/gIF/goGAf4CAgX2CgIGBgH59gIF/gYCAgYOLgH+Bf4CBf4GFgICAf4GAgYB/gICBf3+AgYB7f4GCfoB/f3+Cf4CBgoCEf4GBgH5/f3+AgX+BfoGAgICAgYCBf4CBgIGBgIKAgX+IgX+Af4CBgIF8f4GDgYCBf4F/gYGAgICAf4GBgH5/f4GCgX6AgYCCgYB/f4GBgH9+gYF+gYGCgH9/gIGBgYd9f4CBgX+BgH99f4CAgYKBf4CAf39+goCAgIOIf4GDgH+AgIB/gX9+gICCgYCAgYGBf4CCgH+Bf4F9g4J9f4GAg4CBfn6EgoCBgoB/f3+Cf4CAgH+BgIGAgX+BgICBf32Cf4GBf4KAgH+BgICAgIB+gICBgoF+fn5+f3+BgH6BgIKBgICBgn+AgX+Af4B9gICAfoB/f36Df4GBgIGAf4F/gX9+foGBgIF/gX9+gX+CgICAf4KAgH6CgH+Cf4CBgoGBgIKCgH+BgYF/gX58gICAf4GCfoGCgICAf35/gIGAgX+Bf4CCgX+BgYCAgIGBgX9+gYCBgICAfn6AgH9+gH6AgYB/f3+AgIB+gICCgICCfoCAfoGAgICBf4CAgIGBgICAf4GAgYF9fYB+gIGAgH+Agn+Af4CAf4B/f3+BgIJ+foB+gX9/f4KCf4CAgX+Bf4GAgIF/gYGAgIGAf4B/foGAgX6AgYKBiIJ+gX+AgICAgYB+f4KBgX9+gX+BgH6CgYCAgYKDgIB+gH9+gIF+gYB/f4GBgH9/gYF/gX6Bf4CBfoCBgIJ/gYCAgYGAhH+Of3+DgIGCgIKCgIGBf4F+gIKCgICBgIGAf3+Af4CBgYB+gYGAgICAgH9+gICAgYCAgICBgIGBgICCf4F/f3+AgYGAgoCAgX+Cf36AgYSFf4F9f4F/gIODgICAgYF/f4B/f4B/gIF/f4CAgIB/gICAgoGBgoCAgIKAgYCAgH6Df4B+gYB5f4CAgYF9gYB9gX9+gIKAgH+AfH2Df4CBgX+Cf4CFf4GAgICBf39/f3+Af4CAgYCAgIGCf4B/f3+BgIB+gYGCgX5/gICAf32CgIGAgIB+f3+AgICBfoF/gH9/gICAgIF/gICAgH9+gH6CgIGBgn9/gYCCgYGBgIGAgn5/gIGBfoB+f35/gYF/gX+CgX+Df3+AgICAgIGAgnyBf4GBf4CBgYCBf4B/gYF/gYCBgX+CgYGAgH9/f4CDf4B/f4OFgYB/gICBgYCCgIKBgICCgYB/gYGDgYGCgICAf39/gIGBgICAf4GCgIGCf3+DgH+GgICAf3+AgICAgH9+f4CAf4J/gH+CgICBgn+CfX+BgH+Af4CAgH+AgYB/gIGCgH+CgICAgICAgX+AgYGCf4GAgYCBfoB/gYF9gIGAgH6BgIGBgYB/f4CAgIF/gYGCgICBgoB+f4GBfn6BgYGAgICCgX99gn+BgIGAfoCCgYGBgICBgIB/gIB/gIB/f39+gYCAgH6AgYCBf3+Af4CBgYGBgYGBf4B9gX+AgIGBf4CAgICAgH+Bf4F/f36Af3+Afn+AgX+AgX+AgH+Af4CBgIGBgHyDf3+Cf4J/gIGAf36Af4B/foeWgIODgYCAgICAf39+gX+BgoCBgX+CgX+AgICAg3+Af4GBgoKBf4CAf39/f39/gYKDgn+CfYGGgH59gIB/gH+Bf3+AgICBgX+GgYGAgYGAgH6CgICAf39+gYGAf4B/goF/f4CBgIF9f3+BgYB/gIJ/gICBgH+Bfn+Af4CCf3+Af4OAgIB/foCCfn6EgYKBgYCBgH+CgIGAgIF+f4GBf4KBf3+Agn6AgH6BgX9/gH+AgH5+gYF/gH+Bf4GBgIF+foCCgIGBfn57f4CAf4CAgIB/gIGBgH9/gIGCgICBgYCAf4GAf3+AfoF+gIB8gYCBe4F9f4CAf4F9foKAf4CAgYCAgICAgH6Cf4GCgICBgoF+gYCCgoGBgYCAgH6AgIGBgYCAf4CBf3+Afn+AgYF+foGCholwgH+AgICAgIF/gH9/gn+AgYGAgYKAf3+BgIF/gIB/gYGAgIF/gYB/f3+CgYCBfoCCf4CBgYF/f4F9gYB8gIKBf357fn59fX97f39+fYB+foB+fn9+foGAfn9+fYF/fYF8fYJ9foR5fYV6e4h7foN7f4J+gIJ+gIJ/gIJ/gYF9gYJ+gYJ/goF+goF+g4J9g4B9gn9/f4GBgYaAgIB9gIF+gH+BgIKBf35/f39+f4B/gYB/f3+AgX+BgYGAgICBgX9/gX9/fn9/gX5+f4F/gICBgYCCfX6CgICBfoB+gYGBgYCAfoB+f4CCf39/gYB+gICBgICDgIF+gIJ/gYCAfoB+gIF+gYCBf3+AgICBf4B9gYGAgICAg319gYGBf4OCgICCgIB/gn9+gYB/gICAf3+AgICCgYCAgn+EgIF/goCAgYB/f3+BgICBgYGAg3p9gn+JgIGEg4CGg4CEf36FgoCEgoGGg4CIgH6Gf36Bfn+AfYF0f39/goKBg4CJgIGDgIGDf4CFgoSEdoJ9f4SEf4CCf39+f36Ff39+gYGGgICFgIGAgoGCgYGGgIN+f4GFf3+EfoGHgX+Ff4B3gYF/gIF/gIOFgH+Kg3yGgYF/eYeHf4GHf3+Gh36Gfn+DgICCgH+CgIGBgoOGf36Ef4KJgn6GgX+Finx4g4GFgICEgIGDeIJ9eH59gH6Gfn+DfoCCiHt9fYGIfoF9gICDgX6DgYB8gH+AfoGCgH6IfYOLf36JgoCFgX9+f4KDgH94f3+HgX+AhHqTf4OHgX+Hfn+Fd4h2f32Hf4KFgIGGf36EgIGEeoF/gn+Af4GGgIGBf4J/f3+AfoCIgYGBgn97gH9/f36Bf4WFgIKAgoGEfoB+gYF9fX+DgH2FgH6Bfn+Hf3+Ef32HgH+AgYCLgYOHgX9+gX6Gf36EgYCCgYGBgH+Ff4CBgH9+goGGfoJ+f39/gH+Gf4CGgH6CgICBg4GIfn9+gH+EgoCGgYCFgIOHgYCBgH+DgYCBgH6FgIaAgIB+hHh+gYGCfn+IfICFgH+EgXZ9gYOHgoSEfoGEfoOChXl+goCGg36Gf4GFf32Hg36GhH+DgoB+g4CGgoCBd4F9gH+BgIF/f39+goGJgX99gYCBf4CCf4OIgH+Mf4GHgHx/gIF/f4CBgIKGfYOGf36HgoF3gIB/gX2Df398gn+BgIKHgICBgYF/gYGCgoKEg4B/gYF+gICCdoOAgIF/goGCf4CDgYB+gYCBgn59gX58gH59gX5+lJ2NgX9+gYJ+hXx9fn9+e4F9f4B6gX1+fn95gIJ+foB+goB/f4CAfn+AfIZ7gX99g32FgoGBgIF/gYGBgYCCgH9/f4J7gYN+gYGAgIKCfIJ/f398gIGBfoKCgoCAfoB+fn+FgH+AgH+AgYGCgIOAgX2AfoOJgn6AgH+DhH93fn+Af4CEf4OCf3+BgoCDhn59gYGBfIJ/fH6FgH+Bg32Ff4B/goB/gH+AgIGDgH+EgICAgH9/gH91f4B/f396gnyJgH+Cfn+AeoV9gX2AgICAe3+Af4CCgX+BgoCAd4OUgYGCgICBf4CBgYCBfn6Bgn9+f39+g36HfX9+fX9/f4V9gYCBgYJ3fX+Df4GEgH+BfoB+gIB9f4B+goKJfYKFgH2DgoGAf39/gH5+gYF9gIGBgn9+gX9/fn+Cf399f4CDfYF9fH6DgIB+f3+Cf36BgYCDgH9+f399gIGDfH5/gX6AgH+Cf4OBgoGEgYGChXx8gX99gIN/gYF+gICCgnuFf391f4KEfn2EfYCEgoF+gX+AfoCBgXyGgIJ8fYF/gICBg3x/gYB/gX5/gH+Dfn9+gH6Cg4B/fn+Dg3+Cg4GCgIGCf4OFgH+Cf3+Aen9+goGAfoCCgIODf3+Cf4F8f4B8gH9+foCCf4F/gIKBgX56gH97f4OCfYCEfIKEf4GFf4CDgn6BgoGBf4GAgIJ/gX+CgYGAf4GBgICBgXt/gIGBgn5/foB+gIKAgoF7gX+DgH99f4GAgoJ+gIOCf3yGgYCAe4N9goCCfoKCg4F4gH+DgYGChIV/f3+DgH+BgYJ7goJ/g4N/gYF/hoR9f359gYGCfX9+g4CEgIB8foCBgH6Dgn+BgYCBgIB7gIOBgX+Egn9/f4F/gYGDgH5+hHyFfoGDfIOFg4R/gIGAf4N+fYWJgIODf4GBf4OEgICAgH2HfH5/f3+BgYGCgX+BgH9/g4SBgIOBgX+DgoJ/gX2CgIGCgIGAgYB/gX+BgH99f36AgICDg4GFgYCDf4CBg4KEf4GCgIGCf395g3+CgYGBg4KAgX+BgYB8f4GAgIKEgICBgH6BgoGDg4CFgIF+gYCDf3+CeYKCfn6CfH+CfYB+goGAg36AfYKEgYGFgX99gYF/foF+f4KGf4F9foGBgH9/gYGDgH+Gf39+f4CBgoB/fX9+gIaFg4CGf35/gn+BgoGAfX+DgYGBgYCCgYCDfoGAgYKCfn6BgH2Cf4CDgYF/gIKGgH+EgIF+gn9+fYB/gYGGgYGCgICBgIF/gn5/gIGAgX1/foGEf3+BfYF/goCCgYGDgH6EgIKAf4J/f32CgYCAgYF/gH+CgIF6gn+EfYB+gYGAgYZ6f4F7fn94gICCfH97gX+CgH+DgIGBfoCBgoB/gIN/gH6AgIF+gICEgH+Dg4WHgIF6g4B6gXt6gH95f4F/gIB8f4B7gIF5gYGBgoF/goF9foGBgH9/gH93gX5/gIGAg3x7f4B5f4B9gICEg4B6gH1+gH92f4GAg317gICCfX99fX18gYJ/goB3f395gYF4f395gnp9eoF2fX96gYCBgXt3foJ6hIV5f4F/gIGBgH+CfoB/f32BfoF9goB/gIJ9foF+fn99f4B+goB9fn95gH15gH9/f4F/gIGBgn97gH16gYGBgX5/gX58gX99gX+CfoKAf39+f4CAgH54gYGAgIB9fX96fX5+f318gIN6en95gHaMgIWDfYB/gX95gIN/gICBhH97gIGCfoF5e4F8f4J8fn+Agn+Egn9/gYGEgoB7gH6Af4J+gnp6hX55gX+DgIGCgH6Af4B5gYWHfn9+f397gIGDgX+Bf4B/gHt7gYF8g4B8f4CBf4GAgX9+hId6gX2Agn55f4CDf4GCfYB5gIF7gICCgoB7gYF/gH99gHx+gYB7gYF5goF6gH5/f3+AfX+CgX97f4CDe4B8f356gYN+fYB+gYGAfIF4goF/gX+AgYN9gIGEf3t4gYB6gIN7gIF6gYN4gIGAf3+DgIF7gYB7goV5gH+AgICBgYF7gIGCgoN3g4R8gH5+f4F7goR8gH96f39+gIGDgICDgIGAgH2Bf3+EgICAfIB5gnt5f4CBf35/gIF8f36AgH5+hIR5gX6Af4N6f4J+fH97gIF/gYF/fn1/gICHgH96gH54f3+DfoB/gYF+gIF+fH6AgH6BfYB5gIGCgX+AfX9+fYB/e4KAeoB/e4B+fn99eoJ8fYB/gH5+eoF/fYCAeoF8fIF/e4J8fYF/e4N7fYN8foJ5f4J5foV6gIZ8gYR9gYR8gYJ+goV+g4KBg4Z+gn59g4B9hIV6hIF9iINzf4J/gIN8f4N7goN+f39/f359gYJ+gIB+gH5/foB8f4B+f4CCf31+gX+BfYCAgYF9hIF9gIF/gICAgIB/gYGDfYB7f4CCf4F+gX+BgICAgoB8gX+CgX98gH99gIB7gYCCgYCCgIB9gH+EfoB8gH+AfYCAfYF9f39/gYF9f39+gX9+gX59f4GBgX6Gf4GBgIB/f4F/f4CCgYF/f3+CfoGBf3+BfoCCgoB8fYGCf358gIJ/gH+CgX97`),f7=(e,{radius:t=2.5,color:n=`#a9b7b0`,...r}={})=>s5(e,{mesh:l7(),points:d7,side:16},{radius:t,color:n,...r}),p7=`
out vec3 vWorld;
out vec3 vLocal;
out vec3 vNormal;
out vec2 vUv;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  vLocal = position;
  vNormal = mat3(modelMatrix) * normal;
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,m7=`
void main() { gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }`,h7=`
out vec4 color;
void main() { color = vec4(1.0); }`,g7=`
precision highp sampler2DShadow;
in vec3 vWorld;
in vec3 vLocal;
in vec3 vNormal;
in vec2 vUv;
out vec4 color;

uniform sampler2DShadow uAtlas;
uniform vec4 uRows[COUNT * 3];
uniform vec3 uDir[COUNT];
uniform vec4 uLight[COUNT];
uniform int uDirect;
uniform vec3 uSky;
uniform vec3 uBounce;
uniform vec3 uKeyDir;
uniform vec3 uKey;
uniform vec3 uAlbedo;
uniform float uRough;
uniform float uSpec;
uniform float uGrain;
uniform sampler2D uMap;
uniform vec3 uPaper;
uniform vec3 uOpen;
uniform vec3 uLampOpen;
uniform float uPool;
uniform vec2 uPoolAt;
uniform float uNight;
uniform vec2 uLoose;
uniform float uSet;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

// While something moves there are only a few light samples, and their hard shadow edges would show as
// streaks. Then each pixel looks a little to the side on its own surface, which turns them into fine grain.
vec3 sideA, sideB;
vec2 swing;
void loosen(vec3 n) {
  float a = 6.2831853 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + uSet * 0.5);
  swing = vec2(cos(a), sin(a));
  sideA = normalize(cross(n, abs(n.x) > 0.7 ? vec3(0, 0, 1) : vec3(1, 0, 0)));
  sideB = cross(n, sideA);
}

float lit(int i, vec3 p) {
  swing = mat2(-0.7373689, 0.6754903, -0.6754903, -0.7373689) * swing; // the golden angle, so no two lights agree
  p += (sideA * swing.x + sideB * swing.y) * (i < uDirect ? uLoose.x : uLoose.y) * (0.35 + 0.65 * fract(float(i) * 0.37));
  vec4 q = vec4(p, 1.0);
  vec3 s = vec3(dot(uRows[i * 3], q), dot(uRows[i * 3 + 1], q), dot(uRows[i * 3 + 2], q));
  if (any(lessThan(s.xy, vec2(0.002))) || any(greaterThan(s.xy, vec2(0.998)))) return 1.0;
  vec2 tile = vec2(i % COLS, i / COLS);
  return texture(uAtlas, vec3((s.xy + tile) / vec2(COLS, ROWS), s.z - 0.0006));
}

vec3 shoulder(vec3 c) {
  vec3 over = max(c - 0.78, 0.0);
  return min(c, 0.78) + 0.22 * (1.0 - exp(-over / 0.22));
}

// A plain studio: dim floor, brighter overhead, one soft light where the key is.
vec3 studio(vec3 r, float rough) {
  float up = r.y;
  vec3 c = uSky * mix(0.35, 1.5, smoothstep(-0.2, 0.9, up));
  float k = dot(r, uKeyDir);
  c += uKey * 1.5 * smoothstep(0.80 - rough * 0.7, 0.97, k);
  return c;
}

void main() {
  vec3 n = normalize(vNormal);
#ifdef SHEET
  if (dot(n, cameraPosition - vWorld) < 0.0) n = -n;
#endif
  vec3 v = normalize(cameraPosition - vWorld);
  loosen(n);

#ifdef GROUND
  vec3 day = vec3(0.0), lamp = vec3(0.0);
  for (int i = 0; i < COUNT; i++) {
    float s = lit(i, vWorld + vec3(0.0, 0.02, 0.0));
    vec3 c = uLight[i].rgb * uDir[i].y * s;
    day += c * (1.0 - uLight[i].w);
    lamp += c * uLight[i].w;
  }
  vec2 fromPool = vWorld.xz - uPoolAt;
  float pool = exp(-dot(fromPool, fromPool) / 85.0);
  // Light page: open ground is exactly the page colour. Dark page: the lamp adds a glow on top.
  vec3 shade = mix((day + lamp) / (uOpen + uLampOpen), day / uOpen, uNight);
  shade = mix(shade, vec3(dot(shade, vec3(0.3, 0.5, 0.2))), 0.9);
  shade *= mix(vec3(1.0, 0.965, 0.92), vec3(1.0), clamp(shade.g, 0.0, 1.0));
  // Store how much page shows through, not the page itself. The last pass puts today's page colour
  // under it, so the averaged picture never lags behind the page while the palette fades.
  float through = clamp(min(shade.r, min(shade.g, shade.b)), 0.0, 1.0);
  color = vec4(uPaper * (shade - through + lamp * pool * uPool * uNight), 1.0 - through);
#else

  vec3 albedo = uAlbedo;
#ifdef MAP
  albedo *= texture(uMap, vUv).rgb;
#endif
#ifdef WEAVE
  float edge = min(vUv.y, 1.0 - vUv.y);
  // Fine diagonal twill and a slightly tighter woven edge.
  albedo *= 0.97 + 0.03 * sin((vUv.x + vUv.y) * 70.0);
  albedo *= 0.9 + 0.1 * smoothstep(0.07, 0.1, edge);
#endif
  float g = noise(vLocal.xz * 34.0) * 0.6 + noise(vLocal.xz * 11.0) * 0.4 - 0.5;
  albedo *= 1.0 + g * uGrain;

  vec3 e = vec3(0.0), gloss = vec3(0.0), open = vec3(0.0);
  float a2 = uRough * uRough * uRough * uRough;
  for (int i = 0; i < COUNT; i++) {
    vec3 l = uDir[i];
    float nl = dot(n, l);
    if (nl <= 0.0) continue;
    vec3 c = uLight[i].rgb * lit(i, vWorld + n * 0.05 + l * 0.02) * nl;
    e += c;
    if (i < uDirect) {
      vec3 h = normalize(l + v);
      float nh = dot(n, h);
      float d = nh * nh * (a2 - 1.0) + 1.0;
      gloss += c * a2 / (d * d * 4.0 * max(0.1, dot(v, h) * dot(v, h)) * (uRough + 0.5)) * 0.4;
    } else {
      open += c;
    }
  }
  float access = clamp(dot(open, vec3(0.333)) / max(dot(uSky, vec3(0.333)), 1e-4), 0.0, 1.0);
  e += uBounce * (1.4 - 0.6 * n.y);
  float fres = uSpec + (1.0 - uSpec) * pow(clamp(1.0 - dot(n, v), 0.0, 1.0), 5.0) * (1.0 - uRough) ;
  vec3 mirror = studio(reflect(-v, n), uRough) * mix(0.25, 1.0, access);

#ifdef METAL
  color = vec4(shoulder(albedo * (mirror * 1.15 + gloss * 0.25 + e * 0.25)), 1.0);
#elif defined(PANE)
  color = vec4(mirror * fres + gloss * uSpec, 0.10);
#else
  color = vec4(shoulder(albedo * e + mirror * fres * (1.0 - uRough * 0.6) + gloss * uSpec), 1.0);
#endif
#endif
}`,_7=`
out vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,e9=`
in vec2 vUv;
out vec4 color;
uniform sampler2D uOld;
uniform sampler2D uNew;
uniform float uMix;
void main() { color = mix(texture(uOld, vUv), texture(uNew, vUv), uMix); }`,t9=`
in vec2 vUv;
out vec4 color;
uniform sampler2D uNew;
uniform vec3 uPaper;
void main() {
  vec2 e = vUv * 2.0 - 1.0;
  e *= e;
  float m = 1.0 - smoothstep(0.84, 0.99, pow(dot(e, e), 0.25)); // fades out before the canvas edge
  vec4 c = texture(uNew, vUv);
  vec3 l = c.rgb + uPaper * (1.0 - c.a);
  vec3 s = mix(l * 12.92, 1.055 * pow(max(l, 1e-5), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, l));
  float d = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
  color = vec4((clamp(s, 0.0, 1.0) + d / 255.0 * step(0.02, m)) * m, m);
}`,n9={hw:12,hh:6.8,r:2,h:1.35,floor:.32},r9=64,i9=3,a9={wait:.15,step:.12,time:.45,height:.8,write:.9},o9={fold:2.2,swap:.8,arc:1.3,hover:.25,slip:[.2,.5],idle:20,turn:[1.85,0],thin:[.75,.5],lie:{top:[.1,.04],open:[.27,0]},narrow:{at:380,r:[2.55,1.7],top:[7.6,9.9],peek:[10.4,7.8],open:[[8,9.25],[8,8.9]],share:[.65,1]},wide:{at:850,r:[3.3,2.2],top:[7.3,10.3],peek:[10.2,7.8],open:[[7.5,9.95],[7.5,9.5]],share:[.62,1]}};function s9(e,{sky:t,page:n,date:r,content:i,motion:a,view:o,side:c,playback:l,reduced:u,onWake:d,wind:f,onHover:m,onOpen:h,onPaper:g,onReady:v,onLost:y}){let b=new r8({alpha:!0,antialias:!1,depth:!1,powerPreference:`low-power`});b.autoClear=!1;let x=b.domElement;x.setAttribute(`aria-hidden`,`true`);let[S,C]=[4,4],w=S*C,T=Math.min(1024,Math.floor(b.capabilities.maxTextureSize/S)),E=new ti(S*T,C*T,{format:ee,generateMipmaps:!1});E.depthTexture=new ud(S*T,C*T,p),E.depthTexture.compareFunction=515,E.depthTexture.minFilter=E.depthTexture.magFilter=s,E.scissorTest=!0;let D=new o_(-17,17,17,-17,1,61);D.layers.set(1);let O={uAtlas:{value:E.depthTexture},uRows:{value:Array.from({length:w*3},()=>new _r)},uDir:{value:Array.from({length:w},()=>new Y)},uLight:{value:Array.from({length:w},()=>new _r)},uDirect:{value:0},uSky:{value:new Y},uBounce:{value:new Y},uKeyDir:{value:new Y},uKey:{value:new Y},uPaper:{value:new ao},uOpen:{value:new Y},uLampOpen:{value:new Y},uPool:{value:0},uPoolAt:{value:new J(-2,-1.5)},uNight:{value:0},uLoose:{value:new J},uSet:{value:0}},k=[E,E.depthTexture],A=e=>(k.push(e),e),j=(e,{rough:t=.8,spec:n=.03,grain:r=.03,map:i=null,defines:a={},...o}={})=>A(new uh({glslVersion:rn,vertexShader:p7,fragmentShader:g7,defines:{COUNT:w,COLS:S,ROWS:C,...i&&{MAP:1},...a},uniforms:{...O,uAlbedo:{value:new ao(e)},uRough:{value:t},uSpec:{value:n},uGrain:{value:r},uMap:{value:i}},side:2,blending:0,...o})),M=new so;M.matrixWorldAutoUpdate=!1;let N=new ga;M.add(N);let P=(e,t,n,r=!0)=>{let i=new _u(A(t),n);return i.frustumCulled=!1,r&&i.layers.enable(1),e.add(i),i},te=P(M,new eh(70,70).rotateX(-Math.PI/2),j(`#fff`,{defines:{GROUND:1},depthWrite:!1}),!1);te.renderOrder=-1;let{hw:F,hh:I,r:ne,h:L,floor:re}=n9,R=[{hw:6.3,hh:6.25,r:1.45,x:-5.15,z:0},{hw:4.9,hh:3,r:1.45,x:6.55,z:-3.25},{hw:4.9,hh:3,r:1.45,x:6.55,z:3.25}];P(N,g8(f8(n9,[...d8(-.6,.62,.6,-90,0),...d8(-.2,L-.2,.2,0,90)]),m8({hw:F,hh:I,r:ne,d:-.2},R.map(e=>({...e,d:.2})),L),...R.map(e=>f8(e,[...d8(.2,L-.2,.2,90,180),...d8(-.5,re+.5,.5,0,-90,-1)],1))),j(`#d3cdc1`,{rough:.75,grain:.035}));let ie={w:5.2,d:3.35,h:1.15},ae=new ga,oe=new ga;oe.position.y=ie.h/2,ae.add(oe);let se=i.sides.slice(0,a.tapeSides?2:1).map((e,t)=>{let n=new ga,r=new ga;return n.position.y=-ie.h/2,r.rotation.z=t*Math.PI,r.add(n),oe.add(r),{half:r,reels:function(e,t){let{w:n,d:r,h:i}=ie,a={hw:n,hh:r,r:.38},o={hw:2.75,hh:.86,r:.85,z:-.3},s=[[-3.45,r-.16],[-3.15,2.12],[3.15,2.12],[3.45,r-.16]],c=j(`#33312f`,{rough:.66,spec:.03,grain:.05});P(e,g8(f8(a,[...d8(-.14,.14,.14,-90,0),...d8(-.14,i-.14,.14,0,90)]),m8({...a,d:-.14},[o],i),h8(s,i-.1,.15,.04)),c);let l=m8({hw:4.65,hh:2.42,r:.2,z:-.62},[{...o,d:.12}],i+.012).translate(0,0,.62);P(e,_8(l,9.3,4.84),j(`#ffffff`,{map:A(lx(9.3,4.84,t)),rough:.9,spec:.02}),!1).position.z=-.62,P(e,g8(f8(o,[[0,i,-1,0],[0,i-.6,-1,0]]),m8({...o,d:.4},[],i-.6)),j(`#1b1a19`,{rough:.7}),!1);let u=j(`#3a2a22`,{rough:.4,spec:.05,grain:0}),d=j(`#e6e1d6`,{rough:.6}),f=[-1.62,1.62].map(t=>{let n=new ga;n.userData.pack=P(n,new md(1,64).rotateX(-Math.PI/2),u,!1);let r=new rp().absarc(0,0,.6,0,Math.PI*2),a=new np;for(let e=0;e<36;e++){let t=-e/36*Math.PI*2,n=e%6==0?.25:.41;a[e?`lineTo`:`moveTo`](Math.cos(t)*n,Math.sin(t)*n)}return r.holes.push(a),P(n,h8(r,.01,.16,.03),d,!1),P(n,new md(.42,32).rotateX(-Math.PI/2).translate(0,.012,0),j(`#121110`),!1),n.position.set(t,i-.42,o.z),e.add(n),n}),p=P(e,m8({...o,d:0},[],i-.03),j(`#ffffff`,{rough:.12,spec:.05,defines:{PANE:1},transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205}),!1);p.renderOrder=2;let m=[],h=[];for(let[e,t]of[[-4.9,-3.05],[4.9,-3.05],[-4.75,2.85],[4.75,2.85],[0,2.72]]){let n=i+(e===0?.05:0);m.push(new md(.15,24).rotateX(-Math.PI/2).translate(e,n+.012,t));for(let r of[.5,.5+Math.PI/2])h.push(new eh(.2,.045).rotateX(-Math.PI/2).rotateY(r+e).translate(e,n+.02,t))}return P(e,g8(...m),j(`#6b6864`,{rough:.45,defines:{METAL:1}}),!1),P(e,g8(...h),j(`#1b1a19`),!1),f}(n,e)}});ae.position.set(-5.15,re,0),ae.rotation.y=.105,N.add(ae);let ce=new ga,{card:le,link:ue}=function(e){let t={hw:3.6,hh:2.15,r:.34},n=g8(f8(t,[[-.02,0,0,-1],[0,.02,1,0],[0,.07,1,0],[-.02,.09,0,1]]),m8({...t,d:-.02},[{hw:.75,hh:.16,r:.155,z:-1.73}],.09)),r=new ga;r.position.set(0,re+.065-1.52,2.8499999999999996),e.add(r);let o={rough:.6,spec:.03,grain:.01};if(P(r,_8(n,7.2,4.3),j(`#ffffff`,{map:A(dx(7.2,4.3,i)),...o})).position.y=-.045,a.badgeFlip){let e=_8(m8({...t,d:-.02},[{hw:.75,hh:.16,r:.155,z:-1.73}],0),7.2,4.3),{uv:n,normal:a}=e.attributes;for(let e=0;e<n.count;e++)n.setX(e,1-n.getX(e)),a.setY(e,-1);P(r,e,j(`#ffffff`,{map:A(ux(7.2,4.3,i.badgeBack)),...o})).position.y=-.046}let s=j(`#aaa7a1`,{rough:.3,grain:0,defines:{METAL:1}});P(e,f8({hw:.6,hh:.3,r:.12},[...d8(-.07,-.08,.07,-90,0),...d8(-.07,.1,.07,0,90)],1),s);let c=[];for(let e=0;e<24;e++){let t=e/24*Math.PI*2,n=Math.sin(t)*.3+Math.sign(Math.sin(t))*.38;c.push(new Y(Math.cos(t)*.3,0,n))}let l=P(e,new nh(new sf(c,!0),80,.065,10,!0),s);return l.rotation.x=.83,l.position.set(0,-.52,.78),{card:r,link:l}}(ce);ce.position.set(6.6,1.52,-6.15),ce.rotation.y=-.035,N.add(ce);let de=new ga,fe=function(e,t,n){let r=[...mx(n,.75,.75,.7),...mx(`now`,.75,1.7,.7)].map(e=>({points:e,length:e.slice(1).reduce((t,n,r)=>t+Math.hypot(n[0]-e[r][0],n[1]-e[r][1]),0)})),i=r.reduce((e,t)=>e+t.length,0),a,o=(n,o)=>{a=n,n.fillStyle=`#efdf9c`,n.fillRect(0,0,e,t),n.strokeStyle=`#2b3040`,n.lineWidth=.06,n.lineCap=n.lineJoin=`round`;let s=o*i;for(let{points:e,length:t}of r){if(s<=0)break;n.setLineDash(s<t?[s,99]:[]),px(n,e),s-=t}},s=ox(e,t,e=>o(e,1));return{texture:s,write(e){o(a,e),s.needsUpdate=!0}}}(6.1,4.15,r),pe=j(`#ffffff`,{map:A(fe.texture),rough:.9,spec:.02,grain:.03,defines:{SHEET:1}}),me=P(de,nx(6.1,4.15,9),pe);me.position.x=-3.05,de.position.set(6.6,re,2.95),de.rotation.y=.175,N.add(de);let he=(e,t)=>j(e,{map:t,rough:.9,spec:.02,grain:.03,defines:{SHEET:1}}),ge=(a.twist?[[`penrose`,f7({BufferGeometry:al,BufferAttribute:oc,Mesh:_u},{radius:1,material:he(`#e3ddce`,A(cx(function(){let{vertices:e,lines:t}=s7();return{n:16,vertices:e,segments:t.map(({type:t,a:n,b:r})=>({type:t,a:e[n],b:e[r]}))}}(),.12)))})],[`cube`,t7({BufferGeometry:al,BufferAttribute:oc,Mesh:_u},{radius:1,material:he(`#a9b7b0`,A(cx({n:8,vertices:p5,segments:h5.map(({type:e,a:t,b:n})=>({type:e,a:p5[t],b:p5[n]}))})))})]]:[]).map(([e,t],n)=>{let r=new ga;return t.object3D.rotation.y=o9.turn[n],t.object3D.layers.enable(1),r.add(t.object3D),M.add(r),k.push(t),{name:e,model:t,holder:r,folded:1,reach:t.flatRadius??2*t.radius,hit:null}}),z=null;function _e(){if(!z)return;let e=or.swap.value,t=ri(0,1,e);ge.forEach((n,r)=>{let i=r?t:1-t,a=ri(0,1,or[`fold`+r].value),o=or[`lift`+r].value;n.folded!==a&&(n.folded=a,n.model.setFold?.(a));let s=e=>z.open[r][e]+(z.peek[e]+(z.top[e]-z.peek[e])*i+o9.slip[e]*o*(1-i)-z.open[r][e])*a,[c,l]=o9.lie.open.map((e,t)=>e+(o9.lie.top[t]*i-e)*a),u=or.swap.goal===r?Math.sin(Math.PI*e)*o9.arc:0;n.holder.position.set(s(0),(c+u+o9.hover*o*i*a)*z.unit,s(1)),n.holder.quaternion.setFromAxisAngle(z.axis,l);let d=z.r[r]*(z.share[r]+(1-z.share[r])*a);n.holder.scale.set(d,d*(o9.thin[r]+(1-o9.thin[r])*i),d),n.hit?.scale.setScalar(1+(1.1*n.model.radius/n.reach-1)*a),n.holder.updateMatrixWorld()}),rt()}let et=[],tt=new Y,nt=[];function rt(){if(!et.length)return;let e=x.getBoundingClientRect(),t=ea.getBoundingClientRect();e.width&&ge.forEach((n,r)=>{let[i,a,o,s]=[1/0,1/0,-1/0,-1/0];for(let r=0;r<8;r++){tt.set(n.reach*Math.cos(r*Math.PI/4),0,n.reach*Math.sin(r*Math.PI/4)).applyMatrix4(n.hit.matrixWorld).project(B);let c=(tt.x+1)/2*e.width+e.left-t.left,l=(1-tt.y)/2*e.height+e.top-t.top;i=Math.min(i,c),o=Math.max(o,c),a=Math.min(a,l),s=Math.max(s,l)}let c=[[`left`,i],[`top`,a],[`width`,o-i],[`height`,s-a]].map(([e,t])=>e+`:`+Math.round(t)+`px`).join(`;`);nt[r]!==c&&(et[r].style.cssText=nt[r]=c)})}let it=a9.wait+2*a9.step+a9.time,at={width:1,thick:.06,back:3.65,length:15.5,bend:.11},[ot,st]=[6.6,-6.15],ct=new J(0,-1),lt=new J(-1,.27).normalize(),ut=ct.clone().add(lt).normalize(),dt=new J(-ut.y,ut.x);dt.dot(ct)<0&&dt.negate();let ft=e=>(t,n)=>{let r=n*at.width/2,i=new J(ct.x*(t-at.back)-ct.y*r,ct.y*(t-at.back)+ct.x*r),a=i.dot(dt),o=.045;if(a>0){let e=Math.min(Math.PI,a/at.bend),t=Math.max(0,a-Math.PI*at.bend);i.addScaledVector(dt,at.bend*Math.sin(e)-a-t),o+=at.bend*(1-Math.cos(e))*(1-ri(1,3.2,t))}let s=ot+ct.x*at.back+i.x,c=st+ct.y*at.back+i.y;return a<=0&&(o+=1.36*ri(-9.3,-6.5,c)+e*Math.max(0,(c-st+3)/3)**2),[s,o,c]},pt=P(N,ex(ft(0),at.length,at.thick),j(`#cf4b2a`,{rough:.9,spec:.015,defines:{WEAVE:1}})),B=new a_(22,1,30,140),mt=new Y(0,.6,0),ht={x:0,y:0};function gt(){let e=55*Math.PI/180-ht.y;B.position.set(mt.x+Math.sin(ht.x)*Math.cos(e)*80,mt.y+Math.sin(e)*80,mt.z+Math.cos(ht.x)*Math.cos(e)*80),B.lookAt(mt),B.updateMatrixWorld()}let V={type:_,depthBuffer:!1},_t=A(new ti(1,1,{type:_,samples:4})),en=A(new ti(1,1,V)),H=A(new ti(1,1,V)),U=(e,t)=>A(new uh({glslVersion:rn,vertexShader:_7,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,blending:0})),tn=U(e9,{uOld:{value:null},uNew:{value:null},uMix:{value:1}}),nn=U(t9,{uNew:{value:null},uPaper:O.uPaper}),an=new J,on=A(new uh({glslVersion:rn,vertexShader:m7,fragmentShader:h7,side:2,blending:0})),sn=new so,cn=new _u(A(new eh(2,2)),nn);cn.frustumCulled=!1,sn.add(cn);let ln=(e,t)=>{cn.material=e,b.setRenderTarget(t),b.render(sn,B)},W=e5(t.sun);function G(e,t,n=0){O.uLoose.value.set(.16*n,.4*n),O.uSet.value=e,function(e){let{samples:t,direct:n}=function(e,t,n){let r=[e.sun,e.lamp].filter(e=>e.color[0]>.004),i=Math.round(n*.4/r.length)*r.length,a=[];for(let o=0;o<n;o++){let s=o<i,c=s?r[o%r.length]:null,l=s?i/r.length:n-i,u=s?Math.floor(o/r.length):o-i,d=n5((u+.5)/l+t*.754877666),f=2*Math.PI*n5(t5(u+1)+t*.569840291);if(s){let t=new Y(0,1,0).cross(c.dir).normalize(),n=c.dir.clone().cross(t),r=Math.sqrt(d)*c.spread,i=c.dir.clone().addScaledVector(t,Math.cos(f)*r).addScaledVector(n,Math.sin(f)*r).normalize();a.push({dir:i,color:_x(c.color,1/l/i.y),lamp:+(c===e.lamp)})}else{let t=Math.sqrt(d*.95),n=new Y(Math.cos(f)*t,Math.sqrt(1-t*t),Math.sin(f)*t);a.push({dir:n,color:_x(e.sky,1/l/n.y),lamp:0})}}return{samples:a,direct:i}}(W,e,w);O.uDirect.value=n,M.overrideMaterial=on,b.setClearColor(0,0),t.forEach(({dir:e,color:t,lamp:n},r)=>{O.uDir.value[r].copy(e),O.uLight.value[r].set(...t,n),D.position.copy(e).multiplyScalar(30).add(mt),D.lookAt(mt),D.updateMatrixWorld();let i=D.projectionMatrix.clone().multiply(D.matrixWorldInverse).elements;for(let e=0;e<3;e++)O.uRows.value[r*3+e].set(i[e]/2,i[e+4]/2,i[e+8]/2,i[e+12]/2+.5);E.viewport.set(r%S*T,Math.floor(r/S)*T,T,T),E.scissor.copy(E.viewport),b.setRenderTarget(E),b.clear(),b.render(M,D)}),M.overrideMaterial=null}(e);let{x:r,y:i}=an;B.setViewOffset(r,i,e*.7549%1-.5,e*.5698%1-.5,r,i),b.setRenderTarget(_t),b.setClearColor(0,0),b.clear(),b.render(M,B),tn.uniforms.uOld.value=en.texture,tn.uniforms.uNew.value=_t.texture,tn.uniforms.uMix.value=t,ln(tn,H),[en,H]=[H,en]}function un(){nn.uniforms.uNew.value=en.texture,ln(nn,null)}let dn=null,fn=null,K=!1,pn=!1,mn=!1,hn=a.settleIn&&!u.matches?0:1/0,q=0,gn=8,_n=i9,er=null,tr=0,nr=0,rr=2,X=!1,ir={x:0,y:0},ar=(e=170,t=21)=>({value:0,speed:0,goal:0,k:e,c:t}),or={listening:ar(),work:ar(),now:ar(),open:ar(),tilt:ar(90,18),flip:{...ar(),time:1.1},over:{...ar(),time:1.1},swap:{...ar(),time:o9.swap},fold0:{...ar(),time:o9.fold,goal:1},fold1:{...ar(),time:o9.fold,goal:1},lift0:ar(),lift1:ar(),pressTape:ar(900,42),pressBadge:ar(900,42),pressNote:ar(900,42)};function Z(){let e=(e,t)=>{or[e].goal=+!!t};e(`listening`,dn===`listening`),e(`work`,dn===`work`||o===`work`),e(`now`,dn===`now`),e(`open`,o===`now`),e(`tilt`,a.tapeTilt&&o===`listening`),e(`flip`,a.badgeFlip&&o===`work`),e(`over`,c===1),e(`pressTape`,fn===`listening`),e(`pressBadge`,fn===`work`),e(`pressNote`,fn===`now`),ge.forEach((t,n)=>e(`lift`+n,dn===t.name))}let sr=e=>{let t=Math.min(1,Math.max(0,(hn-a9.wait-e*a9.step)/a9.time));return a9.height*(1-t)**3},cr={top:0,open:!1},lr=!1,ur=0,dr=null;function fr(){let{swap:e}=or,t=e.value===e.goal;ge.forEach((n,r)=>{or[`fold`+r].goal=a.unfold&&cr.open&&cr.top===r&&t&&e.goal===r?0:1}),t&&ge.every((e,t)=>or[`fold`+t].value===1)&&(e.goal=cr.top);let n=lr&&cr.open?ge[cr.top].name:null;n!==dr&&(g(dr=n),et.forEach((e,t)=>e.setAttribute(`aria-expanded`,String(ge[t].name===n))))}function pr(e){lr=!0,cr.top===e?cr.open=!cr.open&&!!ge[e].model.setFold:Object.assign(cr,{top:e,open:!1}),clearTimeout(ur),cr.open&&(ur=setTimeout(()=>{cr.open=!1,li()},o9.idle*1e3)),li()}let mr={full:2.16,bare:.75},hr=.307;function gr(){let e=mr.full**2-mr.bare**2;[1-hr,hr].forEach((t,n)=>{let r=Math.sqrt(mr.bare**2+t*e);se.forEach(({reels:e},t)=>e[t?1-n:n].userData.pack.scale.set(r,1,r))})}let ei=[0,0],ni=0;function ii(){let e=or.listening.value*.45;for(let{reels:n}of se)n.forEach((n,r)=>{n.rotation.y=ei[r]+e+t.wound/1440*8*Math.PI/3})}let ai=0,oi=9;function si(){let e=Object.fromEntries(Object.entries(or).map(([e,t])=>[e,t.value])),t=ri(0,1,e.over)*Math.PI;oe.rotation.z=t,se.forEach(({half:t},n)=>{t.visible=se.length===1||e.over!==1-n}),ae.position.y=re+Math.max(e.listening*.6,e.tilt*.85)+ie.w*Math.sin(t)+sr(0)-e.pressTape*.1,ae.rotation.x=Math.max(e.listening*.05,e.tilt*.175);let n=ri(0,1,e.flip)*Math.PI,r=e.work*.22+1.75*Math.sin(n)**.7+sr(1)-e.pressBadge*.1;ce.position.y=1.52+r,ce.rotation.x=-Math.atan(2*(r-sr(1))/3),le.rotation.z=ue.rotation.z=n,ai!==r&&(ai=r,ex(ft(r),at.length,at.thick,pt.geometry)),_e(),de.position.y=re+e.now*.4+sr(2)-e.pressNote*.1,de.rotation.z=e.now*.025;let i=9+e.now*4+e.open*13;oi!==i&&(oi=i,nx(6.1,4.15,i,me.geometry))}function ci(){for(q=0;q<_n;q++)G(q,1/(q+1),1);gn=0}function li(){K=!0,d()}function ui(){mn=!0,li()}function di(e){q=0,gn=e,li()}function fi(){let t=x.clientWidth;if(!t)return;b.setPixelRatio(Math.min(devicePixelRatio,rr)),b.setSize(t,t,!1),b.getDrawingBufferSize(an);let{x:n,y:r}=an;_n=n>1200?1:i9,nr=0;for(let e of[_t,en,H])e.setSize(n,r);(function(t){if(!ge.length)return;let{narrow:n,wide:r}=o9,i=Math.min(1,Math.max(0,(t-n.at)/(r.at-n.at))),a=t>e.clientWidth*1.1?Math.max(0,460-t)*.007:0,o=(e,t)=>Array.isArray(e)?e.map((e,n)=>o(e,t[n])):e+(t-e)*i;z=Object.fromEntries([`r`,`top`,`peek`,`open`,`share`].map(e=>[e,o(n[e],r[e])])),z.r=z.r.map(e=>e-a),z.unit=z.r[0]/r.r[0],z.axis=new Y(z.top[1]-z.peek[1],0,z.peek[0]-z.top[0]).normalize(),_e(),M.updateMatrixWorld()})(t)}function pi({dark:e,colors:t}){O.uPaper.value.set(t.paper),O.uNight.value=e,ui()}function mi(e){t=e,W=e5(t.sun),O.uSky.value.set(...W.sky),O.uBounce.value.set(...W.bounce),O.uPool.value=W.pool;let n=W.sun.color[0]>W.lamp.color[0]?W.sun:W.lamp;O.uKeyDir.value.copy(n.dir),O.uKey.value.set(...n.color),O.uOpen.value.set(...W.sky.map((e,t)=>e+W.sun.color[t])),O.uLampOpen.value.set(...W.lamp.color),t.moving?ui():di(X?63:8)}let hi=new i1;hi.layers.set(2);let gi=A(new _l),_i=[[`listening`,ae,10.6,6.9],[`work`,{position:new Y(6.6,0,-2.9)},7.6,5.6],[`now`,de,6.8,5]].map(([e,t,n,r])=>{let i=new _u(A(new pd(n,1,r)),gi);return i.position.set(t.position.x,.8,t.position.z),i.layers.set(2),i.name=e,N.add(i),i});for(let e of ge)e.hit=new _u(A(new md(e.reach,6).rotateX(-Math.PI/2)),gi),e.hit.layers.set(2),e.hit.name=e.name,e.model.object3D.add(e.hit),_i.push(e.hit);let ea=e.parentElement,ta=e=>{if(e.target.closest?.(`button, a`))return null;let t=x.getBoundingClientRect();return hi.setFromCamera(new J((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),B),hi.intersectObjects(_i)[0]?.object.name??null},na=new AbortController,ra=(e,t,n)=>e.addEventListener(t,n,{signal:na.signal,passive:!0});et=ge.map((e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.className=`paper`,n.setAttribute(`aria-label`,i.papers[e.name].caption),n.setAttribute(`aria-expanded`,`false`),ra(n,`click`,()=>pr(t)),ra(n,`focus`,()=>{n.matches(`:focus-visible`)&&m(e.name)}),ra(n,`blur`,()=>m(null)),ea.append(n),n}),ra(window,`pointermove`,e=>{e.pointerType===`mouse`&&(ir.x=e.clientX/innerWidth*2-1,ir.y=e.clientY/innerHeight*2-1,u.matches||li())}),ra(ea,`pointermove`,e=>{if(e.pointerType!==`mouse`||er?.on||e.target.closest?.(`button, a`))return;let t=ta(e);ea.style.cursor=t?f&&t===`listening`?`grab`:`pointer`:``,t!==dn&&m(t)}),ra(ea,`pointerleave`,()=>{ea.style.cursor=``,dn&&m(null)});let ia=!1,aa=e=>{fn=e,Z(),li()};if(a.press){ra(e,`pointerdown`,e=>{e.button||aa(ta(e))});for(let e of[`pointerup`,`pointercancel`])ra(window,e,()=>{fn&&aa(null)})}if(f){e.style.touchAction=`pan-y pinch-zoom`,ra(e,`pointerdown`,e=>{!e.button&&e.isPrimary&&(er=ta(e)===`listening`?{x:e.clientX,y:e.clientY}:null)}),ra(e,`pointermove`,t=>{if(!er||!t.isPrimary)return;let n=t.clientX-er.x;!er.on&&Math.abs(n)>6&&Math.abs(n)>Math.abs(t.clientY-er.y)?(er={x:t.clientX,on:!0},e.setPointerCapture(t.pointerId),ea.style.cursor=`grabbing`,aa(null),f.hold()):er.on&&f.drag(n)});for(let e of[`pointerup`,`pointercancel`])ra(window,e,()=>{er?.on&&(f.release(),ea.style.cursor=``,ia=!0,setTimeout(()=>{ia=!1}),li()),er=null})}ra(ea,`click`,e=>{let t=ta(e);if(!t||ia)return;let n=ge.findIndex(e=>e.name===t);if(n>=0)return pr(n);a.press&&!u.matches?setTimeout(()=>{pn||h(t)},90):h(t)}),ra(document,`visibilitychange`,()=>{document.hidden||li()}),ra(x,`webglcontextlost`,()=>y());let oa=!1;b.debug.onShaderError=()=>{oa||pn||(oa=!0,console.warn(`A shader of the 3D tray did not compile. Flat tiles are shown instead.`),setTimeout(y))},ra(u,`change`,()=>di(8));let sa=()=>{if(fi(),!X)return di(8);ci(),un(),li()};ra(window,`resize`,rt);let ca=new ResizeObserver(sa);(function e(){matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener(`change`,()=>{e(),sa()},{once:!0,signal:na.signal})})(),Z(),cr.open=a.unfold&&hn!==1/0&&!!ge[0]?.model.setFold,fr();for(let e of Object.values(or))e.value=e.goal;return hn!==1/0&&fe.write(0),ii(),l?.progress!=null&&(hr=c?1-l.progress:l.progress),gr(),si(),gt(),M.updateMatrixWorld(),e.append(x),fi(),rt(),pi(n),mi(t),ca.observe(e),{frame:function(e){if(!K||pn||document.hidden)return!1;K=!1;let n=Math.min(.033,(e-tr)/1e3||.016),r=e-tr;tr=e,fr();let i=function(e){let t=!1;for(let n of Object.values(or))if(n.value!==n.goal||n.speed){if(t=!0,u.matches)n.value=n.goal,n.speed=0;else if(n.time)n.value+=Math.sign(n.goal-n.value)*Math.min(Math.abs(n.goal-n.value),e/n.time);else{for(let t=0;t<2;t++)n.speed+=((n.goal-n.value)*n.k-n.speed*n.c)*e/2,n.value+=n.speed*e/2;Math.abs(n.goal-n.value)<.001&&Math.abs(n.speed)<.01&&(n.value=n.goal,n.speed=0)}}return t}(n),o=function(e){if(hn===1/0)return!1;u.matches?hn=1/0:X&&(hn+=e);let t=(hn-it)/a9.write;return t>0&&fe.write(Math.min(1,t)),t>=1&&(hn=1/0,lr||(cr.open=!1),fi()),!0}(n),s=i||o;s&&si();let d=u.matches?0:ir.x*.018,f=u.matches?0:ir.y*.018,p=Math.abs(d-ht.x)+Math.abs(f-ht.y)>2e-4;if(p){let e=u.matches?1:1-Math.exp(-n*5);ht.x+=(d-ht.x)*e,ht.y+=(f-ht.y)*e,gt(),rt(),a.lampLean&&O.uPoolAt.value.set(-2+ht.x/.018*1.5,-1.5+ht.y/.018*1.5)}let m=function(e){let n=Math.min(1,Math.max(0,(l?.progress??(c?.6930000000000001:.307))+t.wound/1440*.3)),r=c?1-n:n;return hr===r||u.matches?!1:(hr+=(r-hr)*(1-Math.exp(-e*4)),Math.abs(r-hr)<5e-4&&(hr=r),gr(),!0)}(n),h=!u.matches&&!er?.on&&(l?l.playing:ni>0);h&&(ei=ei.map((e,t)=>e+n*(l?.75/se[c].reels[t].userData.pack.scale.x:2*ni/1.8))),ni>0&&!er?.on&&(ni=Math.max(0,ni-n)),ii(),M.updateMatrixWorld();let g=u.matches&&i;g&&di(8);let _=!g&&(s||p||h||m||mn);return mn=!1,_?(ci(),(nr=r>(_n>1?24:45)&&r<400?nr+1:Math.max(0,nr-1))>12&&(nr=0,_n>1?--_n:rr>1.25&&hn===1/0&&(rr=1.25,fi(),ci()))):(G(q,1/(q+1)),q+=1),q>=gn&&(un(),X||(X=!0,x.classList.add(`on`),v())),window.__traySettled=q>=r9&&hn===1/0,(_||q<r9)&&(K=!0),K},setSky:mi,setPage:pi,setPlayback(e){l=e,li()},setSide(e){c=e,!l&&!u.matches&&(ni=1.8),Z(),li()},setHover(e){dn=e,Z(),li()},setView(e){o=e,ni=e===`listening`&&!l&&!u.matches?1.8:0,Z(),li()},dispose(){pn=!0,clearTimeout(ur),na.abort(),ea.style.cursor=``;for(let e of et)e.remove();ca.disconnect();for(let e of k)e.dispose();b.dispose(),x.remove()}}}export{s9 as createTray};