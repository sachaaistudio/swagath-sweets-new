var xc=0,Wo=1,yc=2;var Vo=1,vc=2,hn=3,_n=0,Te=1,un=2,wn=0,ai=1,No=2,Po=3,Oo=4,Sc=5,Dn=100,bc=101,Cc=102,_c=103,Ic=104,Ac=200,Mc=201,Ec=202,wc=203,cr=204,hr=205,Tc=206,Rc=207,Zc=208,kc=209,Wc=210,Vc=211,Nc=212,Pc=213,Oc=214,Wr=0,Vr=1,Nr=2,oi=3,Pr=4,Or=5,Lr=6,Ur=7,Lo=0,Lc=1,Uc=2,Tn=0,Gc=1,Fc=2,Yc=3,zc=4,Kc=5,Dc=6,Hc=7;var Uo=300,ui=301,di=302,Gr=303,Fr=304,Es=306,ur=1e3,Kn=1001,dr=1002,Ke=1003,qc=1004;var ws=1005;var $e=1006,Yr=1007;var Bn=1008;var dn=1009,Go=1010,Fo=1011,Ki=1012,zr=1013,jn=1014,pn=1015,Di=1016,Kr=1017,Dr=1018,Hi=1020,Yo=35902,zo=35899,Ko=1021,Do=1022,He=1023,Pi=1026,qi=1027,Ho=1028,Hr=1029,qo=1030,qr=1031;var Jr=1033,Ts=33776,Rs=33777,Zs=33778,ks=33779,Xr=35840,Br=35841,jr=35842,Qr=35843,$r=36196,ta=37492,ea=37496,na=37808,ia=37809,sa=37810,ra=37811,aa=37812,oa=37813,la=37814,ca=37815,ha=37816,ua=37817,da=37818,pa=37819,fa=37820,ma=37821,ga=36492,xa=36494,ya=36495,va=36283,Sa=36284,ba=36285,Ca=36286;var us=2300,pr=2301,lr=2302,Mo=2400,Eo=2401,wo=2402;var Jc=3200,Xc=3201;var Bc=0,jc=1,Rn="",Ce="srgb",li="srgb-linear",ds="linear",Xt="srgb";var ri=7680;var To=519,Qc=512,$c=513,th=514,Jo=515,eh=516,nh=517,ih=518,sh=519,Ro=35044;var Xo="300 es",Qe=2e3,ps=2001;var In=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Se=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var no=Math.PI/180,fr=180/Math.PI;function Ws(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Se[i&255]+Se[i>>8&255]+Se[i>>16&255]+Se[i>>24&255]+"-"+Se[t&255]+Se[t>>8&255]+"-"+Se[t>>16&15|64]+Se[t>>24&255]+"-"+Se[e&63|128]+Se[e>>8&255]+"-"+Se[e>>16&255]+Se[e>>24&255]+Se[n&255]+Se[n>>8&255]+Se[n>>16&255]+Se[n>>24&255]).toLowerCase()}function Ut(i,t,e){return Math.max(t,Math.min(e,i))}function rd(i,t){return(i%t+t)%t}function io(i,t,e){return(1-e)*i+e*t}function as(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ut(this.x,t.x,e.x),this.y=Ut(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ut(this.x,t,e),this.y=Ut(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ut(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},An=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],p=r[a+0],m=r[a+1],g=r[a+2],S=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=p,t[e+1]=m,t[e+2]=g,t[e+3]=S;return}if(d!==S||c!==p||l!==m||h!==g){let f=1-o,u=c*p+l*m+h*g+d*S,M=u>=0?1:-1,I=1-u*u;if(I>Number.EPSILON){let T=Math.sqrt(I),w=Math.atan2(T,u*M);f=Math.sin(f*w)/T,o=Math.sin(o*w)/T}let C=o*M;if(c=c*f+p*C,l=l*f+m*C,h=h*f+g*C,d=d*f+S*C,f===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=T,l*=T,h*=T,d*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],p=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*m-l*p,t[e+1]=c*g+h*p+l*d-o*m,t[e+2]=l*g+h*m+o*p-c*d,t[e+3]=h*g-o*d-c*p-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),p=c(n/2),m=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=p*h*d+l*m*g,this._y=l*m*d-p*h*g,this._z=l*h*g+p*m*d,this._w=l*h*d-p*m*g;break;case"YXZ":this._x=p*h*d+l*m*g,this._y=l*m*d-p*h*g,this._z=l*h*g-p*m*d,this._w=l*h*d+p*m*g;break;case"ZXY":this._x=p*h*d-l*m*g,this._y=l*m*d+p*h*g,this._z=l*h*g+p*m*d,this._w=l*h*d-p*m*g;break;case"ZYX":this._x=p*h*d-l*m*g,this._y=l*m*d+p*h*g,this._z=l*h*g-p*m*d,this._w=l*h*d+p*m*g;break;case"YZX":this._x=p*h*d+l*m*g,this._y=l*m*d+p*h*g,this._z=l*h*g-p*m*d,this._w=l*h*d-p*m*g;break;case"XZY":this._x=p*h*d-l*m*g,this._y=l*m*d-p*h*g,this._z=l*h*g+p*m*d,this._w=l*h*d+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],p=n+o+d;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ut(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ql.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ut(this.x,t.x,e.x),this.y=Ut(this.y,t.y,e.y),this.z=Ut(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ut(this.x,t,e),this.y=Ut(this.y,t,e),this.z=Ut(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return so.copy(this).projectOnVector(t),this.sub(so)}reflect(t){return this.sub(so.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ut(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},so=new O,Ql=new An,Wt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],p=n[2],m=n[5],g=n[8],S=s[0],f=s[3],u=s[6],M=s[1],I=s[4],C=s[7],T=s[2],w=s[5],R=s[8];return r[0]=a*S+o*M+c*T,r[3]=a*f+o*I+c*w,r[6]=a*u+o*C+c*R,r[1]=l*S+h*M+d*T,r[4]=l*f+h*I+d*w,r[7]=l*u+h*C+d*R,r[2]=p*S+m*M+g*T,r[5]=p*f+m*I+g*w,r[8]=p*u+m*C+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,p=o*c-h*r,m=l*r-a*c,g=e*d+n*p+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return t[0]=d*S,t[1]=(s*l-h*n)*S,t[2]=(o*n-s*a)*S,t[3]=p*S,t[4]=(h*e-s*c)*S,t[5]=(s*r-o*e)*S,t[6]=m*S,t[7]=(n*c-l*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ro.makeScale(t,e)),this}rotate(t){return this.premultiply(ro.makeRotation(-t)),this}translate(t,e){return this.premultiply(ro.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ro=new Wt;function Bo(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rh(){let i=fs("canvas");return i.style.display="block",i}var $l={};function Oi(i){i in $l||($l[i]=!0,console.warn(i))}function ah(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var tc=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ec=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ad(){let i={enabled:!0,workingColorSpace:li,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Xt&&(s.r=Cn(s.r),s.g=Cn(s.g),s.b=Cn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Xt&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rn?ds:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Oi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Oi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[li]:{primaries:t,whitePoint:n,transfer:ds,toXYZ:tc,fromXYZ:ec,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:Xt,toXYZ:tc,fromXYZ:ec,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),i}var Ft=ad();function Cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ni(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _i,mr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_i===void 0&&(_i=fs("canvas")),_i.width=t.width,_i.height=t.height;let s=_i.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_i}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cn(e[n]/255)*255):e[n]=Cn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},od=0,Li=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ao(s[a].image)):r.push(ao(s[a]))}else r=ao(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ld=0,oo=new O,Ie=class i extends In{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=$e,a=Bn,o=He,c=dn,l=i.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Ws(),this.name="",this.source=new Li(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oo).x}get height(){return this.source.getSize(oo).y}get depth(){return this.source.getSize(oo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ur:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case dr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ur:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case dr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=Uo;Ie.DEFAULT_ANISOTROPY=1;var oe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],p=c[1],m=c[5],g=c[9],S=c[2],f=c[6],u=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-S)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+S)<.1&&Math.abs(g+f)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(l+1)/2,C=(m+1)/2,T=(u+1)/2,w=(h+p)/4,R=(d+S)/4,k=(g+f)/4;return I>C&&I>T?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=w/n,r=R/n):C>T?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=w/s,r=k/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=R/r,s=k/r),this.set(n,s,r,e),this}let M=Math.sqrt((f-g)*(f-g)+(d-S)*(d-S)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(f-g)/M,this.y=(d-S)/M,this.z=(p-h)/M,this.w=Math.acos((l+m+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ut(this.x,t.x,e.x),this.y=Ut(this.y,t.y,e.y),this.z=Ut(this.z,t.z,e.z),this.w=Ut(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ut(this.x,t,e),this.y=Ut(this.y,t,e),this.z=Ut(this.z,t,e),this.w=Ut(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gr=class extends In{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ie(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Li(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends gr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ms=class extends Ie{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xr=class extends Ie{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xe):Xe.fromBufferAttribute(r,a),Xe.applyMatrix4(t.matrixWorld),this.expandByPoint(Xe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ks.copy(n.boundingBox)),Ks.applyMatrix4(t.matrixWorld),this.union(Ks)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xe),Xe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(os),Ds.subVectors(this.max,os),Ii.subVectors(t.a,os),Ai.subVectors(t.b,os),Mi.subVectors(t.c,os),On.subVectors(Ai,Ii),Ln.subVectors(Mi,Ai),ei.subVectors(Ii,Mi);let e=[0,-On.z,On.y,0,-Ln.z,Ln.y,0,-ei.z,ei.y,On.z,0,-On.x,Ln.z,0,-Ln.x,ei.z,0,-ei.x,-On.y,On.x,0,-Ln.y,Ln.x,0,-ei.y,ei.x,0];return!lo(e,Ii,Ai,Mi,Ds)||(e=[1,0,0,0,1,0,0,0,1],!lo(e,Ii,Ai,Mi,Ds))?!1:(Hs.crossVectors(On,Ln),e=[Hs.x,Hs.y,Hs.z],lo(e,Ii,Ai,Mi,Ds))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xn=[new O,new O,new O,new O,new O,new O,new O,new O],Xe=new O,Ks=new Hn,Ii=new O,Ai=new O,Mi=new O,On=new O,Ln=new O,ei=new O,os=new O,Ds=new O,Hs=new O,ni=new O;function lo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ni.fromArray(i,r);let o=s.x*Math.abs(ni.x)+s.y*Math.abs(ni.y)+s.z*Math.abs(ni.z),c=t.dot(ni),l=e.dot(ni),h=n.dot(ni);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var cd=new Hn,ls=new O,co=new O,Ui=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ls.subVectors(t,this.center);let e=ls.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ls,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ls.copy(t.center).add(co)),this.expandByPoint(ls.copy(t.center).sub(co))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yn=new O,ho=new O,qs=new O,Un=new O,uo=new O,Js=new O,po=new O,gs=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yn.copy(this.origin).addScaledVector(this.direction,e),yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ho.copy(t).add(e).multiplyScalar(.5),qs.copy(e).sub(t).normalize(),Un.copy(this.origin).sub(ho);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qs),o=Un.dot(this.direction),c=-Un.dot(qs),l=Un.lengthSq(),h=Math.abs(1-a*a),d,p,m,g;if(h>0)if(d=a*c-o,p=a*o-c,g=r*h,d>=0)if(p>=-g)if(p<=g){let S=1/h;d*=S,p*=S,m=d*(d+a*p+2*o)+p*(a*d+p+2*c)+l}else p=r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+l;else p=-r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+l;else p<=-g?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+p*(p+2*c)+l):p<=g?(d=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+l):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+p*(p+2*c)+l);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ho).addScaledVector(qs,p),m}intersectSphere(t,e){yn.subVectors(t.center,this.origin);let n=yn.dot(this.direction),s=yn.dot(yn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yn)!==null}intersectTriangle(t,e,n,s,r){uo.subVectors(e,t),Js.subVectors(n,t),po.crossVectors(uo,Js);let a=this.direction.dot(po),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Un.subVectors(this.origin,t);let c=o*this.direction.dot(Js.crossVectors(Un,Js));if(c<0)return null;let l=o*this.direction.dot(uo.cross(Un));if(l<0||c+l>a)return null;let h=-o*Un.dot(po);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class i{constructor(t,e,n,s,r,a,o,c,l,h,d,p,m,g,S,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,p,m,g,S,f)}set(t,e,n,s,r,a,o,c,l,h,d,p,m,g,S,f){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=p,u[3]=m,u[7]=g,u[11]=S,u[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ei.setFromMatrixColumn(t,0).length(),r=1/Ei.setFromMatrixColumn(t,1).length(),a=1/Ei.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=a*h,m=a*d,g=o*h,S=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=m+g*l,e[5]=p-S*l,e[9]=-o*c,e[2]=S-p*l,e[6]=g+m*l,e[10]=a*c}else if(t.order==="YXZ"){let p=c*h,m=c*d,g=l*h,S=l*d;e[0]=p+S*o,e[4]=g*o-m,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=S+p*o,e[10]=a*c}else if(t.order==="ZXY"){let p=c*h,m=c*d,g=l*h,S=l*d;e[0]=p-S*o,e[4]=-a*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=S-p*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let p=a*h,m=a*d,g=o*h,S=o*d;e[0]=c*h,e[4]=g*l-m,e[8]=p*l+S,e[1]=c*d,e[5]=S*l+p,e[9]=m*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let p=a*c,m=a*l,g=o*c,S=o*l;e[0]=c*h,e[4]=S-p*d,e[8]=g*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=m*d+g,e[10]=p-S*d}else if(t.order==="XZY"){let p=a*c,m=a*l,g=o*c,S=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=p*d+S,e[5]=a*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*h,e[10]=S*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hd,t,ud)}lookAt(t,e,n){let s=this.elements;return Pe.subVectors(t,e),Pe.lengthSq()===0&&(Pe.z=1),Pe.normalize(),Gn.crossVectors(n,Pe),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Pe.x+=1e-4:Pe.z+=1e-4,Pe.normalize(),Gn.crossVectors(n,Pe)),Gn.normalize(),Xs.crossVectors(Pe,Gn),s[0]=Gn.x,s[4]=Xs.x,s[8]=Pe.x,s[1]=Gn.y,s[5]=Xs.y,s[9]=Pe.y,s[2]=Gn.z,s[6]=Xs.z,s[10]=Pe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],p=n[9],m=n[13],g=n[2],S=n[6],f=n[10],u=n[14],M=n[3],I=n[7],C=n[11],T=n[15],w=s[0],R=s[4],k=s[8],b=s[12],y=s[1],E=s[5],P=s[9],L=s[13],F=s[2],J=s[6],K=s[10],et=s[14],Y=s[3],it=s[7],ct=s[11],yt=s[15];return r[0]=a*w+o*y+c*F+l*Y,r[4]=a*R+o*E+c*J+l*it,r[8]=a*k+o*P+c*K+l*ct,r[12]=a*b+o*L+c*et+l*yt,r[1]=h*w+d*y+p*F+m*Y,r[5]=h*R+d*E+p*J+m*it,r[9]=h*k+d*P+p*K+m*ct,r[13]=h*b+d*L+p*et+m*yt,r[2]=g*w+S*y+f*F+u*Y,r[6]=g*R+S*E+f*J+u*it,r[10]=g*k+S*P+f*K+u*ct,r[14]=g*b+S*L+f*et+u*yt,r[3]=M*w+I*y+C*F+T*Y,r[7]=M*R+I*E+C*J+T*it,r[11]=M*k+I*P+C*K+T*ct,r[15]=M*b+I*L+C*et+T*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],p=t[10],m=t[14],g=t[3],S=t[7],f=t[11],u=t[15];return g*(+r*c*d-s*l*d-r*o*p+n*l*p+s*o*m-n*c*m)+S*(+e*c*m-e*l*p+r*a*p-s*a*m+s*l*h-r*c*h)+f*(+e*l*d-e*o*m-r*a*d+n*a*m+r*o*h-n*l*h)+u*(-s*o*h-e*c*d+e*o*p+s*a*d-n*a*p+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],p=t[10],m=t[11],g=t[12],S=t[13],f=t[14],u=t[15],M=d*f*l-S*p*l+S*c*m-o*f*m-d*c*u+o*p*u,I=g*p*l-h*f*l-g*c*m+a*f*m+h*c*u-a*p*u,C=h*S*l-g*d*l+g*o*m-a*S*m-h*o*u+a*d*u,T=g*d*c-h*S*c-g*o*p+a*S*p+h*o*f-a*d*f,w=e*M+n*I+s*C+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return t[0]=M*R,t[1]=(S*p*r-d*f*r-S*s*m+n*f*m+d*s*u-n*p*u)*R,t[2]=(o*f*r-S*c*r+S*s*l-n*f*l-o*s*u+n*c*u)*R,t[3]=(d*c*r-o*p*r-d*s*l+n*p*l+o*s*m-n*c*m)*R,t[4]=I*R,t[5]=(h*f*r-g*p*r+g*s*m-e*f*m-h*s*u+e*p*u)*R,t[6]=(g*c*r-a*f*r-g*s*l+e*f*l+a*s*u-e*c*u)*R,t[7]=(a*p*r-h*c*r+h*s*l-e*p*l-a*s*m+e*c*m)*R,t[8]=C*R,t[9]=(g*d*r-h*S*r-g*n*m+e*S*m+h*n*u-e*d*u)*R,t[10]=(a*S*r-g*o*r+g*n*l-e*S*l-a*n*u+e*o*u)*R,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*m-e*o*m)*R,t[12]=T*R,t[13]=(h*S*s-g*d*s+g*n*p-e*S*p-h*n*f+e*d*f)*R,t[14]=(g*o*s-a*S*s-g*n*c+e*S*c+a*n*f-e*o*f)*R,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*p+e*o*p)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,p=r*l,m=r*h,g=r*d,S=a*h,f=a*d,u=o*d,M=c*l,I=c*h,C=c*d,T=n.x,w=n.y,R=n.z;return s[0]=(1-(S+u))*T,s[1]=(m+C)*T,s[2]=(g-I)*T,s[3]=0,s[4]=(m-C)*w,s[5]=(1-(p+u))*w,s[6]=(f+M)*w,s[7]=0,s[8]=(g+I)*R,s[9]=(f-M)*R,s[10]=(1-(p+S))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ei.set(s[0],s[1],s[2]).length(),a=Ei.set(s[4],s[5],s[6]).length(),o=Ei.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Be.copy(this);let l=1/r,h=1/a,d=1/o;return Be.elements[0]*=l,Be.elements[1]*=l,Be.elements[2]*=l,Be.elements[4]*=h,Be.elements[5]*=h,Be.elements[6]*=h,Be.elements[8]*=d,Be.elements[9]*=d,Be.elements[10]*=d,e.setFromRotationMatrix(Be),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Qe,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-s),p=(e+t)/(e-t),m=(n+s)/(n-s),g,S;if(c)g=r/(a-r),S=a*r/(a-r);else if(o===Qe)g=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===ps)g=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Qe,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-s),p=-(e+t)/(e-t),m=-(n+s)/(n-s),g,S;if(c)g=1/(a-r),S=a/(a-r);else if(o===Qe)g=-2/(a-r),S=-(a+r)/(a-r);else if(o===ps)g=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ei=new O,Be=new he,hd=new O(0,0,0),ud=new O(1,1,1),Gn=new O,Xs=new O,Pe=new O,nc=new he,ic=new An,cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ic.setFromEuler(this),this.setFromQuaternion(ic,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Gi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dd=0,sc=new O,wi=new An,vn=new he,Bs=new O,cs=new O,pd=new O,fd=new An,rc=new O(1,0,0),ac=new O(0,1,0),oc=new O(0,0,1),lc={type:"added"},md={type:"removed"},Ti={type:"childadded",child:null},fo={type:"childremoved",child:null},De=class i extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new cn,n=new An,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Wt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.multiply(wi),this}rotateOnWorldAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.premultiply(wi),this}rotateX(t){return this.rotateOnAxis(rc,t)}rotateY(t){return this.rotateOnAxis(ac,t)}rotateZ(t){return this.rotateOnAxis(oc,t)}translateOnAxis(t,e){return sc.copy(t).applyQuaternion(this.quaternion),this.position.add(sc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rc,t)}translateY(t){return this.translateOnAxis(ac,t)}translateZ(t){return this.translateOnAxis(oc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bs.copy(t):Bs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(cs,Bs,this.up):vn.lookAt(Bs,cs,this.up),this.quaternion.setFromRotationMatrix(vn),s&&(vn.extractRotation(s.matrixWorld),wi.setFromRotationMatrix(vn),this.quaternion.premultiply(wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lc),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(md),fo.child=t,this.dispatchEvent(fo),fo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lc),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),p=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};De.DEFAULT_UP=new O(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var je=new O,Sn=new O,mo=new O,bn=new O,Ri=new O,Zi=new O,cc=new O,go=new O,xo=new O,yo=new O,vo=new oe,So=new oe,bo=new oe,zn=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),je.subVectors(t,e),s.cross(je);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){je.subVectors(s,e),Sn.subVectors(n,e),mo.subVectors(t,e);let a=je.dot(je),o=je.dot(Sn),c=je.dot(mo),l=Sn.dot(Sn),h=Sn.dot(mo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,m=(l*c-o*h)*p,g=(a*h-o*c)*p;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bn.x),c.addScaledVector(a,bn.y),c.addScaledVector(o,bn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return vo.setScalar(0),So.setScalar(0),bo.setScalar(0),vo.fromBufferAttribute(t,e),So.fromBufferAttribute(t,n),bo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(vo,r.x),a.addScaledVector(So,r.y),a.addScaledVector(bo,r.z),a}static isFrontFacing(t,e,n,s){return je.subVectors(n,e),Sn.subVectors(t,e),je.cross(Sn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return je.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),je.cross(Sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ri.subVectors(s,n),Zi.subVectors(r,n),go.subVectors(t,n);let c=Ri.dot(go),l=Zi.dot(go);if(c<=0&&l<=0)return e.copy(n);xo.subVectors(t,s);let h=Ri.dot(xo),d=Zi.dot(xo);if(h>=0&&d<=h)return e.copy(s);let p=c*d-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Ri,a);yo.subVectors(t,r);let m=Ri.dot(yo),g=Zi.dot(yo);if(g>=0&&m<=g)return e.copy(r);let S=m*l-c*g;if(S<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Zi,o);let f=h*g-m*d;if(f<=0&&d-h>=0&&m-g>=0)return cc.subVectors(r,s),o=(d-h)/(d-h+(m-g)),e.copy(s).addScaledVector(cc,o);let u=1/(f+S+p);return a=S*u,o=p*u,e.copy(n).addScaledVector(Ri,a).addScaledVector(Zi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},js={h:0,s:0,l:0};function Co(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ft.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ft.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ft.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ft.workingColorSpace){if(t=rd(t,1),e=Ut(e,0,1),n=Ut(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Co(a,r,t+1/3),this.g=Co(a,r,t),this.b=Co(a,r,t-1/3)}return Ft.colorSpaceToWorking(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=oh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return Ft.workingToColorSpace(be.copy(this),t),Math.round(Ut(be.r*255,0,255))*65536+Math.round(Ut(be.g*255,0,255))*256+Math.round(Ut(be.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ft.workingColorSpace){Ft.workingToColorSpace(be.copy(this),e);let n=be.r,s=be.g,r=be.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ft.workingColorSpace){return Ft.workingToColorSpace(be.copy(this),e),t.r=be.r,t.g=be.g,t.b=be.b,t}getStyle(t=Ce){Ft.workingToColorSpace(be.copy(this),t);let e=be.r,n=be.g,s=be.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(js);let n=io(Fn.h,js.h,e),s=io(Fn.s,js.s,e),r=io(Fn.l,js.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},be=new Dt;Dt.NAMES=oh;var gd=0,ci=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=ai,this.side=_n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cr,this.blendDst=hr,this.blendEquation=Dn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=To,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ri,this.stencilZFail=ri,this.stencilZPass=ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ai&&(n.blending=this.blending),this.side!==_n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==cr&&(n.blendSrc=this.blendSrc),this.blendDst!==hr&&(n.blendDst=this.blendDst),this.blendEquation!==Dn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==oi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==To&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Mn=class extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ce=new O,Qs=new Kt,xd=0,Le=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ro,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qs.fromBufferAttribute(this,e),Qs.applyMatrix3(t),this.setXY(e,Qs.x,Qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix3(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix4(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyNormalMatrix(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.transformDirection(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=as(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=as(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=as(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=as(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=as(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ro&&(t.usage=this.usage),t}};var xs=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ys=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var on=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},yd=0,ze=new he,_o=new De,ki=new O,Oe=new Hn,hs=new Hn,me=new O,qn=class i extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bo(t)?ys:xs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ze.makeRotationFromQuaternion(t),this.applyMatrix4(ze),this}rotateX(t){return ze.makeRotationX(t),this.applyMatrix4(ze),this}rotateY(t){return ze.makeRotationY(t),this.applyMatrix4(ze),this}rotateZ(t){return ze.makeRotationZ(t),this.applyMatrix4(ze),this}translate(t,e,n){return ze.makeTranslation(t,e,n),this.applyMatrix4(ze),this}scale(t,e,n){return ze.makeScale(t,e,n),this.applyMatrix4(ze),this}lookAt(t){return _o.lookAt(t),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new on(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Oe.setFromBufferAttribute(r),this.morphTargetsRelative?(me.addVectors(this.boundingBox.min,Oe.min),this.boundingBox.expandByPoint(me),me.addVectors(this.boundingBox.max,Oe.max),this.boundingBox.expandByPoint(me)):(this.boundingBox.expandByPoint(Oe.min),this.boundingBox.expandByPoint(Oe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Oe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];hs.setFromBufferAttribute(o),this.morphTargetsRelative?(me.addVectors(Oe.min,hs.min),Oe.expandByPoint(me),me.addVectors(Oe.max,hs.max),Oe.expandByPoint(me)):(Oe.expandByPoint(hs.min),Oe.expandByPoint(hs.max))}Oe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)me.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(me));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)me.fromBufferAttribute(o,l),c&&(ki.fromBufferAttribute(t,l),me.add(ki)),s=Math.max(s,n.distanceToSquared(me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let k=0;k<n.count;k++)o[k]=new O,c[k]=new O;let l=new O,h=new O,d=new O,p=new Kt,m=new Kt,g=new Kt,S=new O,f=new O;function u(k,b,y){l.fromBufferAttribute(n,k),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,y),p.fromBufferAttribute(r,k),m.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(l),d.sub(l),m.sub(p),g.sub(p);let E=1/(m.x*g.y-g.x*m.y);isFinite(E)&&(S.copy(h).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(E),f.copy(d).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(E),o[k].add(S),o[b].add(S),o[y].add(S),c[k].add(f),c[b].add(f),c[y].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let k=0,b=M.length;k<b;++k){let y=M[k],E=y.start,P=y.count;for(let L=E,F=E+P;L<F;L+=3)u(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let I=new O,C=new O,T=new O,w=new O;function R(k){T.fromBufferAttribute(s,k),w.copy(T);let b=o[k];I.copy(b),I.sub(T.multiplyScalar(T.dot(b))).normalize(),C.crossVectors(w,b);let E=C.dot(c[k])<0?-1:1;a.setXYZW(k,I.x,I.y,I.z,E)}for(let k=0,b=M.length;k<b;++k){let y=M[k],E=y.start,P=y.count;for(let L=E,F=E+P;L<F;L+=3)R(t.getX(L+0)),R(t.getX(L+1)),R(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,d=new O;if(t)for(let p=0,m=t.count;p<m;p+=3){let g=t.getX(p+0),S=t.getX(p+1),f=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)me.fromBufferAttribute(t,e),me.normalize(),t.setXYZ(e,me.x,me.y,me.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,p=new l.constructor(c.length*h),m=0,g=0;for(let S=0,f=c.length;S<f;S++){o.isInterleavedBufferAttribute?m=c[S]*o.data.stride+o.offset:m=c[S]*h;for(let u=0;u<h;u++)p[g++]=l[m++]}return new Le(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let p=l[h],m=t(p,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){let m=l[d];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let p=0,m=d.length;p<m;p++)h.push(d[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hc=new he,ii=new gs,$s=new Ui,uc=new O,tr=new O,er=new O,nr=new O,Io=new O,ir=new O,dc=new O,sr=new O,Ae=class extends De{constructor(t=new qn,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ir.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Io.fromBufferAttribute(d,t),a?ir.addScaledVector(Io,h):ir.addScaledVector(Io.sub(e),h))}e.add(ir)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(r),ii.copy(t.ray).recast(t.near),!($s.containsPoint(ii.origin)===!1&&(ii.intersectSphere($s,uc)===null||ii.origin.distanceToSquared(uc)>(t.far-t.near)**2))&&(hc.copy(r).invert(),ii.copy(t.ray).applyMatrix4(hc),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ii)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=p.length;g<S;g++){let f=p[g],u=a[f.materialIndex],M=Math.max(f.start,m.start),I=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let C=M,T=I;C<T;C+=3){let w=o.getX(C),R=o.getX(C+1),k=o.getX(C+2);s=rr(this,u,t,n,l,h,d,w,R,k),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),S=Math.min(o.count,m.start+m.count);for(let f=g,u=S;f<u;f+=3){let M=o.getX(f),I=o.getX(f+1),C=o.getX(f+2);s=rr(this,a,t,n,l,h,d,M,I,C),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,S=p.length;g<S;g++){let f=p[g],u=a[f.materialIndex],M=Math.max(f.start,m.start),I=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let C=M,T=I;C<T;C+=3){let w=C,R=C+1,k=C+2;s=rr(this,u,t,n,l,h,d,w,R,k),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),S=Math.min(c.count,m.start+m.count);for(let f=g,u=S;f<u;f+=3){let M=f,I=f+1,C=f+2;s=rr(this,a,t,n,l,h,d,M,I,C),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function vd(i,t,e,n,s,r,a,o){let c;if(t.side===Te?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===_n,o),c===null)return null;sr.copy(o),sr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(sr);return l<e.near||l>e.far?null:{distance:l,point:sr.clone(),object:i}}function rr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,tr),i.getVertexPosition(c,er),i.getVertexPosition(l,nr);let h=vd(i,t,e,n,tr,er,nr,dc);if(h){let d=new O;zn.getBarycoord(dc,tr,er,nr,d),s&&(h.uv=zn.getInterpolatedAttribute(s,o,c,l,d,new Kt)),r&&(h.uv1=zn.getInterpolatedAttribute(r,o,c,l,d,new Kt)),a&&(h.normal=zn.getInterpolatedAttribute(a,o,c,l,d,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new O,materialIndex:0};zn.getNormal(tr,er,nr,p.normal),h.face=p,h.barycoord=d}return h}var Fi=class i extends qn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],p=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new on(l,3)),this.setAttribute("normal",new on(h,3)),this.setAttribute("uv",new on(d,2));function g(S,f,u,M,I,C,T,w,R,k,b){let y=C/R,E=T/k,P=C/2,L=T/2,F=w/2,J=R+1,K=k+1,et=0,Y=0,it=new O;for(let ct=0;ct<K;ct++){let yt=ct*E-L;for(let Vt=0;Vt<J;Vt++){let Ht=Vt*y-P;it[S]=Ht*M,it[f]=yt*I,it[u]=F,l.push(it.x,it.y,it.z),it[S]=0,it[f]=0,it[u]=w>0?1:-1,h.push(it.x,it.y,it.z),d.push(Vt/R),d.push(1-ct/k),et+=1}}for(let ct=0;ct<k;ct++)for(let yt=0;yt<R;yt++){let Vt=p+yt+J*ct,Ht=p+yt+J*(ct+1),zt=p+(yt+1)+J*(ct+1),qt=p+(yt+1)+J*ct;c.push(Vt,Ht,qt),c.push(Ht,zt,qt),Y+=6}o.addGroup(m,Y,b),m+=Y,p+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function pi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Me(i){let t={};for(let e=0;e<i.length;e++){let n=pi(i[e]);for(let s in n)t[s]=n[s]}return t}function Sd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jo(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ft.workingColorSpace}var lh={clone:pi,merge:Me},bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bd,this.fragmentShader=Cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pi(t.uniforms),this.uniformsGroups=Sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},vs=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yn=new O,pc=new Kt,fc=new Kt,_e=class extends vs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,pc,fc),e.subVectors(fc,pc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(no*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Wi=-90,Vi=1,yr=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _e(Wi,Vi,t,e);s.layers=this.layers,this.add(s);let r=new _e(Wi,Vi,t,e);r.layers=this.layers,this.add(r);let a=new _e(Wi,Vi,t,e);a.layers=this.layers,this.add(a);let o=new _e(Wi,Vi,t,e);o.layers=this.layers,this.add(o);let c=new _e(Wi,Vi,t,e);c.layers=this.layers,this.add(c);let l=new _e(Wi,Vi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Qe)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,p,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ss=class extends Ie{constructor(t=[],e=ui,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vr=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ss(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fi(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Te,blending:wn});r.uniforms.tEquirect.value=e;let a=new Ae(s,r),o=e.minFilter;return e.minFilter===Bn&&(e.minFilter=$e),new yr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},xe=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},_d={type:"move"},Yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let S of t.hand.values()){let f=e.getJointPose(S,n),u=this._getHandJoint(l,S);f!==null&&(u.matrix.fromArray(f.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=f.radius),u.visible=f!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),m=.02,g=.005;l.inputState.pinching&&p>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_d)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var bs=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ao=new O,Id=new O,Ad=new Wt,an=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ao.subVectors(n,e).cross(Id.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ao),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ad.getNormalMatrix(t),s=this.coplanarPoint(Ao).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},si=new Ui,Md=new Kt(.5,.5),ar=new O,Cs=class{constructor(t=new an,e=new an,n=new an,s=new an,r=new an,a=new an){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qe,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],p=r[6],m=r[7],g=r[8],S=r[9],f=r[10],u=r[11],M=r[12],I=r[13],C=r[14],T=r[15];if(s[0].setComponents(l-a,m-h,u-g,T-M).normalize(),s[1].setComponents(l+a,m+h,u+g,T+M).normalize(),s[2].setComponents(l+o,m+d,u+S,T+I).normalize(),s[3].setComponents(l-o,m-d,u-S,T-I).normalize(),n)s[4].setComponents(c,p,f,C).normalize(),s[5].setComponents(l-c,m-p,u-f,T-C).normalize();else if(s[4].setComponents(l-c,m-p,u-f,T-C).normalize(),e===Qe)s[5].setComponents(l+c,m+p,u+f,T+C).normalize();else if(e===ps)s[5].setComponents(c,p,f,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(t){si.center.set(0,0,0);let e=Md.distanceTo(t.center);return si.radius=.7071067811865476+e,si.applyMatrix4(t.matrixWorld),this.intersectsSphere(si)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ar.x=s.normal.x>0?t.max.x:t.min.x,ar.y=s.normal.y>0?t.max.y:t.min.y,ar.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ar)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zi=class extends Ie{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},_s=class extends Ie{constructor(t,e,n=jn,s,r,a,o=Ke,c=Ke,l,h=Pi,d=1){if(h!==Pi&&h!==qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Li(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Is=class extends Ie{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var En=class i extends qn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,p=e/c,m=[],g=[],S=[],f=[];for(let u=0;u<h;u++){let M=u*p-a;for(let I=0;I<l;I++){let C=I*d-r;g.push(C,-M,0),S.push(0,0,1),f.push(I/o),f.push(1-u/c)}}for(let u=0;u<c;u++)for(let M=0;M<o;M++){let I=M+l*u,C=M+l*(u+1),T=M+1+l*(u+1),w=M+1+l*u;m.push(I,C,w),m.push(C,T,w)}this.setIndex(m),this.setAttribute("position",new on(g,3)),this.setAttribute("normal",new on(S,3)),this.setAttribute("uv",new on(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Sr=class extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},br=class extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function or(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ed(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var hi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cr=class extends hi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mo,endingEnd:Mo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Eo:r=t,o=2*e-n;break;case wo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Eo:a=t,c=2*n-e;break;case wo:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),S=g*g,f=S*g,u=-p*f+2*p*S-p*g,M=(1+p)*f+(-1.5-2*p)*S+(-.5+p)*g+1,I=(-1-m)*f+(1.5+m)*S+.5*g,C=m*f-m*S;for(let T=0;T!==o;++T)r[T]=u*a[h+T]+M*a[l+T]+I*a[c+T]+C*a[d+T];return r}},_r=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let p=0;p!==o;++p)r[p]=a[l+p]*d+a[c+p]*h;return r}},Ir=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ue=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=or(e,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:or(t.times,Array),values:or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ir(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _r(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case us:e=this.InterpolantFactoryMethodDiscrete;break;case pr:e=this.InterpolantFactoryMethodLinear;break;case lr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return us;case this.InterpolantFactoryMethodLinear:return pr;case this.InterpolantFactoryMethodSmooth:return lr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Ed(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===lr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,p=d-n,m=d+n;for(let g=0;g!==n;++g){let S=e[d+g];if(S!==e[p+g]||S!==e[m+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,p=a*n;for(let m=0;m!==n;++m)e[p+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ue.prototype.ValueTypeName="";Ue.prototype.TimeBufferType=Float32Array;Ue.prototype.ValueBufferType=Float32Array;Ue.prototype.DefaultInterpolation=pr;var Jn=class extends Ue{constructor(t,e,n){super(t,e,n)}};Jn.prototype.ValueTypeName="bool";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=us;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends Ue{constructor(t,e,n,s){super(t,e,n,s)}};Ar.prototype.ValueTypeName="color";var Mr=class extends Ue{constructor(t,e,n,s){super(t,e,n,s)}};Mr.prototype.ValueTypeName="number";var Er=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)An.slerpFlat(r,0,a,l-o,a,l,c);return r}},As=class extends Ue{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Er(this.times,this.values,this.getValueSize(),t)}};As.prototype.ValueTypeName="quaternion";As.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends Ue{constructor(t,e,n){super(t,e,n)}};Xn.prototype.ValueTypeName="string";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=us;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends Ue{constructor(t,e,n,s){super(t,e,n,s)}};wr.prototype.ValueTypeName="vector";var Tr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=l.length;d<p;d+=2){let m=l[d],g=l[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ch=new Tr,Rr=class{constructor(t){this.manager=t!==void 0?t:ch,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Rr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends vs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var kr=class extends _e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Qo="\\[\\]\\.:\\/",wd=new RegExp("["+Qo+"]","g"),$o="[^"+Qo+"]",Td="[^"+Qo.replace("\\.","")+"]",Rd=/((?:WC+[\/:])*)/.source.replace("WC",$o),Zd=/(WCOD+)?/.source.replace("WCOD",Td),kd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$o),Wd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$o),Vd=new RegExp("^"+Rd+Zd+kd+Wd+"$"),Nd=["material","materials","bones","map"],Zo=class{constructor(t,e,n){let s=n||te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wd,"")}static parseTrackName(t){let e=Vd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};te.Composite=Zo;te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};te.prototype.GetterByBindingType=[te.prototype._getValue_direct,te.prototype._getValue_array,te.prototype._getValue_arrayElement,te.prototype._getValue_toArray];te.prototype.SetterByBindingTypeAndVersioning=[[te.prototype._setValue_direct,te.prototype._setValue_direct_setNeedsUpdate,te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[te.prototype._setValue_array,te.prototype._setValue_array_setNeedsUpdate,te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[te.prototype._setValue_arrayElement,te.prototype._setValue_arrayElement_setNeedsUpdate,te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[te.prototype._setValue_fromArray,te.prototype._setValue_fromArray_setNeedsUpdate,te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vx=new Float32Array(1);var mc=new he,Ms=class{constructor(t,e,n=0,s=1/0){this.ray=new gs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Gi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return mc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mc),this}intersectObject(t,e=!0,n=[]){return ko(t,this,n,e),n.sort(gc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ko(t[s],this,n,e);return n.sort(gc),n}};function gc(i,t){return i.distance-t.distance}function ko(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)ko(r[a],t,e,!0)}}function tl(i,t,e,n){let s=Pd(n);switch(e){case Ko:return i*t;case Ho:return i*t/s.components*s.byteLength;case Hr:return i*t/s.components*s.byteLength;case qo:return i*t*2/s.components*s.byteLength;case qr:return i*t*2/s.components*s.byteLength;case Do:return i*t*3/s.components*s.byteLength;case He:return i*t*4/s.components*s.byteLength;case Jr:return i*t*4/s.components*s.byteLength;case Ts:case Rs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zs:case ks:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Br:case Qr:return Math.max(i,16)*Math.max(t,8)/4;case Xr:case jr:return Math.max(i,8)*Math.max(t,8)/2;case $r:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ia:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ra:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case la:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ca:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ma:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ga:case xa:case ya:return Math.ceil(i/4)*Math.ceil(t/4)*16;case va:case Sa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ba:case Ca:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pd(i){switch(i){case dn:case Go:return{byteLength:1,components:1};case Ki:case Fo:case Di:return{byteLength:2,components:1};case Kr:case Dr:return{byteLength:2,components:4};case jn:case zr:case pn:return{byteLength:4,components:1};case Yo:case zo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Wh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ld(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<d.length;m++){let g=d[p],S=d[m];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++p,d[p]=S)}d.length=p+1;for(let m=0,g=d.length;m<g;m++){let S=d[m];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gd=`#ifdef USE_ALPHAHASH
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
#endif`,Fd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dd=`#ifdef USE_AOMAP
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
#endif`,Hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qd=`#ifdef USE_BATCHING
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
#endif`,Jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,$d=`#ifdef USE_BUMPMAP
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lp=`#define PI 3.141592653589793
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
} // validated`,cp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hp=`vec3 transformedNormal = objectNormal;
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
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xp=`#ifdef USE_ENVMAP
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
	
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ip=`#ifdef USE_FOG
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
#endif`,Mp=`#ifdef USE_GRADIENTMAP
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
}`,Ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rp=`uniform bool receiveShadow;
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
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pp=`PhysicalMaterial material;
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
#endif`,Op=`struct PhysicalMaterial {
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
}`,Lp=`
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jp=`#if defined( USE_POINTS_UV )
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
#endif`,Xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tf=`#ifdef USE_MORPHTARGETS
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
#endif`,ef=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,of=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lf=`#ifdef USE_NORMALMAP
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
#endif`,cf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,df=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ff=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_f=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,If=`float getShadowMask() {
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
}`,Af=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mf=`#ifdef USE_SKINNING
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
#endif`,Ef=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wf=`#ifdef USE_SKINNING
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
#endif`,Tf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wf=`#ifdef USE_TRANSMISSION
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
#endif`,Vf=`#ifdef USE_TRANSMISSION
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
#endif`,Nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Uf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gf=`uniform sampler2D t2D;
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
}`,Ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Df=`#include <common>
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
}`,Hf=`#if DEPTH_PACKING == 3200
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
}`,qf=`#define DISTANCE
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
}`,Jf=`#define DISTANCE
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
}`,Xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jf=`uniform float scale;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,$f=`#include <common>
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#define LAMBERT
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
}`,nm=`#define LAMBERT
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
}`,im=`#define MATCAP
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
}`,sm=`#define MATCAP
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
}`,rm=`#define NORMAL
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
}`,am=`#define NORMAL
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
}`,om=`#define PHONG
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
}`,lm=`#define PHONG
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
}`,cm=`#define STANDARD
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
}`,hm=`#define STANDARD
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
}`,um=`#define TOON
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
}`,dm=`#define TOON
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
}`,pm=`uniform float size;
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
}`,fm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 color;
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
}`,xm=`uniform float rotation;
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
}`,ym=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Ud,alphahash_pars_fragment:Gd,alphamap_fragment:Fd,alphamap_pars_fragment:Yd,alphatest_fragment:zd,alphatest_pars_fragment:Kd,aomap_fragment:Dd,aomap_pars_fragment:Hd,batching_pars_vertex:qd,batching_vertex:Jd,begin_vertex:Xd,beginnormal_vertex:Bd,bsdfs:jd,iridescence_fragment:Qd,bumpmap_pars_fragment:$d,clipping_planes_fragment:tp,clipping_planes_pars_fragment:ep,clipping_planes_pars_vertex:np,clipping_planes_vertex:ip,color_fragment:sp,color_pars_fragment:rp,color_pars_vertex:ap,color_vertex:op,common:lp,cube_uv_reflection_fragment:cp,defaultnormal_vertex:hp,displacementmap_pars_vertex:up,displacementmap_vertex:dp,emissivemap_fragment:pp,emissivemap_pars_fragment:fp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:xp,envmap_common_pars_fragment:yp,envmap_pars_fragment:vp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Zp,envmap_vertex:bp,fog_vertex:Cp,fog_pars_vertex:_p,fog_fragment:Ip,fog_pars_fragment:Ap,gradientmap_pars_fragment:Mp,lightmap_pars_fragment:Ep,lights_lambert_fragment:wp,lights_lambert_pars_fragment:Tp,lights_pars_begin:Rp,lights_toon_fragment:kp,lights_toon_pars_fragment:Wp,lights_phong_fragment:Vp,lights_phong_pars_fragment:Np,lights_physical_fragment:Pp,lights_physical_pars_fragment:Op,lights_fragment_begin:Lp,lights_fragment_maps:Up,lights_fragment_end:Gp,logdepthbuf_fragment:Fp,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:zp,logdepthbuf_vertex:Kp,map_fragment:Dp,map_pars_fragment:Hp,map_particle_fragment:qp,map_particle_pars_fragment:Jp,metalnessmap_fragment:Xp,metalnessmap_pars_fragment:Bp,morphinstance_vertex:jp,morphcolor_vertex:Qp,morphnormal_vertex:$p,morphtarget_pars_vertex:tf,morphtarget_vertex:ef,normal_fragment_begin:nf,normal_fragment_maps:sf,normal_pars_fragment:rf,normal_pars_vertex:af,normal_vertex:of,normalmap_pars_fragment:lf,clearcoat_normal_fragment_begin:cf,clearcoat_normal_fragment_maps:hf,clearcoat_pars_fragment:uf,iridescence_pars_fragment:df,opaque_fragment:pf,packing:ff,premultiplied_alpha_fragment:mf,project_vertex:gf,dithering_fragment:xf,dithering_pars_fragment:yf,roughnessmap_fragment:vf,roughnessmap_pars_fragment:Sf,shadowmap_pars_fragment:bf,shadowmap_pars_vertex:Cf,shadowmap_vertex:_f,shadowmask_pars_fragment:If,skinbase_vertex:Af,skinning_pars_vertex:Mf,skinning_vertex:Ef,skinnormal_vertex:wf,specularmap_fragment:Tf,specularmap_pars_fragment:Rf,tonemapping_fragment:Zf,tonemapping_pars_fragment:kf,transmission_fragment:Wf,transmission_pars_fragment:Vf,uv_pars_fragment:Nf,uv_pars_vertex:Pf,uv_vertex:Of,worldpos_vertex:Lf,background_vert:Uf,background_frag:Gf,backgroundCube_vert:Ff,backgroundCube_frag:Yf,cube_vert:zf,cube_frag:Kf,depth_vert:Df,depth_frag:Hf,distanceRGBA_vert:qf,distanceRGBA_frag:Jf,equirect_vert:Xf,equirect_frag:Bf,linedashed_vert:jf,linedashed_frag:Qf,meshbasic_vert:$f,meshbasic_frag:tm,meshlambert_vert:em,meshlambert_frag:nm,meshmatcap_vert:im,meshmatcap_frag:sm,meshnormal_vert:rm,meshnormal_frag:am,meshphong_vert:om,meshphong_frag:lm,meshphysical_vert:cm,meshphysical_frag:hm,meshtoon_vert:um,meshtoon_frag:dm,points_vert:pm,points_frag:fm,shadow_vert:mm,shadow_frag:gm,sprite_vert:xm,sprite_frag:ym},rt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},fn={basic:{uniforms:Me([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Me([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Me([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Me([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Me([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Me([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Me([rt.points,rt.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Me([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Me([rt.common,rt.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Me([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Me([rt.sprite,rt.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Me([rt.common,rt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Me([rt.lights,rt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};fn.physical={uniforms:Me([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var _a={r:0,b:0,g:0},fi=new cn,vm=new he;function Sm(i,t,e,n,s,r,a){let o=new Dt(0),c=r===!0?0:1,l,h,d=null,p=0,m=null;function g(I){let C=I.isScene===!0?I.background:null;return C&&C.isTexture&&(C=(I.backgroundBlurriness>0?e:t).get(C)),C}function S(I){let C=!1,T=g(I);T===null?u(o,c):T&&T.isColor&&(u(T,1),C=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(I,C){let T=g(C);T&&(T.isCubeTexture||T.mapping===Es)?(h===void 0&&(h=new Ae(new Fi(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:pi(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Te,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),fi.copy(C.backgroundRotation),fi.x*=-1,fi.y*=-1,fi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vm.makeRotationFromEuler(fi)),h.material.toneMapped=Ft.getTransfer(T.colorSpace)!==Xt,(d!==T||p!==T.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=T,p=T.version,m=i.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Ae(new En(2,2),new tn({name:"BackgroundMaterial",uniforms:pi(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=Ft.getTransfer(T.colorSpace)!==Xt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||p!==T.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,d=T,p=T.version,m=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function u(I,C){I.getRGB(_a,jo(i)),n.buffers.color.setClear(_a.r,_a.g,_a.b,C,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(I,C=1){o.set(I),c=C,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(I){c=I,u(o,c)},render:S,addToRenderList:f,dispose:M}}function bm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(y,E,P,L,F){let J=!1,K=d(L,P,E);r!==K&&(r=K,l(r.object)),J=m(y,L,P,F),J&&g(y,L,P,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,C(y,E,P,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function d(y,E,P){let L=P.wireframe===!0,F=n[y.id];F===void 0&&(F={},n[y.id]=F);let J=F[E.id];J===void 0&&(J={},F[E.id]=J);let K=J[L];return K===void 0&&(K=p(c()),J[L]=K),K}function p(y){let E=[],P=[],L=[];for(let F=0;F<e;F++)E[F]=0,P[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:P,attributeDivisors:L,object:y,attributes:{},index:null}}function m(y,E,P,L){let F=r.attributes,J=E.attributes,K=0,et=P.getAttributes();for(let Y in et)if(et[Y].location>=0){let ct=F[Y],yt=J[Y];if(yt===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor)),ct===void 0||ct.attribute!==yt||yt&&ct.data!==yt.data)return!0;K++}return r.attributesNum!==K||r.index!==L}function g(y,E,P,L){let F={},J=E.attributes,K=0,et=P.getAttributes();for(let Y in et)if(et[Y].location>=0){let ct=J[Y];ct===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor));let yt={};yt.attribute=ct,ct&&ct.data&&(yt.data=ct.data),F[Y]=yt,K++}r.attributes=F,r.attributesNum=K,r.index=L}function S(){let y=r.newAttributes;for(let E=0,P=y.length;E<P;E++)y[E]=0}function f(y){u(y,0)}function u(y,E){let P=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;P[y]=1,L[y]===0&&(i.enableVertexAttribArray(y),L[y]=1),F[y]!==E&&(i.vertexAttribDivisor(y,E),F[y]=E)}function M(){let y=r.newAttributes,E=r.enabledAttributes;for(let P=0,L=E.length;P<L;P++)E[P]!==y[P]&&(i.disableVertexAttribArray(P),E[P]=0)}function I(y,E,P,L,F,J,K){K===!0?i.vertexAttribIPointer(y,E,P,F,J):i.vertexAttribPointer(y,E,P,L,F,J)}function C(y,E,P,L){S();let F=L.attributes,J=P.getAttributes(),K=E.defaultAttributeValues;for(let et in J){let Y=J[et];if(Y.location>=0){let it=F[et];if(it===void 0&&(et==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),et==="instanceColor"&&y.instanceColor&&(it=y.instanceColor)),it!==void 0){let ct=it.normalized,yt=it.itemSize,Vt=t.get(it);if(Vt===void 0)continue;let Ht=Vt.buffer,zt=Vt.type,qt=Vt.bytesPerElement,H=zt===i.INT||zt===i.UNSIGNED_INT||it.gpuType===zr;if(it.isInterleavedBufferAttribute){let B=it.data,pt=B.stride,Rt=it.offset;if(B.isInstancedInterleavedBuffer){for(let _t=0;_t<Y.locationSize;_t++)u(Y.location+_t,B.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let _t=0;_t<Y.locationSize;_t++)f(Y.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let _t=0;_t<Y.locationSize;_t++)I(Y.location+_t,yt/Y.locationSize,zt,ct,pt*qt,(Rt+yt/Y.locationSize*_t)*qt,H)}else{if(it.isInstancedBufferAttribute){for(let B=0;B<Y.locationSize;B++)u(Y.location+B,it.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let B=0;B<Y.locationSize;B++)f(Y.location+B);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let B=0;B<Y.locationSize;B++)I(Y.location+B,yt/Y.locationSize,zt,ct,yt*qt,yt/Y.locationSize*B*qt,H)}}else if(K!==void 0){let ct=K[et];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(Y.location,ct);break;case 3:i.vertexAttrib3fv(Y.location,ct);break;case 4:i.vertexAttrib4fv(Y.location,ct);break;default:i.vertexAttrib1fv(Y.location,ct)}}}}M()}function T(){k();for(let y in n){let E=n[y];for(let P in E){let L=E[P];for(let F in L)h(L[F].object),delete L[F];delete E[P]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;let E=n[y.id];for(let P in E){let L=E[P];for(let F in L)h(L[F].object),delete L[F];delete E[P]}delete n[y.id]}function R(y){for(let E in n){let P=n[E];if(P[y.id]===void 0)continue;let L=P[y.id];for(let F in L)h(L[F].object),delete L[F];delete P[y.id]}}function k(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:S,enableAttribute:f,disableUnusedAttributes:M}}function Cm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let m=0;for(let g=0;g<d;g++)m+=h[g];e.update(m,n,1)}function c(l,h,d,p){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],h[g],p[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,d);let g=0;for(let S=0;S<d;S++)g+=h[S]*p[S];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function _m(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==He&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let k=R===Di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==dn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==pn&&!k)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:f,maxAttributes:u,maxVertexUniforms:M,maxVaryings:I,maxFragmentUniforms:C,vertexTextures:T,maxSamples:w}}function Im(i){let t=this,e=null,n=0,s=!1,r=!1,a=new an,o=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let m=d.length!==0||p||n!==0||s;return s=p,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,m){let g=d.clippingPlanes,S=d.clipIntersection,f=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!f)r?h(null):l();else{let M=r?0:n,I=M*4,C=u.clippingState||null;c.value=C,C=h(g,p,I,m);for(let T=0;T!==I;++T)C[T]=e[T];u.clippingState=C,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,m,g){let S=d!==null?d.length:0,f=null;if(S!==0){if(f=c.value,g!==!0||f===null){let u=m+S*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<u)&&(f=new Float32Array(u));for(let I=0,C=m;I!==S;++I,C+=4)a.copy(d[I]).applyMatrix4(M,o),a.normal.toArray(f,C),f[C+3]=a.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,f}}function Am(i){let t=new WeakMap;function e(a,o){return o===Gr?a.mapping=ui:o===Fr&&(a.mapping=di),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Gr||o===Fr)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new vr(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xi=4,hh=[.125,.215,.35,.446,.526,.582],xi=20,el=new Zr,uh=new Dt,nl=null,il=0,sl=0,rl=!1,gi=(1+Math.sqrt(5))/2,Ji=1/gi,dh=[new O(-gi,Ji,0),new O(gi,Ji,0),new O(-Ji,0,gi),new O(Ji,0,gi),new O(0,gi,-Ji),new O(0,gi,Ji),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Mm=new O,Ma=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Mm}=r;nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nl,il,sl),this._renderer.xr.enabled=rl,t.scissorTest=!1,Ia(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ui||t.mapping===di?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:$e,minFilter:$e,generateMipmaps:!1,type:Di,format:He,colorSpace:li,depthBuffer:!1},s=ph(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ph(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Em(r)),this._blurMaterial=wm(r,t,e)}return s}_compileMaterial(t){let e=new Ae(this._lodPlanes[0],t);this._renderer.compile(e,el)}_sceneToCubeUV(t,e,n,s,r){let c=new _e(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,m=d.toneMapping;d.getClearColor(uh),d.toneMapping=Tn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let S=new Mn({name:"PMREM.Background",side:Te,depthWrite:!1,depthTest:!1}),f=new Ae(new Fi,S),u=!1,M=t.background;M?M.isColor&&(S.color.copy(M),t.background=null,u=!0):(S.color.copy(uh),u=!0);for(let I=0;I<6;I++){let C=I%3;C===0?(c.up.set(0,l[I],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[I],r.y,r.z)):C===1?(c.up.set(0,0,l[I]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[I],r.z)):(c.up.set(0,l[I],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[I]));let T=this._cubeSize;Ia(s,C*T,I>2?T:0,T,T),d.setRenderTarget(s),u&&d.render(f,c),d.render(t,c)}f.geometry.dispose(),f.material.dispose(),d.toneMapping=m,d.autoClear=p,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ui||t.mapping===di;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Ia(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,el)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=dh[(s-r-1)%dh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Ae(this._lodPlanes[s],l),p=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*xi-1),S=r/g,f=isFinite(r)?1+Math.floor(h*S):xi;f>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${xi}`);let u=[],M=0;for(let R=0;R<xi;++R){let k=R/S,b=Math.exp(-k*k/2);u.push(b),R===0?M+=b:R<f&&(M+=2*b)}for(let R=0;R<u.length;R++)u[R]=u[R]/M;p.envMap.value=t.texture,p.samples.value=f,p.weights.value=u,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:I}=this;p.dTheta.value=g,p.mipInt.value=I-n;let C=this._sizeLods[s],T=3*C*(s>I-Xi?s-I+Xi:0),w=4*(this._cubeSize-C);Ia(e,T,w,3*C,2*C),c.setRenderTarget(e),c.render(d,el)}};function Em(i){let t=[],e=[],n=[],s=i,r=i-Xi+1+hh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Xi?c=hh[a-i+Xi-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,p=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,S=3,f=2,u=1,M=new Float32Array(S*g*m),I=new Float32Array(f*g*m),C=new Float32Array(u*g*m);for(let w=0;w<m;w++){let R=w%3*2/3-1,k=w>2?0:-1,b=[R,k,0,R+2/3,k,0,R+2/3,k+1,0,R,k,0,R+2/3,k+1,0,R,k+1,0];M.set(b,S*g*w),I.set(p,f*g*w);let y=[w,w,w,w,w,w];C.set(y,u*g*w)}let T=new qn;T.setAttribute("position",new Le(M,S)),T.setAttribute("uv",new Le(I,f)),T.setAttribute("faceIndex",new Le(C,u)),t.push(T),s>Xi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ph(i,t,e){let n=new ln(i,t,e);return n.texture.mapping=Es,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ia(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function wm(i,t,e){let n=new Float32Array(xi),s=new O(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ml(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function fh(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ml(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function mh(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function ml(){return`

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
	`}function Tm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Gr||c===Fr,h=c===ui||c===di;if(l||h){let d=t.get(o),p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Ma(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let m=o.image;return l&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Ma(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Rm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Oi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Zm(i,t,e,n){let s={},r=new WeakMap;function a(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id];let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function c(d){let p=d.attributes;for(let m in p)t.update(p[m],i.ARRAY_BUFFER)}function l(d){let p=[],m=d.index,g=d.attributes.position,S=0;if(m!==null){let M=m.array;S=m.version;for(let I=0,C=M.length;I<C;I+=3){let T=M[I+0],w=M[I+1],R=M[I+2];p.push(T,w,w,R,R,T)}}else if(g!==void 0){let M=g.array;S=g.version;for(let I=0,C=M.length/3-1;I<C;I+=3){let T=I+0,w=I+1,R=I+2;p.push(T,w,w,R,R,T)}}else return;let f=new(Bo(p)?ys:xs)(p,1);f.version=S;let u=r.get(d);u&&t.remove(u),r.set(d,f)}function h(d){let p=r.get(d);if(p){let m=d.index;m!==null&&p.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function km(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,m){i.drawElements(n,m,r,p*a),e.update(m,n,1)}function l(p,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,p*a,g),e.update(m,n,g))}function h(p,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,g);let f=0;for(let u=0;u<g;u++)f+=m[u];e.update(f,n,1)}function d(p,m,g,S){if(g===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let u=0;u<p.length;u++)l(p[u]/a,m[u],S[u]);else{f.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,S,0,g);let u=0;for(let M=0;M<g;M++)u+=m[M]*S[M];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Wm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Vm(i,t,e){let n=new WeakMap,s=new oe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==d){let b=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],I=0;m===!0&&(I=1),g===!0&&(I=2),S===!0&&(I=3);let C=o.attributes.position.count*I,T=1;C>t.maxTextureSize&&(T=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let w=new Float32Array(C*T*4*d),R=new ms(w,C,T,d);R.type=pn,R.needsUpdate=!0;let k=I*4;for(let y=0;y<d;y++){let E=f[y],P=u[y],L=M[y],F=C*T*4*y;for(let J=0;J<E.count;J++){let K=J*k;m===!0&&(s.fromBufferAttribute(E,J),w[F+K+0]=s.x,w[F+K+1]=s.y,w[F+K+2]=s.z,w[F+K+3]=0),g===!0&&(s.fromBufferAttribute(P,J),w[F+K+4]=s.x,w[F+K+5]=s.y,w[F+K+6]=s.z,w[F+K+7]=0),S===!0&&(s.fromBufferAttribute(L,J),w[F+K+8]=s.x,w[F+K+9]=s.y,w[F+K+10]=s.z,w[F+K+11]=L.itemSize===4?s.w:1)}}p={count:d,texture:R,size:new Kt(C,T)},n.set(o,p),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let S=0;S<l.length;S++)m+=l[S];let g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Nm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Vh=new Ie,gh=new _s(1,1),Nh=new ms,Ph=new xr,Oh=new Ss,xh=[],yh=[],vh=new Float32Array(16),Sh=new Float32Array(9),bh=new Float32Array(4);function ji(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xh[s];if(r===void 0&&(r=new Float32Array(s),xh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function de(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wa(i,t){let e=yh[t];e===void 0&&(e=new Int32Array(t),yh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Pm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;i.uniform2fv(this.addr,t),de(e,t)}}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ue(e,t))return;i.uniform3fv(this.addr,t),de(e,t)}}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;i.uniform4fv(this.addr,t),de(e,t)}}function Gm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),de(e,t)}else{if(ue(e,n))return;bh.set(n),i.uniformMatrix2fv(this.addr,!1,bh),de(e,n)}}function Fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),de(e,t)}else{if(ue(e,n))return;Sh.set(n),i.uniformMatrix3fv(this.addr,!1,Sh),de(e,n)}}function Ym(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),de(e,t)}else{if(ue(e,n))return;vh.set(n),i.uniformMatrix4fv(this.addr,!1,vh),de(e,n)}}function zm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;i.uniform2iv(this.addr,t),de(e,t)}}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ue(e,t))return;i.uniform3iv(this.addr,t),de(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;i.uniform4iv(this.addr,t),de(e,t)}}function qm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;i.uniform2uiv(this.addr,t),de(e,t)}}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ue(e,t))return;i.uniform3uiv(this.addr,t),de(e,t)}}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;i.uniform4uiv(this.addr,t),de(e,t)}}function jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(gh.compareFunction=Jo,r=gh):r=Vh,e.setTexture2D(t||r,s)}function Qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ph,s)}function $m(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Oh,s)}function tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nh,s)}function eg(i){switch(i){case 5126:return Pm;case 35664:return Om;case 35665:return Lm;case 35666:return Um;case 35674:return Gm;case 35675:return Fm;case 35676:return Ym;case 5124:case 35670:return zm;case 35667:case 35671:return Km;case 35668:case 35672:return Dm;case 35669:case 35673:return Hm;case 5125:return qm;case 36294:return Jm;case 36295:return Xm;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return $m;case 36289:case 36303:case 36311:case 36292:return tg}}function ng(i,t){i.uniform1fv(this.addr,t)}function ig(i,t){let e=ji(t,this.size,2);i.uniform2fv(this.addr,e)}function sg(i,t){let e=ji(t,this.size,3);i.uniform3fv(this.addr,e)}function rg(i,t){let e=ji(t,this.size,4);i.uniform4fv(this.addr,e)}function ag(i,t){let e=ji(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function og(i,t){let e=ji(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lg(i,t){let e=ji(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cg(i,t){i.uniform1iv(this.addr,t)}function hg(i,t){i.uniform2iv(this.addr,t)}function ug(i,t){i.uniform3iv(this.addr,t)}function dg(i,t){i.uniform4iv(this.addr,t)}function pg(i,t){i.uniform1uiv(this.addr,t)}function fg(i,t){i.uniform2uiv(this.addr,t)}function mg(i,t){i.uniform3uiv(this.addr,t)}function gg(i,t){i.uniform4uiv(this.addr,t)}function xg(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);ue(n,r)||(i.uniform1iv(this.addr,r),de(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Vh,r[a])}function yg(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);ue(n,r)||(i.uniform1iv(this.addr,r),de(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ph,r[a])}function vg(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);ue(n,r)||(i.uniform1iv(this.addr,r),de(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Oh,r[a])}function Sg(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);ue(n,r)||(i.uniform1iv(this.addr,r),de(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Nh,r[a])}function bg(i){switch(i){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return ag;case 35675:return og;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return pg;case 36294:return fg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return Sg}}var ol=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=eg(e.type)}},ll=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bg(e.type)}},cl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},al=/(\w+)(\])?(\[|\.)?/g;function Ch(i,t){i.seq.push(t),i.map[t.id]=t}function Cg(i,t,e){let n=i.name,s=n.length;for(al.lastIndex=0;;){let r=al.exec(n),a=al.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ch(e,l===void 0?new ol(o,i,t):new ll(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new cl(o),Ch(e,d)),e=d}}}var Bi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Cg(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function _h(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _g=37297,Ig=0;function Ag(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ih=new Wt;function Mg(i){Ft._getMatrix(Ih,Ft.workingColorSpace,i);let t=`mat3( ${Ih.elements.map(e=>e.toFixed(4))} )`;switch(Ft.getTransfer(i)){case ds:return[t,"LinearTransferOETF"];case Xt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ah(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ag(i.getShaderSource(t),o)}else return r}function Eg(i,t){let e=Mg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function wg(i,t){let e;switch(t){case Gc:e="Linear";break;case Fc:e="Reinhard";break;case Yc:e="Cineon";break;case zc:e="ACESFilmic";break;case Dc:e="AgX";break;case Hc:e="Neutral";break;case Kc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Aa=new O;function Tg(){Ft.getLuminanceCoefficients(Aa);let i=Aa.x.toFixed(4),t=Aa.y.toFixed(4),e=Aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function Zg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Vs(i){return i!==""}function Mh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Eh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(i){return i.replace(Wg,Ng)}var Vg=new Map;function Ng(i,t){let e=Ot[t];if(e===void 0){let n=Vg.get(t);if(n!==void 0)e=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hl(e)}var Pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(i){return i.replace(Pg,Og)}function Og(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Th(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Lg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===vc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ug(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ui:case di:t="ENVMAP_TYPE_CUBE";break;case Es:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case di:t="ENVMAP_MODE_REFRACTION";break}return t}function Fg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lo:t="ENVMAP_BLENDING_MULTIPLY";break;case Lc:t="ENVMAP_BLENDING_MIX";break;case Uc:t="ENVMAP_BLENDING_ADD";break}return t}function Yg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function zg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Lg(e),l=Ug(e),h=Gg(e),d=Fg(e),p=Yg(e),m=Rg(e),g=Zg(r),S=s.createProgram(),f,u,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vs).join(`
`),f.length>0&&(f+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vs).join(`
`),u.length>0&&(u+=`
`)):(f=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),u=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Tn?"#define TONE_MAPPING":"",e.toneMapping!==Tn?Ot.tonemapping_pars_fragment:"",e.toneMapping!==Tn?wg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,Eg("linearToOutputTexel",e.outputColorSpace),Tg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vs).join(`
`)),a=hl(a),a=Mh(a,e),a=Eh(a,e),o=hl(o),o=Mh(o,e),o=Eh(o,e),a=wh(a),o=wh(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,u=["#define varying in",e.glslVersion===Xo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let I=M+f+a,C=M+u+o,T=_h(s,s.VERTEX_SHADER,I),w=_h(s,s.FRAGMENT_SHADER,C);s.attachShader(S,T),s.attachShader(S,w),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function R(E){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(S)||"",L=s.getShaderInfoLog(T)||"",F=s.getShaderInfoLog(w)||"",J=P.trim(),K=L.trim(),et=F.trim(),Y=!0,it=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,T,w);else{let ct=Ah(s,T,"vertex"),yt=Ah(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+J+`
`+ct+`
`+yt)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(K===""||et==="")&&(it=!1);it&&(E.diagnostics={runnable:Y,programLog:J,vertexShader:{log:K,prefix:f},fragmentShader:{log:et,prefix:u}})}s.deleteShader(T),s.deleteShader(w),k=new Bi(s,S),b=kg(s,S)}let k;this.getUniforms=function(){return k===void 0&&R(this),k};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(S,_g)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ig++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=T,this.fragmentShader=w,this}var Kg=0,ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dl(t),e.set(t,n)),n}},dl=class{constructor(t){this.id=Kg++,this.code=t,this.usedTimes=0}};function Dg(i,t,e,n,s,r,a){let o=new Gi,c=new ul,l=new Set,h=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(b){return l.add(b),b===0?"uv":`uv${b}`}function f(b,y,E,P,L){let F=P.fog,J=L.geometry,K=b.isMeshStandardMaterial?P.environment:null,et=(b.isMeshStandardMaterial?e:t).get(b.envMap||K),Y=et&&et.mapping===Es?et.image.height:null,it=g[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let ct=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,yt=ct!==void 0?ct.length:0,Vt=0;J.morphAttributes.position!==void 0&&(Vt=1),J.morphAttributes.normal!==void 0&&(Vt=2),J.morphAttributes.color!==void 0&&(Vt=3);let Ht,zt,qt,H;if(it){let Jt=fn[it];Ht=Jt.vertexShader,zt=Jt.fragmentShader}else Ht=b.vertexShader,zt=b.fragmentShader,c.update(b),qt=c.getVertexShaderID(b),H=c.getFragmentShaderID(b);let B=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Rt=L.isInstancedMesh===!0,_t=L.isBatchedMesh===!0,Gt=!!b.map,ve=!!b.matcap,A=!!et,ee=!!b.aoMap,kt=!!b.lightMap,wt=!!b.bumpMap,gt=!!b.normalMap,ne=!!b.displacementMap,xt=!!b.emissiveMap,Pt=!!b.metalnessMap,fe=!!b.roughnessMap,le=b.anisotropy>0,_=b.clearcoat>0,x=b.dispersion>0,N=b.iridescence>0,D=b.sheen>0,X=b.transmission>0,z=le&&!!b.anisotropyMap,Ct=_&&!!b.clearcoatMap,nt=_&&!!b.clearcoatNormalMap,vt=_&&!!b.clearcoatRoughnessMap,St=N&&!!b.iridescenceMap,$=N&&!!b.iridescenceThicknessMap,lt=D&&!!b.sheenColorMap,Et=D&&!!b.sheenRoughnessMap,bt=!!b.specularMap,at=!!b.specularColorMap,Nt=!!b.specularIntensityMap,Z=X&&!!b.transmissionMap,tt=X&&!!b.thicknessMap,st=!!b.gradientMap,dt=!!b.alphaMap,j=b.alphaTest>0,q=!!b.alphaHash,mt=!!b.extensions,Zt=Tn;b.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Zt=i.toneMapping);let Qt={shaderID:it,shaderType:b.type,shaderName:b.name,vertexShader:Ht,fragmentShader:zt,defines:b.defines,customVertexShaderID:qt,customFragmentShaderID:H,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:_t,batchingColor:_t&&L._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&L.instanceColor!==null,instancingMorph:Rt&&L.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:B===null?i.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:li,alphaToCoverage:!!b.alphaToCoverage,map:Gt,matcap:ve,envMap:A,envMapMode:A&&et.mapping,envMapCubeUVHeight:Y,aoMap:ee,lightMap:kt,bumpMap:wt,normalMap:gt,displacementMap:p&&ne,emissiveMap:xt,normalMapObjectSpace:gt&&b.normalMapType===jc,normalMapTangentSpace:gt&&b.normalMapType===Bc,metalnessMap:Pt,roughnessMap:fe,anisotropy:le,anisotropyMap:z,clearcoat:_,clearcoatMap:Ct,clearcoatNormalMap:nt,clearcoatRoughnessMap:vt,dispersion:x,iridescence:N,iridescenceMap:St,iridescenceThicknessMap:$,sheen:D,sheenColorMap:lt,sheenRoughnessMap:Et,specularMap:bt,specularColorMap:at,specularIntensityMap:Nt,transmission:X,transmissionMap:Z,thicknessMap:tt,gradientMap:st,opaque:b.transparent===!1&&b.blending===ai&&b.alphaToCoverage===!1,alphaMap:dt,alphaTest:j,alphaHash:q,combine:b.combine,mapUv:Gt&&S(b.map.channel),aoMapUv:ee&&S(b.aoMap.channel),lightMapUv:kt&&S(b.lightMap.channel),bumpMapUv:wt&&S(b.bumpMap.channel),normalMapUv:gt&&S(b.normalMap.channel),displacementMapUv:ne&&S(b.displacementMap.channel),emissiveMapUv:xt&&S(b.emissiveMap.channel),metalnessMapUv:Pt&&S(b.metalnessMap.channel),roughnessMapUv:fe&&S(b.roughnessMap.channel),anisotropyMapUv:z&&S(b.anisotropyMap.channel),clearcoatMapUv:Ct&&S(b.clearcoatMap.channel),clearcoatNormalMapUv:nt&&S(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&S(b.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&S(b.iridescenceMap.channel),iridescenceThicknessMapUv:$&&S(b.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&S(b.sheenColorMap.channel),sheenRoughnessMapUv:Et&&S(b.sheenRoughnessMap.channel),specularMapUv:bt&&S(b.specularMap.channel),specularColorMapUv:at&&S(b.specularColorMap.channel),specularIntensityMapUv:Nt&&S(b.specularIntensityMap.channel),transmissionMapUv:Z&&S(b.transmissionMap.channel),thicknessMapUv:tt&&S(b.thicknessMap.channel),alphaMapUv:dt&&S(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(gt||le),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!J.attributes.uv&&(Gt||dt),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pt,skinning:L.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Vt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Gt&&b.map.isVideoTexture===!0&&Ft.getTransfer(b.map.colorSpace)===Xt,decodeVideoTextureEmissive:xt&&b.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(b.emissiveMap.colorSpace)===Xt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===un,flipSided:b.side===Te,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:mt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&b.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function u(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)y.push(E),y.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(M(y,b),I(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function M(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function I(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function C(b){let y=g[b.type],E;if(y){let P=fn[y];E=lh.clone(P.uniforms)}else E=b.uniforms;return E}function T(b,y){let E;for(let P=0,L=h.length;P<L;P++){let F=h[P];if(F.cacheKey===y){E=F,++E.usedTimes;break}}return E===void 0&&(E=new zg(i,y,b,r),h.push(E)),E}function w(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function R(b){c.remove(b)}function k(){c.dispose()}return{getParameters:f,getProgramCacheKey:u,getUniforms:C,acquireProgram:T,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:k}}function Hg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Rh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,p,m,g,S,f){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:p,material:m,groupOrder:g,renderOrder:d.renderOrder,z:S,group:f},i[t]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=m,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=S,u.group=f),t++,u}function o(d,p,m,g,S,f){let u=a(d,p,m,g,S,f);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function c(d,p,m,g,S,f){let u=a(d,p,m,g,S,f);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,p){e.length>1&&e.sort(d||qg),n.length>1&&n.sort(p||Rh),s.length>1&&s.sort(p||Rh)}function h(){for(let d=t,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Jg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Zh,i.set(n,[a])):s>=r.length?(a=new Zh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Dt};break;case"SpotLight":e={position:new O,direction:new O,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Bg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var jg=0;function Qg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $g(i){let t=new Xg,e=Bg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new he,a=new he;function o(l){let h=0,d=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,g=0,S=0,f=0,u=0,M=0,I=0,C=0,T=0,w=0,R=0;l.sort(Qg);for(let b=0,y=l.length;b<y;b++){let E=l[b],P=E.color,L=E.intensity,F=E.distance,J=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=P.r*L,d+=P.g*L,p+=P.b*L;else if(E.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(E.sh.coefficients[K],L);R++}else if(E.isDirectionalLight){let K=t.get(E);if(K.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let et=E.shadow,Y=e.get(E);Y.shadowIntensity=et.intensity,Y.shadowBias=et.bias,Y.shadowNormalBias=et.normalBias,Y.shadowRadius=et.radius,Y.shadowMapSize=et.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=E.shadow.matrix,M++}n.directional[m]=K,m++}else if(E.isSpotLight){let K=t.get(E);K.position.setFromMatrixPosition(E.matrixWorld),K.color.copy(P).multiplyScalar(L),K.distance=F,K.coneCos=Math.cos(E.angle),K.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),K.decay=E.decay,n.spot[S]=K;let et=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,et.updateMatrices(E),E.castShadow&&w++),n.spotLightMatrix[S]=et.matrix,E.castShadow){let Y=e.get(E);Y.shadowIntensity=et.intensity,Y.shadowBias=et.bias,Y.shadowNormalBias=et.normalBias,Y.shadowRadius=et.radius,Y.shadowMapSize=et.mapSize,n.spotShadow[S]=Y,n.spotShadowMap[S]=J,C++}S++}else if(E.isRectAreaLight){let K=t.get(E);K.color.copy(P).multiplyScalar(L),K.halfWidth.set(E.width*.5,0,0),K.halfHeight.set(0,E.height*.5,0),n.rectArea[f]=K,f++}else if(E.isPointLight){let K=t.get(E);if(K.color.copy(E.color).multiplyScalar(E.intensity),K.distance=E.distance,K.decay=E.decay,E.castShadow){let et=E.shadow,Y=e.get(E);Y.shadowIntensity=et.intensity,Y.shadowBias=et.bias,Y.shadowNormalBias=et.normalBias,Y.shadowRadius=et.radius,Y.shadowMapSize=et.mapSize,Y.shadowCameraNear=et.camera.near,Y.shadowCameraFar=et.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=E.shadow.matrix,I++}n.point[g]=K,g++}else if(E.isHemisphereLight){let K=t.get(E);K.skyColor.copy(E.color).multiplyScalar(L),K.groundColor.copy(E.groundColor).multiplyScalar(L),n.hemi[u]=K,u++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let k=n.hash;(k.directionalLength!==m||k.pointLength!==g||k.spotLength!==S||k.rectAreaLength!==f||k.hemiLength!==u||k.numDirectionalShadows!==M||k.numPointShadows!==I||k.numSpotShadows!==C||k.numSpotMaps!==T||k.numLightProbes!==R)&&(n.directional.length=m,n.spot.length=S,n.rectArea.length=f,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=I,n.pointShadowMap.length=I,n.spotShadow.length=C,n.spotShadowMap.length=C,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=I,n.spotLightMatrix.length=C+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,k.directionalLength=m,k.pointLength=g,k.spotLength=S,k.rectAreaLength=f,k.hemiLength=u,k.numDirectionalShadows=M,k.numPointShadows=I,k.numSpotShadows=C,k.numSpotMaps=T,k.numLightProbes=R,n.version=jg++)}function c(l,h){let d=0,p=0,m=0,g=0,S=0,f=h.matrixWorldInverse;for(let u=0,M=l.length;u<M;u++){let I=l[u];if(I.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),d++}else if(I.isSpotLight){let C=n.spot[m];C.position.setFromMatrixPosition(I.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),m++}else if(I.isRectAreaLight){let C=n.rectArea[g];C.position.setFromMatrixPosition(I.matrixWorld),C.position.applyMatrix4(f),a.identity(),r.copy(I.matrixWorld),r.premultiply(f),a.extractRotation(r),C.halfWidth.set(I.width*.5,0,0),C.halfHeight.set(0,I.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),g++}else if(I.isPointLight){let C=n.point[p];C.position.setFromMatrixPosition(I.matrixWorld),C.position.applyMatrix4(f),p++}else if(I.isHemisphereLight){let C=n.hemi[S];C.direction.setFromMatrixPosition(I.matrixWorld),C.direction.transformDirection(f),S++}}}return{setup:o,setupView:c,state:n}}function kh(i){let t=new $g(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function t0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new kh(i),t.set(s,[o])):r>=a.length?(o=new kh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var e0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n0=`uniform sampler2D shadow_pass;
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
}`;function i0(i,t,e){let n=new Cs,s=new Kt,r=new Kt,a=new oe,o=new Sr({depthPacking:Xc}),c=new br,l={},h=e.maxTextureSize,d={[_n]:Te,[Te]:_n,[un]:un},p=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:e0,fragmentShader:n0}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new qn;g.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ae(g,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vo;let u=this.type;this.render=function(w,R,k){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;let b=i.getRenderTarget(),y=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),P=i.state;P.setBlending(wn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=u!==hn&&this.type===hn,F=u===hn&&this.type!==hn;for(let J=0,K=w.length;J<K;J++){let et=w[J],Y=et.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let it=Y.getFrameExtents();if(s.multiply(it),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,Y.mapSize.y=r.y)),Y.map===null||L===!0||F===!0){let yt=this.type!==hn?{minFilter:Ke,magFilter:Ke}:{};Y.map!==null&&Y.map.dispose(),Y.map=new ln(s.x,s.y,yt),Y.map.texture.name=et.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let ct=Y.getViewportCount();for(let yt=0;yt<ct;yt++){let Vt=Y.getViewport(yt);a.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),P.viewport(a),Y.updateMatrices(et,yt),n=Y.getFrustum(),C(R,k,Y.camera,et,this.type)}Y.isPointLightShadow!==!0&&this.type===hn&&M(Y,k),Y.needsUpdate=!1}u=this.type,f.needsUpdate=!1,i.setRenderTarget(b,y,E)};function M(w,R){let k=t.update(S);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ln(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,k,p,S,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,k,m,S,null)}function I(w,R,k,b){let y=null,E=k.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)y=E;else if(y=k.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let P=y.uuid,L=R.uuid,F=l[P];F===void 0&&(F={},l[P]=F);let J=F[L];J===void 0&&(J=y.clone(),F[L]=J,R.addEventListener("dispose",T)),y=J}if(y.visible=R.visible,y.wireframe=R.wireframe,b===hn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:d[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,k.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let P=i.properties.get(y);P.light=k}return y}function C(w,R,k,b,y){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===hn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld);let L=t.update(w),F=w.material;if(Array.isArray(F)){let J=L.groups;for(let K=0,et=J.length;K<et;K++){let Y=J[K],it=F[Y.materialIndex];if(it&&it.visible){let ct=I(w,it,b,y);w.onBeforeShadow(i,w,R,k,L,ct,Y),i.renderBufferDirect(k,null,L,ct,w,Y),w.onAfterShadow(i,w,R,k,L,ct,Y)}}}else if(F.visible){let J=I(w,F,b,y);w.onBeforeShadow(i,w,R,k,L,J,null),i.renderBufferDirect(k,null,L,J,w,null),w.onAfterShadow(i,w,R,k,L,J,null)}}let P=w.children;for(let L=0,F=P.length;L<F;L++)C(P[L],R,k,b,y)}function T(w){w.target.removeEventListener("dispose",T);for(let k in l){let b=l[k],y=w.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var s0={[Wr]:Vr,[Nr]:Lr,[Pr]:Ur,[oi]:Or,[Vr]:Wr,[Lr]:Nr,[Ur]:Pr,[Or]:oi};function r0(i,t){function e(){let Z=!1,tt=new oe,st=null,dt=new oe(0,0,0,0);return{setMask:function(j){st!==j&&!Z&&(i.colorMask(j,j,j,j),st=j)},setLocked:function(j){Z=j},setClear:function(j,q,mt,Zt,Qt){Qt===!0&&(j*=Zt,q*=Zt,mt*=Zt),tt.set(j,q,mt,Zt),dt.equals(tt)===!1&&(i.clearColor(j,q,mt,Zt),dt.copy(tt))},reset:function(){Z=!1,st=null,dt.set(-1,0,0,0)}}}function n(){let Z=!1,tt=!1,st=null,dt=null,j=null;return{setReversed:function(q){if(tt!==q){let mt=t.get("EXT_clip_control");q?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),tt=q;let Zt=j;j=null,this.setClear(Zt)}},getReversed:function(){return tt},setTest:function(q){q?B(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(q){st!==q&&!Z&&(i.depthMask(q),st=q)},setFunc:function(q){if(tt&&(q=s0[q]),dt!==q){switch(q){case Wr:i.depthFunc(i.NEVER);break;case Vr:i.depthFunc(i.ALWAYS);break;case Nr:i.depthFunc(i.LESS);break;case oi:i.depthFunc(i.LEQUAL);break;case Pr:i.depthFunc(i.EQUAL);break;case Or:i.depthFunc(i.GEQUAL);break;case Lr:i.depthFunc(i.GREATER);break;case Ur:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=q}},setLocked:function(q){Z=q},setClear:function(q){j!==q&&(tt&&(q=1-q),i.clearDepth(q),j=q)},reset:function(){Z=!1,st=null,dt=null,j=null,tt=!1}}}function s(){let Z=!1,tt=null,st=null,dt=null,j=null,q=null,mt=null,Zt=null,Qt=null;return{setTest:function(Jt){Z||(Jt?B(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(Jt){tt!==Jt&&!Z&&(i.stencilMask(Jt),tt=Jt)},setFunc:function(Jt,gn,rn){(st!==Jt||dt!==gn||j!==rn)&&(i.stencilFunc(Jt,gn,rn),st=Jt,dt=gn,j=rn)},setOp:function(Jt,gn,rn){(q!==Jt||mt!==gn||Zt!==rn)&&(i.stencilOp(Jt,gn,rn),q=Jt,mt=gn,Zt=rn)},setLocked:function(Jt){Z=Jt},setClear:function(Jt){Qt!==Jt&&(i.clearStencil(Jt),Qt=Jt)},reset:function(){Z=!1,tt=null,st=null,dt=null,j=null,q=null,mt=null,Zt=null,Qt=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},p=new WeakMap,m=[],g=null,S=!1,f=null,u=null,M=null,I=null,C=null,T=null,w=null,R=new Dt(0,0,0),k=0,b=!1,y=null,E=null,P=null,L=null,F=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,et=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(Y)[1]),K=et>=1):Y.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),K=et>=2);let it=null,ct={},yt=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),Ht=new oe().fromArray(yt),zt=new oe().fromArray(Vt);function qt(Z,tt,st,dt){let j=new Uint8Array(4),q=i.createTexture();i.bindTexture(Z,q),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<st;mt++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(tt+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return q}let H={};H[i.TEXTURE_2D]=qt(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),B(i.DEPTH_TEST),a.setFunc(oi),wt(!1),gt(Wo),B(i.CULL_FACE),ee(wn);function B(Z){h[Z]!==!0&&(i.enable(Z),h[Z]=!0)}function pt(Z){h[Z]!==!1&&(i.disable(Z),h[Z]=!1)}function Rt(Z,tt){return d[Z]!==tt?(i.bindFramebuffer(Z,tt),d[Z]=tt,Z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=tt),Z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function _t(Z,tt){let st=m,dt=!1;if(Z){st=p.get(tt),st===void 0&&(st=[],p.set(tt,st));let j=Z.textures;if(st.length!==j.length||st[0]!==i.COLOR_ATTACHMENT0){for(let q=0,mt=j.length;q<mt;q++)st[q]=i.COLOR_ATTACHMENT0+q;st.length=j.length,dt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,dt=!0);dt&&i.drawBuffers(st)}function Gt(Z){return g!==Z?(i.useProgram(Z),g=Z,!0):!1}let ve={[Dn]:i.FUNC_ADD,[bc]:i.FUNC_SUBTRACT,[Cc]:i.FUNC_REVERSE_SUBTRACT};ve[_c]=i.MIN,ve[Ic]=i.MAX;let A={[Ac]:i.ZERO,[Mc]:i.ONE,[Ec]:i.SRC_COLOR,[cr]:i.SRC_ALPHA,[Wc]:i.SRC_ALPHA_SATURATE,[Zc]:i.DST_COLOR,[Tc]:i.DST_ALPHA,[wc]:i.ONE_MINUS_SRC_COLOR,[hr]:i.ONE_MINUS_SRC_ALPHA,[kc]:i.ONE_MINUS_DST_COLOR,[Rc]:i.ONE_MINUS_DST_ALPHA,[Vc]:i.CONSTANT_COLOR,[Nc]:i.ONE_MINUS_CONSTANT_COLOR,[Pc]:i.CONSTANT_ALPHA,[Oc]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(Z,tt,st,dt,j,q,mt,Zt,Qt,Jt){if(Z===wn){S===!0&&(pt(i.BLEND),S=!1);return}if(S===!1&&(B(i.BLEND),S=!0),Z!==Sc){if(Z!==f||Jt!==b){if((u!==Dn||C!==Dn)&&(i.blendEquation(i.FUNC_ADD),u=Dn,C=Dn),Jt)switch(Z){case ai:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case No:i.blendFunc(i.ONE,i.ONE);break;case Po:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case No:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Po:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}M=null,I=null,T=null,w=null,R.set(0,0,0),k=0,f=Z,b=Jt}return}j=j||tt,q=q||st,mt=mt||dt,(tt!==u||j!==C)&&(i.blendEquationSeparate(ve[tt],ve[j]),u=tt,C=j),(st!==M||dt!==I||q!==T||mt!==w)&&(i.blendFuncSeparate(A[st],A[dt],A[q],A[mt]),M=st,I=dt,T=q,w=mt),(Zt.equals(R)===!1||Qt!==k)&&(i.blendColor(Zt.r,Zt.g,Zt.b,Qt),R.copy(Zt),k=Qt),f=Z,b=!1}function kt(Z,tt){Z.side===un?pt(i.CULL_FACE):B(i.CULL_FACE);let st=Z.side===Te;tt&&(st=!st),wt(st),Z.blending===ai&&Z.transparent===!1?ee(wn):ee(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),a.setFunc(Z.depthFunc),a.setTest(Z.depthTest),a.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let dt=Z.stencilWrite;o.setTest(dt),dt&&(o.setMask(Z.stencilWriteMask),o.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),o.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),xt(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?B(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(Z){y!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),y=Z)}function gt(Z){Z!==xc?(B(i.CULL_FACE),Z!==E&&(Z===Wo?i.cullFace(i.BACK):Z===yc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),E=Z}function ne(Z){Z!==P&&(K&&i.lineWidth(Z),P=Z)}function xt(Z,tt,st){Z?(B(i.POLYGON_OFFSET_FILL),(L!==tt||F!==st)&&(i.polygonOffset(tt,st),L=tt,F=st)):pt(i.POLYGON_OFFSET_FILL)}function Pt(Z){Z?B(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function fe(Z){Z===void 0&&(Z=i.TEXTURE0+J-1),it!==Z&&(i.activeTexture(Z),it=Z)}function le(Z,tt,st){st===void 0&&(it===null?st=i.TEXTURE0+J-1:st=it);let dt=ct[st];dt===void 0&&(dt={type:void 0,texture:void 0},ct[st]=dt),(dt.type!==Z||dt.texture!==tt)&&(it!==st&&(i.activeTexture(st),it=st),i.bindTexture(Z,tt||H[Z]),dt.type=Z,dt.texture=tt)}function _(){let Z=ct[it];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function D(){try{i.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function X(){try{i.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function z(){try{i.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function nt(){try{i.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function vt(){try{i.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function St(){try{i.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function $(){try{i.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function lt(Z){Ht.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),Ht.copy(Z))}function Et(Z){zt.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),zt.copy(Z))}function bt(Z,tt){let st=l.get(tt);st===void 0&&(st=new WeakMap,l.set(tt,st));let dt=st.get(Z);dt===void 0&&(dt=i.getUniformBlockIndex(tt,Z.name),st.set(Z,dt))}function at(Z,tt){let dt=l.get(tt).get(Z);c.get(tt)!==dt&&(i.uniformBlockBinding(tt,dt,Z.__bindingPointIndex),c.set(tt,dt))}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},it=null,ct={},d={},p=new WeakMap,m=[],g=null,S=!1,f=null,u=null,M=null,I=null,C=null,T=null,w=null,R=new Dt(0,0,0),k=0,b=!1,y=null,E=null,P=null,L=null,F=null,Ht.set(0,0,i.canvas.width,i.canvas.height),zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:B,disable:pt,bindFramebuffer:Rt,drawBuffers:_t,useProgram:Gt,setBlending:ee,setMaterial:kt,setFlipSided:wt,setCullFace:gt,setLineWidth:ne,setPolygonOffset:xt,setScissorTest:Pt,activeTexture:fe,bindTexture:le,unbindTexture:_,compressedTexImage2D:x,compressedTexImage3D:N,texImage2D:St,texImage3D:$,updateUBOMapping:bt,uniformBlockBinding:at,texStorage2D:nt,texStorage3D:vt,texSubImage2D:D,texSubImage3D:X,compressedTexSubImage2D:z,compressedTexSubImage3D:Ct,scissor:lt,viewport:Et,reset:Nt}}function a0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Kt,h=new WeakMap,d,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(_,x){return m?new OffscreenCanvas(_,x):fs("canvas")}function S(_,x,N){let D=1,X=le(_);if((X.width>N||X.height>N)&&(D=N/Math.max(X.width,X.height)),D<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let z=Math.floor(D*X.width),Ct=Math.floor(D*X.height);d===void 0&&(d=g(z,Ct));let nt=x?g(z,Ct):d;return nt.width=z,nt.height=Ct,nt.getContext("2d").drawImage(_,0,0,z,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+z+"x"+Ct+")."),nt}else return"data"in _&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),_;return _}function f(_){return _.generateMipmaps}function u(_){i.generateMipmap(_)}function M(_){return _.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?i.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(_,x,N,D,X=!1){if(_!==null){if(i[_]!==void 0)return i[_];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let z=x;if(x===i.RED&&(N===i.FLOAT&&(z=i.R32F),N===i.HALF_FLOAT&&(z=i.R16F),N===i.UNSIGNED_BYTE&&(z=i.R8)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(z=i.R8UI),N===i.UNSIGNED_SHORT&&(z=i.R16UI),N===i.UNSIGNED_INT&&(z=i.R32UI),N===i.BYTE&&(z=i.R8I),N===i.SHORT&&(z=i.R16I),N===i.INT&&(z=i.R32I)),x===i.RG&&(N===i.FLOAT&&(z=i.RG32F),N===i.HALF_FLOAT&&(z=i.RG16F),N===i.UNSIGNED_BYTE&&(z=i.RG8)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(z=i.RG8UI),N===i.UNSIGNED_SHORT&&(z=i.RG16UI),N===i.UNSIGNED_INT&&(z=i.RG32UI),N===i.BYTE&&(z=i.RG8I),N===i.SHORT&&(z=i.RG16I),N===i.INT&&(z=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(z=i.RGB8UI),N===i.UNSIGNED_SHORT&&(z=i.RGB16UI),N===i.UNSIGNED_INT&&(z=i.RGB32UI),N===i.BYTE&&(z=i.RGB8I),N===i.SHORT&&(z=i.RGB16I),N===i.INT&&(z=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(z=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(z=i.RGBA16UI),N===i.UNSIGNED_INT&&(z=i.RGBA32UI),N===i.BYTE&&(z=i.RGBA8I),N===i.SHORT&&(z=i.RGBA16I),N===i.INT&&(z=i.RGBA32I)),x===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&(z=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(z=i.R11F_G11F_B10F)),x===i.RGBA){let Ct=X?ds:Ft.getTransfer(D);N===i.FLOAT&&(z=i.RGBA32F),N===i.HALF_FLOAT&&(z=i.RGBA16F),N===i.UNSIGNED_BYTE&&(z=Ct===Xt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return(z===i.R16F||z===i.R32F||z===i.RG16F||z===i.RG32F||z===i.RGBA16F||z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function C(_,x){let N;return _?x===null||x===jn||x===Hi?N=i.DEPTH24_STENCIL8:x===pn?N=i.DEPTH32F_STENCIL8:x===Ki&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===jn||x===Hi?N=i.DEPTH_COMPONENT24:x===pn?N=i.DEPTH_COMPONENT32F:x===Ki&&(N=i.DEPTH_COMPONENT16),N}function T(_,x){return f(_)===!0||_.isFramebufferTexture&&_.minFilter!==Ke&&_.minFilter!==$e?Math.log2(Math.max(x.width,x.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?x.mipmaps.length:1}function w(_){let x=_.target;x.removeEventListener("dispose",w),k(x),x.isVideoTexture&&h.delete(x)}function R(_){let x=_.target;x.removeEventListener("dispose",R),y(x)}function k(_){let x=n.get(_);if(x.__webglInit===void 0)return;let N=_.source,D=p.get(N);if(D){let X=D[x.__cacheKey];X.usedTimes--,X.usedTimes===0&&b(_),Object.keys(D).length===0&&p.delete(N)}n.remove(_)}function b(_){let x=n.get(_);i.deleteTexture(x.__webglTexture);let N=_.source,D=p.get(N);delete D[x.__cacheKey],a.memory.textures--}function y(_){let x=n.get(_);if(_.depthTexture&&(_.depthTexture.dispose(),n.remove(_.depthTexture)),_.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(x.__webglFramebuffer[D]))for(let X=0;X<x.__webglFramebuffer[D].length;X++)i.deleteFramebuffer(x.__webglFramebuffer[D][X]);else i.deleteFramebuffer(x.__webglFramebuffer[D]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[D])}else{if(Array.isArray(x.__webglFramebuffer))for(let D=0;D<x.__webglFramebuffer.length;D++)i.deleteFramebuffer(x.__webglFramebuffer[D]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let D=0;D<x.__webglColorRenderbuffer.length;D++)x.__webglColorRenderbuffer[D]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[D]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let N=_.textures;for(let D=0,X=N.length;D<X;D++){let z=n.get(N[D]);z.__webglTexture&&(i.deleteTexture(z.__webglTexture),a.memory.textures--),n.remove(N[D])}n.remove(_)}let E=0;function P(){E=0}function L(){let _=E;return _>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+_+" texture units while this GPU supports only "+s.maxTextures),E+=1,_}function F(_){let x=[];return x.push(_.wrapS),x.push(_.wrapT),x.push(_.wrapR||0),x.push(_.magFilter),x.push(_.minFilter),x.push(_.anisotropy),x.push(_.internalFormat),x.push(_.format),x.push(_.type),x.push(_.generateMipmaps),x.push(_.premultiplyAlpha),x.push(_.flipY),x.push(_.unpackAlignment),x.push(_.colorSpace),x.join()}function J(_,x){let N=n.get(_);if(_.isVideoTexture&&Pt(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&N.__version!==_.version){let D=_.image;if(D===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(D.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(N,_,x);return}}else _.isExternalTexture&&(N.__webglTexture=_.sourceTexture?_.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function K(_,x){let N=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&N.__version!==_.version){H(N,_,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function et(_,x){let N=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&N.__version!==_.version){H(N,_,x);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function Y(_,x){let N=n.get(_);if(_.version>0&&N.__version!==_.version){B(N,_,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}let it={[ur]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[dr]:i.MIRRORED_REPEAT},ct={[Ke]:i.NEAREST,[qc]:i.NEAREST_MIPMAP_NEAREST,[ws]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[Yr]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},yt={[Qc]:i.NEVER,[sh]:i.ALWAYS,[$c]:i.LESS,[Jo]:i.LEQUAL,[th]:i.EQUAL,[ih]:i.GEQUAL,[eh]:i.GREATER,[nh]:i.NOTEQUAL};function Vt(_,x){if(x.type===pn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===$e||x.magFilter===Yr||x.magFilter===ws||x.magFilter===Bn||x.minFilter===$e||x.minFilter===Yr||x.minFilter===ws||x.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(_,i.TEXTURE_WRAP_S,it[x.wrapS]),i.texParameteri(_,i.TEXTURE_WRAP_T,it[x.wrapT]),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,it[x.wrapR]),i.texParameteri(_,i.TEXTURE_MAG_FILTER,ct[x.magFilter]),i.texParameteri(_,i.TEXTURE_MIN_FILTER,ct[x.minFilter]),x.compareFunction&&(i.texParameteri(_,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(_,i.TEXTURE_COMPARE_FUNC,yt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ke||x.minFilter!==ws&&x.minFilter!==Bn||x.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(_,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ht(_,x){let N=!1;_.__webglInit===void 0&&(_.__webglInit=!0,x.addEventListener("dispose",w));let D=x.source,X=p.get(D);X===void 0&&(X={},p.set(D,X));let z=F(x);if(z!==_.__cacheKey){X[z]===void 0&&(X[z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),X[z].usedTimes++;let Ct=X[_.__cacheKey];Ct!==void 0&&(X[_.__cacheKey].usedTimes--,Ct.usedTimes===0&&b(x)),_.__cacheKey=z,_.__webglTexture=X[z].texture}return N}function zt(_,x,N){return Math.floor(Math.floor(_/N)/x)}function qt(_,x,N,D){let z=_.updateRanges;if(z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,N,D,x.data);else{z.sort(($,lt)=>$.start-lt.start);let Ct=0;for(let $=1;$<z.length;$++){let lt=z[Ct],Et=z[$],bt=lt.start+lt.count,at=zt(Et.start,x.width,4),Nt=zt(lt.start,x.width,4);Et.start<=bt+1&&at===Nt&&zt(Et.start+Et.count-1,x.width,4)===at?lt.count=Math.max(lt.count,Et.start+Et.count-lt.start):(++Ct,z[Ct]=Et)}z.length=Ct+1;let nt=i.getParameter(i.UNPACK_ROW_LENGTH),vt=i.getParameter(i.UNPACK_SKIP_PIXELS),St=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let $=0,lt=z.length;$<lt;$++){let Et=z[$],bt=Math.floor(Et.start/4),at=Math.ceil(Et.count/4),Nt=bt%x.width,Z=Math.floor(bt/x.width),tt=at,st=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Z),e.texSubImage2D(i.TEXTURE_2D,0,Nt,Z,tt,st,N,D,x.data)}_.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,nt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function H(_,x,N){let D=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(D=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(D=i.TEXTURE_3D);let X=Ht(_,x),z=x.source;e.bindTexture(D,_.__webglTexture,i.TEXTURE0+N);let Ct=n.get(z);if(z.version!==Ct.__version||X===!0){e.activeTexture(i.TEXTURE0+N);let nt=Ft.getPrimaries(Ft.workingColorSpace),vt=x.colorSpace===Rn?null:Ft.getPrimaries(x.colorSpace),St=x.colorSpace===Rn||nt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let $=S(x.image,!1,s.maxTextureSize);$=fe(x,$);let lt=r.convert(x.format,x.colorSpace),Et=r.convert(x.type),bt=I(x.internalFormat,lt,Et,x.colorSpace,x.isVideoTexture);Vt(D,x);let at,Nt=x.mipmaps,Z=x.isVideoTexture!==!0,tt=Ct.__version===void 0||X===!0,st=z.dataReady,dt=T(x,$);if(x.isDepthTexture)bt=C(x.format===qi,x.type),tt&&(Z?e.texStorage2D(i.TEXTURE_2D,1,bt,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,bt,$.width,$.height,0,lt,Et,null));else if(x.isDataTexture)if(Nt.length>0){Z&&tt&&e.texStorage2D(i.TEXTURE_2D,dt,bt,Nt[0].width,Nt[0].height);for(let j=0,q=Nt.length;j<q;j++)at=Nt[j],Z?st&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,at.width,at.height,lt,Et,at.data):e.texImage2D(i.TEXTURE_2D,j,bt,at.width,at.height,0,lt,Et,at.data);x.generateMipmaps=!1}else Z?(tt&&e.texStorage2D(i.TEXTURE_2D,dt,bt,$.width,$.height),st&&qt(x,$,lt,Et)):e.texImage2D(i.TEXTURE_2D,0,bt,$.width,$.height,0,lt,Et,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Z&&tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,bt,Nt[0].width,Nt[0].height,$.depth);for(let j=0,q=Nt.length;j<q;j++)if(at=Nt[j],x.format!==He)if(lt!==null)if(Z){if(st)if(x.layerUpdates.size>0){let mt=tl(at.width,at.height,x.format,x.type);for(let Zt of x.layerUpdates){let Qt=at.data.subarray(Zt*mt/at.data.BYTES_PER_ELEMENT,(Zt+1)*mt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,Zt,at.width,at.height,1,lt,Qt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,at.width,at.height,$.depth,lt,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,bt,at.width,at.height,$.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?st&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,at.width,at.height,$.depth,lt,Et,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,bt,at.width,at.height,$.depth,0,lt,Et,at.data)}else{Z&&tt&&e.texStorage2D(i.TEXTURE_2D,dt,bt,Nt[0].width,Nt[0].height);for(let j=0,q=Nt.length;j<q;j++)at=Nt[j],x.format!==He?lt!==null?Z?st&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,at.width,at.height,lt,at.data):e.compressedTexImage2D(i.TEXTURE_2D,j,bt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?st&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,at.width,at.height,lt,Et,at.data):e.texImage2D(i.TEXTURE_2D,j,bt,at.width,at.height,0,lt,Et,at.data)}else if(x.isDataArrayTexture)if(Z){if(tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,bt,$.width,$.height,$.depth),st)if(x.layerUpdates.size>0){let j=tl($.width,$.height,x.format,x.type);for(let q of x.layerUpdates){let mt=$.data.subarray(q*j/$.data.BYTES_PER_ELEMENT,(q+1)*j/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,q,$.width,$.height,1,lt,Et,mt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,lt,Et,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,$.width,$.height,$.depth,0,lt,Et,$.data);else if(x.isData3DTexture)Z?(tt&&e.texStorage3D(i.TEXTURE_3D,dt,bt,$.width,$.height,$.depth),st&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,lt,Et,$.data)):e.texImage3D(i.TEXTURE_3D,0,bt,$.width,$.height,$.depth,0,lt,Et,$.data);else if(x.isFramebufferTexture){if(tt)if(Z)e.texStorage2D(i.TEXTURE_2D,dt,bt,$.width,$.height);else{let j=$.width,q=$.height;for(let mt=0;mt<dt;mt++)e.texImage2D(i.TEXTURE_2D,mt,bt,j,q,0,lt,Et,null),j>>=1,q>>=1}}else if(Nt.length>0){if(Z&&tt){let j=le(Nt[0]);e.texStorage2D(i.TEXTURE_2D,dt,bt,j.width,j.height)}for(let j=0,q=Nt.length;j<q;j++)at=Nt[j],Z?st&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,lt,Et,at):e.texImage2D(i.TEXTURE_2D,j,bt,lt,Et,at);x.generateMipmaps=!1}else if(Z){if(tt){let j=le($);e.texStorage2D(i.TEXTURE_2D,dt,bt,j.width,j.height)}st&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,Et,$)}else e.texImage2D(i.TEXTURE_2D,0,bt,lt,Et,$);f(x)&&u(D),Ct.__version=z.version,x.onUpdate&&x.onUpdate(x)}_.__version=x.version}function B(_,x,N){if(x.image.length!==6)return;let D=Ht(_,x),X=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+N);let z=n.get(X);if(X.version!==z.__version||D===!0){e.activeTexture(i.TEXTURE0+N);let Ct=Ft.getPrimaries(Ft.workingColorSpace),nt=x.colorSpace===Rn?null:Ft.getPrimaries(x.colorSpace),vt=x.colorSpace===Rn||Ct===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let St=x.isCompressedTexture||x.image[0].isCompressedTexture,$=x.image[0]&&x.image[0].isDataTexture,lt=[];for(let q=0;q<6;q++)!St&&!$?lt[q]=S(x.image[q],!0,s.maxCubemapSize):lt[q]=$?x.image[q].image:x.image[q],lt[q]=fe(x,lt[q]);let Et=lt[0],bt=r.convert(x.format,x.colorSpace),at=r.convert(x.type),Nt=I(x.internalFormat,bt,at,x.colorSpace),Z=x.isVideoTexture!==!0,tt=z.__version===void 0||D===!0,st=X.dataReady,dt=T(x,Et);Vt(i.TEXTURE_CUBE_MAP,x);let j;if(St){Z&&tt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Nt,Et.width,Et.height);for(let q=0;q<6;q++){j=lt[q].mipmaps;for(let mt=0;mt<j.length;mt++){let Zt=j[mt];x.format!==He?bt!==null?Z?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt,0,0,Zt.width,Zt.height,bt,Zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt,Nt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt,0,0,Zt.width,Zt.height,bt,at,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt,Nt,Zt.width,Zt.height,0,bt,at,Zt.data)}}}else{if(j=x.mipmaps,Z&&tt){j.length>0&&dt++;let q=le(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Nt,q.width,q.height)}for(let q=0;q<6;q++)if($){Z?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,lt[q].width,lt[q].height,bt,at,lt[q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Nt,lt[q].width,lt[q].height,0,bt,at,lt[q].data);for(let mt=0;mt<j.length;mt++){let Qt=j[mt].image[q].image;Z?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt+1,0,0,Qt.width,Qt.height,bt,at,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt+1,Nt,Qt.width,Qt.height,0,bt,at,Qt.data)}}else{Z?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,bt,at,lt[q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Nt,bt,at,lt[q]);for(let mt=0;mt<j.length;mt++){let Zt=j[mt];Z?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt+1,0,0,bt,at,Zt.image[q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt+1,Nt,bt,at,Zt.image[q])}}}f(x)&&u(i.TEXTURE_CUBE_MAP),z.__version=X.version,x.onUpdate&&x.onUpdate(x)}_.__version=x.version}function pt(_,x,N,D,X,z){let Ct=r.convert(N.format,N.colorSpace),nt=r.convert(N.type),vt=I(N.internalFormat,Ct,nt,N.colorSpace),St=n.get(x),$=n.get(N);if($.__renderTarget=x,!St.__hasExternalTextures){let lt=Math.max(1,x.width>>z),Et=Math.max(1,x.height>>z);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?e.texImage3D(X,z,vt,lt,Et,x.depth,0,Ct,nt,null):e.texImage2D(X,z,vt,lt,Et,0,Ct,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,_),xt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,D,X,$.__webglTexture,0,ne(x)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,D,X,$.__webglTexture,z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(_,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,_),x.depthBuffer){let D=x.depthTexture,X=D&&D.isDepthTexture?D.type:null,z=C(x.stencilBuffer,X),Ct=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=ne(x);xt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,z,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,z,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,_)}else{let D=x.textures;for(let X=0;X<D.length;X++){let z=D[X],Ct=r.convert(z.format,z.colorSpace),nt=r.convert(z.type),vt=I(z.internalFormat,Ct,nt,z.colorSpace),St=ne(x);N&&xt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,vt,x.width,x.height):xt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,vt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,vt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(_,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,_),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let D=n.get(x.depthTexture);D.__renderTarget=x,(!D.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),J(x.depthTexture,0);let X=D.__webglTexture,z=ne(x);if(x.depthTexture.format===Pi)xt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0);else if(x.depthTexture.format===qi)xt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function Gt(_){let x=n.get(_),N=_.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==_.depthTexture){let D=_.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),D){let X=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,D.removeEventListener("dispose",X)};D.addEventListener("dispose",X),x.__depthDisposeCallback=X}x.__boundDepthTexture=D}if(_.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let D=_.texture.mipmaps;D&&D.length>0?_t(x.__webglFramebuffer[0],_):_t(x.__webglFramebuffer,_)}else if(N){x.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[D]),x.__webglDepthbuffer[D]===void 0)x.__webglDepthbuffer[D]=i.createRenderbuffer(),Rt(x.__webglDepthbuffer[D],_,!1);else{let X=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=x.__webglDepthbuffer[D];i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,z)}}else{let D=_.texture.mipmaps;if(D&&D.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Rt(x.__webglDepthbuffer,_,!1);else{let X=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(_,x,N){let D=n.get(_);x!==void 0&&pt(D.__webglFramebuffer,_,_.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Gt(_)}function A(_){let x=_.texture,N=n.get(_),D=n.get(x);_.addEventListener("dispose",R);let X=_.textures,z=_.isWebGLCubeRenderTarget===!0,Ct=X.length>1;if(Ct||(D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture()),D.__version=x.version,a.memory.textures++),z){N.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[nt]=[];for(let vt=0;vt<x.mipmaps.length;vt++)N.__webglFramebuffer[nt][vt]=i.createFramebuffer()}else N.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let nt=0;nt<x.mipmaps.length;nt++)N.__webglFramebuffer[nt]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let nt=0,vt=X.length;nt<vt;nt++){let St=n.get(X[nt]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(_.samples>0&&xt(_)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let nt=0;nt<X.length;nt++){let vt=X[nt];N.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[nt]);let St=r.convert(vt.format,vt.colorSpace),$=r.convert(vt.type),lt=I(vt.internalFormat,St,$,vt.colorSpace,_.isXRRenderTarget===!0),Et=ne(_);i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,lt,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,N.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),_.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Rt(N.__webglDepthRenderbuffer,_,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(z){e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,x);for(let nt=0;nt<6;nt++)if(x.mipmaps&&x.mipmaps.length>0)for(let vt=0;vt<x.mipmaps.length;vt++)pt(N.__webglFramebuffer[nt][vt],_,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,vt);else pt(N.__webglFramebuffer[nt],_,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);f(x)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let nt=0,vt=X.length;nt<vt;nt++){let St=X[nt],$=n.get(St),lt=i.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(lt=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,$.__webglTexture),Vt(lt,St),pt(N.__webglFramebuffer,_,St,i.COLOR_ATTACHMENT0+nt,lt,0),f(St)&&u(lt)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(nt=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,D.__webglTexture),Vt(nt,x),x.mipmaps&&x.mipmaps.length>0)for(let vt=0;vt<x.mipmaps.length;vt++)pt(N.__webglFramebuffer[vt],_,x,i.COLOR_ATTACHMENT0,nt,vt);else pt(N.__webglFramebuffer,_,x,i.COLOR_ATTACHMENT0,nt,0);f(x)&&u(nt),e.unbindTexture()}_.depthBuffer&&Gt(_)}function ee(_){let x=_.textures;for(let N=0,D=x.length;N<D;N++){let X=x[N];if(f(X)){let z=M(_),Ct=n.get(X).__webglTexture;e.bindTexture(z,Ct),u(z),e.unbindTexture()}}}let kt=[],wt=[];function gt(_){if(_.samples>0){if(xt(_)===!1){let x=_.textures,N=_.width,D=_.height,X=i.COLOR_BUFFER_BIT,z=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(_),nt=x.length>1;if(nt)for(let St=0;St<x.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);let vt=_.texture.mipmaps;vt&&vt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let St=0;St<x.length;St++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[St]);let $=n.get(x[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,N,D,0,0,N,D,X,i.NEAREST),c===!0&&(kt.length=0,wt.length=0,kt.push(i.COLOR_ATTACHMENT0+St),_.depthBuffer&&_.resolveDepthBuffer===!1&&(kt.push(z),wt.push(z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,wt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let St=0;St<x.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[St]);let $=n.get(x[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,$,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.resolveDepthBuffer===!1&&c){let x=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ne(_){return Math.min(s.maxSamples,_.samples)}function xt(_){let x=n.get(_);return _.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Pt(_){let x=a.render.frame;h.get(_)!==x&&(h.set(_,x),_.update())}function fe(_,x){let N=_.colorSpace,D=_.format,X=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||N!==li&&N!==Rn&&(Ft.getTransfer(N)===Xt?(D!==He||X!==dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function le(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(l.width=_.naturalWidth||_.width,l.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(l.width=_.displayWidth,l.height=_.displayHeight):(l.width=_.width,l.height=_.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=J,this.setTexture2DArray=K,this.setTexture3D=et,this.setTextureCube=Y,this.rebindTextures=ve,this.setupRenderTarget=A,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=xt}function o0(i,t){function e(n,s=Rn){let r,a=Ft.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===Kr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Go)return i.BYTE;if(n===Fo)return i.SHORT;if(n===Ki)return i.UNSIGNED_SHORT;if(n===zr)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===Di)return i.HALF_FLOAT;if(n===Ko)return i.ALPHA;if(n===Do)return i.RGB;if(n===He)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===Ho)return i.RED;if(n===Hr)return i.RED_INTEGER;if(n===qo)return i.RG;if(n===qr)return i.RG_INTEGER;if(n===Jr)return i.RGBA_INTEGER;if(n===Ts||n===Rs||n===Zs||n===ks)if(a===Xt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ts)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ts)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ks)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xr||n===Br||n===jr||n===Qr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Br)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$r||n===ta||n===ea)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$r||n===ta)return a===Xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ea)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===na||n===ia||n===sa||n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===pa||n===fa||n===ma)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===na)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ia)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sa)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ra)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===aa)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oa)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===la)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ca)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ha)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ua)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===da)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pa)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fa)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ma)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ga||n===xa||n===ya)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ga)return a===Xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===va||n===Sa||n===ba||n===Ca)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===va)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var l0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c0=`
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

}`,pl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Is(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new tn({vertexShader:l0,fragmentShader:c0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fl=class extends In{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,p=null,m=null,g=null,S=typeof XRWebGLBinding<"u",f=new pl,u={},M=e.getContextAttributes(),I=null,C=null,T=[],w=[],R=new Kt,k=null,b=new _e;b.viewport=new oe;let y=new _e;y.viewport=new oe;let E=[b,y],P=new kr,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let B=T[H];return B===void 0&&(B=new Yi,T[H]=B),B.getTargetRaySpace()},this.getControllerGrip=function(H){let B=T[H];return B===void 0&&(B=new Yi,T[H]=B),B.getGripSpace()},this.getHand=function(H){let B=T[H];return B===void 0&&(B=new Yi,T[H]=B),B.getHandSpace()};function J(H){let B=w.indexOf(H.inputSource);if(B===-1)return;let pt=T[B];pt!==void 0&&(pt.update(H.inputSource,H.frame,l||a),pt.dispatchEvent({type:H.type,data:H.inputSource}))}function K(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",et);for(let H=0;H<T.length;H++){let B=w[H];B!==null&&(w[H]=null,T[H].disconnect(B))}L=null,F=null,f.reset();for(let H in u)delete u[H];t.setRenderTarget(I),m=null,p=null,d=null,s=null,C=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(k),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",K),s.addEventListener("inputsourceschange",et),M.xrCompatible!==!0&&await e.makeXRCompatible(),k=t.getPixelRatio(),t.getSize(R),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Rt=null,_t=null;M.depth&&(_t=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=M.stencil?qi:Pi,Rt=M.stencil?Hi:jn);let Gt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(Gt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),C=new ln(p.textureWidth,p.textureHeight,{format:He,type:dn,depthTexture:new _s(p.textureWidth,p.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let pt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),C=new ln(m.framebufferWidth,m.framebufferHeight,{format:He,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function et(H){for(let B=0;B<H.removed.length;B++){let pt=H.removed[B],Rt=w.indexOf(pt);Rt>=0&&(w[Rt]=null,T[Rt].disconnect(pt))}for(let B=0;B<H.added.length;B++){let pt=H.added[B],Rt=w.indexOf(pt);if(Rt===-1){for(let Gt=0;Gt<T.length;Gt++)if(Gt>=w.length){w.push(pt),Rt=Gt;break}else if(w[Gt]===null){w[Gt]=pt,Rt=Gt;break}if(Rt===-1)break}let _t=T[Rt];_t&&_t.connect(pt)}}let Y=new O,it=new O;function ct(H,B,pt){Y.setFromMatrixPosition(B.matrixWorld),it.setFromMatrixPosition(pt.matrixWorld);let Rt=Y.distanceTo(it),_t=B.projectionMatrix.elements,Gt=pt.projectionMatrix.elements,ve=_t[14]/(_t[10]-1),A=_t[14]/(_t[10]+1),ee=(_t[9]+1)/_t[5],kt=(_t[9]-1)/_t[5],wt=(_t[8]-1)/_t[0],gt=(Gt[8]+1)/Gt[0],ne=ve*wt,xt=ve*gt,Pt=Rt/(-wt+gt),fe=Pt*-wt;if(B.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(fe),H.translateZ(Pt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),_t[10]===-1)H.projectionMatrix.copy(B.projectionMatrix),H.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let le=ve+Pt,_=A+Pt,x=ne-fe,N=xt+(Rt-fe),D=ee*A/_*le,X=kt*A/_*le;H.projectionMatrix.makePerspective(x,N,D,X,le,_),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function yt(H,B){B===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(B.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let B=H.near,pt=H.far;f.texture!==null&&(f.depthNear>0&&(B=f.depthNear),f.depthFar>0&&(pt=f.depthFar)),P.near=y.near=b.near=B,P.far=y.far=b.far=pt,(L!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,F=P.far),P.layers.mask=H.layers.mask|6,b.layers.mask=P.layers.mask&3,y.layers.mask=P.layers.mask&5;let Rt=H.parent,_t=P.cameras;yt(P,Rt);for(let Gt=0;Gt<_t.length;Gt++)yt(_t[Gt],Rt);_t.length===2?ct(P,b,y):P.projectionMatrix.copy(b.projectionMatrix),Vt(H,P,Rt)};function Vt(H,B,pt){pt===null?H.matrix.copy(B.matrixWorld):(H.matrix.copy(pt.matrixWorld),H.matrix.invert(),H.matrix.multiply(B.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(B.projectionMatrix),H.projectionMatrixInverse.copy(B.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=fr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(H){c=H,p!==null&&(p.fixedFoveation=H),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=H)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(P)},this.getCameraTexture=function(H){return u[H]};let Ht=null;function zt(H,B){if(h=B.getViewerPose(l||a),g=B,h!==null){let pt=h.views;m!==null&&(t.setRenderTargetFramebuffer(C,m.framebuffer),t.setRenderTarget(C));let Rt=!1;pt.length!==P.cameras.length&&(P.cameras.length=0,Rt=!0);for(let A=0;A<pt.length;A++){let ee=pt[A],kt=null;if(m!==null)kt=m.getViewport(ee);else{let gt=d.getViewSubImage(p,ee);kt=gt.viewport,A===0&&(t.setRenderTargetTextures(C,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(C))}let wt=E[A];wt===void 0&&(wt=new _e,wt.layers.enable(A),wt.viewport=new oe,E[A]=wt),wt.matrix.fromArray(ee.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(ee.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(kt.x,kt.y,kt.width,kt.height),A===0&&(P.matrix.copy(wt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Rt===!0&&P.cameras.push(wt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let A=d.getDepthInformation(pt[0]);A&&A.isValid&&A.texture&&f.init(A,s.renderState)}if(_t&&_t.includes("camera-access")&&S){t.state.unbindTexture(),d=n.getBinding();for(let A=0;A<pt.length;A++){let ee=pt[A].camera;if(ee){let kt=u[ee];kt||(kt=new Is,u[ee]=kt);let wt=d.getCameraImage(ee);kt.sourceTexture=wt}}}}for(let pt=0;pt<T.length;pt++){let Rt=w[pt],_t=T[pt];Rt!==null&&_t!==void 0&&_t.update(Rt,B,l||a)}Ht&&Ht(H,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),g=null}let qt=new Wh;qt.setAnimationLoop(zt),this.setAnimationLoop=function(H){Ht=H},this.dispose=function(){}}},mi=new cn,h0=new he;function u0(i,t){function e(f,u){f.matrixAutoUpdate===!0&&f.updateMatrix(),u.value.copy(f.matrix)}function n(f,u){u.color.getRGB(f.fogColor.value,jo(i)),u.isFog?(f.fogNear.value=u.near,f.fogFar.value=u.far):u.isFogExp2&&(f.fogDensity.value=u.density)}function s(f,u,M,I,C){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(f,u):u.isMeshToonMaterial?(r(f,u),d(f,u)):u.isMeshPhongMaterial?(r(f,u),h(f,u)):u.isMeshStandardMaterial?(r(f,u),p(f,u),u.isMeshPhysicalMaterial&&m(f,u,C)):u.isMeshMatcapMaterial?(r(f,u),g(f,u)):u.isMeshDepthMaterial?r(f,u):u.isMeshDistanceMaterial?(r(f,u),S(f,u)):u.isMeshNormalMaterial?r(f,u):u.isLineBasicMaterial?(a(f,u),u.isLineDashedMaterial&&o(f,u)):u.isPointsMaterial?c(f,u,M,I):u.isSpriteMaterial?l(f,u):u.isShadowMaterial?(f.color.value.copy(u.color),f.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(f,u){f.opacity.value=u.opacity,u.color&&f.diffuse.value.copy(u.color),u.emissive&&f.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(f.map.value=u.map,e(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.bumpMap&&(f.bumpMap.value=u.bumpMap,e(u.bumpMap,f.bumpMapTransform),f.bumpScale.value=u.bumpScale,u.side===Te&&(f.bumpScale.value*=-1)),u.normalMap&&(f.normalMap.value=u.normalMap,e(u.normalMap,f.normalMapTransform),f.normalScale.value.copy(u.normalScale),u.side===Te&&f.normalScale.value.negate()),u.displacementMap&&(f.displacementMap.value=u.displacementMap,e(u.displacementMap,f.displacementMapTransform),f.displacementScale.value=u.displacementScale,f.displacementBias.value=u.displacementBias),u.emissiveMap&&(f.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,f.emissiveMapTransform)),u.specularMap&&(f.specularMap.value=u.specularMap,e(u.specularMap,f.specularMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest);let M=t.get(u),I=M.envMap,C=M.envMapRotation;I&&(f.envMap.value=I,mi.copy(C),mi.x*=-1,mi.y*=-1,mi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),f.envMapRotation.value.setFromMatrix4(h0.makeRotationFromEuler(mi)),f.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=u.reflectivity,f.ior.value=u.ior,f.refractionRatio.value=u.refractionRatio),u.lightMap&&(f.lightMap.value=u.lightMap,f.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,f.lightMapTransform)),u.aoMap&&(f.aoMap.value=u.aoMap,f.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,f.aoMapTransform))}function a(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,u.map&&(f.map.value=u.map,e(u.map,f.mapTransform))}function o(f,u){f.dashSize.value=u.dashSize,f.totalSize.value=u.dashSize+u.gapSize,f.scale.value=u.scale}function c(f,u,M,I){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.size.value=u.size*M,f.scale.value=I*.5,u.map&&(f.map.value=u.map,e(u.map,f.uvTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function l(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.rotation.value=u.rotation,u.map&&(f.map.value=u.map,e(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function h(f,u){f.specular.value.copy(u.specular),f.shininess.value=Math.max(u.shininess,1e-4)}function d(f,u){u.gradientMap&&(f.gradientMap.value=u.gradientMap)}function p(f,u){f.metalness.value=u.metalness,u.metalnessMap&&(f.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,f.metalnessMapTransform)),f.roughness.value=u.roughness,u.roughnessMap&&(f.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,f.roughnessMapTransform)),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)}function m(f,u,M){f.ior.value=u.ior,u.sheen>0&&(f.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),f.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(f.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,f.sheenColorMapTransform)),u.sheenRoughnessMap&&(f.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,f.sheenRoughnessMapTransform))),u.clearcoat>0&&(f.clearcoat.value=u.clearcoat,f.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(f.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,f.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(f.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Te&&f.clearcoatNormalScale.value.negate())),u.dispersion>0&&(f.dispersion.value=u.dispersion),u.iridescence>0&&(f.iridescence.value=u.iridescence,f.iridescenceIOR.value=u.iridescenceIOR,f.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(f.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,f.iridescenceMapTransform)),u.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),u.transmission>0&&(f.transmission.value=u.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(f.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,f.transmissionMapTransform)),f.thickness.value=u.thickness,u.thicknessMap&&(f.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=u.attenuationDistance,f.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(f.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(f.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=u.specularIntensity,f.specularColor.value.copy(u.specularColor),u.specularColorMap&&(f.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,f.specularColorMapTransform)),u.specularIntensityMap&&(f.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,u){u.matcap&&(f.matcap.value=u.matcap)}function S(f,u){let M=t.get(u).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d0(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,I){let C=I.program;n.uniformBlockBinding(M,C)}function l(M,I){let C=s[M.id];C===void 0&&(g(M),C=h(M),s[M.id]=C,M.addEventListener("dispose",f));let T=I.program;n.updateUBOMapping(M,T);let w=t.render.frame;r[M.id]!==w&&(p(M),r[M.id]=w)}function h(M){let I=d();M.__bindingPointIndex=I;let C=i.createBuffer(),T=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,I,C),C}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){let I=s[M.id],C=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let w=0,R=C.length;w<R;w++){let k=Array.isArray(C[w])?C[w]:[C[w]];for(let b=0,y=k.length;b<y;b++){let E=k[b];if(m(E,w,b,T)===!0){let P=E.__offset,L=Array.isArray(E.value)?E.value:[E.value],F=0;for(let J=0;J<L.length;J++){let K=L[J],et=S(K);typeof K=="number"||typeof K=="boolean"?(E.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,P+F,E.__data)):K.isMatrix3?(E.__data[0]=K.elements[0],E.__data[1]=K.elements[1],E.__data[2]=K.elements[2],E.__data[3]=0,E.__data[4]=K.elements[3],E.__data[5]=K.elements[4],E.__data[6]=K.elements[5],E.__data[7]=0,E.__data[8]=K.elements[6],E.__data[9]=K.elements[7],E.__data[10]=K.elements[8],E.__data[11]=0):(K.toArray(E.__data,F),F+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,I,C,T){let w=M.value,R=I+"_"+C;if(T[R]===void 0)return typeof w=="number"||typeof w=="boolean"?T[R]=w:T[R]=w.clone(),!0;{let k=T[R];if(typeof w=="number"||typeof w=="boolean"){if(k!==w)return T[R]=w,!0}else if(k.equals(w)===!1)return k.copy(w),!0}return!1}function g(M){let I=M.uniforms,C=0,T=16;for(let R=0,k=I.length;R<k;R++){let b=Array.isArray(I[R])?I[R]:[I[R]];for(let y=0,E=b.length;y<E;y++){let P=b[y],L=Array.isArray(P.value)?P.value:[P.value];for(let F=0,J=L.length;F<J;F++){let K=L[F],et=S(K),Y=C%T,it=Y%et.boundary,ct=Y+it;C+=it,ct!==0&&T-ct<et.storage&&(C+=T-ct),P.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=C,C+=et.storage}}}let w=C%T;return w>0&&(C+=T-w),M.__size=C,M.__cache={},this}function S(M){let I={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(I.boundary=4,I.storage=4):M.isVector2?(I.boundary=8,I.storage=8):M.isVector3||M.isColor?(I.boundary=16,I.storage=12):M.isVector4?(I.boundary=16,I.storage=16):M.isMatrix3?(I.boundary=48,I.storage=48):M.isMatrix4?(I.boundary=64,I.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),I}function f(M){let I=M.target;I.removeEventListener("dispose",f);let C=a.indexOf(I.__bindingPointIndex);a.splice(C,1),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function u(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Ea=class{constructor(t={}){let{canvas:e=rh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),S=new Int32Array(4),f=null,u=null,M=[],I=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,T=!1;this._outputColorSpace=Ce;let w=0,R=0,k=null,b=-1,y=null,E=new oe,P=new oe,L=null,F=new Dt(0),J=0,K=e.width,et=e.height,Y=1,it=null,ct=null,yt=new oe(0,0,K,et),Vt=new oe(0,0,K,et),Ht=!1,zt=new Cs,qt=!1,H=!1,B=new he,pt=new O,Rt=new oe,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function ve(){return k===null?Y:1}let A=n;function ee(v,W){return e.getContext(v,W)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",j,!1),A===null){let W="webgl2";if(A=ee(W,v),A===null)throw ee(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let kt,wt,gt,ne,xt,Pt,fe,le,_,x,N,D,X,z,Ct,nt,vt,St,$,lt,Et,bt,at,Nt;function Z(){kt=new Rm(A),kt.init(),bt=new o0(A,kt),wt=new _m(A,kt,t,bt),gt=new r0(A,kt),wt.reversedDepthBuffer&&p&&gt.buffers.depth.setReversed(!0),ne=new Wm(A),xt=new Hg,Pt=new a0(A,kt,gt,xt,wt,bt,ne),fe=new Am(C),le=new Tm(C),_=new Ld(A),at=new bm(A,_),x=new Zm(A,_,ne,at),N=new Nm(A,x,_,ne),$=new Vm(A,wt,Pt),nt=new Im(xt),D=new Dg(C,fe,le,kt,wt,at,nt),X=new u0(C,xt),z=new Jg,Ct=new t0(kt),St=new Sm(C,fe,le,gt,N,m,c),vt=new i0(C,N,wt),Nt=new d0(A,ne,wt,gt),lt=new Cm(A,kt,ne),Et=new km(A,kt,ne),ne.programs=D.programs,C.capabilities=wt,C.extensions=kt,C.properties=xt,C.renderLists=z,C.shadowMap=vt,C.state=gt,C.info=ne}Z();let tt=new fl(C,A);this.xr=tt,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let v=kt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=kt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(v){v!==void 0&&(Y=v,this.setSize(K,et,!1))},this.getSize=function(v){return v.set(K,et)},this.setSize=function(v,W,U=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=v,et=W,e.width=Math.floor(v*Y),e.height=Math.floor(W*Y),U===!0&&(e.style.width=v+"px",e.style.height=W+"px"),this.setViewport(0,0,v,W)},this.getDrawingBufferSize=function(v){return v.set(K*Y,et*Y).floor()},this.setDrawingBufferSize=function(v,W,U){K=v,et=W,Y=U,e.width=Math.floor(v*U),e.height=Math.floor(W*U),this.setViewport(0,0,v,W)},this.getCurrentViewport=function(v){return v.copy(E)},this.getViewport=function(v){return v.copy(yt)},this.setViewport=function(v,W,U,G){v.isVector4?yt.set(v.x,v.y,v.z,v.w):yt.set(v,W,U,G),gt.viewport(E.copy(yt).multiplyScalar(Y).round())},this.getScissor=function(v){return v.copy(Vt)},this.setScissor=function(v,W,U,G){v.isVector4?Vt.set(v.x,v.y,v.z,v.w):Vt.set(v,W,U,G),gt.scissor(P.copy(Vt).multiplyScalar(Y).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(v){gt.setScissorTest(Ht=v)},this.setOpaqueSort=function(v){it=v},this.setTransparentSort=function(v){ct=v},this.getClearColor=function(v){return v.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(v=!0,W=!0,U=!0){let G=0;if(v){let V=!1;if(k!==null){let Q=k.texture.format;V=Q===Jr||Q===qr||Q===Hr}if(V){let Q=k.texture.type,ot=Q===dn||Q===jn||Q===Ki||Q===Hi||Q===Kr||Q===Dr,ft=St.getClearColor(),ht=St.getClearAlpha(),Mt=ft.r,Tt=ft.g,It=ft.b;ot?(g[0]=Mt,g[1]=Tt,g[2]=It,g[3]=ht,A.clearBufferuiv(A.COLOR,0,g)):(S[0]=Mt,S[1]=Tt,S[2]=It,S[3]=ht,A.clearBufferiv(A.COLOR,0,S))}else G|=A.COLOR_BUFFER_BIT}W&&(G|=A.DEPTH_BUFFER_BIT),U&&(G|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",j,!1),St.dispose(),z.dispose(),Ct.dispose(),xt.dispose(),fe.dispose(),le.dispose(),N.dispose(),at.dispose(),Nt.dispose(),D.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",rn),tt.removeEventListener("sessionend",Hl),$n.stop()};function st(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let v=ne.autoReset,W=vt.enabled,U=vt.autoUpdate,G=vt.needsUpdate,V=vt.type;Z(),ne.autoReset=v,vt.enabled=W,vt.autoUpdate=U,vt.needsUpdate=G,vt.type=V}function j(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function q(v){let W=v.target;W.removeEventListener("dispose",q),mt(W)}function mt(v){Zt(v),xt.remove(v)}function Zt(v){let W=xt.get(v).programs;W!==void 0&&(W.forEach(function(U){D.releaseProgram(U)}),v.isShaderMaterial&&D.releaseShaderCache(v))}this.renderBufferDirect=function(v,W,U,G,V,Q){W===null&&(W=_t);let ot=V.isMesh&&V.matrixWorld.determinant()<0,ft=$u(v,W,U,G,V);gt.setMaterial(G,ot);let ht=U.index,Mt=1;if(G.wireframe===!0){if(ht=x.getWireframeAttribute(U),ht===void 0)return;Mt=2}let Tt=U.drawRange,It=U.attributes.position,Lt=Tt.start*Mt,Bt=(Tt.start+Tt.count)*Mt;Q!==null&&(Lt=Math.max(Lt,Q.start*Mt),Bt=Math.min(Bt,(Q.start+Q.count)*Mt)),ht!==null?(Lt=Math.max(Lt,0),Bt=Math.min(Bt,ht.count)):It!=null&&(Lt=Math.max(Lt,0),Bt=Math.min(Bt,It.count));let ae=Bt-Lt;if(ae<0||ae===1/0)return;at.setup(V,G,ft,U,ht);let $t,jt=lt;if(ht!==null&&($t=_.get(ht),jt=Et,jt.setIndex($t)),V.isMesh)G.wireframe===!0?(gt.setLineWidth(G.wireframeLinewidth*ve()),jt.setMode(A.LINES)):jt.setMode(A.TRIANGLES);else if(V.isLine){let At=G.linewidth;At===void 0&&(At=1),gt.setLineWidth(At*ve()),V.isLineSegments?jt.setMode(A.LINES):V.isLineLoop?jt.setMode(A.LINE_LOOP):jt.setMode(A.LINE_STRIP)}else V.isPoints?jt.setMode(A.POINTS):V.isSprite&&jt.setMode(A.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Oi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),jt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))jt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let At=V._multiDrawStarts,se=V._multiDrawCounts,Yt=V._multiDrawCount,Ve=ht?_.get(ht).bytesPerElement:1,Ci=xt.get(G).currentProgram.getUniforms();for(let Ne=0;Ne<Yt;Ne++)Ci.setValue(A,"_gl_DrawID",Ne),jt.render(At[Ne]/Ve,se[Ne])}else if(V.isInstancedMesh)jt.renderInstances(Lt,ae,V.count);else if(U.isInstancedBufferGeometry){let At=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,se=Math.min(U.instanceCount,At);jt.renderInstances(Lt,ae,se)}else jt.render(Lt,ae)};function Qt(v,W,U){v.transparent===!0&&v.side===un&&v.forceSinglePass===!1?(v.side=Te,v.needsUpdate=!0,zs(v,W,U),v.side=_n,v.needsUpdate=!0,zs(v,W,U),v.side=un):zs(v,W,U)}this.compile=function(v,W,U=null){U===null&&(U=v),u=Ct.get(U),u.init(W),I.push(u),U.traverseVisible(function(V){V.isLight&&V.layers.test(W.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),v!==U&&v.traverseVisible(function(V){V.isLight&&V.layers.test(W.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),u.setupLights();let G=new Set;return v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Q=V.material;if(Q)if(Array.isArray(Q))for(let ot=0;ot<Q.length;ot++){let ft=Q[ot];Qt(ft,U,V),G.add(ft)}else Qt(Q,U,V),G.add(Q)}),u=I.pop(),G},this.compileAsync=function(v,W,U=null){let G=this.compile(v,W,U);return new Promise(V=>{function Q(){if(G.forEach(function(ot){xt.get(ot).currentProgram.isReady()&&G.delete(ot)}),G.size===0){V(v);return}setTimeout(Q,10)}kt.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let Jt=null;function gn(v){Jt&&Jt(v)}function rn(){$n.stop()}function Hl(){$n.start()}let $n=new Wh;$n.setAnimationLoop(gn),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(v){Jt=v,tt.setAnimationLoop(v),v===null?$n.stop():$n.start()},tt.addEventListener("sessionstart",rn),tt.addEventListener("sessionend",Hl),this.render=function(v,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(W),W=tt.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,W,k),u=Ct.get(v,I.length),u.init(W),I.push(u),B.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),zt.setFromProjectionMatrix(B,Qe,W.reversedDepth),H=this.localClippingEnabled,qt=nt.init(this.clippingPlanes,H),f=z.get(v,M.length),f.init(),M.push(f),tt.enabled===!0&&tt.isPresenting===!0){let Q=C.xr.getDepthSensingMesh();Q!==null&&to(Q,W,-1/0,C.sortObjects)}to(v,W,0,C.sortObjects),f.finish(),C.sortObjects===!0&&f.sort(it,ct),Gt=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Gt&&St.addToRenderList(f,v),this.info.render.frame++,qt===!0&&nt.beginShadows();let U=u.state.shadowsArray;vt.render(U,v,W),qt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=f.opaque,V=f.transmissive;if(u.setupLights(),W.isArrayCamera){let Q=W.cameras;if(V.length>0)for(let ot=0,ft=Q.length;ot<ft;ot++){let ht=Q[ot];Jl(G,V,v,ht)}Gt&&St.render(v);for(let ot=0,ft=Q.length;ot<ft;ot++){let ht=Q[ot];ql(f,v,ht,ht.viewport)}}else V.length>0&&Jl(G,V,v,W),Gt&&St.render(v),ql(f,v,W);k!==null&&R===0&&(Pt.updateMultisampleRenderTarget(k),Pt.updateRenderTargetMipmap(k)),v.isScene===!0&&v.onAfterRender(C,v,W),at.resetDefaultState(),b=-1,y=null,I.pop(),I.length>0?(u=I[I.length-1],qt===!0&&nt.setGlobalState(C.clippingPlanes,u.state.camera)):u=null,M.pop(),M.length>0?f=M[M.length-1]:f=null};function to(v,W,U,G){if(v.visible===!1)return;if(v.layers.test(W.layers)){if(v.isGroup)U=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(W);else if(v.isLight)u.pushLight(v),v.castShadow&&u.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||zt.intersectsSprite(v)){G&&Rt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(B);let ot=N.update(v),ft=v.material;ft.visible&&f.push(v,ot,ft,U,Rt.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||zt.intersectsObject(v))){let ot=N.update(v),ft=v.material;if(G&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Rt.copy(v.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),Rt.copy(ot.boundingSphere.center)),Rt.applyMatrix4(v.matrixWorld).applyMatrix4(B)),Array.isArray(ft)){let ht=ot.groups;for(let Mt=0,Tt=ht.length;Mt<Tt;Mt++){let It=ht[Mt],Lt=ft[It.materialIndex];Lt&&Lt.visible&&f.push(v,ot,Lt,U,Rt.z,It)}}else ft.visible&&f.push(v,ot,ft,U,Rt.z,null)}}let Q=v.children;for(let ot=0,ft=Q.length;ot<ft;ot++)to(Q[ot],W,U,G)}function ql(v,W,U,G){let V=v.opaque,Q=v.transmissive,ot=v.transparent;u.setupLightsView(U),qt===!0&&nt.setGlobalState(C.clippingPlanes,U),G&&gt.viewport(E.copy(G)),V.length>0&&Ys(V,W,U),Q.length>0&&Ys(Q,W,U),ot.length>0&&Ys(ot,W,U),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Jl(v,W,U,G){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[G.id]===void 0&&(u.state.transmissionRenderTarget[G.id]=new ln(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Di:dn,minFilter:Bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ft.workingColorSpace}));let Q=u.state.transmissionRenderTarget[G.id],ot=G.viewport||E;Q.setSize(ot.z*C.transmissionResolutionScale,ot.w*C.transmissionResolutionScale);let ft=C.getRenderTarget(),ht=C.getActiveCubeFace(),Mt=C.getActiveMipmapLevel();C.setRenderTarget(Q),C.getClearColor(F),J=C.getClearAlpha(),J<1&&C.setClearColor(16777215,.5),C.clear(),Gt&&St.render(U);let Tt=C.toneMapping;C.toneMapping=Tn;let It=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),u.setupLightsView(G),qt===!0&&nt.setGlobalState(C.clippingPlanes,G),Ys(v,U,G),Pt.updateMultisampleRenderTarget(Q),Pt.updateRenderTargetMipmap(Q),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Bt=0,ae=W.length;Bt<ae;Bt++){let $t=W[Bt],jt=$t.object,At=$t.geometry,se=$t.material,Yt=$t.group;if(se.side===un&&jt.layers.test(G.layers)){let Ve=se.side;se.side=Te,se.needsUpdate=!0,Xl(jt,U,G,At,se,Yt),se.side=Ve,se.needsUpdate=!0,Lt=!0}}Lt===!0&&(Pt.updateMultisampleRenderTarget(Q),Pt.updateRenderTargetMipmap(Q))}C.setRenderTarget(ft,ht,Mt),C.setClearColor(F,J),It!==void 0&&(G.viewport=It),C.toneMapping=Tt}function Ys(v,W,U){let G=W.isScene===!0?W.overrideMaterial:null;for(let V=0,Q=v.length;V<Q;V++){let ot=v[V],ft=ot.object,ht=ot.geometry,Mt=ot.group,Tt=ot.material;Tt.allowOverride===!0&&G!==null&&(Tt=G),ft.layers.test(U.layers)&&Xl(ft,W,U,ht,Tt,Mt)}}function Xl(v,W,U,G,V,Q){v.onBeforeRender(C,W,U,G,V,Q),v.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(C,W,U,G,v,Q),V.transparent===!0&&V.side===un&&V.forceSinglePass===!1?(V.side=Te,V.needsUpdate=!0,C.renderBufferDirect(U,W,G,V,v,Q),V.side=_n,V.needsUpdate=!0,C.renderBufferDirect(U,W,G,V,v,Q),V.side=un):C.renderBufferDirect(U,W,G,V,v,Q),v.onAfterRender(C,W,U,G,V,Q)}function zs(v,W,U){W.isScene!==!0&&(W=_t);let G=xt.get(v),V=u.state.lights,Q=u.state.shadowsArray,ot=V.state.version,ft=D.getParameters(v,V.state,Q,W,U),ht=D.getProgramCacheKey(ft),Mt=G.programs;G.environment=v.isMeshStandardMaterial?W.environment:null,G.fog=W.fog,G.envMap=(v.isMeshStandardMaterial?le:fe).get(v.envMap||G.environment),G.envMapRotation=G.environment!==null&&v.envMap===null?W.environmentRotation:v.envMapRotation,Mt===void 0&&(v.addEventListener("dispose",q),Mt=new Map,G.programs=Mt);let Tt=Mt.get(ht);if(Tt!==void 0){if(G.currentProgram===Tt&&G.lightsStateVersion===ot)return jl(v,ft),Tt}else ft.uniforms=D.getUniforms(v),v.onBeforeCompile(ft,C),Tt=D.acquireProgram(ft,ht),Mt.set(ht,Tt),G.uniforms=ft.uniforms;let It=G.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(It.clippingPlanes=nt.uniform),jl(v,ft),G.needsLights=ed(v),G.lightsStateVersion=ot,G.needsLights&&(It.ambientLightColor.value=V.state.ambient,It.lightProbe.value=V.state.probe,It.directionalLights.value=V.state.directional,It.directionalLightShadows.value=V.state.directionalShadow,It.spotLights.value=V.state.spot,It.spotLightShadows.value=V.state.spotShadow,It.rectAreaLights.value=V.state.rectArea,It.ltc_1.value=V.state.rectAreaLTC1,It.ltc_2.value=V.state.rectAreaLTC2,It.pointLights.value=V.state.point,It.pointLightShadows.value=V.state.pointShadow,It.hemisphereLights.value=V.state.hemi,It.directionalShadowMap.value=V.state.directionalShadowMap,It.directionalShadowMatrix.value=V.state.directionalShadowMatrix,It.spotShadowMap.value=V.state.spotShadowMap,It.spotLightMatrix.value=V.state.spotLightMatrix,It.spotLightMap.value=V.state.spotLightMap,It.pointShadowMap.value=V.state.pointShadowMap,It.pointShadowMatrix.value=V.state.pointShadowMatrix),G.currentProgram=Tt,G.uniformsList=null,Tt}function Bl(v){if(v.uniformsList===null){let W=v.currentProgram.getUniforms();v.uniformsList=Bi.seqWithValue(W.seq,v.uniforms)}return v.uniformsList}function jl(v,W){let U=xt.get(v);U.outputColorSpace=W.outputColorSpace,U.batching=W.batching,U.batchingColor=W.batchingColor,U.instancing=W.instancing,U.instancingColor=W.instancingColor,U.instancingMorph=W.instancingMorph,U.skinning=W.skinning,U.morphTargets=W.morphTargets,U.morphNormals=W.morphNormals,U.morphColors=W.morphColors,U.morphTargetsCount=W.morphTargetsCount,U.numClippingPlanes=W.numClippingPlanes,U.numIntersection=W.numClipIntersection,U.vertexAlphas=W.vertexAlphas,U.vertexTangents=W.vertexTangents,U.toneMapping=W.toneMapping}function $u(v,W,U,G,V){W.isScene!==!0&&(W=_t),Pt.resetTextureUnits();let Q=W.fog,ot=G.isMeshStandardMaterial?W.environment:null,ft=k===null?C.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:li,ht=(G.isMeshStandardMaterial?le:fe).get(G.envMap||ot),Mt=G.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,Tt=!!U.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),It=!!U.morphAttributes.position,Lt=!!U.morphAttributes.normal,Bt=!!U.morphAttributes.color,ae=Tn;G.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(ae=C.toneMapping);let $t=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,jt=$t!==void 0?$t.length:0,At=xt.get(G),se=u.state.lights;if(qt===!0&&(H===!0||v!==y)){let we=v===y&&G.id===b;nt.setState(G,v,we)}let Yt=!1;G.version===At.__version?(At.needsLights&&At.lightsStateVersion!==se.state.version||At.outputColorSpace!==ft||V.isBatchedMesh&&At.batching===!1||!V.isBatchedMesh&&At.batching===!0||V.isBatchedMesh&&At.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&At.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&At.instancing===!1||!V.isInstancedMesh&&At.instancing===!0||V.isSkinnedMesh&&At.skinning===!1||!V.isSkinnedMesh&&At.skinning===!0||V.isInstancedMesh&&At.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&At.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&At.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&At.instancingMorph===!1&&V.morphTexture!==null||At.envMap!==ht||G.fog===!0&&At.fog!==Q||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==nt.numPlanes||At.numIntersection!==nt.numIntersection)||At.vertexAlphas!==Mt||At.vertexTangents!==Tt||At.morphTargets!==It||At.morphNormals!==Lt||At.morphColors!==Bt||At.toneMapping!==ae||At.morphTargetsCount!==jt)&&(Yt=!0):(Yt=!0,At.__version=G.version);let Ve=At.currentProgram;Yt===!0&&(Ve=zs(G,W,V));let Ci=!1,Ne=!1,rs=!1,re=Ve.getUniforms(),Fe=At.uniforms;if(gt.useProgram(Ve.program)&&(Ci=!0,Ne=!0,rs=!0),G.id!==b&&(b=G.id,Ne=!0),Ci||y!==v){gt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),re.setValue(A,"projectionMatrix",v.projectionMatrix),re.setValue(A,"viewMatrix",v.matrixWorldInverse);let Re=re.map.cameraPosition;Re!==void 0&&Re.setValue(A,pt.setFromMatrixPosition(v.matrixWorld)),wt.logarithmicDepthBuffer&&re.setValue(A,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&re.setValue(A,"isOrthographic",v.isOrthographicCamera===!0),y!==v&&(y=v,Ne=!0,rs=!0)}if(V.isSkinnedMesh){re.setOptional(A,V,"bindMatrix"),re.setOptional(A,V,"bindMatrixInverse");let we=V.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),re.setValue(A,"boneTexture",we.boneTexture,Pt))}V.isBatchedMesh&&(re.setOptional(A,V,"batchingTexture"),re.setValue(A,"batchingTexture",V._matricesTexture,Pt),re.setOptional(A,V,"batchingIdTexture"),re.setValue(A,"batchingIdTexture",V._indirectTexture,Pt),re.setOptional(A,V,"batchingColorTexture"),V._colorsTexture!==null&&re.setValue(A,"batchingColorTexture",V._colorsTexture,Pt));let Ye=U.morphAttributes;if((Ye.position!==void 0||Ye.normal!==void 0||Ye.color!==void 0)&&$.update(V,U,Ve),(Ne||At.receiveShadow!==V.receiveShadow)&&(At.receiveShadow=V.receiveShadow,re.setValue(A,"receiveShadow",V.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Fe.envMap.value=ht,Fe.flipEnvMap.value=ht.isCubeTexture&&ht.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&W.environment!==null&&(Fe.envMapIntensity.value=W.environmentIntensity),Ne&&(re.setValue(A,"toneMappingExposure",C.toneMappingExposure),At.needsLights&&td(Fe,rs),Q&&G.fog===!0&&X.refreshFogUniforms(Fe,Q),X.refreshMaterialUniforms(Fe,G,Y,et,u.state.transmissionRenderTarget[v.id]),Bi.upload(A,Bl(At),Fe,Pt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Bi.upload(A,Bl(At),Fe,Pt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&re.setValue(A,"center",V.center),re.setValue(A,"modelViewMatrix",V.modelViewMatrix),re.setValue(A,"normalMatrix",V.normalMatrix),re.setValue(A,"modelMatrix",V.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let we=G.uniformsGroups;for(let Re=0,eo=we.length;Re<eo;Re++){let ti=we[Re];Nt.update(ti,Ve),Nt.bind(ti,Ve)}}return Ve}function td(v,W){v.ambientLightColor.needsUpdate=W,v.lightProbe.needsUpdate=W,v.directionalLights.needsUpdate=W,v.directionalLightShadows.needsUpdate=W,v.pointLights.needsUpdate=W,v.pointLightShadows.needsUpdate=W,v.spotLights.needsUpdate=W,v.spotLightShadows.needsUpdate=W,v.rectAreaLights.needsUpdate=W,v.hemisphereLights.needsUpdate=W}function ed(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(v,W,U){let G=xt.get(v);G.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),xt.get(v.texture).__webglTexture=W,xt.get(v.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:U,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,W){let U=xt.get(v);U.__webglFramebuffer=W,U.__useDefaultFramebuffer=W===void 0};let nd=A.createFramebuffer();this.setRenderTarget=function(v,W=0,U=0){k=v,w=W,R=U;let G=!0,V=null,Q=!1,ot=!1;if(v){let ht=xt.get(v);if(ht.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(A.FRAMEBUFFER,null),G=!1;else if(ht.__webglFramebuffer===void 0)Pt.setupRenderTarget(v);else if(ht.__hasExternalTextures)Pt.rebindTextures(v,xt.get(v.texture).__webglTexture,xt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let It=v.depthTexture;if(ht.__boundDepthTexture!==It){if(It!==null&&xt.has(It)&&(v.width!==It.image.width||v.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(v)}}let Mt=v.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ot=!0);let Tt=xt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Tt[W])?V=Tt[W][U]:V=Tt[W],Q=!0):v.samples>0&&Pt.useMultisampledRTT(v)===!1?V=xt.get(v).__webglMultisampledFramebuffer:Array.isArray(Tt)?V=Tt[U]:V=Tt,E.copy(v.viewport),P.copy(v.scissor),L=v.scissorTest}else E.copy(yt).multiplyScalar(Y).floor(),P.copy(Vt).multiplyScalar(Y).floor(),L=Ht;if(U!==0&&(V=nd),gt.bindFramebuffer(A.FRAMEBUFFER,V)&&G&&gt.drawBuffers(v,V),gt.viewport(E),gt.scissor(P),gt.setScissorTest(L),Q){let ht=xt.get(v.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+W,ht.__webglTexture,U)}else if(ot){let ht=W;for(let Mt=0;Mt<v.textures.length;Mt++){let Tt=xt.get(v.textures[Mt]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Mt,Tt.__webglTexture,U,ht)}}else if(v!==null&&U!==0){let ht=xt.get(v.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ht.__webglTexture,U)}b=-1},this.readRenderTargetPixels=function(v,W,U,G,V,Q,ot,ft=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ht=xt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ot!==void 0&&(ht=ht[ot]),ht){gt.bindFramebuffer(A.FRAMEBUFFER,ht);try{let Mt=v.textures[ft],Tt=Mt.format,It=Mt.type;if(!wt.textureFormatReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=v.width-G&&U>=0&&U<=v.height-V&&(v.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+ft),A.readPixels(W,U,G,V,bt.convert(Tt),bt.convert(It),Q))}finally{let Mt=k!==null?xt.get(k).__webglFramebuffer:null;gt.bindFramebuffer(A.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(v,W,U,G,V,Q,ot,ft=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ht=xt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ot!==void 0&&(ht=ht[ot]),ht)if(W>=0&&W<=v.width-G&&U>=0&&U<=v.height-V){gt.bindFramebuffer(A.FRAMEBUFFER,ht);let Mt=v.textures[ft],Tt=Mt.format,It=Mt.type;if(!wt.textureFormatReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Lt),A.bufferData(A.PIXEL_PACK_BUFFER,Q.byteLength,A.STREAM_READ),v.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+ft),A.readPixels(W,U,G,V,bt.convert(Tt),bt.convert(It),0);let Bt=k!==null?xt.get(k).__webglFramebuffer:null;gt.bindFramebuffer(A.FRAMEBUFFER,Bt);let ae=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await ah(A,ae,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Lt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Q),A.deleteBuffer(Lt),A.deleteSync(ae),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,W=null,U=0){let G=Math.pow(2,-U),V=Math.floor(v.image.width*G),Q=Math.floor(v.image.height*G),ot=W!==null?W.x:0,ft=W!==null?W.y:0;Pt.setTexture2D(v,0),A.copyTexSubImage2D(A.TEXTURE_2D,U,0,0,ot,ft,V,Q),gt.unbindTexture()};let id=A.createFramebuffer(),sd=A.createFramebuffer();this.copyTextureToTexture=function(v,W,U=null,G=null,V=0,Q=null){Q===null&&(V!==0?(Oi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=V,V=0):Q=0);let ot,ft,ht,Mt,Tt,It,Lt,Bt,ae,$t=v.isCompressedTexture?v.mipmaps[Q]:v.image;if(U!==null)ot=U.max.x-U.min.x,ft=U.max.y-U.min.y,ht=U.isBox3?U.max.z-U.min.z:1,Mt=U.min.x,Tt=U.min.y,It=U.isBox3?U.min.z:0;else{let Ye=Math.pow(2,-V);ot=Math.floor($t.width*Ye),ft=Math.floor($t.height*Ye),v.isDataArrayTexture?ht=$t.depth:v.isData3DTexture?ht=Math.floor($t.depth*Ye):ht=1,Mt=0,Tt=0,It=0}G!==null?(Lt=G.x,Bt=G.y,ae=G.z):(Lt=0,Bt=0,ae=0);let jt=bt.convert(W.format),At=bt.convert(W.type),se;W.isData3DTexture?(Pt.setTexture3D(W,0),se=A.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Pt.setTexture2DArray(W,0),se=A.TEXTURE_2D_ARRAY):(Pt.setTexture2D(W,0),se=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,W.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,W.unpackAlignment);let Yt=A.getParameter(A.UNPACK_ROW_LENGTH),Ve=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Ci=A.getParameter(A.UNPACK_SKIP_PIXELS),Ne=A.getParameter(A.UNPACK_SKIP_ROWS),rs=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,$t.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,$t.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Mt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Tt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,It);let re=v.isDataArrayTexture||v.isData3DTexture,Fe=W.isDataArrayTexture||W.isData3DTexture;if(v.isDepthTexture){let Ye=xt.get(v),we=xt.get(W),Re=xt.get(Ye.__renderTarget),eo=xt.get(we.__renderTarget);gt.bindFramebuffer(A.READ_FRAMEBUFFER,Re.__webglFramebuffer),gt.bindFramebuffer(A.DRAW_FRAMEBUFFER,eo.__webglFramebuffer);for(let ti=0;ti<ht;ti++)re&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,xt.get(v).__webglTexture,V,It+ti),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,xt.get(W).__webglTexture,Q,ae+ti)),A.blitFramebuffer(Mt,Tt,ot,ft,Lt,Bt,ot,ft,A.DEPTH_BUFFER_BIT,A.NEAREST);gt.bindFramebuffer(A.READ_FRAMEBUFFER,null),gt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||xt.has(v)){let Ye=xt.get(v),we=xt.get(W);gt.bindFramebuffer(A.READ_FRAMEBUFFER,id),gt.bindFramebuffer(A.DRAW_FRAMEBUFFER,sd);for(let Re=0;Re<ht;Re++)re?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ye.__webglTexture,V,It+Re):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ye.__webglTexture,V),Fe?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,we.__webglTexture,Q,ae+Re):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,we.__webglTexture,Q),V!==0?A.blitFramebuffer(Mt,Tt,ot,ft,Lt,Bt,ot,ft,A.COLOR_BUFFER_BIT,A.NEAREST):Fe?A.copyTexSubImage3D(se,Q,Lt,Bt,ae+Re,Mt,Tt,ot,ft):A.copyTexSubImage2D(se,Q,Lt,Bt,Mt,Tt,ot,ft);gt.bindFramebuffer(A.READ_FRAMEBUFFER,null),gt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Fe?v.isDataTexture||v.isData3DTexture?A.texSubImage3D(se,Q,Lt,Bt,ae,ot,ft,ht,jt,At,$t.data):W.isCompressedArrayTexture?A.compressedTexSubImage3D(se,Q,Lt,Bt,ae,ot,ft,ht,jt,$t.data):A.texSubImage3D(se,Q,Lt,Bt,ae,ot,ft,ht,jt,At,$t):v.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,Q,Lt,Bt,ot,ft,jt,At,$t.data):v.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,Q,Lt,Bt,$t.width,$t.height,jt,$t.data):A.texSubImage2D(A.TEXTURE_2D,Q,Lt,Bt,ot,ft,jt,At,$t);A.pixelStorei(A.UNPACK_ROW_LENGTH,Yt),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ve),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ci),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ne),A.pixelStorei(A.UNPACK_SKIP_IMAGES,rs),Q===0&&W.generateMipmaps&&A.generateMipmap(se),gt.unbindTexture()},this.initRenderTarget=function(v){xt.get(v).__webglFramebuffer===void 0&&Pt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Pt.setTextureCube(v,0):v.isData3DTexture?Pt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Pt.setTexture2DArray(v,0):Pt.setTexture2D(v,0),gt.unbindTexture()},this.resetState=function(){w=0,R=0,k=null,gt.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ft._getUnpackColorSpace()}};var Lh="assets/kaju-kathli-s-5MVNKNZX.webp";var Uh="assets/milk-burfi-s-BQEGZ5AQ.webp";var Gh="assets/almond-burfi-s-CZPGUDY5.webp";var Fh="assets/kova-ladoo-s-SKC656DP.webp";var Yh="assets/mysore-pak-s-HJ2SYO4O.webp";var zh="assets/pootarekulu-s-LBGL4ZFS.webp";var Kh="assets/kalakand-s-NT6UVYUR.webp";var Dh="assets/dry-fruit-bites-s-3APZXFNO.webp";var Hh="assets/fruit-bites-s-3BYBGGWN.webp";var qh="assets/rasmalai-s-4UW6ON43.webp";var xl="assets/gulab-jamun-s-5Q2YSLLD.webp";var Jh="assets/motichoor-ladoo-s-6237TY7M.webp";var Xh="assets/gift-tub-s-X6V7TNCM.webp";var M0={"Sweet %s":["boxes","assorted gift mithai namkeen",[["S-1","box",270,"about 280 g","Assorted sweets 280 g"],["S-2","box",349,"about 380 g","Assorted sweets 260 g, Mixture 50 g, Masala khaja 70 g"],["S-3","box",360,"about 365 g","Assorted sweets 365 g"],["S-4","box",410,"about 415 g","Assorted sweets 415 g"],["S-5","box",449,"about 440 g","Assorted sweets 360 g, Bikaneri mixture 60 g, Makhana 20 g"],["S-6","box",449,"","Assorted bites 10 pieces"],["S-7","box",549,"about 275 g","Assorted dry fruit sweets 275 g"],["S-8","box",559,"about 390 g","Assorted dry fruit sweets 250 g, Navratan mixture 70 g, Special dalmot 70 g"],["S-9","box",649,"about 725 g","Assorted sweets 525 g, Karela 50 g, Methipuri 50 g, Spicy mixture 50 g, Garlic mixture 50 g"],["S-10","box",689,"about 350 g","Assorted dry fruit sweets 350 g"],["S-11","box",699,"about 750 g","Assorted sweets 750 g"],["S-12","box",699,"about 430 g","Kaju katli 330 g, Karam kaju 50 g, Masala kaju 50 g"],["S-13","box",699,"","Assorted bites 15 pieces"],["S-14","box",719,"about 710 g","Assorted sweets 710 g"],["S-15","box",899,"about 550 g","Assorted dry fruit sweets 180 g, Assorted sweets 170 g, Spicy mixture 100 g, Karela 100 g"],["S-16","tray",1049,"about 480 g","Assorted sweets 200 g, Kaju 70 g, Badam 70 g, Kismis 70 g, Cranberry 70 g"],["S-17","box",1079,"about 550 g","Assorted dry fruit sweets 550 g"],["S-18","box",1099,"about 690 g","Assorted sweets 450 g, Apricot 120 g, Badam 120 g"],["S-19","box",1160,"about 640 g","Assorted dry fruit sweets 640 g"],["S-20","box",1175,"about 575 g","Assorted dry fruit sweets 575 g"],["S-21","box",1599,"about 750 g","Assorted dry fruit sweets 200 g, Assorted sweets 260 g, Badam 70 g, Alu mixture 100 g, Navratan mixture 120 g"]]],"Premium %s":["premium","assorted gift hamper mithai namkeen",[["MDF-1","box",899,"about 575 g","Assorted sweets 200 g, Assorted dry fruit sweets 175 g, Spicy mixture 100 g, Special dalmot 100 g"],["MDF-2","box",949,"about 820 g","Assorted sweets 450 g, Bikaneri mixture 70 g, Methipuri 100 g, Spicy mixture 100 g, Green peas 100 g"],["MDF-3","box",999,"about 265 g","Assorted dry fruit sweets 170 g, Makhana 25 g, Masala kaju 70 g"],["MDF-4","box",999,"about 610 g","Assorted sweets 330 g, Bikaneri mixture 50 g, Green peas 80 g, Bhakarwadi 80 g, Kaju pakodi 70 g"],["MDF-5","box",1099,"about 610 g","Assorted sweets 410 g, Spicy mixture 70 g, Alu mixture 50 g, Makhana 15 g, Green peas 70 g"],["MDF-6","box",1249,"about 380 g","Assorted bites 8 pieces, Roasted navratan 100 g, Alu mixture 70 g"],["MDF-7","tray",1299,"about 440 g","Assorted dry fruit sweets 270 g, Roasted navratan 70 g, Masala khaja 100 g"],["MDF-8","box",1349,"about 500 g","Assorted dry fruit sweets 350 g, Masala kaju 90 g, Bikaneri mixture 60 g"],["MDF-9","box",1399,"about 910 g","Assorted dry fruit sweets 270 g, Methipuri 120 g, Bhakarwadi 90 g, Kaju pakodi 80 g, Masala khaja 90 g, Spicy mixture 80 g, Kaju 80 g, Kismis 100 g"],["MDF-10","box",1499,"about 900 g","Assorted sweets 105 g, Assorted dry fruit sweets 90 g, Kaju 65 g, Badam 70 g, Cranberry 70 g, Salted pista 50 g, Masala mathri 200 g, Karela 150 g, Makhana 30 g, Alu mixture 70 g"],["MDF-11","box",1499,"about 600 g","Assorted dry fruit sweets 265 g, Masala kaju 100 g, Bikaneri mixture 50 g, Spicy mixture 90 g, Cranberry 100 g"],["MDF-12","box",1699,"about 1.1 kg","Assorted sweets 150 g, Assorted dry fruit sweets 125 g, Karela 190 g, Garlic mixture 130 g, Alu mixture 120 g, Special dalmot 150 g, Cranberry 70 g, Apricot 70 g, Kaju 60 g, Badam 70 g"],["MDF-13","box",1999,"about 730 g","Assorted bites 8 pieces, Assorted dry fruit sweets 180 g, Alu mixture 40 g, Roasted navratan 50 g, Masala kaju 80 g, Badam 180 g"],["MDF-14","tray",2099,"about 680 g","Assorted dry fruit sweets 350 g, Badam 180 g, Masala kaju 150 g"],["MDF-15","box",2099,"about 1.25 kg","Assorted sweets 240 g, Assorted dry fruit sweets 115 g, Masala mathri 250 g, Kaju pakodi 120 g, Bikaneri mixture 80 g, Roasted navratan 200 g, Cranberry 70 g, Salted pista 50 g, Kaju 60 g, Badam 70 g"],["MDF-16","box",2199,"about 580 g","Assorted dry fruit sweets 360 g, Roasted navratan 70 g, Masala kaju 150 g"],["MDF-17","tray",2499,"about 550 g","Assorted dry fruit sweets 320 g, Roasted navratan 80 g, Masala kaju 150 g"]]],"Dry fruit %s":["dryfruit","gift hamper nuts",[["DF-1","box",255,"about 150 g","Kaju 50 g, Badam 50 g, Kismis 50 g"],["DF-2","box",265,"about 160 g","Kaju 40 g, Badam 40 g, Kismis 40 g, Apricot 40 g"],["DF-3","box",275,"about 160 g","Kaju 40 g, Badam 40 g, Kismis 40 g, Cranberry 40 g"],["DF-4","box",449,"about 275 g","Kaju 65 g, Badam 70 g, Kismis 70 g, Dried mango 70 g"],["DF-5","box",449,"about 240 g","Kaju 40 g, Badam 40 g, Kismis 40 g, Apricot 40 g, Dried mango 40 g, Cranberry 40 g"],["DF-6","box",499,"about 240 g","Kaju 40 g, Badam 40 g, Kismis 40 g, Walnut 40 g, Dried mango 40 g, Cranberry 40 g"],["DF-7","box",549,"about 285 g","Kaju 70 g, Badam 70 g, Kismis 75 g, Cranberry 70 g"],["DF-8","box",549,"about 240 g","Kaju 40 g, Badam 40 g, Pista 40 g, Kismis 40 g, Walnut 40 g, Cranberry 40 g"],["DF-9","box",599,"about 280 g","Kaju 70 g, Badam 70 g, Pista 60 g, Kismis 80 g"],["DF-10","tray",649,"about 280 g","Kaju 70 g, Badam 70 g, Pista 60 g, Kismis 80 g"],["DF-11","box",729,"about 400 g","Kaju 70 g, Badam 70 g, Cranberry 70 g, Kismis 70 g, Apricot 70 g, Walnut 50 g"],["DF-12","box",749,"about 420 g","Kaju 70 g, Badam 70 g, Kismis 70 g, Cranberry 70 g, Dried kiwi 70 g, Pista 70 g"],["DF-13","box",749,"about 280 g","Kaju 70 g, Badam 70 g, Kismis 70 g, Cranberry 70 g"],["DF-14","box",799,"about 300 g","Kaju 100 g, Badam 100 g, Kismis 100 g"],["DF-15","tray",820,"about 380 g","Kaju 60 g, Badam 60 g, Kismis 150 g, Cranberry 60 g, Walnut 50 g"],["DF-16","tray",849,"about 260 g","Kaju 50 g, Badam 50 g, Kismis 70 g, Cranberry 40 g, Walnut 40 g"],["DF-17","tray",849,"about 400 g","Kaju 70 g, Badam 70 g, Kismis 80 g, Cranberry 70 g, Walnut 40 g, Dried kiwi 70 g"],["DF-18","tray",930,"about 380 g","Kaju 100 g, Badam 100 g, Kismis 100 g, Cranberry 80 g"],["DF-19","box",980,"about 370 g","Kaju 100 g, Badam 100 g, Walnut 70 g, Cranberry 100 g"],["DF-20","box",999,"about 400 g","Kaju 70 g, Badam 70 g, Kismis 70 g, Walnut 50 g, Dried kiwi 70 g, Apricot 70 g"],["DF-21","tray",999,"about 380 g","Kaju 60 g, Badam 60 g, Kismis 150 g, Cranberry 60 g, Walnut 50 g"],["DF-22","tray",1049,"about 250 g","Kaju 45 g, Badam 45 g, Kismis 50 g, Cranberry 50 g, Apricot 60 g"],["DF-23","tray",1069,"about 340 g","Kaju 60 g, Badam 60 g, Pista 50 g, Kismis 60 g, Walnut 50 g, Cranberry 60 g"],["DF-24","box",1099,"about 300 g","Kaju 100 g, Badam 100 g, Kismis 100 g"],["DF-25","box",1149,"about 380 g","Kaju 100 g, Badam 100 g, Walnut 80 g, Cranberry 100 g"],["DF-26","box",1179,"about 330 g","Kaju 70 g, Badam 70 g, Kismis 80 g, Cranberry 80 g, Walnut 30 g"],["DF-27","tray",1299,"about 310 g","Kaju 50 g, Badam 50 g, Kismis 100 g, Cranberry 50 g, Apricot 60 g"],["DF-28","tray",1299,"about 400 g","Kaju 115 g, Badam 50 g, Kismis 90 g, Cranberry 100 g, Pista 50 g"],["DF-29","box",1399,"about 350 g","Kaju 100 g, Badam 100 g, Pista 80 g, Walnut 70 g"],["DF-30","box",1399,"about 610 g","Kaju 100 g, Badam 100 g, Kismis 120 g, Apricot 120 g, Dried kiwi 100 g, Walnut 70 g"],["DF-31","tray",1549,"about 370 g","Kaju 70 g, Badam 70 g, Kismis 100 g, Cranberry 70 g, Walnut 60 g"],["DF-32","tray",1649,"about 450 g","Kaju 100 g, Badam 100 g, Kismis 100 g, Cranberry 100 g, Walnut 50 g"],["DF-33","box",1699,"about 570 g","Kaju 100 g, Badam 100 g, Kismis 100 g, Pista 100 g, Apricot 100 g, Walnut 70 g"],["DF-34","tray",1699,"about 470 g","Kaju 100 g, Badam 100 g, Kismis 100 g, Cranberry 100 g, Walnut 70 g"],["DF-35","tray",1949,"about 540 g","Kaju 100 g, Badam 100 g, Kismis 100 g, Cranberry 100 g, Walnut 70 g, Pista 70 g"],["DF-36","tray",1999,"about 760 g","Kaju 150 g, Badam 150 g, Kismis 150 g, Pista 100 g, Apricot 130 g, Walnut 80 g"],["DF-37","tray",2299,"about 550 g","Kaju 100 g, Badam 100 g, Pista 100 g, Apricot 150 g, Walnut 100 g"],["DF-38","tray",2999,"about 1.05 kg","Kaju 170 g, Badam 210 g, Kismis 230 g, Cranberry 200 g, Walnut 240 g"]]]},Bh={kaju:"cashew",badam:"almond",kismis:"kishmish raisin",pista:"pistachio",walnut:"akhrot",makhana:"fox nuts"},jh=Object.entries(M0).flatMap(([i,[t,e,n]])=>n.map(([s,r,a,o,c])=>({id:s.toLowerCase(),cat:t,name:`${i.replace("%s",r)} ${s}`,price:a,per:r,weight:o,line:c.replace(/(\d) /g,"$1\xA0"),photo:`img/${s.toLowerCase()}.webp`,focus:"50% 50%",also:[s.replace("-",""),e,...Object.keys(Bh).filter(l=>c.toLowerCase().includes(l)).map(l=>Bh[l])].join(" ")}))),Qh=[["Chocolate towers","Towers of chocolate bars and a chocolate guitar, finished with flowers and a teddy."],["Net-wrapped baskets","Woven baskets wrapped in yellow, lilac and purple net, each with a flower on top."],["Tall gift baskets","Tall woven baskets in pale pink net with flowers and pearls."],["Pink gift baskets","Woven baskets in bright pink net with flowers and strings of pearls."]].map(([i,t],e)=>({id:`hamper-${e+1}`,cat:"hampers",name:i,line:t,ask:!0,also:"gift hamper basket chocolate festival",photo:`img/hamper-${e+1}.webp`,focus:"50% 60%"}));var E0=[{id:"250",label:"250 g",times:1},{id:"500",label:"500 g",times:2},{id:"1000",label:"1 kg",times:4}],ke=[{id:"laddu",model:"laddu",stage:!0,name:"Motichoor ladoo",also:"boondi",word:"Ladoo",price:140,photo:Jh,focus:"50% 70%",line:"Hundreds of tiny fried pearls, soaked in syrup and pressed together while warm.",bg:"#5A0F1E",ink:"#FFEFC9",pop:"#FFC72C"},{id:"katli",model:"katli",stage:!0,order:4,name:"Kaju katli",also:"cashew burfi",word:"Kaju katli",price:320,packs:["250","500"],photo:Lh,focus:"50% 78%",line:"Pure ground cashews, sugar and delicate edible silver leaf.",bg:"#5A0F1E",ink:"#FFEFC9",pop:"#FFC72C"},{id:"jamun",model:"jamun",stage:!0,order:3,name:"Gulab jamun",word:"Gulab jamun",price:130,photo:xl,focus:"50% 88%",line:"Milk dumplings fried to a deep brown, then left to drink up the syrup.",bg:"#5A0F1E",ink:"#FFEFC9",pop:"#FFC72C"},{id:"mysore",model:"mysore",stage:!0,order:5,name:"Mysore pak",also:"besan",word:"Mysore pak",price:160,photo:Yh,focus:"50% 92%",line:"Gram flour, sugar and a frankly unreasonable amount of ghee.",bg:"#5A0F1E",ink:"#FFEFC9",pop:"#FFC72C"},{id:"assorted",name:"Assorted sweets",also:"mix mithai box",price:180,photo:"img/assorted-500g.webp",photos:{250:"img/assorted-250g.webp",500:"img/assorted-500g.webp",1e3:"img/assorted-1kg.webp"},focus:"56% 50%",line:"A mix of our everyday sweets, packed in a keepsake tub."},{id:"dry-sweets",name:"Dry fruit sweets",also:"mix mithai box kaju badam pista cashew almond",price:420,photo:"img/dry-1kg.webp",photos:{250:"img/dry-250g.webp",500:"img/dry-500g.webp",1e3:"img/dry-1kg.webp"},focus:"78% 50%",line:"An assortment of our dry fruit sweets in a printed box."},{id:"kalakand",name:"Kalakand",also:"milk cake badam pista",price:155,photo:Kh,focus:"50% 88%",line:"Grainy milk cake with saffron, almonds and pistachio."},{id:"milk-burfi",name:"Milk burfi",also:"khoya pista",price:160,photo:Uh,focus:"50% 88%",line:"Two-tone milk burfi, lightly caramelised and topped with pistachio."},{id:"almond-burfi",name:"Almond burfi",also:"badam",price:180,photo:Gh,focus:"50% 88%",line:"Roasted milk fudge studded with sliced almonds."},{id:"kova-ladoo",name:"Kova ladoo",also:"khoya khoa",price:150,photo:Fh,focus:"50% 92%",line:"Smooth, creamy ladoos made from milk solids."},{id:"dry-fruit-bites",name:"Dry fruit bites",also:"nuts badam kaju pista chikki",price:245,photo:Dh,focus:"50% 80%",line:"Crunchy jaggery bites packed with almonds, pistachios and cashews."},{id:"gift-tub",name:"Heritage gift tub",also:"box hamper assorted festival",price:399,per:"tub",photo:Xh,focus:"85% 60%",line:"Six different sweets in a keepsake tub with a temple on the lid."},{id:"fruit-bites",name:"Assorted fruit bites",price:450,per:"box",photo:Hh,focus:"50% 80%",line:"Wrapped orange, banana, coconut and rose bites. Box of 20."},{id:"pootarekulu",name:"Pootarekulu",also:"putharekulu jaggery",price:240,per:"pack",photo:zh,focus:"50% 62%",line:"Paper-thin rice sheets rolled with bellam and ghee. Pack of 6."},{id:"rasmalai",name:"Rasmalai",also:"paneer kesar",price:180,per:"cup",photo:qh,focus:"50% 92%",line:"Soft chenna discs in chilled saffron milk, sealed in a cup."},...jh,...Qh],Ta=[{id:"sweets",name:"Sweets",photo:xl,focus:"50% 88%",note:"Kaju katli, assorted and dry fruit sweets are at 2026 catalogue prices. The rest are sample prices for now."},{id:"boxes",name:"Sweet boxes",model:"boxes",word:"Sweet boxes",line:"Assorted sweets, burfi and namkeen in printed boxes, ready to gift.",photo:"img/s-14.webp",focus:"46% 50%",note:"Ready to gift. 2026 catalogue prices, box included."},{id:"premium",name:"Premium boxes",model:"premium",word:"Premium boxes",line:"Sweets, namkeen and dry fruit, packed in our finest keepsake boxes.",photo:"img/mdf-11.webp",focus:"56% 50%",note:"Sweets and namkeen in our finest boxes. 2026 catalogue prices, box included."},{id:"dryfruit",name:"Dry fruit boxes",model:"dryfruit",word:"Dry fruits",line:"Cashews, almonds, walnuts and raisins in decorated boxes and trays.",photo:"img/df-35.webp",focus:"50% 50%",note:"2026 catalogue prices, box or tray included."},{id:"hampers",name:"Gift hampers",model:"hampers",word:"Gift hampers",line:"Baskets and chocolate towers, dressed with net, flowers and ribbon.",photo:"img/hamper-4.webp",focus:"50% 60%",note:"Message us for sizes and prices."}],Ra=i=>i.cat||"sweets",$h=["laddu","katli","jamun","mysore"],yi=i=>i.per?[{id:"pc",label:`1 ${i.per}${i.weight?", "+i.weight:""}`,times:1}]:E0.filter(t=>!i.packs||i.packs.includes(t.id)),We={address:["Main Road, Lashkar Bazaar","Just opposite the petrol pump, NH 202","Hanamkonda, Telangana 506001"],hours:"",phone:"072078 75526",dial:"+917207875526",whatsapp:"917207875526",second:{address:["Vasavi Colony, Kothawada","Beside Reliance Smart","Pochammaidan, Warangal"],phone:"077804 86695",dial:"+917780486695"},email:"support@swagathsweets.com",instagram:"swagath_sweets",facebook:"swagathsweethouse"};var Za="assets/cut-laddu-XUNYQEUO.webp";var ka="assets/cut-jamun-2O3IAAVZ.webp";var Wa="assets/cut-katli-2SPNVR66.webp";var Va="assets/cut-mysore-ANAI5K34.webp";var tu="data:image/webp;base64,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";var eu="data:image/webp;base64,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";var nu="swagath-cart",V0=()=>{try{return JSON.parse(localStorage.getItem(nu))||{}}catch{return{}}},Ns=V0(),iu=[],qe=i=>"\u20B9"+i.toLocaleString("en-IN"),Ps=(i,t)=>i.price*t.times;function Qn(){let i=Object.entries(Ns).map(([t,e])=>{let[n,s]=t.split(":"),r=ke.find(o=>o.id===n),a=r&&yi(r).find(o=>o.id===s);return r&&a&&{key:t,qty:e,p:r,pack:a,sum:Ps(r,a)*e}}).filter(Boolean);return{list:i,count:i.reduce((t,e)=>t+e.qty,0),total:i.reduce((t,e)=>t+e.sum,0)}}function yl(i,t){let e=Math.min(20,(Ns[i]||0)+t);e<=0?delete Ns[i]:Ns[i]=e;try{localStorage.setItem(nu,JSON.stringify(Ns))}catch{}iu.forEach(n=>n(i,t))}var su=i=>iu.push(i),vl="swagath-bill",Qi=null;try{Qi=localStorage.getItem(vl)}catch{}function Sl(){if(!/^\d{12}$/.test(Qi||"")){let i=new Date,t=e=>String(e%100).padStart(2,"0");Qi=t(i.getDate())+t(i.getMonth()+1)+t(i.getFullYear())+String(crypto.getRandomValues(new Uint32Array(1))[0]%1e6).padStart(6,"0");try{localStorage.setItem(vl,Qi)}catch{}}return Qi}function ru(){Qi=null;try{localStorage.removeItem(vl)}catch{}}var N0="212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 311141 411131 211412 211214 211232".split(" ");function au(i){let t=[105,...i.match(/../g).map(Number)];t.push(t.reduce((r,a,o)=>r+a*(o||1))%103);let e=t.map(r=>N0[r]).join("")+"2331112",n=0,s="";return[...e].forEach((r,a)=>{a%2===0&&(s+=`M${n} 0h${r}v10h-${r}z`),n+=+r}),`<svg class="bars" viewBox="0 0 ${n} 10" preserveAspectRatio="none" shape-rendering="crispEdges" aria-hidden="true"><path d="${s}"/></svg>`}var ou="swagath-favourites",Zn;try{Zn=JSON.parse(localStorage.getItem(ou))}catch{}Array.isArray(Zn)||(Zn=[]);var lu=[],bl=()=>Zn,Os=i=>Zn.includes(i);function cu(i){Zn=Os(i)?Zn.filter(t=>t!==i):[i,...Zn];try{localStorage.setItem(ou,JSON.stringify(Zn))}catch{}lu.forEach(t=>t())}var hu=i=>lu.push(i);var P0=[[/\bladd?[ou]+\b|\bladd?oos?\b/g,"ladoo"],[/\bb[au]rf(i|ee|y)\b/g,"burfi"],[/\bkath?l[iy]\b/g,"katli"],[/\bka+ju\b/g,"kaju"],[/\bjam(oo|u)n\b/g,"jamun"],[/\bpa+k\b/g,"pak"],[/\bras ?mala+i\b/g,"rasmalai"]],Cl=i=>P0.reduce((t,[e,n])=>t.replace(e,n),i.toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim()),uu=ke.map(i=>({p:i,name:Cl(i.name),all:Cl([i.name,i.also||"",i.line].join(" "))}));function _l(i){let t=Cl(i).split(" ").filter(Boolean);if(!t.length)return ke;let e=(s,r)=>(" "+s).includes(" "+r);if(/\d/.test(i)){let s=uu.filter(r=>` ${r.all} `.includes(` ${t.join(" ")} `));if(s.length)return s.map(r=>r.p)}let n=s=>(" "+s.name+" ").includes(` ${t.join(" ")} `);return uu.filter(s=>t.every(r=>e(s.all,r))).sort((s,r)=>n(r)-n(s)||t.every(a=>e(r.name,a))-t.every(a=>e(s.name,a))).map(s=>s.p)}var du={laddu:{x:690.46,y:367.82,w:599.08,h:474.27,cx:990,cy:700.03,e:.281,gw:128,gh:101,foot:838,hw:131.6,z:"gICBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgICAgICAgH9/f39/fn5+fX19fXx8fHt7e3p6enp6enp5eXl6ent7e3x8fHx8fHt8fHx8fH19fX1+fn5+f39/f39/gICAgICBgYGBgYKCgoKDg4ODhISEhIWFhYWFhYaGhoaGhoaHh4eHgIGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgICAgICAgH9/f39/fn5+fX19fHx8fHt7e3p6enp6enp5eXp6e3x8fHx8fHx8fHt7fHx8fH19fX1+fn5+f39/f39/gICAgICBgYGBgYKCgoKDg4ODhISEhIWFhYWFhYaGhoaGhoaHh4eHgIGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgICAgICAgH9/f39+fn5+fX19fHx8e3t7e3p6enp6enp6ent8fX1+fn5+fn19fHx8fHx8fHx9fX1+fn5+f39/f39/gICAgICBgYGBgYKCgoKDg4ODhISEhIWFhYWFhYaGhoaGhoaHh4eHgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgICAgICAgH9/f39+fn5+fX19fHx8e3t7enp6enp6enp7fH1+f39/gICAf39/fn18fHx8fHx9fX1+fn5+f39/f39/gICAgICBgYGBgYKCgoKDg4ODhISEhIWFhYWFhYaGhoaGhoaHh4eHgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGAgICAgICAf39/f39+fn5+fX19fHx8e3t7enp6eXl6ent9fn+AgIGBgYGBgYGAgH9+fXx8fHx9fX1+fn5+f39/f39/gICAgICBgYGBgYKCgoKDg4ODhISEhIWFhYWFhYaGhoaGhoaGh4eHgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGAgICAgICAf39/f35+fn59fX18fHx7e3t6enp5eXp7fH1+f4CBgoKCg4ODgoKCgYB/fn18fHx9fX1+fn5+f39/f39/gICAgICBgYGBgYKCgoKDg4ODhISEhIWFhYWFhYaGhoaGhoaGhoeHgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYCAgICAgIB/f39/f35+fn59fX18fHx7e3p6enl5ent8fX+AgYKCg4OEhISEhIODgoKBgH9+fX19fX1+fn5+fn9/f39/gICAgICAgYGBgYKCgoKDg4ODhISEhISFhYWFhYWGhoaGhoaGhoaGgYGBgYGBgYGBgYGBgYGBgYGBgYGBgICAgICAgIB/f39/f35+fn19fX18fHt7e3p6eXl6e3x+f4CBgoOEhISFhYWFhYWEhIOCgYB/fn19fX5+fn5+fn9/f39/f4CAgICAgYGBgYKCgoKDg4ODhISEhISFhYWFhYWGhoaGhoaGhoaGgYGBgYGBgYGBgYGBgYGBgYGBgYCAgICAgICAgH9/f39/fn5+fn19fXx8fHt7e3p6eXp7fH5/gIKCg4SFhYWGhoaGhoaFhYSDg4GAf359fX5+fn5+fn9/f39/f4CAgICAgYGBgYKCgoKDg4ODhISEhISFhYWFhYWGhoaGhoaGhoaGgYGBgYGBgYGBgYGBgYGBgYGBgICAgICAgICAf39/f39/fn5+fX19fXx8fHt7enp6ent8fn+AgoODhIWGhoaHh4eHh4aGhoWEhIOCgH9+fn5+fn5+fn9/f39/f4CAgICAgYGBgYKCgoKDg4ODg4SEhISFhYWFhYWGhoaGhoaGhoaGgYGBgYGBgYGBgYGBgYGBgYCAgICAgICAgIB/f39/f39+fn5+fX19fHx8e3t7enp6enx9f4CCg4SEhYaGh4eHiIiIh4eHhoaFhISDgoB/fn5+fn5+fn5/f39/f3+AgICAgYGBgYKCgoKDg4ODg4SEhISFhYWFhYWGhoaGhoaGhoaGgYGBgYGBgYGBgYGBgYGBgICAgICAgICAgH9/f39/f35+fn59fX19fHx8e3t7enp6e31/gIGDhISFhoeHiIiIiIiIiIiIh4eGhYSEg4GAf35+fn5+fn5/f39/f3+AgICAgIGBgYGCgoKDg4ODg4SEhISEhYWFhYWFhoaGhoaGhoaGgYGBgYGBgYGBgYGBgYGAgICAgICAgIB/f39/f39/fn5+fn19fX18fHx8e3t7enp7fX6AgYKDhIWGh4eIiImJiYmJiYmIiIeHhoWEg4KBf39+fn5+fn5+f39/f39/gICAgIGBgYGCgoKCg4ODg4SEhISEhYWFhYWFhoaGhoaGhoaGgYGBgYGBgYGBgYGBgYCAgICAgICAgIB/f39/f39+fn5+fn19fX18fHx8e3t7ent8fn+BgoOEhYaHh4iIiYmJiYmJiYmJiIiHh4aFhIOCgH9+fn5+fn5+fn9/f39/gICAgIGBgYGCgoKCg4ODg4SEhISEhYWFhYWFhoaGhoaGhoaGgYGBgYGBgYGBgYGBgICAgICAgICAgH9/f39/f35+fn59fX19fXx8fHx8e3t7e3t9foCBg4SFhoaHiIiJiYmKioqKiomJiYiIh4aFhIOCgX9+fn5+fn5+fn5/f39/f4CAgICBgYGCgoKCg4ODg4OEhISEhYWFhYWFhYaGhoaGhoaGgYGBgYGBgYGBgYGAgICAgICAgICAf39/f39/fn5+fn19fX19fHx8fHx7e3t7e3x+f4GCg4SFhoeHiImJiYqKioqKioqJiYmIh4eGhYSDgYB/fn5+fn5+fn5+f39/f4CAgICBgYGCgoKCg4ODg4OEhISEhIWFhYWFhYWGhoaGhoaGgYGBgYGBgYGBgYCAgICAgICAgIB/f39/f39+fn5+fX19fX18fHx8fHx7e3t7fH1+f4GCg4WGhoeIiImJioqKioqKioqKiYmIiIeGhYSDgoB/fn5+fn5+fn5+fn9/f3+AgICBgYGBgoKCg4ODg4OEhISEhIWFhYWFhYWFhoaGhYWFgYGBgYGBgYGBgICAgICAgICAgH9/f39/f35+fn59fX19fXx8fHx8e3t7e3t7fH1+gIGDhIWGhoeIiYmKioqKi4uKioqKiYmIiIeGhoSDgoF/fn59fX19fX5+fn5/f3+AgICBgYGBgoKCgoODg4OEhISEhIWFhYWFhYWFhYWFhYWFgYGBgYGBgYGAgICAgICAgICAf39/f39/fn5+fn19fX18fHx8fHt7e3t7e3t7fH1/gIGDhIWGhoeIiYmJioqKi4uLioqKiomIiIeHhoWEgoGAfn59fX19fX1+fn5/f3+AgICAgYGBgoKCgoODg4OEhISEhISFhYWFhYWFhYWFhYWFgYGBgYGBgYGAgICAgICAgIB/f39/f39+fn5+fX19fXx8fHx7e3t7e3t7e3t7fH1/gIGDhIWGhoeIiYmJioqKioqKioqKiYmIiIeHhoWEgoGAfn19fHx8fH19fn5+f39/gICAgYGBgoKCgoODg4ODhISEhISFhYWFhYWFhYWFhYWFgYGBgYGBgYCAgICAgICAgH9/f39/f35+fn59fX19fHx8fHt7e3t7e3t7e3t7fH1+gIGChIWGhoeIiImJiYqKioqKioqJiYmIiIeGhYSDgoF/fn18e3t7fHx9fX5+fn9/gICAgYGBgoKCgoODg4ODhISEhISFhYWFhYWFhYWFhYWFgYGBgYGBgICAgICAgICAgH9/f39/fn5+fn19fXx8fHx7e3t7enp6enp6enp7e31+gIGCg4SFhoeIiImJiYmKioqKioqJiYiIh4eGhYSDgoF/fnx7enp7e3x8fX1+fn9/gICAgYGBgoKCgoODg4ODhISEhISEhYWFhYWFhYWFhYWFgYGBgYGAgICAgICAgICAf39/f39+fn5+fX19fHx8e3t7e3p6enp6enp6enp6e3x9f4GCg4SFhoeHiIiJiYmJiYmJiYmJiYiIh4aGhYSDgYB/fXx6eXl6e3t8fX1+fn9/f4CAgYGBgoKCgoODg4ODhISEhISEhIWFhYWFhYWFhYWFgYGBgYGAgICAgICAgIB/f39/f35+fn59fX18fHx7e3t6enp6eXl5eXl5eXl6ent9foCBgoSEhYaHh4iIiImJiYmJiYmJiIiHh4aFhIOCgX9+fXt6eXl6ent8fH19fn5/f4CAgYGBgoKCgoODg4ODhISEhISEhIWFhYWFhYWFhYWFgYGBgYCAgICAgICAgH9/f39/fn5+fn19fXx8fHt7enp6eXl5eXl5eXl5eXl5eXt8fn+AgoOEhYWGh4eIiIiIiImJiYiIiIeHhoWEhIOBgH99fHp6eXl6ent7fH19fn5/f4CAgYGBgoKCgoODg4ODhISEhISEhISFhYWFhYWFhYWFgIGAgICAgICAgICAgH9/f39/fn5+fX19fHx8e3t6enl5eXl4eHh4eHh4eHh4eXp8fX6AgYKDhIWFhoaHh4eIiIiIiIiIh4eGhoWEg4KBf358e3p6enp6ent7fHx9fn5/f4CAgYGBgoKCgoODg4ODg4SEhISEhISEhYWFhYWFhYWFgICAgICAgICAgICAf39/f39+fn59fX18fHx7e3p6eXl4eHh4eHd3d3h4eHh5ent8fX6AgYKCg4SEhYWGhoeHh4eHh4eHhoaFhYSDgoGAfn18e3p7e3t8fHx8fHx9fn5/f4CAgYGBgoKCgoODg4ODg4SEhISEhISEhISFhYWFhYWFgICAgICAgICAgIB/f39/f35+fn59fXx8fHt7enp5eXh4d3d3d3d3d3h4eXl6e3x9fn+AgYKCg4OEhIWFhYaGhoaGhoaGhYWFhIOCgYB+fXx8fHx8fX19fn19fX19fn5/f4CAgYGBgoKCgoKDg4ODg4SEhISEhISEhISEhISEhIWFgICAgICAgICAgIB/f39/f35+fn19fXx8e3t6enl4eHd3d3d3d3d3eHh5ent8fX5/gICBgoKDg4ODg4SEhYWFhYWFhYWFhISDg4KBgH9+fX19fX1+f39/f39/fn59fn5/f4CAgYGBgoKCgoKDg4ODg4SEhISEhISEhISEhISEhISEgICAgICAgICAgIB/f39/fn5+fn19fHx7e3p6eXh4d3d3d3d3d3d4eXp7fH1+f4CBgoKDg4SEhISEg4ODhISEhISEhISEhIOCgYB/f35+fn5+f3+AgYGBgYGBgH9/fn9/gICAgYGBgoKCgoKDg4ODg4OEhISEhISEhISEhISEhISEgICAgICAgICAgH9/f39/fn5+fX19fHx7enp5eHh3d3d3d3d3d3h5ent9fn+AgYKDg4SFhYWFhYWEhISDg4ODg4ODg4ODg4KBgH9/fn5/f3+AgYGCgoODg4ODgoGAf39/gICAgYGBgoKCgoKDg4ODg4OEhISEhISEhISEhISEhISEgICAgICAgICAgH9/f39/fn5+fX18fHt7enl5eHh3d3d3d3d3eHl7fH1/gIGCg4SEhYaGh4eHhoaGhYSEg4KCgoKCgoKCgYCAf35+f3+AgYGCg4OEhIWFhYWEhIOCgYCAgICBgYGBgoKCgoKDg4ODg4ODhISEhISEhISEhISEhISEgICAgICAgICAf39/f39+fn59fX18fHt7enl4eHh3d3d3d3h4ent9fn+BgoOEhYWGh4iIiIiIiIeHhoWEg4KCgYGBgYGAgH9/fn5/gICBgoOEhYWGhoaGhoaGhYWEg4KBgICBgYGBgoKCgoKDg4ODg4ODg4SEhISEhISEhISEhISEgICAgICAgICAf39/f39+fn59fX18fHt6enl4eHh3d3d3eHl6e31+gIGDhIWGhoeIiImJiYmJiYmIh4aFhIOCgYGAgH9/f35+fn5/gYKDhIWGhoeHiIiIiIiHh4aGhYSCgYGBgYGBgoKCgoKDg4ODg4ODg4ODhISEhISEhISEhISEgICAgICAgIB/f39/f35+fn59fXx8e3t6eXl4eHh4eHh4eXp8fX+AgoOEhoaHiImJioqLi4uLioqJiYiHhYSDgYCAf35+fX19fn+BgoOFhoeHiIiJiYmJiYmJiIiHhoWEg4KBgYGCgoKCgoKDg4ODg4ODg4ODg4OEhISEhISEhISEgICAgICAgIB/f39/f35+fn59fXx8e3t6eXl4eHh4eHl5e3x+f4GChIWGh4iJiYqLi4uMjIyMi4uLiomIhoWDgoF/fn19fHx9f4CCg4WGh4iIiYmKioqKioqKiYmIiIeGhYOCgoKCgoKCgoKDg4ODg4ODg4ODg4ODg4OEhISEhISEgICAgICAgH9/f39/f35+fn19fXx8e3t6eXl5eHh5eXp7fH5/gYOEhYaIiImKi4uMjIyMjY2NjIyLi4qJh4aEg4F/fn18fH1+gIGDhYaHiImKioqLi4uLi4uLioqJiYiHhoWDgoKCgoKCgoKCg4ODg4ODg4ODg4ODg4ODg4ODhISEgICAgICAgH9/f39/fn5+fn19fXx8e3t6eXl5eXl5ent8fn+Bg4SGh4iJioqLjIyNjY2NjY2NjY2Mi4uKiIeFhIKAf318fH5/gYOEhoeIiYqLi4uMjIyMjIyMi4uKiomIh4aFg4OCgoKCgoKCg4ODg4ODg4ODg4ODg4ODg4ODg4ODgICAgICAgH9/f39/fn5+fn19fXx8e3t6enl5eXl6e3x9f4GChIWHiImKi4uMjY2Njo6Ojo6Ojo2NjIyLiYiGhYOBgH59fn+BgoSGh4iJiouMjIyNjY2NjY2NjIyLi4qJiIeGhYOCgoKCgoKCgoKDg4ODg4ODg4ODg4ODg4ODg4ODgICAgICAf39/f39/fn5+fn19fXx8e3t6enp5enp7fH1/gIKEhYeIiYqLjIyNjY6Ojo+Pj4+Pj46OjYyMiomIhoWDgYB/f4CChIWHiImKi4yMjY2Njo6Ojo6NjYyMjIuKiYiHhoSDgoKCgoKCgoKCgoKCg4ODg4ODg4ODg4ODg4ODgICAgICAf39/f39/fn5+fn19fXx8fHt7enp6ent8fX6AgoOFhoiJiouMjI2Ojo6Pj4+QkJCPj4+Ojo2Mi4qJiIaEg4GAgYKEhYeIiYqLjI2NjY6Ojo6Ojo6OjY2NjIyLiomIh4WEg4KCgoKCgoKCgoKCgoKCgoODg4ODg4ODg4ODgICAgIB/f39/f39+fn5+fn19fXx8fHt7enp6ent8fn+Bg4SGh4mKi4uMjY6Oj4+PkJCQkJCQkI+Pjo6NjIuKiYeGhIOCgoOFhoiJiouMjI2Njo6Ojo+Pj46Ojo6NjYyLioqJh4aFg4KCgoKCgoKCgoKCgoKCgoKCgoKCg4ODg4ODgICAgH9/f39/f39+fn5+fX19fXx8fHt7e3t7e3x9f4CChIWHiImKi4yNjo6Pj5CQkJCQkJCQkJCPj46OjYyLioiHhYSDg4WGh4mKi4uMjY6Ojo+Pj4+Pj4+Pjo6OjY2Mi4qJiIeGhIOCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgICAgH9/f39/f39+fn5+fX19fXx8fHx7e3t7e3x+f4GDhIaHiYqLjI2Njo+Pj5CQkJGRkZGRkJCQj4+OjYyLiomIh4WEhYaHiImKi4yNjY6Oj4+Pj4+Pj4+Pj46OjY2Mi4uKiYiGhYOCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgICAf39/f39/f35+fn5+fX19fXx8fHx8e3t8fH1+gIKDhYeIiYqLjI2Ojo+PkJCQkZGRkZGRkZCQkI+Ojo2Mi4qJiIaFhoeIiYqLjIyNjY6Oj4+Pj4+Pj4+Pj46Ojo2MjIuKiYiHhYSDgoKCgoKCgYGBgYGCgoKCgoKCgoKCgoKCf39/f39/f39/f35+fn5+fX19fXx8fHx8fHx8fH1/gYKEhoeIiouLjI2Ojo+PkJCRkZGRkZGRkZCQkI+Pjo2NjIuJiIeGhoeIiYqLjI2Njo6Pj4+Pj5CQj4+Pj46Ojo2NjIuKiYiHhoSDgoKCgoGBgYGBgYGBgYGBgYKCgoKCgoKCf39/f39/f39/fn5+fn59fX19fXx8fHx8fHx8fX5/gYOEhoeJiouMjY2Oj4+QkJCQkZGRkZGRkZGQkI+Pjo2NjIuKiYiHh4eIiYqLjI2Ojo6Pj4+Pj5CPj4+Pj46Ojo2NjIuKiYiHhoSDgoKCgYGBgYGBgYGBgYGBgYGBgYGBgYGBf39/f39/f39/fn5+fn59fX19fXx8fHx8fHx8fX6AgYOFhoeJiouMjY2Ojo+QkJCQkJGRkZGRkZGQkI+Pjo6NjIuKiYiHh4iJioqLjI2Njo6Oj4+Pj4+Pj4+Pjo6Ojo2NjIuKiYiHhoWDgoKBgYGBgICAgICBgYGBgYGBgYGBgYGBf39/f39/f39+fn5+fn19fX19fHx8fHx8fHx9fX6AgYOFhoeJiouMjY2Ojo+PkJCQkJCQkZGRkZGQkI+Pjo6NjIuKiYiHh4iJioqLjI2NjY6Ojo+Pj4+Pj4+Ojo6OjY2MjIuKiYiHhoSDgoGBgYCAgICAgICAgICAgYGBgYGBgYGBf39/f39/f39+fn5+fn19fX18fHx8fHx8fHx9fX6AgYOFhoeJiouLjI2Ojo+PkJCQkJCQkJGRkJCQkI+Pjo2NjIuKiYiHhoeIiYqLjIyNjY6Ojo6Ojo6Pj46Ojo6NjY2Mi4uKiYiHhYSCgoGAgICAgH+AgICAgICAgICAgICBgYGBf39/f39/f39+fn5+fX19fXx8fHx8fHx8fHx9fX5/gYOEhoeIiYqLjI2Njo6Pj4+QkJCQkJCQkJCQj4+Pjo2NjIuKiYeGhoaIiYqLi4yMjY2Njo6Ojo6Ojo6Ojo2NjIyMi4qKiYiGhYOCgYCAf39/f39/f39/gICAgICAgICAgICAf39/f39/f35+fn5+fX19fHx8fHt7e3t8fHx8fX5/gYKEhYeIiYqLi4yNjY6Oj4+PkJCQkJCQkJCPj4+Ojo2Mi4qJiIaFhIWHiImKi4uMjIyNjY2Njo2NjY2NjY2MjIuLioqJiIeGhIOBgH9/f35+fn5+f39/f39/gICAgICAgICAf39/f39/f35+fn59fX18fHx7e3t7e3t7fHx8fH1+gIKDhYaHiImKi4yMjY2Ojo6Pj4+Pj4+Pj4+Pj46OjY2Mi4qJh4WEg4SGh4iJiouLi4yMjIyNjY2NjY2MjIyLi4uKiomIh4aFg4KAf35+fn59fn5+fn5+f39/f3+AgICAgICAf39/f39/f35+fn59fX18fHt7e3p6ent7e3x8fH1+f4CChIWGiImJiouMjI2NjY6Ojo+Pj4+Pjo6Ojo6NjYyLiomIhoSDgoOEhoeIiYqKi4uLi4yMjIyMjIyMi4uLioqJiYiHhoWEgoB/fn19fX19fX19fX5+fn9/f39/f3+AgICAf39/f39/f35+fn59fXx8e3t6enp6enp7e3x8fHx9fn+BgoSFh4iJiYqLi4yNjY2Ojo6Ojo6Ojo6NjY2MjIuLioiHhYOCgYKDhYaHiImJioqLi4uMjIyMjIuLi4qKiYmIiIeGhYSCgX9+fHx7e3x8fHx8fX19fn5+f39/f39/f39/f39/f39/f35+fn59fXx8e3p6eXl6ent8fH19fHx8fH5/gYOEhoeIiYmKi4yMjY2NjY2NjY2NjY2NjIyMi4uKiYeFhIKBgICCg4WGh4iIiYqKi4uMjIyMjIuLioqJiIiHh4aFhIKBf358fHt7e3t7e3t8fH19fX5+fn9/f39/f39/f39/f39/f39+fn59fXx7e3p5eXl6e3x9fn5+fn18fHx+gIGDhIaHiImKi4yMjY2Njo6NjY2NjIyMjIuLi4qJh4aEg4F/f3+BgoSFhoeIiYqLjIyNjY2NjYyLiomJiIeHhoWEgoF/fnx7e3t8fHt7e3p7e3x8fX1+fn5/f39/f39/f39/f39/f39+fn59fXx7enp6enp7fX5/gICAf359fHx9f4CChIWGiImKi42Njo6Pj4+Ojo2NjIuLi4qKiomIhoWDgYB+fX6AgYOEhoeIiouMjY6Ojo6Ojo2Mi4qJiIeGhYSDgX9+fHt7fH19fXx8e3p6e3t8fX1+fn5+f39/f39/f39/f39/f39+fn59fHt6eXp6e3x9fn+AgYKBgYB/fn19f4CChIWHiIqLjY6Pj5CQkJCPj46NjIyLioqJiYiHhYSCgH99fX5/gYOEhoeJi4yOj4+QkJCQj4+OjYuKiIeGhYOCgH59fHx8fX5/f359fHt6ent7fH19fn5+fn9/f39/f39/f39/f39/fn18e3l5eXl6e31+gIGCgoODgoGAf39/gIGDhYaIiouNjo+QkZGRkpGRkJCPjYyLiomJiIeGhIOBgH59fX+AgoSFh4mKjI6PkJGRkZGRkZCPjo2LiYiGhYOBgH59fX1+f4CAgH9+fXx7enp6e3x9fn5+fn5+fn9/f39/f39/f39+fXx6eXh3eHl6fH5/gYKDg4SEhIOCgYGBgYOFhoiKi42PkJGSkpOTk5OSkpGQj42MiomIiIaFhIKAf35+f4CChIWHiYqMjo+RkpKTk5OTkpKRj46Mi4mHhYSCgH9+fn+AgYKCgoGAfn17enl5ent8fX5+fn5+fn5+f39/f39/f359e3p5d3d3eHp7fX+AgoOEhIWFhISDg4KCg4WHiIqMjY+QkpOTlJSUlJSUk5KRkI6Ni4qIh4aFg4GAf39/gYKEhoeJi4yOj5GSk5OUlJSUlJOSkY+OjIqJh4WEgoGAgIGCgoODg4KBf358e3l5eHl6fH1+fn5+fn5+f39/f39/fn17eXh3dnZ3eXt8foCBg4SEhYWFhYSEhISEhYeIioyOj5GSk5SVlZWWlZWVlJOSkY+OjIqJh4aEg4GAf4CBg4SGiImLjY6QkZKTlJWVlZWVlZSTkpGQjoyLiYeGhIKCgoODhISEhIOCgX99fHp5eHh5enx9fn5+fn5+f39/f39+fHt5eHZ2dnd4enx+f4GCg4SFhoaGhYWFhYWGh4mKjI6PkZKTlJWWlpaXl5aWlZWTkpGPjYuKiIaFg4GAgIGDhIaIiYuNjpCRk5SVlZaWlpaWlpWUlJKRkI6Mi4mHhoSDg4SEhIWFhISDgoB+fXt5eHd3eHp7fX1+fn5+f39/fn18enl3dnV2d3h6e31/gIKDhIWGhoaGhoWFhoeIiYuMjpCRk5SVlpaXl5eXmJeXlpaVk5KQj42LiYiGhIOCgoOFhoiKi42PkJKTlJWWlpeXl5eXl5aWlZSTkZCOjYuJiIaFhYSFhYWFhYWEg4GAfnx7eXd3d3h5e3x9fX19f39+fXx6eXd2dnZ3eHp7fX+AgoOEhYaGhoaGhoaHh4mKi42OkJGTlJWWl5eYmJiYmJiYl5eWlJOSkI+Ni4mIhoSDhIWHiIqMjY+RkpOUlZaXl5iYmJiYmJeXlpWUk5GQj42LioiHhoWFhYaGhoWFhIKBf358enl3dnd4eXt8fX19f359fHp5eHd3d3d4eXt9foCBg4SFhoaGh4eGhoeIiYqMjY+QkpOUlZaXmJiZmZmZmZmZmJiXlpSTkpCPjYuKiIaFhoeJioyOj5GSk5WWlpeYmJmZmZmZmJiXl5aVlJOSkI+Ni4qIh4aGhoaGhoaFhIOCgX99fHp4d3d3eHl7fHx9fn58e3p5eHh4eHh5e3x+f4GChISFhoaHh4eHh4iJioyNj5CSk5SWlpeYmZmampqampqamZmYl5aVk5KQj42LioiHiImLjI6PkZOUlZaXl5iZmZmampqamZmYmJeWlZSTkpCPjYyKiYeGhoaGhoaGhYSDgoB/fXt6eHh3eHl6e3x8fn18e3p6enp5eXp7fH1/gIKDhIWGhoeHh4eHiImKjI2PkZKTlJaXl5iZmpqbm5ubm5uampmZmJeWlZOSkI+Ni4qJiYuMjpCRk5SVlpeYmJmZmpqampqampqZmJiXlpWUk5KQj42LioiHh4eHh4aGhYWEg4GAfn17enl5eXl6e3x8fn59fHt7e3t7e3t8fX6AgYKEhYWGh4eHh4eIiYqMjY+QkpOUlZaXmJmampubm5ycnJubm5qamZiXlpWTkpCPjYuKi4yOj5GTlJWWl5iZmZqampubm5ubm5qamZiYl5aVlJORkI6Ni4mIh4eHh4eGhoWEg4KBf358e3p6ent7fHx9f35+fX19fX19fX19fn+AgoOEhYaGh4eHh4iIiouNjpCRk5SVlpeYmZqbm5ucnJycnJycm5uampmYl5aVk5KQj42MjI6PkZKUlZaXmJmZmpubm5ubm5ubm5uampmYmJeWlZOSkY+OjIqJiIeHh4eGhoWFhIKBgH9+fXx8fHx8fX19f39/f39/f39/f39/f4CBgoOEhYWGh4eHh4iJioyNj5GSlJWWl5iZmpubnJycnJydnZycnJybmpqZmJeWlZOSkI6Njo+RkpSVlpeYmZmam5ubnJycnJycm5ubmpqZmJeWlZSTkZCOjYuJiIeHh4eGhoWFhIOCgYB/fn5+fn5+fn5+gICAgYGBgYGBgYCBgYGCg4OEhYWGhoeHh4iJi42OkJGTlJaXmJmampucnJydnZ2dnZ2dnJycm5qamZiXlpSTkZCPj5CSk5WWl5iYmZqbm5ucnJycnJycnJubm5qZmZiXlpWTkpCPjYyKiIeHh4aGhoWFhIOCgoGAgICAgICAf39/gYGBgoKDg4ODgoKCgoODg4SEhYWGhoeHh4iKi42PkJKUlZaYmZmam5ucnJ2dnZ2dnZ2dnZycm5uamZiYl5aUk5GQkJGTlJWWl5iZmpqbnJycnJycnJycnJybm5qamZiXlpWUkpGPjoyKiYeHhoaGhoWFhISDg4KCgoKCgoKBgYCAgoKDg4SEhISEhISEhISFhYWFhoaGh4eHiImKjI6PkZOUlpeYmZqbm5ycnZ2dnp6enp6dnZ2cnJubmpmYl5aVlJKRkZKTlZaXmJmZmpubnJycnZ2dnJycnJycm5uamZmYl5WUk5GQjoyLiYiHh4eGhoaFhYWFhISEhISEg4ODgoKCg4OEhYWGhoaGhoaGhoaGh4eHh4eHiIiIiIqLjY6QkpOVlpeYmZqbnJycnZ2enp6enp6enZ2dnJybmpqZmJeVlJOSkpOUlZaXmJmampubnJydnZ2dnZycnJycm5uampmYl5aVk5KQjo2LiYiIh4eHh4eHh4aGhoaGhoaFhYWEg4ODhISFhoeHiIiIiIiIiIiIiImJiYmJiYmJiouMjY+RkpSVlpiYmZqbnJydnZ2enp6enp6enZ2dnJybmpqZmJeWlZOSkpOUlZeXmJmampucnJydnZ2dnZ2dnJycm5uampmYl5aVk5KQj42MiomJiYmJiYiIiIiIiIiIh4eHh4aFhYSEhYaGh4iJiYqKioqKioqKioqLi4uLi4uLi4yNjpCRk5SVl5iZmZqbnJydnZ6enp6enp6enp2dnZybm5qZmJeWlZOSkpOUlZaYmJmampucnJydnZ2dnZ2dnJycm5uampmYl5aVk5KRj46NjIuLioqKioqKioqKioqJiYmJiIeGhoaGh4eHiIiKi4uMjIyMjIyMjIyMjI2NjY2NjY2Oj5GSk5SWl5iZmpqbnJydnZ2enp6enp6enp2dnZybm5qZmJeWlZOSkpOUlZeYmJmam5ucnJycnZ2dnZ2dnJycm5uampmYl5aVlJKRkI+OjYyMjIyMjIyMjIyMjIuLi4uKiYiIh4eHiIiIiYmKi4yNjY6Ojo6Ojo6Ojo6Oj4+Pj4+QkJGSlJWWl5iZmpqbnJydnZ2enp6enp6enZ2dnJybm5qZmJeWlZSTkpOUlZaXmJmampubnJycnJydnZycnJybm5uamZmYl5aVlJOSkZCPjo6Ojo6Ojo6Ojo6Ojo2NjIyLiomJiIiIiYmJiYqLjIyNjo+Pj5CQkJCQkJCQkJCRkZGRkpOTlJWWl5iZmpqbm5ycnZ2dnp6enp6dnZ2dnJybm5qZmJeWlZSUk5SVlpaXmJmampubm5ycnJycnJycnJubm5qamZiYl5aVlJOSkpGQkJCQkJCQkJCQj4+Pj4+OjYyLi4qKiYmJiYmKiouLjI2Oj5CQkZGRkZKSkpKSkpKSk5OTk5SUlZaWl5iZmZqbm5ycnJ2dnZ2dnZ2dnZ2cnJybmpqZmZiXlpaVlZWWlpeYmJmZmpqbm5ucnJycnJycm5ubmpqZmZiXl5aVlZSTk5OSkpKSkpKSkpGRkZGRkI+Pjo2Mi4uKioqKioqKi4uMjI2Oj5CQkZKSk5OUlJSUlJSUlJWVlZWWlpeXmJiZmZqbm5ycnJ2dnZ2dnZ2dnZ2cnJybm5qamZmYmJiXl5eYmJiZmZmampubm5ubnJycnJybm5ubmpqZmZmYl5eWlpWVlZSUlJSUlJOTk5OTkpKRkJCPjo2MjIuLi4qKi4uLi4yMjY2Oj5CQkZKTlJSVlZWVlpaWlpaXl5eYmJiZmZmampubnJycnZ2dnZ2dnZ2dnZ2dnZycnJubm5qampmZmZmZmpqampubm5ucnJycnJycnJycnJubm5uampqZmZiYl5eXlpaWlpWVlZWVlJSTk5KRkJCPjo2NjIyLi4uLi4uLjIyMjY6Oj5CQkZKSk5SVlpaXl5eYmJiYmZmZmpqam5ubnJydnZ2dnp6enp6enp6enp6enp6dnZ2dnJycnJubm5ubnJycnJycnZ2dnZ2dnZ2dnZ2dnZ2cnJycm5ubmpqamZmYmJiYl5eXl5aVlZSTkpKRkJCPjo6NjYyMjIyLjIyMjIyNjY6Oj4+QkZGSk5SVlpaXmJiZmZqampubnJycnJ2dnp6enp+fn5+foKCgoKCgoKCfn5+fn5+enp6enZ2dnZ2dnZ6enp6enp+fn5+fn5+fn56enp6enp2dnZ2cnJybm5qampmZmZiYl5aVlJSTkpKRkJCPjo6NjY2MjIyMjIyMjI2NjY6Oj4+QkJGRkpOUlZaXmJmZmpubnJycnZ6enp6fn6CgoKChoaGhoaGhoaGioqGhoaGhoaGgoKCgn5+fn5+fn6CgoKCgoKChoaGgoKCgoKCgoKCgn5+fn56enp2dnJybm5qamZiXl5WUlJOSkpGRkJCPj46OjY2NjYyMjI2NjY2Njo6Oj4+QkJGRkpKTk5WWl5iZmpqbnJ2dnp6fn6CgoaGhoqKioqOjo6Ojo6Ojo6Ojo6Ojo6OioqKioaGhoaGhoaGioqKioqKioqKioqKioqKioqGhoaGgoKCfn56dnZycm5qZmJeWlZSTk5KSkZGRkJCPj46Ojo2NjY2NjY2NjY2Njo6Oj4+QkJCRkZGSkpOUlZaYmJqam5ydnp6foKChoaKio6OkpKSkpaWlpaWlpaWlpaWlpaSkpKSjo6Ojo6Ojo6OkpKSkpKSkpKSkpKSkpKOjo6OioqGhoaCfn56dnZybmpmYl5aVlJOTkpKSkZGQkJCPj46Ojo2NjY2NjY2NjY2Ojo6Pj4+QkJCRkZGRkpKTlJWWl5iZmpucnZ6en6ChoaKjo6OkpKWlpaWmpqampqampqampqampaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpKSko6OioqGhoJ+fnp2dnJuamZiXlpWTk5KSkpKRkZGQkJCPj46Ojo6NjY2NjY2NjY2Ojo6Pj4+PkJCQkZGRkZGSkpOUlZaYmZqbnJydnp+goKGioqOjpKSlpaampqamp6enp6enp6enpqampqampqampqampqampqampqWlpaWlpKSjo6KioaGgn56enZybmpmYl5aVlJOSkpKSkpGRkZCQkJCPj4+Ojo6Ojo2NjY2NjY6Ojo6Pj4+PkJCQkJGRkZGRkZKTlJWWl5iZmpucnZ6fn6ChoaKjo6OkpKWlpaampqampqenpqenp6ampqampqampqampqampqWlpaWlpKSko6OjoqGhoKCfnp2cm5uamZiXlpSUk5KSkpKRkZGRkZCQkI+Pj4+Ojo6Ojo6OjY2Njo6Ojo6Pj4+PkJCQkJCRkZGRkZGSkpOUlZaXmJmam5ydnp+foKGhoqKjo6SkpKWlpaWlpqampqampqampqampqWlpaWlpaWlpaWkpKSko6OjoqKhoaCfn56dnJybmpmYl5aVlJOTkpKSkZGRkZGRkJCQkI+Pj4+Ojo6Ojo6OjY2Ojo6Ojo6Pj4+Pj5CQkJCQkZGRkZGRkpKTk5SVlpeYmZqbnJ2enp+goKGhoqKjo6OkpKSkpaWlpaWlpaWlpaWlpaWkpKSkpKSkpKOjo6OioqKhoaCgn5+enZycm5qZmJeWlZSUk5OSkpKSkZGRkZGRkJCQkI+Pj4+Pjo6Ojo6Ojo6Ojo6Ojo6Pj4+Pj5CQkJCQkJGRkZGRkpKSk5OUlZaXmJiZmpucnZ2en5+goKGhoqKio6Ojo6OkpKSkpKSkpKSkpKOjo6Ojo6OjoqKioqGhoaCgn5+enZ2cm5qamZiXlpWVlJOTk5KSkpKSkZGRkZGQkJCQkI+Pj4+Pjo6Ojo6Ojo6Ojo6Ojo6Pj4+Pj5CQkJCQkJGRkZGRkpKSkpOTlJSVlpeXmJmam5ycnZ2en5+goKChoaGioqKioqKioqKioqKioqKioqKioqGhoaGgoKCfn56enZ2cnJuamZmYl5aVlZSUk5OTk5KSkpKRkZGRkZGQkJCQkI+Pj4+Pjo6Ojo6Ojo6Ojo6Ojo6Pj4+Pj4+QkJCQkJGRkZGRkpKSkpOTk5SUlZWWl5eYmZqam5ycnZ2enp+fn6CgoKCgoKGhoaGhoaGhoaGgoKCgoKCfn5+fnp6enZ2cnJuampmYl5eWlpWUlJSUk5OTkpKSkpKRkZGRkZCQkJCQkI+Pj4+Pj46Ojo6Ojo6Ojo6Ojo6Pj4+Pj4+QkJCQkJGRkZGRkpKSkpOTk5SUlJWVlZaXl5iYmZqam5ucnJ2dnp6enp6fn5+fn5+fn5+fn5+fn56enp6enZ2dnZycm5uampmYmJeXlpWVlZSUlJSTk5OTkpKSkpGRkZGRkZCQkJCQkI+Pj4+Pj46Ojo6Ojo6Ojo6Ojo6Pj4+Pj4+QkJCQkJCRkZGRkpKSkpOTk5SUlJSVlZWWlpeXl5iZmZmam5ubnJycnJ2dnZ2dnZ2dnZ2dnZ2dnZ2cnJycnJubm5qamZmYmJeXlpaWlZWVlZSUlJSTk5OTkpKSkpGRkZGRkZCQkJCQj4+Pj4+Pj46Ojo6Ojo6Ojo6Ojo6Pj4+Pj4+QkJCQkJCRkZGRkpKSkpOTk5OUlJSVlZWWlpaWl5eXmJiZmZqampqam5ubm5ubm5ubm5ubm5ubm5ubmpqampmZmZmYmJeXl5eWlpWVlZWVlJSUlJSTk5OTkpKSkpGRkZGRkJCQkJCQj4+Pj4+Pj46Ojo6Ojo6Ojo6Ojo6Pj4+Pj4+QkJCQkJCRkZGRkZKSkpOTk5OUlJSVlZWWlpaWl5eXl5iYmJmZmJmZmZmampqampqampqampqampmZmZmZmJiYmJiYl5eXl5aWlpaVlZWVlJSUlJOTk5OTkpKSkpGRkZGRkJCQkJCQj4+Pj4+Pj46Ojo6Ojo6Ojo6Ojo6Pj4+Pj4+QkJCQkJCRkZGRkZKSkpOTk5OUlJSVlZWWlpaWl5eXl5iYmJiYmJiYmZmZmZmampqampmZmZmZmZmZmZiYmJiYmJiYl5eXl5aWlpaVlZWVlJSUlJOTk5OTkpKSkpGRkZGRkJCQkJCQj4+Pj4+Pj46Ojo6O"},mysore:{x:742.44,y:341.87,w:489.14,h:514.13,cx:990,cy:582.2,e:.569,gw:128,gh:135,foot:853,hw:148.7,z:"gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGCgoSFhoeJiouMjI2Ojo+Pj5CQkJCQkJCQkJCPj4+Ojo2MjIuKiIeGhYOCgYGAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBgoOFhoiJi4yNjo+PkJCRkZGSkpKSkpKSkpKSkpKSkpGRkZCQj4+OjYyLiYiGhYOCgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYKEhoeJi4yOj4+QkZGSkpKTk5OTk5OUlJSUlJSUlJOTk5OTk5KSkpGRkI+PjYyLiYeFhIKBgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGChIaIioyNj5CQkZKSk5OTk5SUlJSUlJWVlZWVlZWVlZWUlJSUlJSTk5OTkpKRkJCOjYyKiIaEgoGAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBgoSGiIqMjo+QkZKSk5OTlJSUlJWVlZWVlZWWlpaWlpaWlpWVlZWVlZWUlJSUk5OTkpKRkI+OjIqIhYOCgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGDhYeKjI6PkJGSkpOTlJSUlZWVlZaWlpaWlpaWlpaWlpaWlpaWlpaWlpaVlZWVlJSUk5OSkpGQj46MioeFg4GAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgoOGiYuNj5CRkpOTk5SUlZWVlZaWlpaWl5eXl5eXl5eXl5eXl5eXl5eXlpaWlpaVlZWVlJSTk5KSkZCPjYuIhoOBgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICChIeKjI6QkZKSk5OUlJWVlZaWlpaXl5eXl5eXl5iYmJiYmJiYmJiXl5eXl5eXl5aWlpaVlZWUlJOTkpKRkI6MiYeEgoCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIKEh4qNj5CRkpOTlJSVlZWWlpaWl5eXl5eYmJiYmJiYmJiYmJiYmJiYmJiYmJeXl5eXlpaWlpWVlZSUk5OSkZCPjYqHhIKAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgoSHi42PkZKSk5OUlJWVlpaWl5eXl5eYmJiYmJiYmZmZmZmZmZmZmZmYmJiYmJiYmJeXl5eXlpaWlZWUlJOTkpGQj42Kh4SCgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhIeKjY+RkpKTlJSVlZWWlpaXl5eXmJiYmJiZmZmZmZmZmZmZmZmZmZmZmZmZmZiYmJiYl5eXl5aWlpWVlZSUk5KSkY+NioeEgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGDhoqNj5GSkpOUlJWVlZaWl5eXl5iYmJiYmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmJiYmJiXl5eXlpaVlZWUlJOSkpCPjYqGg4GAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIKFiYyPkJGSk5SUlZWWlpaXl5eYmJiYmJmZmZmZmZmampqampqampqampqampmZmZmZmZmYmJiYl5eXl5aWlZWVlJSTkpGQj4yJhYKAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYOHi46QkZKTk5SUlZWWlpeXl5iYmJiZmZmZmZmZmpqampqampqampqampqampqamZmZmZmZmJiYmJiXl5eWlpWVlJSTk5KRkI6Lh4OBgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgoWJjY+RkpKTlJSVlZaWl5eXmJiYmJmZmZmZmZqampqampqampqampqampqampqampqZmZmZmZmYmJiXl5eWlpaVlZSUk5KSkY+NiYWCgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBg4eLjpCRkpOTlJWVlpaWl5eXmJiYmJmZmZmZmpqampqampqampqampqampqampqampqamZmZmZmYmJiYl5eXlpaWlZWUk5OSkZCOi4aDgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhIiMj5CRkpOUlJWVlpaXl5eYmJiYmZmZmZmampqampqampqam5ubm5ubmpqampqampqampmZmZmZmJiYmJeXl5aWlZWUlJOSkZCPjIiDgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhImNj5GSkpOUlJWVlpaXl5eYmJiZmZmZmZqampqampqampubm5ubm5ubm5uampqampqampqZmZmZmJiYmJeXl5aWlZWUlJOSkpGPjImEgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICChYmNj5GSk5OUlJWVlpaXl5eYmJiZmZmZmZqampqampqam5ubm5ubm5ubm5ubmpqampqampqZmZmZmZiYmJeXl5aWlZWUlJOTkpGPjYmFgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICChYmNj5GSk5OUlZWWlpaXl5eYmJiZmZmZmZqampqampqam5ubm5ubm5ubm5ubmpqampqampqZmZmZmZiYmJeXl5aWlZWUlJOTkpGPjYmFgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICChYmNj5GSk5OUlJWVlpaXl5eYmJiZmZmZmZqampqampqam5ubm5ubm5ubm5uampqampqampqZmZmZmZiYmJeXl5aWlZWUlJOTkpGPjYmFgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhImMj5GSkpOUlJWVlpaXl5eYmJiYmZmZmZqampqampqampqbm5ubm5ubm5qampqampqampqZmZmZmJiYmJeXl5aWlZWUlJOSkpGPjIiEgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBg4iMj5CRkpOUlJWVlpaXl5eYmJiYmZmZmZmampqampqampqampqbm5qampqampqampqampmZmZmZmJiYmJeXlpaWlZWUlJOSkZCOi4eDgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAg4aKjpCRkpOTlJWVlZaWl5eXmJiYmJmZmZmZmpqampqampqampqampqampqampqampqamZmZmZmYmJiYl5eXlpaVlZSUk5OSkZCNioaCgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgoWJjI+QkZKTlJSVlZaWlpeXl5iYmJiZmZmZmZqampqampqampqampqampqampqampqZmZmZmZiYmJiXl5eWlpaVlZSUk5KRkI+MiISBgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYOHio6QkZKTk5SUlZWWlpeXl5eYmJiYmZmZmZmZmpqampqampqampqampqampqamZmZmZmZmJiYmJeXl5aWlpWVlJSTk5KRkI2KhoOBgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIKEiIyOkJGSk5OUlJWVlpaXl5eXmJiYmJmZmZmZmZmZmpqampqampqampqZmZmZmZmZmZmYmJiYl5eXlpaWlZWUlJOTkpGQjouIhIGAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGChomMj5CRkpOTlJSVlZaWlpeXl5iYmJiYmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmJiYmJiXl5eWlpaVlZSUk5OSkZCPjImFgoCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBg4aKjY+QkZKTk5SUlZWWlpaXl5eXmJiYmJiYmZmZmZmZmZmZmZmZmZmZmZmZmJiYmJiYl5eXl5aWlpWVlJSTk5KRkI+MiYaDgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYOGioyOkJGSk5OUlJWVlZaWlpeXl5eYmJiYmJiYmJiZmZmZmZmZmJiYmJiYmJiYl5eXl5eWlpaVlZWUlJOTkpGQj4yKhoOBgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGDhYiKjY+QkpKTlJSUlZWWlpaWl5eXl5eXmJiYmJiYmJiYmJiYmJiYmJiYl5eXl5eXlpaWlZWVlJSUk5KSkZCOjImGg4GAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIB/f39/f39+f4CBhIiMj5GSk5OUlJSVlZWWlpaWl5eXl5eXl5eXmJiYmJiYl5eXl5eXl5eXlpaWlpWVlZSUlJOTkpGQjo2LiIWDgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIB/f39/fXp3dHFydXuDiY2QkZKTk5SUlJWVlZaWlpaWl5eXl5eXl5eXl5eXl5eXl5eXlpaWlpaVlZWUlJSTk5KRkI6LiIaFg4KAgICAgH9/f3+AgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGBgYGBgYGBgYCAgICAgIB/f39+enRsZWBfYmlzfYWLj5GSk5OTlJSVlZWVlpaWlpaWl5eXl5eXl5eXl5eXl5aWlpaWlpWVlZSUlJOTkpGQjIeBfHp6e3x9fn9/f39/f39/f4CAgICAgICAgICAgICAgICAgICAgICAgICAgICBgYGBgYGBgYGBgYGBgICAgIB/f399d25iWFNRU1ljbnqEi4+RkpOTlJSVlZWVlpaWlpeXl5eXl5eXl5eXl5eXl5eXlpaWlpWVlZWUlJOTkpGOiH92bmxtcHN3en1+f39/f39/f39/gICAgICAgICAgICAgICAgICAgICAgICAgIGBgYGBgYGBgYGBgYGBgYCAgIB/f358d21fVE5MTlNbZnOAio+Sk5OUlJWVlpaWlpeXl5eXmJiYmJiYmJiYmJiYmJeXl5eXl5aWlpWVlZSUk5GOiH1yaWNiZGhtc3l8fn9/f39/f39/f4CAgICAgICAgICAgICAgICAgICAgICAgYGBgYGBgoKCgoKBgYGBgYGAgIB/f359eHBjV1FQVFpibXiEjJGTlJWVlpaWl5eXmJiYmJiYmZmZmZmZmZmZmZmZmZmYmJiYmJeXl5eWlpWVlJORjIR6cWpkYWFlbHN5fH5+f39/f39/f39/gICAgICAgICAgICAgICAgICAgICBgYGBgYKCgoKCgoKCgoGBgYGBgICAf359enRpX1lbYmpzfIWMkZOVlpaXl5eYmJiYmZmZmZmampqampqampqampqampqZmZmZmZmYmJiYl5eWlpWUkY2IgXpya2Zma3F2eXt9fn9/f39/f39/f3+AgICAgICAgICAgICAgICAgICBgYGBgoKCgoKCgoKCgoKBgYGBgYCAf39+fHhxamhtdX2Fio+SlJaWl5eYmJiZmZmZmpqampqam5ubm5ubm5ubm5ubm5uampqampqZmZmZmJiYl5eWlZORjomDfHZycnR2d3l6fH1+f39/f39/f39/gICAgICAgICAgICAgICAgIGBgYGCgoKCgoKCgoKCgoKCgYGBgYCAgH9/fn17eHp/hYuQkpSWlpeYmJiZmZmampqam5ubm5ubm5ucnJycnJycnJycm5ubm5ubm5uampqamZmZmJiXl5aVlJKPioaBfnx6eHh4eXt8fX5/f39/f39/f4CAgICAgICAgICAgICAgYGBgYKCgoKCgoKCgoKCgoKCgoGBgYGAgICAgYKEhYiMkJOUlpeXmJiZmZmampqam5ubm5ucnJycnJycnJycnJycnJycnJycnJycm5ubm5uampqamZmYmJiXlpWUkpCNiYWAfHl4d3h6e3x+f39/f39/f39/gICAgICAgICAgICAgYGBgoKCgoKCgoKCgoKCgoKCgoKBgYGAgIGChYiLjpCSlJWWl5iYmZmZmpqam5ubm5ycnJycnJydnZ2dnZ2dnZ2dnZ2dnZ2dnJycnJycnJubm5uampqZmZiYl5eWlZSSkIyIgn15eHd4eXp8fX5/f39/f39/f4CAgICAgICAgICAgYGBgoKCgoKCgoKDgoKCgoKCgoKBgYGBgYKFiY2QkpSVlpeXmJiZmZqampubm5ucnJycnJ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZycnJycm5ubm5qampmZmJiXl5aVk5GOiYN9eXd3d3h6e31+f39/f39/f3+AgICAgICAgICAgYGBgoKCgoKCg4ODg4OCgoKCgoKBgYGBgoWJjZCTlJWWl5eYmZmZmpqbm5ubnJycnJ2dnZ2dnZ2enp6enp6enp6enp6enp6dnZ2dnZ2dnZycnJybm5uampqZmZiYl5eWlZSSjomDfXl3d3d4eXp8fX5/f39/f39/gICAgICAgICBgYGCgoKCgoKDg4ODg4ODgoKCgoKCgYGChIiMkJOUlZaXl5iZmZmampubm5ycnJydnZ2dnZ2enp6enp6enp6enp6enp6enp6enp6enZ2dnZ2cnJycnJubm5qamZmYmJeXlpWUko6IgXt4d3d3eHl6fH1+f39/f39/f4CAgICAgICBgYGCgoKCgoKDg4ODg4ODgoKCgoKCgYKDh4uPkpSVlpeXmJiZmZqam5ubnJycnJ2dnZ2dnp6enp6enp6enp6enp6enp6enp6enp6enp6dnZ2dnZycnJybm5uampmZmJiXl5aVk5GMhX96d3d3d3d4ent9fn9/f39/f3+AgICAgICBgYGCgoKCgoKDg4ODg4ODgoKCgoKCgoKFiY2Rk5WWlpeYmJmZmpqbm5ucnJycnZ2dnZ2enp6enp6enp+fn5+fn5+fn5+fnp6enp6enp6enZ2dnZ2cnJybm5uampqZmZiYl5aVlJKPiYJ7eHd3d3d3eHl7fX5/f39/f3+AgICAgICBgYGCgoKCgoKDg4ODg4ODgoKCgoKCgoOGio+SlJWWl5eYmZmampqbm5ucnJydnZ2dnZ6enp6enp6fn5+fn5+fn5+fn5+fn5+fnp6enp6enp2dnZ2dnJycm5ubmpqZmZiYl5eWlZORjIR9eXd3d3d3d3h5e31+f39/f39/gICAgICBgYGCgoKCgoKDg4ODg4ODgoKCgoKCgoOGi5CTlJWWl5iYmZmampqbm5ycnJydnZ2dnp6enp6enp+fn5+fn5+fn5+fn5+fn5+fn56enp6enp6dnZ2dnJycm5ubmpqamZmYl5eWlZSSjYZ+eXd3d3d3d3d4eXt9fn9/f39/gICAgICBgYGBgoKCgoKCg4ODg4OCgoKCgoKCgoOHjJCTlJWWl5iYmZmampubm5ycnJydnZ2dnp6enp6en5+fn5+foKCgoKCgoKCgoKCfn5+fn56enp6dnZ2dnJycnJubmpqamZmYl5eWlZSSjYZ+eXd3d3d3dnZ3d3l7fX5/f39/gICAgICAgYGBgoKCgoKCgoODg4KCgoKCgoKCgoOGi5CTlJWWl5iYmZmampqbm5ycnJydnZ2dnp6enp+fn6CgoKGhoaGioqKioqKioqGhoaGgoKCfn56enp2dnJycm5ubmpqamZmYl5eWlZSRjYZ+eXd3d3d2dnZ2dnd5e31/f39/gICAgICAgYGBgoKCgoKCgoKCgoKCgoKCgoKBgYKFio+SlJWWl5eYmZmZmpqbm5ucnJydnZ2enp6foKChoaKio6OkpKWlpaWlpaWlpaWlpKSjo6KioaCfn56enZycnJubmpqZmZiYl5aWlZORi4R9eHd3dnZ2dnZ2dnZ3eXx+f39/gICAgICAgYGBgYKCgoKCgoKCgoKCgoKCgoGBgYKEiI2Rk5WWlpeYmJmZmpqbm5ucnJydnZ6fn6ChoqOkpaWmp6eoqKipqampqampqamoqKinp6alpaSjoqGgn56dnJubmpqZmZiYl5aVlJKPiYF7eHd2dnZ2dnZ2dnZ2d3p8fn9/gICAgICAgIGBgYKCgoKCgoKCgoKCgoKCgoGBgYGDhouPkpSVlpeXmJiZmZqam5ucnJ2en6ChoqSlpqeoqamqqqurq6ysrKysrKysrKysq6urqqqpqainpqWjoqGfnp2bm5qZmJiXl5aVk5GMhX55d3Z2dnZ2dnZ2dXV1dnh6fX9/f3+AgICAgIGBgYGCgoKCgoKCgoKCgoKCgYGBgYGBhIeMkJKUlZaXl5iZmZqam5ucnZ+goqSlpqipqqqrrKysra2trq6urq6urq6urq6urq2tra2srKuqqqmopqWjoaCenJuZmJiXlpWUkY2HgXt4dnZ2dnZ2dnZ1dXV1dXZ5fH5/f39/f4CAgICBgYGBgoKCgoKCgoKCgoKBgYGBgICAgYSIjJCSlJWWl5eYmZmam52eoKKkpqipqqusrK2trq6urq+vr6+vr6+vr6+vr6+vr6+vr66urq2trKyrqqmopqSioJ2bmZiWlZSSjomCfHh2dnZ2dnZ2dnV1dXV0dHV3en1/f39/f39/gICAgYGBgYGCgoKCgoKCgYGBgYGAgICAgIGEiIyPkpSVlpeYmZqbnaCipKeoqqusra2urq6vr6+vsLCwsLCwsLCwsLCwsLCwsLCwsK+vr6+urq6trayrqqimpKKfnJmXlZKOiYN9eXZ2dnZ2dnZ2dXV1dXV0dHR2eXx+f39/f39/f4CAgIGBgYGBgYGBgYGBgYGBgYGAgIB/f3+Ag4aKjpGTlZaYmZyeoaSnqaqrrK2urq6vr7CwsLCwsbGxsbGxsbGxsbGxsbGxsbGxsbCwsLCwr6+vrq6trKuqqaakoZ2ZlY+Jg315d3Z2dnZ2dnZ2dnV1dXV1dXV2eHt+f39/f39/f4CAgICBgYGBgYGBgYGBgYGBgICAgH9/fn5+f4GEiI2Qk5aZnJ+jpqiqq6ytrq6vr7CwsLCxsbGxsbKysrKysrKysrKysrKysrKysbGxsbGwsLCwr6+urq2trKqopqKdlo6Gf3p4d3Z2dnZ2dnZ2dnZ2dnZ2dnZ3eXt+f39/fn5+f3+AgICAgYGBgYGBgYGBgYGAgICAf39+fn18fH1/goeMkZaboKSnqausra6ur6+wsLCxsbGxsrKysrKysrOzs7Ozs7Ozs7Ozs7KysrKysrGxsbGwsLCvr66urayrqqeim5KIgHt5eHh4eHh4eHh4eHh4eHh3d3h4eXt+f39+fn5+fn9/gICAgICAgYGBgYGAgICAgIB/f35+fX18e3t8f4OJkZmgpaiqrK2urq+vsLCwsbGxsrKysrKzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OysrKysrGxsbGwsK+vrq6trKqnopmPhn98enp5eXl5eXl5eXl5eXl5eXl6e3x+f39+fn5+fn9/f4CAgICAgICAgICAgICAgH9/f35+fX19fHx8foOKlJ2kqKusra6vr7CwsLGxsbKysrKzs7Ozs7O0tLS0tLS0tLS0tLS0tLSzs7Ozs7OysrKysbGxsLCwr6+urayrp6KakIeBfXx7e3t7e3t7e3t7e3t7e3t8fH1+f39/fn5+f39/f4CAgICAgICAgICAgICAgH9/f39+fn5+fn5/gYeQm6Ooq62trq+vsLCxsbGysrKzs7Ozs7O0tLS0tLS0tLS0tLS0tLS0tLS0tLS0s7Ozs7OysrKxsbGwsK+vrq6tq6ijm5GIgn9+fX19fX19fX19fX19fX19fn5/f39/f4CAgICAgICAgIGBgYGBgYGBgYCAgICAgICAgH9/f4CCh4+Zoqirra6ur6+wsLGxsrKysrOzs7O0tLS0tLS0tLW1tbW1tbW1tbW1tbS0tLS0tLSzs7Ozs7KysrGxsLCwr66urauoo5uRiIOAf39/f39/f39/f39/f39/f39/gICAgYGBgYGBgYKCgoKCgoKCgoKCgoKCgoGBgYGBgYGBgoOHjpihp6usra6vr7CwsbGysrKzs7OztLS0tLS0tbW1tbW1tbW1tbW1tbW1tbW1tbS0tLS0tLOzs7OysrKxsbGwsK+urq2rqKKakIiEgoGBgYGBgYGBgYGBgYGBgYGAgICBgoODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODhIeMlZ+mqqytrq+vsLCxsbKysrOzs7O0tLS0tLW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tLS0tLS0s7OzsrKysbGxsK+vrq6sq6ehmI6IhIODg4ODg4ODg4ODg4ODg4KBgICCg4WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWGh4uSnKSprK2ur6+wsLGxsrKys7OztLS0tLS1tbW1tbW1tbW2tra2tra2tra1tbW1tbW1tbW0tLS0tLOzs7KysrGxsLCvr66trKqmnpSMh4aFhYWFhYWFhYWFhYWFhIOBgIGChIaHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eIio+Yoairra6ur7CwsbGysrKzs7OztLS0tLW1tbW1tbW2tra2tra2tra2tra2tra1tbW1tbW1tLS0tLSzs7OysrKxsbCwr66urauoo5qRi4iHh4eHh4eHh4eHh4eHhoSCgIGChYeJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmKjZOcpamsra6vr7CwsbGysrKzs7O0tLS0tbW1tbW1tra2tra2tra2tra2tra2tra2trW1tbW1tbS0tLSzs7OzsrKxsbCwr6+urayqpp6VjoqJiYmJiYmJiYmJiYmIh4SCgICChYiKi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uMkJegp6usra6vr7CxsbGysrOzs7S0tLS1tbW1tbW2tra2tra2tra2tra2tra2tra2tra1tbW1tbW0tLS0s7OzsrKysbGwsK+urq2rqKKZkY2Li4uLi4uLi4uLi4uKh4SCgICChYmLjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2Pk5qiqKutrq6vsLCxsbKysrOzs7S0tLS1tbW1tbW2tra2tra2tra2tra2tra2tra2tra2tbW1tbW0tLS0s7OzsrKysbGwsK+vrq2sqaSclI+NjY2NjY2NjY2NjYyLiISBgICBhIiMjo+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+RlZyjqautrq6vsLCxsbKysrOzs7S0tLS1tbW1tba2tra2tra2tra2tra2tra2tra2tra2tbW1tbW1tLS0tLOzs7KysbGwsK+vrq2sqqWelpGQj4+Pj4+Pj4+Pj46Lh4OBgICBg4eMj5CRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGTlp2kqaytrq6vsLCxsbKysrOzs7S0tLS1tbW1tba2tra2tra2tra2tra2tra2tra2tra2tbW1tbW1tLS0tLOzs7KysbGwsK+vrq2sqqafmJORkZGRkZGRkZGRkI6KhoKAgICAgoaLj5KTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OUmJ6kqautrq6vsLCxsbKysrOzs7S0tLS1tbW1tba2tra2tra2tra2tra2tra2tra2tra2tbW1tbW1tLS0s7Ozs7KysbGwsK+vrq2sqqafmZWTk5OTk5OTk5OSkY6JhIGAgICAgYSJjpKUlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWWmZ6kqautrq6vsLCxsbKysrOzs7S0tLS1tbW1tbW2tra2tra2tra2tra2tra2tra2tra1tbW1tbW0tLS0s7OzsrKysbGwsK+urq2sqaWfmpaVlZWVlZWVlZSTkYyHg4GAgICAgIKGjJGUlpeXl5eXl5eXl5eXl5eXl5eXl5eXl5eYmp6jqKusra6vr7CwsbGysrOzs7S0tLS0tbW1tbW1tra2tra2tra2tra2tra2tra2tra1tbW1tbW0tLS0s7OzsrKysbGwsK+ura2rqaWfmpiXl5eXl5eXl5aTj4qFgoCAgICAgIGEiY6Tl5iZmZmZmZmZmZmZmZmZmZmZmZmZmZmZm56jp6qsra6vr7CwsbGysrKzs7O0tLS0tbW1tbW1tba2tra2tra2tra2tra2tra2tbW1tbW1tbS0tLSzs7OysrKxsbCwr6+urayrqKSfm5qZmZmZmZmZmJaSjIeDgYCAgICAgICChYuRlpmam5ubm5ubm5ubm5ubm5ubm5ubm5ubnJ6ipqmrrK2ur6+wsLGxsrKys7OztLS0tLW1tbW1tbW1tra2tra2tra2tra2trW1tbW1tbW1tLS0tLOzs7OysrGxsbCwr66urauqp6OfnJubm5ubm5uamJSPiYSBgICAgICAgICBg4eNk5ibnJ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ+hpaiqrK2urq+wsLGxsbKys7Ozs7S0tLS0tbW1tbW1tbW1tba2tra2tbW1tbW1tbW1tbS0tLS0s7Ozs7KysrGxsLCvr66trKuopaKfnp2dnZ2dnJyalpGLhYKAgICAgICAgICAgYOIjpSZnJ6en5+fn5+fn5+fn5+fn5+fn5+fn6ChpKepq6ytrq+vsLCxsbGysrOzs7O0tLS0tLS1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tLS0tLSzs7OzsrKysbGwsK+vrq2sq6qnpKKgn5+fn5+enZuYkoyGgoCAgICAgICAgICAgIGEiY+Vmp6goKGhoaGhoaGhoaGhoaGhoaGhoaGio6aoqqusra6vr7CwsbGxsrKys7Ozs7S0tLS0tLW1tbW1tbW1tbW1tbW1tbW1tLS0tLS0s7Ozs7KysrKxsbCwr6+ura2sqqimpKKhoaGhoaCfnZmTjYeDgYCAgICAgICAgICAgICBhImPlpufoaKjo6Ojo6Ojo6Ojo6Ojo6Ojo6OjpKWnqaqrrK2ur6+wsLGxsbKysrOzs7OztLS0tLS0tLS0tbW1tbW1tbS0tLS0tLS0tLOzs7OzsrKysbGxsLCvr66trayrqaempKOjo6OioqGempSNh4OBgICAgICAgICAgICAgICAgoSJj5acoKKkpKWlpaWlpaWlpaWlpaWlpaWlpaanqKmrrKytrq6vsLCwsbGxsrKys7Ozs7OztLS0tLS0tLS0tLS0tLS0tLS0tLOzs7Ozs7KysrKxsbCwsK+vrq2trKuqqKempaWlpaSjop+alI2Hg4GAgICAgICAgICAgICAgICAgIGEiI6Vm6Cjpaamp6enp6enp6enp6enp6enp6eoqKmqq6ysra6ur6+wsLGxsbGysrKys7Ozs7Ozs7O0tLS0tLS0tLSzs7Ozs7Ozs7KysrKysbGxsLCvr66ura2sq6qpqKinp6empqWin5mTjIeDgYCAgICAgICAgICAgICAgICAgICBhIeNlJqfo6anqKipqampqampqampqampqampqaqqq6usrK2urq+vr7CwsbGxsbKysrKysrOzs7Ozs7Ozs7Ozs7Ozs7Ozs7KysrKysbGxsbCwsK+vrq6trayrq6qqqampqKinpaKemJGLhoOBgICAgICAgICAgICAgICAgICAgICAgYOGi5GYnqOmqKqqqqurq6urq6urq6urq6urq6urq6ysrK2trq6ur6+wsLCwsbGxsbKysrKysrKysrKys7KysrKysrKysrKysbGxsbGwsLCvr6+urq2traysq6urq6qqqailoZyWj4mFgoGAgICAgICAgICAgICAgICAgICAgICAgIGChYmPlZuhpaiqq6ysrK2tra2tra2tra2tra2tra2tra2urq6ur6+vsLCwsLCxsbGxsbGysrKysrKysrKysrKysrKxsbGxsbGxsLCwsK+vr6+urq6tra2tra2srKuqqKSfmZONh4SBgICAgICAgICAgICAgICAgICAgICAgICAgICAgYOHi5GYnqOnqqytrq6urq6vr6+vr6+vr6+vr6+vr6+vr6+vr7CwsLCwsLCxsbGxsbGxsbGxsrKysrKysrGxsbGxsbGxsbGwsLCwsLCwr6+vr6+vr6+urq6trKmmoZyWj4qFg4GAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGChYiNk5mfpKmsrq+wsLCwsLCwsLCwsLCwsLCxsbGxsbGxsbGxsbGxsbGxsbGxsrKysrKysrKysrKysrKysrKysrKxsbGxsbGxsbGxsbGxsbCwsLCvr62rp6Odl5GLh4SBgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYOFiY6UmqClqayvsLGysrKysrKysrKysrKysrKysrKysrOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OysrKysrKysbCuq6ijnpiSjIiEgoGAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBg4aJjpSZn6SprK+xsrO0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tbW1tbW1tbW1tbW1tbS0tLS0tLS0tLS0tLS0tLSzs7Kwrquno52YkoyIhYKBgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGDhomNkpido6errrGztLW1tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra1tLOysK2qpqGblpGMiIWCgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYOFiIyQlZqfpKmsr7K0tba3t7i4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLe3trWzsa+rp6OemJOPioeEgoGAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBgoSGiY2RlpyhpaqtsLO0tre4ubm5urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq5ubi4t7W0sq+sqKSfmpWQjIiFg4KBgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGBg4WHi5CVmZ6jp6qtsLK0tre4ubq6u7u7u7u8vLy8vLy8vLy8vLy8vLy8vLy8u7u7u7q6ubm4t7W0sq+sqaWhnZiTjoqGhIKBgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGDhoqOkpaZnaCkp6qsr7GztLa3uLm5urq7u7u8vLy8vLy8vLy8vLy8u7u7urq5uLi2tbSysK6rqaain5uYlJCMiIWDgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIKEhoqNkJKVl5qcn6GkpqiqrK6wsbK0tba2t7i4uLm5ubm5ubm5ubi4t7e2tbSzsrGvraupp6WjoJ6bmZeUko+MiIWDgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYOGiYyPkZOVlpiam52eoKKjpaaoqaqsra6vsLCxsbKysrOzs7KysrGxsK+urayrqqmnpqSjoZ+enJuZl5aUkpCOi4iFgoGAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBg4aJjI+Rk5WWl5mam5ydnp+goaKjpKWmp6eoqamqqqurq6urq6urq6qqqamop6alpaSjoqGgn56dnJuZmJeWlJKQjouIhYKBgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGChYiMjpGTlZaXmZqbnJ2enp+goaGioqOkpKWlpaampqenp6enp6enp6ampqWlpKSjo6KioaCgn56dnJuamZiXlpSSkI6Lh4SCgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIKEh4uOkJOUlpeZmpucnZ6en6ChoaKio6OkpKSlpaWlpqampqampqampqalpaWlpKSjo6OioqGgoJ+enZycm5mYl5WUkpCNioaDgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYOGio2QkpSWl5iam5ydnp+foKGhoqKjo6SkpaWlpaampqampqampqampqampqWlpaSkpKOjoqKhoKCfnp2cm5qZmJeVk5GPjImFgoCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgoWIjI+Rk5WXmJmbnJ2enp+goaGio6OkpKSlpaWmpqamp6enp6enp6enp6ampqampaWlpKSjo6KioaCgn56dnJuamZiWlJOQjouHhIGAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBg4aKjZCSlJaXmZqbnJ2en6ChoaKjo6SkpaWlpqampqenp6enp6enp6enp6enp6ampqalpaSko6OioqGgoJ+enZybmpiXlZSSj4yJhYKAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhIiLj5GTlZeYmZucnZ6foKChoqKjpKSlpaWmpqanp6enp6ioqKioqKioqKenp6enpqampaWkpKOjoqKhoJ+enp2bmpmYlpWTkI6KhoOBgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICChYmNkJKUlpeZmpucnZ6foKGioqOjpKSlpaampqenp6eoqKioqKioqKioqKiop6enp6ampqWlpKSjo6KhoaCfnp2cm5qYl5WTkY+MiISBgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGDhoqOkJOVlpiZm5ydnp+goKGio6OkpKWlpqamp6enqKioqKioqKioqKioqKioqKenp6empqalpaSko6KioaCfnp2cm5qZl5aUkpCNiYWCgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGEh4uOkZOVl5iam5ydnp+goaGio6OkpaWmpqanp6eoqKioqKipqampqampqKioqKiop6enpqalpaSko6OioaCgn56dnJuZmJaVk5CNioaDgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGEiIyPkpSWl5mam5ydnp+goaKio6SkpaWmpqenp6ioqKioqampqampqampqamoqKiop6enpqampaWkpKOioqGgn56dnJuamJeVk5GOi4eDgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIKFiY2QkpSWmJmanJ2en6CgoaKjo6Slpaampqenp6ioqKipqampqampqampqampqKioqKenp6ampaWkpKOioqGgn56dnJuamZeVlJGPi4iEgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIKFiY2QkpSWmJmanJ2en6ChoaKjo6Slpaamp6enqKioqKmpqampqampqampqampqaioqKenp6ampaWkpKOjoqGgn5+enJuamZeWlJKPjIiEgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIKFiY2QkpSWmJmbnJ2en6ChoaKjo6Slpaamp6enqKioqKmpqampqampqampqampqaioqKinp6ampqWkpKOjoqGgn5+enJuamZeWlJKPjIiEgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIKFiY2QkpSWmJmanJ2en6ChoaKjo6Slpaamp6enqKioqKmpqampqampqampqampqKioqKenp6ampaWkpKOjoqGgn5+enJuamZeWlJKPjIiEgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIKFiY2QkpSWmJmanJ2en6CgoaKjo6Skpaampqenp6ioqKipqampqampqampqampqKioqKenp6ampaWkpKOioqGgn56dnJuamJeVk5GPi4eEgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGEiIyPkpSWl5mam5ydnp+goaKio6SkpaWmpqenp6ioqKioqampqampqampqamoqKiop6enpqampaWkpKOioqGgn56dnJuamJeVk5GOi4eDgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGEh4uOkZOVl5iam5ydnp+goaGio6OkpaWmpqanp6eoqKioqKipqampqampqKioqKinp6enpqalpaSko6OioaCgn56dnJqZmJaUk5CNioaDgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGDhoqNkJKUlpiZmpydnp+foKGioqOkpKWlpqamp6enp6ioqKioqKioqKioqKioqKenp6empqWlpaSjo6KioaCfnp2cm5qZl5aUko+MiYWCgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICChYiMj5KUlZeYmpucnZ6foKGhoqOjpKSlpaampqenp6enqKioqKioqKioqKinp6enpqampaWlpKSjoqKhoKCfnp2cm5mYlpWTkY6Lh4SBgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBg4eKjpCTlJaYmZqbnJ2en6ChoaKjo6SkpaWlpqamp6enp6enp6enp6enp6enp6ampqalpaSkpKOioqGgoJ+enZybmpmXlpSSkI2JhYKBgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgoWIjI+Rk5WXmJmbnJ2enp+goaGio6OkpKSlpaWmpqamp6enp6enp6enp6ampqampaWlpKSjo6KioaGgn56dnJuamZiWlZORjouHhIGAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYOGio2QkpSWl5iam5ydnp6foKGhoqKjo6SkpKWlpaampqampqampqampqampaWlpaSkpKOjoqKhoKCfnp2cm5qZmJeVk5GPjIiFgoGAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIKEh4uOkJKUlpeYmpucnZ6en6CgoaKio6OjpKSkpaWlpaWlpaWlpaWlpaWlpaSkpKSjo6KioaGgoJ+enZybmpmYl5WUko+NiYaDgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGChYiLjpCSlJaXmJqbnJydnp+foKGhoqKio6OjpKSkpKSlpaWlpaWkpKSkpKSjo6OioqGhoKCfn56dnJuamZiXlZSSkI2Kh4SBgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBgoWIi46QkpSWl5iZmpucnZ6en6CgoaGhoqKio6Ojo6OkpKSkpKSko6Ojo6OioqKhoaCgn5+enZ2cm5qZmJaVlJKQjYqHhIKAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYOFiIuOkJKUlZeYmZqbnJydnp6fn6CgoaGhoqKioqKjo6Ojo6OioqKioqKhoaGgoJ+fnp2dnJuamZiXlpWTkY+NioeEgoGAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGDhYiKjY+Rk5WWl5iZmpucnJ2enp+fn6CgoKGhoaGhoaGhoaGhoaGhoaCgoJ+fnp6dnZybm5qZmJeVlJORj4yKh4SCgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBgoSHioyOkJKUlZaXmJmam5ucnZ2enp6fn5+goKCgoKCgoKCgoKCfn5+fnp6dnZycm5qamZiXlpWTkpCOi4mGhIKBgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYKEhoiLjY+Rk5SVlpeYmZqam5ucnJ2dnZ6enp6en5+fn5+enp6enp2dnZycm5uamZmYl5aVk5KQj4yKh4WDgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBg4WHiYuNj5GSlJWWl5eYmZmampubnJycnJ2dnZ2dnZ2dnZycnJybm5qamZmYl5aVlJOSkI+Ni4iGhIKBgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYKDhYeJi42PkJKTlJWWl5eYmJmZmpqampubm5ubm5ubm5qampmZmZiYl5aWlZSTkZCOjYuJhoSDgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBgoOFh4mLjI6PkZKTlJSVlpaXl5iYmJiYmZmZmZmYmJiYl5eXlpaVlJOSkZCPjYyKiIaEg4KBgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGCg4WGiImLjI6PkJGSk5OUlJWVlZaWlpaWlpaWlZWVlZSUk5KSkZCPjYyKiYeGhIOCgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYKDhIWGiImKi42Ojo+QkJGRkpKSkpOTk5KSkpKRkZCQj46NjIuKiIeGhIOCgYGAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYKCg4SFh4iJiYqLjIyNjY6Ojo6Ojo6Ojo2NjIyLiomIh4aFhIOCgYGAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYGCg4OEhYWGh4eIiIiJiYmJiYmJiIiIh4aGhYSEg4KCgYGAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGBgYKCg4ODhISEhISEhISEhISDg4OCgoGBgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA"},katli:{x:651.1,y:395.6,w:677.79,h:447.76,cx:990,cy:608.71,e:.671,gw:128,gh:85,foot:840,hw:181.4,z:"JycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysqKioqKioqKioqKioqKioqKisrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4tLS0tLS0tLS0sLCwsLCwsLCwsLCwsLCwtLi4sLCwsLCwsLCwsLC0tLS0tLS0tLS4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwLy8vLy8vLy4uLi4uLi4uLi0tLS0tLS0tLjA2OjgyLi0tLS0uLi4uLi4uLi4vLy8vLy8vMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjExMTExMTAwMDAwMC8vLy8vLy8vLy8vLy8wMzpES0c+NTAvLy8vLy8vLy8wMDAwMDAwMTExMTEyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyNDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQzMzMzMzIyMjIyMTExMTExMTExMDAwMDAwMDI2PklSVlRNQjgzMTAwMTExMTExMTExMjIyMjIzMzMzMzQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NTU1NTQ0NDQ0MzMzMzMzMzIyMjIyMjIyMjIyNDlCTVVZWlpXUUY8NTMyMjIyMjIzMzMzMzMzNDQ0NDQ1NTU1NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk4ODg4ODc3Nzc2NjY2NjU1NTU1NTQ0NDQ0NDQ0MzMzMzQ2PEdSWVxcXV1cWlVLQDg1NDQ0NDQ0NDQ1NTU1NTU2NjY2Njc3Nzc4ODg4ODk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozo6Ojo5OTk5ODg4ODg3Nzc3NzY2NjY2NjY1NTU1NTU1NjlAS1ZcXl9fX19fXl1YT0Q7NzU1NTY2NjY2NjY3Nzc3Nzg4ODg4OTk5OTo6Ojo7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7PT09PT09PT09PT09PT09PT09PT09PT09PDw8PDs7Ozs6Ojo6OTk5OTg4ODg4ODc3Nzc3Nzc3Nzc4PERPWV9hYWFhYWFhYWFgXFRIPjk3Nzc3Nzc4ODg4ODg5OTk5Ojo6Ojo7Ozs8PDw8PT09PT09PT09PT09PT09PT09PT09PT09Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8+Pj4+PT09PDw8PDs7Ozs6Ojo6Ojo5OTk5OTk5ODg4ODo/SFRdYmNjY2NjY2NjY2NjYl9YTUI7OTk5OTk5OTo6Ojo6Ojs7Ozs8PDw8PT09PT4+Pj8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/QUFBQUFBQUFBQUFBQUFBQUFBQUFBQUBAQD8/Pz8+Pj49PT09PDw8PDw7Ozs7Ozs7Ojo6Ojo6PEJNWGFkZWVlZWVlZWVlZWVlZWViXFFGPjs7Ozs7Ozs7Ozw8PDw8PT09PT4+Pj4/Pz9AQEBBQUFBQUFBQUFBQUFBQUFBQUFBQUFBREREREREREREREREREREQ0NDQ0NDQkJCQUFBQEBAQD8/Pz8+Pj4+PT09PT09PDw8PDw8PDw/RlFdZGdnZ2dnZ2dnZ2dnZ2dnZ2dnZWBWSkE9PDw8PT09PT09Pj4+Pj8/Pz9AQEBAQUFBQkJCQ0NDQ0NDRERERERERERERERERERERkZGRkZGRkZGRkZGRkZGRkVFRUVERERDQ0NCQkJBQUFBQEBAQEA/Pz8/Pz4+Pj4+Pj4+PkJKVmFnaWpqampqampqampqampqampqaWhkW09FQD4+Pj4/Pz8/P0BAQEBAQUFBQUJCQkNDQ0REREVFRUVGRkZGRkZGRkZGRkZGRkZGSEhISEhISEhISEhISEhISEdHR0ZGRkVFRURERENDQ0NCQkJCQUFBQUFAQEBAQEA/Pz9BRU5bZWprbGxsbGxsbGxsbGxsbGxsbGxsbGxrZ19TSEJAQEBAQEFBQUFBQkJCQkNDQ0NERERFRUVGRkZHR0dISEhISEhISEhISEhISEhISkpKSkpKSkpKSkpKSkpKSUlJSEhIR0dHRkZGRUVFRURERERDQ0NDQkJCQkJCQUFBQUNIU19obW5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubWtjWExFQ0NDQ0JCQ0NDQ0RERERFRUVFRkZGR0dHSEhISUlJSkpKSkpKSkpKSkpKSkpKTExMTExMTExMTExMTExMS0tKSkpJSUlISEhHR0dHRkZGRUVFRUVERERERERDQ0NDRkxYZGxvcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBuaF1RSUhIRkVEREVFRUVFRkZGR0dHR0hISElJSUpKSktLTExMTExMTExMTExMTExMTk5OTk5OTk5OTk5OTk5NTU1MTEtLS0pKSklJSUlISEhHR0dHR0ZGRkdISEdFRUZJUFxob3JycnJycnJycnJycnJycnJycnJycnJycnJycnJycWxiV1FPTUpHR0ZHR0dHR0hISElJSUlKSkpLS0tMTE1NTU5OTk5OTk5OTk5OTk5OUVFRUVFRUVFRUVBQUE9PT05OTk1NTExMS0tLS0pKSklJSUlISEhISkxPTkpISExVYWxydHV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dHNvaGBZVFBNSklISUlJSUlKSkpLS0tLTExMTU1OTk5PT09QUFBRUVFRUVFRUVFRU1NTU1NTU1NTU1JSUlFRUFBQT09PTk5OTU1NTExMS0tLS0pKSktNT1NVU05MT1lmcHV2d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d2c25mXVhUUE1LS0tLS0tLTExMTU1NTk5OT09PUFBQUVFSUlJTU1NTU1NTU1NTVVVVVVVVVVVVVVRUU1NTUlJRUVFQUFBPT09OTk5OTU1NTUxMTVBTVlhYV1RVXmt0eHl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eHdyamFbV1RRTk1NTU1NTk5OTk9PT1BQUFFRUVJSU1NTVFRVVVVVVVVVVVVVV1dXV1dXV1dXVlZWVVVUVFRTU1NSUlFRUVFQUFBPT09PTk9QU1ZZWltbXF9mcHd6e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t6dm5lX1tYVFFQT09PT1BQUFFRUVFSUlNTU1RUVFVVVlZWV1dXV1dXV1dXWVlZWVlZWVlZWFhXV1dWVlVVVVRUVFNTU1JSUlFRUVFRUVNWWlxdXV1fZW51e319fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fHlyaWJeW1hVUlFRUVFSUlJTU1NUVFRVVVVWVldXV1hYWVlZWVlZWVlZXFxcXFxbW1tbWlpZWVhYWFdXV1ZWVVVVVVRUVFNTU1NUV1pdXl9fX2Blb3l+f3+AgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAf398dm1kYF5bWFZUU1NUVFRUVVVVVlZXV1dYWFhZWVpaW1tbW1xcXFxcXl5eXl5eXV1cXFxbW1paWllZWFhYV1dXVlZWVVVVVldaXWBhYWFhYWNpdX6BgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKBf3hsZGFgX1xZV1ZWVlZWV1dXWFhYWVlaWlpbW1xcXF1dXl5eXl5eYGBgYGBgX19eXl1dXVxcW1tbWlpaWVlZWFhYV1dYWl5hY2NkZGRkZGVrd4CDhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEgn1wZ2RkY2JgXFpYWFhYWVlZWlpaW1tbXFxdXV1eXl9fYGBgYGBgYmJiYmJiYWFgYF9fX15eXV1dXFxbW1taWlpaWlteYWRlZmZmZmZmZmdseICDhYaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaFg31yaWZmZmZlY2BdW1paWltbW1xcXV1dXl5fX19gYGFhYmJiYmJiZGRkZGRkY2NiYmFhYGBgX19eXl5dXV1cXFxdXmFkZ2hoaGhoaGhoaGlueICDhYeIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIeFg31za2hoaGhoZ2ZkYV5dXV1dXV5eXl9fYGBgYWFiYmNjY2RkZGRkZmZmZmZlZWVkZGNjYmJiYWFgYGBfX19eX2BiZWhpampqampqampqamtveH+DhYeJioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqJiIeFgn10bGpqampqamppZ2RiYF9fX2BgYGFhYmJiY2NkZGVlZWZmZmZmaWlpaGhnZ2dmZmVlZGRkY2NiYmJhYWFhY2Voa2xsbGxsbGxsbGxsbG1xeH6ChYeJi4yMjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2MjIuKiIaEgX11bm1sbGxsbGxsbGpoZWNiYWJiYmNjZGRkZWVmZmZnZ2hoaWlpa2tramppaWloaGdnZmZmZWVkZGRjY2RmaWxtbm5vb29vb29vb29vb29yeH6BhIaJi42Oj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+OjYyKh4WDgHx1cG9vb29vb29vbm5ta2lmZGRkZGVlZmZmZ2doaGhpaWpqa2trbW1tbGxra2tqamlpaGhoZ2dmZmZmZ2lsb3BxcXFxcXFxcXFxcXFxcXFzeH2Ag4aIi42PkJGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkJCPjYuJh4SCgHx2cnFxcXFxcXFxcXFxcG9saWdnZmdnaGhoaWlqampra2xsbW1tb29vbm5tbW1sbGtrampqaWloaGlqbXByc3Nzc3Nzc3Nzc3Nzc3Nzc3N1eHx/goWIio2PkZKTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OSkpCPjYqIhoSBf3x3dHNzc3Nzc3Nzc3Nzc3JycG1raWlpampqa2tsbG1tbW5ub29vcXFxcHBwb29ubm1tbGxsa2trbG1wc3R1dXV1dXV1dXV1dXV1dXV1dXV2eXx+gYSHioyPkZOVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZSTkpCOjIqHhYOAfnt4dnV1dXV1dXV1dXV1dXV1dHNxbmxsbGxsbW1ubm9vb3BwcXFxdHNzc3JycXFwcG9vbm5ubW5vcXR2d3d3d3d3d3d3d3d3d3d3d3d3d3d4eXt+gIOGiYuOkZOVl5eXmJiYmJiYmJiYmJiYmJiYmJiYmJeXlpWUkpCNi4mGhIKAfXt5eHd3d3d3d3d3d3d3d3d3d3d2dHFvbm5ub29wcHFxcnJyc3N0dnV1dXR0c3NycnFxcXBwcHJ0d3h5eXl5eXl5eXl5eXl5eXl5eXl5eXl6ent9gIKFiIuNkJOVl5mZmpqampqampqampqampqampqamZmYl5WTkY+MioiGg4F/fXt6enl5eXl5eXl5eXl5eXl5eXl5eXdzcXBxcXFycnNzdHR1dXV2eHh3d3Z2dXV0dHRzc3JydHd6e3x8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx9f4KEh4qNj5KVl5mbnJycnJycnJycnJycnJycnJybm5qZl5WSkI6MiYeFg4B/fXx8fHx8fHx8fHx8fHx8fHx8fHx8e3p2c3Jzc3N0dHV1dnZ3d3h4enp5eXh4d3d3dnZ1dXR1d3t9fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+f4GEhomMj5GUl5mbnZ6enp6enp6enp6enp6enp2dnJqYlpSSj42LiYaEgoB/fn5+fn5+fn5+fn5+fn5+fn5+fn5+fXt3dXR1dXZ2dnd3eHh5eXp6fHx7e3p6enl5eHh3d3d3eXx/gICAgICAgICAgICAgICAgICAgICAgICAgICAgIGDhoiLjpCTlpmbnZ+goKCgoKCgoKCgoKCgn56dnJqYlZORj4yKiIaEgoGAgICAgICAgICAgICAgICAgICAgIB/fXt4d3d3d3h4eXl6enp7e3x8fn5+fX18fHt7enp6eXl5enx/gYKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoODhYeKjZCSlZibnZ+hoqKioqKioqKioqKhoJ+dm5mXlZKQjouJh4WEg4KCgoKCgoKCgoKCgoKCgoKCgoKCgoGAfXt5eXl5eXp6e3t8fH19fn5+gICAf39+fn19fXx8e3t7e31/goSEhISEhISEhISEhISEhISEhISEhISEhISEhISFhoeJjI+SlJeanZ+ho6SkpaWlpaWkpKOioZ+dm5iWlJGPjYuJh4WFhISEhISEhISEhISEhISEhISEhISEhIKAfXt6e3t7fHx9fX1+fn9/gICAgoKCgoGBgIB/f35+fX19fX1/goSGhoeHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4iJi46RlJaZnJ+ho6Wmp6enp6ampaSioJ6cmpeVk5GOjIqIh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4aGhYKAfnx8fX19fn5/f4CAgYGBgoKChISEhIODgoKBgYGAgH9/f39/goSHiImJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJi42Qk5WYm56ho6WnqKmpqainpaSioJ2bmZeUkpCOjIqJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYiHhYKAf35/f3+AgIGBgYKCg4OEhISEhYaGhoaFhYSEg4OCgoKBgYCBgoSHiYqLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4qKioyPkpWXmp2goqWnqaqqqqmnpaOhn52amJaUkY+NjIuLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4mHhYKBgICBgYKCgoODhISFhYWGhoaGh4iJiIiHh4aGhoWFhISDg4OCg4SHiYyNjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2LioyOkZSXmZyfoqSnqaurqqmnpaOgnpyal5WTkY+OjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjIqHhYOCgoODg4SEhYWFhoaHh4iIiYiHiYqLi4qKiYmIiIeHh4aGhYWFhIWHiYyOj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Ni4uNkJOWmZueoaSmqausqqmmpKKgnZuZlpSSkI+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+OjIqHhYSEhYWFhoaGh4eIiImJioqKi4qJiouNjYyMi4uLioqJiYiIiIeHh4aHiYyPkJGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGPjIuNj5KVmJqdoKOmqKqrqqimo6GfnJqYlpORkJGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGPjImHhoaGh4eIiIiJiYqKi4uLjIyNjYuKi42Oj4+Ojo2NjIyMi4uKioqJiYmJiYyOkZOTlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJOSjouMj5GUl5qcn6Klp6qqqaeloqCenJmXlZORkJKTlJSUlJSUlJSUlJSUlJSUlJSUlJSTk5GPjIqIiIiJiYqKiouLjIyMjY2Ojo+Pj42LjY6QkZGRkJCPj46OjY2NjIyMi4uLi4yOkZSVlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaVkIyMjpGTlpmcnqGkp6mqqKakop+dm5iWlJKQkZSWlpaWlpaWlpaWlpaWlpaWlpaWlpaVlJGOjIuKiouLjIyMjY2Njo6Pj5CQkZGRkI6Njo+Rk5OTkpKSkZGQkI+Pj46Ojo2NjY2OkZSWl5iYmJiYmJiYmJiYmJiYmJiYmJiYmJiXk46LjZCSlZibnqCjpqipp6WjoZ6cmpiVk5GQk5aYmJiYmJiYmJiYmJiYmJiYmJiYmJeWlJGOjYyMjY2Njo6Pj4+QkJGRkpKSk5OTkY+OkJCSlZaVlZSUlJOTkpKRkZGQkJCPj4+PkZOWmZqampqampqampqampqampqampqampqalpCMjI+SlJeanZ+ipaeop6SioJ6bmZeVkpCQlJiampqampqampqampqampqampqampmWk5GPjo+Pj5CQkJGRkZKSk5OTlJSVlZaVkpCQkZGTlpeYl5eWlpWVlZSUk5OTkpKSkZGRkZOWmZucnJycnJycnJycnJycnJycnJycnJybmJKNjI6RlJaZnJ+hpKanpqShn52bmJaUkZCQlJqcnJycnJycnJycnJycnJycnJycm5mWk5GRkZGRkpKSk5OTlJSVlZWWlpeXmJiWk5GRk5OUlpmampmZmJiXl5eWlpWVlZSUlJOTk5SWmJudnp+fn5+fn5+fn5+fn5+fn5+fnp6cmZOOjo6Qk5aYm56ho6ampaOhnpyal5WTkY+QlZqdnp6fn5+fn5+fn5+fn5+fn56dm5mWlJOTk5OUlJSVlZWWlpeXl5iYmZmampmWlJOTlJSVl5qcnJybm5qampmZmJiYl5eWlpaVlZWWmJueoKGhoaGhoaGhoaGhoaGhoaGgoJ+dmZSQj5CRkpWXmp2goqWlpKKgnZuZl5STkZCRlZqdnqCgoaGhoaGhoaGhoaGhoaCem5iWlZWVlZaWlpeXmJiYmZmZmpqbm5ycnJqXlZSUlpaWl5qdnp6enZ2cnJybm5qampmZmZiYmJeYmZueoKKjo6Ojo6Ojo6Ojo6Ojo6OioJ6cmZWSkpKSk5SXmZyfoqSlo6GfnZqYlpSTkpKTlpmcnqChoqOjo6Ojo6Ojo6OjoqCem5iXl5eYmJiZmZmampqbm5ycnJ2dnp6enZqXlpaWl5eXmJqdoKCgoJ+fnp6enZ2dnJybm5uampqampudoKOkpaWlpaWlpaWlpaWlpaSioJ6bmZaVlJSUlJWXmZueoaOkoqCenJqYlpWUlJSVl5mbnZ+ho6SlpaWlpaWlpaWko6Cdm5qZmZqampubm5ycnJ2dnp6en5+goKCgnpqYl5eXmZmZmZqdoaKjoqKhoaGgoJ+fn56enp2dnZycnJyeoKOlp6enp6enp6enp6enpqSioJ2bmZiXl5eXlpeXmZudoKKjoqCdm5mYl5eXl5eXmJmbnZ+ho6Wmp6enp6enp6elo6CdnJycnJydnZ2enp6fn5+goKGhoaKio6KhnZqZmZmZmpqampudoKOlpaSkpKOjoqKioaGgoKCfn5+fnp6foKOlqKmpqqqqqqqpqamopqShn52bmpqZmZmZmZmZmpudn6GioZ+dm5qZmZmZmZmZmpqbnJ6goqSmqKmpqampqailoqCenp6enp+fn6CgoKGhoqKio6OjpKSlpaShnZuampqanJycnJydn6Omp6empqalpaSkpKOjo6KioqGhoaGgoaOlqKqrrKysrKyrq6qopaOhn52dnJycnJycnJubnJydn6GhoJ6dnJycnJycnJycnJydnZ6goqSmqKmrq6yrqqiloqGgoKChoaGioqKjo6OkpKSlpaampqenpqSgnZycnJycnZ2dnZ2en6Kmqampqaiop6enpqampaWlpKSko6Ojo6OlqKutrq6urq6tq6mnpaOhoJ+fn56enp6enp6enp6en6ChoJ+enp6enp6enp6fn5+fn6CgoqOlp6mrrK2sqqelo6Kjo6OjpKSkpaWlpqamp6enqKipqamppqOfnp2dnZ2dn5+fn5+fn6Glqaurq6uqqqqpqamoqKenp6empqalpaWmqKqtr7CwsK+tq6mnpaOioqGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoqKio6OlpqiqrK2sqqempaWlpaampqanp6eoqKipqaqqqqurq6uppaGfn5+fn5+foKCgoKCgoKGkqKutrq2traysq6urqqqqqampqaioqKeoqKqtsLGysa+tq6mnpaWkpKSkpKSko6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6OjpKSkpKSkpKSlpaWmp6iqrK2sqqinp6eoqKipqampqqqqq6urrKytra2urauopKGhoKCgoKCgoqKioqKioqKjpqqtr7Cwr6+urq6tra2srKyrq6urqqqqqqutsLKysa+tqqmop6enp6empqampqampqampqampqampqampqampqampqampqenp6enp6eoqKmqq6ysqqqqqqqqq6urq6ysrK2tra6urq+vsLCvrqqmo6KioqKioqKio6Ojo6Ojo6Okpaisr7GysrGxsbCwsK+vr66urq6tra2srKytr7KysK6tq6qqqqqqqampqampqampqaioqKioqKioqKioqKipqampqampqampqaqqqqqqqqurrK2srKysrK2tra2urq6vr6+wsLCxsbGysrGwrKilpKOjo6Ojo6OjpaWlpaWlpaWlpaeqrrGztLS0s7OzsrKysbGxsLCwsK+vr6+vsLGysK+ura2trKysrKysrKysq6urq6urq6urq6urq6urq6urq6urq6ysrKysrKysra2tra2urq6urq+vr6+wsLCwsbGxsrKys7OztLS0s7GuqqelpaWlpaWlpaWlpqampqampqamp6eoq6+ztba2tra1tbW0tLSzs7OzsrKysrGxsbKysbCwsK+vr6+vr6+urq6urq6urq6urq6urq6urq6urq6urq6urq6urq+vr6+vr6+wsLCwsLGxsbGysrKys7Ozs7S0tLW1tba2tra1s7CsqKenpqampqampqamqKioqKioqKioqKioqq2xtLe4uLi4uLe3t7a2tra1tbW0tLS0tLSzs7OzsrKysrKysbGxsbGxsbGxsbGxsLCwsLCwsLCwsbGxsbGxsbGxsbGxsrKysrKys7Ozs7O0tLS0tLW1tba2tra3t7e4uLi4uLe1sa2qqKioqKioqKioqKioqqqqqqqqqqqqqqqqqquusrW4uru7urq6urm5ubi4uLe3t7e2tra2trW1tbW1tbS0tLS0tLS0tLOzs7Ozs7Ozs7Ozs7Ozs7Ozs7O0tLS0tLS0tLS1tbW1tbW2tra2tre3t7e4uLi5ubm5urq6u7u6uLayrquqqqqqqqqqqqqqqqqqq6urq6urq6urq6urq6usr7K2ubu8vb29vLy8u7u7urq6urm5ubm5uLi4uLi3t7e3t7e3t7a2tra2tra2tra2tra2tra2tra2tra2tra3t7e3t7e3t7i4uLi4ubm5ubm6urq6u7u7vLy8vb29vLu5trOvraurq6urq6urq6urq6urra2tra2tra2tra2tra2trrCzt7q9vr+/v7++vr6+vb29vLy8vLy7u7u7u7q6urq6urq5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubq6urq6urq7u7u7u7y8vLy8vb29vr6+vr+/v7++vbq3s7Cura2tra2tra2tra2tra2trq6urq6urq6urq6urq6urq+xs7e6vb/AwcHBwcHAwMDAv7+/v76+vr6+vb29vb29vLy8vLy8vLy8vLy8vLu7u7u7u7u8vLy8vLy8vLy8vLy8vb29vb29vr6+vr6/v7+/wMDAwMHBwcHBwb+9u7e0sa+urq6urq6urq6urq6urq6usLCwsLCwsLCwsLCwsLCwsLCwsbS3ur7AwsPDw8PDw8PCwsLCwcHBwcHAwMDAwMC/v7+/v7+/v7+/vr6+vr6+vr6+vr6+vr6+v7+/v7+/v7+/v8DAwMDAwMHBwcHBwsLCwsPDw8PDw8PCwL67t7SxsLCwsLCwsLCwsLCwsLCwsLCwsbGxsbGxsbGxsbGxsbGxsbGxsbK0t7q9wMLExcXGxsXFxcXExMTExMPDw8PDw8LCwsLCwsLCwcHBwcHBwcHBwcHBwcHBwcHBwcHBwsLCwsLCwsLDw8PDw8PExMTExMXFxcXFxsXFxMLAvrq3tLKxsbGxsbGxsbGxsbGxsbGxsbGxs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztLe5vcDCxMbHx8jIyMfHx8fHxsbGxsbGxcXFxcXFxcXExMTExMTExMTExMTExMTExMTExMTExMXFxcXFxcXFxsbGxsbGx8fHx8fIyMjHx8bEwsC9ure1s7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztLS0tLS0tLS0tLS0tLS0tLS0tLS0tLW3uby/wsTGx8nJysrKysrJycnJycnIyMjIyMjIx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHyMjIyMjIyMnJycnJycrKysrKycnIxsTCv7y5t7W1tLS0tLS0tLS0tLS0tLS0tLS0tLS0tra2tra2tra2tra2tra2tra2tra2tra2t7i7vsDDxcfJysvMzMzMzMzMzMvLy8vLy8vKysrKysrKysrKysrKysrKysrKysrKysrKysrKysvLy8vLy8vMzMzMzMzMzMvKycfGw8G+u7m3tra2tra2tra2tra2tra2tra2tra2tra2t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7i5ury/wsTGyMrLzM3Ozs7Ozs7Ozs7Ozs3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Ozs7Ozs7Ozs7Ozs3My8rIx8TCv7y6ubi3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubq7vcDCxcfJy8zNzs/P0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQz8/OzczLycfFwsC+vLq5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5urq6urq6urq6urq6urq6urq6urq6urq6urq6urq7u72+wMPFx8nLzM3Oz9DR0dLS0tLT09PT09PT09LS0tLS0tLS0tLS0tLT09PT09PT09LS0tLR0dDPz83My8nHxcPAvr27u7q6urq6urq6urq6urq6urq6urq6urq6urq6urq6vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy9vb/AwsTHyMrMzc7P0NHS0tPT09TU1NTU1NXV1dXV1dXV1dXV1dXU1NTU1NTT09PS0tHQz87NzMrJx8XCwb++vby8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vr6+v8DCxMXHycvMzc7P0NHS0tPT1NTU1dXV1dXV1dXV1dXV1dXV1NTU09PS0tHQz8/NzMvJx8bEwsG/vr6+vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7/AwcLDxMbHycrMzc7P0NDR0dLS09PT1NTU1NTU1NTU09PT0tLR0dDQz87NzMrJx8bEw8LBwL+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/wMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBwcHBwsLDxMXHyMnKy8zNzs7Pz9DQ0NHR0dHR0dHQ0NDPz87OzczLysnIx8XEw8LCwcHBwcDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCw8PDxMXFxsfIyMnKysvLzMzMzMzMzMzMy8vKysnJyMfGxcXExMPDwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PExMTExMTExMXFxcXGxsbHx8fHx8fHx8fHx8bGxsbFxcXExMTExMTExMPDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PD"},jamun:{x:487.49,y:367.12,w:809.1,h:464.44,cx:990,cy:560.52,e:.674,gw:128,gh:73,foot:827,hw:126.9,z:"c3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3V4fH5/f3+AgICAf39/f39/f39/f35+fXx6eXd1c3BubGppZ2ZlZWVlZWVmZ2hqbG5wcnR2eHp7fX5+f39/f39/f39/f4CAgICAgICAgICAgICAgICAgICAc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3V4fH5/f3+AgH9/f39/f39/f359fHp3dHFuamZiX1xZVlRSUE9OTk5OTk5PUFFTVVhbXmFlaWxwc3Z5e31+f39/f39/f39/f4CAgICAgICAgICAgICAgICAc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3V4fH5/f39/f39/f39/f359e3l1cW1oY11ZVFBNSkdFQ0JAPz8+Pj4+Pj4/P0BBQkRGSUxPU1dcYWZrcHR4enx+f39/f39/f39/gICAgICAgICAgICAgICAc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3V4fH5/f39/f39/f359fHl1cGtlXlhTTkpGQ0E/Pj08Ozs6Ojo6Ojo6Ojo6Ojo6Ozs8PT9AQkVITFFXXGNpb3R4e31+f39/f39/f3+AgICAgICAgICAgICAc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3V4fH5/f39/f39+fXp3cmxlXldRTEdEQT8+PTw8Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozw8PT4/QUNGSk9VXGNqcHV5fH5/f39/f39/f4CAgICAgICAgICAc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3V4fH5/f39/fn16dnBpYVlTTUhFQkA/Pj4+PT09PT09PT09PT09PT09PT09PT09PT09PT09PT4+Pj9AQURHS1FXX2ZudHl8fn9/f39/f3+AgICAgICAgICAc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3V4fH5/f359enVvZ19XUEtHREJBQUBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEFCQ0ZJTlVdZW10eXx+f39/f39/f4CAgICAgICAc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3V4fH5/fnt3cGhfV1BLR0VEQ0NCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQ0NDQ0RFR0pOVV1lbnV6fX9/f39/f3+AgICAgICAc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3V4fH18eXJqYVlSTElHRkVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRkZGRkZGRkZGRkdIS1BWX2hwd3t+f39/f39/gICAgICAc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3V4enp2bmVcVU9LSUhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISUpKS0xMTExMS0pJSUhISUtOUlpibHR6fX9/f39/f4CAgICAc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3R2dnJrYVlSTkxLSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKS0xNT1FTVVZXV1dWVFJQTkxLS0tMTVFWXmhxeHx+f39/f3+AgICAc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3JxbmdfV1JPTk1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1OUFNWWV1fYWNjZGNiYF5bV1RRT05NTU5RVVxlbnZ8fn9/f39/gICAc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3NycW5qZF1XU1FQUE9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09QUFFUWFxgZGdpa2xsbWxramhlYl5ZVVJQUFBQUlVbY211e35/f39/f4CAc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3JxbWhiXFdUU1JSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJTVFdcYWZpbG5vcHFxcXFxcG9tamdjXVlVU1JSU1RWW2NsdXt+f39/f3+Ac3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3NzcnFuaGJcWFZVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXWl5kaWxvcHJyc3N0dHNzc3Jxb21qZmBbV1VVVVVWWFxkbXZ7fn9/f39/c3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3NycW5pY11aWFhXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXWFhbYGVqbnByc3R0dXV1dXV1dHRzcnFva2dhXFlYV1dXWFpeZW52fH5/f39/c3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nyb2tlYFxbWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlxgZWpucHJzdHV1dnZ2dnZ2dnV0dHNxb2xnYl1bWlpaWltcYGdweH1/f39/c3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3JwbGdiX11dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXmBkaW1wcnN0dXZ2d3d3d3d3d3Z1dXRzcW5rZmFeXV1dXV1dX2Nqc3p+f39/c3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3NzcnFuamVhYF9fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fYGBfX19fX19fYGNobG9xc3R1dnd3d3h4eHh4d3d2dnVzcnBtaWVhYF9fX19fYGJmbXV7fn9/c3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3NzcnBsaGRjYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJjY2RkZGRkZGNjYmJiY2ZqbnBydHV2d3d4eHh4eHh4eHd3dnV0c3Fva2dkYmJiYmJiYmNlanF4fX9/c3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3NycW9rZ2VlZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZWVlZmdpamtsbW1sa2poZ2ZmZmhrbnFzdHV2d3d4eHh5eXl4eHh3dnZ0c3JvbWlmZWRkZGRkZGVmaG51e35/c3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3NycW5raGdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnaGlrbXBzdXd4eXl4d3Vyb21ramptb3FzdHV2d3h4eHl5eXl4eHh3dnZ1c3JwbWtoZ2dnZ2dnZ2dnaWxyeX1/c3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3NycG5rampqampqampqampqampqampqampqampqampqamprbXB0eHt/gYOEhISDgoB+e3dzcG5ucHFzdHV2d3d4eHl5eXl4eHh3dnZ0c3Jwbmxqampqampqampqamxxd3x/c3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3NycG5tbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbW5xdHl+goWHiYqKi4uKioiHhIF9eHRycXFzdHV2d3d4eHh4eHh4eHd3dnV0c3Jwb21tbGxsbGxsbGxsbG1wdnt+c3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3NycXBvb29vb29vb29vb29vb29vb29vb29vb29vb29vcXN4fYKGiYuMjY6Ojo6OjY2MioiFgXx3dHNzdHV1dnd3eHh4eHh4d3d2dnV0c3JxcG9vb29vb29vb29vb29xdXp+c3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3NzcnJycXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcnJzdXp/hIiLjI6Oj5CQkJCQj4+OjYyKh4N+eXV0dHV1dnZ3d3d3eHd3d3d2dXV0c3NycnJycXFxcXFxcXFxcnJzdXp9c3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHV3eoCFiYuNjo+QkZGRkZGRkZCQj46Ni4iEfnl2dXV2dnZ3d3d3d3d3d3d2dnV1dXR0dHR0dHR0dHR0dHR0dHR1d3p9c3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3R1dnd3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3h7f4SJi42PkJGRkpKSkpKSkpKRkI+OjYuIg356eHd3d3h4eHh4eHh4eHh3d3d3d3d3d3d3d3d3d3d3d3d3d3d3eHt9c3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3NzdHV3eHl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5ent+g4iLjY+QkZGSkpOTk5OTk5KSkZCPjo2KhoJ9e3p5eXp6enp6enp6enp6eXl5eXl5eXl5eXl5eXl5eXl5eXl6enx+dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXd5e3x8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fH6BhomMjo+QkZKTk5OUlJSUk5OSkpGQj42LiYWAfnx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fH1+eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eXp8fn5/f39/f39/f39/f39/f39/f39/f39/f39/f4GEh4uNjpCRkpKTk5SUlJSUlJOTkpKRj46MioaDgH9/f39/f3+AgICBgYGAgIB/f39/f39/f39/f39/f39/f39/f39/fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fX5/gIGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgoOFiIuNj5CRkpOTlJSUlJSUlJSTkpKRkI6NioiFgoKBgoKDhIWGh4iJiYmIh4aFg4KCgYGBgYGBgYGBgYGBgYGBgYGAf39/f39/f39/f39/f39/f39/f39/f39/f39/f39/gICCg4SEhISEhISEhISEhISEhISEhISEhISEhISEhIWHiYuNj5CRkpOTlJSUlJSUlJSTkpKRkI6Ni4iGhYSFhYeJjI6Rk5WVlpWUk5GOi4mHhYSEhISEhISEhISEhISEg4OCgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYKEhYaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGh4eIiouNj5CRkpKTk5SUlJSUlJOTkpKRkI6Ni4mIh4iJjI+Tl5udn6GioqKhn52al5OPi4mHh4aGhoaGhoaGhoaGhoSDgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgoOFh4mJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmKi4yNj5CRkpKTk5OUlJSUk5OTkpGQj46Ni4qKi42QlZqeoqWnqKmpqampqKakoZ6ZlJCMiomJiYmJiYmJiYmJiIaEgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoSGiYuMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjY6OkJGRkpOTk5OTk5OTk5OSkpGQj46NjY2NkJSZnqOmqaqrrK2tra2trKuqqKainpiTj42MjIyMjIyMjIyLioeEgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCg4SHi42Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Pj4+QkZKTlJWWlpaVlZSUk5OTk5KSkZGQkI+Pj5CSlpyhpqmrrK2urq+vr6+vrq6trKuopaCblZGPjo6Ojo6Ojo6OjIiFg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4SHjI+QkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZKSlJaYmpyen6CgoJ+dnJqYlpWUk5OSkpKSkZGRkpOXnaKnqqytrq+wsLCxsbCwsLCvrq2sqaahnJaTkZGRkZGRkZGQjYmFg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4WIjJGTk5SUlJSUlJSUlJSUlJSUlJSUlJSUlZeZnKCkp6mrra2trayqp6ShnZqXlpWUlJSUlJSUlZidoqeqrK6vsLCxsbKysrKxsbGwr6+trKqmoZyXlZSUlJSUk5ORjomFhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhIWHjJGVlpaWlpaWlpaWlpaWlpaWlpaWlpeYm5+jqK2ws7W2t7i4t7e1s7CtqaSfm5mXlpaWlpaXmJyhpqqsrq+wsbGysrKzs7OysrKxsLCvrayppaCbmJeWlpaWlpWTjomFhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhIWHjJKWmJmZmZmZmZmZmZmZmZmZmZmZmpyfpKmvs7a5u7y8vb29vb28u7m3s6+qpJ+cmpmZmZmanJ+kqKutrrCxsbKys7Ozs7Ozs7KysbCvrq2rqKOfm5mZmZmZmJeTjoiFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWHi5GXmpubm5ubm5ubm5ubm5ubm5ycnqKnrbO3ury9vr/AwMDAwMC/vr28urezrqiinpycm5ycnqKmqqyur7CxsrKzs7S0tLS0s7OysrGwr66sqaahnpycm5ubmpiTjYiFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWHipCWm52enp6enp6enp6enp6enp+gpKqwtbm8vr/AwcHBwsLCwsHBwcC/vry5tbCqpKCfnp6foaSoqq2usLGxsrOztLS0tLS0tLOzsrGwr66sqqejoJ+enp6dnJiSjIeGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGiY+Vm5+goKGhoaGhoaGhoaGhoaKlqrG2ur2+wMHBwsPDw8PDw8PDwsHBwL69uraxq6WioaGho6Woq62usLGysrOztLS0tLS0tLOzsrGxr66tqqiloqGhoaCfnZeRi4eGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaHiI2Ump+io6Ojo6Ojo6Ojo6OjpKaqsLa6vb/AwcLDw8TExMTExMTEw8PCwcC/vbq2saumpKOkpaapq62usLGysrOztLS0tLS0tLOzsrGxr66tq6impKSjo6KgnJaPiYeGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoeHiIuRmJ+jpaWmpqampqampqamp6qvtbm8v8DBwsPExMXFxcXFxcXFxMTDwsHAv726ta+qp6amp6ipq62ur7CxsrOztLS0tLS0s7OzsrGwr66sq6mnpqampaOgm5SNiYeHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHiIqPlp2ipqeoqKioqKioqampqq6zuLy+wMHCw8TExcXGxsbGxsbFxcTEw8LBwL68uLOuqqmpqamqq62ur7CxsrKzs7O0tLSzs7OysrGwr66sq6qpqaiopqOfmJGLiIeHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHiImNk5qhpaiqq6urq6urq6usrbG2ur2/wMLDxMTFxcbGxsbGxsbGxsXExMPCwL+9uraxrayrq6usrK2ur7CxsbKys7Ozs7Ozs7KysbCwr66trKyrq6qppqKclY6KiIiHiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiImLkJeepKirrK2urq6urq6usLO3u72/wcLDxMXFxsbHx8fHx8fGxsXFxMPCwb++u7izsK6urq6urq6vr7CxsbKysrKzs7OysrKxsbCwr6+urq6trauppaCZkoyJiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiImKjpSboaeqra+wsLCwsLCxsrW4u77AwcLDxMXGxsbHx8fHx8fGxsbFxMPCwcC+vLm1srGwsLCwsLGxsbGxsrKysrOzs7OzsrKysrGxsbGwsLCvrquoo52Wj4uJiYiIiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmKjJCXnqSpra+xsrOzs7OztLa5vL7AwcLDxMXGxsbHx8fHx8fHxsbFxMPCwcC+vLm2tLOzs7Ozs7Ozs7Ozs7O0tLS0tLS0tLSzs7Ozs7OzsrGwrqqmoJmSjYqJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmKi46TmqGmq66xs7S1tbW2tri6vL7AwcLDxMXFxsbHx8fHx8fGxsbFxMPCwcC+vLq4tra2tra2tra2tra2tra2tra2tra2tra2tra2tbW0s7KvrKijnJWPjIqJiYmJioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioyQlp2jqK2ws7W2t7i4uLm6vL6/wcLDxMXFxsbGx8fHx8bGxsXFxMPCwb++vLq5ubi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4t7e1s7GuqqWfmJKNi4qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKi4uOkpifpaqusbS2uLm6uru8vb6/wMLDw8TFxcbGxsbGxsbGxcXEw8PCwL++vby7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7urq5uLe1sq+rp6GblI+Mi4qKioqKi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uMj5Saoaerr7K1t7m7vL29vr+/wMHCw8TExcXFxsbGxsXFxcTEw8LBwMC/vr6+vb29vb29vb29vb29vb29vb29vb29vb29vLu6uLazsK2oo52WkI2Li4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uMjZCWnKKorLCztri6vL2+v8DAwcLCw8PExMXFxcXFxcXFxMTDw8LCwcHBwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMC/v769vLu5t7SxramknpiSjoyLi4uLi4uLjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjI6Sl52jqa2ws7a5u72+v8DBwsPDxMTExcXFxcXFxcXFxcTExMTDw8PDw8PDw8PDw8PDw8PDw8PDw8PDwsLCwsHBwL+9u7m3tLGuqqWfmZOPjYyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjI2Pk5iepKmtsbS2ubu9v8DBwsPExMXFxsbGxsbGxsbGxsbGxsbFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxMTDw8LAv728ure1sq6rpqCalJCOjYyMjIyMjIyMjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2OkJSZn6WprbG0trm7vb/AwsPExcbGx8fHx8jIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjHx8fHx8bGxcTDwsG/vby6t7Wyr6umoZuVkY6NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjpCUmZ+lqa2xtLa5u72+wMHDxMXGx8fIyMnJycrKysrKysrKysrKysrKysrKysrKycnJycjIx8bFxMPCwL+9u7m3tLKuq6ahm5aRj46NjY2NjY2NjY2Njo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo+RlJmfpKmtsLO2uLq8vr/BwsTFxsfHyMnJysrKy8vLy8vLy8zMzMvLy8vLy8vKysnJyMjHxsXEw8HAvr27uba0sa6qpqGblpKPjo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6PkZSZnqOorLCytbe5u72/wMHDxMXGx8jIycnKysvLy8vLzMzMzMvLy8vLysrKycjIx8bFxMPCwb++vLq4trOwramloJqWkpCPjo6Ojo6Ojo6Ojo6Oj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+PkJGUmJ2ip6uusbS2uLq8vr/AwsPExcbGx8jIycnKysrKysrKysrKysrJycjIx8fGxcTDwsHAvr27ube1sq+sqKSfmpWSkI+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj5CRlJecoaWprbCztbe5u7y+v8DBwsPExcbGx8fIyMjIyMnJyMjIyMjHx8bGxcTEw8LBv769u7q4trSxrqunop2YlZKQj4+Pj4+Pj4+Pj4+Pj4+PkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkZOWmp+jp6uusbS2uLm7vL6/wMHCwsPExMXFxsbGxsbGxsbGxsXFxcTDw8LBwL++vbu6uLa0sq+sqaWgm5eUkpCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJGTlZicoaWprK+ytLa3ubq8vb6/wMDBwsLDw8PExMTExMTDw8PCwsHBwL++vby7ubi2tLKwraqmop6ZlpORkZCQkJCQkJCQkJCQkJCQkJCQkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkpSWmp6ipqmsr7Gztbe4ubu8vb2+v7/AwMHBwcHBwcHBwMDAv76+vby7urm3trSysK2qp6Ofm5eVk5GRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZKTlZibnqKmqayusLK0tbe4ubq7u7y9vb2+vr6+vr69vb28vLu6ubi3trSzsa+tqqejoJyZlpSSkpGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkpKSk5SWmJueoaWoqq2vsbK0tba3uLi5ubq6urq6urq6ubm4uLe2tbSzsa+tq6mmo5+cmZaUk5KSkpGRkZGRkZGRkZGRkZGRkZGRkZGRkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKTlJaYmp2go6aoqqyur7Gys7S0tbW2tra2tra1tbS0s7KxsK6tq6mmpKGem5mWlZOTkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSk5OUlZeZm52goqSmqKqrrK2ur7CwsLCwsLCwr66urayqqaelo6GenJmXlpSTk5KSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkpKTlJaXmZudnqCio6SlpqenqKioqKenpqalo6Khn52bmpiWlZOSkpGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2Njo6PkJGSk5SVl5iZmZqbm5ubm5uampmYl5aVk5KRkI+Ojo6NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2Nh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHiIiIiYmKi4uMjI2NjY6OjY2NjIyLi4qKiYiIiIeHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eH"},premium:{x:717.32,y:336.84,w:544.68,h:503.88,cx:990,cy:661.2,e:.5,gw:112,gh:104,foot:838,hw:270,z:"XFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXF1gZGhra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXV9kaGpqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqaltbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1xdX2NnaWpqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1xfY2ZoaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbXF5iZmdoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaFtbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tcXmJlZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1xeYWRmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpbW11hZGVmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpbXWBjZGVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWltdYGJkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaW1xfYmNjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY1paWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaXF5hYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWlpcXmBhYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWltdX2BhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlaW11fYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlbXF5fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19ZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVpcXV5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXlhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWVlZWltdXV5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFlZW1xdXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1YWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFlaW1xcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWVpbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWVpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhZWVpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWldXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXWFhZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlVUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZVVVRTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlVUU1NSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZVVVNSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUU1JRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVRSUVBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVFJQUE9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVRTUVBPT05OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVFNRT05OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTlRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUUlBOTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRSUE5MTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUU1JPTUxLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1RUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRTUU9MS0tKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFNRTkxKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFNTU1FOS0lJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSVNTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NSUE1KSUhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhIU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1JQTUlIR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTUlBMSUdHRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRlNTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NST0xIR0ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTUlJPTElHRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlBNSklISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISFJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJRUE5MS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJRT05OTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1SUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJRUVBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19iYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra25ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ucXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXF0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/goKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uOjo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6OjpGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5qampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqanZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn6KioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKipaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKurq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urrq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6xsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGysrS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1tbW1t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7a2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra3t7e3t7e3t7e6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t729vb29vb29vby8vLy8vLy8vLy8vLy8vLy8vLy8vLy8u7u7u7u7u7u7u7u7urq6urq6urq6urq5ubm5ubm5ubm5ubm5ubi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLe3t7e3t7e3t7e3t7e3t7e3v7+/v7+/v7+/vr6+vr6+vr6+vr29vb29vb29vLy8vLy8vLy7u7u7u7u7urq6urq6urq6ubm5ubm5ubm5ubm5uLi4uLi4uLi4uLi4uLi4uLi4uLe3t7e3t7e3t7e3t7e3t7e3t7e3t7e2tra2tra2trbAwMDAv7+/v7+/vr6+vr69vb29vb28vLy8vLy7u7u7u7u6urq6urq6ubm5ubm5ubm5ubm4uLi4uLi4uLi4uLi4uLi3t7e3t7e3t7e3t7e3t7e3t7e3t7a2tra2tra2tra2tra2tra2tra2trW1tbW1tb++vr6+vb29vb28vLy8vLu7u7u7urq6urq6urm5ubm5ubm5ubi4uLi4uLi4uLi4uLi4t7e3t7e3t7e3t7e3t7e3t7e3t7a2tra2tra2tra2tra2tra2tra2tbW1tbW1tbW1tbW1tbW1tbW1tbW1tLS0vLu7u7u7urq6urq6urm5ubm5ubm5uLi4uLi4uLi4uLi4t7e3t7e3t7e3t7e3t7e3t7e3tra2tra2tra2tra2tra2tra2tra1tbW1tbW1tbW1tbW1tbW1tbW1tbW0tLS0tLS0tLS0tLS0tLS0tLS0tLO5ubm5ubi4uLi4uLi4uLi4t7e3t7e3t7e3t7e3t7e3t7e2tra2tra2tra2tra2tra2tra2trW1tbW1tbW1tbW1tbW1tbW1tbW1tbS0tLS0tLS0tLS0tLS0tLS0tLS0s7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7e3t7e3t7e3t7e3t7e3t7a2tra2tra2tra2tra2tra2tra2tbW1tbW1tbW1tbW1tbW1tbW1tbW1tLS0tLS0tLS0tLS0tLS0tLS0tLSzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OysrKysrKysrKysrKysrKytra2tra2tra2tra2tra2tra1tbW1tbW1tbW1tbW1tbW1tbW1tbW0tLS0tLS0tLS0tLS0tLS0tLS0tLOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7KysrKysrKysrKysrKysrKysrKysbGxsbGxsbGxsbGxsbG1tbW1tbW1tbW1tbW1tbW1tbW1tbS0tLS0tLS0tLS0tLS0tLS0tLS0s7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OzsrKysrKysrKysrKysrKysrKysrKysbGxsbGxsbGxsbGxsbGxsbGxsbGwsLCwsLCwsLCwsLW1tLS0tLS0tLS0tLS0tLS0tLS0tLS0s7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OysrKysrKysrKysrKysrKysrKysrKxsbGxsbGxsbGxsbGxsbGxsbGxsbCwsLCwsLCwsLCwsLCwsLCwsLCwsK+vr6+vr6+vtLS0tLSzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7KysrKysrKysrKysrKysrKysrKysrGxsbGxsbGxsbGxsbGxsbGxsbGxsLCwsLCwsLCwsLCwsLCwsLCwsLCwr6+vr6+vr6+vr6+vr6+vr6+vr6+urq6urq6zs7Ozs7OzsrKysrKysrKysrKysrKysrKysrKysbGxsbGxsbGxsbGxsbGxsbGxsbGwsLCwsLCwsLCwsLCwsLCwsLCwsLCvr6+vr6+vr6+vr6+vr6+vr6+vr66urq6urq6urq6urq6urq6urq6urq2trbKysrKysrKysrKxsbGxsbGxsbGxsbGxsbGxsbGxsbCwsLCwsLCwsLCwsLCwsLCwsLCwsK+vr6+vr6+vr6+vr6+vr6+vr6+vrq6urq6urq6urq6urq6urq6urq6ura2tra2tra2tra2tra2tra2tra2ssbGxsbGxsbGxsbGxsLCwsLCwsLCwsLCwsLCwsLCwsLCwr6+vr6+vr6+vr6+vr6+vr6+vr6+urq6urq6urq6urq6urq6urq6urq6tra2tra2tra2tra2tra2tra2traysrKysrKysrKysrKysrKysrKywsLCwsLCwsLCwsLCwsLCvr6+vr6+vr6+vr6+vr6+vr6+vr66urq6urq6urq6urq6urq6urq6urq2tra2tra2tra2tra2tra2tra2traysrKysrKysrKysrKysrKysrKysq6urq6urq6urq6urq6urq6+vr6+vr6+vr6+vr6+vr6+vr66urq6urq6urq6urq6urq6urq6ura2tra2tra2tra2tra2tra2tra2trKysrKysrKysrKysrKysrKysrKyrq6urq6urq6urq6urq6urq6urq6uqqqqqqqqqqqqqqqqq",base:{hw:258,d:93,throw:70}},dryfruit:{x:638.22,y:484.24,w:702.24,h:356.4,cx:990,cy:634.06,e:.417,gw:112,gh:57,foot:838,hw:290.4,z:"EREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8jIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIygoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0xMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P0RERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERESEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhNTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTVJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tcnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnF3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3Z2dHt7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3p2gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIB/fXiEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISAeYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJh4J5jI2Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo2KhHmOkZKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkYyEeJCUlpeXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5aTjYR4kJebm5ycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycm5uamJSNg3eRmZ6goKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgn52ZlIyCdpCaoaSlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpKOinpmTi4F1kJqjqKmpqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqampqamopqOemZKLgHSPmqSqra6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6trKqmop2Ykop/c46ZpKuvsbKzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7KysbCtqqainZeRiX5yjZijq7C0tre3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3trWzsK2ppaGclpCIfXGMl6KqsLW4uru8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy7u7q4trOwrKikoJuVj4d8cIuXoamvtbm8vr/AwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAv769u7i2sq+rp6OfmpSOhnxvipagqK+0uLy/wsPExcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXExMPBv727uLWxrqqnop6Zk42Fe26KlZ+nrrO3vL/CxcfIycnKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKycnJyMfFw8G/vLq3tLGtqqainZiSjIR6bomUn6etsre7vsLFx8rLzM3Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs3NzMvJx8XDwb68ubazsKyppaGcl5KLg3ltiJOepqyxtrq9wcTHyczOz9HR0tLT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09LS0tHQz87My8nHxcLAvbu4tbKvq6ikoJuWkYqCeGyHkp2lq7C1ub3Aw8bJy87Q0dPU1dbX19fX19fY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NfX19fX19bW1dXU0tHPzszKyMbEwb+8ure0sa6qp6OfmpWQiYF3a4aRnKSqr7S4vL/CxcjKzc/R09XW2Nna2tvb3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nvb2trZ2NfW1dTS0M/Ny8nHxcPAvru5trOwraqmop6ZlI+IgXZqhZCbo6mus7e7vsHEx8nMztDS1NbX2drb3N3e39/g4ODg4ODh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHg4ODg4ODf39/e3d3c29rY19bU09HQzszKyMbEwsC9u7i1sq+sqaWhnZiTjoiAdWmEj5qiqK2ytrq9wMPGycvNz9HT1dfY2tvc3t/g4OHi4uPj5OTk5OTl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5OTk5OTj4+Pi4uHg39/e3dva2djW1dPS0M/Ny8nHxcPBv7y6t7SxrquopKCcmJONh390aIOOmaGnrbG1uby/wsXIyszO0NLU1tfZ2tzd3t/g4eLj5OTl5ebm5+fn5+jo6Ojo6Ojo6Ojo6Ojo6Ofn5+fm5ubl5eTk4+Li4eDf3t3c29nY19bU09HPzszKyMbEwsC+u7m2s7Ctqqejn5uXkoyGfnNngo2YoKassLS4u7/BxMfJy83P0dPV1tjZ29zd3t/g4eLj5OTl5ubn5+jo6Ojp6enp6enp6enp6eno6Ojn5+fm5uXl5OPi4uHg397d3Nva2dfW1dPS0M/Ny8nHxcPBv726uLWysK2ppqKempaRi4V9cmaBjZefpquvs7e7vsHDxsjKzc/Q0tTW19ja29zd3t/g4eLj5OTl5ebm5+fo6Ojo6Onp6enp6ejo6Ojn5+fm5uXl5OTj4uLh4N/e3dzb2tnY1tXU0tHPzszKyMfFw8C+vLm3tLKvrKiloZ6ZlZCKhHxyZYCMlp6lqq6ztrq9wMLFx8rMztDR09XW2Nna29ze3+Dg4eLj4+Tl5ebm5ufn5+fo6Ojo6Ojo6Ofn5+fm5ubl5eTj4+Lh4eDf3t3c29rZ2NfV1NPR0M7Ny8nHxsTCv727ubazsa6rp6SgnZiUj4mDe3FlgIuVnaSprrK1uby/wcTGycvNz9DS1NXX2Nna3N3e39/g4eLi4+Tk5eXl5ubm5+fn5+fn5+fn5ubm5uXl5eTk4+Pi4eHg397d3Nva2djX1tXT0tDPzczKyMfFw8G/vLq4tbOwraqno6CcmJOOiIJ6cGR/ipWdo6itsbS4u77Bw8bIyszO0NHT1NbX2Nrb3N3e39/g4eLi4+Pk5OXl5eXm5ubm5ubm5ubm5eXl5OTk4+Pi4uHg4N/e3dzb2tnY19bV1NLR0M7My8nHxsTCwL67ube0sq+sqaain5uXko2IgXlvY36JlJyip6ywtLe6vcDCxcfJy83P0NLT1dbX2drb3N3e3t/g4eHi4uPj5OTk5eXl5eXl5eXl5eXk5OTk4+Pi4uHh4N/f3t3c29va2dfW1dTT0dDPzczKyMfFw8G/vbu4trOxrquopaGempaRjIeAeG5ifYiTm6Gmq6+ztrm8v8HExsjKzM7P0dLU1dfY2drb3N3e3t/g4OHh4uLj4+Pk5OTk5OTk5OTk5OTj4+Pi4uHh4ODf397d3Nvb2tnY19XU09LRz87My8nHxsTCwL68ure1srCtqqekoJ2ZlZCLhn93bWF8h5KaoKWqrrK1uLu+wMPFx8nLzc7Q0tPU1tfY2drb3N3d3t/f4OHh4eLi4uPj4+Pj4+Pj4+Pj4+Li4uHh4eDf397e3dzb29rZ2NfW1dPS0dDOzcvKyMbFw8G/vbu5trSyr6yppqOgnJiUj4qFfndsYHuGkZmfpKmtsbS3ur2/wsTGyMrMzs/R0tPV1tfY2drb3N3d3t/f4ODh4eHi4uLi4uLi4uLi4uLi4eHh4ODg39/e3d3c29ra2djX1tXU0tHQz83MysnHxsTCwL68uri2s7Guq6ilop+bl5OOioR+dmtfeoWQmJ6kqKyws7a5vL/Bw8XHycvNztDR09TV1tfY2drb3Nzd3t7f3+Dg4OHh4eHh4eHh4eHh4eHh4ODg39/e3t3c3Nva2tnY19bV1NPS0M/OzMvKyMbFw8G/vbu5t7WysK2qp6ShnpqWko6Jg311al4=",base:{round:1,hw:343,d:138,throw:62}},hampers:{x:739.8,y:383.5,w:504.9,h:458.1,cx:990,cy:801.1,e:.2,gw:112,gh:102,foot:838,hw:247.5,z:"Z2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2doamxvc3Z4enx+f4GCg4SFhoaHiIiJiYqKiouLi4yMjIyMjIyMjIuLi4uKiomJiIeHhoWEg4KBgH59e3l2c3BtamhnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2hpbG9zdnh6fH5/gYKDhIWFhoeIiImJioqKi4uLjIyMjIyMjIyMjIuLi4qKiYmIh4eGhYSDgoGAfn17eXZzcG1qaGdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnaGlsb3J2eHp8fn+AgoOEhYWGh4eIiYmKioqLi4uMjIyMjIyMjIyMi4uLioqJiYiHhoaFhIOCgX9+fHt5dnNwbGpoZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2doaWxvcnV4enx+f4CBg4SEhYaHh4iJiYqKiouLi4yMjIyMjIyMjIyLi4uKiomJiIeGhoWEg4KBf358e3l2c3BsamhnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2hpbG9ydXh6fH5/gIGCg4SFhoeHiImJioqKi4uMjIyMjIyMjIyMjIyLi4qKiYmIh4aGhYSDgoF/fnx7eHZzcGxqaGdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2ZmZmZmZmZmZmZmZmZmZmZmZmZmZmdnaGlsb3J1eHp8fX+AgYKDhIWGh4eIiImKioqLi4yMjIyMjY2NjIyMjIuLioqJiYiHhoaFhIOCgH9+fHp4dnNvbGpoZ2dnZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmdoaWxvcnV4enx9f4CBgoOEhYaHh4iIiYmKiouLjIyMjI2NjY2NjIyMi4uKiomJiIeGhoWEg4KAf358enh2c29saWhnZ2ZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZ2dpa29ydXh6fH1/gIGCg4SFhoaHiIiJiYqKi4uMjIyNjY2NjY2NjIyMi4uKiYmIh4aFhYSDgoB/fnx6eHZzb2xpaGdmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZnZ2lrb3J1eHp8fX+AgYKDhIWGhoeIiImJiouLi4yMjY2NjY2NjY2NjIyLi4qJiYiHhoWFhIOBgH9+fHp4dnNvbGloZ2ZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZnaWtucnV4enx9f4CBgoOEhYaGh4iIiYmKi4uMjIyNjY2Njo2NjY2MjIuLioqJiIeGhYWEgoGAf318enh1cm9saWdnZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmdpa25ydXd6e31+gIGCg4SFhoaHiIiJioqLi4yMjY2Njo6Ojo6NjY2MjIuKiomIh4aFhIOCgYB/fXx6eHVyb2xpZ2ZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZ2lrbnJ1d3l7fX6AgYKDhIWFhoeIiImKiouLjIyNjY6Ojo6Ojo6NjY2Mi4uKiYiHhoWEg4KBgH99fHp4dXJvbGlnZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZnaGtucnV3eXt9foCBgoOEhYWGh4iIiYqKi4uMjY2Njo6Ojo6Ojo6NjYyLi4qJiIeGhYSDgoGAf318enh1cm9saWdmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmdoa25xdXd5e31+f4GCg4SEhYaHiIiJioqLjIyNjY6Ojo+Pj4+Ojo6NjIyLiomIh4aFhIOCgYB/fXx6eHVyb2tpZ2ZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZ2hrbnF0d3l7fX5/gYKDhISFhoeIiImKiouMjI2Ojo6Pj4+Pj4+Ojo2NjIuKiYiHhoWEg4KBgH99e3p4dXJva2lnZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZnaGtucXR3eXt9fn+AgoODhIWGh4eIiYqKi4yMjY6Oj4+PkJCPj4+Ojo2Mi4qJiIeGhYSDgoGAfn17end1cm9raWdmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZlZWVlZWVlZWVlZWVlZWVlZWVlZWZmZmdoa25xdHd5e3x+f4CBgoOEhYaHh4iJioqLjI2Njo+PkJCQkJCQj4+OjYyMi4qJiIeFhIOCgYB+fXt5d3VybmtpZ2ZmZmVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVmZ2hrbnF0d3l7fH5/gIGCg4SFhoeHiImKi4uMjY6Oj4+QkJCQkJCQj46OjYyLiomIh4WEg4KBgH59e3l3dXJua2hnZmZlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWZmaGpucXR3eXt8fn+AgYKDhIWGh4eIiYqLi4yNjo6PkJCRkZGRkJCPj46NjIuKiYiHhYSDgoGAfn17eXd1cm5raGdmZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZmZoam5xdHd5e3x+f4CBgoOEhYaHh4iJiouLjI2Oj4+QkZGRkZGRkJCPjo2Mi4qJiIeFhIOCgYB+fXt5d3VybmtoZ2ZlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVmZmhqbXF0d3l7fH5/gIGCg4SFhoeHiImKi4yMjY6PkJCRkZGRkZGRkI+OjYyLiomIh4WEg4KBf359e3l3dHFua2hmZmVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWZmaGptcXR2eXp8fX+AgYKDhIWGhoeIiYqLjI2Njo+QkZGRkpKSkZGQj46NjIuKiYiHhYSDgoF/fn17eXd0cW5raGZmZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZmZoam1xdHZ5enx9f4CBgoOEhYaGh4iJiouMjY6Oj5CRkZKSkpKSkZCQj46Ni4qJiIeFhIOCgX9+fHt5d3RxbmtoZ2ZlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVmZmZmZ2lrbnF0d3l7fH1/gIGCg4SFhoaHiImKi4yNjo+PkJGSkpKSkpKRkZCPjo2MiomIh4aEg4KBf359e3l3dXJvbGlnZ2ZmZmVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZmZnaGhpamxvcnV3eXt8fn+AgYKDhIWGh4eIiYqLjI2Oj5CRkZKSk5OTkpKRkI+OjYyLiYiHhoWDgoGAfn17enh1c3Bta2loaGdmZmVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVmZ2lqa2xtb3J0d3l7fH1/gIGCg4SFhYaHiImKiouMjY6PkJGSkpOTk5OTkpKRkI+NjIuKiYeGhYSDgoB/fn17eXd1cnBubGtqaWdmZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWdoamxucHFzdXd5e31+f4CBgoOEhYaGh4iJioqLjI2Oj5CRkpOTlJSUlJSTkpKRkI6NjIuKiYeGhYSDgoGAfn17enh1c3Fwbm1raWdmZWVlZWVlZWVlZWVlZWVlZWVlZGRkZGRkZGRkZGRkZGRlZWVmZ2lsb3FzdXd4enx+f4CBgoOEhYaHh4iJioqLjI2Oj5CRkpKTlJWVlZaVlZWUk5KRkI+OjIuKiYiHhoWEg4KAf358e3l3dXNyb21qZ2ZlZWVkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRlZWZnam1wc3Z4eXt9foCBgoOEhYaHh4iJioqLjI2Njo+QkZKTlJWWlpeXl5eXlpWVlJKRkI+OjYyLiomIh4aFhIKBgH99fHp4dnRxbmpoZmVlZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRlZmdqbXF0d3l7fX6AgYKDhIWGh4iJioqLjIyNjo+QkJGSk5SVlpeXmJiYmJiXl5aVlJORkI+OjYyLiomIh4aFhIOBgH99e3l3dXJua2hmZWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGVlZ2ptcXR3enx9f4CCg4SFhoeIiYmKi4yMjY6Pj5CRkpOUlZaXl5iYmZmZmJiXlpWUk5KRkI+OjYyLiomIh4aEg4KBf358enh1cm5raGZlZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZWVnam1xdHd6fH5/gYKDhIWGh4iJioqLjI2Njo+QkZGSk5SVlpeYmJmZmZmYmJeXlpWUkpGQj46NjIuKiYiHhoWDgoF/fnx6eHVybmtoZmVkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZWdqbXF0d3p8fn+BgoOEhYaHiImKi4uMjY2Oj5CRkZKTlJWWl5eYmJmZmZiYl5aWlZOSkZCPjo2Mi4qJiIeGhYOCgX9+fHp4dXJuamhmZWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRlZ2ptcXR3enx9f4GCg4SFhoeIiYqKi4yNjY6PkJCRkpOUlZaWl5iYmJiYmJiXlpWUk5KRkI+OjYyLiomIh4aFg4KBf358enh1cm5qZ2VkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGVnam1xdHd6fH1/gIKDhIWGh4iJioqLjIyNjo+PkJGSk5SVlZaXl5iYmJiYl5eWlZSTkpGQj46NjIuKiYiHhoSDgoF/fnx6eHVybmpnZWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZWdqbXF0d3l7fX+AgoOEhYaHiImJiouMjI2Oj4+QkZKTk5SVlpaXl5eYl5eXlpWVlJOSkZCOjYyLioqJiIeFhIOCgX9+fHp4dXFuamdlZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRlZ2ltcXR3eXt9f4CCg4SFhoeIiYmKi4yMjY6Oj5CRkZKTlJWVlpaXl5eXl5aWlZSTkpGQj46NjIuKiYiHhoWEg4KBf358end1cW5qZ2VkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGVnaW1xdHd5e31/gIGDhIWGh4iJiYqLi4yNjo6PkJCRkpOTlJWVlpaWlpaWlpWUlJOSkZCPjo2Mi4qJiIeGhYSDgoB/fXx6d3VxbmpnZWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZWdpbXF0d3l7fX+AgYOEhYaHiIiJiouLjI2Njo+PkJGSkpOUlJWVlpaWlpaVlZSTkpKRkI+OjYyLiomIh4aFhIOCgH99fHp3dHFuamdlZGRkZGRkZGRkZGRkZGRkZGRkY2NjY2NjY2NjY2NjY2NjZGRlZmltcHR3eXt9f4CBg4SFhoeIiImKi4uMjY2Oj4+QkZGSk5OUlJWVlZWVlZWUlJOSkZCPjo6NjIuKiYiHhoWEg4KAf317eXd0cW1qZ2VkZGNjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjZGVmaW1wdHd5e31+gIGChIWGh4eIiYqKi4yMjY6Oj5CQkZKSk5OUlJWVlZWUlJSTkpKRkI+OjYyMi4qJiIeGhYSDgoB/fXt5d3RxbWpnZWRjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NkZWZpbXB0dnl7fX6AgYKDhYaGh4iJioqLjIyNjo6Pj5CRkZKSk5OUlJSUlJSUk5OSkZCQj46NjIuKiomIh4aFhIOBgH99e3l3dHFtamdlZGNjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2RkZmlscHR2eXt9foCBgoOEhYaHiImKiouMjI2Njo+PkJCRkpKTk5OUlJSUk5OTkpGRkI+Ojo2Mi4qJiYiHhoWEg4GAf317eXd0cW1qZ2VkY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjZGRmaWxwc3Z5e31+gIGCg4SFhoeIiYmKi4uMjY2Ojo+QkJGRkpKSk5OTk5OTkpKSkZCQj46NjYyLiomIiIeGhYSCgYB+fXt5d3RxbWlnZWRjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjZGRkZGRkZWZpbHBzdnl7fH6AgYKDhIWGh4iJiYqLi4yMjY6Oj4+QkJGRkpKSkpOTkpKSkpGRkI+Pjo2MjIuKiYiHh4aFhIKBgH59e3l3dHFtamdlZGRkZGRkY2NjY2NjY2NjY2NjY2NjY2NjY2NjZGRkZWVlZGRlZ2ltcHR2eXt8fn+BgoOEhYaHiImJiouLjIyNjY6Oj4+QkJGRkpKSkpKSkpGRkZCQj46OjYyLi4qJiIeGhoWDgoGAfn17eXd0cW1qZ2VlZGRlZWRkZGNjY2NjY2NjY2NjY2NjY2NjY2NkZWZnZ2dnZmdoa25xdHd5e31+gIGCg4SFhoeIiImKiouMjI2Njo6Pj5CQkZGRkZKSkpKRkZGQkI+Pjo2NjIuLiomIh4aGhYOCgYB/fXt5d3VybmtpZ2ZmZ2dnZmVkZGNjY2NjY2NjY2NjY2NjY2NjZGVnaGlqampqamttcHN2eHp8fX+AgYOEhYaGh4iJiYqLi4yMjY2Ojo+PkJCQkZGRkZGRkZGRkJCQj46OjY2Mi4uKiYiIh4aFhIOCgH9+fHp4dnNxbmxrampqamppZ2VkY2NjY2NjY2NjY2NjY2NjY2NkZmhqbW5vb29wcHJ0dnl7fH5/gIKDhIWGhoeIiYmKi4uMjI2Njo6Oj4+QkJCRkZGRkZGRkZGQkJCPj46OjYyMi4qKiYiHh4aFhIOCgX9+fXt5d3RycXBvb29ubWtoZmRjY2NjY2NjY2NjY2NjY2NjY2RmaWxvcnN0dXV2d3l7fX6AgYKDhIWGh4eIiYmKi4uMjI2Njo6Pj4+QkJGRkZGSkpKSkpKSkZGRkJCPj46OjY2MjIuKiomIiIeGhYSDgoGAfn17eXh2dnV0c3JwbWpnZGNjY2NjY2NjY2JiYmJiYmNjZGZpbXF0dnh5ent9foCBgoOEhYaHiImJiouLjIyNjY6Oj4+QkJCRkZGSkpKTk5OTk5OTk5OTk5KSkZGRkJCPj46OjY2Mi4uKiYmIh4aFhYOCgYB+fXx6eXh3dHFuamdlY2NiYmJiYmJiYmJiYmJiY2NkZmpucnV4enx9f4CCg4SFhoeIiYqLi4yNjY6Oj4+QkJGRkpKSk5OTlJSUlJWVlZWVlZWVlZWVlJSUk5OSkpKRkZCQj4+Ojo2MjIuKiYiIh4aEg4KAf358enh2cm5qZ2RjY2JiYmJiYmJiYmJiYmJiY2Rmam5ydXh7fX+BgoOFhoeIiYqLjI2Ojo+QkJGRkpKTk5OUlJSVlZWWlpaWl5eXl5eXl5eXl5eWlpaVlZWUlJOTkpKRkZCQj46OjYyLi4qJiIaFhIKBf317eXZzb2pnZGNiYmJiYmJiYmJiYmJiYmJjZGZqbnJ1eXt9f4GDhIaHiImKi4yNjo+PkJGRkpOTlJSUlZWWlpaXl5eXmJiYmJiYmZmZmJiYmJiXl5eWlpaVlZSUk5OSkpGQkI+OjYyMi4mIh4aEg4GAfnx5dnNvamdkY2JiYmJiYmJiYmJiYmJiYmNkZmpucnV5e31/gYOEhoeIiouMjY6Oj5CRkZKTk5SUlZWWlpaXl5eYmJiYmZmZmZmZmZmZmZmZmJiYl5eXlpaVlZSUk5OSkpGQj4+OjYyLiomHhoWDgoB+fHl2cm5qZ2RjYmJiYmJiYmJiYmJiYmJiY2RmaW5ydXh7fX+Bg4SGh4iKi4yNjo6PkJGRkpOTlJSVlZaWl5eXmJiYmJmZmZmZmZmZmZmZmZmYmJiYl5eWlpaVlZSTk5KSkZCPj46NjIuKiYeGhYOBgH58eXZybmpnZGNiYmJiYmJiYmJiY2NiYmJjZGZpbXJ1eHt9f4GDhIaHiImLjI2Ojo+QkZGSk5OUlJWVlpaXl5eXmJiYmJmZmZmZmZmZmZmZmZiYmJiXl5aWlpWVlJOTkpKRkI+Pjo2Mi4qJh4aFg4GAfnt5dnJuamdkY2JiYmJjY2JiY2NkZGNjY2NkZmpucnV4e31/gYOEhoeIiYqMjY2Oj5CRkZKTk5SUlZWWlpaXl5eYmJiYmZmZmZmZmZmZmZmYmJiYl5eXlpaVlZSUk5OSkpGQj46OjYyLioiHhoSDgYB+e3l2cm5qZ2RjY2NjZGRjY2JkZWVmZWVlZWVnam5ydXh7fX+Bg4SGh4iJiouMjY6PkJGRkpOTlJSVlZaWlpeXl5iYmJiYmZmZmZmZmZmZmJiYmJiXl5eWlpWVlJSTk5KRkZCPjo6NjIuKiIeGhIOBgH57eXZzb2toZmVlZWVmZWVkY2VnaGlpaWhoaGpsb3N2eXt+f4GDhIaHiImKi4yNjo+QkZGSkpOUlJWVlZaWl5eXl5iYmJiYmZmZmZmZmZiYmJiYl5eXlpaWlZWUlJOTkpGRkI+OjY2Mi4qIh4aFg4GAfnx6d3RwbWpoaGhoaWloZ2VkZmlrbW1tbW1tbnBzdXh7fX+AgoOFhoeIiouMjY2Oj5CRkZKSk5SUlZWVlpaXl5eXmJiYmJiYmJmZmZiYmJiYmJiXl5eWlpaVlZSUk5OSkZGQj46OjYyLiomIhoWEgoF/fXt5dnNwbm1tbW1tbWtpZmRnam1wcnNzc3N0dXd6fH5/gYKEhYaHiImKi4yNjo+PkJGSkpOTlJSVlZaWlpeXl5eYmJiYmJiYmZmZmJiYmJiYmJeXl5aWlpWVlJSTk5KSkZCQj46NjIuLioiHhoWEgoGAfnx6eHZ0c3Nzc3JwbmtnZWdrb3J1d3h5eXp7fX+AgoOEhYaHiImKi4yNjo6PkJCRkpKTk5SUlZWWlpaXl5eYmJiYmJmZmZmZmZmZmZmZmJiYmJeXl5eWlpWVlZSUk5KSkZGQj4+OjYyLiomJiIeFhIOCgH99fHp6eXh3dXNwbGhlZ2twdHd6e31+f4GCg4WGh4iJiouMjI2Oj4+QkZGSkpOTlJSVlZaWl5eXmJiYmJmZmZmZmpqampqampqampmZmZmZmJiYmJeXl5aWlZWVlJSTkpKRkZCPj46NjIyLiomIh4aFhIKBgH59fHp4dHFsaGVna3B0eHt9f4GChIWHiImKi4yNjo+QkJGSkpOTlJSVlZaWl5eYmJiZmZmampqampubm5ubm5ucnJycm5ubm5ubm5qampqamZmZmJiYl5eWlpaVlZSTk5KSkZCQj46NjIuKiYiHhoSDgX9+e3h1cWxoZWdrcHR4e36AgoSGh4mKi4yNjo+QkZKTk5SVlZaXl5iYmZmZmpqam5ubnJycnJydnZ2dnZ6enp6enp6enp6dnZ2dnZ2cnJycm5ubm5qamZmZmJiXl5aWlZSUk5KRkZCPjo2LiomHhoSCgH58eXVxbGhlZ2twdHh7foCChIaIiYuMjY6QkZKTk5SVlpeXmJiZmpqbm5ucnJ2dnZ6enp6fn5+fn5+goKCgoKCgoKCgoKCgn5+fn5+enp6enZ2dnJycm5uampmZmJeXlpWUlJOSkZCPjoyLioiGhYOBfnx5dXFsaGRna3B0eHt+gIKEhoiJi4yOj5CRkpOUlZaXl5iZmZqbm5ycnZ2enp6fn5+goKCgoKGhoaGhoaGhoqKhoaGhoaGhoaGgoKCgn5+fnp6enZ2cnJubmpqZmJiXlpWUk5KRkI+OjYuKiIaFg4F+fHl1cWxoZGdrcHR4e36AgoSGiImLjI6PkJGSk5SVlpeYmJmampucnJ2dnp6fn5+goKChoaGhoaKioqKioqKioqKioqKioqKioaGhoaCgoJ+fn56enZ2cnJubmpmZmJeWlZSTkpGQj46Mi4qIhoWDgX58eHVxbGhkZ2twdHh7foCChIaIiYuMjY+QkZKTlJWWl5iYmZqbm5ycnZ2enp+foKCgoaGhoaKioqKioqKio6Ojo6OioqKioqKioaGhoaCgoJ+fnp6dnZycm5uamZmYl5aVlJOSkZCPjoyLioiGhYOAfnt4dXBsaGRna3B0eHt+gIKEhoiJi4yNj5CRkpOUlZaXmJiZmpqbnJydnZ6en5+goKChoaGhoqKioqKioqOjo6Ojo6KioqKioqKhoaGhoKCgn5+enp2dnJybm5qZmJiXlpWUk5KRkI+OjIuJiIaEgoB+e3h1cGxnZGdrb3R4e32AgoSGh4mLjI2PkJGSk5SVlpeXmJmampucnJ2dnp6fn5+goKChoaGhoqKioqKioqKjo6KioqKioqKioqGhoaGgoKCfn56enZ2cnJuampmYmJeWlZSTkpGQj46Mi4mIhoSCgH57eHVwbGdkZ2tvdHd7fYCChIaHiYqMjY6QkZKTlJWWl5eYmZqam5ycnZ2enp+fn6CgoKGhoaGioqKioqKioqKioqKioqKioqKhoaGhoKCgn5+fnp6dnZycm5qamZiYl5aVlJOSkZCPjYyLiYiGhIKAfnt4dHBsZ2Rma290d3t9gIKEhoeJioyNjpCRkpOUlZaWl5iZmpqbm5ydnZ6enp+foKCgoaGhoaKioqKioqKioqKioqKioqKioqGhoaGgoKCfn5+enp2dnJybmpqZmJeXlpWUk5KRkI+NjIuJiIaEgoB+e3h0cGxnZGZrb3R3en2AgoSGh4mKjI2Oj5GSk5SVlpaXmJmZmpubnJydnZ6en5+goKCgoaGhoaKioqKioqKioqKioqKioqKhoaGhoaCgoJ+fnp6enZ2cm5uampmYl5eWlZSTkpGQj42Mi4mIhoSCgH57eHRwa2dkZmpvc3d6fX+ChIWHiYqMjY6PkZKTlJWVlpeYmZmam5ucnJ2dnp6fn5+goKChoaGhoqKioqKioqKioqKioqKioqGhoaGgoKCgn5+enp2dnJybm5qZmZiXlpaVlJOSkZCOjYyKiYeGhIKAfnt4dHBrZ2Rmam9zd3p9f4KEhYeJioyNjo+QkpOUlJWWl5iZmZqbm5ycnZ2enp+fn6CgoKGhoaGhoqKioqKioqKioqKioqKhoaGhoaCgoJ+fn56enZ2cnJubmpmZmJeWlpWUk5KRkI6NjIqJh4aEgoB9e3h0cGtnZGZqb3N3en1/gYOFh4mKi42Oj5CRkpOUlZaXmJiZmpqbnJydnZ6en5+foKCgoKGhoaGhoqKioqKioqKioqKioqGhoaGhoKCgn5+fnp6dnZycm5uamZmYl5aVlZSTkpGPjo2MiomHhoSCgH17eHRwa2djZmpvc3d6fX+Bg4WHiIqLjY6PkJGSk5SVlpeYmJmampucnJ2dnp6en5+goKCgoaGhoaGioqKioqKioqKioqKhoaGhoaCgoKCfn5+enp2dnJybmpqZmZiXlpWUlJOSkI+OjYyKiYeGhIKAfXt4dHBrZ2Nmam9zd3p9f4GDhYeIiouNjo+QkZKTlJWWl5iYmZqam5ucnZ2dnp6fn5+goKChoaGhoaGioqKioqKioqKioaGhoaGhoKCgn5+fnp6enZ2cnJuampmYmJeWlZSTkpGQj46NjIqJh4WEgoB9e3h0cGtnY2Zqb3N3en1/gYOFh4iKi42Oj5CRkpOUlZaXl5iZmpqbm5ycnZ2enp+fn6CgoKChoaGhoaGioqKioqKioqGhoaGhoaGgoKCfn5+enp2dnZybm5qamZiYl5aVlJOSkZCPjo2LiomHhYSCf316d3Rva2djZmpvc3d6fX+Bg4WHiIqLjI6PkJGSk5SVlpeXmJmZmpubnJydnZ6en5+foKCgoKGhoaGhoaGioqKioqKhoaGhoaGhoKCgoJ+fn56enZ2cnJubmpqZmJiXlpWUk5KRkI+OjYuKiIeFg4F/fXp3dG9rZmNmam5zd3p8f4GDhYeIiouMjo+QkZKTlJWWlpeYmZmam5ucnJ2dnp6en5+foKCgoaGhoaGhoaGhoaGhoaGhoaGhoaGgoKCgn5+fnp6dnZycm5uampmYl5eWlZSTkpGQj46Ni4qIh4WDgX99end0b2tmY2ZqbnN2enx/gYOFhoiJi4yNj5CRkpOUlZaWl5iZmZqbm5ycnZ2enp6fn5+goKCgoaGhoaGhoaGhoaGhoaGhoaGhoKCgoJ+fn56enp2dnJybm5qZmZiXl5aVlJOSkZCPjoyLioiHhYOBf316d3Nva2ZjZWpuc3Z6fH+Bg4WGiImLjI2PkJGSk5SVlZaXmJmZmpqbnJydnZ2enp+fn6CgoKChoaGhoaGhoaGhoaGhoaGhoaGgoKCgn5+fnp6enZ2cnJubmpmZmJeWlpWUk5KRkI+OjIuKiIeFg4F/fXp3c29rZmNlam5zdnl8f4GDhYaIiYuMjY+QkZKTlJWVlpeYmJmampubnJydnZ6en5+fn6CgoKChoaGhoaGhoaGhoaGhoaGhoKCgoKCfn5+enp2dnZycm5qamZmYl5aWlZSTkpGQj46Mi4qIh4WDgX99endzb2pmY2VpbnJ2eXx+gYOEhoiJi4yNjpCRkpOUlJWWl5iYmZqam5ucnJ2dnp6en5+foKCgoKGhoaGhoaGhoaGhoaGhoaGgoKCgn5+fn56enZ2cnJubmpqZmJiXlpWVlJOSkZCPjYyLioiGhYOBf316d3NvamZjZWlucnZ5fH6Bg4SGiImLjI2Oj5GSk5OUlZaXmJiZmpqbm5ycnZ2enp6fn5+goKCgoKGhoaGhoaGhoaGhoaGhoKCgoKCfn5+enp6dnZycm5uampmYmJeWlZWUk5KRkI+NjIuJiIaFg4F/fHp3c29qZmNlaW5ydnl8foCChIaIiYqMjY6PkJGSk5SVlpeXmJmZmpubnJydnZ6enp+fn5+goKCgoKGhoaGhoaGhoaGhoaGgoKCgoJ+fn56enp2dnJybm5qamZiYl5aVlJSTkpGQjo2Mi4mIhoWDgX98endzb2pmYmVpbnJ2eXx+gIKEhoeJioyNjo+QkZKTlJWWl5eYmZmam5ucnJ2dnZ6en5+fn6CgoKCgoaGhoaGhoaGhoaGhoKCgoKCfn5+fnp6enZ2cnJubmpqZmJiXlpWUk5OSkY+OjYyLiYiGhYOBf3x6d3NvamZiZWlucnZ5fH6AgoSGh4mKjI2Oj5CRkpOUlZaXl5iZmZqam5ycnZ2dnp6en5+foKCgoKCgoaGhoaGhoaGhoaCgoKCgoJ+fn5+enp2dnZycm5uamZmYl5eWlZSTkpGQj46NjIuJiIaEg4F/fHp3c29qZmJlaW5ydnl8foCChIaHiYqMjY6PkJGSk5SVlpaXmJmZmpqbm5ycnZ2enp6fn5+foKCgoKCgoaGhoaGhoaGgoKCgoKCgn5+fnp6enZ2cnJybmpqZmZiXl5aVlJOSkZCPjo2MiomIhoSDgX58eXZzbmpmYmVpbnJ2eXx+gIKEhoeJiouNjo+QkZKTlJWWlpeYmJmampubnJydnZ6enp+fn5+goKCgoKCgoaGhoaGhoKCgoKCgoJ+fn5+enp6dnZycm5uampmZmJeXlpWUk5KRkI+OjYyKiYeGhIKBfnx5dnNuamViZWltcnZ5e36AgoSGh4mKi42Oj5CRkpOUlZWWl5iYmZqam5ucnJ2dnZ6enp+fn6CgoKCgoKCgoKGhoKCgoKCgoKCgn5+fn56enp2dnJybm5qamZmYl5aWlZSTkpGQj46NjIqJh4aEgoB+fHl2c25qZWJlaW1ydXl7foCChIWHiYqLjI6PkJGSk5SVlZaXmJiZmpqbm5ycnZ2dnp6en5+fn6CgoKCgoKCgoKCgoKCgoKCgoJ+fn5+enp6dnZ2cnJubmpqZmJiXlpaVlJOSkZCPjo2LiomHhoSCgH58eXZybmplYmRpbXJ1eXt+gIKEhYeIiouMjo+QkZKTlJWVlpeYmJmZmpubnJycnZ2enp6fn5+foKCgoKCgoKCgoKCgoKCgoKCgn5+fn56enp2dnZycm5uampmYmJeWlZWUk5KRkI+OjYuKiYeGhIKAfnx5dnJuamViZGltcnV4e36AgoSFh4iKi4yOj5CRkpOUlJWWl5eYmZmampubnJydnZ6enp+fn5+foKCgoKCgoKCgoKCgoKCgoJ+fn5+fnp6enZ2cnJybm5qZmZiYl5aVlZSTkpGQj46Ni4qJh4aEgoB+fHl2cm5pZWJkaG1xdXh7foCCg4WHiIqLjI2PkJGSk5OUlZaXl5iZmZqam5ucnJ2dnZ6enp+fn5+goKCgoKCgoKCgoKCgoKCgn5+fn56enp6dnZycm5uampmZmJeXlpWUlJOSkZCPjoyLiomHhYSCgH58eXZybmllYmRobXF1eHt9gIKDhYeIiouMjY6QkZKSk5SVlpeXmJmZmpqbm5ycnZ2dnp6en5+fn5+goKCgoKCgoKCgoKCgoJ+fn5+fnp6enZ2dnJybm5qamZmYl5eWlZSUk5KRkI+OjIuKiIeFhIKAfnx5dnJuaWViZGhtcXV4e31/gYOFh4iJi4yNjo+QkZKTlJWWlpeYmJmampubnJydnZ2enp6fn5+fn5+goKCgoKCgoKCgoKCgn5+fn5+enp6dnZ2cnJubmpqZmZiXl5aVlJOTkpGQj42Mi4qIh4WEgoB+e3l2cm5pZWJkaG1xdXh7fX+Bg4WGiImLjI2Oj5CRkpOUlZaWl5iYmZqam5ucnJydnZ6enp6fn5+fn6CgoKCgoKCgoKCgoJ+fn5+fnp6enp2dnZycm5uampmZmJeXlpWUk5KSkZCPjYyLioiHhYSCgH57eXZybmllYWRobXF1eHt9f4GDhYaIiYuMjY6PkJGSk5SVlpaXmJiZmZqbm5ycnJ2dnZ6enp+fn5+fn6CgoKCgoKCgoKCfn5+fn5+enp6enZ2cnJybm5qamZiYl5aWlZSTkpGRj46NjIuKiIeFg4KAfnt5dnJuaWVhZGhtcXV4e31/gYOFhoiJi4yNjo+QkZKTlJWVlpeYmJmZmpqbm5ycnZ2dnp6enp+fn5+fn6CgoKCgoKCgn5+fn5+fn56enp2dnZycnJubmpqZmJiXlpaVlJOSkZCPjo2Mi4mIh4WDgoB9e3l1cm5pZWE=",base:{round:1,hw:244,d:38,throw:60}},boxes:{x:679.8,y:317.92,w:581.46,h:522.72,cx:990,cy:665.08,e:.5,gw:112,gh:101,foot:838,hw:227.7,z:"gYCAf35+fXx8e3t6eXl4d3d2dXV0c3NycnFwcG9ubm1sbGtramlpaGdnZmVlZGNjYmJhYGBfXl5dXFxbWlpZWVhXV1ZVVVRTU1JSUVBQT05OTUxMS0pIRUJAQD8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz+BgH9/fn59fHx7enp5eHh3dnZ1dXRzc3JxcXBvb25ubWxsa2pqaWhoZ2ZmZWVkY2NiYWFgX19eXV1cXFtaWllYWFdWVlVVVFNTUlFRUE9PTk1NTExLSkhFQkBAPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P4GAf39+fX18e3t6eXl4eHd2dnV0dHNycnFxcG9vbm1tbGtramlpaGhnZmZlZGRjYmJhYGBfX15dXVxbW1pZWVhYV1ZWVVRUU1JSUVBQT09OTU1MS0tKSEVCQEA/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/gIB/fn59fXx7e3p5eXh3d3Z1dXR0c3JycXBwb25ubWxsa2tqaWloZ2dmZWVkY2NiYmFgYF9eXl1cXFtbWllZWFdXVlVVVFNTUlJRUFBPTk5NTExLSkpIRUJAQD8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz+AgH9+fn18fHt6enl4eHd3dnV1dHNzcnFxcG9vbm5tbGxramppaGhnZmZlZWRjY2JhYWBfX15eXVxcW1paWVhYV1ZWVVVUU1NSUVFQT09OTU1MTEtKSUhFQkBAPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P4B/f359fXx7e3p6eXh4d3Z2dXR0c3JycXFwb29ubW1sa2tqaWloaGdmZmVkZGNiYmFhYF9fXl1dXFtbWllZWFhXVlZVVFRTUlJRUFBPT05NTUxLS0pJSEVCQEA/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/gH9+fn19fHt7enl5eHd3dnV1dHRzcnJxcHBvbm5tbGxra2ppaWhnZ2ZlZWRkY2JiYWBgX15eXVxcW1taWVlYV1dWVVVUU1NSUlFQUE9OTk1MTEtLSklHRUJAQD8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz+Af35+fXx8e3p6eXh4d3d2dXV0c3NycXFwb29ubm1sbGtqamloaGdnZmVlZGNjYmFhYF9fXl5dXFxbWlpZWFhXVlZVVVRTU1JRUVBPT05OTUxMS0pKSUdFQkBAPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P39/fn19fHt7enp5eHh3dnZ1dHRzcnJxcXBvb25tbWxra2pqaWhoZ2ZmZWRkY2JiYWFgX19eXV1cW1taWVlYWFdWVlVUVFNSUlFRUE9PTk1NTEtLSklJR0RCQEA/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/f35+fX18e3t6eXl4d3d2dXV0dHNycnFwcG9ubm1tbGtramlpaGdnZmVlZGRjYmJhYGBfXl5dXFxbW1pZWVhXV1ZVVVRUU1JSUVBQT05OTUxMS0tKSUhHREJAQD8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz9/fn59fHx7enp5eXh3d3Z1dXRzc3JxcXBwb25ubWxsa2pqaWhoZ2dmZWVkY2NiYWFgX19eXl1cXFtaWllYWFdXVlVVVFNTUlFRUE9PTk5NTExLSkpJSEdEQkBAPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P39+fX18fHt6enl4eHd2dnV0dHNzcnFxcG9vbm1tbGtramppaGhnZmZlZGRjYmJhYWBfX15dXVxbW1paWVhYV1ZWVVRUU1JSUVFQT09OTU1MS0tKSUlIR0RBQEA/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/f359fXx7e3p5eXh3d3Z2dXR0c3JycXBwb25ubW1sa2tqaWloZ2dmZWVkZGNiYmFgYF9eXl1dXFtbWllZWFdXVlVVVFRTUlJRUFBPTk5NTExLS0pJSUhGREFAQD8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz9+fn18fHt6enl5eHd3dnV1dHNzcnFxcHBvbm5tbGxramppaGhnZ2ZlZWRjY2JhYWBgX15eXVxcW1paWVhYV1dWVVVUU1NSUVFQT09OTk1MTEtKSklISEZEQUBAPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P359fXx8e3p6eXh4d3Z2dXR0c3NycXFwb29ubW1sa2tqamloaGdmZmVkZGNjYmFhYF9fXl1dXFtbWlpZWFhXVlZVVFRTUlJRUVBPT05NTUxLS0pKSUhHRkRBQEA/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/fn19fHt7enl5eHd3dnZ1dHRzcnJxcHBvbm5tbWxra2ppaWhnZ2ZmZWRkY2JiYWBgX15eXV1cW1taWVlYV1dWVVVUVFNSUlFQUE9OTk1NTEtLSklJSEdGREFAQD8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz9+fXx8e3p6eXl4d3d2dXV0c3NycnFwcG9ubm1sbGtqamlpaGdnZmVlZGNjYmFhYGBfXl5dXFxbWlpZWFhXV1ZVVVRTU1JRUVBQT05OTUxMS0pKSUhIR0ZDQUBAPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P319fHx7enp5eHh3dnZ1dXRzc3JxcXBvb25tbWxsa2pqaWhoZ2ZmZWRkY2NiYWFgX19eXV1cW1taWllYWFdWVlVUVFNTUlFRUE9PTk1NTEtLSkpJSEhHRUNBQEA/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/fX18e3t6eXl4eHd2dnV0dHNycnFwcG9vbm1tbGtramlpaGdnZmZlZGRjYmJhYGBfXl5dXVxbW1pZWVhXV1ZWVVRUU1JSUVBQT05OTU1MS0tKSUlIR0dFQ0FAQD8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz99fHx7e3p5eXh3d3Z1dXRzc3JycXBwb25ubWxsa2pqaWloZ2dmZWVkY2NiYWFgYF9eXl1cXFtaWllZWFdXVlVVVFNTUlFRUFBPTk5NTExLSkpJSEhHRkVDQUBAPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P318fHt6enl4eHd2dnV1dHNzcnFxcG9vbm1tbGxramppaGhnZmZlZGRjY2JhYWBfX15dXVxcW1paWVhYV1ZWVVRUU1NSUVFQT09OTU1MS0tKSklISEdGRUNBQEA/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/fXx7e3p5eXh4d3Z2dXR0c3JycXBwb29ubW1sa2tqaWloZ2dmZmVkZGNiYmFgYF9fXl1dXFtbWllZWFdXVlZVVFRTUlJRUFBPTk5NTUxLS0pJSUhHR0ZFQ0FAQD8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz98fHt7enl5eHd3dnV1dHNzcnJxcHBvbm5tbGxramppaWhnZ2ZlZWRjY2JiYWBgX15eXVxcW1paWVlYV1dWVVVUU1NSUVFQUE9OTk1MTEtKSklJSEdHRkVDQUBAPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P3x8e3p6eXh4d3Z2dXV0c3NycXFwb29ubm1sbGtqamloaGdmZmVlZGNjYmFhYF9fXl1dXFxbWlpZWFhXVlZVVFRTU1JRUVBPT05NTUxMS0pKSUhIR0ZGRENBQEA/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/fHt7enl5eHh3dnZ1dHRzcnJxcXBvb25tbWxra2ppaWhoZ2ZmZWRkY2JiYWBgX19eXV1cW1taWVlYV1dWVlVUVFNSUlFQUE9PTk1NTEtLSklJSEdHRkVEQ0FAQD8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz98e3t6eXl4d3d2dXV0dHNycnFwcG9ubm1sbGtramlpaGdnZmVlZGNjYmJhYGBfXl5dXFxbWlpZWVhXV1ZVVVRTU1JSUVBQT05OTUxMS0pKSUlIR0dGRURCQUBAPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P3x7enp5eHh3d3Z1dXRzc3JxcXBvb25ubWxsa2pqaWhoZ2ZmZWVkY2NiYWFgX19eXV1cXFtaWllYWFdWVlVVVFNTUlFRUE9PTk1NTExLSkpJSEhHRkZFREJBQEA/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/e3t6enl4eHd2dnV0dHNycnFxcG9vbm1tbGtramlpaGhnZmZlZGRjYmJhYGBfX15dXVxbW1pZWVhYV1ZWVVRUU1JSUVBQT09OTU1MS0tKSUlIR0dGRkVEQkFAQD8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz97e3p5eXh3d3Z1dXR0c3JycXBwb25ubWxsa2tqaWloZ2dmZWVkY2NiYmFgYF9eXl1cXFtbWllZWFdXVlVVVFNTUlJRUFBPTk5NTExLSkpJSUhHR0ZFRURCQUBAPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P3t6enl4eHd3dnV1dHNzcnFxcG9vbm5tbGxramppaGhnZmZlZWRjY2JhYWBfX15eXVxcW1paWVhYV1ZWVVVUU1NSUVFQT09OTU1MTEtKSklISEdGRkVEQ0JBQEA/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/e3p6eXh4d3Z2dXR0c3JycXFwb29ubW1sa2tqamloaGdmZmVkZGNiYmFhYF9fXl1dXFtbWllZWFhXVlZVVFRTUlJRUFBPT05NTUxLS0pJSUhIR0ZGRURDQkBAQD8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz97enl5eHd3dnV1dHRzcnJxcHBvbm5tbWxra2ppaWhnZ2ZlZWRkY2JiYWBgX15eXVxcW1taWVlYV1dWVVVUU1NSUlFQUE9OTk1MTEtLSklJSEdHRkVFRENCQEBAPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P3p6eXh4d3d2dXV0c3NycXFwcG9ubm1sbGtqamloaGdnZmVlZGNjYmFhYF9fXl5dXFxbWlpZWFhXVlZVVVRTU1JRUVBPT05OTUxMS0pKSUhIR0ZGRUVEQ0JAQEA/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/enp5eHh3dnZ1dHRzc3JxcXBvb25tbWxra2pqaWhoZ2ZmZWRkY2JiYWFgX19eXV1cW1taWVlYWFdWVlVUVFNSUlFRUE9PTk1NTEtLSklJSEhHRkZFRERDQUBAPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz96eXl4d3d2dnV0dHNycnFwcG9ubm1tbGtramlpaGdnZmVlZGRjYmJhYGBfXl5dXFxbW1pZWVhXV1ZVVVRUU1JSUVBQT05OTUxMS0tKSUlIR0dGRUVEQ0NBQEA/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P3p5eXh3d3Z1dXRzc3JxcXBwb25ubWxsa2pqaWhoZ2dmZWVkY2NiYWFgX19eXl1cXFtaWllYWFdXVlVVVFNTUlFRUE9PTk5NTExLSkpJSEhHRkZFRURDQkFAQD8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/enl4eHd2dnV0dHNzcnFxcG9vbm1tbGtramppaGhnZmZlZGRjYmJhYWBfX15dXVxbW1paWVhYV1ZWVVRUU1JSUVFQT09OTU1MS0tKSUlISEdGRkVERENCQUBAPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz95eXh3d3Z2dXR0c3JycXBwb25ubW1sa2tqaWloZ2dmZmVkZGNiYmFgYF9eXl1dXFtbWllZWFdXVlVVVFRTUlJRUFBPTk5NTExLS0pJSUhHR0ZFRUREQ0JBQEA/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P3l5eHd3dnV1dHNzcnFxcHBvbm5tbGxramppaWhnZ2ZlZWRjY2JhYWBgX15eXVxcW1paWVhYV1dWVVVUU1NSUVFQT09OTk1MTEtKSklISEdHRkVFRENDQkFAQD8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/eXh4d3Z2dXR0c3NycXFwb29ubW1sbGtqamloaGdmZmVkZGNjYmFhYF9fXl1dXFtbWlpZWFhXVlZVVFRTUlJRUVBPT05NTUxLS0pKSUhIR0ZGRUREQ0JCQUBAPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz95eHd3dnZ1dHRzcnJxcHBvb25tbWxra2ppaWhnZ2ZmZWRkY2JiYWBgX15eXV1cW1taWVlYV1dWVVVUVFNSUlFQUE9OTk1NTEtLSklJSEdHRkVFRERDQkFBQEA/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P3l4d3d2dXV0c3NycnFwcG9ubm1sbGtqamlpaGdnZmVlZGNjYmFhYGBfXl5dXFxbWlpZWFhXV1ZVVVRTU1JRUVBQT05OTUxMS0pKSUhIR0dGRUVEQ0NCQUFAQD8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/eHh3dnZ1dXRzc3JxcXBvb25tbWxsa2pqaWhoZ2ZmZWRkY2NiYWFgX19eXV1cW1taWllYWFdWVlVUVFNTUlFRUE9PTk1NTEtLSkpJSEhHRkZFRERDQkJBQEBAPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz94eHd2dnV0dHNycnFwcG9vbm1tbGtramlpaGdnZmZlZGRjYmJhYGBfXl5dXVxbW1pZWVhXV1ZWVVRUU1JSUVBQT05OTU1MS0tKSUlIR0dGRUVERENCQkFAQEA/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P3h3d3Z1dXRzc3JycXBwb25ubWxsa2pqaWloZ2dmZWVkY2NiYmFgYF9eXl1cXFtaWllZWFdXVlVVVFNTUlFRUFBPTk5NTExLSkpJSEhHR0ZFRURDQ0JBQUBAQD8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/eHd2dnV1dHNzcnFxcG9vbm1tbGxramppaGhnZmZlZWRjY2JhYWBfX15dXVxcW1paWVhYV1ZWVVRUU1NSUVFQT09OTU1MS0tKSklISEdGRkVERENCQkFBQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEB4d3Z2dXR0c3JycXBwb29ubW1sa2tqaWloaGdmZmVkZGNiYmFgYF9fXl1dXFtbWllZWFdXVlZVVFRTUlJRUFBPTk5NTUxLS0pJSUhHR0ZFRURDQ0JBQUBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQHd3dnV1dHNzcnJxcHBvbm5tbGxra2ppaWhnZ2ZlZWRjY2JiYWBgX15eXVxcW1paWVlYV1dWVVVUU1NSUVFQUE9OTk1MTEtKSklISEdGRkVERENCQkFAQEBBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBd3Z2dXV0c3NycXFwb29ubm1sbGtqamloaGdmZmVlZGNjYmFhYF9fXl1dXFxbWlpZWFhXVlZVVFRTU1JRUVBPT05NTUxLS0pJSUhHR0ZFRURDQ0JBQUFBQkNDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0N3dnZ1dHRzcnJxcXBvb25tbWxra2ppaWhoZ2ZmZWRkY2JiYWBgX19eXV1cW1taWVlYV1dWVlVUVFNSUlFQUE9OTk1MTEtKSklISEdGRkVFRERDQ0NCQkNERUZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRnd2dXV0dHNycnFwcG9ubm1sbGtramlpaGdnZmVlZGNjYmJhYGBfXl5dXFxbWlpZWVhXV1ZVVVRTU1JRUVBPT05NTUxLS0pJSUhIR0dGRkZGRUVFRUVFRkdISUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJd3Z1dXRzc3JxcXBvb25ubWxsa2pqaWhoZ2ZmZWVkY2NiYWFgX19eXl1cXFtaWllYWFdWVlVUVFNSUlFQUE9OTk1MTEtLSkpJSUlJSUhISEhISEhISEhJSktMTE1NTU1NTU1NTU1NTU1NTU1NTU1NTU12dnV0dHNycnFxcG9vbm1tbGtramlpaGhnZmZlZGRjYmJhYWBfX15dXVxbW1pZWVhXV1ZVVVRTU1JRUVBPT05OTU1MTExMTExLS0tLS0tLS0tLS0tLS0xNTk9QUFBQUFBQUFBQUFBQUFBQUFBQUFBQUHZ1dXR0c3JycXBwb25ubWxsa2tqaWloZ2dmZWVkZGNiYmFgYF9eXl1cXFtaWllYWFdWVlVUVFNSUlFRUFBQT09PT09PTk5OTk5OTk5OTk5OTk5OTk5OT1BSUlNTU1NTU1NTU1NTU1NTU1NTU1NTU1NTdnV1dHNzcnFxcG9vbm5tbGxramppaGhnZ2ZlZWRjY2JhYWBfX15dXVxbW1pZWVhXV1ZVVVRUU1NTUlJSUlJSUlJSUlJRUVFRUVFRUVFRUVFRUVFRUlJSU1VWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZ2dXR0c3JycXFwb29ubW1sa2tqamloaGdmZmVkZGNiYmFgYF9eXl1cXFtaWllYWFdXVlZWVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVWWFlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWXV1dHRzcnJxcHBvbm5tbWxra2ppaWhnZ2ZlZWRjY2JhYWBfX15dXVxbW1paWVlZWVhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFpbXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcdXV0c3NycXFwcG9ubm1sbGtqamloaGdmZmVkZGNiYmFgYF9eXl1dXFxcXFtbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tcXV5fX19fX19fX19fX19fX19fX19fX19fX191dHRzc3JxcXBvb25tbWxra2ppaWhnZ2ZlZWRjY2JhYWBgX19fX15eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl9gYWJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYnV0dHNycnFwcG9ubm1sbGtqamloaGdmZmVkZGNjY2JiYmJhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYmNkZWVmZmZmZmZmZmZmZmZmZmZmZmZmZmZmdXRzcnJxcHBvbm5tbWxra2ppaWhnZ2ZmZmVlZWVlZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRlZmhoaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlzc3JxcG9ubW1tbW1sbGtqamlpaWhoaGhoaGhnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnaGhpa2tsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbG5ta2poaGdoaWpsbGxsbGtra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2xub29vb29vb29vb29vb29vb29vb29vb29vYV9dXFxdXmFkZ2ttbm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ub3FycnJycnJycnJycnJycnJycnJycnJycnJMTExOUVRXXGBlam5wcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFzdHV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dTs+QkZKT1RZX2RpbnFzdHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dXZ3eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4NDk+Q0hNU1heY2lucnV3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d4eXp7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3sxNzxBR0xSV11iaG1ydnl6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6ent8fX5+f39/f39/f39/f39/f39/f39/f39/fzA2O0FGS1FWXGFnbHF2enx9fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fn+BgYKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCLzU6QEVLUFVbYGZrcXZ6foCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGBgoSEhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYUuNDk/REpPVFpfZWpwdXp/goOEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISFh4iIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiC0zOD5DSU5UWV5kaW90en+DhYaHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4mKi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLLDI3PUJITVNYXmNobnN5foOHiYqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKjI2Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6NjY0sMTY8QUdMUlddYmdtcnh9goeKjI2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY6PkJGRkZGRkZGRkZGRkZGRkZGRkJCQj4+PjiswNTtARktRVlxhZ2xxd3yCh4uOkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkZKTlJSUlJSUlJSUlJSUk5OTk5KSkZGQj4+OKi81Oj9FSlBVW2Bma3F2e4GGi4+Sk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OUlZaXl5eXl5eXl5aWlpWVlJSTkpKRkJCPjo0pLjQ5P0RJT1RaX2VqcHV7gIWLj5OVlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWl5eYmZqampmZmZiYl5eWlZWUk5OSkZCQj46NjCgtMzg+Q0hOU1leZGlvdHp/hIqPlJeZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmpqampqampqampubm5ubmpqZmJiXlpWVlJOSkpGQj4+OjYyMJywyNz1CSE1SWF1jaG5zeX6EiY6TmJucnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2cnJycm5uamZiYl5aVlZSTkpKRkI+Ojo2Mi4smKzE2PEFHTFJXXGJnbXJ4fYOIjZOYnJ6foKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCfn5+enp2dnJubmpmYmJeWlZWUk5KRkZCPjo6NjIuKiiUqMDU7QEZLUVZcYWZscXd8goeNkpecoKKjo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6OioqKhoaCgn56dnZybm5qZmJeXlpWUlJOSkZCQj46NjYyLiomJJCkvNDo/RUpQVVtgZWtwdnuBhoyRl5ygpKWmpqampqampqampqampqampqampqampqampqampqampqampqampqampqampqalpaWkpKOioqGgoJ+enZ2cm5qamZiXl5aVlJOTkpGQkI+OjYyMi4qJiYgjKS4zOT5ESU9UWl9lam91eoCFi5CWm6Ckp6mpqampqampqampqampqampqampqampqampqampqampqampqampqamoqKinp6alpaSjo6KhoKCfnp2dnJuamZmYl5aWlZSTkpKRkI+Pjo2Mi4uKiYiIhyIoLTM4PUNITlNZXmRpb3R5f4SKj5Wan6Soq6ysrKysrKysrKysrKysrKysrKysrKysrKytra2trKysrKysq6uqqqmoqKempqWko6OioaCgn56dnJybmpmZmJeWlZWUk5KSkZCPjo6NjIuLiomIh4eGIScsMjc9QkdNUlhdY2huc3h+g4mOlJmfpKmsrq+vr6+vr6+vr6+vr6+vr6+wsLCwsLCwsK+vr6+vrq6trayrq6qpqainpqalpKOioqGgn5+enZybm5qZmJiXlpWUlJOSkZGQj46OjYyLioqJiIeHhoUgJisxNjxBRkxRV1xiZ21yeH2CiI2TmJ6jqK2wsrKysrKysrOzs7Ozs7Ozs7Ozs7OysrKysbGwsK+urq2srKuqqaiop6alpaSjoqKhoJ+enp2cm5uamZiXl5aVlJSTkpGQkI+OjY2Mi4qJiYiHhoaFhB8lKjA1O0BGS1BWW2FmbHF3fIKHjJKXnaKorbG0tba2tra2tra2tra2tra2tbW1tLSzs7KxsbCvrq6trKurqqmoqKempaSko6KhoaCfnp2dnJuampmYl5eWlZSTk5KRkJCPjo2MjIuKiYmIh4aFhYSDHiQpLzQ6P0VKUFVaYGVrcHZ7gYaMkZacoaessbW4ubm5ubm5ubm5uLi4t7e2trW0tLOysbGwr66urayrq6qpqKenpqWkpKOioaCgn56dnZybmpmZmJeWlpWUk5KSkZCPj46NjIuLiomIiIeGhYWEg4IeIyguMzk+RElPVFlfZGpvdXqAhYuQlZugpquxtbm7vLy8u7u7urq5ubi3t7a1tLSzsrGxsK+ura2sq6qqqainpqalpKOjoqGgoJ+enZycm5qZmZiXlpWVlJOSkpGQj46OjYyLi4qJiIeHhoWEhIOCgR0iJy0yOD1DSE5TWV5jaW50eX+Eio+Vmp+lqrC1uby9vb28vLu6urm4t7e2tbS0s7KxsLCvrq2trKuqqamop6ampaSjoqKhoJ+fnp2cm5uamZiYl5aVlJSTkpGRkI+Ojo2Mi4qKiYiHh4aFhIODgoGAHCEnLDE3PEJHTVJYXWNobXN4foOJjpSZn6Spr7S5vL29vby7urq5uLe2trW0s7OysbCvr66trKyrqqmoqKempaWko6KioaCfnp6dnJubmpmYl5eWlZSUk5KRkJCPjo2NjIuKiYmIh4aGhYSDgoKBgH8bICYrMTY7QUZMUVdcYmdtcnd9goiNk5ieo6ius7i7vLy8u7q5ubi3tra1tLOysrGwr6+urayrq6qpqKinpqWkpKOioaGgn56dnZybmpqZmJeWlpWUk5OSkZCQj46NjIyLiomJiIeGhYWEg4KCgYB/fhofJSowNTpARUtQVlthZmxxdnyBh4ySl52iqK2yt7q8u7u6ubi4t7a1tbSzsrGxsK+urq2sq6uqqainp6alpKSjoqGgoJ+enZ2cm5qZmZiXlpaVlJOSkpGQj4+OjYyLi4qJiIiHhoWEhIOCgYGAf35+GR4kKS80Oj9ESk9VWmBla3B2e4CGi5GWnKGnrLG2ubu7urm4uLe2tbS0s7KxsbCvrq2trKuqqqmop6ampaSjo6KhoJ+fnp2cnJuamZmYl5aVlZSTkpKRkI+Ojo2Mi4uKiYiHh4aFhISDgoGAgH9+fX0YHSMoLjM5PkRJTlRZX2Rqb3V6gIWKkJWboKarsLW4urq5uLe3trW0tLOysbCwr66trayrqqmpqKempqWko6KioaCfn56dnJubmpmYmJeWlZSUk5KRkZCPjo2NjIuKiomIh4eGhYSDg4KBgIB/fn18fBccIictMjg9Q0hOU1heY2ludHl/hImPlJqfpaqwtLe5ubi3tra1tLOzsrGwr6+uraysq6qpqKinpqWlpKOioqGgn56enZybm5qZmJeXlpWUlJOSkZCQj46NjYyLiomJiIeGhoWEg4KCgYB/f359fHt7FhshJiwxNzxCR01SV11iaG1zeH6DiY6TmZ6kqa+zt7i4t7a2tbSzsrKxsK+vrq2sq6uqqaiop6alpKSjoqGhoJ+enZ2cm5qamZiXlpaVlJOTkpGQkI+OjYyMi4qJiYiHhoWFhIOCgoGAf35+fXx7e3oVGyAlKzA2O0FGTFFXXGFnbHJ3fYKIjZOYnaOorrK2t7e2tbW0s7KxsbCvrq6trKurqqmop6empaSko6KhoKCfnp2dnJuamZmYl5aWlZSTkpKRkI+Pjo2Mi4uKiYiIh4aFhISDgoGBgH9+fn18e3p6eRQaHyUqLzU6QEVLUFZbYWZrcXZ8gYeMkpedoqetsbW2trW0tLOysbGwr66trayrqqqpqKempqWko6OioaCfn56dnJybmpmYmJeWlZWUk5KSkZCPjo6NjIuLiomIh4eGhYSEg4KBgIB/fn19fHt6eXl4ExkeJCkvNDk/REpPVVpgZWpwdXuAhouRlpyhpqyxtLW1tLOzsrGwsK+ura2sq6qpqainpqalpKOioqGgn5+enZybm5qZmJiXlpWUlJOSkZGQj46NjYyLioqJiIeGhoWEg4OCgYCAf359fHx7enl5eHcSGB0jKC4zOD5DSU5UWV9kam90en+FipCVm6Cmq7CztLSzs7KxsK+vrq2srKuqqaiop6alpaSjoqGhoJ+enp2cm5uamZiXl5aVlJSTkpGQkI+OjY2Mi4qJiYiHhoaFhIOCgoGAf39+fXx7e3p5eHh3dhEXHCInLTI4PUJITVNYXmNpbnR5foSJj5San6Wqr7Kzs7KysbCvr66trKurqqmoqKempaSko6KhoaCfnp2dnJuampmYl5aWlZSTk5KRkI+Pjo2MjIuKiYmIh4aFhYSDgoKBgH9+fn18e3t6eXh3d3Z1",base:{hw:220.9,d:106.9,hd:146,yaw:.379,throw:66}}};var pu="assets/cut-boxes-TCAWRDJC.webp";var fu="assets/cut-premium-7S3ZZZP6.webp";var mu="assets/cut-dryfruit-RQTOE7BF.webp";var gu="assets/cut-hampers-OOCGFBHB.webp";var Y0={laddu:Za,jamun:ka,katli:Wa,mysore:Va,boxes:pu,premium:fu,dryfruit:mu,hampers:gu},en={w:1979,h:1110,el:.3,ly:1.04,d:10.7*1.03},Je=2*en.d*Math.tan(14*Math.PI/180)/en.h,xu=.7,z0=i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>","diffuseColor *= texture2D(map, vMapUv, -.7);")},Il,K0=()=>{if(Il)return Il;let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=t.createRadialGradient(128,128,0,128,128,128);return[[0,.8],[.45,.72],[.68,.34],[.86,.09],[1,0]].forEach(([n,s])=>e.addColorStop(n,`rgba(1,0,0,${s})`)),t.fillStyle=e,t.fillRect(0,0,256,256),Il=new zi(i)},D0=(i,t,e,n,s,r)=>{let o=document.createElement("canvas");o.width=o.height=160;let c=o.getContext("2d"),l=c.createImageData(160,160),h=d=>(d=Math.min(1,Math.max(0,d)),d*d*(3-2*d));for(let d=0;d<160;d++)for(let p=0;p<160;p++){let m=Math.abs((p+.5)/160*2-1),g=Math.abs((d+.5)/160*2-1),S=Math.hypot(m/t,g/e),f=i?h((1+n/t-S)/(2*n/t)):h((t+n-m)/(2*n))*h((e+s-g)/(2*s));l.data[(d*160+p)*4+3]=f*r*255}return c.putImageData(l,0,0),new zi(o)},Na=class{constructor(t,e){let n=this.m=du[t],s=Uint8Array.from(atob(n.z),C=>C.charCodeAt(0)),{gw:r,gh:a}=n,o=new En(n.w,n.h,r,a),c=o.attributes.position;for(let C=0;C<c.count;C++)c.setXYZ(C,c.getX(C)+n.x+n.w/2-n.cx,n.cy-(n.y+n.h/2)+c.getY(C),(s[C]-128)*3);let l=this.tex=new Ie;this.src=Y0[t],l.flipY=!1;{let C=o.attributes.uv;for(let T=0;T<C.count;T++)C.setY(T,1-C.getY(T))}l.colorSpace=Ce,l.anisotropy=e;let h=new Ae(o,new Mn({map:l,transparent:!0,alphaTest:.02,toneMapped:!1}));h.material.onBeforeCompile=z0,h.renderOrder=3,h.frustumCulled=!1,this.mesh=h,h.visible=!1;let d=new xe;d.rotation.x=-n.e,d.add(h),this.spin=new xe,this.spin.add(d);let p=new xe;p.rotation.x=n.e,p.add(this.spin),this.obj=new xe,this.obj.add(p);let m=Math.cos(en.el),g=Math.sin(en.el),S=(en.h/2-n.cy)*Je;this.home=new O((n.cx-en.w/2)*Je,en.ly+S*m,-S*g);let f=(en.h/2-(n.foot-n.hw*.3))*Je,u=(n.x+n.w-n.cx)*Je,M=n.hw*Je,I=(C,T,w,R,k)=>{let b=new Ae(new En(C*2,T*2),new Mn({map:K0(),transparent:!0,depthWrite:!1,toneMapped:!1}));return b.rotation.x=-Math.PI/2,b.position.set(w,.1,R),b.renderOrder=2,b.strength=k,b};if(this.shade=new xe,this.shade.add(I(u*1.3,u*.92,u*.1,u*.2,.6),I(M*1.7,M*1.35,M*.05,M*.12,.9)),this.footZ=-f*g-(en.ly+f*m)/g*m,n.base){let{round:C,hw:T,d:w,hd:R,throw:k}=n.base,b=(en.h/2-n.foot)*Je,y=T*Je,E=w/T*y/g;this.footZ=-b*g-(en.ly+b*m)/g*m,this.shade.clear();let P=(F,J,K,et,Y)=>{let it=new xe,ct=new xe,yt=C?y:R?R*Je:w*Je/Math.sin(n.e),Vt=y*K+F,Ht=yt*K+F,zt=new Ae(new En(Vt*2,Ht*2),new Mn({map:D0(C,y*K/Vt,yt*K/Ht,F/Vt,F/Ht,J),transparent:!0,depthWrite:!1,toneMapped:!1}));zt.material.map.colorSpace=Ce,zt.rotation.x=-Math.PI/2,zt.renderOrder=2,zt.strength=.75,ct.add(zt),it.add(ct),it.scale.z=R?Math.sin(n.e)/g:E/yt,it.position.set(et,.02,Y-E),this.shade.add(it),this.turns.push(ct),this.layers.push(zt)};this.turns=[],this.layers=[];let L=k*Je;P(L*2.1,.72,1.02,L*1.5,L*.9),P(L*.85,.72,1.02,L*.35,L*.35),P(L*.2,.95,1,0,L*.06)}this.v=new O}fetch(){return this.got||=(async()=>{let t=new Image;t.src=this.src;try{await t.decode()}catch{await new Promise(e=>{t.complete?e():t.onload=t.onerror=e})}return t})()}load(t){return this.loading||=(async()=>{let e=await this.fetch();if(e.naturalWidth){try{this.tex.image=await createImageBitmap(e,{premultiplyAlpha:"none"})}catch{this.tex.image=e}this.tex.needsUpdate=!0,t.initTexture(this.tex),this.layers?.forEach(n=>t.initTexture(n.material.map)),this.mesh.visible=!0,this.since=performance.now()}})()}set visible(t){this.obj.visible=this.shade.visible=t&&this.mesh.visible}place(t,e,n,s,r,a,o=1,c=0){this.v.copy(this.home),this.v.x+=e,this.v.y+=n+(this.m.foot-this.m.cy)*Je*((this.m.base?o*r:o)-1),this.v.z+=s,this.obj.position.copy(t.position).lerp(this.v,xu),this.obj.quaternion.copy(t.quaternion),this.obj.scale.setScalar(Je*xu*r*o),this.shade.scale.setScalar(this.m.base?o*r:o),this.turns?.forEach(h=>h.rotation.y=a+(this.m.base.yaw||0)),this.spin.rotation.y=a;let l=this.mesh.material.opacity=Math.min(1,(performance.now()-(this.since??1/0))/350||0);this.shade.position.x=this.home.x+e,this.shade.position.z=this.footZ+s;for(let h of this.layers||this.shade.children)h.material.opacity=(h.strength+(1-h.strength)*c)*Math.max(0,1-n*1.1)*Math.max(0,l)}};var H0=new Uint8Array(512);{let i=7,t=[...Array(256).keys()];for(let e=255;e>0;e--){i=i*16807%2147483647;let n=i%(e+1);[t[e],t[n]]=[t[n],t[e]]}for(let e=0;e<512;e++)H0[e]=t[e&255]}var q0=i=>i*i*(3-2*i);var ie=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ee=(i,t,e)=>q0(ie((e-i)/(t-i))),nn=(i,t,e)=>i+(t-i)*e;var vi=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255),Ls=(i,t,e)=>[nn(i[0],t[0],e),nn(i[1],t[1],e),nn(i[2],t[2],e)];var J0=i=>.3*Math.tanh(i/.3),Pa=class{constructor(t,e){this.r=t,this.products=e,this.n=e.length;let n=this.scene=new bs;this.cam=new _e(28,1,.1,60),this.set=new xe,n.add(this.set),this.items=e.map((s,r)=>{let a=new Na(s.model,t.capabilities.getMaxAnisotropy());return n.add(a.obj),this.set.add(a.shade),{p:s,cut:a,i:r,a:0}}),this.swing=0,this.lastSpin=0,this.spin=0,this.vel=0,this.px=0,this.py=0,this.mx=0,this.my=0}load(t=1,e=()=>!1){let n=[...this.items].sort((a,o)=>Math.abs(a.i+1-t)-Math.abs(o.i+1-t)),s=n[0].cut.load(this.r),r=s.then(async()=>{n.forEach(a=>a.cut.fetch());for(let a of n.slice(1)){for(await a.cut.fetch();e(a.i);)await new Promise(o=>setTimeout(o,60));await a.cut.load(this.r),await new Promise(o=>requestAnimationFrame(o)),this.warm=a}});return{first:s,all:r}}size(t,e){this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.tall=t/e<.85}get gap(){return ie(4.9*this.cam.aspect/1.6,3.3,5.6)}update(t,e,n){this.px+=(this.mx-this.px)*Math.min(1,e*4),this.py+=(this.my-this.py)*Math.min(1,e*4),this.vel*=Math.exp(-e*2.2),this.spin+=this.vel*e;let s=this.cam.aspect,r=Math.tan(14*Math.PI/180),a=Math.max(10.7,(this.tall?1.78:2.4)/(r*s)),o=Ee(.2,1,t),c=a*(1+o*.03),l=nn(.235,.3,o),h=(this.tall?1.05:.98)+o*.06,d=this.px*.07;this.cam.position.set(Math.sin(d)*Math.cos(l)*c,h+Math.sin(l+this.py*.025)*c,Math.cos(d)*Math.cos(l)*c),this.cam.lookAt(0,h,0),this.cam.updateMatrixWorld(),this.swing=(this.swing+this.spin-this.lastSpin)*Math.exp(-e*.9),this.lastSpin=this.spin;for(let p of this.items){let m=p.i===0,g=this.tail||0,S=p.i===this.items.length-1&&g>0,f=m&&t<1?0:p.i+1-t,u=Math.abs(f),M=1-ie(u);if(p.cut.visible=u<1.75,u>=1.75){p.a=0;continue}M>.5&&(p.a+=e);let I=Math.sin(ie(u)*Math.PI)*.22+(m?n*.9:0)+(S?Math.sin(g*Math.PI)*.12:0);p.cut.place(this.cam,f*this.gap,I,-u*1.1,nn(.82,1,Ee(0,1,M)),J0(Math.sin(p.a*.75)*.38+ie(f,-1,1)*-.8+this.swing+this.px*.12+(m?n*.8+Math.max(0,1-t)*-.3:0)+(S?Math.sin(g*Math.PI*2)*.5:0)),this.tall?1.07:1.12,Ee(.2,.8,t)*(1-ie(this.tail||0)))}}hit(t,e){return this.ray||=new Ms,this.ray.setFromCamera(new Kt(t,-e),this.cam),this.scene.updateMatrixWorld(),this.items.find(n=>n.cut.obj.visible&&this.ray.intersectObject(n.cut.mesh).length)?.p}render(){let t=this.warm;if(this.warm=null,t&&!t.cut.obj.visible){let e=t.cut.obj.scale.x;t.cut.visible=!0,t.cut.obj.scale.setScalar(1e-6),this.r.render(this.scene,this.cam),t.cut.obj.scale.setScalar(e),t.cut.visible=!1}this.r.render(this.scene,this.cam)}};var Ge=(i,t=document)=>t.querySelector(i),Oa=(i,t=document)=>[...t.querySelectorAll(i)],$i=i=>1-(1-i)**3,X0=i=>(i.innerHTML=i.textContent.split(" ").map(t=>`<span class="w"><i>${t}</i></span>`).join(" "),Oa("i",i));function yu(i){let t=Ge(".shophead h2"),e=Ge(".shophead p"),n=[],s=Ge(".best"),r=X0(Ge("h2",s)),a=Oa("li",s).map(k=>({el:k,img:Ge("img",k)})),o=Ge(".visit"),c=Ge(".room"),l=Ge("h2",o),h=Oa("dl>div",o),d=Ge(".mark"),p=Ge(".word",d),m=Ge(".tag"),g=1,S=1,f=!1,u=null,M=k=>{let b=0;for(;k;k=k.offsetParent)b+=k.offsetTop;return b};function I(){g=innerHeight,S=document.documentElement.clientWidth,f=S<=820,u=null,n=Oa(".card").map(E=>({el:E}));let k=Ge(".pin").clientHeight,b=i?0:k*1.15,y=c.offsetHeight;c.style.top=Math.min(0,k-y)+"px",o.style.height=y+b+"px",t.y=M(t),n.forEach(E=>{E.y=M(E.el),E.h=E.el.offsetHeight,E.side=f?0:ie((E.el.offsetLeft+E.el.offsetWidth/2)/S*2-1,-1,1)}),s.y=M(s),a.forEach((E,P)=>{E.y=M(E.el),E.h=E.el.offsetHeight,E.col=f?P%2:P}),o.y=M(o),o.run=b,o.lead=Math.max(0,y-k),p.h=p.offsetHeight,m.h=m.offsetHeight}let C=(k,b,y,E)=>i?1:ie((y-(b-k)/g)/(y-E)),T=(k,b,y=.5)=>k.forEach((E,P)=>{let L=$i(ie(b*(1+y)-P/k.length*y));E.style.transform=`translateY(${(1-L)*112}%) rotate(${(1-L)*7}deg)`});function w(k){if(k===u)return;u=k;let b=(y,E)=>y<k+g*1.3&&y+E>k-g*.3;{let y=$i(C(k,t.y,1,.55));t.style.transform=`translateX(${(y-1)*30}vw)`,e.style.transform=f?"":`translateX(${(1-y)*30}vw)`,e.style.opacity=y}if(n.forEach((y,E)=>{if(!b(y.y,y.h))return;let P=y.side,L=$i(C(k,y.y+(P+1)*g*.04,1.04,.7)),F=1-L;y.k!==F&&(y.k=F,y.el.style.willChange=F?"transform,opacity":"",y.el.style.opacity=ie(L*1.6),y.el.style.transform=F?`translate(${P*F*(f?14:50)}px,${F*g*.14}px)`:"")}),b(s.y,s.offsetHeight)&&(T(r,C(k,s.y,.85,.4)),a.forEach((y,E)=>{let P=$i(C(k,y.y+y.col*g*.07,1.05,.55)),L=1-P,F=E%2?1:-1;y.el.style.opacity=ie(P*2),y.el.style.transform=L?`translateY(${L*g*.3}px)`:"",y.img.style.transform=i?"":`rotate(${F*(L*16+((y.y-k+y.h/2)/g-.5)*7)}deg) scale(${nn(.7,1,P)})`})),b(o.y,o.offsetHeight)){let y=$i(C(k,o.y,.75,.1));l.style.transform=`scale(${nn(.6,1,y)})`,l.style.opacity=ie(y*1.5),h.forEach((P,L)=>{let F=$i(ie(C(k,o.y,.5,0)*1.5-L*.25));P.style.transform=`translateY(${(1-F)*50}px)`,P.style.opacity=F});let E=i?1:ie((k-o.y-o.lead+g*.3)/(o.run+g*.28));p.style.transform=`translateY(${(1-E)**1.6*(p.h*1.05+m.h)}px)`,m.style.opacity=ie((E-.72)/.2)}}let R=scrollY;return I(),w(R),new ResizeObserver(I).observe(Ge("main")),addEventListener("resize",I),document.fonts.ready.then(I),{update(k){R+=(scrollY-R)*(i?1:1-Math.exp(-k*26)),Math.abs(scrollY-R)<.4&&(R=scrollY),w(R)},jump(){R=scrollY,w(R)},refresh(){I(),w(R)}}}function vu(i){let t=scrollY,e=scrollY,n=scrollY,s=!1,r=null,a=()=>document.documentElement.scrollHeight-innerHeight,o=l=>{e=l,scrollTo({top:l,behavior:"instant"}),n=scrollY},c=l=>{for(let h=l.target;h&&h!==document.body;h=h.parentElement)if(h.scrollHeight>h.clientHeight+1&&/auto|scroll/.test(getComputedStyle(h).overflowY))return!0};return i||addEventListener("wheel",l=>{l.ctrlKey||l.shiftKey||l.defaultPrevented||Math.abs(l.deltaX)>Math.abs(l.deltaY)||document.querySelector("dialog[open]")||c(l)||(l.preventDefault(),(!s||r)&&(r=null,e=t=scrollY,n=scrollY,s=!0),t=Math.min(a(),Math.max(0,t+l.deltaY*(l.deltaMode===1?36:l.deltaMode===2?innerHeight:1))))},{passive:!1}),["touchstart","pointerdown","keydown"].forEach(l=>addEventListener(l,()=>{s=!1,r=null},{passive:!0})),{get moving(){return s},go(l){if(l=Math.min(a(),Math.max(0,l)),i)return scrollTo({top:l,behavior:"instant"});r={from:scrollY,to:l,t:0,len:Math.min(1.5,.55+Math.abs(l-scrollY)/innerHeight*.13)},n=scrollY,s=!0},update(l){if(!s)return;if(Math.abs(scrollY-n)>2){s=!1,r=null;return}if(r){r.t=Math.min(1,r.t+l/r.len);let d=r.t,p=d<.5?8*d**4:1-(-2*d+2)**4/2;o(r.from+(r.to-r.from)*p),d===1&&(s=!1,r=null);return}let h=t-e;if(Math.abs(h)<.4){o(t),s=!1;return}o(e+h*(1-Math.exp(-l*8.5)))}}}var ut=(i,t=document)=>t.querySelector(i),mn=(i,t=document)=>[...t.querySelectorAll(i)],Pn=matchMedia("(prefers-reduced-motion: reduce)").matches,B0=matchMedia("(max-width: 820px)").matches||(navigator.hardwareConcurrency||8)<=4,Wu=ke.filter(i=>i.stage&&i.model).sort((i,t)=>(i.order||0)-(t.order||0)),Vu=Ta.filter(i=>i.model).map(i=>{let t=ke.filter(n=>Ra(n)===i.id),e=Math.min(...t.map(n=>n.price||1/0));return{...i,set:i.id,bg:"#5A0F1E",ink:"#FFEFC9",pop:"#FFC72C",html:`<h3>${i.name}</h3><p>${i.line}</p><div class="buy"><span>${e<1/0?`From ${qe(e)}<small>${t.length} to choose from</small>`:`Made to order<small>${t.length} styles</small>`}</span><button class="btn add" type="button" data-open="${i.id}">See ${i.id==="hampers"?"hampers":`all ${t.length}`}</button></div>`}}),Ul=[...Wu,...Vu],AC=ut(".favbtn .ic").outerHTML,Ha=i=>`<button class="heart" type="button" data-fav="${i.id}" aria-pressed="${Os(i.id)}" aria-label="Favourite ${i.name}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.2C5.6 15.6 3 12.6 3 9.1 3 6.4 5.1 4.4 7.6 4.4c1.8 0 3.4 1 4.4 2.7 1-1.7 2.6-2.7 4.4-2.7 2.5 0 4.6 2 4.6 4.7 0 3.5-2.6 6.5-9 11.1Z"/></svg></button>`,j0=i=>`<div class="buy"><span>${qe(i.price)}<small>for 250 g</small></span>${Ha(i)}<button class="btn ${i.bg==="#FFC72C"?"":"add"}" type="button" data-add="${i.id}:250">Add to cart</button></div>`,sn=[{word:"Swagath",bg:"#FFEFC9",ink:"#2B1A14",pop:"#5A0F1E",html:'<h1>Swagath Sweets</h1><p>Swagath means welcome. We say it with ghee, sugar and a warm plate.</p><a class="btn" href="#shop">Shop sweets</a>'},...Wu.map(i=>({...i,html:`<h3>${i.name}</h3><p>${i.line}</p>${j0(i)}`})),...Vu].map(i=>({...i,_bg:vi(i.bg),_ink:vi(i.ink),_glow:{"#5A0F1E":1}[i.bg]||0})),ts=sn.length-1,qa=ts+.35,Tl=ut(".stage"),Rl=ut(".pin"),is=ut(".view"),Nu=ut("canvas"),Ya=ut(".words"),Ja=ut(".copy"),kn=ut(".picker"),Pu=120,Zl=85;Tl.style.height=qa*Pu+Zl+100+"vh";var pe={top:0,h:1,view:1};Ya.innerHTML=sn.map(i=>`<span style="color:${i.pop}">${i.word}</span>`).join("");Ja.innerHTML=sn.map(i=>`<div>${i.html}</div>`).join("");kn.innerHTML=Ul.map((i,t)=>`<button type="button" data-beat="${t+1}">${i.word}</button>`).join("");var kl=mn("span",Ya),Su=[...Ja.children],bu=mn("button",kn),Ou=()=>pe.h*Zl/(qa*Pu+Zl+100),Gl=()=>pe.h-pe.view-Ou(),Xa=vu(Pn),Lu=i=>Xa.go(pe.top+i/qa*Gl());kn.addEventListener("click",i=>{let t=i.target.closest("button");t&&Lu(+t.dataset.beat)});mn('a[href="#sweets"]').forEach(i=>i.addEventListener("click",t=>{t.preventDefault(),Lu(1)}));var Wl=8,za=ut(".grid"),Fl=ut(".groups"),Vl=ut(".more"),Yl="sweets",Q0=!1,$0=i=>`alt="${i.name}" src="${i.photo}" loading="lazy" decoding="async" style="object-position:${i.focus}"`,tx=i=>`https://wa.me/${We.whatsapp}?text=${encodeURIComponent(`Hi Swagath Sweets, I\u2019d like to know the sizes and prices for: ${i.name} (gift hampers).`)}`,Uu=i=>`<a class="btn ask" href="${tx(i)}" target="_blank" rel="noopener" aria-label="Ask about ${i.name} on WhatsApp">Ask on WhatsApp</a>`,ex=i=>`<article class="card" data-id="${i.id}">
  <div class="shot" style="background:${i.bg||"#5A0F1E"}"><img class="photo" ${$0(i)}>${Ha(i)}</div>
  <div class="row"><h3>${i.name}</h3>${i.ask?"":`<b>${qe(i.price)}</b>`}</div><p>${i.line}</p>
  <div class="act">${i.ask?Uu(i):`<fieldset class="packs" aria-label="Pack size for ${i.name}">${yi(i).map((t,e)=>`<label><input type="radio" name="pack-${i.id}" value="${t.id}" ${e?"":"checked"}><span>${t.label}</span></label>`).join("")}</fieldset>
  <button class="btn add" type="button" data-card="${i.id}" aria-label="Add ${i.name} to cart">Add to cart</button>`}</div></article>`;Fl.innerHTML=Ta.map(i=>`<button type="button" class="tile" data-group="${i.id}"><img alt="" loading="lazy" decoding="async" src="${i.photo}" style="object-position:${i.focus}"><span>${i.name}</span></button>`).join("");function Ba(i,t){Yl=i,Q0=t;let e=Ta.find(a=>a.id===i),n=ke.filter(a=>Ra(a)===i),s=i!=="sweets",r=s&&!t&&n.length>Wl+3;za.classList.toggle("wide",s),za.innerHTML=(r?n.slice(0,Wl):n).map(ex).join(""),ut(".ghead h3").textContent=e.name,ut(".ghead p").textContent=e.note,Vl.hidden=!r,Vl.textContent="See more",mn("button",Fl).forEach(a=>a.setAttribute("aria-pressed",a.dataset.group===i)),ja()}function ja(){let i={};for(let t of Qn().list)i[t.p.id]=(i[t.p.id]||0)+t.qty;mn("[data-add],[data-card]").forEach(t=>{let e=ut(".n",t);e||(e=document.createElement("span"),e.className="n",e.setAttribute("aria-hidden","true"),t.append(e)),e.textContent=i[(t.dataset.add||t.dataset.card).split(":")[0]]||""})}function nx(i){let t=document.createElement("span");t.className="plus",t.setAttribute("aria-hidden","true"),t.textContent="+1",i.append(t),setTimeout(()=>t.remove(),900)}Ba("sweets",!1);function zl(i){Ba(i,!1),Us.refresh();let t=0;for(let e=ut(".ghead");e;e=e.offsetParent)t+=e.offsetTop;Xa.go(t-100)}Fl.addEventListener("click",i=>{let t=i.target.closest("button");t&&zl(t.dataset.group)});Ja.addEventListener("click",i=>{let t=i.target.closest("[data-open]");t&&zl(t.dataset.open)});Vl.addEventListener("click",()=>{Ba(Yl,!0),Us.refresh(),ut(".heart",za.children[Wl]).focus({preventScroll:!0})});var ix={laddu:Za,jamun:ka,katli:Wa,mysore:Va};ut(".best ul").innerHTML=$h.map(i=>ke.find(t=>t.id===i)).map(i=>{let t=yi(i)[0],e=ix[i.model];return`<li><div class="dish"><img ${e?"":'class="round" '}loading="lazy" decoding="async" alt="" src="${e||i.photo}"></div>
  <h3>${i.name}</h3><p><b>${qe(Ps(i,t))}</b> for ${t.label}</p>
  <div class="act">${Ha(i)}<button class="btn add" type="button" data-add="${i.id}:${t.id}" aria-label="Add ${i.name} to cart">Add to cart</button></div></li>`}).join("");za.addEventListener("change",i=>{let t=i.target.closest(".card"),e=ke.find(n=>n.id===t.dataset.id);e.photos&&(ut(".photo",t).src=e.photos[i.target.value]),ut(".row b",t).textContent=qe(Ps(e,yi(e).find(n=>n.id===i.target.value)))});mn("[data-logo]").forEach(i=>i.src=i.dataset.logo?eu:tu);var Wn=ut(".drawer:not(.favs)"),Gu=ut(".favs"),Ka=ut(".find"),Nl=ut(".favbtn"),ss=ut("#q"),Al=ut(".toast"),bi=ut(".cartbtn"),Cu,sx=i=>{Al.textContent=i,Al.classList.add("on"),clearTimeout(Cu),Cu=setTimeout(()=>Al.classList.remove("on"),1700)},Nn=ut(".added"),Pl,Qa=()=>Nn.classList.remove("on"),Fu=()=>{clearTimeout(Pl),Pl=setTimeout(Qa,4500)};function rx(i,t,e){let n=Qn(),s=n.list.find(r=>r.key===i);(t||document.body).append(Nn),Qa(),Nn.innerHTML=`<img alt="" src="${s.p.photo}" style="object-position:${s.p.focus}"><div><p>${e?"You have the most we allow":'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12.5 10 18 19.5 7"/></svg>Added to cart'}</p><strong>${s.p.name}</strong><span>${s.pack.label}, ${s.qty} in your cart</span></div><div class="go"><button type="button" class="stay">Keep shopping</button><button type="button" class="btn tocart">View cart</button></div>`,Nn.offsetWidth,Nn.classList.add("on"),Fu()}Nn.addEventListener("click",i=>{let t=i.target.closest(".tocart");if(!(!t&&!i.target.closest(".stay"))&&(Qa(),t)){let e=Nn.closest("dialog");e&&e.close(),bi.click()}});for(let i of["pointerenter","focusin"])Nn.addEventListener(i,()=>clearTimeout(Pl));for(let i of["pointerleave","focusout"])Nn.addEventListener(i,Fu);function Kl(){let i=Qn();ut("b",bi).textContent=i.count,bi.setAttribute("aria-label",`Cart, ${i.count} ${i.count===1?"item":"items"}`);let t=i.list.length>0,e=t?Sl():ru();ut(".billtop").innerHTML=`<p class="shopname">Swagath Sweets</p><p class="addr"><span>${We.address[0]}</span><span>${We.address[2]}</span><span>${We.phone}</span></p>${t?`<p class="when"><span>${new Date().toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"})}</span><span>${i.count} ${i.count===1?"item":"items"}</span></p>`:""}`,ut(".lines",Wn).innerHTML=t?i.list.map((n,s)=>`<li><i aria-hidden="true">${String(s+1).padStart(2,"0")}</i><strong>${n.p.name}</strong><b>${qe(n.sum)}</b>
    <small>${n.pack.label}</small><div class="qty"><button type="button" data-q="${n.key}" data-by="-1" aria-label="Remove one ${n.p.name}, ${n.pack.label}">\u2212</button><b>${n.qty}</b><button type="button" data-q="${n.key}" data-by="1" aria-label="Add one ${n.p.name}, ${n.pack.label}">+</button></div></li>`).join(""):'<li class="empty">Nothing in here yet.<br><button type="button" class="btn" data-shop>Shop sweets</button></li>',ut(".billend").innerHTML=t?`<p class="sub"><span>Subtotal</span><span>${qe(i.total)}</span></p><p class="tot"><span>Total</span><span>${qe(i.total)}</span></p>${au(e)}<p class="no"><span class="hid">Order number </span>${e.slice(0,6)} ${e.slice(6)}</p>`:"",ut(".dfoot").innerHTML=i.list.length?'<a class="btn" data-wa="cart" target="_blank" rel="noopener">Order on WhatsApp</a><button type="button" class="plain" data-checkout>Check out online</button><p class="note" role="status"></p>':"",ax(),ja(),Fs()}function Fs(){if(!Wn.open)return;let i=ut(".roll",Wn),t=ut(".paper",Wn),e=Qn().list.length,n=innerWidth>900,s=getComputedStyle(i),r=()=>i.clientHeight-parseFloat(s.paddingTop)-parseFloat(s.paddingBottom),a=(m,g,S)=>(Wn.dataset.cols=m,Wn.classList.toggle("tight",g),t.style.minHeight="",t.style.setProperty("--air","0px"),t.style.setProperty("--tall","0px"),t.style.zoom=S,t.getBoundingClientRect().height<=r());(()=>{for(let g=n?1.12:1;g>=.94;g-=.03)if(a(1,!1,g))return;for(let g of n?[1,2,3]:[1]){if(g>1&&e<g*2)break;for(let S=n?1.12:1;S>=(n?.86:.8);S-=.03)if(a(g,!0,S))return}let m=n?Math.min(3,Math.max(1,e>>1)):1;for(let g=.85;g>=.44;g-=.03)if(a(m,!0,g))return})();let c=+t.style.zoom,l=Math.max(0,(r()-t.getBoundingClientRect().height-2)/c),h=Math.ceil(e/Wn.dataset.cols)||1,d=Math.min(40,l*.25),p=Math.min(12,Math.floor((l-d)/h/2));t.style.setProperty("--tall",d+"px"),t.style.setProperty("--air",p+"px"),t.style.minHeight=Math.floor((r()-1)/c)+"px"}addEventListener("resize",Fs);document.fonts.addEventListener("loadingdone",Fs);function ax(){let i=Qn(),t=`Hi Swagath Sweets, I\u2019d like to order:
${i.list.map(e=>`${e.qty} \xD7 ${e.p.name}, ${e.pack.label}: ${qe(e.sum)}`).join(`
`)}
Total: ${qe(i.total)}${i.list.length?`
Order no. ${Sl()}`:""}`;mn("[data-wa]").forEach(e=>e.href=`https://wa.me/${We.whatsapp}?text=${encodeURIComponent(e.dataset.wa==="cart"?t:"Hi Swagath Sweets, I have a question.")}`)}var Yu=i=>{let t=!i.ask&&yi(i)[0];return`<li><img alt="" loading="lazy" src="${i.photo}" style="object-position:${i.focus}"><strong><button type="button" class="see" data-see="${i.id}">${i.name}</button><small>${t?`${qe(Ps(i,t))} for ${t.label}`:"Price on request"}</small></strong>${Ha(i)}${t?`<button class="btn add" type="button" data-add="${i.id}:${t.id}">Add to cart</button>`:Uu(i)}</li>`};function zu(){let i=bl().length,t=ut("b",Nl);t.textContent=i,t.hidden=!i,Nl.setAttribute("aria-label",`Favourites, ${i} ${i===1?"sweet":"sweets"}`),mn("[data-fav]").forEach(n=>n.setAttribute("aria-pressed",Os(n.dataset.fav)));let e=bl().map(n=>ke.find(s=>s.id===n)).filter(Boolean);ut(".lines",Gu).innerHTML=e.map(Yu).join("")||'<li class="empty" style="display:block">No favourites yet. Tap the heart on a sweet to keep it here.<br><button type="button" class="btn" data-shop>Shop sweets</button></li>',ja()}function Ku(){let i=ss.value.trim(),t=_l(i);ut(".found").textContent=i?t.length?`${t.length} ${t.length===1?"result":"results"}`:`Nothing matches \u201C${i}\u201D. Try ladoo, burfi or kaju.`:"All our sweets and gift boxes",ut(".lines",Ka).innerHTML=t.map(Yu).join(""),ut(".lines",Ka).scrollTop=0,ja()}function Du(i){let t=Ra(ke.find(s=>s.id===i));(t!==Yl||!ut(`.card[data-id="${i}"]`))&&(Ba(t,!0),Us.refresh());let e=ut(`.card[data-id="${i}"]`),n=0;for(let s=e;s;s=s.offsetParent)n+=s.offsetTop;mn("dialog[open]").forEach(s=>s.close()),scrollTo({top:n-100,behavior:"instant"}),Us.jump(),ut(".act .btn",e).focus({preventScroll:!0}),e.classList.add("spot"),setTimeout(()=>e.classList.remove("spot"),1800)}hu(zu);zu();Nl.addEventListener("click",()=>Gu.showModal());ut(".findbtn").addEventListener("click",()=>{ss.value="",Ku(),Ka.showModal(),ss.focus()});ss.addEventListener("input",Ku);ut("form",Ka).addEventListener("submit",i=>{i.preventDefault();let t=ss.value.trim()&&_l(ss.value)[0];t&&Du(t.id)});document.addEventListener("click",i=>{let t=i.target,e=t.closest("dialog"),n=t.closest("[data-fav]"),s=t.closest("[data-see]"),r=t.closest("[data-add]"),a=t.closest("[data-card]"),o=t.closest("[data-q]"),c=r?r.dataset.add:a?`${a.dataset.card}:${ut("input:checked",a.closest(".card")).value}`:null;if(c){let l=Qn().count;yl(c,1);let h=Qn().count===l;rx(c,e,h),h||nx(r||a),bi.classList.remove("hop"),bi.offsetWidth,bi.classList.add("hop")}if(n){let l=n.dataset.fav;cu(l),e?n.isConnected||(ut(".heart",e)||ut(".close",e)).focus():sx(`${ke.find(h=>h.id===l).name} ${Os(l)?"added to":"removed from"} favourites`)}if(s&&Du(s.dataset.see),o){let{q:l,by:h}=o.dataset;yl(l,+h),(ut(`[data-q="${l}"][data-by="${h}"]`)||ut(".close",Wn)).focus()}t.closest("[data-shop]")&&(e.close(),Xa.go(ut("#shop").offsetTop)),t.closest("[data-checkout]")&&(ut(".note").textContent="This is a sample store, so checkout isn\u2019t connected yet. No order has been placed.",Fs()),e&&(t.closest(".close")||t===e)&&e.close()});bi.addEventListener("click",()=>{Qa(),Kl(),Wn.showModal(),Fs()});su(Kl);Kl();var _u=i=>`<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Swagath Sweets, "+i)}" target="_blank" rel="noopener">Get directions</a>`,Iu=i=>`<a href="tel:${i.dial}">${i.phone}</a>`,La=We.second;ut(".visit dl").innerHTML=[["Hanamkonda",`${We.address.join("<br>")}<br>${Iu(We)} ${_u("Lashkar Bazaar, Hanamkonda, Telangana 506001")}`],["Pochammaidan",La&&`${La.address.join("<br>")}<br>${Iu(La)} ${_u(La.address.join(", "))}`],["Open",We.hours],["Write to us",`<a href="mailto:${We.email}">${We.email}</a><br><a href="https://www.instagram.com/${We.instagram}/" target="_blank" rel="noopener">Instagram</a> <a href="https://www.facebook.com/${We.facebook}" target="_blank" rel="noopener">Facebook</a>`]].filter(i=>i[1]).map(([i,t])=>`<div><dt>${i}</dt><dd>${t}</dd></div>`).join("");var Au=[],Ol=!1,Ml=0;function $a(i){let t=innerWidth,e=Rl.clientHeight,n=t/e<.85,s=Tl.offsetHeight;if(i!==!0&&t===pe.w&&e===pe.view&&s===pe.h)return;Object.assign(pe,{w:t,view:e,h:s,top:Tl.offsetTop}),kl.forEach((a,o)=>{a.style.fontSize="100px",Au[o]=Math.min(t*.82/a.offsetWidth,e*(n?.21:.315)/100)*100,a.style.fontSize=Au[o]+"px"});let r=ut(".mark");r.style.fontSize="100px",r.style.fontSize=t*.965/ut(".word").offsetWidth*100+"px",Hu()}function Hu(){ye&&(Da.setPixelRatio(Ol?Math.min(devicePixelRatio,1.25):ie(devicePixelRatio,1.5,B0?1.75:2)),Da.setSize(pe.w,pe.view,!1),ye.size(pe.w,pe.view))}var El=i=>`rgb(${i.map(t=>Math.round(t*255)).join()})`,Mu=(i,t,e,n)=>{let s=i.x-t,r=(i.v+e*s)*n,a=Math.exp(-e*n);return i.v=(i.v-e*r)*a,i.x=t+(s+r)*a,Math.abs(i.x-t)<4e-4&&Math.abs(i.v)<.002&&(i.x=t,i.v=0),i.x},Eu={x:0,v:0},wu={x:0,v:0},qu=mn("main > section:not(.stage), footer").map(i=>{let t=getComputedStyle(i);return{el:i,bg:t.backgroundColor,ink:t.color}}),Ju=()=>qu.forEach(i=>{i.y=i.el.offsetTop,i.h=i.el.offsetHeight});new ResizeObserver(Ju).observe(ut("main"));Ju();var ox=ut(".glow"),lx=ut(".mist"),ge=(i,t,e)=>{let n=i._was||={};n[t]!==e&&(n[t]=e,i.style[t]=e)},Ua=ut(".nav"),Us=yu(Pn),Da,ye,es=0,Tu=-1,Vn=Pn?0:1,Ll=performance.now(),cx=0,Ru="",Zu=-1,Ga=0,Gs=!Pn,hx=vi("#FFFFFF"),ux=vi("#FFC873"),dx=vi("#5A0F1E"),Si=0,Xu=()=>{let i=scrollY-pe.top-Gl(),t=Ou();return i<=0?0:i<t?i/t:1+ie((i-t)/pe.view)},Dl=()=>ie((scrollY-pe.top)/Gl(),0,1)*qa;function px(i){let t=Math.min(Math.floor(i),ts),e=Math.min(t+1,ts),n=i-t,s=Ee(.15,.85,n),r=Ee(.05,.95,Si),a=Pn?0:ie(Si-1),o=El(Ls(Ls(Ls(sn[t]._bg,sn[e]._bg,s),ux,Ee(.02,.6,Si)),hx,Ee(.42,.98,Si))),c=El(r>.45?sn[0]._ink:n<.5?sn[t]._ink:sn[e]._ink);ge(Rl,"backgroundColor",o),ge(ox,"opacity",nn(sn[t]._glow,sn[e]._glow,s)*(1-r)),ge(lx,"opacity",Ee(0,.3,a)),ge(Rl,"color",c);let l=pe.w,h=pe.view,d=l/h<.85,p=Ul.length;ge(is,"transform",a?`translateY(${a*h*.38}px)`:"none"),ge(is,"opacity",1-Ee(.3,.85,a)),ge(Ya,"transform",a?`translateY(${a*h*.16}px)`:"none"),ge(Ya,"opacity",1-Ee(.25,.75,a)),ge(Ja,"opacity",1-Ee(0,.28,a)),ge(kn,"opacity",1-Ee(0,.28,a)),ge(kl[ts],"color",El(Ls(vi(sn[ts].pop),dx,r))),kl.forEach((g,S)=>{let f=S-i,u=Math.abs(f)<.98;if(ge(g,"visibility",u?"visible":"hidden"),!u)return;let M=S>=1&&S<=p,I=h*(d?.27:.25),C=!M||S===1&&f>0,T=M&&!(S===1&&f>0)?f*l*1.05:0,w=C?f*h*.75:0,R=S===0&&Vn>0?Vn**3*h*.5:0;ge(g,"transform",`translate(-50%,-50%) translate(${T}px,${I+w+R}px)`),ge(g,"opacity",1-Ee(.35,.8,Math.abs(f)))});let m=Math.round(i);if(Su.forEach((g,S)=>{let f=1-Ee(.12,.42,Math.abs(S-i));ge(g,"visibility",f?"visible":"hidden"),f?(ge(g,"opacity",f),ge(g,"transform",`translateY(${(S-i)*40}px)`)):ge(g,"opacity",0)}),m!==Tu){Su.forEach((S,f)=>S.inert=f!==m),Tu=m;let g=m>=1&&m<=p;kn.style.visibility=g?"visible":"hidden",bu.forEach((S,f)=>S.setAttribute("aria-current",f+1===m)),g&&kn.scrollWidth>kn.clientWidth&&kn.scrollTo({left:bu[m-1].offsetLeft-kn.clientWidth/2+50,behavior:"smooth"})}return{bg:o,ink:c}}function Bu(i){requestAnimationFrame(Bu),fx(i)}function fx(i){let t=i-Ll,e=Math.min(.05,t/1e3);Ll=i,cx+=Pn?0:e,Xa.update(e);let n=scrollY,s=n<pe.top+pe.h,r;Math.abs(n-Zu)>.5?(Zu=n,Ga=0):Ga+=e;for(let c of qu)c.y-n<=36&&c.y+c.h-n>36&&(r={ink:c.ink,bg:c.bg,cb:c.bg});let a=r;if(Us.update(e),s){let c=Dl();Eu.x=es,es=Pn?c:Mu(Eu,c,22,e),Vn>0&&!Gs&&(Vn=Math.max(0,Vn-e/1.5));let l=Xu();wu.x=Si,Si=Pn?l:Mu(wu,l,22,e);let h=Math.min(es,ts),d=px(h);ye&&(ye.tail=ie(Si),ye.update(h,e,Vn*Vn*(3-2*Vn)),ye.render(),!Ol&&!Gs&&!document.hidden&&t<200&&(Ml=ie(Ml+(t>24?1:-1),0,60),Ml===60&&Ga>.5&&(Ol=!0,Hu()))),r=a||{ink:d.ink,bg:"transparent",cb:d.bg}}let o=r&&r.ink+r.bg+r.cb;r&&o!==Ru&&(Ru=o,Ua.style.setProperty("--nc",r.ink),Ua.classList.toggle("lit",r.ink.match(/\d+/g).slice(0,3).reduce((c,l)=>c+ +l,0)>380),Ua.style.setProperty("--nb",r.bg),Ua.style.setProperty("--cb",r.cb))}async function mx(i){let t=ut(".intro"),e=ut(".ilogo",t),n=ut(".logo"),s=()=>{Gs=!1,t.remove(),n.style.visibility=""};if(Pn||scrollY>innerHeight*.5)return s();let r=new Promise(l=>["wheel","pointerdown","keydown"].forEach(h=>addEventListener(h,l,{once:!0,passive:!0}))),a=Promise.all(e.getAnimations({subtree:!0}).map(l=>l.finished)).then(()=>new Promise(l=>setTimeout(l,220)));await Promise.race([Promise.all([a,i]),r,new Promise(l=>setTimeout(l,8e3))]),e.getAnimations({subtree:!0}).forEach(l=>l.finish()),t.style.animation="none",t.style.pointerEvents="none",n.style.visibility="hidden";let o=e.getBoundingClientRect(),c=ut("img",n).getBoundingClientRect();Gs=!1,ut(".veil",t).animate([{opacity:1},{opacity:0}],{duration:560,delay:40,easing:"ease-in-out",fill:"both"}),e.animate([{transform:"none"},{transform:`translate(${c.left-o.left}px,${c.top-o.top}px) scale(${c.width/o.width},${c.height/o.height})`}],{duration:800,easing:"cubic-bezier(.65,0,.15,1)",fill:"both"}).finished.then(s,s)}var ju=i=>new Promise(t=>setTimeout(t,i)),ku=ut("#fonts"),gx=Promise.race([(ku.media==="all"?Promise.resolve():new Promise(i=>ku.addEventListener("load",i,{once:!0}))).then(()=>Promise.all([document.fonts.load("100px Abril Fatface"),document.fonts.load("700 100px Cinzel")])),ju(1200)]);try{Da=new Ea({canvas:Nu,antialias:!1,alpha:!0,powerPreference:"high-performance"}),ye=new Pa(Da,Ul)}catch(i){console.error("3D is unavailable, showing the page without it",i),ye=null}$a(!0);addEventListener("resize",$a);document.fonts.addEventListener("loadingdone",()=>$a(!0));var ns=null,Fa=null;is.addEventListener("pointerdown",i=>{ns=i.clientX,Fa=[i.clientX,i.clientY]});var Qu=i=>{let t=Nu.getBoundingClientRect();return ye&&Xu()<.5&&ye.hit((i.clientX-t.left)/t.width*2-1,(i.clientY-t.top)/t.height*2-1)};is.addEventListener("click",i=>{if(Fa&&Math.hypot(i.clientX-Fa[0],i.clientY-Fa[1])>8)return;let t=Qu(i);t?.set&&zl(t.set)});is.addEventListener("pointermove",i=>{i.pointerType==="mouse"&&ns===null&&(is.style.cursor=Qu(i)?.set?"pointer":"")});addEventListener("pointermove",i=>{if(ye&&(i.pointerType==="mouse"&&(ye.mx=i.clientX/innerWidth*2-1,ye.my=i.clientY/innerHeight*2-1),ns!==null)){let t=i.clientX-ns;ns=i.clientX,ye.spin+=t*.009,ye.vel=t*.25}});["pointerup","pointercancel"].forEach(i=>addEventListener(i,()=>ns=null));var wl=ye?ye.load(Math.round(Dl()),i=>!Gs&&Vn>0&&es<.2||Ga<.15&&Math.abs(i+1-es)>1.6):{first:null,all:null};await gx;$a(!0);es=Dl();Ll=performance.now();requestAnimationFrame(Bu);mx(wl.first&&wl.first.then(()=>Promise.race([wl.all,ju(350)])));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
