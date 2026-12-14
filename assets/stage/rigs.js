var inkElement=tag=>globalThis.document?globalThis.document.createElement(tag):new OffscreenCanvas(1,1);
var Cast=(()=>{var xs=Object.defineProperty;var sh=Object.getOwnPropertyDescriptor;var oh=Object.getOwnPropertyNames;var lh=Object.prototype.hasOwnProperty;var rl=(s,e)=>{for(var t in e)xs(s,t,{get:e[t],enumerable:!0})},ch=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of oh(e))!lh.call(s,i)&&i!==t&&xs(s,i,{get:()=>e[i],enumerable:!(n=sh(e,i))||n.enumerable});return s};var hh=s=>ch(xs({},"__esModule",{value:!0}),s);var Vu={};rl(Vu,{actor:()=>Fu,art:()=>rh,critter:()=>jc,drawInk:()=>ah,jumper:()=>Bu,master:()=>nh,paintHat:()=>Qc,portrait:()=>Xc});var at={};rl(at,{BackSide:()=>yr,BoxGeometry:()=>An,CanvasTexture:()=>$n,Color:()=>tt,ConeGeometry:()=>Or,CylinderGeometry:()=>pn,DirectionalLight:()=>Bi,DoubleSide:()=>Vi,FogExp2:()=>Ui,Group:()=>En,HemisphereLight:()=>Fi,InstancedMesh:()=>Oi,LinearFilter:()=>Wa,LinearMipmapLinearFilter:()=>Qa,Matrix4:()=>$e,Mesh:()=>dn,MeshBasicMaterial:()=>kn,MeshStandardMaterial:()=>mi,Object3D:()=>Tt,OctahedronGeometry:()=>pi,PerspectiveCamera:()=>di,PlaneGeometry:()=>zn,PointLight:()=>Ha,Quaternion:()=>un,RepeatWrapping:()=>Pi,SRGBColorSpace:()=>Zt,Scene:()=>Di,ShaderMaterial:()=>Ii,SphereGeometry:()=>Cn,Sprite:()=>Ni,SpriteMaterial:()=>fi,TorusGeometry:()=>Br,Vector2:()=>Le,Vector3:()=>I});var Zs=0,yr=1,Vi=2;var al=100;var sl=204,ol=205;var uh=0;var Jl=300,dh=301;var Pi=1e3,La=1001,ll=1002,pr=1003;var Wa=1006;var Qa=1008;var fh=1014,Kl=1015;var ph=1020;var cl=1026,hl=1027,mh=1028;var Aa=2300,Xs=2301,ys=2302,ul=2400,dl=2401,fl=2402;var gh="",Zt="srgb",Vo="srgb-linear",vh="display-p3",ec="display-p3-linear",qs="linear",pl="srgb",ml="rec709",gl="p3";var ji=7680;var $s=35044;var Ea=2e3,Ys=2001,mr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,a=n.length;i<a;i++)n[i].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ta=Math.PI/180,vl=180/Math.PI;function qn(){let s=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Vt[255&s]+Vt[s>>8&255]+Vt[s>>16&255]+Vt[s>>24&255]+"-"+Vt[255&e]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[63&t|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[255&n]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function Pt(s,e,t){return Math.max(e,Math.min(t,s))}function xh(s,e){return(s%e+e)%e}function _s(s,e,t){return(1-t)*s+t*e}function Dn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ct(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var Le=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return this.x=a*n-o*i+e.x,this.y=a*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class s{constructor(e,t,n,i,a,o,c,l,h){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,o,c,l,h)}set(e,t,n,i,a,o,c,l,h){let r=this.elements;return r[0]=e,r[1]=i,r[2]=c,r[3]=t,r[4]=a,r[5]=l,r[6]=n,r[7]=o,r[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,a=this.elements,o=n[0],c=n[3],l=n[6],h=n[1],r=n[4],d=n[7],p=n[2],f=n[5],m=n[8],w=i[0],T=i[3],_=i[6],b=i[1],v=i[4],x=i[7],R=i[2],V=i[5],N=i[8];return a[0]=o*w+c*b+l*R,a[3]=o*T+c*v+l*V,a[6]=o*_+c*x+l*N,a[1]=h*w+r*b+d*R,a[4]=h*T+r*v+d*V,a[7]=h*_+r*x+d*N,a[2]=p*w+f*b+m*R,a[5]=p*T+f*v+m*V,a[8]=p*_+f*x+m*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],o=e[4],c=e[5],l=e[6],h=e[7],r=e[8];return t*o*r-t*c*h-n*a*r+n*c*l+i*a*h-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],o=e[4],c=e[5],l=e[6],h=e[7],r=e[8],d=r*o-c*h,p=c*l-r*a,f=h*a-o*l,m=t*d+n*p+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/m;return e[0]=d*w,e[1]=(i*h-r*n)*w,e[2]=(c*n-i*o)*w,e[3]=p*w,e[4]=(r*t-i*l)*w,e[5]=(i*a-c*t)*w,e[6]=f*w,e[7]=(n*l-h*t)*w,e[8]=(o*t-n*a)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,o,c){let l=Math.cos(a),h=Math.sin(a);return this.set(n*l,n*h,-n*(l*o+h*c)+o+e,-i*h,i*l,-i*(-h*o+l*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(bs.makeScale(e,t)),this}rotate(e){return this.premultiply(bs.makeRotation(-e)),this}translate(e,t){return this.premultiply(bs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bs=new Ye;function yh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function xl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var yl={};function tc(s){s in yl||(yl[s]=!0,console.warn(s))}var _l=new Ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),bl=new Ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),qr={[Vo]:{transfer:qs,primaries:ml,toReference:s=>s,fromReference:s=>s},[Zt]:{transfer:pl,primaries:ml,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ec]:{transfer:qs,primaries:gl,toReference:s=>s.applyMatrix3(bl),fromReference:s=>s.applyMatrix3(_l)},[vh]:{transfer:pl,primaries:gl,toReference:s=>s.convertSRGBToLinear().applyMatrix3(bl),fromReference:s=>s.applyMatrix3(_l).convertLinearToSRGB()}},_h=new Set([Vo,ec]),yn={enabled:!0,_workingColorSpace:Vo,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!_h.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=qr[e].toReference;return(0,qr[t].fromReference)(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return qr[s].primaries},getTransfer:function(s){return s===gh?qs:qr[s].transfer}};function fr(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function Ms(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var Zi,Js=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Zi===void 0&&(Zi=xl("canvas")),Zi.width=e.width,Zi.height=e.height;let n=Zi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Zi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let o=0;o<a.length;o++)a[o]=255*fr(a[o]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*fr(t[n]/255)):t[n]=fr(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bh=0,Ks=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let o=0,c=i.length;o<c;o++)i[o].isDataTexture?a.push(Ss(i[o].image)):a.push(Ss(i[o]))}else a=Ss(i);n.url=a}return t||(e.images[this.uuid]=n),n}};function Ss(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Js.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mh=0,hn=class s extends mr{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=1001,i=1001,a=1006,o=1008,c=1023,l=1009,h=s.DEFAULT_ANISOTROPY,r=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=qn(),this.name="",this.source=new Ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=r,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pi:e.x=e.x-Math.floor(e.x);break;case La:e.x=e.x<0?0:1;break;case ll:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Pi:e.y=e.y-Math.floor(e.y);break;case La:e.y=e.y<0?0:1;break;case ll:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null,hn.DEFAULT_MAPPING=Jl,hn.DEFAULT_ANISOTROPY=1;var Sn=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*a,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*a,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*a,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*a,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a,l=e.elements,h=l[0],r=l[4],d=l[8],p=l[1],f=l[5],m=l[9],w=l[2],T=l[6],_=l[10];if(Math.abs(r-p)<.01&&Math.abs(d-w)<.01&&Math.abs(m-T)<.01){if(Math.abs(r+p)<.1&&Math.abs(d+w)<.1&&Math.abs(m+T)<.1&&Math.abs(h+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(h+1)/2,x=(f+1)/2,R=(_+1)/2,V=(r+p)/4,N=(d+w)/4,S=(m+T)/4;return v>x&&v>R?v<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(v),i=V/n,a=N/n):x>R?x<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(x),n=V/i,a=S/i):R<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(R),n=N/a,i=S/a),this.set(n,i,a,t),this}let b=Math.sqrt((T-m)*(T-m)+(d-w)*(d-w)+(p-r)*(p-r));return Math.abs(b)<.001&&(b=1),this.x=(T-m)/b,this.y=(d-w)/b,this.z=(p-r)/b,this.w=Math.acos((h+f+_-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var eo=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pr,this.minFilter=pr,this.wrapR=La,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var to=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pr,this.minFilter=pr,this.wrapR=La,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,o,c){let l=n[i+0],h=n[i+1],r=n[i+2],d=n[i+3],p=a[o+0],f=a[o+1],m=a[o+2],w=a[o+3];if(c===0)return e[t+0]=l,e[t+1]=h,e[t+2]=r,void(e[t+3]=d);if(c===1)return e[t+0]=p,e[t+1]=f,e[t+2]=m,void(e[t+3]=w);if(d!==w||l!==p||h!==f||r!==m){let T=1-c,_=l*p+h*f+r*m+d*w,b=_>=0?1:-1,v=1-_*_;if(v>Number.EPSILON){let R=Math.sqrt(v),V=Math.atan2(R,_*b);T=Math.sin(T*V)/R,c=Math.sin(c*V)/R}let x=c*b;if(l=l*T+p*x,h=h*T+f*x,r=r*T+m*x,d=d*T+w*x,T===1-c){let R=1/Math.sqrt(l*l+h*h+r*r+d*d);l*=R,h*=R,r*=R,d*=R}}e[t]=l,e[t+1]=h,e[t+2]=r,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,a,o){let c=n[i],l=n[i+1],h=n[i+2],r=n[i+3],d=a[o],p=a[o+1],f=a[o+2],m=a[o+3];return e[t]=c*m+r*d+l*f-h*p,e[t+1]=l*m+r*p+h*d-c*f,e[t+2]=h*m+r*f+c*p-l*d,e[t+3]=r*m-c*d-l*p-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,a=e._z,o=e._order,c=Math.cos,l=Math.sin,h=c(n/2),r=c(i/2),d=c(a/2),p=l(n/2),f=l(i/2),m=l(a/2);switch(o){case"XYZ":this._x=p*r*d+h*f*m,this._y=h*f*d-p*r*m,this._z=h*r*m+p*f*d,this._w=h*r*d-p*f*m;break;case"YXZ":this._x=p*r*d+h*f*m,this._y=h*f*d-p*r*m,this._z=h*r*m-p*f*d,this._w=h*r*d+p*f*m;break;case"ZXY":this._x=p*r*d-h*f*m,this._y=h*f*d+p*r*m,this._z=h*r*m+p*f*d,this._w=h*r*d-p*f*m;break;case"ZYX":this._x=p*r*d-h*f*m,this._y=h*f*d+p*r*m,this._z=h*r*m-p*f*d,this._w=h*r*d+p*f*m;break;case"YZX":this._x=p*r*d+h*f*m,this._y=h*f*d+p*r*m,this._z=h*r*m-p*f*d,this._w=h*r*d-p*f*m;break;case"XZY":this._x=p*r*d-h*f*m,this._y=h*f*d-p*r*m,this._z=h*r*m+p*f*d,this._w=h*r*d+p*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],a=t[8],o=t[1],c=t[5],l=t[9],h=t[2],r=t[6],d=t[10],p=n+c+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(r-l)*f,this._y=(a-h)*f,this._z=(o-i)*f}else if(n>c&&n>d){let f=2*Math.sqrt(1+n-c-d);this._w=(r-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(a+h)/f}else if(c>d){let f=2*Math.sqrt(1+c-n-d);this._w=(a-h)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+r)/f}else{let f=2*Math.sqrt(1+d-n-c);this._w=(o-i)/f,this._x=(a+h)/f,this._y=(l+r)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,a=e._z,o=e._w,c=t._x,l=t._y,h=t._z,r=t._w;return this._x=n*r+o*c+i*h-a*l,this._y=i*r+o*l+a*c-n*h,this._z=a*r+o*h+n*l-i*c,this._w=o*r-n*c-i*l-a*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,a=this._z,o=this._w,c=o*e._w+n*e._x+i*e._y+a*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=o,this._x=n,this._y=i,this._z=a,this;let l=1-c*c;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}let h=Math.sqrt(l),r=Math.atan2(h,c),d=Math.sin((1-t)*r)/h,p=Math.sin(t*r)/h;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=i*d+this._y*p,this._z=a*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ml.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ml.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,a=e.elements,o=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*o,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*o,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,a=e.x,o=e.y,c=e.z,l=e.w,h=2*(o*i-c*n),r=2*(c*t-a*i),d=2*(a*n-o*t);return this.x=t+l*h+o*d-c*r,this.y=n+l*r+c*h-a*d,this.z=i+l*d+a*r-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,a=e.z,o=t.x,c=t.y,l=t.z;return this.x=i*l-a*c,this.y=a*o-n*l,this.z=n*c-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ws.copy(this).projectOnVector(e),this.sub(ws)}reflect(e){return this.sub(ws.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ws=new I,Ml=new un,Tn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let o=0,c=a.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,_n):_n.fromBufferAttribute(a,o),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$r.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(e.matrixWorld),this.union($r)}let i=e.children;for(let a=0,o=i.length;a<o;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),Yr.subVectors(this.max,br),Xi.subVectors(e.a,br),qi.subVectors(e.b,br),$i.subVectors(e.c,br),ii.subVectors(qi,Xi),ri.subVectors($i,qi),wi.subVectors(Xi,$i);let t=[0,-ii.z,ii.y,0,-ri.z,ri.y,0,-wi.z,wi.y,ii.z,0,-ii.x,ri.z,0,-ri.x,wi.z,0,-wi.x,-ii.y,ii.x,0,-ri.y,ri.x,0,-wi.y,wi.x,0];return!!Ts(t,Xi,qi,$i,Yr)&&(t=[1,0,0,0,1,0,0,0,1],!!Ts(t,Xi,qi,$i,Yr)&&(Jr.crossVectors(ii,ri),t=[Jr.x,Jr.y,Jr.z],Ts(t,Xi,qi,$i,Yr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(_n).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Wn=[new I,new I,new I,new I,new I,new I,new I,new I],_n=new I,$r=new Tn,Xi=new I,qi=new I,$i=new I,ii=new I,ri=new I,wi=new I,br=new I,Yr=new I,Jr=new I,Ti=new I;function Ts(s,e,t,n,i){for(let a=0,o=s.length-3;a<=o;a+=3){Ti.fromArray(s,a);let c=i.x*Math.abs(Ti.x)+i.y*Math.abs(Ti.y)+i.z*Math.abs(Ti.z),l=e.dot(Ti),h=t.dot(Ti),r=n.dot(Ti);if(Math.max(-Math.max(l,h,r),Math.min(l,h,r))>c)return!1}return!0}var Sh=new Tn,Mr=new I,Ls=new I,Ln=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sh.setFromPoints(e).getCenter(n);let i=0;for(let a=0,o=e.length;a<o;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);let t=Mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Mr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ls.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(Ls)),this.expandByPoint(Mr.copy(e.center).sub(Ls))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qn=new I,As=new I,Kr=new I,ai=new I,Es=new I,ea=new I,Cs=new I,gr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){As.copy(e).add(t).multiplyScalar(.5),Kr.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(As);let a=.5*e.distanceTo(t),o=-this.direction.dot(Kr),c=ai.dot(this.direction),l=-ai.dot(Kr),h=ai.lengthSq(),r=Math.abs(1-o*o),d,p,f,m;if(r>0)if(d=o*l-c,p=o*c-l,m=a*r,d>=0)if(p>=-m)if(p<=m){let w=1/r;d*=w,p*=w,f=d*(d+o*p+2*c)+p*(o*d+p+2*l)+h}else p=a,d=Math.max(0,-(o*p+c)),f=-d*d+p*(p+2*l)+h;else p=-a,d=Math.max(0,-(o*p+c)),f=-d*d+p*(p+2*l)+h;else p<=-m?(d=Math.max(0,-(-o*a+c)),p=d>0?-a:Math.min(Math.max(-a,-l),a),f=-d*d+p*(p+2*l)+h):p<=m?(d=0,p=Math.min(Math.max(-a,-l),a),f=p*(p+2*l)+h):(d=Math.max(0,-(o*a+c)),p=d>0?a:Math.min(Math.max(-a,-l),a),f=-d*d+p*(p+2*l)+h);else p=o>0?-a:a,d=Math.max(0,-(o*p+c)),f=-d*d+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(As).addScaledVector(Kr,p),f}intersectSphere(e,t){Qn.subVectors(e.center,this.origin);let n=Qn.dot(this.direction),i=Qn.dot(Qn)-n*n,a=e.radius*e.radius;if(i>a)return null;let o=Math.sqrt(a-i),c=n-o,l=n+o;return l<0?null:c<0?this.at(l,t):this.at(c,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,o,c,l,h=1/this.direction.x,r=1/this.direction.y,d=1/this.direction.z,p=this.origin;return h>=0?(n=(e.min.x-p.x)*h,i=(e.max.x-p.x)*h):(n=(e.max.x-p.x)*h,i=(e.min.x-p.x)*h),r>=0?(a=(e.min.y-p.y)*r,o=(e.max.y-p.y)*r):(a=(e.max.y-p.y)*r,o=(e.min.y-p.y)*r),n>o||a>i?null:((a>n||isNaN(n))&&(n=a),(o<i||isNaN(i))&&(i=o),d>=0?(c=(e.min.z-p.z)*d,l=(e.max.z-p.z)*d):(c=(e.max.z-p.z)*d,l=(e.min.z-p.z)*d),n>l||c>i?null:((c>n||n!=n)&&(n=c),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,i,a){Es.subVectors(t,e),ea.subVectors(n,e),Cs.crossVectors(Es,ea);let o,c=this.direction.dot(Cs);if(c>0){if(i)return null;o=1}else{if(!(c<0))return null;o=-1,c=-c}ai.subVectors(this.origin,e);let l=o*this.direction.dot(ea.crossVectors(ai,ea));if(l<0)return null;let h=o*this.direction.dot(Es.cross(ai));if(h<0||l+h>c)return null;let r=-o*ai.dot(Cs);return r<0?null:this.at(r/c,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class s{constructor(e,t,n,i,a,o,c,l,h,r,d,p,f,m,w,T){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,o,c,l,h,r,d,p,f,m,w,T)}set(e,t,n,i,a,o,c,l,h,r,d,p,f,m,w,T){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=a,_[5]=o,_[9]=c,_[13]=l,_[2]=h,_[6]=r,_[10]=d,_[14]=p,_[3]=f,_[7]=m,_[11]=w,_[15]=T,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Yi.setFromMatrixColumn(e,0).length(),a=1/Yi.setFromMatrixColumn(e,1).length(),o=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,a=e.z,o=Math.cos(n),c=Math.sin(n),l=Math.cos(i),h=Math.sin(i),r=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let p=o*r,f=o*d,m=c*r,w=c*d;t[0]=l*r,t[4]=-l*d,t[8]=h,t[1]=f+m*h,t[5]=p-w*h,t[9]=-c*l,t[2]=w-p*h,t[6]=m+f*h,t[10]=o*l}else if(e.order==="YXZ"){let p=l*r,f=l*d,m=h*r,w=h*d;t[0]=p+w*c,t[4]=m*c-f,t[8]=o*h,t[1]=o*d,t[5]=o*r,t[9]=-c,t[2]=f*c-m,t[6]=w+p*c,t[10]=o*l}else if(e.order==="ZXY"){let p=l*r,f=l*d,m=h*r,w=h*d;t[0]=p-w*c,t[4]=-o*d,t[8]=m+f*c,t[1]=f+m*c,t[5]=o*r,t[9]=w-p*c,t[2]=-o*h,t[6]=c,t[10]=o*l}else if(e.order==="ZYX"){let p=o*r,f=o*d,m=c*r,w=c*d;t[0]=l*r,t[4]=m*h-f,t[8]=p*h+w,t[1]=l*d,t[5]=w*h+p,t[9]=f*h-m,t[2]=-h,t[6]=c*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,f=o*h,m=c*l,w=c*h;t[0]=l*r,t[4]=w-p*d,t[8]=m*d+f,t[1]=d,t[5]=o*r,t[9]=-c*r,t[2]=-h*r,t[6]=f*d+m,t[10]=p-w*d}else if(e.order==="XZY"){let p=o*l,f=o*h,m=c*l,w=c*h;t[0]=l*r,t[4]=-d,t[8]=h*r,t[1]=p*d+w,t[5]=o*r,t[9]=f*d-m,t[2]=m*d-f,t[6]=c*r,t[10]=w*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wh,e,Th)}lookAt(e,t,n){let i=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),si.crossVectors(n,Jt),si.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),si.crossVectors(n,Jt)),si.normalize(),ta.crossVectors(Jt,si),i[0]=si.x,i[4]=ta.x,i[8]=Jt.x,i[1]=si.y,i[5]=ta.y,i[9]=Jt.y,i[2]=si.z,i[6]=ta.z,i[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,a=this.elements,o=n[0],c=n[4],l=n[8],h=n[12],r=n[1],d=n[5],p=n[9],f=n[13],m=n[2],w=n[6],T=n[10],_=n[14],b=n[3],v=n[7],x=n[11],R=n[15],V=i[0],N=i[4],S=i[8],E=i[12],X=i[1],W=i[5],ae=i[9],H=i[13],Se=i[2],Re=i[6],ye=i[10],Fe=i[14],ce=i[3],Y=i[7],he=i[11],Ce=i[15];return a[0]=o*V+c*X+l*Se+h*ce,a[4]=o*N+c*W+l*Re+h*Y,a[8]=o*S+c*ae+l*ye+h*he,a[12]=o*E+c*H+l*Fe+h*Ce,a[1]=r*V+d*X+p*Se+f*ce,a[5]=r*N+d*W+p*Re+f*Y,a[9]=r*S+d*ae+p*ye+f*he,a[13]=r*E+d*H+p*Fe+f*Ce,a[2]=m*V+w*X+T*Se+_*ce,a[6]=m*N+w*W+T*Re+_*Y,a[10]=m*S+w*ae+T*ye+_*he,a[14]=m*E+w*H+T*Fe+_*Ce,a[3]=b*V+v*X+x*Se+R*ce,a[7]=b*N+v*W+x*Re+R*Y,a[11]=b*S+v*ae+x*ye+R*he,a[15]=b*E+v*H+x*Fe+R*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],o=e[1],c=e[5],l=e[9],h=e[13],r=e[2],d=e[6],p=e[10],f=e[14];return e[3]*(+a*l*d-i*h*d-a*c*p+n*h*p+i*c*f-n*l*f)+e[7]*(+t*l*f-t*h*p+a*o*p-i*o*f+i*h*r-a*l*r)+e[11]*(+t*h*d-t*c*f-a*o*d+n*o*f+a*c*r-n*h*r)+e[15]*(-i*c*r-t*l*d+t*c*p+i*o*d-n*o*p+n*l*r)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],o=e[4],c=e[5],l=e[6],h=e[7],r=e[8],d=e[9],p=e[10],f=e[11],m=e[12],w=e[13],T=e[14],_=e[15],b=d*T*h-w*p*h+w*l*f-c*T*f-d*l*_+c*p*_,v=m*p*h-r*T*h-m*l*f+o*T*f+r*l*_-o*p*_,x=r*w*h-m*d*h+m*c*f-o*w*f-r*c*_+o*d*_,R=m*d*l-r*w*l-m*c*p+o*w*p+r*c*T-o*d*T,V=t*b+n*v+i*x+a*R;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/V;return e[0]=b*N,e[1]=(w*p*a-d*T*a-w*i*f+n*T*f+d*i*_-n*p*_)*N,e[2]=(c*T*a-w*l*a+w*i*h-n*T*h-c*i*_+n*l*_)*N,e[3]=(d*l*a-c*p*a-d*i*h+n*p*h+c*i*f-n*l*f)*N,e[4]=v*N,e[5]=(r*T*a-m*p*a+m*i*f-t*T*f-r*i*_+t*p*_)*N,e[6]=(m*l*a-o*T*a-m*i*h+t*T*h+o*i*_-t*l*_)*N,e[7]=(o*p*a-r*l*a+r*i*h-t*p*h-o*i*f+t*l*f)*N,e[8]=x*N,e[9]=(m*d*a-r*w*a-m*n*f+t*w*f+r*n*_-t*d*_)*N,e[10]=(o*w*a-m*c*a+m*n*h-t*w*h-o*n*_+t*c*_)*N,e[11]=(r*c*a-o*d*a-r*n*h+t*d*h+o*n*f-t*c*f)*N,e[12]=R*N,e[13]=(r*w*i-m*d*i+m*n*p-t*w*p-r*n*T+t*d*T)*N,e[14]=(m*c*i-o*w*i-m*n*l+t*w*l+o*n*T-t*c*T)*N,e[15]=(o*d*i-r*c*i+r*n*l-t*d*l-o*n*p+t*c*p)*N,this}scale(e){let t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),a=1-n,o=e.x,c=e.y,l=e.z,h=a*o,r=a*c;return this.set(h*o+n,h*c-i*l,h*l+i*c,0,h*c+i*l,r*c+n,r*l-i*o,0,h*l-i*c,r*l+i*o,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,o){return this.set(1,n,a,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,a=t._x,o=t._y,c=t._z,l=t._w,h=a+a,r=o+o,d=c+c,p=a*h,f=a*r,m=a*d,w=o*r,T=o*d,_=c*d,b=l*h,v=l*r,x=l*d,R=n.x,V=n.y,N=n.z;return i[0]=(1-(w+_))*R,i[1]=(f+x)*R,i[2]=(m-v)*R,i[3]=0,i[4]=(f-x)*V,i[5]=(1-(p+_))*V,i[6]=(T+b)*V,i[7]=0,i[8]=(m+v)*N,i[9]=(T-b)*N,i[10]=(1-(p+w))*N,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,a=Yi.set(i[0],i[1],i[2]).length(),o=Yi.set(i[4],i[5],i[6]).length(),c=Yi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),e.x=i[12],e.y=i[13],e.z=i[14],bn.copy(this);let l=1/a,h=1/o,r=1/c;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=r,bn.elements[9]*=r,bn.elements[10]*=r,t.setFromRotationMatrix(bn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,a,o,c=2e3){let l=this.elements,h=2*a/(t-e),r=2*a/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),f,m;if(c===Ea)f=-(o+a)/(o-a),m=-2*o*a/(o-a);else{if(c!==Ys)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);f=-o/(o-a),m=-o*a/(o-a)}return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=r,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,a,o,c=2e3){let l=this.elements,h=1/(t-e),r=1/(n-i),d=1/(o-a),p=(t+e)*h,f=(n+i)*r,m,w;if(c===Ea)m=(o+a)*d,w=-2*d;else{if(c!==Ys)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);m=a*d,w=-1*d}return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*r,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=w,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yi=new I,bn=new $e,wh=new I(0,0,0),Th=new I(1,1,1),si=new I,ta=new I,Jt=new I,Sl=new $e,wl=new un,On=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,a=i[0],o=i[4],c=i[8],l=i[1],h=i[5],r=i[9],d=i[2],p=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-r,f),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(r,-1,1)),Math.abs(r)<.9999999?(this._y=Math.atan2(c,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-r,h),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(c,f));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-r,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wl.setFromEuler(this),this.setFromQuaternion(wl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var no=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Lh=0,Tl=new I,Ji=new un,jn=new $e,na=new I,Sr=new I,Ah=new I,Eh=new un,Ll=new I(1,0,0),Al=new I(0,1,0),El=new I(0,0,1),Cl={type:"added"},Ch={type:"removed"},Ki={type:"childadded",child:null},Rs={type:"childremoved",child:null},Tt=class s extends mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new On,n=new un,i=new I(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $e},normalMatrix:{value:new Ye}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.premultiply(Ji),this}rotateX(e){return this.rotateOnAxis(Ll,e)}rotateY(e){return this.rotateOnAxis(Al,e)}rotateZ(e){return this.rotateOnAxis(El,e)}translateOnAxis(e,t){return Tl.copy(e).applyQuaternion(this.quaternion),this.position.add(Tl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ll,e)}translateY(e){return this.translateOnAxis(Al,e)}translateZ(e){return this.translateOnAxis(El,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?na.copy(e):na.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Sr,na,this.up):jn.lookAt(na,Sr,this.up),this.quaternion.setFromRotationMatrix(jn),i&&(jn.extractRotation(i.matrixWorld),Ji.setFromRotationMatrix(jn),this.quaternion.premultiply(Ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cl),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ch),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cl),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let a=0,o=i.length;a<o;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,Ah),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,Eh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let a=t[n];a.matrixWorldAutoUpdate!==!0&&e!==!0||a.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let a=0,o=i.length;a<o;a++){let c=i[a];c.matrixWorldAutoUpdate===!0&&c.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function a(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let h=0,r=l.length;h<r;h++){let d=l[h];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,h=this.material.length;l<h;l++)c.push(a(e.materials,this.material[l]));i.material=c}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let c=0;c<this.children.length;c++)i.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];i.animations.push(a(e.animations,l))}}if(t){let c=o(e.geometries),l=o(e.materials),h=o(e.textures),r=o(e.images),d=o(e.shapes),p=o(e.skeletons),f=o(e.animations),m=o(e.nodes);c.length>0&&(n.geometries=c),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),r.length>0&&(n.images=r),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(c){let l=[];for(let h in c){let r=c[h];delete r.metadata,l.push(r)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Tt.DEFAULT_UP=new I(0,1,0),Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new I,Zn=new I,Ps=new I,Xn=new I,er=new I,tr=new I,Rl=new I,Is=new I,Us=new I,Ds=new I,hi=class s{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Mn.subVectors(e,t),i.cross(Mn);let a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){Mn.subVectors(i,t),Zn.subVectors(n,t),Ps.subVectors(e,t);let o=Mn.dot(Mn),c=Mn.dot(Zn),l=Mn.dot(Ps),h=Zn.dot(Zn),r=Zn.dot(Ps),d=o*h-c*c;if(d===0)return a.set(0,0,0),null;let p=1/d,f=(h*l-c*r)*p,m=(o*r-c*l)*p;return a.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Xn)!==null&&Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,i,a,o,c,l){return this.getBarycoord(e,t,n,i,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Xn.x),l.addScaledVector(o,Xn.y),l.addScaledVector(c,Xn.z),l)}static isFrontFacing(e,t,n,i){return Mn.subVectors(n,t),Zn.subVectors(e,t),Mn.cross(Zn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),.5*Mn.cross(Zn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,a){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,a=this.c,o,c;er.subVectors(i,n),tr.subVectors(a,n),Is.subVectors(e,n);let l=er.dot(Is),h=tr.dot(Is);if(l<=0&&h<=0)return t.copy(n);Us.subVectors(e,i);let r=er.dot(Us),d=tr.dot(Us);if(r>=0&&d<=r)return t.copy(i);let p=l*d-r*h;if(p<=0&&l>=0&&r<=0)return o=l/(l-r),t.copy(n).addScaledVector(er,o);Ds.subVectors(e,a);let f=er.dot(Ds),m=tr.dot(Ds);if(m>=0&&f<=m)return t.copy(a);let w=f*h-l*m;if(w<=0&&h>=0&&m<=0)return c=h/(h-m),t.copy(n).addScaledVector(tr,c);let T=r*m-f*d;if(T<=0&&d-r>=0&&f-m>=0)return Rl.subVectors(a,i),c=(d-r)/(d-r+(f-m)),t.copy(i).addScaledVector(Rl,c);let _=1/(T+w+p);return o=w*_,c=p*_,t.copy(n).addScaledVector(er,o).addScaledVector(tr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},ia={h:0,s:0,l:0};function Ns(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+6*(e-s)*t:t<.5?e:t<2/3?s+6*(e-s)*(2/3-t):s}var tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,yn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=yn.workingColorSpace){return this.r=e,this.g=t,this.b=n,yn.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=yn.workingColorSpace){if(e=xh(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,o=2*n-a;this.r=Ns(o,a,e+1/3),this.g=Ns(o,a,e),this.b=Ns(o,a,e-1/3)}return yn.toWorkingColorSpace(this,i),this}setStyle(e,t=Zt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,o=i[1],c=i[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=nc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return yn.fromWorkingColorSpace(Gt.copy(this),e),65536*Math.round(Pt(255*Gt.r,0,255))+256*Math.round(Pt(255*Gt.g,0,255))+Math.round(Pt(255*Gt.b,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yn.workingColorSpace){yn.fromWorkingColorSpace(Gt.copy(this),t);let n=Gt.r,i=Gt.g,a=Gt.b,o=Math.max(n,i,a),c=Math.min(n,i,a),l,h,r=(c+o)/2;if(c===o)l=0,h=0;else{let d=o-c;switch(h=r<=.5?d/(o+c):d/(2-o-c),o){case n:l=(i-a)/d+(i<a?6:0);break;case i:l=(a-n)/d+2;break;case a:l=(n-i)/d+4}l/=6}return e.h=l,e.s=h,e.l=r,e}getRGB(e,t=yn.workingColorSpace){return yn.fromWorkingColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Zt){yn.fromWorkingColorSpace(Gt.copy(this),e);let t=Gt.r,n=Gt.g,i=Gt.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(ia);let n=_s(oi.h,ia.h,t),i=_s(oi.s,ia.s,t),a=_s(oi.l,ia.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new tt;tt.NAMES=nc;var Rh=0,vr=class extends mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=1,this.side=Zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sl,this.blendDst=ol,this.blendEquation=al,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(a){let o=[];for(let c in a){let l=a[c];delete l.metadata,o.push(l)}return o}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==Zs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sl&&(n.blendSrc=this.blendSrc),this.blendDst!==ol&&(n.blendDst=this.blendDst),this.blendEquation!==al&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=i(e.textures),o=i(e.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kn=class extends vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hu=Ph();function Ph(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):h<-14?(n[l]=1024>>-h-14,n[256|l]=1024>>-h-14|32768,i[l]=-h-1,i[256|l]=-h-1):h<=15?(n[l]=h+15<<10,n[256|l]=h+15<<10|32768,i[l]=13,i[256|l]=13):h<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),c=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,r=0;for(;(8388608&h)==0;)h<<=1,r-=8388608;h&=-8388609,r+=947912704,a[l]=h|r}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(c[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:c}}var wt=new I,ra=new Le,Nn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$s,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Kl,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return tc("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),a=ct(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$s&&(e.usage=this.usage),e}};var io=class extends Nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ro=class extends Nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends Nn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ih=0,cn=new $e,Os=new Tt,nr=new I,Kt=new Tn,wr=new Tn,Et=new I,At=class s extends mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yh(e)?ro:io)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Ye().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return Os.lookAt(e),Os.updateMatrix(),this.applyMatrix4(Os.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let a=e[n];t.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new je(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let a=t[n];Kt.setFromBufferAttribute(a),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new I,1/0);if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){let c=t[a];wr.setFromBufferAttribute(c),this.morphTargetsRelative?(Et.addVectors(Kt.min,wr.min),Kt.expandByPoint(Et),Et.addVectors(Kt.max,wr.max),Kt.expandByPoint(Et)):(Kt.expandByPoint(wr.min),Kt.expandByPoint(wr.max))}Kt.getCenter(n);let i=0;for(let a=0,o=e.count;a<o;a++)Et.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(Et));if(t)for(let a=0,o=t.length;a<o;a++){let c=t[a],l=this.morphTargetsRelative;for(let h=0,r=c.count;h<r;h++)Et.fromBufferAttribute(c,h),l&&(nr.fromBufferAttribute(e,h),Et.add(nr)),i=Math.max(i,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),c=[],l=[];for(let S=0;S<n.count;S++)c[S]=new I,l[S]=new I;let h=new I,r=new I,d=new I,p=new Le,f=new Le,m=new Le,w=new I,T=new I;function _(S,E,X){h.fromBufferAttribute(n,S),r.fromBufferAttribute(n,E),d.fromBufferAttribute(n,X),p.fromBufferAttribute(a,S),f.fromBufferAttribute(a,E),m.fromBufferAttribute(a,X),r.sub(h),d.sub(h),f.sub(p),m.sub(p);let W=1/(f.x*m.y-m.x*f.y);isFinite(W)&&(w.copy(r).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(W),T.copy(d).multiplyScalar(f.x).addScaledVector(r,-m.x).multiplyScalar(W),c[S].add(w),c[E].add(w),c[X].add(w),l[S].add(T),l[E].add(T),l[X].add(T))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let S=0,E=b.length;S<E;++S){let X=b[S],W=X.start;for(let ae=W,H=W+X.count;ae<H;ae+=3)_(e.getX(ae+0),e.getX(ae+1),e.getX(ae+2))}let v=new I,x=new I,R=new I,V=new I;function N(S){R.fromBufferAttribute(i,S),V.copy(R);let E=c[S];v.copy(E),v.sub(R.multiplyScalar(R.dot(E))).normalize(),x.crossVectors(V,E);let X=x.dot(l[S])<0?-1:1;o.setXYZW(S,v.x,v.y,v.z,X)}for(let S=0,E=b.length;S<E;++S){let X=b[S],W=X.start;for(let ae=W,H=W+X.count;ae<H;ae+=3)N(e.getX(ae+0)),N(e.getX(ae+1)),N(e.getX(ae+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nn(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let i=new I,a=new I,o=new I,c=new I,l=new I,h=new I,r=new I,d=new I;if(e)for(let p=0,f=e.count;p<f;p+=3){let m=e.getX(p+0),w=e.getX(p+1),T=e.getX(p+2);i.fromBufferAttribute(t,m),a.fromBufferAttribute(t,w),o.fromBufferAttribute(t,T),r.subVectors(o,a),d.subVectors(i,a),r.cross(d),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,T),c.add(r),l.add(r),h.add(r),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(T,h.x,h.y,h.z)}else for(let p=0,f=t.count;p<f;p+=3)i.fromBufferAttribute(t,p+0),a.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),r.subVectors(o,a),d.subVectors(i,a),r.cross(d),n.setXYZ(p+0,r.x,r.y,r.z),n.setXYZ(p+1,r.x,r.y,r.z),n.setXYZ(p+2,r.x,r.y,r.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(c,l){let h=c.array,r=c.itemSize,d=c.normalized,p=new h.constructor(l.length*r),f=0,m=0;for(let w=0,T=l.length;w<T;w++){f=c.isInterleavedBufferAttribute?l[w]*c.data.stride+c.offset:l[w]*r;for(let _=0;_<r;_++)p[m++]=h[f++]}return new Nn(p,r,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let c in i){let l=e(i[c],n);t.setAttribute(c,l)}let a=this.morphAttributes;for(let c in a){let l=[],h=a[c];for(let r=0,d=h.length;r<d;r++){let p=e(h[r],n);l.push(p)}t.morphAttributes[c]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,l=o.length;c<l;c++){let h=o[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let i={},a=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],r=[];for(let d=0,p=h.length;d<p;d++){let f=h[d];r.push(f.toJSON(e.data))}r.length>0&&(i[l]=r,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let h in i){let r=i[h];this.setAttribute(h,r.clone(t))}let a=e.morphAttributes;for(let h in a){let r=[],d=a[h];for(let p=0,f=d.length;p<f;p++)r.push(d[p].clone(t));this.morphAttributes[h]=r}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,r=o.length;h<r;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pl=new $e,Li=new gr,aa=new Ln,Il=new I,ir=new I,rr=new I,ar=new I,ks=new I,sa=new I,oa=new Le,la=new Le,ca=new Le,Ul=new I,Dl=new I,Nl=new I,ha=new I,ua=new I,dn=class extends Tt{constructor(e=new At,t=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=n.length;i<a;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let c=this.morphTargetInfluences;if(a&&c){sa.set(0,0,0);for(let l=0,h=a.length;l<h;l++){let r=c[l],d=a[l];r!==0&&(ks.fromBufferAttribute(d,e),o?sa.addScaledVector(ks,r):sa.addScaledVector(ks.sub(t),r))}t.add(sa)}return t}raycast(e,t){let n=this.geometry,i=this.material,a=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(a),Li.copy(e.ray).recast(e.near),aa.containsPoint(Li.origin)===!1&&(Li.intersectSphere(aa,Il)===null||Li.origin.distanceToSquared(Il)>(e.far-e.near)**2))return;Pl.copy(a).invert(),Li.copy(e.ray).applyMatrix4(Pl),n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Li)}}_computeIntersections(e,t,n){let i,a=this.geometry,o=this.material,c=a.index,l=a.attributes.position,h=a.attributes.uv,r=a.attributes.uv1,d=a.attributes.normal,p=a.groups,f=a.drawRange;if(c!==null)if(Array.isArray(o))for(let m=0,w=p.length;m<w;m++){let T=p[m],_=o[T.materialIndex];for(let b=Math.max(T.start,f.start),v=Math.min(c.count,Math.min(T.start+T.count,f.start+f.count));b<v;b+=3)i=da(this,_,e,n,h,r,d,c.getX(b),c.getX(b+1),c.getX(b+2)),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=T.materialIndex,t.push(i))}else for(let m=Math.max(0,f.start),w=Math.min(c.count,f.start+f.count);m<w;m+=3)i=da(this,o,e,n,h,r,d,c.getX(m),c.getX(m+1),c.getX(m+2)),i&&(i.faceIndex=Math.floor(m/3),t.push(i));else if(l!==void 0)if(Array.isArray(o))for(let m=0,w=p.length;m<w;m++){let T=p[m],_=o[T.materialIndex];for(let b=Math.max(T.start,f.start),v=Math.min(l.count,Math.min(T.start+T.count,f.start+f.count));b<v;b+=3)i=da(this,_,e,n,h,r,d,b,b+1,b+2),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=T.materialIndex,t.push(i))}else for(let m=Math.max(0,f.start),w=Math.min(l.count,f.start+f.count);m<w;m+=3)i=da(this,o,e,n,h,r,d,m,m+1,m+2),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}};function da(s,e,t,n,i,a,o,c,l,h){s.getVertexPosition(c,ir),s.getVertexPosition(l,rr),s.getVertexPosition(h,ar);let r=(function(d,p,f,m,w,T,_,b){let v;if(v=p.side===yr?m.intersectTriangle(_,T,w,!0,b):m.intersectTriangle(w,T,_,p.side===Zs,b),v===null)return null;ua.copy(b),ua.applyMatrix4(d.matrixWorld);let x=f.ray.origin.distanceTo(ua);return x<f.near||x>f.far?null:{distance:x,point:ua.clone(),object:d}})(s,e,t,n,ir,rr,ar,ha);if(r){i&&(oa.fromBufferAttribute(i,c),la.fromBufferAttribute(i,l),ca.fromBufferAttribute(i,h),r.uv=hi.getInterpolation(ha,ir,rr,ar,oa,la,ca,new Le)),a&&(oa.fromBufferAttribute(a,c),la.fromBufferAttribute(a,l),ca.fromBufferAttribute(a,h),r.uv1=hi.getInterpolation(ha,ir,rr,ar,oa,la,ca,new Le)),o&&(Ul.fromBufferAttribute(o,c),Dl.fromBufferAttribute(o,l),Nl.fromBufferAttribute(o,h),r.normal=hi.getInterpolation(ha,ir,rr,ar,Ul,Dl,Nl,new I),r.normal.dot(n.direction)>0&&r.normal.multiplyScalar(-1));let d={a:c,b:l,c:h,normal:new I,materialIndex:0};hi.getNormal(ir,rr,ar,d.normal),r.face=d}return r}var An=class s extends At{constructor(e=1,t=1,n=1,i=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:o};let c=this;i=Math.floor(i),a=Math.floor(a),o=Math.floor(o);let l=[],h=[],r=[],d=[],p=0,f=0;function m(w,T,_,b,v,x,R,V,N,S,E){let X=x/N,W=R/S,ae=x/2,H=R/2,Se=V/2,Re=N+1,ye=S+1,Fe=0,ce=0,Y=new I;for(let he=0;he<ye;he++){let Ce=he*W-H;for(let pe=0;pe<Re;pe++){let B=pe*X-ae;Y[w]=B*b,Y[T]=Ce*v,Y[_]=Se,h.push(Y.x,Y.y,Y.z),Y[w]=0,Y[T]=0,Y[_]=V>0?1:-1,r.push(Y.x,Y.y,Y.z),d.push(pe/N),d.push(1-he/S),Fe+=1}}for(let he=0;he<S;he++)for(let Ce=0;Ce<N;Ce++){let pe=p+Ce+Re*he,B=p+Ce+Re*(he+1),ie=p+(Ce+1)+Re*(he+1),we=p+(Ce+1)+Re*he;l.push(pe,B,we),l.push(B,ie,we),ce+=6}c.addGroup(f,ce,E),f+=ce,p+=Fe}m("z","y","x",-1,-1,n,t,e,o,a,0),m("z","y","x",1,-1,n,t,-e,o,a,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,a,4),m("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new je(h,3)),this.setAttribute("normal",new je(r,3)),this.setAttribute("uv",new je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ic(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function qt(s){let e={};for(let t=0;t<s.length;t++){let n=ic(s[t]);for(let i in n)e[i]=n[i]}return e}var Ii=class extends vr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ic(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ur=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Ea}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},li=new I,Ol=new Le,kl=new Le,di=class extends Ur{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*vl*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ta*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*vl*Math.atan(Math.tan(.5*Ta*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,Ol,kl),t.subVectors(kl,Ol)}setViewOffset(e,t,n,i,a,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ta*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;a+=o.offsetX*i/l,t-=o.offsetY*n/h,i*=o.width/l,n*=o.height/h}let c=this.filmOffset;c!==0&&(a+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ao=class extends hn{constructor(e,t,n,i,a,o,c,l,h,r){super(e=e!==void 0?e:[],t=t!==void 0?t:dh,n,i,a,o,c,l,h,r),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var zs=new I,Uh=new I,Dh=new Ye,ci=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=zs.subVectors(n,t).cross(Uh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(zs),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dh.getNormalMatrix(e),i=this.coplanarPoint(zs).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new Ln,fa=new I,Ca=class{constructor(e=new ci,t=new ci,n=new ci,i=new ci,a=new ci,o=new ci){this.planes=[e,t,n,i,a,o]}set(e,t,n,i,a,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(i),c[4].copy(a),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,a=i[0],o=i[1],c=i[2],l=i[3],h=i[4],r=i[5],d=i[6],p=i[7],f=i[8],m=i[9],w=i[10],T=i[11],_=i[12],b=i[13],v=i[14],x=i[15];if(n[0].setComponents(l-a,p-h,T-f,x-_).normalize(),n[1].setComponents(l+a,p+h,T+f,x+_).normalize(),n[2].setComponents(l+o,p+r,T+m,x+b).normalize(),n[3].setComponents(l-o,p-r,T-m,x-b).normalize(),n[4].setComponents(l-c,p-d,T-w,x-v).normalize(),t===Ea)n[5].setComponents(l+c,p+d,T+w,x+v).normalize();else{if(t!==Ys)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(c,d,w,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(fa.x=i.normal.x>0?e.max.x:e.min.x,fa.y=i.normal.y>0?e.max.y:e.min.y,fa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zn=class s extends At{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let a=e/2,o=t/2,c=Math.floor(n),l=Math.floor(i),h=c+1,r=l+1,d=e/c,p=t/l,f=[],m=[],w=[],T=[];for(let _=0;_<r;_++){let b=_*p-o;for(let v=0;v<h;v++){let x=v*d-a;m.push(x,-b,0),w.push(0,0,1),T.push(v/c),T.push(1-_/l)}}for(let _=0;_<l;_++)for(let b=0;b<c;b++){let v=b+h*_,x=b+h*(_+1),R=b+1+h*(_+1),V=b+1+h*_;f.push(v,x,V),f.push(x,R,V)}this.setIndex(f),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(w,3)),this.setAttribute("uv",new je(T,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ke={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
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
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
	vec3 batchingColor = getBatchingColor( batchId );
	vColor.xyz *= batchingColor.xyz;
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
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
		return shadow;
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`},Oe={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},zl={basic:{uniforms:qt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:qt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new tt(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:qt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:qt([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:qt([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new tt(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:qt([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:qt([Oe.points,Oe.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:qt([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:qt([Oe.common,Oe.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:qt([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:qt([Oe.sprite,Oe.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:qt([Oe.common,Oe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:qt([Oe.lights,Oe.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};zl.physical={uniforms:qt([zl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Wu=new On,Qu=new $e;var Ra=class extends Ur{constructor(e=-1,t=1,n=1,i=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=n-e,o=n+e,c=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,r=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,o=a+h*this.view.width,c-=r*this.view.offsetY,l=c-r*this.view.height}this.projectionMatrix.makeOrthographic(a,o,c,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ju=new Ra,Zu=new tt;var Ei=(1+Math.sqrt(5))/2,sr=1/Ei,Xu=[new I(-Ei,sr,0),new I(Ei,sr,0),new I(-sr,0,Ei),new I(sr,0,Ei),new I(0,Ei,-sr),new I(0,Ei,sr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];var so=class extends hn{constructor(e,t,n,i,a,o,c,l,h,r=1026){if(r!==cl&&r!==hl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&r===cl&&(n=fh),n===void 0&&r===hl&&(n=ph),super(null,i,a,o,c,l,r,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=c!==void 0?c:pr,this.minFilter=l!==void 0?l:pr,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qu=new hn,Nh=new so(1,1);Nh.compareFunction=515;var $u=new eo,Yu=new to,Ju=new ao;var Ku=new Float32Array(16),ed=new Float32Array(9),td=new Float32Array(4);var En=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var nd=new On,id=new $e;var Ui=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new tt(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Di=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},oo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$s,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return tc("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},jt=new I,Pa=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),a=ct(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return new Nn(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},fi=class extends vr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},or,Tr=new I,lr=new I,cr=new I,hr=new Le,Lr=new Le,rc=new $e,pa=new I,Ar=new I,ma=new I,Fl=new Le,Fs=new Le,Bl=new Le,Ni=class extends Tt{constructor(e=new fi){if(super(),this.isSprite=!0,this.type="Sprite",or===void 0){or=new At;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new oo(t,5);or.setIndex([0,1,2,0,2,3]),or.setAttribute("position",new Pa(n,3,0,!1)),or.setAttribute("uv",new Pa(n,2,3,!1))}this.geometry=or,this.material=e,this.center=new Le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),lr.setFromMatrixScale(this.matrixWorld),rc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&lr.multiplyScalar(-cr.z);let n=this.material.rotation,i,a;n!==0&&(a=Math.cos(n),i=Math.sin(n));let o=this.center;ga(pa.set(-.5,-.5,0),cr,o,lr,i,a),ga(Ar.set(.5,-.5,0),cr,o,lr,i,a),ga(ma.set(.5,.5,0),cr,o,lr,i,a),Fl.set(0,0),Fs.set(1,0),Bl.set(1,1);let c=e.ray.intersectTriangle(pa,Ar,ma,!1,Tr);if(c===null&&(ga(Ar.set(-.5,.5,0),cr,o,lr,i,a),Fs.set(0,1),c=e.ray.intersectTriangle(pa,ma,Ar,!1,Tr),c===null))return;let l=e.ray.origin.distanceTo(Tr);l<e.near||l>e.far||t.push({distance:l,point:Tr.clone(),uv:hi.getInterpolation(Tr,pa,Ar,ma,Fl,Fs,Bl,new Le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ga(s,e,t,n,i,a){hr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Lr.x=a*hr.x-i*hr.y,Lr.y=i*hr.x+a*hr.y):Lr.copy(hr),s.copy(e),s.x+=Lr.x,s.y+=Lr.y,s.applyMatrix4(rc)}var rd=new I,ad=new I;var sd=new I,od=new Sn,ld=new Sn,cd=new I,hd=new $e,ud=new I,dd=new Ln,fd=new $e,pd=new gr;var lo=class extends hn{constructor(e=null,t=1,n=1,i,a,o,c,l,h=1003,r=1003,d,p){super(null,o,c,l,h,r,i,a,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},md=new $e,gd=new $e;var Ia=class extends Nn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new $e,Vl=new $e,va=[],Gl=new Tn,Oh=new $e,Er=new dn,Cr=new Ln,Oi=class extends dn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ia(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Oh)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),Gl.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(Gl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),Cr.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(Cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=e*(n.length+1)+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),e.ray.intersectsSphere(Cr)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,ur),Vl.multiplyMatrices(n,ur),Er.matrixWorld=Vl,Er.raycast(e,va);for(let o=0,c=va.length;o<c;o++){let l=va[o];l.instanceId=a,l.object=this,t.push(l)}va.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ia(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new lo(new Float32Array(i*this.count),i,this.count,mh,Kl));let a=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let c=this.geometry.morphTargetsRelative?1:1-o,l=i*e;a[l]=c,a.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var co=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let a=n[this.index];i.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t}reset(){this.list.length=0,this.index=0}};var vd=new $e,xd=new $e,yd=new $e,_d=new tt(1,1,1),bd=new $e,Md=new Ca,Sd=new Tn,wd=new Ln,Td=new I,Ld=new I,Ad=new I,Ed=new co,Cd=new dn;var Rd=new I,Pd=new I,Id=new $e,Ud=new gr,Dd=new Ln,Nd=new I,Od=new I;var kd=new I,zd=new I;var Fd=new $e,Bd=new gr,Vd=new Ln,Gd=new I;var $n=class extends hn{constructor(e,t,n,i,a,o,c,l,h){super(e,t,n,i,a,o,c,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),a=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),a+=n.distanceTo(i),t.push(a),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,a=n.length,o;o=t||e*n[a-1];let c,l=0,h=a-1;for(;l<=h;)if(i=Math.floor(l+(h-l)/2),c=n[i]-o,c<0)l=i+1;else{if(!(c>0)){h=i;break}h=i-1}if(i=h,n[i]===o)return i/(a-1);let r=n[i];return(i+(o-r)/(n[i+1]-r))/(a-1)}getTangent(e,t){let i=e-1e-4,a=e+1e-4;i<0&&(i=0),a>1&&(a=1);let o=this.getPoint(i),c=this.getPoint(a),l=t||(o.isVector2?new Le:new I);return l.copy(c).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,i=[],a=[],o=[],c=new I,l=new $e;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new I)}a[0]=new I,o[0]=new I;let h=Number.MAX_VALUE,r=Math.abs(i[0].x),d=Math.abs(i[0].y),p=Math.abs(i[0].z);r<=h&&(h=r,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),p<=h&&n.set(0,0,1),c.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],c),o[0].crossVectors(i[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),o[f]=o[f-1].clone(),c.crossVectors(i[f-1],i[f]),c.length()>Number.EPSILON){c.normalize();let m=Math.acos(Pt(i[f-1].dot(i[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(c,m))}o[f].crossVectors(i[f],a[f])}if(t===!0){let f=Math.acos(Pt(a[0].dot(a[e]),-1,1));f/=e,i[0].dot(c.crossVectors(a[0],a[e]))>0&&(f=-f);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],a[m])}return{tangents:i,normals:a,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Dr=class extends fn{constructor(e=0,t=0,n=1,i=1,a=0,o=2*Math.PI,c=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=o,this.aClockwise=c,this.aRotation=l}getPoint(e,t=new Le){let n=t,i=2*Math.PI,a=this.aEndAngle-this.aStartAngle,o=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(a=o?0:i),this.aClockwise!==!0||o||(a===i?a=-i:a-=i);let c=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(c),h=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let r=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,f=h-this.aY;l=p*r-f*d+this.aX,h=p*d+f*r+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ho=class extends Dr{constructor(e,t,n,i,a,o){super(e,t,n,n,i,a,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Go(){let s=0,e=0,t=0,n=0;function i(a,o,c,l){s=a,e=c,t=-3*a+3*o-2*c-l,n=2*a-2*o+c+l}return{initCatmullRom:function(a,o,c,l,h){i(o,c,h*(c-a),h*(l-o))},initNonuniformCatmullRom:function(a,o,c,l,h,r,d){let p=(o-a)/h-(c-a)/(h+r)+(c-o)/r,f=(c-o)/r-(l-o)/(r+d)+(l-c)/d;p*=r,f*=r,i(o,c,p,f)},calc:function(a){let o=a*a;return s+e*a+t*o+n*(o*a)}}}var xa=new I,Bs=new Go,Vs=new Go,Gs=new Go,uo=class extends fn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){let n=t,i=this.points,a=i.length,o=(a-(this.closed?0:1))*e,c,l,h=Math.floor(o),r=o-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/a)+1)*a:r===0&&h===a-1&&(h=a-2,r=1),this.closed||h>0?c=i[(h-1)%a]:(xa.subVectors(i[0],i[1]).add(i[0]),c=xa);let d=i[h%a],p=i[(h+1)%a];if(this.closed||h+2<a?l=i[(h+2)%a]:(xa.subVectors(i[a-1],i[a-2]).add(i[a-1]),l=xa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),w=Math.pow(d.distanceToSquared(p),f),T=Math.pow(p.distanceToSquared(l),f);w<1e-4&&(w=1),m<1e-4&&(m=w),T<1e-4&&(T=w),Bs.initNonuniformCatmullRom(c.x,d.x,p.x,l.x,m,w,T),Vs.initNonuniformCatmullRom(c.y,d.y,p.y,l.y,m,w,T),Gs.initNonuniformCatmullRom(c.z,d.z,p.z,l.z,m,w,T)}else this.curveType==="catmullrom"&&(Bs.initCatmullRom(c.x,d.x,p.x,l.x,this.tension),Vs.initCatmullRom(c.y,d.y,p.y,l.y,this.tension),Gs.initCatmullRom(c.z,d.z,p.z,l.z,this.tension));return n.set(Bs.calc(r),Vs.calc(r),Gs.calc(r)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hl(s,e,t,n,i){let a=.5*(n-e),o=.5*(i-t),c=s*s;return(2*t-2*n+a+o)*(s*c)+(-3*t+3*n-2*a-o)*c+a*s+t}function Pr(s,e,t,n){return(function(i,a){let o=1-i;return o*o*a})(s,e)+(function(i,a){return 2*(1-i)*i*a})(s,t)+(function(i,a){return i*i*a})(s,n)}function Ir(s,e,t,n,i){return(function(a,o){let c=1-a;return c*c*c*o})(s,e)+(function(a,o){let c=1-a;return 3*c*c*a*o})(s,t)+(function(a,o){return 3*(1-a)*a*a*o})(s,n)+(function(a,o){return a*a*a*o})(s,i)}var Ua=class extends fn{constructor(e=new Le,t=new Le,n=new Le,i=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Le){let n=t,i=this.v0,a=this.v1,o=this.v2,c=this.v3;return n.set(Ir(e,i.x,a.x,o.x,c.x),Ir(e,i.y,a.y,o.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends fn{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){let n=t,i=this.v0,a=this.v1,o=this.v2,c=this.v3;return n.set(Ir(e,i.x,a.x,o.x,c.x),Ir(e,i.y,a.y,o.y,c.y),Ir(e,i.z,a.z,o.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Da=class extends fn{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends fn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends fn{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,i=this.v0,a=this.v1,o=this.v2;return n.set(Pr(e,i.x,a.x,o.x),Pr(e,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends fn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,i=this.v0,a=this.v1,o=this.v2;return n.set(Pr(e,i.x,a.x,o.x),Pr(e,i.y,a.y,o.y),Pr(e,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,i=this.points,a=(i.length-1)*e,o=Math.floor(a),c=a-o,l=i[o===0?o:o-1],h=i[o],r=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Hl(c,l.x,h.x,r.x,d.x),Hl(c,l.y,h.y,r.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Le().fromArray(i))}return this}},za=Object.freeze({__proto__:null,ArcCurve:ho,CatmullRomCurve3:uo,CubicBezierCurve:Ua,CubicBezierCurve3:fo,EllipseCurve:Dr,LineCurve:Da,LineCurve3:po,QuadraticBezierCurve:Na,QuadraticBezierCurve3:Oa,SplineCurve:ka}),mo=class extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new za[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),a=0;for(;a<i.length;){if(i[a]>=n){let o=i[a]-n,c=this.curves[a],l=c.getLength(),h=l===0?0:1-o/l;return c.getPointAt(h,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,a=this.curves;i<a.length;i++){let o=a[i],c=o.isEllipseCurve?2*e:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(c);for(let h=0;h<l.length;h++){let r=l[h];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new za[i.type]().fromJSON(i))}return this}},Nr=class extends mo{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Da(this.currentPoint.clone(),new Le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let a=new Na(this.currentPoint.clone(),new Le(e,t),new Le(n,i));return this.curves.push(a),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,a,o){let c=new Ua(this.currentPoint.clone(),new Le(e,t),new Le(n,i),new Le(a,o));return this.curves.push(c),this.currentPoint.set(a,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ka(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,a,o){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+c,t+l,n,i,a,o),this}absarc(e,t,n,i,a,o){return this.absellipse(e,t,n,n,i,a,o),this}ellipse(e,t,n,i,a,o,c,l){let h=this.currentPoint.x,r=this.currentPoint.y;return this.absellipse(e+h,t+r,n,i,a,o,c,l),this}absellipse(e,t,n,i,a,o,c,l){let h=new Dr(e,t,n,i,a,o,c,l);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let r=h.getPoint(1);return this.currentPoint.copy(r),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fa=class s extends At{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Pt(i,0,2*Math.PI);let a=[],o=[],c=[],l=[],h=[],r=1/t,d=new I,p=new Le,f=new I,m=new I,w=new I,T=0,_=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:T=e[b+1].x-e[b].x,_=e[b+1].y-e[b].y,f.x=1*_,f.y=-T,f.z=0*_,w.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(w.x,w.y,w.z);break;default:T=e[b+1].x-e[b].x,_=e[b+1].y-e[b].y,f.x=1*_,f.y=-T,f.z=0*_,m.copy(f),f.x+=w.x,f.y+=w.y,f.z+=w.z,f.normalize(),l.push(f.x,f.y,f.z),w.copy(m)}for(let b=0;b<=t;b++){let v=n+b*r*i,x=Math.sin(v),R=Math.cos(v);for(let V=0;V<=e.length-1;V++){d.x=e[V].x*x,d.y=e[V].y,d.z=e[V].x*R,o.push(d.x,d.y,d.z),p.x=b/t,p.y=V/(e.length-1),c.push(p.x,p.y);let N=l[3*V+0]*x,S=l[3*V+1],E=l[3*V+0]*R;h.push(N,S,E)}}for(let b=0;b<t;b++)for(let v=0;v<e.length-1;v++){let x=v+b*e.length,R=x,V=x+e.length,N=x+e.length+1,S=x+1;a.push(R,V,S),a.push(N,S,V)}this.setIndex(a),this.setAttribute("position",new je(o,3)),this.setAttribute("uv",new je(c,2)),this.setAttribute("normal",new je(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},go=class s extends Fa{constructor(e=1,t=1,n=4,i=8){let a=new Nr;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},vo=class s extends At{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let a=[],o=[],c=[],l=[],h=new I,r=new Le;o.push(0,0,0),c.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){let f=n+d/t*i;h.x=e*Math.cos(f),h.y=e*Math.sin(f),o.push(h.x,h.y,h.z),c.push(0,0,1),r.x=(o[p]/e+1)/2,r.y=(o[p+1]/e+1)/2,l.push(r.x,r.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pn=class s extends At{constructor(e=1,t=1,n=1,i=32,a=1,o=!1,c=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:o,thetaStart:c,thetaLength:l};let h=this;i=Math.floor(i),a=Math.floor(a);let r=[],d=[],p=[],f=[],m=0,w=[],T=n/2,_=0;function b(v){let x=m,R=new Le,V=new I,N=0,S=v===!0?e:t,E=v===!0?1:-1;for(let W=1;W<=i;W++)d.push(0,T*E,0),p.push(0,E,0),f.push(.5,.5),m++;let X=m;for(let W=0;W<=i;W++){let ae=W/i*l+c,H=Math.cos(ae),Se=Math.sin(ae);V.x=S*Se,V.y=T*E,V.z=S*H,d.push(V.x,V.y,V.z),p.push(0,E,0),R.x=.5*H+.5,R.y=.5*Se*E+.5,f.push(R.x,R.y),m++}for(let W=0;W<i;W++){let ae=x+W,H=X+W;v===!0?r.push(H,H+1,ae):r.push(H+1,H,ae),N+=3}h.addGroup(_,N,v===!0?1:2),_+=N}(function(){let v=new I,x=new I,R=0,V=(t-e)/n;for(let N=0;N<=a;N++){let S=[],E=N/a,X=E*(t-e)+e;for(let W=0;W<=i;W++){let ae=W/i,H=ae*l+c,Se=Math.sin(H),Re=Math.cos(H);x.x=X*Se,x.y=-E*n+T,x.z=X*Re,d.push(x.x,x.y,x.z),v.set(Se,V,Re).normalize(),p.push(v.x,v.y,v.z),f.push(ae,1-E),S.push(m++)}w.push(S)}for(let N=0;N<i;N++)for(let S=0;S<a;S++){let E=w[S][N],X=w[S+1][N],W=w[S+1][N+1],ae=w[S][N+1];r.push(E,X,ae),r.push(X,W,ae),R+=6}h.addGroup(_,R,0),_+=R})(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(r),this.setAttribute("position",new je(d,3)),this.setAttribute("normal",new je(p,3)),this.setAttribute("uv",new je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Or=class s extends pn{constructor(e=1,t=1,n=32,i=1,a=!1,o=0,c=2*Math.PI){super(0,e,t,n,i,a,o,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:c}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ki=class s extends At{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let a=[],o=[];function c(p,f,m,w){let T=w+1,_=[];for(let b=0;b<=T;b++){_[b]=[];let v=p.clone().lerp(m,b/T),x=f.clone().lerp(m,b/T),R=T-b;for(let V=0;V<=R;V++)_[b][V]=V===0&&b===T?v:v.clone().lerp(x,V/R)}for(let b=0;b<T;b++)for(let v=0;v<2*(T-b)-1;v++){let x=Math.floor(v/2);v%2==0?(l(_[b][x+1]),l(_[b+1][x]),l(_[b][x])):(l(_[b][x+1]),l(_[b+1][x+1]),l(_[b+1][x]))}}function l(p){a.push(p.x,p.y,p.z)}function h(p,f){let m=3*p;f.x=e[m+0],f.y=e[m+1],f.z=e[m+2]}function r(p,f,m,w){w<0&&p.x===1&&(o[f]=p.x-1),m.x===0&&m.z===0&&(o[f]=w/2/Math.PI+.5)}function d(p){return Math.atan2(p.z,-p.x)}(function(p){let f=new I,m=new I,w=new I;for(let T=0;T<t.length;T+=3)h(t[T+0],f),h(t[T+1],m),h(t[T+2],w),c(f,m,w,p)})(i),(function(p){let f=new I;for(let m=0;m<a.length;m+=3)f.x=a[m+0],f.y=a[m+1],f.z=a[m+2],f.normalize().multiplyScalar(p),a[m+0]=f.x,a[m+1]=f.y,a[m+2]=f.z})(n),(function(){let p=new I;for(let m=0;m<a.length;m+=3){p.x=a[m+0],p.y=a[m+1],p.z=a[m+2];let w=d(p)/2/Math.PI+.5,T=(f=p,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);o.push(w,1-T)}var f;(function(){let m=new I,w=new I,T=new I,_=new I,b=new Le,v=new Le,x=new Le;for(let R=0,V=0;R<a.length;R+=9,V+=6){m.set(a[R+0],a[R+1],a[R+2]),w.set(a[R+3],a[R+4],a[R+5]),T.set(a[R+6],a[R+7],a[R+8]),b.set(o[V+0],o[V+1]),v.set(o[V+2],o[V+3]),x.set(o[V+4],o[V+5]),_.copy(m).add(w).add(T).divideScalar(3);let N=d(_);r(b,V+0,m,N),r(v,V+2,w,N),r(x,V+4,T,N)}})(),(function(){for(let m=0;m<o.length;m+=6){let w=o[m+0],T=o[m+2],_=o[m+4],b=Math.max(w,T,_),v=Math.min(w,T,_);b>.9&&v<.1&&(w<.2&&(o[m+0]+=1),T<.2&&(o[m+2]+=1),_<.2&&(o[m+4]+=1))}})()})(),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(a.slice(),3)),this.setAttribute("uv",new je(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},xo=class s extends ki{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ya=new I,_a=new I,Hs=new I,ba=new hi,yo=class extends At{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),a=Math.cos(Ta*t),o=e.getIndex(),c=e.getAttribute("position"),l=o?o.count:c.count,h=[0,0,0],r=["a","b","c"],d=new Array(3),p={},f=[];for(let m=0;m<l;m+=3){o?(h[0]=o.getX(m),h[1]=o.getX(m+1),h[2]=o.getX(m+2)):(h[0]=m,h[1]=m+1,h[2]=m+2);let{a:w,b:T,c:_}=ba;if(w.fromBufferAttribute(c,h[0]),T.fromBufferAttribute(c,h[1]),_.fromBufferAttribute(c,h[2]),ba.getNormal(Hs),d[0]=`${Math.round(w.x*i)},${Math.round(w.y*i)},${Math.round(w.z*i)}`,d[1]=`${Math.round(T.x*i)},${Math.round(T.y*i)},${Math.round(T.z*i)}`,d[2]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let b=0;b<3;b++){let v=(b+1)%3,x=d[b],R=d[v],V=ba[r[b]],N=ba[r[v]],S=`${x}_${R}`,E=`${R}_${x}`;E in p&&p[E]?(Hs.dot(p[E].normal)<=a&&(f.push(V.x,V.y,V.z),f.push(N.x,N.y,N.z)),p[E]=null):S in p||(p[S]={index0:h[b],index1:h[v],normal:Hs.clone()})}}for(let m in p)if(p[m]){let{index0:w,index1:T}=p[m];ya.fromBufferAttribute(c,w),_a.fromBufferAttribute(c,T),f.push(ya.x,ya.y,ya.z),f.push(_a.x,_a.y,_a.z)}this.setAttribute("position",new je(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ba=class extends Nr{constructor(e){super(e),this.uuid=qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Nr().fromJSON(i))}return this}},kh=function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,a=Wl(s,0,i,t,!0),o=[];if(!a||a.next===a.prev)return o;let c,l,h,r,d,p,f;if(n&&(a=(function(m,w,T,_){let b=[],v,x,R,V,N;for(v=0,x=w.length;v<x;v++)R=w[v]*_,V=v<x-1?w[v+1]*_:m.length,N=Wl(m,R,V,_,!1),N===N.next&&(N.steiner=!0),b.push(Qh(N));for(b.sort(Gh),v=0;v<b.length;v++)T=Hh(b[v],T);return T})(s,e,a,t)),s.length>80*t){c=h=s[0],l=r=s[1];for(let m=t;m<i;m+=t)d=s[m],p=s[m+1],d<c&&(c=d),p<l&&(l=p),d>h&&(h=d),p>r&&(r=p);f=Math.max(h-c,r-l),f=f!==0?32767/f:0}return kr(a,o,t,c,l,f,0),o};function Wl(s,e,t,n,i){let a,o;if(i===(function(c,l,h,r){let d=0;for(let p=l,f=h-r;p<h;p+=r)d+=(c[f]-c[p])*(c[p+1]+c[f+1]),f=p;return d})(s,e,t,n)>0)for(a=e;a<t;a+=n)o=Ql(a,s[a],s[a+1],o);else for(a=t-n;a>=e;a-=n)o=Ql(a,s[a],s[a+1],o);return o&&ja(o,o.next)&&(Fr(o),o=o.next),o}function zi(s,e){if(!s)return s;e||(e=s);let t,n=s;do if(t=!1,n.steiner||!ja(n,n.next)&&xt(n.prev,n,n.next)!==0)n=n.next;else{if(Fr(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function kr(s,e,t,n,i,a,o){if(!s)return;!o&&a&&(function(r,d,p,f){let m=r;do m.z===0&&(m.z=_o(m.x,m.y,d,p,f)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==r);m.prevZ.nextZ=null,m.prevZ=null,(function(w){let T,_,b,v,x,R,V,N,S=1;do{for(_=w,w=null,x=null,R=0;_;){for(R++,b=_,V=0,T=0;T<S&&(V++,b=b.nextZ,b);T++);for(N=S;V>0||N>0&&b;)V!==0&&(N===0||!b||_.z<=b.z)?(v=_,_=_.nextZ,V--):(v=b,b=b.nextZ,N--),x?x.nextZ=v:w=v,v.prevZ=x,x=v;_=b}x.nextZ=null,S*=2}while(R>1)})(m)})(s,n,i,a);let c,l,h=s;for(;s.prev!==s.next;)if(c=s.prev,l=s.next,a?Fh(s,n,i,a):zh(s))e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Fr(s),s=l.next,h=l.next;else if((s=l)===h){o?o===1?kr(s=Bh(zi(s),e,t),e,t,n,i,a,2):o===2&&Vh(s,e,t,n,i,a):kr(zi(s),e,t,n,i,a,1);break}}function zh(s){let e=s.prev,t=s,n=s.next;if(xt(e,t,n)>=0)return!1;let i=e.x,a=t.x,o=n.x,c=e.y,l=t.y,h=n.y,r=i<a?i<o?i:o:a<o?a:o,d=c<l?c<h?c:h:l<h?l:h,p=i>a?i>o?i:o:a>o?a:o,f=c>l?c>h?c:h:l>h?l:h,m=n.next;for(;m!==e;){if(m.x>=r&&m.x<=p&&m.y>=d&&m.y<=f&&dr(i,c,a,l,o,h,m.x,m.y)&&xt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Fh(s,e,t,n){let i=s.prev,a=s,o=s.next;if(xt(i,a,o)>=0)return!1;let c=i.x,l=a.x,h=o.x,r=i.y,d=a.y,p=o.y,f=c<l?c<h?c:h:l<h?l:h,m=r<d?r<p?r:p:d<p?d:p,w=c>l?c>h?c:h:l>h?l:h,T=r>d?r>p?r:p:d>p?d:p,_=_o(f,m,e,t,n),b=_o(w,T,e,t,n),v=s.prevZ,x=s.nextZ;for(;v&&v.z>=_&&x&&x.z<=b;){if(v.x>=f&&v.x<=w&&v.y>=m&&v.y<=T&&v!==i&&v!==o&&dr(c,r,l,d,h,p,v.x,v.y)&&xt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=w&&x.y>=m&&x.y<=T&&x!==i&&x!==o&&dr(c,r,l,d,h,p,x.x,x.y)&&xt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=_;){if(v.x>=f&&v.x<=w&&v.y>=m&&v.y<=T&&v!==i&&v!==o&&dr(c,r,l,d,h,p,v.x,v.y)&&xt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=b;){if(x.x>=f&&x.x<=w&&x.y>=m&&x.y<=T&&x!==i&&x!==o&&dr(c,r,l,d,h,p,x.x,x.y)&&xt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Bh(s,e,t){let n=s;do{let i=n.prev,a=n.next.next;!ja(i,a)&&ac(i,n,n.next,a)&&zr(i,a)&&zr(a,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(a.i/t|0),Fr(n),Fr(n.next),n=s=a),n=n.next}while(n!==s);return zi(n)}function Vh(s,e,t,n,i,a){let o=s;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&jh(o,c)){let l=sc(o,c);return o=zi(o,o.next),l=zi(l,l.next),kr(o,e,t,n,i,a,0),void kr(l,e,t,n,i,a,0)}c=c.next}o=o.next}while(o!==s)}function Gh(s,e){return s.x-e.x}function Hh(s,e){let t=(function(i,a){let o,c=a,l=-1/0,h=i.x,r=i.y;do{if(r<=c.y&&r>=c.next.y&&c.next.y!==c.y){let T=c.x+(r-c.y)*(c.next.x-c.x)/(c.next.y-c.y);if(T<=h&&T>l&&(l=T,o=c.x<c.next.x?c:c.next,T===h))return o}c=c.next}while(c!==a);if(!o)return null;let d=o,p=o.x,f=o.y,m,w=1/0;c=o;do h>=c.x&&c.x>=p&&h!==c.x&&dr(r<f?h:l,r,p,f,r<f?l:h,r,c.x,c.y)&&(m=Math.abs(r-c.y)/(h-c.x),zr(c,i)&&(m<w||m===w&&(c.x>o.x||c.x===o.x&&Wh(o,c)))&&(o=c,w=m)),c=c.next;while(c!==d);return o})(s,e);if(!t)return e;let n=sc(t,s);return zi(n,n.next),zi(t,t.next)}function Wh(s,e){return xt(s.prev,s,e.prev)<0&&xt(e.next,s,s.next)<0}function _o(s,e,t,n,i){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-t)*i|0)|s<<8))|s<<4))|s<<2))|s<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Qh(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function dr(s,e,t,n,i,a,o,c){return(i-o)*(e-c)>=(s-o)*(a-c)&&(s-o)*(n-c)>=(t-o)*(e-c)&&(t-o)*(a-c)>=(i-o)*(n-c)}function jh(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&ac(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(s,e)&&(zr(s,e)&&zr(e,s)&&(function(t,n){let i=t,a=!1,o=(t.x+n.x)/2,c=(t.y+n.y)/2;do i.y>c!=i.next.y>c&&i.next.y!==i.y&&o<(i.next.x-i.x)*(c-i.y)/(i.next.y-i.y)+i.x&&(a=!a),i=i.next;while(i!==t);return a})(s,e)&&(xt(s.prev,s,e.prev)||xt(s,e.prev,e))||ja(s,e)&&xt(s.prev,s,s.next)>0&&xt(e.prev,e,e.next)>0)}function xt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ja(s,e){return s.x===e.x&&s.y===e.y}function ac(s,e,t,n){let i=Sa(xt(s,e,t)),a=Sa(xt(s,e,n)),o=Sa(xt(t,n,s)),c=Sa(xt(t,n,e));return i!==a&&o!==c||!(i!==0||!Ma(s,t,e))||!(a!==0||!Ma(s,n,e))||!(o!==0||!Ma(t,s,n))||!(c!==0||!Ma(t,e,n))}function Ma(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Sa(s){return s>0?1:s<0?-1:0}function zr(s,e){return xt(s.prev,s,s.next)<0?xt(s,e,s.next)>=0&&xt(s,s.prev,e)>=0:xt(s,e,s.prev)<0||xt(s,s.next,e)<0}function sc(s,e){let t=new bo(s.i,s.x,s.y),n=new bo(e.i,e.x,e.y),i=s.next,a=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Ql(s,e,t,n){let i=new bo(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Fr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function bo(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var ui=class s{static area(e){let t=e.length,n=0;for(let i=t-1,a=0;a<t;i=a++)n+=e[i].x*e[a].y-e[a].x*e[i].y;return .5*n}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],a=[];jl(e),Zl(n,e);let o=e.length;t.forEach(jl);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Zl(n,t[l]);let c=kh(n,i);for(let l=0;l<c.length;l+=3)a.push(c.slice(l,l+3));return a}};function jl(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Zl(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Mo=class s extends At{constructor(e=new Ba([new Le(.5,.5),new Le(-.5,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],a=[];for(let c=0,l=e.length;c<l;c++)o(e[c]);function o(c){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,r=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,w=t.bevelOffset!==void 0?t.bevelOffset:0,T=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Zh,v,x,R,V,N,S=!1;_&&(v=_.getSpacedPoints(r),S=!0,p=!1,x=_.computeFrenetFrames(r,!1),R=new I,V=new I,N=new I),p||(T=0,f=0,m=0,w=0);let E=c.extractPoints(h),X=E.shape,W=E.holes;if(!ui.isClockWise(X)){X=X.reverse();for(let g=0,y=W.length;g<y;g++){let L=W[g];ui.isClockWise(L)&&(W[g]=L.reverse())}}let ae=ui.triangulateShape(X,W),H=X;for(let g=0,y=W.length;g<y;g++){let L=W[g];X=X.concat(L)}function Se(g,y,L){return y||console.error("THREE.ExtrudeGeometry: vec does not exist"),g.clone().addScaledVector(y,L)}let Re=X.length,ye=ae.length;function Fe(g,y,L){let P,C,A,j=g.x-y.x,U=g.y-y.y,Q=L.x-g.x,ve=L.y-g.y,q=j*j+U*U,Ue=j*ve-U*Q;if(Math.abs(Ue)>Number.EPSILON){let M=Math.sqrt(q),te=Math.sqrt(Q*Q+ve*ve),re=y.x-U/M,Z=y.y+j/M,se=((L.x-ve/te-re)*ve-(L.y+Q/te-Z)*Q)/(j*ve-U*Q);P=re+j*se-g.x,C=Z+U*se-g.y;let J=P*P+C*C;if(J<=2)return new Le(P,C);A=Math.sqrt(J/2)}else{let M=!1;j>Number.EPSILON?Q>Number.EPSILON&&(M=!0):j<-Number.EPSILON?Q<-Number.EPSILON&&(M=!0):Math.sign(U)===Math.sign(ve)&&(M=!0),M?(P=-U,C=j,A=Math.sqrt(q)):(P=j,C=U,A=Math.sqrt(q/2))}return new Le(P/A,C/A)}let ce=[];for(let g=0,y=H.length,L=y-1,P=g+1;g<y;g++,L++,P++)L===y&&(L=0),P===y&&(P=0),ce[g]=Fe(H[g],H[L],H[P]);let Y=[],he,Ce=ce.concat();for(let g=0,y=W.length;g<y;g++){let L=W[g];he=[];for(let P=0,C=L.length,A=C-1,j=P+1;P<C;P++,A++,j++)A===C&&(A=0),j===C&&(j=0),he[P]=Fe(L[P],L[A],L[j]);Y.push(he),Ce=Ce.concat(he)}for(let g=0;g<T;g++){let y=g/T,L=f*Math.cos(y*Math.PI/2),P=m*Math.sin(y*Math.PI/2)+w;for(let C=0,A=H.length;C<A;C++){let j=Se(H[C],ce[C],P);ie(j.x,j.y,-L)}for(let C=0,A=W.length;C<A;C++){let j=W[C];he=Y[C];for(let U=0,Q=j.length;U<Q;U++){let ve=Se(j[U],he[U],P);ie(ve.x,ve.y,-L)}}}let pe=m+w;for(let g=0;g<Re;g++){let y=p?Se(X[g],Ce[g],pe):X[g];S?(V.copy(x.normals[0]).multiplyScalar(y.x),R.copy(x.binormals[0]).multiplyScalar(y.y),N.copy(v[0]).add(V).add(R),ie(N.x,N.y,N.z)):ie(y.x,y.y,0)}for(let g=1;g<=r;g++)for(let y=0;y<Re;y++){let L=p?Se(X[y],Ce[y],pe):X[y];S?(V.copy(x.normals[g]).multiplyScalar(L.x),R.copy(x.binormals[g]).multiplyScalar(L.y),N.copy(v[g]).add(V).add(R),ie(N.x,N.y,N.z)):ie(L.x,L.y,d/r*g)}for(let g=T-1;g>=0;g--){let y=g/T,L=f*Math.cos(y*Math.PI/2),P=m*Math.sin(y*Math.PI/2)+w;for(let C=0,A=H.length;C<A;C++){let j=Se(H[C],ce[C],P);ie(j.x,j.y,d+L)}for(let C=0,A=W.length;C<A;C++){let j=W[C];he=Y[C];for(let U=0,Q=j.length;U<Q;U++){let ve=Se(j[U],he[U],P);S?ie(ve.x,ve.y+v[r-1].y,v[r-1].x+L):ie(ve.x,ve.y,d+L)}}}function B(g,y){let L=g.length;for(;--L>=0;){let P=L,C=L-1;C<0&&(C=g.length-1);for(let A=0,j=r+2*T;A<j;A++){let U=Re*A,Q=Re*(A+1);me(y+P+U,y+C+U,y+C+Q,y+P+Q)}}}function ie(g,y,L){l.push(g),l.push(y),l.push(L)}function we(g,y,L){Te(g),Te(y),Te(L);let P=i.length/3,C=b.generateTopUV(n,i,P-3,P-2,P-1);u(C[0]),u(C[1]),u(C[2])}function me(g,y,L,P){Te(g),Te(y),Te(P),Te(y),Te(L),Te(P);let C=i.length/3,A=b.generateSideWallUV(n,i,C-6,C-3,C-2,C-1);u(A[0]),u(A[1]),u(A[3]),u(A[1]),u(A[2]),u(A[3])}function Te(g){i.push(l[3*g+0]),i.push(l[3*g+1]),i.push(l[3*g+2])}function u(g){a.push(g.x),a.push(g.y)}(function(){let g=i.length/3;if(p){let y=0,L=Re*y;for(let P=0;P<ye;P++){let C=ae[P];we(C[2]+L,C[1]+L,C[0]+L)}y=r+2*T,L=Re*y;for(let P=0;P<ye;P++){let C=ae[P];we(C[0]+L,C[1]+L,C[2]+L)}}else{for(let y=0;y<ye;y++){let L=ae[y];we(L[2],L[1],L[0])}for(let y=0;y<ye;y++){let L=ae[y];we(L[0]+Re*r,L[1]+Re*r,L[2]+Re*r)}}n.addGroup(g,i.length/3-g,0)})(),(function(){let g=i.length/3,y=0;B(H,y),y+=H.length;for(let L=0,P=W.length;L<P;L++){let C=W[L];B(C,y),y+=C.length}n.addGroup(g,i.length/3-g,1)})()}this.setAttribute("position",new je(i,3)),this.setAttribute("uv",new je(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let a=0,o=t.length;a<o;a++){let c=t[a];i.shapes.push(c.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,o=e.shapes.length;a<o;a++){let c=t[e.shapes[a]];n.push(c)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new za[i.type]().fromJSON(i)),new s(n,e.options)}},Zh={generateTopUV:function(s,e,t,n,i){let a=e[3*t],o=e[3*t+1],c=e[3*n],l=e[3*n+1],h=e[3*i],r=e[3*i+1];return[new Le(a,o),new Le(c,l),new Le(h,r)]},generateSideWallUV:function(s,e,t,n,i,a){let o=e[3*t],c=e[3*t+1],l=e[3*t+2],h=e[3*n],r=e[3*n+1],d=e[3*n+2],p=e[3*i],f=e[3*i+1],m=e[3*i+2],w=e[3*a],T=e[3*a+1],_=e[3*a+2];return Math.abs(c-r)<Math.abs(o-h)?[new Le(o,1-l),new Le(h,1-d),new Le(p,1-m),new Le(w,1-_)]:[new Le(c,1-l),new Le(r,1-d),new Le(f,1-m),new Le(T,1-_)]}},So=class s extends ki{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},pi=class s extends ki{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},wo=class s extends At{constructor(e=.5,t=1,n=32,i=1,a=0,o=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:o},n=Math.max(3,n);let c=[],l=[],h=[],r=[],d=e,p=(t-e)/(i=Math.max(1,i)),f=new I,m=new Le;for(let w=0;w<=i;w++){for(let T=0;T<=n;T++){let _=a+T/n*o;f.x=d*Math.cos(_),f.y=d*Math.sin(_),l.push(f.x,f.y,f.z),h.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,r.push(m.x,m.y)}d+=p}for(let w=0;w<i;w++){let T=w*(n+1);for(let _=0;_<n;_++){let b=_+T,v=b,x=b+n+1,R=b+n+2,V=b+1;c.push(v,x,V),c.push(x,R,V)}}this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(r,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},To=class s extends At{constructor(e=new Ba([new Le(0,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],a=[],o=[],c=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let r=0;r<e.length;r++)h(e[r]),this.addGroup(c,l,r),c+=l,l=0;function h(r){let d=i.length/3,p=r.extractPoints(t),f=p.shape,m=p.holes;ui.isClockWise(f)===!1&&(f=f.reverse());for(let T=0,_=m.length;T<_;T++){let b=m[T];ui.isClockWise(b)===!0&&(m[T]=b.reverse())}let w=ui.triangulateShape(f,m);for(let T=0,_=m.length;T<_;T++){let b=m[T];f=f.concat(b)}for(let T=0,_=f.length;T<_;T++){let b=f[T];i.push(b.x,b.y,0),a.push(0,0,1),o.push(b.x,b.y)}for(let T=0,_=w.length;T<_;T++){let b=w[T],v=b[0]+d,x=b[1]+d,R=b[2]+d;n.push(v,x,R),l+=3}}this.setIndex(n),this.setAttribute("position",new je(i,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,a=t.length;i<a;i++){let o=t[i];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,a=e.shapes.length;i<a;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}},Cn=class s extends At{constructor(e=1,t=32,n=16,i=0,a=2*Math.PI,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:a,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+c,Math.PI),h=0,r=[],d=new I,p=new I,f=[],m=[],w=[],T=[];for(let _=0;_<=n;_++){let b=[],v=_/n,x=0;_===0&&o===0?x=.5/t:_===n&&l===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){let V=R/t;d.x=-e*Math.cos(i+V*a)*Math.sin(o+v*c),d.y=e*Math.cos(o+v*c),d.z=e*Math.sin(i+V*a)*Math.sin(o+v*c),m.push(d.x,d.y,d.z),p.copy(d).normalize(),w.push(p.x,p.y,p.z),T.push(V+x,1-v),b.push(h++)}r.push(b)}for(let _=0;_<n;_++)for(let b=0;b<t;b++){let v=r[_][b+1],x=r[_][b],R=r[_+1][b],V=r[_+1][b+1];(_!==0||o>0)&&f.push(v,x,V),(_!==n-1||l<Math.PI)&&f.push(x,R,V)}this.setIndex(f),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(w,3)),this.setAttribute("uv",new je(T,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Lo=class s extends ki{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Br=class s extends At{constructor(e=1,t=.4,n=12,i=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],l=[],h=[],r=new I,d=new I,p=new I;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let w=m/i*a,T=f/n*Math.PI*2;d.x=(e+t*Math.cos(T))*Math.cos(w),d.y=(e+t*Math.cos(T))*Math.sin(w),d.z=t*Math.sin(T),c.push(d.x,d.y,d.z),r.x=e*Math.cos(w),r.y=e*Math.sin(w),p.subVectors(d,r).normalize(),l.push(p.x,p.y,p.z),h.push(m/i),h.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let w=(i+1)*f+m-1,T=(i+1)*(f-1)+m-1,_=(i+1)*(f-1)+m,b=(i+1)*f+m;o.push(w,T,b),o.push(T,_,b)}this.setIndex(o),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Ao=class s extends At{constructor(e=1,t=.4,n=64,i=8,a=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:a,q:o},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],h=[],r=[],d=new I,p=new I,f=new I,m=new I,w=new I,T=new I,_=new I;for(let v=0;v<=n;++v){let x=v/n*a*Math.PI*2;b(x,a,o,e,f),b(x+.01,a,o,e,m),T.subVectors(m,f),_.addVectors(m,f),w.crossVectors(T,_),_.crossVectors(w,T),w.normalize(),_.normalize();for(let R=0;R<=i;++R){let V=R/i*Math.PI*2,N=-t*Math.cos(V),S=t*Math.sin(V);d.x=f.x+(N*_.x+S*w.x),d.y=f.y+(N*_.y+S*w.y),d.z=f.z+(N*_.z+S*w.z),l.push(d.x,d.y,d.z),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),r.push(v/n),r.push(R/i)}}for(let v=1;v<=n;v++)for(let x=1;x<=i;x++){let R=(i+1)*(v-1)+(x-1),V=(i+1)*v+(x-1),N=(i+1)*v+x,S=(i+1)*(v-1)+x;c.push(R,V,S),c.push(V,N,S)}function b(v,x,R,V,N){let S=Math.cos(v),E=Math.sin(v),X=R/x*v,W=Math.cos(X);N.x=V*(2+W)*.5*S,N.y=V*(2+W)*E*.5,N.z=V*Math.sin(X)*.5}this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(r,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Eo=class s extends At{constructor(e=new Oa(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:a};let o=e.computeFrenetFrames(t,a);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let c=new I,l=new I,h=new Le,r=new I,d=[],p=[],f=[],m=[];function w(T){r=e.getPointAt(T/t,r);let _=o.normals[T],b=o.binormals[T];for(let v=0;v<=i;v++){let x=v/i*Math.PI*2,R=Math.sin(x),V=-Math.cos(x);l.x=V*_.x+R*b.x,l.y=V*_.y+R*b.y,l.z=V*_.z+R*b.z,l.normalize(),p.push(l.x,l.y,l.z),c.x=r.x+n*l.x,c.y=r.y+n*l.y,c.z=r.z+n*l.z,d.push(c.x,c.y,c.z)}}(function(){for(let T=0;T<t;T++)w(T);w(a===!1?t:0),(function(){for(let T=0;T<=t;T++)for(let _=0;_<=i;_++)h.x=T/t,h.y=_/i,f.push(h.x,h.y)})(),(function(){for(let T=1;T<=t;T++)for(let _=1;_<=i;_++){let b=(i+1)*(T-1)+(_-1),v=(i+1)*T+(_-1),x=(i+1)*T+_,R=(i+1)*(T-1)+_;m.push(b,v,R),m.push(v,x,R)}})()})(),this.setIndex(m),this.setAttribute("position",new je(d,3)),this.setAttribute("normal",new je(p,3)),this.setAttribute("uv",new je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new za[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Co=class extends At{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new I,a=new I;if(e.index!==null){let o=e.attributes.position,c=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:c.count,materialIndex:0}]);for(let h=0,r=l.length;h<r;++h){let d=l[h],p=d.start;for(let f=p,m=p+d.count;f<m;f+=3)for(let w=0;w<3;w++){let T=c.getX(f+w),_=c.getX(f+(w+1)%3);i.fromBufferAttribute(o,T),a.fromBufferAttribute(o,_),Xl(i,a,n)===!0&&(t.push(i.x,i.y,i.z),t.push(a.x,a.y,a.z))}}}else{let o=e.attributes.position;for(let c=0,l=o.count/3;c<l;c++)for(let h=0;h<3;h++){let r=3*c+h,d=3*c+(h+1)%3;i.fromBufferAttribute(o,r),a.fromBufferAttribute(o,d),Xl(i,a,n)===!0&&(t.push(i.x,i.y,i.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new je(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Xl(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Hd=Object.freeze({__proto__:null,BoxGeometry:An,CapsuleGeometry:go,CircleGeometry:vo,ConeGeometry:Or,CylinderGeometry:pn,DodecahedronGeometry:xo,EdgesGeometry:yo,ExtrudeGeometry:Mo,IcosahedronGeometry:So,LatheGeometry:Fa,OctahedronGeometry:pi,PlaneGeometry:zn,PolyhedronGeometry:ki,RingGeometry:wo,ShapeGeometry:To,SphereGeometry:Cn,TetrahedronGeometry:Lo,TorusGeometry:Br,TorusKnotGeometry:Ao,TubeGeometry:Eo,WireframeGeometry:Co});var mi=class extends vr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function wa(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Xh(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var xr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],a=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let c=n+2;;){if(i===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(a=i,i=t[++n],e<i)break t}o=t.length;break n}if(e>=a)break e;{let c=t[1];e<c&&(n=2,a=c);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=a,a=t[--n-1],e>=a)break t}o=n,n=0}}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(i=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,i)}return this.interpolate_(n,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i;for(let o=0;o!==i;++o)t[o]=n[a+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ro=class extends xr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ul,endingEnd:ul}}intervalChanged_(e,t,n){let i=this.parameterPositions,a=e-2,o=e+1,c=i[a],l=i[o];if(c===void 0)switch(this.getSettings_().endingStart){case dl:a=e,c=2*t-n;break;case fl:a=i.length-2,c=t+i[a]-i[a+1];break;default:a=e,c=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dl:o=e,l=2*n-t;break;case fl:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let h=.5*(n-t),r=this.valueSize;this._weightPrev=h/(t-c),this._weightNext=h/(l-n),this._offsetPrev=a*r,this._offsetNext=o*r}interpolate_(e,t,n,i){let a=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=e*c,h=l-c,r=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),w=m*m,T=w*m,_=-p*T+2*p*w-p*m,b=(1+p)*T+(-1.5-2*p)*w+(-.5+p)*m+1,v=(-1-f)*T+(1.5+f)*w+.5*m,x=f*T-f*w;for(let R=0;R!==c;++R)a[R]=_*o[r+R]+b*o[h+R]+v*o[l+R]+x*o[d+R];return a}},Po=class extends xr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let a=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=e*c,h=l-c,r=(n-t)/(i-t),d=1-r;for(let p=0;p!==c;++p)a[p]=o[h+p]*d+o[l+p]*r;return a}},Io=class extends xr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},wn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wa(t,this.TimeBufferType),this.values=wa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wa(e.times,Array),values:wa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ro(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Aa:t=this.InterpolantFactoryMethodDiscrete;break;case Xs:t=this.InterpolantFactoryMethodLinear;break;case ys:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Aa;case this.InterpolantFactoryMethodLinear:return Xs;case this.InterpolantFactoryMethodSmooth:return ys}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,a=0,o=i-1;for(;a!==i&&n[a]<e;)++a;for(;o!==-1&&n[o]>t;)--o;if(++o,a!==0||o!==i){a>=o&&(o=Math.max(o,1),a=o-1);let c=this.getValueSize();this.times=n.slice(a,o),this.values=this.values.slice(a*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==a;c++){let l=n[c];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,l,o),e=!1;break}o=l}if(i!==void 0&&Xh(i))for(let c=0,l=i.length;c!==l;++c){let h=i[c];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ys,a=e.length-1,o=1;for(let c=1;c<a;++c){let l=!1,h=e[c];if(h!==e[c+1]&&(c!==1||h!==e[0]))if(i)l=!0;else{let r=c*n,d=r-n,p=r+n;for(let f=0;f!==n;++f){let m=t[r+f];if(m!==t[d+f]||m!==t[p+f]){l=!0;break}}}if(l){if(c!==o){e[o]=e[c];let r=c*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[r+p]}++o}}if(a>0){e[o]=e[a];for(let c=a*n,l=o*n,h=0;h!==n;++h)t[l+h]=t[c+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};wn.prototype.TimeBufferType=Float32Array,wn.prototype.ValueBufferType=Float32Array,wn.prototype.DefaultInterpolation=Xs;var Ci=class extends wn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool",Ci.prototype.ValueBufferType=Array,Ci.prototype.DefaultInterpolation=Aa,Ci.prototype.InterpolantFactoryMethodLinear=void 0,Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends wn{};Uo.prototype.ValueTypeName="color";var Do=class extends wn{};Do.prototype.ValueTypeName="number";var No=class extends xr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let a=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=(n-t)/(i-t),h=e*c;for(let r=h+c;h!==r;h+=4)un.slerpFlat(a,0,o,h-c,o,h,l);return a}},Va=class extends wn{InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}};Va.prototype.ValueTypeName="quaternion",Va.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends wn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string",Ri.prototype.ValueBufferType=Array,Ri.prototype.DefaultInterpolation=Aa,Ri.prototype.InterpolantFactoryMethodLinear=void 0,Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends wn{};Oo.prototype.ValueTypeName="vector";var ko=class{constructor(e,t,n){let i=this,a,o=!1,c=0,l=0,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(r){l++,o===!1&&i.onStart!==void 0&&i.onStart(r,c,l),o=!0},this.itemEnd=function(r){c++,i.onProgress!==void 0&&i.onProgress(r,c,l),c===l&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(r){i.onError!==void 0&&i.onError(r)},this.resolveURL=function(r){return a?a(r):r},this.setURLModifier=function(r){return a=r,this},this.addHandler=function(r,d){return h.push(r,d),this},this.removeHandler=function(r){let d=h.indexOf(r);return d!==-1&&h.splice(d,2),this},this.getHandler=function(r){for(let d=0,p=h.length;d<p;d+=2){let f=h[d],m=h[d+1];if(f.global&&(f.lastIndex=0),f.test(r))return m}return null}}},qh=new ko,zo=class{constructor(e){this.manager=e!==void 0?e:qh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,a){n.load(e,i,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};zo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Fi=class extends Vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ws=new $e,ql=new I,$l=new I,Ga=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ca,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ql.setFromMatrixPosition(e.matrixWorld),t.position.copy(ql),$l.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($l),t.updateMatrixWorld(),Ws.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ws),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ws)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Yl=new $e,Rr=new I,Qs=new I,Fo=class extends Ga{constructor(){super(new di(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new Sn(2,1,1,1),new Sn(0,1,1,1),new Sn(3,1,1,1),new Sn(1,1,1,1),new Sn(3,0,1,1),new Sn(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Rr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Rr),Qs.copy(n.position),Qs.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Qs),n.updateMatrixWorld(),i.makeTranslation(-Rr.x,-Rr.y,-Rr.z),Yl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yl)}},Ha=class extends Vr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Fo}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Bo=class extends Ga{constructor(){super(new Ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bi=class extends Vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Bo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Wd=new $e,Qd=new $e,jd=new $e;var Zd=new I,Xd=new un,qd=new I,$d=new I;var Yd=new I,Jd=new un,Kd=new I,e1=new I;var Ho="\\[\\]\\.:\\/",$h=new RegExp("["+Ho+"]","g"),js="[^"+Ho+"]",Yh="[^"+Ho.replace("\\.","")+"]",Jh=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",js)+/(WCOD+)?/.source.replace("WCOD",Yh)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",js)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",js)+"$"),Kh=["material","materials","bones","map"],gt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($h,"")}static parseTrackName(e){let t=Jh.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let a=n.nodeName.substring(i+1);Kh.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let o=0;o<a.length;o++){let c=a[o];if(c.name===t||c.uuid===t)return c;let l=n(c.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,a=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let r=0;r<e.length;r++)if(e[r].name===h){h=r;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(h!==void 0){if(e[h]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[h]}}let o=e[i];if(o===void 0){let h=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",e)}let c=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?c=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=class{constructor(s,e,t){let n=t||gt.parseTrackName(e);this._targetGroup=s,this._bindings=s.subscribe_(e,n)}getValue(s,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(s,e)}setValue(s,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(s,e)}bind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].bind()}unbind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].unbind()}},gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray],gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var t1=new Float32Array(1);var n1=new $e;var i1=new Le;var r1=new I,a1=new I;var s1=new I;var o1=new I,l1=new $e,c1=new $e;var h1=new I,u1=new tt,d1=new tt;var f1=new I,p1=new I,m1=new I;var g1=new I,v1=new Ur;var x1=new Tn;var y1=new I;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"165"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="165");var oc=s=>Math.atan2(Math.sin(s),Math.cos(s));function eu(s,e,t){let n=oc(s-t),i=oc(e-t),a=Math.sin(n),o=Math.cos(n);return{bearing:t,body:n,head:i,side:a,front:o,headSide:Math.sin(i),headFront:Math.cos(i),farArm:a>0?"R":"L"}}function lc(s,e,t={}){let n=s.position.clone();e.getWorldPosition(n),s.parent&&s.parent.worldToLocal(n),n.sub(s.position),e.isOrthographicCamera&&(e.getWorldDirection(n).negate(),s.parent&&n.transformDirection(s.parent.matrixWorld.clone().invert()));let i=Math.atan2(n.x,n.z),a=t.bodyYaw??s.userData.bodyYaw??0,o=t.headYaw??a+(t.neckYaw??0);return eu(a,o,i)}function Wo(s,e,t){let n=s.worldToLocal(t.clone()),i=s.position.clone();if(e.isOrthographicCamera)return[n.x,n.y];e.getWorldPosition(i),s.worldToLocal(i);let a=i.z-n.z;if(Math.abs(a)<1e-5)throw RangeError("contact behind projection plane");let o=i.z/a;return[i.x+(n.x-i.x)*o,i.y+(n.y-i.y)*o]}function cc(s,e){let t=Math.asin(Math.max(-1,Math.min(1,s)))-e,n=Math.cos(t)<0;return{back:n,u:Math.sin(t)*(n?-1:1)}}var Ve="#2b1c28",hc="#453441";var uc="#efba52",Fn="#fffdfb",{sin:st,cos:Rn,abs:gi,min:tu,max:Yn,sqrt:nu,PI:Za}=Math,Ut=(s,e=0,t=1)=>Yn(e,tu(t,s)),It=(s,e,t)=>s+(e-s)*t,en=s=>Ut(s)**2*(3-2*Ut(s)),Xa={neutral:[.69,0,0,0,0,0,29,7],calm:[.38,1,1,0,.24,0,28,5],angry:[.68,-9,21,0,-.23,1,65,68],effort:[.47,-8,18,0,-.1,.94,60,30],smug:[.55,5,4,0,.25,0,31,5],smile:[.78,4,0,0,.62,0,49,6],grin:[1,9,1,1,1,1,89,35],shock:[1,20,-7,1,-.28,0,32,55],worried:[.96,12,-16,0,-.47,0,40,13],sad:[.46,4,-18,0,-.63,0,40,7],confused:[.61,8,-2,0,-.12,0,27,9],laugh:[-.92,12,2,0,1,0,76,62],joy:[-1,8,1,0,.9,0,54,10],sip:[.03,1,-2,0,.06,0,19,17],chew:[-.83,4,-2,0,.12,0,27,6],grouch:[.52,-10,11,0,-.17,0,19,5],shut:[.01,-4,19,0,-.31,0,26,6],gap:[1,8,-2,0,1,1,86,33],sly:[.54,1,4,0,1,1,87,29]};function dc(s,e="player",{space:t="world",resolution:n=1024}={}){let i=e==="engineer",a=e==="boss",o=e==="tycoon",c=e==="worker",l=new s.Group;l.name="hat/"+e;let h=inkElement("canvas"),r=h.getContext("2d"),d=h.width=h.height=n,p=new s.CanvasTexture(h);p.colorSpace=s.SRGBColorSpace,p.generateMipmaps=!1,p.minFilter=s.LinearFilter;let f=new s.MeshBasicMaterial({map:p,side:s.DoubleSide,transparent:!0,alphaTest:.07,toneMapped:!1});f.forceSinglePass=!0;let m=new s.Mesh(new s.PlaneGeometry(2.4,2.4),f);m.position.y=.9,m.castShadow=!0,m.userData.ink=!0,l.add(m);let w={L:new s.Vector3,R:new s.Vector3};function T(u,g,y=1){u&&(r.fillStyle=u,r.fill()),g&&y&&(r.lineWidth=y,r.strokeStyle=g,r.stroke())}function _(u,g,y,L,P,C,A,j=0){r.beginPath(),r.ellipse(u,g,Yn(.01,y),Yn(.01,L),j,0,2*Za),T(P,C,A)}function b(u,g,y,L=Ve,P,C){_(u,g,y,y,L,P,C)}function v(u,g,y,L){let P=new Path2D(u);return g&&(r.fillStyle=g,r.fill(P)),y&&L&&(r.strokeStyle=y,r.lineWidth=L,r.stroke(P)),P}function x(u,g,y,L,P,C=Ve){r.beginPath(),r.moveTo(u,g),r.lineTo(y,L),T(null,C,P)}function R(u,g,y,L,...P){let C=r.createLinearGradient(u,g,y,L);return P.forEach((A,j)=>C.addColorStop(j/(P.length-1),A)),C}function V(u,g,y=10){b(u,g,y,uc,Ve,4),b(u-2,g-2,y*.46,"#fff2bc")}function N(u,g,y=0){r.save(),r.translate(u,g),r.rotate(y)}function S(){r.restore()}let E={player:"#d1e6d9",artist:"#243870",hero:"#135366",mage:"#21636c",trainer:"#16797f",merchant:"#974a39",boyL:"#fff3c8",boyR:"#3172c7",holt:"#302938",wife:"#652850",digger:"#53647d",sleeper:"#fdf2d5",doc:"#83c8dd",example:"#b7d1d6",man:"#bc3c33",woman:"#35745a",extra:"#337663",gold:"#bf7624",boy:"#76568b"},X=["wife","woman","gold"].includes(e);function W(u,g,y){if(e==="hero"||e==="mage"||e==="trainer"){let L=e==="trainer"?"#ffb438":"#e54832",P=e==="trainer"?"#ffdf64":"#ffb13f";v("M-196 -546L0 -528L191 -556L193 -479Q46 -357 -35 -401Q-143 -419 -196 -501Z",L,Ve,12),v("M-152 -491Q0 -389 163 -486",null,P,9),y||(v("M-22 -400L-101 -238L-52 -245L-24 -218L10 -401Z M15 -400L45 -296L111 -314L55 -422Z",L,Ve,9),v("M-147 -424L36 -326L164 -442L175 -388L38 -273L-155 -359Z","#714126",Ve,7),b(39,-305,28,"#ffb849",Ve,7),b(40,-305,14,"#24c7aa")),v("M-195 -158Q12 -104 199 -158L199 -96Q0 -60 -197 -98Z","#523241",Ve,11),y||v("M-41 -141H41V-77H-41Z","#f0b354",Ve,8);return}if(["boyL","boyR"].includes(e)){x(-183,-70,183,-70,19,"#10193c40"),y||(v("M-115 -560Q0 -382 115 -560",null,e==="boyL"?"#235055":"#f3bb57",25),v("M24 -352L121 -352L121 -274Q76 -249 24 -274Z",e==="boyR"?"#185490":"#e7a848",Ve,6),x(26,-339,118,-339,9,Fn));return}if(["player","artist"].includes(e)&&!y){let L=e==="player",P=L?"#b2d8d0":"#485f95";v("M-153 -537L-95 -555L0 -482L97 -558L149 -530L87 -405L1 -469L-86 -407Z",P,Ve,9),x(0,-473,0,0,5,"#30192773");for(let C=0;C<5;C++)b(7,-403+C*83,10,L?"#f5edd6":"#bacbd3",Ve,4);v("M45 -346L152 -346L145 -237L91 -218L44 -240Z",P,Ve,6),x(44,-318,147,-318,4,Ve),x(100,-259,123,-259,4,"#fff5d080"),L||(x(66,-355,66,-406,13,"#eda748"),x(82,-354,82,-392,15,"#eb695b"));return}if(["digger","sleeper","doc","example"].includes(e))for(let L=-6;L<=6;L++)x(L*34,-609,L*34,-12,9,e==="sleeper"?"#ca916c85":"#eaf6ff76"),x(L*34+8,-609,L*34+8,-12,3,"#20133455");if(y){v("M-196 -525Q0 -445 196 -525",null,"#27172888",8),x(0,-498,0,0,4,"#29132a54");return}if(e==="holt")v("M-113 -583L0 -147L118 -583Z","#fbf7da",Ve,11),v("M-139 -581L-155 -442L-103 -424L-133 -392L0 -116L-74 -564Z M138 -581L153 -442L100 -422L122 -391L0 -116L78 -564Z","#47434d",Ve,8),v("M-80 -483L-5 -445L78 -483L75 -399L0 -434L-81 -398Z",Ve),b(0,-440,13,"#c79855",Ve,5),v("M77 -318l27 -19l15 13l16 -7v14Z","#dfd1c6");else if(e==="wife"){v("M-160 -498Q0 -324 160 -498 M-158 -481Q0 -311 158 -481",null,"#db9d6d",8),_(0,-416,35,42,"#edc276",Ve,5),_(0,-416,20,28,"#287772",Ve,5),b(-8,-427,8,Fn);for(let L=0;L<4;L++)V(0,-329+L*69,10);v("M-183 -101Q0 -65 183 -101L168 -43Q0 -12 -168 -43Z","#411433",Ve,7)}else{v("M-143 -575Q-138 -455 -22 -429L0 -488L30 -425Q131 -454 147 -578L92 -599L0 -522L-109 -598Z",e==="digger"?"#8f714c":"#f1e1cc",Ve,6),x(0,-466,0,-12,6,"#180d243f");for(let L=0;L<5;L++)V(0,-385+L*75,9);(e==="doc"||e==="digger"||e==="man")&&(v("M46 -331L146 -331L136 -224L95 -209L50 -224Z",e==="man"?"#9a2c2d":"#41638255",Ve,5),x(46,-307,142,-307,6,"#fffada")),e==="woman"&&(v("M-167 -455L79 -39L164 -82L-126 -516Z","#354757",Ve,8),x(-152,-460,90,-70,5,"#b4cec7"))}}function ae(u,g,y,L,P){let C=-g-52-(typeof y.walk=="number"?17*Rn(2*y.walk):0);N(u,g);let A=P,j=+!!y.seated,U=P*j*76+L*27+(typeof y.walk=="number"?45*st(y.walk):0),Q=e==="woman"?"#d5817c":e==="gold"?"#d79335":"#692850",ve=new Path2D("M-138 -154Q-195 -28 "+(U-228)+" "+(C-16)+"Q"+U+" "+(C+23)+" "+(U+227)+" "+(C-16)+"Q215 -65 144 -155Z");r.fillStyle=R(-224,70,230,30,"#361635",Q,Q,"#512447"),r.fill(ve),r.lineWidth=21,r.strokeStyle=Ve,r.stroke(ve),r.save(),r.clip(ve);for(let q=-3;q<=3;q++)r.beginPath(),r.moveTo(q*34,-111),r.quadraticCurveTo(q*47+U*.45,C*.52,U+q*61,C),T(null,q%2?"#ffffff19":"#230d2b37",14);r.beginPath(),r.moveTo(U-240,C-54),r.quadraticCurveTo(U,C-12,U+246,C-54),T(null,"#f3c586a9",10),S(),S()}function H(u,g,y,L,P){if(e==="sleeper"||e==="extra"){let C=Ut(u.capDrop||0);N(0,-194+C*214,.015+.045*st(g*4.5)+C*.074+(u.hatTilt||0));let A=e==="extra"?"#27774a":"#b5293e",j=v("M-295 -11C-242 -272 97 -263 219 -147C301 -95 321 -5 389 46L346 96L217 12Z",A,Ve,18);r.save(),r.clip(j);for(let Q=-5;Q<=6;Q++)N(Q*69,0,-.17+Q*.046),v("M-18 83L-16 -268L17 -268L20 83Z","#ffe3bd"),S();S();let U=st(g*5.7)*11+C*12;x(369,64,376+U,110,16,Ve),b(376+U,119,51,A,Ve,13),b(361+U,103,10,"#ffc896"),v("M-299 -66Q0 -88 295 -57L306 53Q-20 23 -313 54Z",R(-310,0,302,0,"#c79282","#fff4d8","#fff3cc","#c18871"),Ve,15);for(let Q=-9;Q<=9;Q++)x(31*Q,-43,31*Q,12,4,"#7c3d3833");S()}else if(e==="digger")N(0,-236,(u.hatTilt||0)-.044),_(0,51,426,55,"#8e542c",Ve,22),v("M-225 30Q-204 -187 -162 -191Q10 -216 181 -184Q204 -166 225 33Z",R(-215,0,206,0,"#71351d","#bd7c3b","#925630","#502c20"),Ve,16),v("M-219 -36Q30 1 217 -33L225 27Q0 68 -227 26Z","#412636",Ve,10),V(128,5,21),S();else if(e==="doc"){N(85*y,-179,.02+.09*st(g*5));for(let C of[-1,1])_(C*79,0,66,59,"#aed8ff3b",Ve,12),x(C*79-27,-9,C*79-5,-38,9,Fn);x(-14,0,14,0,12),S()}else if(e==="woman"||e==="gold")for(let C=-6;C<=6;C++){let A=C*.19;_(st(A)*273,-Rn(A)*260,40,34,"#724434",Ve,8,A),x(st(A)*273-11,-Rn(A)*260-15,st(A)*273+4,-Rn(A)*260-9,5,"#e7bd797e")}e==="wife"&&u.band>0&&u.band<1&&(r.save(),r.beginPath(),r.ellipse(0,2,306,277,0,0,2*Za),r.clip(),N(0,-420+840*u.band,.116),r.globalCompositeOperation="screen",r.fillStyle=R(0,-76,0,76,"#b4d2ff00","#d0e1ff72","#d0ebff87","#a0c6ff00"),r.fillRect(-390,-77,780,155),S(),S())}let Se=new Map;function Re(u,g,y){let L=JSON.stringify([u,g.color,g.labour,g.plaid,g.braces]);if(!Se.has(L)){let U=r,Q=[!1,!0].map(ve=>{let q=inkElement("canvas");return q.width=u*2,q.height=666,r=q.getContext("2d"),r.translate(u,624),r.lineJoin="round",r.lineCap="round",ye(u,0,g,ve,!0),r=U,q});Se.set(L,Q)}let P=Se.get(L),C=g.color||E[e]||"#615478",A=new Path2D(`M${-u+65} -594Q0 -654 ${u-65} -594C${u+6} -545 ${u+91} -14 ${u-53} 0Q0 20 ${53-u} 0C${-u-91} -14 ${-u-6} -545 ${65-u} -594Z`);r.save(),r.clip(A),r.fillStyle=C,r.fillRect(-u-12,-640,u*2+24,693);for(let U=-u;U<u;U+=2){let{back:Q,u:ve}=cc((U+1)/u,y.body),q=P[+Q];r.drawImage(q,Ut((1+ve)*u-1,0,2*u-2),0,2,666,U-1,-624,4.1,666)}let j=Math.abs(y.side);if(j>.12){r.globalAlpha=en((j-.12)*2)*.74;let U=-Math.sign(y.side)*y.front*u;v(`M${U*.65} -565 Q${U*1.12} -306 ${U*.93} -46`,null,"#2413268a",6),v(`M${U*.65+6} -565 Q${U*1.12+7} -306 ${U*.93+6} -46`,null,"#fff6ca68",3),r.globalAlpha=1}r.fillStyle=R(-u,-305,u,-305,"#1d0e262b","#fff5dc27","#ffffff09","#1e0f2219","#1a0b294d"),r.fillRect(-u-15,-630,2*u+30,680),v(`M${30-u} -468Q${-u-3} -370 ${-u+10} -179`,null,"#fff2c482",7),r.restore(),r.lineWidth=28,r.strokeStyle=Ve,r.stroke(A)}function ye(u,g,y,L,P=!1){if(y.view&&!P)return Re(u,y,y.view);let C=y.color||E[e]||"#615478";if(P)r.save(),r.fillStyle=C,r.fillRect(-u,-624,2*u,666);else{let A=v(`M${-u+65} -594Q0 -654 ${u-65} -594C${u+6} -545 ${u+91} -14 ${u-53} 0Q0 20 ${53-u} 0C${-u-91} -14 ${-u-6} -545 ${65-u} -594Z`,C,Ve,29);r.save(),r.clip(A)}r.fillStyle=R(-u,-280,u,-280,"#ffffff09","#ffffff2a","#ffffff05","#1604141d","#150a193e"),r.fillRect(-u-60,-620,u*2+120,700);for(let A=0;A<116;A++)b(-u+A*79.65%(2*u),-570+A*A*31.7%560,3+A%3,A%3?"#1e092114":"#ffffff21");P||v(`M${30-u} -468Q${-u-3} -370 ${-u+10} -179`,null,"#fff2c482",7),N(g*u*.61,0),W(u,y,L),S(),S()}function Fe(u,g,y,L,P){let C=u.emotion||"neutral",A=u.from||"neutral",j=(Xa[C]||Xa.neutral).map((D,k)=>It((Xa[A]||Xa.neutral)[k],D,Ut(u.faceMix??1))),[U,Q,ve,q,Ue,M,te,re]=j,Z=Ut(u.voice||0),se=Ut(u.look??y,-1,1),J=(g+({player:.42,artist:1.04,hero:.61,mage:.55,boyL:.38,boyR:1.19,trainer:2.08,merchant:1.91,holt:.86,wife:.19,doc:.63,digger:1.55,woman:1.3,man:.45,extra:1.22}[e]||0))%3.14,ge=Ut(u.blink??Yn(en(1-gi(J-.21)/.095),en(1-gi(J-2.03)/.079))),de=u.hair||{player:"#2f303d",artist:"#242237",hero:"#753521",mage:"#753521",boyL:"#642f22",boyR:"#313043",trainer:"#66352b",merchant:"#703f23",holt:"#d76a25",doc:"#2a2330",wife:"#271e31",woman:"#693729",digger:"#c59259",extra:"#935834"}[e]||"#342630";e==="wife"&&(N(-129*y,-259,-.12),_(0,0,124,104,R(-108,-92,86,75,"#56405b","#22152c","#322038"),Ve,19),v("M-87 -32Q-50 -86 43 -58 M-82 -9 Q22 -58 92 -8",null,"#cea5b34f",8),x(-144,57,139,-51,12,"#ffc056"),V(145,-55,23),S()),_(0,8,316,291,Ve);let _e=r.createRadialGradient(-32,-56,147,0,1,297);_e.addColorStop(0,Fn),_e.addColorStop(.64,"#fcf9f8"),_e.addColorStop(1,"#d7cdd7");let ee=u.view,ze=ee?ee.headSide:y,ne=ee?Math.abs(ze):0;if(_(0,-2,299,267,L?de:_e),r.save(),r.clip(),L)for(let D=-6;D<=6;D++)v(`M${35*D} -127q${13*D} 91 ${9*D} 177`,null,"#17081938",7);else{if(u.blush>0){let D=290-620*Ut(u.blush),k=(G,O)=>{r.beginPath(),r.moveTo(-320,305);for(let z=-320;z<=330;z+=13)r.lineTo(z,D+G+9*st(15*g+.025*z)+6*st(.047*z-g*9));r.lineTo(330,305),T(O)};if(k(-8,"#ce96ed"),k(3,R(-235,-223,180,224,"#ad5ce2","#a145cb","#682079")),u.blush<.9)for(let G=0;G<7;G++){let O=st(100*G)*237,z=D+17+(G*33+1700-g*94)%210;b(O,z,5+G%3,"#e1a3ff3a","#f7ccfeab",3)}}{N(y*89,0);let D=v(e==="artist"?"M-350 75L-218 -72L-202 -38Q-158 -46 -64 -123L-104 -67L96 -145Q124 -103 223 -71L194 -112L347 -22L345 -322L-345 -345Z":e==="boyR"?"M-380 80L-248 -105L-152 -98L-87 -159L14 -96L76 -152L154 -84L195 -106L337 7L367 -329L-362 -348Z":e==="player"?"M-328 9L-263 -83Q-154 -74 -64 -149L-85 -113L-3 -148L87 -120L59 -166Q122 -80 261 -84L337 7L359 -344L-366 -344Z":"M-365 12C-269 21 -193 -65 -121 -107Q-44 -139 -33 -198Q76 -129 156 -120Q282 -115 297 -18L424 -55L350 -352L-373 -329Z",de,Ve,11);r.save(),r.clip(D);for(let k=0;k<5;k++)r.beginPath(),r.moveTo(-265,-51-k*29),r.quadraticCurveTo(-40,-117-k*48,-32,-234-k*18),r.quadraticCurveTo(53,-176-k*23,303,-78-k*40),T(null,k%2?"#1e163b3f":"#fff3d545",k===2?14:7);S(),S()}if(ee){let D=en((Math.abs(ee.head)-.25)/2.35);if(D>.001){N(0,0),r.scale(Math.sign(ee.head)||1,1);let k=-323+D*648;v(`M-325 -280L${k+39} -280 Q${k+14} -135 ${k-5} -80 C${k-26} -22 ${k-4} 36 ${k-62} 62 Q${k-94} 75 ${k-107} 262L-328 294Z`,de,Ve,8),v(`M${k-58} -142L${k-84} -82 M${k-42} -134L${k-66} -70`,null,"#faca944f",6),S()}}}if(S(),!L){let D=ee?en((Math.abs(ee.head)-.54)/1.31):0,k=ee?(126+64*D)*ze:103*y,G=gi(y)*8;if(N(k,G),ee&&(r.scale(1-.48*D,1),r.globalAlpha=en((2.26-Math.abs(ee.head))/.52)),u.whiskers&&v("M-274 62Q-48 233 243 86Q302 66 284 162Q261 347 42 407Q19 408 -28 390Q-203 371 -272 201Q-302 126 -274 62Z",R(-174,153,129,350,"#fcf3de","#c7bfb8","#dedad5"),Ve,12),u.whiskers)for(let le=0;le<18;le++){let Ae=st(le*13.142)*187;v(`M${Ae} ${170+le*49%87}l${st(le)*33+13} 57`,null,"#4c35332d",3)}for(let le of[-1,1]){let Ae=le*85,Pe=-31,fe=Ut(le<0?u.blinkL??ge:u.blinkR??ge),$=(1-fe)*Ut(U);if(N(Ae,Pe),ee&&le*ee.headSide>0){let ue=en((Math.abs(ee.head)-1.075)/.458);r.scale(1-.85*ue,1),r.globalAlpha*=1-ue}let Ee=It(27,54,q),oe=It(40,54,q)*$,De=Yn(-U,fe*.21);if(oe>2&&(_(se*8,0,Ee,oe,Ve),q>.06&&(_(se*8,0,Ee*q*.768,oe*q*.78,Fn),_(se*23,-1,14*q,16*$*q,Ve))),q<.98){let ue=-29*$*(1-q);r.beginPath(),r.moveTo(-47,ue+14*De),r.quadraticCurveTo(-3,ue-59*De-6,48,ue+14*De),r.lineTo(47,ue+14*De+7),r.quadraticCurveTo(-2,ue-59*De+11,-47,ue+14*De+7),T(Ve,Ve,5*(1-q))}q>.92&&fe>.6&&x(-41,0,41,0,15*en((fe-.6)/.4));let We=C==="confused"||C==="smug"?le*12:0;r.translate(-le*10,-72-Q+We-6*Z+3*st(g*4+le)-4*$),r.rotate(-le*ve*.022),v("M-55 3Q-13 -23 20 -13Q42 -8 52 3L51 13L-52 10Z",Ve,Ve,3),S()}if(u.glasses||e==="player"){for(let le of[-1,1])_(le*85,-33,81,75,"#bed6ed21",Ve,14),x(le*85-53,-60,le*85-31,-81,7,Fn);x(-7,-41,7,-41,9)}N(7*se,(e==="holt"||e==="man"?109:80)+Z*8);let O=te+Z*(11+7*st(g*22)),z=re+Z*(47+9*st(g*18)),F=Ue*38,K=-z*.5,Me=z*.5;r.beginPath(),r.moveTo(-O,-F);let be=M*en((.5-Ue)*3)*(1-Z*.7),Ie=It(.93,1.04,be),xe=It(.85,1.05,be);if(r.bezierCurveTo(-O*Ie,K-7-F*.08,O*Ie,K-7-F*.08,O,-F),r.bezierCurveTo(O*xe,Me+8+Ue*21,-O*xe,Me+8+Ue*21,-O,-F),r.closePath(),T(Ve,Ve,6),r.save(),r.clip(),z>28&&_(6,Me+11,O*.64,z*.29,"#c95962"),M>.16||Z>.54){let le=Ue>.35,Ae=M*z*.76*(1-Z*.78)+Z*11;r.globalAlpha=Yn(en(M*2),en((Z-.54)/.38)),r.fillStyle=Fn,r.beginPath(),r.moveTo(-O*.81,K+3-F*.34),r.quadraticCurveTo(0,K+3+F*.54,O*.81,K+3-F*.34),r.lineTo(O*.77,K+Ae-F*.4),r.quadraticCurveTo(0,K+Ae+F*.91,-O*.77,K+Ae-F*.4),r.fill();for(let Pe=-1;Pe<2;Pe++)x(Pe*O*.42,-78,Pe*O*.41,85,6);!le&&Z<.3&&x(-O,1,O,1,6)}if(S(),u.beard&&(v("M-94 -4Q-35 -20 -10 -54Q7 -65 30 -47Q68 -17 93 -14Q63 -3 39 -24Q0 -58 -16 -34Q-57 2 -94 -4Z",Ve),v("M-37 34L-17 20L0 25L22 20L34 36L2 52Z",de,Ve,5)),S(),S(),e==="man"||e==="holt"){N(k,43+Z*3);for(let le of[-1,1])N(0,0),r.scale(le,1),v("M0 5C29 -14 48 52 89 17C128 -18 98 -35 93 -27C103 -7 67 -12 54 -20Q9 -43 0 -7Z",e==="holt"?"#d96a22":"#271927",Ve,9),S();S()}e==="digger"&&(x(k-22,86,k-238,59+12*st(g*4.1),11,"#dd9b39"),_(k-241,58+12*st(g*4.1),34,11,"#f2c35d",Ve,4,-.17))}if(H(u,g,y,L,de),u.sweat>0){let D=y<0?1:-1;for(let k=0;k<2;k++){let G=(g*1.25+k*.46)%1;N(D*(267+31*st(G*Za)),G*235-178);let O=Ut(u.sweat)*(.6+.58*st(G*Za));r.scale(O,O),v("M0 -46Q-47 8 -25 28Q0 51 24 24Q43 1 0 -46Z","#87c9e6","#4c5169",7),x(-15,8,-14,14,7,Fn),S()}}if(u.steam>0)for(let D of[-1,1])for(let k=0;k<3;k++){let G=(g*1.83+k/3+.09*D)%1;N(D*(250+104*st(G*2.35)),-131-304*G);let O=Ut(u.steam)*(.46+.89*G);r.scale(O,O),r.globalAlpha=en(G*12)*en((1-G)*3),v("M-68 26C-116 5 -86 -49 -53 -46Q-17 -96 39 -51C95 -62 132 23 62 32Q39 65 -9 36Q-47 53 -68 26Z",R(0,-53,0,46,Fn,Fn,"#d7d1ec"),"#716279",6),S()}}function ce(u={}){let g=u.view,y=u.t||0,L=g?Math.abs(g.head)>2.68:gi(u.turn||0)>=1.9,P=g?g.side:L?0:Ut(u.turn||0,-1,1),C=u.hatType||(i?"news":a?"bowler":c?"worker":"top");r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,d,d),r.setTransform(d/2400,0,0,d/2400,d*.5,d*.875),r.lineCap=r.lineJoin="round";let A=typeof u.walk=="number",j=A?u.walk:0,U=+!!u.seated,Q=u.lean||0,ve=u.tilt||0,q=e==="man"?211:X?165:176,Ue=A?12*st(j):0,M=-591+(A?21*Rn(j*2):0)-U*27+(u.crouch||0)*300,te=3*st(y*4.79+q)-3,re=(D,k)=>[Ue+D*Rn(Q)-k*st(Q),M+D*st(Q)+k*Rn(Q)],Z=u.legDir??(g?g.side:P<0?-1:1),se=[];for(let D of[-1,1]){let k=D<0?"L":"R",G=u[k],[O,z]=re((D*.78*(g?g.front:1)+P*(g?.08:.35))*q,-447+te),F=G?1e3*G[0]:O+(g?34*P:0)+D*(g?g.front:1)*(42+6*st(3*y+D))-(A?154*D*st(j-.31):0),K=G?-1e3*G[1]:-622-(A?73*st(j)**2:0)-U*142+5*Rn(3*y+D);w[k].set(F*.001,-K*.001,.012);let Me=F-O,be=K-z,Ie=Math.hypot(Me,be),xe=nu(Yn(0,234**2-.25*Ie*Ie))+14,le=Math.atan2(gi(Me)+22,gi(be)+37),Ae=(O+F)/2+D*(g?g.front:1)*xe*Rn(le*.73)-(g?P*58:0),Pe=(z+K)/2+xe*st(le*.73),fe=D*P>.1||!g&&L?hc:Ve;se.push(()=>{if(u["noArm"+k])return;r.beginPath(),r.moveTo(O,z),r.quadraticCurveTo(It(O,Ae,.47)+D*9,It(z,Pe,.47),It(Ae,O,.22),It(Pe,z,.22)),r.quadraticCurveTo(Ae,Pe,It(Ae,F,.24),It(Pe,K,.24)),r.lineTo(F,K),T(null,fe,28),(e==="player"||e==="artist")&&(x(O,z,It(O,Ae,.71),It(z,Pe,.71),55,Ve),x(O,z,It(O,Ae,.71),It(z,Pe,.71),39,e==="artist"?"#364976":"#c7e1d6")),b(F,K,38,fe);let $=Ut(u["finger"+k]||0,0,2);if($>0){N(F,K,u["fingerAngle"+k]||0);let Ee=Ut($),oe=Ut($-1);x(0,0,-32*oe,-126*Ee,28,fe),oe&&x(0,-4,61*oe,-12-103*oe,28,fe),S()}})}function J(D){let k=D*st(j),G=A?Yn(0,D*Rn(j)):0,O=u.feet?.[D>0?1:0],z=Ue+74*D*(g?g.front+.49*g.side*g.side:1),F=M-47,K=O?O[0]*1e3:D*(U?70:96)*(g?g.front+.83*g.side*g.side:1)+(A?183*k:0)+(U?80*Z:0),Me=O?-O[1]*1e3-16:-16-G*102-U*(46+19*Rn(y*4+D)),be=U?u.feet?114:178:56+106*G+Yn(0,(560-(Me-F))*.36),Ie=It(z,K,.49)+Z*be,xe=It(F,Me,U?.31:.49);r.beginPath(),r.moveTo(z,F),r.bezierCurveTo(z+Z*be*.43,F+96,Ie,xe-93,Ie,xe),r.bezierCurveTo(Ie,xe+92,K,Me-93,K,Me),r.lineTo(K+Z*(U?48:51),Me+G*21+U*22),T(null,D*P>.1?hc:Ve,27)}let ge=P<0?-1:1;if(e==="hero"||e==="mage"){N(Ue,M,Q);let D=-(P||.23)*93+43*st(y*4.25+(A?j:0));v(`M-156 -531 Q-184 -222 ${D-229} 161Q${D-105} 137 ${D} 187Q${D+129} 169 ${D+236} 155Q168 -173 155 -526Z`,"#a33128",Ve,16),v(`M${D-208} 129Q${D-137} 99 ${D} 154L${D+205} 132`,null,"#f59643",11),S()}X&&ae(Ue,M,u,P,P<0?-1:1),!U&&!X&&!u.noLegs&&(J(-ge),J(ge));let de=P>0?1:0,_e=g?gi(P)>.32||g.front<0:L||gi(P)>.47&&!u[de?"R":"L"],ee=g?g.front<-.72:L;_e&&se[de](),ee&&se[1-de](),N(Ue,M,Q),ye(q,P,u,L),S(),U&&!X&&!u.noLegs&&(J(-ge),J(ge));let[ze,ne]=re(0,-829+te);return N(ze,ne,ve+Q*.68+(A?.027*st(j-.49):.007*st(y*3.1))),Fe(u,y,g?g.headSide:P,L,C),S(),(e==="hero"||e==="mage")&&L&&(N(Ue,M,Q),v("M-161 -517L-128 -457L-94 -474Q-68 -318 -172 70Q0 24 174 72Q110 -242 104 -477L170 -501Z","#c64032",Ve,10),v("M-148 45Q0 -4 157 45",null,uc,10),S()),_e||se[de](),ee||se[1-de](),p.needsUpdate=!0,Te}let Y={},he=0,Ce=-1,pe=null;function B(u){if(t==="screen"&&!Y.cameraMode||Y.screenLocked)return Te;let g=lc(l,u,Y);if(pe&&Ce===he&&Math.abs(g.bearing-pe.bearing)<1e-8)return Te;l.rotation.y=g.bearing,l.updateWorldMatrix(!0,!0);let y={...Y,view:g};return y.gripL&&(y.L=Wo(l,u,y.gripL)),y.gripR&&(y.R=Wo(l,u,y.gripR)),Ce=he,pe=g,ce(y)}function ie(u={}){return Y=u,he++,u.camera?B(u.camera):ce(t==="screen"?u:{...u,view:pe??void 0})}function we(u={}){return Y={...u,screenLocked:!0},he++,pe=null,ce(Y)}function me(u,g={}){return Y={...g,cameraMode:!0},he++,B(u)}m.onBeforeRender=(u,g,y)=>B(y),l.userData.prepareInk=B;let Te={root:l,canvas:h,plane:m,pose:ie,poseScreen:we,poseFromCamera:me,updateView:B,get view(){return pe},hand:u=>w[u==="L"||u===-1?"L":"R"].clone(),dispose(){m.geometry.dispose(),f.dispose(),p.dispose()}};return ie()}var fc=s=>Math.atan2(Math.sin(s),Math.cos(s));function iu(s,e,t){let n=fc(s-t),i=fc(e-t),a=Math.sin(n),o=Math.cos(n);return{bearing:t,body:n,head:i,side:a,front:o,headSide:Math.sin(i),headFront:Math.cos(i),farArm:a>0?"R":"L"}}function pc(s,e,t={}){let n=s.position.clone();e.getWorldPosition(n),s.parent&&s.parent.worldToLocal(n),n.sub(s.position),e.isOrthographicCamera&&(e.getWorldDirection(n).negate(),s.parent&&n.transformDirection(s.parent.matrixWorld.clone().invert()));let i=Math.atan2(n.x,n.z),a=t.bodyYaw??s.userData.bodyYaw??0,o=t.headYaw??a+(t.neckYaw??0);return iu(a,o,i)}function Qo(s,e,t){let n=s.worldToLocal(t.clone()),i=s.position.clone();if(e.isOrthographicCamera)return[n.x,n.y];e.getWorldPosition(i),s.worldToLocal(i);let a=i.z-n.z;if(Math.abs(a)<1e-5)throw RangeError("contact behind projection plane");let o=i.z/a;return[i.x+(n.x-i.x)*o,i.y+(n.y-i.y)*o]}function mc(s,e){let t=Math.asin(Math.max(-1,Math.min(1,s)))-e,n=Math.cos(t)<0;return{back:n,u:Math.sin(t)*(n?-1:1)}}var ke="#2b1c28",gc="#453441";var vc="#efba52",mn="#fffdfb",{sin:et,cos:tn,abs:vi,min:ru,max:Jn,sqrt:au,PI:Gr}=Math,Ct=(s,e=0,t=1)=>Jn(e,ru(t,s)),Dt=(s,e,t)=>s+(e-s)*t,nn=s=>Ct(s)**2*(3-2*Ct(s)),qa={neutral:[.69,0,0,0,0,0,29,7],calm:[.38,1,1,0,.24,0,28,5],angry:[.68,-9,21,0,-.23,1,65,68],effort:[.47,-8,18,0,-.1,.94,60,30],smug:[.55,5,4,0,.25,0,31,5],smile:[.78,4,0,0,.62,0,49,6],grin:[1,9,1,1,1,1,89,35],shock:[1,20,-7,1,-.28,0,32,55],worried:[.96,12,-16,0,-.47,0,40,13],sad:[.46,4,-18,0,-.63,0,40,7],confused:[.61,8,-2,0,-.12,0,27,9],laugh:[-.92,12,2,0,1,0,76,62],joy:[-1,8,1,0,.9,0,54,10],sip:[.03,1,-2,0,.06,0,19,17],chew:[-.83,4,-2,0,.12,0,27,6],grouch:[.52,-10,11,0,-.17,0,19,5],shut:[.01,-4,19,0,-.31,0,26,6],gap:[1,8,-2,0,1,1,86,33],sly:[.54,1,4,0,1,1,87,29]};function xc(s,e="player",{space:t="world",resolution:n=1024}={}){let i=e==="engineer",a=e==="boss",o=e==="tycoon",c=e==="worker",l=new s.Group;l.name="hat/"+e;let h=inkElement("canvas"),r=h.getContext("2d"),d=h.width=h.height=n,p=new s.CanvasTexture(h);p.colorSpace=s.SRGBColorSpace,p.generateMipmaps=!1,p.minFilter=s.LinearFilter;let f=new s.MeshBasicMaterial({map:p,side:s.DoubleSide,transparent:!0,alphaTest:.07,toneMapped:!1});f.forceSinglePass=!0;let m=new s.Mesh(new s.PlaneGeometry(2.4,2.4),f);m.position.y=.9,m.castShadow=!0,m.userData.ink=!0,l.add(m);let w={L:new s.Vector3,R:new s.Vector3};function T(u,g,y=1){u&&(r.fillStyle=u,r.fill()),g&&y&&(r.lineWidth=y,r.strokeStyle=g,r.stroke())}function _(u,g,y,L,P,C,A,j=0){r.beginPath(),r.ellipse(u,g,Jn(.01,y),Jn(.01,L),j,0,2*Gr),T(P,C,A)}function b(u,g,y,L=ke,P,C){_(u,g,y,y,L,P,C)}function v(u,g,y,L){let P=new Path2D(u);return g&&(r.fillStyle=g,r.fill(P)),y&&L&&(r.strokeStyle=y,r.lineWidth=L,r.stroke(P)),P}function x(u,g,y,L,P,C=ke){r.beginPath(),r.moveTo(u,g),r.lineTo(y,L),T(null,C,P)}function R(u,g,y,L,...P){let C=r.createLinearGradient(u,g,y,L);return P.forEach((A,j)=>C.addColorStop(j/(P.length-1),A)),C}function V(u,g,y=10){b(u,g,y,vc,ke,4),b(u-2,g-2,y*.46,"#fff2bc")}function N(u,g,y=0){r.save(),r.translate(u,g),r.rotate(y)}function S(){r.restore()}let E={player:"#d1e6d9",artist:"#243870",hero:"#135366",mage:"#21636c",trainer:"#16797f",merchant:"#974a39",boyL:"#fff3c8",boyR:"#3172c7",holt:"#302938",wife:"#652850",digger:"#53647d",sleeper:"#fdf2d5",doc:"#83c8dd",example:"#b7d1d6",man:"#bc3c33",woman:"#35745a",extra:"#337663",gold:"#bf7624",boy:"#76568b"},X=["wife","woman","gold"].includes(e);function W(u,g,y){if(g.uniform){let L=g.uniform==="cook"?"#9c362a":"#135149";v("M-150 -555L-84 -392L-8 -477L91 -383L163 -552","#fff1cc",ke,9);for(let P of[-1,1])x(P*117,-538,P*90,-368,33,ke),x(P*117,-538,P*90,-368,22,L);if(v("M-118 -399H118Q136 -295 236 -288V18H-240V-288Q-135 -288 -118 -399",R(-220,-310,216,-307,"#0e2429",L,L,"#101d23"),ke,9),V(-91,-370,12),V(91,-370,12),v("M-111 -154Q-40 -134 99 -157L89 -55Q0 -38 -98 -50Z",L,ke,6),!y){for(let P=0;P<20;P++)b(-94+P*9.5,-136+tn(P*.3)*3,1.8,"#edbb8f");_(0,-271,67,61,"#ffe7a0",ke,7),v("M-47 -278Q-37 -335 33 -302L45 -278Z","#ed8b2e",ke,4),x(-42,-263,45,-263,14,"#5a2418"),x(-37,-247,37,-247,14,"#e88d2b"),b(-13,-298,4,mn),b(19,-289,4,mn)}return}if(e==="hero"||e==="mage"||e==="trainer"){let L=e==="trainer"?"#ffb438":"#e54832",P=e==="trainer"?"#ffdf64":"#ffb13f";v("M-196 -546L0 -528L191 -556L193 -479Q46 -357 -35 -401Q-143 -419 -196 -501Z",L,ke,12),v("M-152 -491Q0 -389 163 -486",null,P,9),y||(v("M-22 -400L-101 -238L-52 -245L-24 -218L10 -401Z M15 -400L45 -296L111 -314L55 -422Z",L,ke,9),v("M-147 -424L36 -326L164 -442L175 -388L38 -273L-155 -359Z","#714126",ke,7),b(39,-305,28,"#ffb849",ke,7),b(40,-305,14,"#24c7aa")),v("M-195 -158Q12 -104 199 -158L199 -96Q0 -60 -197 -98Z","#523241",ke,11),y||v("M-41 -141H41V-77H-41Z","#f0b354",ke,8);return}if(["boyL","boyR"].includes(e)){x(-183,-70,183,-70,19,"#10193c40"),y||(v("M-115 -560Q0 -382 115 -560",null,e==="boyL"?"#235055":"#f3bb57",25),v("M24 -352L121 -352L121 -274Q76 -249 24 -274Z",e==="boyR"?"#185490":"#e7a848",ke,6),x(26,-339,118,-339,9,mn));return}if(["player","artist"].includes(e)&&!y){let L=e==="player",P=L?"#b2d8d0":"#485f95";v("M-153 -537L-95 -555L0 -482L97 -558L149 -530L87 -405L1 -469L-86 -407Z",P,ke,9),x(0,-473,0,0,5,"#30192773");for(let C=0;C<5;C++)b(7,-403+C*83,10,L?"#f5edd6":"#bacbd3",ke,4);v("M45 -346L152 -346L145 -237L91 -218L44 -240Z",P,ke,6),x(44,-318,147,-318,4,ke),x(100,-259,123,-259,4,"#fff5d080"),L||(x(66,-355,66,-406,13,"#eda748"),x(82,-354,82,-392,15,"#eb695b"));return}if(["digger","sleeper","doc","example"].includes(e))for(let L=-6;L<=6;L++)x(L*34,-609,L*34,-12,9,e==="sleeper"?"#ca916c85":"#eaf6ff76"),x(L*34+8,-609,L*34+8,-12,3,"#20133455");if(y){v("M-196 -525Q0 -445 196 -525",null,"#27172888",8),x(0,-498,0,0,4,"#29132a54");return}if(e==="holt")v("M-113 -583L0 -147L118 -583Z","#fbf7da",ke,11),v("M-139 -581L-155 -442L-103 -424L-133 -392L0 -116L-74 -564Z M138 -581L153 -442L100 -422L122 -391L0 -116L78 -564Z","#47434d",ke,8),v("M-80 -483L-5 -445L78 -483L75 -399L0 -434L-81 -398Z",ke),b(0,-440,13,"#c79855",ke,5),v("M77 -318l27 -19l15 13l16 -7v14Z","#dfd1c6");else if(e==="wife"){v("M-160 -498Q0 -324 160 -498 M-158 -481Q0 -311 158 -481",null,"#db9d6d",8),_(0,-416,35,42,"#edc276",ke,5),_(0,-416,20,28,"#287772",ke,5),b(-8,-427,8,mn);for(let L=0;L<4;L++)V(0,-329+L*69,10);v("M-183 -101Q0 -65 183 -101L168 -43Q0 -12 -168 -43Z","#411433",ke,7)}else{v("M-143 -575Q-138 -455 -22 -429L0 -488L30 -425Q131 -454 147 -578L92 -599L0 -522L-109 -598Z",e==="digger"?"#8f714c":"#f1e1cc",ke,6),x(0,-466,0,-12,6,"#180d243f");for(let L=0;L<5;L++)V(0,-385+L*75,9);(e==="doc"||e==="digger"||e==="man")&&(v("M46 -331L146 -331L136 -224L95 -209L50 -224Z",e==="man"?"#9a2c2d":"#41638255",ke,5),x(46,-307,142,-307,6,"#fffada")),e==="woman"&&(v("M-167 -455L79 -39L164 -82L-126 -516Z","#354757",ke,8),x(-152,-460,90,-70,5,"#b4cec7"))}}function ae(u,g,y,L,P){let C=-g-52-(typeof y.walk=="number"?17*tn(2*y.walk):0);N(u,g);let A=P,j=+!!y.seated,U=P*j*76+L*27+(typeof y.walk=="number"?45*et(y.walk):0),Q=e==="woman"?"#d5817c":e==="gold"?"#d79335":"#692850",ve=new Path2D("M-138 -154Q-195 -28 "+(U-228)+" "+(C-16)+"Q"+U+" "+(C+23)+" "+(U+227)+" "+(C-16)+"Q215 -65 144 -155Z");r.fillStyle=R(-224,70,230,30,"#361635",Q,Q,"#512447"),r.fill(ve),r.lineWidth=21,r.strokeStyle=ke,r.stroke(ve),r.save(),r.clip(ve);for(let q=-3;q<=3;q++)r.beginPath(),r.moveTo(q*34,-111),r.quadraticCurveTo(q*47+U*.45,C*.52,U+q*61,C),T(null,q%2?"#ffffff19":"#230d2b37",14);r.beginPath(),r.moveTo(U-240,C-54),r.quadraticCurveTo(U,C-12,U+246,C-54),T(null,"#f3c586a9",10),S(),S()}function H(u,g,y,L,P){if(u.uniform==="cook"){N(14*y,-201,-.025+.027*et(g*4.5));let C=R(-255,-172,217,0,"#e0cacc","#fffefa","#fffff8","#baa6ae");v("M-178 36L-191 -64C-346 -84 -290 -249 -145 -214C-123 -324 78 -327 113 -220C271 -261 325 -94 188 -53L173 26Z",C,ke,17);for(let A of[-1,1])v("M"+A*102+" -68q"+A*4+" -44 "+A*26+" -78",null,"#b9a2aa",9);v("M-190 -47Q-42 -74 189 -52L182 13Q0 -11 -189 19Z",C,ke,11),S();return}if(u.uniform==="chef"){N(0,-157+(u.capLift||0),.026*et(4*g)+(u.hatTilt||0));let C=v("M-301 47Q-367 -73 -242 -108C-220 -196 -110 -159 -72 -195Q53 -234 138 -172Q309 -166 314 35Q214 -12 89 6Q-135 35 -301 47Z",R(-235,-146,176,35,"#9b9099","#f0f3e59d","#ccb6aa7c","#6c646e8a"),ke,13);r.save(),r.clip(C);for(let A=-9;A<=9;A++)for(let j of[-1,1])x(54*A,81,54*A+j*244,-240,4,"#fff6dcc5");S(),v("M-300 34Q-56 2 88 -6Q227 -24 311 23L312 51Q228 8 80 22Q-68 30 -302 63Z","#e7e2cf",ke,9),S();return}if(e==="sleeper"||e==="extra"){let C=Ct(u.capDrop||0);N(0,-194+C*214,.015+.045*et(g*4.5)+C*.074+(u.hatTilt||0));let A=e==="extra"?"#27774a":"#b5293e",j=v("M-295 -11C-242 -272 97 -263 219 -147C301 -95 321 -5 389 46L346 96L217 12Z",A,ke,18);r.save(),r.clip(j);for(let Q=-5;Q<=6;Q++)N(Q*69,0,-.17+Q*.046),v("M-18 83L-16 -268L17 -268L20 83Z","#ffe3bd"),S();S();let U=et(g*5.7)*11+C*12;x(369,64,376+U,110,16,ke),b(376+U,119,51,A,ke,13),b(361+U,103,10,"#ffc896"),v("M-299 -66Q0 -88 295 -57L306 53Q-20 23 -313 54Z",R(-310,0,302,0,"#c79282","#fff4d8","#fff3cc","#c18871"),ke,15);for(let Q=-9;Q<=9;Q++)x(31*Q,-43,31*Q,12,4,"#7c3d3833");S()}else if(e==="digger")N(0,-236,(u.hatTilt||0)-.044),_(0,51,426,55,"#8e542c",ke,22),v("M-225 30Q-204 -187 -162 -191Q10 -216 181 -184Q204 -166 225 33Z",R(-215,0,206,0,"#71351d","#bd7c3b","#925630","#502c20"),ke,16),v("M-219 -36Q30 1 217 -33L225 27Q0 68 -227 26Z","#412636",ke,10),V(128,5,21),S();else if(e==="doc"){N(85*y,-179,.02+.09*et(g*5));for(let C of[-1,1])_(C*79,0,66,59,"#aed8ff3b",ke,12),x(C*79-27,-9,C*79-5,-38,9,mn);x(-14,0,14,0,12),S()}else if(e==="woman"||e==="gold")for(let C=-6;C<=6;C++){let A=C*.19;_(et(A)*273,-tn(A)*260,40,34,"#724434",ke,8,A),x(et(A)*273-11,-tn(A)*260-15,et(A)*273+4,-tn(A)*260-9,5,"#e7bd797e")}e==="wife"&&u.band>0&&u.band<1&&(r.save(),r.beginPath(),r.ellipse(0,2,306,277,0,0,2*Gr),r.clip(),N(0,-420+840*u.band,.116),r.globalCompositeOperation="screen",r.fillStyle=R(0,-76,0,76,"#b4d2ff00","#d0e1ff72","#d0ebff87","#a0c6ff00"),r.fillRect(-390,-77,780,155),S(),S())}let Se=new Map;function Re(u,g,y){let L=JSON.stringify([u,g.color,g.labour,g.plaid,g.braces]);if(!Se.has(L)){let U=r,Q=[!1,!0].map(ve=>{let q=inkElement("canvas");return q.width=u*2,q.height=666,r=q.getContext("2d"),r.translate(u,624),r.lineJoin="round",r.lineCap="round",ye(u,0,g,ve,!0),r=U,q});Se.set(L,Q)}let P=Se.get(L),C=g.color||E[e]||"#615478",A=new Path2D(`M${-u+65} -594Q0 -654 ${u-65} -594C${u+6} -545 ${u+91} -14 ${u-53} 0Q0 20 ${53-u} 0C${-u-91} -14 ${-u-6} -545 ${65-u} -594Z`);r.save(),r.clip(A),r.fillStyle=C,r.fillRect(-u-12,-640,u*2+24,693);for(let U=-u;U<u;U+=2){let{back:Q,u:ve}=mc((U+1)/u,y.body),q=P[+Q];r.drawImage(q,Ct((1+ve)*u-1,0,2*u-2),0,2,666,U-1,-624,4.1,666)}let j=Math.abs(y.side);if(j>.12){r.globalAlpha=nn((j-.12)*2)*.74;let U=-Math.sign(y.side)*y.front*u;v(`M${U*.65} -565 Q${U*1.12} -306 ${U*.93} -46`,null,"#2413268a",6),v(`M${U*.65+6} -565 Q${U*1.12+7} -306 ${U*.93+6} -46`,null,"#fff6ca68",3),r.globalAlpha=1}r.fillStyle=R(-u,-305,u,-305,"#1d0e262b","#fff5dc27","#ffffff09","#1e0f2219","#1a0b294d"),r.fillRect(-u-15,-630,2*u+30,680),v(`M${30-u} -468Q${-u-3} -370 ${-u+10} -179`,null,"#fff2c482",7),r.restore(),r.lineWidth=28,r.strokeStyle=ke,r.stroke(A)}function ye(u,g,y,L,P=!1){if(y.view&&!P)return Re(u,y,y.view);let C=y.color||E[e]||"#615478";if(P)r.save(),r.fillStyle=C,r.fillRect(-u,-624,2*u,666);else{let A=v(`M${-u+65} -594Q0 -654 ${u-65} -594C${u+6} -545 ${u+91} -14 ${u-53} 0Q0 20 ${53-u} 0C${-u-91} -14 ${-u-6} -545 ${65-u} -594Z`,C,ke,29);r.save(),r.clip(A)}r.fillStyle=R(-u,-280,u,-280,"#ffffff09","#ffffff2a","#ffffff05","#1604141d","#150a193e"),r.fillRect(-u-60,-620,u*2+120,700);for(let A=0;A<116;A++)b(-u+A*79.65%(2*u),-570+A*A*31.7%560,3+A%3,A%3?"#1e092114":"#ffffff21");P||v(`M${30-u} -468Q${-u-3} -370 ${-u+10} -179`,null,"#fff2c482",7),N(g*u*.61,0),W(u,y,L),S(),S()}function Fe(u,g,y,L,P){let C=u.emotion||"neutral",A=u.from||"neutral",j=(qa[C]||qa.neutral).map((G,O)=>Dt((qa[A]||qa.neutral)[O],G,Ct(u.faceMix??1))),[U,Q,ve,q,Ue,M,te,re]=j,Z=Ct(u.voice||0),se=Ct(u.look??y,-1,1),J=(g+({player:.42,artist:1.04,hero:.61,mage:.55,boyL:.38,boyR:1.19,trainer:2.08,merchant:1.91,holt:.86,wife:.19,doc:.63,digger:1.55,woman:1.3,man:.45,extra:1.22}[e]||0))%3.14,ge=Ct(u.blink??Jn(nn(1-vi(J-.21)/.095),nn(1-vi(J-2.03)/.079))),de=u.hair||{player:"#2f303d",artist:"#242237",hero:"#753521",mage:"#753521",boyL:"#642f22",boyR:"#313043",trainer:"#66352b",merchant:"#703f23",holt:"#d76a25",doc:"#2a2330",wife:"#271e31",woman:"#693729",digger:"#c59259",extra:"#935834"}[e]||"#342630";e==="wife"&&(N(-129*y,-259,-.12),_(0,0,124,104,R(-108,-92,86,75,"#56405b","#22152c","#322038"),ke,19),v("M-87 -32Q-50 -86 43 -58 M-82 -9 Q22 -58 92 -8",null,"#cea5b34f",8),x(-144,57,139,-51,12,"#ffc056"),V(145,-55,23),S());let _e=Ct(u.cheek||0);function ee(G,O,z,F){r.beginPath();for(let K=0;K<120;K++){let Me=(K/60-1)*Gr,be=_e*Math.exp(-((Me-.539)**2)/.171);r.lineTo((O+76*be)*tn(Me),G+(z+53*be)*et(Me))}r.closePath(),T(F)}ee(8,316,291,ke);let ze=r.createRadialGradient(-32,-56,147,0,1,297);ze.addColorStop(0,mn),ze.addColorStop(.64,"#fcf9f8"),ze.addColorStop(1,"#d7cdd7");let ne=u.view,D=ne?ne.headSide:y,k=ne?Math.abs(D):0;if(ee(-2,299,267,L?de:ze),r.save(),r.clip(),L)for(let G=-6;G<=6;G++)v(`M${35*G} -127q${13*G} 91 ${9*G} 177`,null,"#17081938",7);else{if(u.blush>0){let G=290-620*Ct(u.blush),O=(z,F)=>{r.beginPath(),r.moveTo(-320,305);for(let K=-320;K<=330;K+=13)r.lineTo(K,G+z+9*et(15*g+.025*K)+6*et(.047*K-g*9));r.lineTo(330,305),T(F)};if(O(-8,"#ce96ed"),O(3,R(-235,-223,180,224,"#ad5ce2","#a145cb","#682079")),u.blush<.9)for(let z=0;z<7;z++){let F=et(100*z)*237,K=G+17+(z*33+1700-g*94)%210;b(F,K,5+z%3,"#e1a3ff3a","#f7ccfeab",3)}}{N(y*89,0);let G=v(e==="artist"?"M-350 75L-218 -72L-202 -38Q-158 -46 -64 -123L-104 -67L96 -145Q124 -103 223 -71L194 -112L347 -22L345 -322L-345 -345Z":e==="boyR"?"M-380 80L-248 -105L-152 -98L-87 -159L14 -96L76 -152L154 -84L195 -106L337 7L367 -329L-362 -348Z":e==="player"?"M-328 9L-263 -83Q-154 -74 -64 -149L-85 -113L-3 -148L87 -120L59 -166Q122 -80 261 -84L337 7L359 -344L-366 -344Z":"M-365 12C-269 21 -193 -65 -121 -107Q-44 -139 -33 -198Q76 -129 156 -120Q282 -115 297 -18L424 -55L350 -352L-373 -329Z",de,ke,11);r.save(),r.clip(G);for(let O=0;O<5;O++)r.beginPath(),r.moveTo(-265,-51-O*29),r.quadraticCurveTo(-40,-117-O*48,-32,-234-O*18),r.quadraticCurveTo(53,-176-O*23,303,-78-O*40),T(null,O%2?"#1e163b3f":"#fff3d545",O===2?14:7);S(),S()}if(ne){let G=nn((Math.abs(ne.head)-.25)/2.35);if(G>.001){N(0,0),r.scale(Math.sign(ne.head)||1,1);let O=-323+G*648;v(`M-325 -280L${O+39} -280 Q${O+14} -135 ${O-5} -80 C${O-26} -22 ${O-4} 36 ${O-62} 62 Q${O-94} 75 ${O-107} 262L-328 294Z`,de,ke,8),v(`M${O-58} -142L${O-84} -82 M${O-42} -134L${O-66} -70`,null,"#faca944f",6),S()}}}if(S(),!L&&_e>.015&&(r.save(),r.globalAlpha=_e,N(167+27*_e,105),_(32,16,57,38,"#ec937f51"),v("M-29 -22Q-3 -11 -19 20",null,"#86565a",7),x(13,1,6,16,4,"#e48665"),x(32,1,25,16,4,"#e48665"),S(),S()),!L){let G=ne?nn((Math.abs(ne.head)-.54)/1.31):0,O=ne?(126+64*G)*D:103*y,z=vi(y)*8;if(N(O,z),ne&&(r.scale(1-.48*G,1),r.globalAlpha=nn((2.26-Math.abs(ne.head))/.52)),u.whiskers&&v("M-274 62Q-48 233 243 86Q302 66 284 162Q261 347 42 407Q19 408 -28 390Q-203 371 -272 201Q-302 126 -274 62Z",R(-174,153,129,350,"#fcf3de","#c7bfb8","#dedad5"),ke,12),u.whiskers)for(let F=0;F<18;F++){let K=et(F*13.142)*187;v(`M${K} ${170+F*49%87}l${et(F)*33+13} 57`,null,"#4c35332d",3)}for(let F of[-1,1]){let K=F*85,Me=-31,be=Ct(F<0?u.blinkL??ge:u.blinkR??ge),Ie=(1-be)*Ct(U);if(N(K,Me),ne&&F*ne.headSide>0){let fe=nn((Math.abs(ne.head)-1.075)/.458);r.scale(1-.85*fe,1),r.globalAlpha*=1-fe}let xe=Dt(27,54,q),le=Dt(40,54,q)*Ie,Ae=Jn(-U,be*.21);if(le>2&&(_(se*8,0,xe,le,ke),q>.06&&(_(se*8,0,xe*q*.768,le*q*.78,mn),_(se*23,-1+(u.down||0)*16*Ie,14*q,16*Ie*q,ke))),q<.98){let fe=-29*Ie*(1-q);r.beginPath(),r.moveTo(-47,fe+14*Ae),r.quadraticCurveTo(-3,fe-59*Ae-6,48,fe+14*Ae),r.lineTo(47,fe+14*Ae+7),r.quadraticCurveTo(-2,fe-59*Ae+11,-47,fe+14*Ae+7),T(ke,ke,5*(1-q))}q>.92&&be>.6&&x(-41,0,41,0,15*nn((be-.6)/.4));let Pe=(u.brow||0)*F*29+(C==="confused"||C==="smug"?F*12:0);r.translate(-F*10,-72-Q+Pe-6*Z+3*et(g*4+F)-4*Ie),r.rotate(-F*ve*.022),v("M-55 3Q-13 -23 20 -13Q42 -8 52 3L51 13L-52 10Z",ke,ke,3),S()}if(u.glasses||e==="player"){for(let F of[-1,1])_(F*85,-33,81,75,"#bed6ed21",ke,14),x(F*85-53,-60,F*85-31,-81,7,mn);x(-7,-41,7,-41,9)}if(N(7*se-(u.cheek||0)*31,(e==="holt"||e==="man"?129:80)+Z*8+(u.eat||0)*16),u.pursed)N(0,-1),r.rotate(.05),v("M-30 -3Q0 3 26 -6",null,ke,11),S();else{let F=te+Z*(11+7*et(g*22)),K=re+Z*(47+9*et(g*18)),Me=Ue*38,be=-K*.5,Ie=K*.5;r.beginPath(),r.moveTo(-F,-Me);let xe=M*nn((.5-Ue)*3)*(1-Z*.7),le=Dt(.93,1.04,xe),Ae=Dt(.85,1.05,xe);if(r.bezierCurveTo(-F*le,be-7-Me*.08,F*le,be-7-Me*.08,F,-Me),r.bezierCurveTo(F*Ae,Ie+8+Ue*21,-F*Ae,Ie+8+Ue*21,-F,-Me),r.closePath(),T(ke,ke,6),r.save(),r.clip(),K>28&&_(6,Ie+11,F*.64,K*.29,"#c95962"),M>.16||Z>.54){let Pe=Ue>.35,fe=M*K*.76*(1-Z*.78)+Z*11;r.globalAlpha=Jn(nn(M*2),nn((Z-.54)/.38)),r.fillStyle=mn,r.beginPath(),r.moveTo(-F*.81,be+3-Me*.34),r.quadraticCurveTo(0,be+3+Me*.54,F*.81,be+3-Me*.34),r.lineTo(F*.77,be+fe-Me*.4),r.quadraticCurveTo(0,be+fe+Me*.91,-F*.77,be+fe-Me*.4),r.fill();for(let $=-1;$<2;$++)x($*F*.42,-78,$*F*.41,85,6);!Pe&&Z<.3&&x(-F,1,F,1,6)}S()}if(u.beard&&(v("M-94 -4Q-35 -20 -10 -54Q7 -65 30 -47Q68 -17 93 -14Q63 -3 39 -24Q0 -58 -16 -34Q-57 2 -94 -4Z",ke),v("M-37 34L-17 20L0 25L22 20L34 36L2 52Z",de,ke,5)),S(),S(),e==="man"||e==="holt"){N(O,50+Z*3+(u.eat||0)*9),ne&&r.scale(1-.48*G,1);for(let F of[-1,1])N(0,0),r.scale(F,1),v("M0 5C29 -14 48 52 89 17C128 -18 98 -35 93 -27C103 -7 67 -12 54 -20Q9 -43 0 -7Z",e==="holt"?"#d96a22":"#271927",ke,9),S();S()}e==="digger"&&(x(O-22,86,O-238,59+12*et(g*4.1),11,"#dd9b39"),_(O-241,58+12*et(g*4.1),34,11,"#f2c35d",ke,4,-.17))}if(H(u,g,y,L,de),u.sweat>0){let G=y<0?1:-1;for(let O=0;O<2;O++){let z=(g*1.25+O*.46)%1;N(G*(267+31*et(z*Gr)),z*235-178);let F=Ct(u.sweat)*(.6+.58*et(z*Gr));r.scale(F,F),v("M0 -46Q-47 8 -25 28Q0 51 24 24Q43 1 0 -46Z","#87c9e6","#4c5169",7),x(-15,8,-14,14,7,mn),S()}}if(u.steam>0)for(let G of[-1,1])for(let O=0;O<3;O++){let z=(g*1.83+O/3+.09*G)%1;N(G*(250+104*et(z*2.35)),-131-304*z);let F=Ct(u.steam)*(.46+.89*z);r.scale(F,F),r.globalAlpha=nn(z*12)*nn((1-z)*3),v("M-68 26C-116 5 -86 -49 -53 -46Q-17 -96 39 -51C95 -62 132 23 62 32Q39 65 -9 36Q-47 53 -68 26Z",R(0,-53,0,46,mn,mn,"#d7d1ec"),"#716279",6),S()}}function ce(u={}){let g=u.view,y=u.t||0,L=g?Math.abs(g.head)>2.68:vi(u.turn||0)>=1.9,P=g?g.side:L?0:Ct(u.turn||0,-1,1),C=u.hatType||(i?"news":a?"bowler":c?"worker":"top");r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,d,d),r.setTransform(d/2400,0,0,d/2400,d*.5,d*.875),r.lineCap=r.lineJoin="round";let A=typeof u.walk=="number",j=A?u.walk:0,U=+!!u.seated,Q=u.lean||0,ve=u.tilt||0,q=e==="man"?211:X?165:176,Ue=A?12*et(j):0,M=-591+(A?21*tn(j*2):0)-U*27+(u.crouch||0)*300,te=3*et(y*4.79+q)-3,re=(D,k)=>[Ue+D*tn(Q)-k*et(Q),M+D*et(Q)+k*tn(Q)],Z=u.legDir??(g?g.side:P<0?-1:1),se=[];for(let D of[-1,1]){let k=D<0?"L":"R",G=u[k],[O,z]=re((D*.78*(g?g.front:1)+P*(g?.08:.35))*q,-447+te),F=G?1e3*G[0]:O+(g?34*P:0)+D*(g?g.front:1)*(42+6*et(3*y+D))-(A?154*D*et(j-.31):0),K=G?-1e3*G[1]:-622-(A?73*et(j)**2:0)-U*142+5*tn(3*y+D);w[k].set(F*.001,-K*.001,.012);let Me=F-O,be=K-z,Ie=Math.hypot(Me,be),xe=au(Jn(0,234**2-.25*Ie*Ie))+14,le=Math.atan2(vi(Me)+22,vi(be)+37),Ae=(O+F)/2+D*(g?g.front:1)*xe*tn(le*.73)-(g?P*58:0),Pe=(z+K)/2+xe*et(le*.73),fe=D*P>.1||!g&&L?gc:ke;se.push(()=>{if(u["noArm"+k])return;r.beginPath(),r.moveTo(O,z),r.quadraticCurveTo(Dt(O,Ae,.47)+D*9,Dt(z,Pe,.47),Dt(Ae,O,.22),Dt(Pe,z,.22)),r.quadraticCurveTo(Ae,Pe,Dt(Ae,F,.24),Dt(Pe,K,.24)),r.lineTo(F,K),T(null,fe,28),(e==="player"||e==="artist")&&(x(O,z,Dt(O,Ae,.71),Dt(z,Pe,.71),55,ke),x(O,z,Dt(O,Ae,.71),Dt(z,Pe,.71),39,e==="artist"?"#364976":"#c7e1d6")),b(F,K,38,fe);let $=Ct(u["finger"+k]||0,0,2);if($>0){N(F,K,u["fingerAngle"+k]||0);let Ee=Ct($),oe=Ct($-1);x(0,0,-32*oe,-126*Ee,28,fe),oe&&x(0,-4,61*oe,-12-103*oe,28,fe),S()}})}function J(D){let k=D*et(j),G=A?Jn(0,D*tn(j)):0,O=u.feet?.[D>0?1:0],z=Ue+74*D*(g?g.front+.49*g.side*g.side:1),F=M-47,K=O?O[0]*1e3:D*(U?70:96)*(g?g.front+.83*g.side*g.side:1)+(A?183*k:0)+(U?80*Z:0),Me=O?-O[1]*1e3-16:-16-G*102-U*(46+19*tn(y*4+D)),be=U?u.feet?114:178:56+106*G+Jn(0,(560-(Me-F))*.36),Ie=Dt(z,K,.49)+Z*be,xe=Dt(F,Me,U?.31:.49);r.beginPath(),r.moveTo(z,F),r.bezierCurveTo(z+Z*be*.43,F+96,Ie,xe-93,Ie,xe),r.bezierCurveTo(Ie,xe+92,K,Me-93,K,Me),r.lineTo(K+Z*(U?48:51),Me+G*21+U*22),T(null,D*P>.1?gc:ke,27)}let ge=P<0?-1:1;if(e==="hero"||e==="mage"){N(Ue,M,Q);let D=-(P||.23)*93+43*et(y*4.25+(A?j:0));v(`M-156 -531 Q-184 -222 ${D-229} 161Q${D-105} 137 ${D} 187Q${D+129} 169 ${D+236} 155Q168 -173 155 -526Z`,"#a33128",ke,16),v(`M${D-208} 129Q${D-137} 99 ${D} 154L${D+205} 132`,null,"#f59643",11),S()}X&&ae(Ue,M,u,P,P<0?-1:1),!U&&!X&&!u.noLegs&&(J(-ge),J(ge));let de=P>0?1:0,_e=g?vi(P)>.32||g.front<0:L||vi(P)>.47&&!u[de?"R":"L"],ee=g?g.front<-.72:L;_e&&se[de](),ee&&se[1-de](),N(Ue,M,Q),ye(q,P,u,L),S(),U&&!X&&!u.noLegs&&(J(-ge),J(ge));let[ze,ne]=re(0,-829+te);return N(ze,ne,ve+Q*.68+(A?.027*et(j-.49):.007*et(y*3.1))),Fe(u,y,g?g.headSide:P,L,C),S(),(e==="hero"||e==="mage")&&L&&(N(Ue,M,Q),v("M-161 -517L-128 -457L-94 -474Q-68 -318 -172 70Q0 24 174 72Q110 -242 104 -477L170 -501Z","#c64032",ke,10),v("M-148 45Q0 -4 157 45",null,vc,10),S()),_e||se[de](),ee||se[1-de](),p.needsUpdate=!0,Te}let Y={},he=0,Ce=-1,pe=null;function B(u){if(t==="screen"&&!Y.cameraMode||Y.screenLocked)return Te;let g=pc(l,u,Y);if(pe&&Ce===he&&Math.abs(g.bearing-pe.bearing)<1e-8)return Te;l.rotation.y=g.bearing,l.updateWorldMatrix(!0,!0);let y={...Y,view:g};return y.gripL&&(y.L=Qo(l,u,y.gripL)),y.gripR&&(y.R=Qo(l,u,y.gripR)),Ce=he,pe=g,ce(y)}function ie(u={}){return Y=u,he++,u.camera?B(u.camera):ce(t==="screen"?u:{...u,view:pe??void 0})}function we(u={}){return Y={...u,screenLocked:!0},he++,pe=null,ce(Y)}function me(u,g={}){return Y={...g,cameraMode:!0},he++,B(u)}m.onBeforeRender=(u,g,y)=>B(y),l.userData.prepareInk=B;let Te={root:l,canvas:h,plane:m,pose:ie,poseScreen:we,poseFromCamera:me,updateView:B,get view(){return pe},hand:u=>w[u==="L"||u===-1?"L":"R"].clone(),dispose(){m.geometry.dispose(),f.dispose(),p.dispose()}};return ie()}var yc=s=>Math.atan2(Math.sin(s),Math.cos(s));function su(s,e,t){let n=yc(s-t),i=yc(e-t),a=Math.sin(n),o=Math.cos(n);return{bearing:t,body:n,head:i,side:a,front:o,headSide:Math.sin(i),headFront:Math.cos(i),farArm:a>0?"R":"L"}}function _c(s,e,t={}){let n=s.position.clone();e.getWorldPosition(n),s.parent&&s.parent.worldToLocal(n),n.sub(s.position),e.isOrthographicCamera&&(e.getWorldDirection(n).negate(),s.parent&&n.transformDirection(s.parent.matrixWorld.clone().invert()));let i=Math.atan2(n.x,n.z),a=t.bodyYaw??s.userData.bodyYaw??0,o=t.headYaw??a+(t.neckYaw??0);return su(a,o,i)}function jo(s,e,t){let n=s.worldToLocal(t.clone()),i=s.position.clone();if(e.isOrthographicCamera)return[n.x,n.y];e.getWorldPosition(i),s.worldToLocal(i);let a=i.z-n.z;if(Math.abs(a)<1e-5)throw RangeError("contact behind projection plane");let o=i.z/a;return[i.x+(n.x-i.x)*o,i.y+(n.y-i.y)*o]}function bc(s,e){let t=Math.asin(Math.max(-1,Math.min(1,s)))-e,n=Math.cos(t)<0;return{back:n,u:Math.sin(t)*(n?-1:1)}}var Ge="#2b1c28",Mc="#453441";var Sc="#efba52",Bn="#fffdfb",{sin:ot,cos:Pn,abs:xi,min:ou,max:Kn,sqrt:lu,PI:$a}=Math,Ot=(s,e=0,t=1)=>Kn(e,ou(t,s)),Nt=(s,e,t)=>s+(e-s)*t,rn=s=>Ot(s)**2*(3-2*Ot(s)),Ya={neutral:[.69,0,0,0,0,0,29,7],calm:[.38,1,1,0,.24,0,28,5],angry:[.68,-9,21,0,-.23,1,65,68],effort:[.47,-8,18,0,-.1,.94,60,30],smug:[.55,5,4,0,.25,0,31,5],smile:[.78,4,0,0,.62,0,49,6],grin:[1,9,1,1,1,1,89,35],shock:[1,20,-7,1,-.28,0,32,55],worried:[.96,12,-16,0,-.47,0,40,13],sad:[.46,4,-18,0,-.63,0,40,7],confused:[.61,8,-2,0,-.12,0,27,9],laugh:[-.92,12,2,0,1,0,76,62],joy:[-1,8,1,0,.9,0,54,10],sip:[.03,1,-2,0,.06,0,19,17],chew:[-.83,4,-2,0,.12,0,27,6],grouch:[.52,-10,11,0,-.17,0,19,5],shut:[.01,-4,19,0,-.31,0,26,6],gap:[1,8,-2,0,1,1,86,33],sly:[.54,1,4,0,1,1,87,29]};function wc(s,e="player",{space:t="world",resolution:n=1024}={}){let i=e==="engineer",a=e==="boss",o=e==="tycoon",c=e==="worker",l=new s.Group;l.name="hat/"+e;let h=inkElement("canvas"),r=h.getContext("2d"),d=h.width=h.height=n,p=new s.CanvasTexture(h);p.colorSpace=s.SRGBColorSpace,p.generateMipmaps=!1,p.minFilter=s.LinearFilter;let f=new s.MeshBasicMaterial({map:p,side:s.DoubleSide,transparent:!0,alphaTest:.07,toneMapped:!1});f.forceSinglePass=!0;let m=new s.Mesh(new s.PlaneGeometry(2.4,2.4),f);m.position.y=.9,m.castShadow=!0,m.userData.ink=!0,l.add(m);let w={L:new s.Vector3,R:new s.Vector3};function T(u,g,y=1){u&&(r.fillStyle=u,r.fill()),g&&y&&(r.lineWidth=y,r.strokeStyle=g,r.stroke())}function _(u,g,y,L,P,C,A,j=0){r.beginPath(),r.ellipse(u,g,Kn(.01,y),Kn(.01,L),j,0,2*$a),T(P,C,A)}function b(u,g,y,L=Ge,P,C){_(u,g,y,y,L,P,C)}function v(u,g,y,L){let P=new Path2D(u);return g&&(r.fillStyle=g,r.fill(P)),y&&L&&(r.strokeStyle=y,r.lineWidth=L,r.stroke(P)),P}function x(u,g,y,L,P,C=Ge){r.beginPath(),r.moveTo(u,g),r.lineTo(y,L),T(null,C,P)}function R(u,g,y,L,...P){let C=r.createLinearGradient(u,g,y,L);return P.forEach((A,j)=>C.addColorStop(j/(P.length-1),A)),C}function V(u,g,y=10){b(u,g,y,Sc,Ge,4),b(u-2,g-2,y*.46,"#fff2bc")}function N(u,g,y=0){r.save(),r.translate(u,g),r.rotate(y)}function S(){r.restore()}let E={player:"#d1e6d9",artist:"#243870",hero:"#135366",mage:"#21636c",trainer:"#16797f",merchant:"#974a39",boyL:"#fff3c8",boyR:"#3172c7",holt:"#302938",wife:"#652850",digger:"#53647d",sleeper:"#fdf2d5",doc:"#83c8dd",example:"#b7d1d6",man:"#bc3c33",woman:"#35745a",extra:"#337663",gold:"#bf7624",boy:"#76568b"},X=["wife","woman","gold"].includes(e);function W(u,g,y){if(e==="hero"||e==="mage"||e==="trainer"){let L=e==="trainer"?"#ffb438":"#e54832",P=e==="trainer"?"#ffdf64":"#ffb13f";v("M-196 -546L0 -528L191 -556L193 -479Q46 -357 -35 -401Q-143 -419 -196 -501Z",L,Ge,12),v("M-152 -491Q0 -389 163 -486",null,P,9),y||(v("M-22 -400L-101 -238L-52 -245L-24 -218L10 -401Z M15 -400L45 -296L111 -314L55 -422Z",L,Ge,9),v("M-147 -424L36 -326L164 -442L175 -388L38 -273L-155 -359Z","#714126",Ge,7),b(39,-305,28,"#ffb849",Ge,7),b(40,-305,14,"#24c7aa")),v("M-195 -158Q12 -104 199 -158L199 -96Q0 -60 -197 -98Z","#523241",Ge,11),y||v("M-41 -141H41V-77H-41Z","#f0b354",Ge,8);return}if(["boyL","boyR"].includes(e)){x(-183,-70,183,-70,19,"#10193c40"),y||(v("M-115 -560Q0 -382 115 -560",null,e==="boyL"?"#235055":"#f3bb57",25),v("M24 -352L121 -352L121 -274Q76 -249 24 -274Z",e==="boyR"?"#185490":"#e7a848",Ge,6),x(26,-339,118,-339,9,Bn));return}if(["player","artist"].includes(e)&&!y){let L=e==="player",P=L?"#b2d8d0":"#485f95";v("M-153 -537L-95 -555L0 -482L97 -558L149 -530L87 -405L1 -469L-86 -407Z",P,Ge,9),x(0,-473,0,0,5,"#30192773");for(let C=0;C<5;C++)b(7,-403+C*83,10,L?"#f5edd6":"#bacbd3",Ge,4);v("M45 -346L152 -346L145 -237L91 -218L44 -240Z",P,Ge,6),x(44,-318,147,-318,4,Ge),x(100,-259,123,-259,4,"#fff5d080"),L||(x(66,-355,66,-406,13,"#eda748"),x(82,-354,82,-392,15,"#eb695b"));return}if(["digger","sleeper","doc","example"].includes(e))for(let L=-6;L<=6;L++)x(L*34,-609,L*34,-12,9,e==="sleeper"?"#ca916c85":"#eaf6ff76"),x(L*34+8,-609,L*34+8,-12,3,"#20133455");if(y){v("M-196 -525Q0 -445 196 -525",null,"#27172888",8),x(0,-498,0,0,4,"#29132a54");return}if(e==="holt")v("M-113 -583L0 -147L118 -583Z","#fbf7da",Ge,11),v("M-139 -581L-155 -442L-103 -424L-133 -392L0 -116L-74 -564Z M138 -581L153 -442L100 -422L122 -391L0 -116L78 -564Z","#47434d",Ge,8),v("M-80 -483L-5 -445L78 -483L75 -399L0 -434L-81 -398Z",Ge),b(0,-440,13,"#c79855",Ge,5),v("M77 -318l27 -19l15 13l16 -7v14Z","#dfd1c6");else if(e==="wife"){v("M-160 -498Q0 -324 160 -498 M-158 -481Q0 -311 158 -481",null,"#db9d6d",8),_(0,-416,35,42,"#edc276",Ge,5),_(0,-416,20,28,"#287772",Ge,5),b(-8,-427,8,Bn);for(let L=0;L<4;L++)V(0,-329+L*69,10);v("M-183 -101Q0 -65 183 -101L168 -43Q0 -12 -168 -43Z","#411433",Ge,7)}else{v("M-143 -575Q-138 -455 -22 -429L0 -488L30 -425Q131 -454 147 -578L92 -599L0 -522L-109 -598Z",e==="digger"?"#8f714c":"#f1e1cc",Ge,6),x(0,-466,0,-12,6,"#180d243f");for(let L=0;L<5;L++)V(0,-385+L*75,9);(e==="doc"||e==="digger"||e==="man")&&(v("M46 -331L146 -331L136 -224L95 -209L50 -224Z",e==="man"?"#9a2c2d":"#41638255",Ge,5),x(46,-307,142,-307,6,"#fffada")),e==="woman"&&(v("M-167 -455L79 -39L164 -82L-126 -516Z","#354757",Ge,8),x(-152,-460,90,-70,5,"#b4cec7"))}}function ae(u,g,y,L,P){let C=-g-52-(typeof y.walk=="number"?17*Pn(2*y.walk):0);N(u,g);let A=P,j=+!!y.seated,U=P*j*76+L*27+(typeof y.walk=="number"?45*ot(y.walk):0),Q=e==="woman"?"#d5817c":e==="gold"?"#d79335":"#692850",ve=new Path2D("M-138 -154Q-195 -28 "+(U-228)+" "+(C-16)+"Q"+U+" "+(C+23)+" "+(U+227)+" "+(C-16)+"Q215 -65 144 -155Z");r.fillStyle=R(-224,70,230,30,"#361635",Q,Q,"#512447"),r.fill(ve),r.lineWidth=21,r.strokeStyle=Ge,r.stroke(ve),r.save(),r.clip(ve);for(let q=-3;q<=3;q++)r.beginPath(),r.moveTo(q*34,-111),r.quadraticCurveTo(q*47+U*.45,C*.52,U+q*61,C),T(null,q%2?"#ffffff19":"#230d2b37",14);r.beginPath(),r.moveTo(U-240,C-54),r.quadraticCurveTo(U,C-12,U+246,C-54),T(null,"#f3c586a9",10),S(),S()}function H(u,g,y,L,P){if(e==="sleeper"||e==="extra"){let C=Ot(u.capDrop||0);N(0,-194+C*214,.015+.045*ot(g*4.5)+C*.074+(u.hatTilt||0));let A=e==="extra"?"#27774a":"#b5293e",j=v("M-295 -11C-242 -272 97 -263 219 -147C301 -95 321 -5 389 46L346 96L217 12Z",A,Ge,18);r.save(),r.clip(j);for(let Q=-5;Q<=6;Q++)N(Q*69,0,-.17+Q*.046),v("M-18 83L-16 -268L17 -268L20 83Z","#ffe3bd"),S();S();let U=ot(g*5.7)*11+C*12;x(369,64,376+U,110,16,Ge),b(376+U,119,51,A,Ge,13),b(361+U,103,10,"#ffc896"),v("M-299 -66Q0 -88 295 -57L306 53Q-20 23 -313 54Z",R(-310,0,302,0,"#c79282","#fff4d8","#fff3cc","#c18871"),Ge,15);for(let Q=-9;Q<=9;Q++)x(31*Q,-43,31*Q,12,4,"#7c3d3833");S()}else if(e==="digger")N(0,-236,(u.hatTilt||0)-.044),_(0,51,426,55,"#8e542c",Ge,22),v("M-225 30Q-204 -187 -162 -191Q10 -216 181 -184Q204 -166 225 33Z",R(-215,0,206,0,"#71351d","#bd7c3b","#925630","#502c20"),Ge,16),v("M-219 -36Q30 1 217 -33L225 27Q0 68 -227 26Z","#412636",Ge,10),V(128,5,21),S();else if(e==="doc"){N(85*y,-179,.02+.09*ot(g*5));for(let C of[-1,1])_(C*79,0,66,59,"#aed8ff3b",Ge,12),x(C*79-27,-9,C*79-5,-38,9,Bn);x(-14,0,14,0,12),S()}else if(e==="woman"||e==="gold")for(let C=-6;C<=6;C++){let A=C*.19;_(ot(A)*273,-Pn(A)*260,40,34,"#724434",Ge,8,A),x(ot(A)*273-11,-Pn(A)*260-15,ot(A)*273+4,-Pn(A)*260-9,5,"#e7bd797e")}e==="wife"&&u.band>0&&u.band<1&&(r.save(),r.beginPath(),r.ellipse(0,2,306,277,0,0,2*$a),r.clip(),N(0,-420+840*u.band,.116),r.globalCompositeOperation="screen",r.fillStyle=R(0,-76,0,76,"#b4d2ff00","#d0e1ff72","#d0ebff87","#a0c6ff00"),r.fillRect(-390,-77,780,155),S(),S())}let Se=new Map;function Re(u,g,y){let L=JSON.stringify([u,g.color,g.labour,g.plaid,g.braces]);if(!Se.has(L)){let U=r,Q=[!1,!0].map(ve=>{let q=inkElement("canvas");return q.width=u*2,q.height=666,r=q.getContext("2d"),r.translate(u,624),r.lineJoin="round",r.lineCap="round",ye(u,0,g,ve,!0),r=U,q});Se.set(L,Q)}let P=Se.get(L),C=g.color||E[e]||"#615478",A=new Path2D(`M${-u+65} -594Q0 -654 ${u-65} -594C${u+6} -545 ${u+91} -14 ${u-53} 0Q0 20 ${53-u} 0C${-u-91} -14 ${-u-6} -545 ${65-u} -594Z`);r.save(),r.clip(A),r.fillStyle=C,r.fillRect(-u-12,-640,u*2+24,693);for(let U=-u;U<u;U+=2){let{back:Q,u:ve}=bc((U+1)/u,y.body),q=P[+Q];r.drawImage(q,Ot((1+ve)*u-1,0,2*u-2),0,2,666,U-1,-624,4.1,666)}let j=Math.abs(y.side);if(j>.12){r.globalAlpha=rn((j-.12)*2)*.74;let U=-Math.sign(y.side)*y.front*u;v(`M${U*.65} -565 Q${U*1.12} -306 ${U*.93} -46`,null,"#2413268a",6),v(`M${U*.65+6} -565 Q${U*1.12+7} -306 ${U*.93+6} -46`,null,"#fff6ca68",3),r.globalAlpha=1}r.fillStyle=R(-u,-305,u,-305,"#1d0e262b","#fff5dc27","#ffffff09","#1e0f2219","#1a0b294d"),r.fillRect(-u-15,-630,2*u+30,680),v(`M${30-u} -468Q${-u-3} -370 ${-u+10} -179`,null,"#fff2c482",7),r.restore(),r.lineWidth=28,r.strokeStyle=Ge,r.stroke(A)}function ye(u,g,y,L,P=!1){if(y.view&&!P)return Re(u,y,y.view);let C=y.color||E[e]||"#615478";if(P)r.save(),r.fillStyle=C,r.fillRect(-u,-624,2*u,666);else{let A=v(`M${-u+65} -594Q0 -654 ${u-65} -594C${u+6} -545 ${u+91} -14 ${u-53} 0Q0 20 ${53-u} 0C${-u-91} -14 ${-u-6} -545 ${65-u} -594Z`,C,Ge,29);r.save(),r.clip(A)}r.fillStyle=R(-u,-280,u,-280,"#ffffff09","#ffffff2a","#ffffff05","#1604141d","#150a193e"),r.fillRect(-u-60,-620,u*2+120,700);for(let A=0;A<116;A++)b(-u+A*79.65%(2*u),-570+A*A*31.7%560,3+A%3,A%3?"#1e092114":"#ffffff21");P||v(`M${30-u} -468Q${-u-3} -370 ${-u+10} -179`,null,"#fff2c482",7),N(g*u*.61,0),W(u,y,L),S(),S()}function Fe(u,g,y,L,P){let C=u.emotion||"neutral",A=u.from||"neutral",j=(Ya[C]||Ya.neutral).map((D,k)=>Nt((Ya[A]||Ya.neutral)[k],D,Ot(u.faceMix??1))),[U,Q,ve,q,Ue,M,te,re]=j,Z=Ot(u.voice||0),se=Ot(u.look??y,-1,1),J=(g+({player:.42,artist:1.04,hero:.61,mage:.55,boyL:.38,boyR:1.19,trainer:2.08,merchant:1.91,holt:.86,wife:.19,doc:.63,digger:1.55,woman:1.3,man:.45,extra:1.22}[e]||0))%3.14,ge=Ot(u.blink??Kn(rn(1-xi(J-.21)/.095),rn(1-xi(J-2.03)/.079))),de=u.hair||{player:"#2f303d",artist:"#242237",hero:"#753521",mage:"#753521",boyL:"#642f22",boyR:"#313043",trainer:"#66352b",merchant:"#703f23",holt:"#d76a25",doc:"#2a2330",wife:"#271e31",woman:"#693729",digger:"#c59259",extra:"#935834"}[e]||"#342630";e==="wife"&&(N(-129*y,-259,-.12),_(0,0,124,104,R(-108,-92,86,75,"#56405b","#22152c","#322038"),Ge,19),v("M-87 -32Q-50 -86 43 -58 M-82 -9 Q22 -58 92 -8",null,"#cea5b34f",8),x(-144,57,139,-51,12,"#ffc056"),V(145,-55,23),S()),_(0,8,316,291,Ge);let _e=r.createRadialGradient(-32,-56,147,0,1,297);_e.addColorStop(0,Bn),_e.addColorStop(.64,"#fcf9f8"),_e.addColorStop(1,"#d7cdd7");let ee=u.view,ze=ee?ee.headSide:y,ne=ee?Math.abs(ze):0;if(_(0,-2,299,267,L?de:_e),r.save(),r.clip(),L)for(let D=-6;D<=6;D++)v(`M${35*D} -127q${13*D} 91 ${9*D} 177`,null,"#17081938",7);else{if(u.blush>0){let D=290-620*Ot(u.blush),k=(G,O)=>{r.beginPath(),r.moveTo(-320,305);for(let z=-320;z<=330;z+=13)r.lineTo(z,D+G+9*ot(15*g+.025*z)+6*ot(.047*z-g*9));r.lineTo(330,305),T(O)};if(k(-8,"#ce96ed"),k(3,R(-235,-223,180,224,"#ad5ce2","#a145cb","#682079")),u.blush<.9)for(let G=0;G<7;G++){let O=ot(100*G)*237,z=D+17+(G*33+1700-g*94)%210;b(O,z,5+G%3,"#e1a3ff3a","#f7ccfeab",3)}}{N(y*89,0);let D=v(e==="artist"?"M-350 75L-218 -72L-202 -38Q-158 -46 -64 -123L-104 -67L96 -145Q124 -103 223 -71L194 -112L347 -22L345 -322L-345 -345Z":e==="boyR"?"M-380 80L-248 -105L-152 -98L-87 -159L14 -96L76 -152L154 -84L195 -106L337 7L367 -329L-362 -348Z":e==="player"?"M-328 9L-263 -83Q-154 -74 -64 -149L-85 -113L-3 -148L87 -120L59 -166Q122 -80 261 -84L337 7L359 -344L-366 -344Z":"M-365 12C-269 21 -193 -65 -121 -107Q-44 -139 -33 -198Q76 -129 156 -120Q282 -115 297 -18L424 -55L350 -352L-373 -329Z",de,Ge,11);r.save(),r.clip(D);for(let k=0;k<5;k++)r.beginPath(),r.moveTo(-265,-51-k*29),r.quadraticCurveTo(-40,-117-k*48,-32,-234-k*18),r.quadraticCurveTo(53,-176-k*23,303,-78-k*40),T(null,k%2?"#1e163b3f":"#fff3d545",k===2?14:7);S(),S()}if(ee){let D=rn((Math.abs(ee.head)-.25)/2.35);if(D>.001){N(0,0),r.scale(Math.sign(ee.head)||1,1);let k=-323+D*648;v(`M-325 -280L${k+39} -280 Q${k+14} -135 ${k-5} -80 C${k-26} -22 ${k-4} 36 ${k-62} 62 Q${k-94} 75 ${k-107} 262L-328 294Z`,de,Ge,8),v(`M${k-58} -142L${k-84} -82 M${k-42} -134L${k-66} -70`,null,"#faca944f",6),S()}}}if(S(),!L){let D=ee?rn((Math.abs(ee.head)-.54)/1.31):0,k=ee?(126+64*D)*ze:103*y,G=xi(y)*8;if(N(k,G),ee&&(r.scale(1-.48*D,1),r.globalAlpha=rn((2.26-Math.abs(ee.head))/.52)),u.whiskers&&v("M-274 62Q-48 233 243 86Q302 66 284 162Q261 347 42 407Q19 408 -28 390Q-203 371 -272 201Q-302 126 -274 62Z",R(-174,153,129,350,"#fcf3de","#c7bfb8","#dedad5"),Ge,12),u.whiskers)for(let le=0;le<18;le++){let Ae=ot(le*13.142)*187;v(`M${Ae} ${170+le*49%87}l${ot(le)*33+13} 57`,null,"#4c35332d",3)}for(let le of[-1,1]){let Ae=le*85,Pe=-31,fe=Ot(le<0?u.blinkL??ge:u.blinkR??ge),$=(1-fe)*Ot(U);if(N(Ae,Pe),ee&&le*ee.headSide>0){let ue=rn((Math.abs(ee.head)-1.075)/.458);r.scale(1-.85*ue,1),r.globalAlpha*=1-ue}let Ee=Nt(27,54,q),oe=Nt(40,54,q)*$,De=Kn(-U,fe*.21);if(oe>2&&(_(se*8,0,Ee,oe,Ge),q>.06&&(_(se*8,0,Ee*q*.768,oe*q*.78,Bn),_(se*23,-1,14*q,16*$*q,Ge))),q<.98){let ue=-29*$*(1-q);r.beginPath(),r.moveTo(-47,ue+14*De),r.quadraticCurveTo(-3,ue-59*De-6,48,ue+14*De),r.lineTo(47,ue+14*De+7),r.quadraticCurveTo(-2,ue-59*De+11,-47,ue+14*De+7),T(Ge,Ge,5*(1-q))}q>.92&&fe>.6&&x(-41,0,41,0,15*rn((fe-.6)/.4));let We=C==="confused"||C==="smug"?le*12:0;r.translate(-le*10,-72-Q+We-6*Z+3*ot(g*4+le)-4*$),r.rotate(-le*ve*.022),v("M-55 3Q-13 -23 20 -13Q42 -8 52 3L51 13L-52 10Z",Ge,Ge,3),S()}if(u.glasses||e==="player"){for(let le of[-1,1])_(le*85,-33,81,75,"#bed6ed21",Ge,14),x(le*85-53,-60,le*85-31,-81,7,Bn);x(-7,-41,7,-41,9)}N(7*se,(e==="holt"||e==="man"?109:80)+Z*8);let O=te+Z*(11+7*ot(g*22)),z=re+Z*(47+9*ot(g*18)),F=Ue*38,K=-z*.5,Me=z*.5;r.beginPath(),r.moveTo(-O,-F);let be=M*rn((.5-Ue)*3)*(1-Z*.7),Ie=Nt(.93,1.04,be),xe=Nt(.85,1.05,be);if(r.bezierCurveTo(-O*Ie,K-7-F*.08,O*Ie,K-7-F*.08,O,-F),r.bezierCurveTo(O*xe,Me+8+Ue*21,-O*xe,Me+8+Ue*21,-O,-F),r.closePath(),T(Ge,Ge,6),r.save(),r.clip(),z>28&&_(6,Me+11,O*.64,z*.29,"#c95962"),M>.16||Z>.54){let le=Ue>.35,Ae=M*z*.76*(1-Z*.78)+Z*11;r.globalAlpha=Kn(rn(M*2),rn((Z-.54)/.38)),r.fillStyle=Bn,r.beginPath(),r.moveTo(-O*.81,K+3-F*.34),r.quadraticCurveTo(0,K+3+F*.54,O*.81,K+3-F*.34),r.lineTo(O*.77,K+Ae-F*.4),r.quadraticCurveTo(0,K+Ae+F*.91,-O*.77,K+Ae-F*.4),r.fill();for(let Pe=-1;Pe<2;Pe++)x(Pe*O*.42,-78,Pe*O*.41,85,6);!le&&Z<.3&&x(-O,1,O,1,6)}if(S(),u.beard&&(v("M-94 -4Q-35 -20 -10 -54Q7 -65 30 -47Q68 -17 93 -14Q63 -3 39 -24Q0 -58 -16 -34Q-57 2 -94 -4Z",Ge),v("M-37 34L-17 20L0 25L22 20L34 36L2 52Z",de,Ge,5)),S(),S(),e==="man"||e==="holt"){N(k,43+Z*3);for(let le of[-1,1])N(0,0),r.scale(le,1),v("M0 5C29 -14 48 52 89 17C128 -18 98 -35 93 -27C103 -7 67 -12 54 -20Q9 -43 0 -7Z",e==="holt"?"#d96a22":"#271927",Ge,9),S();S()}e==="digger"&&(x(k-22,86,k-238,59+12*ot(g*4.1),11,"#dd9b39"),_(k-241,58+12*ot(g*4.1),34,11,"#f2c35d",Ge,4,-.17))}if(H(u,g,y,L,de),u.sweat>0){let D=y<0?1:-1;for(let k=0;k<2;k++){let G=(g*1.25+k*.46)%1;N(D*(267+31*ot(G*$a)),G*235-178);let O=Ot(u.sweat)*(.6+.58*ot(G*$a));r.scale(O,O),v("M0 -46Q-47 8 -25 28Q0 51 24 24Q43 1 0 -46Z","#87c9e6","#4c5169",7),x(-15,8,-14,14,7,Bn),S()}}if(u.steam>0)for(let D of[-1,1])for(let k=0;k<3;k++){let G=(g*1.83+k/3+.09*D)%1;N(D*(250+104*ot(G*2.35)),-131-304*G);let O=Ot(u.steam)*(.46+.89*G);r.scale(O,O),r.globalAlpha=rn(G*12)*rn((1-G)*3),v("M-68 26C-116 5 -86 -49 -53 -46Q-17 -96 39 -51C95 -62 132 23 62 32Q39 65 -9 36Q-47 53 -68 26Z",R(0,-53,0,46,Bn,Bn,"#d7d1ec"),"#716279",6),S()}}function ce(u={}){let g=u.view,y=u.t||0,L=g?Math.abs(g.head)>2.68:xi(u.turn||0)>=1.9,P=g?g.side:L?0:Ot(u.turn||0,-1,1),C=u.hatType||(i?"news":a?"bowler":c?"worker":"top");r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,d,d),r.setTransform(d/2400,0,0,d/2400,d*.5,d*.875),r.lineCap=r.lineJoin="round";let A=typeof u.walk=="number",j=A?u.walk:0,U=+!!u.seated,Q=u.lean||0,ve=u.tilt||0,q=e==="man"?211:X?165:176,Ue=A?12*ot(j):0,M=-591+(A?21*Pn(j*2):0)-U*27+(u.crouch||0)*300,te=3*ot(y*4.79+q)-3,re=(D,k)=>[Ue+D*Pn(Q)-k*ot(Q),M+D*ot(Q)+k*Pn(Q)],Z=u.legDir??(g?g.side:P<0?-1:1),se=[];for(let D of[-1,1]){let k=D<0?"L":"R",G=u[k],[O,z]=re((D*.78*(g?g.front:1)+P*(g?.08:.35))*q,-447+te),F=G?1e3*G[0]:O+(g?34*P:0)+D*(g?g.front:1)*(42+6*ot(3*y+D))-(A?154*D*ot(j-.31):0),K=G?-1e3*G[1]:-622-(A?73*ot(j)**2:0)-U*142+5*Pn(3*y+D);w[k].set(F*.001,-K*.001,.012);let Me=F-O,be=K-z,Ie=Math.hypot(Me,be),xe=lu(Kn(0,234**2-.25*Ie*Ie))+14,le=Math.atan2(xi(Me)+22,xi(be)+37),Ae=(O+F)/2+D*(g?g.front:1)*xe*Pn(le*.73)-(g?P*58:0),Pe=(z+K)/2+xe*ot(le*.73),fe=D*P>.1||!g&&L?Mc:Ge;se.push(()=>{if(u["noArm"+k])return;r.beginPath(),r.moveTo(O,z),r.quadraticCurveTo(Nt(O,Ae,.47)+D*9,Nt(z,Pe,.47),Nt(Ae,O,.22),Nt(Pe,z,.22)),r.quadraticCurveTo(Ae,Pe,Nt(Ae,F,.24),Nt(Pe,K,.24)),r.lineTo(F,K),T(null,fe,28),(e==="player"||e==="artist")&&(x(O,z,Nt(O,Ae,.71),Nt(z,Pe,.71),55,Ge),x(O,z,Nt(O,Ae,.71),Nt(z,Pe,.71),39,e==="artist"?"#364976":"#c7e1d6")),b(F,K,38,fe);let $=Ot(u["finger"+k]||0,0,2);if($>0){N(F,K,u["fingerAngle"+k]||0);let Ee=Ot($),oe=Ot($-1);x(0,0,-32*oe,-126*Ee,28,fe),oe&&x(0,-4,61*oe,-12-103*oe,28,fe),S()}})}function J(D){let k=D*ot(j),G=A?Kn(0,D*Pn(j)):0,O=u.feet?.[D>0?1:0],z=Ue+74*D*(g?g.front+.49*g.side*g.side:1),F=M-47,K=O?O[0]*1e3:D*(U?70:96)*(g?g.front+.83*g.side*g.side:1)+(A?183*k:0)+(U?80*Z:0),Me=O?-O[1]*1e3-16:-16-G*102-U*(46+19*Pn(y*4+D)),be=U?u.feet?114:178:56+106*G+Kn(0,(560-(Me-F))*.36),Ie=Nt(z,K,.49)+Z*be,xe=Nt(F,Me,U?.31:.49);r.beginPath(),r.moveTo(z,F),r.bezierCurveTo(z+Z*be*.43,F+96,Ie,xe-93,Ie,xe),r.bezierCurveTo(Ie,xe+92,K,Me-93,K,Me),r.lineTo(K+Z*(U?48:51),Me+G*21+U*22),T(null,D*P>.1?Mc:Ge,27)}let ge=P<0?-1:1;if(e==="hero"||e==="mage"){N(Ue,M,Q);let D=-(P||.23)*93+43*ot(y*4.25+(A?j:0));v(`M-156 -531 Q-184 -222 ${D-229} 161Q${D-105} 137 ${D} 187Q${D+129} 169 ${D+236} 155Q168 -173 155 -526Z`,"#a33128",Ge,16),v(`M${D-208} 129Q${D-137} 99 ${D} 154L${D+205} 132`,null,"#f59643",11),S()}X&&ae(Ue,M,u,P,P<0?-1:1),!U&&!X&&!u.noLegs&&(J(-ge),J(ge));let de=P>0?1:0,_e=g?xi(P)>.32||g.front<0:L||xi(P)>.47&&!u[de?"R":"L"],ee=g?g.front<-.72:L;_e&&se[de](),ee&&se[1-de](),N(Ue,M,Q),ye(q,P,u,L),S(),U&&!X&&!u.noLegs&&(J(-ge),J(ge));let[ze,ne]=re(0,-829+te);return N(ze,ne,ve+Q*.68+(A?.027*ot(j-.49):.007*ot(y*3.1))),Fe(u,y,g?g.headSide:P,L,C),S(),(e==="hero"||e==="mage")&&L&&(N(Ue,M,Q),v("M-161 -517L-128 -457L-94 -474Q-68 -318 -172 70Q0 24 174 72Q110 -242 104 -477L170 -501Z","#c64032",Ge,10),v("M-148 45Q0 -4 157 45",null,Sc,10),S()),_e||se[de](),ee||se[1-de](),p.needsUpdate=!0,Te}let Y={},he=0,Ce=-1,pe=null;function B(u){if(t==="screen"&&!Y.cameraMode||Y.screenLocked)return Te;let g=_c(l,u,Y);if(pe&&Ce===he&&Math.abs(g.bearing-pe.bearing)<1e-8)return Te;l.rotation.y=g.bearing,l.updateWorldMatrix(!0,!0);let y={...Y,view:g};return y.gripL&&(y.L=jo(l,u,y.gripL)),y.gripR&&(y.R=jo(l,u,y.gripR)),Ce=he,pe=g,ce(y)}function ie(u={}){return Y=u,he++,u.camera?B(u.camera):ce(t==="screen"?u:{...u,view:pe??void 0})}function we(u={}){return Y={...u,screenLocked:!0},he++,pe=null,ce(Y)}function me(u,g={}){return Y={...g,cameraMode:!0},he++,B(u)}m.onBeforeRender=(u,g,y)=>B(y),l.userData.prepareInk=B;let Te={root:l,canvas:h,plane:m,pose:ie,poseScreen:we,poseFromCamera:me,updateView:B,get view(){return pe},hand:u=>w[u==="L"||u===-1?"L":"R"].clone(),dispose(){m.geometry.dispose(),f.dispose(),p.dispose()}};return ie()}var{sin:$t,cos:yi,PI:Hr,pow:X1,abs:q1,min:hu,max:uu,sqrt:$1}=Math,Ja=s=>uu(0,hu(1,s)),Rt=(s,e,t)=>s+(e-s)*t,Ht=(s,e,t)=>{let n=Ja((s-e)/(t-e));return n*n*(3-2*n)},Zo=(s,e,t,n)=>Ht(s,e,t)*Ht(s,n,t);var Y1=new An,J1=new pn(1,1,1,20),K1=new Cn(1,16,10);function Xo(s){function e(a,o,c=0,l="#291a27"){let h=new Path2D(a);return o&&(s.fillStyle=o,s.fill(h)),c&&(s.lineWidth=c,s.strokeStyle=l,s.stroke(h)),h}let t=(a,o,c)=>e(a,null,c,o);function n(a,o,c,l,...h){let r=s.createLinearGradient(a,o,c,l);return h.forEach((d,p)=>r.addColorStop(p/(h.length-1),d)),r}function i(a,o,c,l){s.beginPath(),s.arc(a,o,c,0,Hr*2),s.fillStyle=l,s.fill()}return{path:e,line:t,grad:n,spot:i}}function Tc(s,e){let{path:t,line:n,grad:i,spot:a}=Xo(s),{strength:o,open:c,crack:l,dew:h,rush:r,age:d}=e;s.save(),s.translate(Rt(108,106,o),Rt(85,123,o)),s.scale(.44+.32*o,.54+.235*o);let p=207,f=.509*c,m=p*yi(f),w=p*$t(f),T="#25182a";t("M-37 6Q-10 -52 119 -49 Q199 -52 204 -25 L202 -5 Q"+(m+5)+" "+(w+21)+" "+(m-25)+" "+(w+29)+" L-27 4Z",i(0,-29,0,113,"#1d0e22","#431d35","#832d3b"),12),c>.62&&t("M0 16 Q21 6 69 40 Q92 31 130 54L39 26Z","#aa4155");function _(b){s.save(),b&&(s.rotate(f),s.scale(1,-1));let v=t("M-17 1Q27 -43 65 -52Q127 -64 193 -47Q214 -39 208 -8Q202 2 185 0Q133 -4 73 4 Q10 12 -17 1Z",i(0,-54,0,6,"#a693a2","#f9f0e2","#fffefb"),10);s.save(),s.clip(v);for(let x=0;x<5;x++){let R=26+x*38+3*b;n("M"+R+" -62 q7 27 3 65","#4f3642",5),n("M"+(R+10)+" -39l12 -1","#fffdf7",4)}s.restore(),b&&n("M-9 -18Q36 -52 94 -53Q169 -62 194 -51",T,10),s.restore()}if(_(1),_(0),n("M-40 7Q-4 -46 52 -48","#2d1c2a",14),n("M-58 -18Q-38 -54 8 -58","#9d818e",5),c>.3){s.save(),s.globalAlpha=Ht(c,.3,.85);let b=106+15*$t(d*12);n("M"+b+" 1Q"+(b-16)+" "+w*.45+" "+(b-9)+" "+w*.62,"#baddeb",3),a(b-8,w*.54,3.8,"#d7fafd"),s.restore()}if(s.translate(209,0),l>.001)for(let[b,v,x]of[[-13,-67,-.51],[6,-71,.218],[-29,66,-2.62],[15,63,-3.19]])s.save(),s.translate(b,v),s.rotate(x),s.scale(l,l),t("M-4 -4L-15 -69L9 -59L4 -1Z","#ffe691",5,"#8e422a"),s.restore();if(h>0)for(let b=0;b<7;b++){let v=b*2.83-1.6,x=Ja(d*3.1-b*.044),R=-5-78*x+113*yi(v)*x,V=(b%2?1:-1)*x*(179+75*$t(v))+75*x*x;s.save(),s.translate(R,V),s.rotate(v),s.scale(h,h),t("M0 -14Q13 4 2 9Q-9 12 0 -14Z","#b7f4ff",1.8,"#46707d"),a(1,1,2.4,"white"),s.restore()}s.restore()}function Lc(s,e){let{path:t,line:n,grad:i,spot:a}=Xo(s),{x:o,y:c,whip:l,t:h,flinch:r}=e;s.save(),s.translate(o,c),t("M38 -233 Q-29 1 36 137 L325 156 L307 -244Z",i(0,0,140,12,"#b3a5b1","#ede9ed","#fffefb"),13),t("M-12 101Q108 144 284 96L394 591L-28 556Q-18 280 -12 101Z",i(-57,27,209,6,"#7e6565","#dfc8b3","#f8edda","#cab3a3"),12);for(let d=0;d<9;d++){let p=12+34*d;n("M"+p+" 161q-12 120 18 347","#ad8a733e",4);for(let f=0;f<6;f++)n("M"+(p+8)+" "+(218+f*41)+"l3 5","#fff5dc88",4)}t("M-12 86Q94 124 311 73L319 166Q125 215 -30 153Q-45 124 -12 86Z",i(-28,0,226,56,"#b39a8b","#e2ccb3","#fff5e3","#e9d8bf"),13);for(let d=0;d<18;d++){let p=d*19;n("M"+p+" "+(99+17*$t(d*.169))+"l-12 63","#71505665",4)}n("M-7 97 Q104 136 282 93","#fff9ec",6),t("M-109 -343Q-137 -143 15 -101 Q196 -10 425 -168 L369 -476 L-28 -535Z",i(61,-287,13,-70,"#fffdf9","#ede6e6","#beb1c1"),16),t("M-98 -410Q-181 -190 -84 -102Q-54 -114 -4 -171Q8 -151 38 -154Q143 -239 108 -403Z",i(-68,-302,19,-130,"#463454","#1a1829","#33243d"),12),n("M-115 -274 Q-141 -206 -86 -136","#857189",6);for(let d=0;d<4;d++){let p=l*(1-.12*d),f=-34-17*d+5*$t(h*16+d);n("M-59 -213 Q-102 -135 "+f+" -85 Q"+(f-5-49*p)+" "+(-46-66*p)+" "+(f+22-102*p)+" "+(-39+14*d-100*p),"#22182d",6-d*.81)}s.restore()}function Ac(s,e,t,n){let{path:i,line:a,spot:o}=Xo(s);s.save(),s.translate(e,t),s.scale(n,n),i("M-24 26Q-44 2 -25 -21Q-4 -41 35 -17L89 12Q112 31 68 35L-4 35Z","#392337",8);for(let c=0;c<3;c++){let l=26+c*14;a("M"+l+" "+(31-c*13)+"l35 0","#241828",16),a("M"+l+" "+(27-c*13)+"l34 0","#54374a",7)}s.restore()}function Ec(){let s=Number(new URLSearchParams(location.search).get("w"))||1080;return s>=900?[1920,3328]:s>=525?[1280,2176]:[864,1536]}function Cc(s,e,t,n,i=1.2,a=.9,o=!1){let c=-i,l=a-i,h=c,r=i,d=l,p=a+i;if(e){e.updateMatrixWorld(),s.updateWorldMatrix(!0,!1);let T=new at.Matrix4().copy(s.matrixWorld).invert(),_=new at.Vector3().setFromMatrixPosition(e.matrixWorld).applyMatrix4(T),b=[],v=[];for(let x of[-1,1])for(let R of[-1,1]){let V=new at.Vector3(x,R,.12).unproject(e).applyMatrix4(T).sub(_),N=-_.z/V.z;N>0&&Number.isFinite(N)&&(b.push(_.x+N*V.x),v.push(_.y+N*V.y))}b.length===4&&(h=Math.max(c,Math.min(...b)-.006),r=Math.min(i,Math.max(...b)+.006),d=Math.max(l,Math.min(...v)-.006),p=Math.min(a+i,Math.max(...v)+.006),o&&(h=Math.min(h,-.56),r=Math.max(r,.56),p=Math.max(p,2.01)),(r<=h||p<=d)&&(h=c,r=i,p=a+i,d=l))}let f=Math.min(24576,Math.floor(.951*Math.min(t/(r-h),n/(p-d)))),m=Math.round(t*.5-f*(h+r)*.5),w=Math.round(n*.5+f*(d+p)*.5);return{pp:f,ox:m,oy:w,x:(t*.5-m)/f,y:(w-n*.5)/f,width:t/f,height:n/f}}function Rc(s,e,t,n,i){let{width:a,height:o}=s;t.position.set(n.x,n.y,0),t.scale.set(n.width/i,n.height/i,1),t.userData.inkDensity=n.pp,e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,a,o),e.setTransform(n.pp/1e3,0,0,n.pp/1e3,n.ox,n.oy),e.lineJoin=e.lineCap="round"}var Gi="#201a2a",Ka="#183859",Pc="#8edaff";var ei=(s,e,t)=>s.map((n,i)=>Rt(n,e[i],t));function Wr(s){function e(a,o=null,c=0,l=Gi){let h=new Path2D(a);return o&&(s.fillStyle=o,s.fill(h)),c&&(s.strokeStyle=l,s.lineWidth=c,s.stroke(h)),h}function t(a,o,c){e(a,null,o,c)}function n(a,o,c,l,...h){let r=s.createLinearGradient(a,o,c,l);return h.forEach((d,p)=>r.addColorStop(p/(h.length-1),d)),r}function i(a,o,c,l,h,r=0){s.beginPath(),s.ellipse(a,o,c,l,r,0,Hr*2),s.fillStyle=h,s.fill()}return{path:e,stripe:t,grad:n,oval:i}}function du(s,e){let{pin:t,collar:n,pull:i,grab:a,peel:o,t:c}=e,{stripe:l,path:h,grad:r,oval:d}=Wr(s),p=n[0]-t[0],f=n[1]-t[1],m=Math.hypot(p,f),w=(1-i)*58+12;s.save(),s.translate(...t),s.rotate(Math.atan2(f,p));let T=1-a,_=(1-i)*(58+13*$t(15*c))+21*o,b=39+27*T,v=h("M-16 -"+b+" C31 -"+(77-41*i)+" "+.65*m+" "+(-88+41*i)+" "+(m+26)+" -63 Q"+(m+58)+" 2 "+(m+31)+" 68 C"+m*.71+" "+(71+_)+" "+m*.46+" "+(91+_)+" "+m*.14+" "+(52+_*.46)+" Q-61 "+(40+_*.8)+" -16 -"+b+" Z",r(0,-86,-18,100+_,"#bdf2ff","#579dca","#245581","#153356","#285679"),14);s.save(),s.clip(v),h("M-5 -15 Q"+m*.43+" "+(-87+37*i)+" "+(m+28)+" -55 C"+m*.88+" "+(-61+w)+" "+m*.51+" "+(27+w)+" 7 11Z",r(0,-49,0,32,"#11243a","#1a4468","#4b8fc1"),7,Ka),l("M-6 -20 Q"+m*.52+" "+(-101+39*i)+" "+(m+32)+" -58",7,Pc),h("M-8 9 Q"+m*.49+" "+(74+_)+" "+(m+68)+" 3 L"+(m+48)+" 70 Q"+m*.44+" "+(152+_)+" -8 19Z",r(0,5,0,114,"#174671","#467ca1","#83c5dc")),l("M0 24 C"+m*.24+" "+(43+_)+" "+m*.73+" "+(65+_)+" "+m+" 18",8,"#75b7dc"),l("M21 19 Q"+m*.35+" "+(23+_)+" "+m*.81+" 25",5,"#132f52"),l("M20 31 Q"+m*.31+" "+(68+_)+" "+m*.69+" "+(68+_),4,"#a8cfe1"),s.setLineDash([6,7]),l("M-12 -26 Q"+m*.48+" "+(-111+39*i)+" "+m+" -68",2.2,"#d7f0ff"),s.setLineDash([]);for(let S=0;S<4;S++)s.save(),s.rotate((S-1.6)*.18*(.8+i*.5)),h("M-18 2Q45 "+(9+_*.3)+" "+m*(S%2?.42:.59)+" "+(9+_*.46)+" Q36 "+(22+_*.23)+" -20 11Z",S%2?"#91ceea":"#102d50"),s.restore();s.restore();let x=m-11;d(x,-34,11,12,Gi),d(x,-34,8,8,"#d3d5bf"),d(x,-34,5,5,Ka);let R=x-22-66*i+39*$t(c*12-.54),V=106+65*(1-i)+12*yi(c*19),N="M"+x+" -34 Q"+(x-75+43*yi(c*11))+" 37 "+R+" "+V;l(N,11,Gi),l(N,5.4,"#ffe9b9"),l("M"+R+" "+V+" l-3 17",9,Gi),l("M"+R+" "+V+" l-3 17",4.5,"#ffb84e"),s.restore()}function qo(s,e,t,n,i){let{path:a,stripe:o,grad:c,oval:l}=Wr(s);s.save(),s.translate(e,t),s.rotate(n);let h=c(-9,-47,0,56,"#5a3848","#322030","#221a29");a("M-79 -10 Q-50 -19 -44 -36 Q-15 -54 21 -37 C48 -30 49 18 21 41 Q-25 57 -54 22 L-79 13Z",h,7);for(let d=3;d>=0;d--){let p=-31+d*19,f=106-Math.abs(d-1)*15,m=p*1.73,w=Ht(i,d*.038,.87+d*.038),T="M9 "+p+" Q"+f*.52+" "+Rt(m,p-17,w)+" "+Rt(f*.81,41,w)+" "+Rt(m,p-3,w)+" Q"+Rt(f*.88,47,w)+" "+Rt(m,p+9,w)+" "+Rt(f,20,w)+" "+Rt(m+2,p+11,w);if(o(T,25,Gi),o(T,17,c(0,p-13,0,p+13,"#704854","#462e41","#302332")),d===2){let _=Rt(38,18,w);o("M"+_+" "+(p-11)+" q6 9 2 19",9,"#d48e3d"),o("M"+_+" "+(p-9)+" l3 5",6,"#fff5b9")}}let r="M-39 -17 Q-4 "+Rt(-86,-54,i)+" "+Rt(31,35,i)+" "+Rt(-91,-19,i);o(r,34,Gi),o(r,23,c(-13,-72,-13,4,"#815263","#422c3f","#302133")),s.restore()}function fu(s,e){let{path:t}=Wr(s),n=Zo(e.t,6.014,6.084,6.227);if(n>0)for(let[i,a,o]of[[-45,-61,-.58],[4,-72,.07],[39,-57,.65],[-29,66,-2.61]]){s.save(),s.translate(...e.pin),s.rotate(o);let c=-69-32*Ht(e.t,6.05,6.24);s.translate(0,c),s.scale(n,n),t("M-7 -2L-15 -62L12 -71L6 -7Z","#ffde7a",5,"#6c2c27"),s.restore()}}function es(s,e,t){let{pin:n,collar:i,peel:a,hip:o,lean:c,pull:l,t:h}=e,{path:r,stripe:d,grad:p,oval:f}=Wr(s);if(t==="grip"){if(e.rescue>0){s.save(),s.globalAlpha=e.rescue;let v=i[0]+38,x=i[1]+102;d("M"+(v-124)+" "+(x+60)+"Q"+(v-58)+" "+(x+58)+" "+v+" "+x,29,"#493648"),f(v,x,41,38,"#422d40");for(let R=0;R<3;R++)d("M"+(v+14)+" "+(x-16+14*R)+" l16 -5",10,"#765164");s.restore()}e.hand&&(s.save(),qo(s,...e.hand,e.angle,e.grab),fu(s,e),s.restore());return}let m=t==="front",w=ei(o,[i[0]+111+136*$t(16*h-.6),i[1]+446-123*$t(8*h-.2)],a);s.save(),s.translate(...w),s.rotate(Rt(c,Math.atan2(i[0]-w[0],w[1]-i[1]),a));let T=92-35*e.turn,_=T-27,b=-32-35*$t(16*h)-53*l;if(m){let v="M-141 -507 Q-191 -420 "+(-192+b*.27)+" -34 Q-157 16 "+_+" 0 Q"+(_+29)+" -283 "+(_-16)+" -514 Q-40 -467 -141 -507Z";r(v,p(-182,-151,_,-154,"#225079","#468db7","#65b2df","#3888b7"),12),r("M-132 -481 Q-98 -304 "+(_-36)+" -255 L-130 -346Z","#2e709e"),d("M"+(_-32)+" -422 Q"+_+" -170 "+(_-16)+" -30",7,"#a1dcf0"),s.setLineDash([5,9]),d("M"+(_-19)+" -385 Q"+(_+2)+" -156 "+(_-6)+" -12",6,"#f8dab3"),s.setLineDash([]),r("M-171 -126L-53 -170L-45 -144L-166 -98Z","#296795",6,Ka),d("M-175 -39L"+(_-7)+" -27",6,"#134571"),r("M-142 -523 L-9 -473L"+(_-7)+" -348L-135 -416L-115 -438Z","#71bad9",8,Ka),a<.98&&(s.globalAlpha=1-Ht(a,.14,.98),r("M149 -466 Q184 -287 151 -8L116 -3 Q136 -257 112 -467Z","#438eba",8))}else{let v="M-64 -518 Q-149 -461 "+(-225+b)+" -41 Q-187 26 148 -8 Q230 -203 112 -527Z";r(v,p(-200,0,146,0,"#2e6a9c","#112744","#152038"),13),d("M"+(-217+b)+" -54 Q-144 -32 162 -59",5,"#5794b4")}s.restore(),m&&du(s,e)}function Ic(s,e,t,n,i,a,o,c,l){let{stripe:h,path:r}=Wr(s),d=t==="R",p=d?e.farSlip:e.nearSlip,f=ei([n,i],[e.collar[0]+(d?131:32),e.collar[1]+46],e.peel),m=[c,l],w=[a,o],T=d?e.farFree:e.nearFree,_=Ht(p,.33,1),b=ei(ei(w,m,.58*_),[f[0]+79+(d?68:0),f[1]+139+(d?-16:31)],T),v=ei(m,w,.228*(1-_)),x=[b[0]+122+85*yi(e.t*13+.36),b[1]+161+32*$t(e.t*11)],R=ei([v[0]-129*_,v[1]+46*_],x,T);s.save();let V="M"+f+" Q"+ei(f,b,.56)+" "+ei(b,f,.14)+" Q"+b+" "+ei(b,R,.22)+" L"+R;for(let[N,S]of[[81,Gi],[65,d?"#275780":"#4599c6"],[39,d?"#367da8":"#64b8df"]])h(V,N,S);s.translate(...R),s.rotate(Math.atan2(R[1]-b[1],R[0]-b[0])),r("M-29 -38L4 -35L5 35L-30 38Z","#286798",7),h("M-18 -32L-19 32",4,Pc),s.restore()}var hf=Object.freeze([.28,.26,.27,.25,.28]),uf=Math.PI*2;var Uc=s=>Math.atan2(Math.sin(s),Math.cos(s));function pu(s,e,t){let n=Uc(s-t),i=Uc(e-t),a=Math.sin(n),o=Math.cos(n);return{bearing:t,body:n,head:i,side:a,front:o,headSide:Math.sin(i),headFront:Math.cos(i),farArm:a>0?"R":"L"}}function Dc(s,e,t={}){let n=s.position.clone();e.getWorldPosition(n),s.parent&&s.parent.worldToLocal(n),n.sub(s.position),e.isOrthographicCamera&&(e.getWorldDirection(n).negate(),s.parent&&n.transformDirection(s.parent.matrixWorld.clone().invert()));let i=Math.atan2(n.x,n.z),a=t.bodyYaw??s.userData.bodyYaw??0,o=t.headYaw??a+(t.neckYaw??0);return pu(a,o,i)}function ts(s,e,t){let n=s.worldToLocal(t.clone()),i=s.position.clone();if(e.isOrthographicCamera)return[n.x,n.y];e.getWorldPosition(i),s.worldToLocal(i);let a=i.z-n.z;if(Math.abs(a)<1e-5)throw RangeError("contact behind projection plane");let o=i.z/a;return[i.x+(n.x-i.x)*o,i.y+(n.y-i.y)*o]}function Nc(s,e){let t=Math.asin(Math.max(-1,Math.min(1,s)))-e,n=Math.cos(t)<0;return{back:n,u:Math.sin(t)*(n?-1:1)}}var Ne="#2b1c28",Qr="#453441";var Oc="#efba52",gn="#fffdfb",{sin:He,cos:_t,abs:_i,min:mu,max:Vn,sqrt:gu,PI:_r}=Math,vt=(s,e=0,t=1)=>Vn(e,mu(t,s)),Je=(s,e,t)=>s+(e-s)*t,Lt=s=>vt(s)**2*(3-2*vt(s)),ns={scream:[1,15,-18,.92,-.31,0,58,18],neutral:[.69,0,0,0,0,0,29,7],calm:[.38,1,1,0,.24,0,28,5],angry:[.68,-9,21,0,-.23,1,65,68],effort:[.47,-8,18,0,-.1,.94,60,30],smug:[.55,5,4,0,.25,0,31,5],smile:[.78,4,0,0,.62,0,49,6],grin:[1,9,1,1,1,1,89,35],shock:[1,20,-7,1,-.28,0,32,55],worried:[.96,12,-16,0,-.47,0,40,13],sad:[.46,4,-18,0,-.63,0,40,7],confused:[.61,8,-2,0,-.12,0,27,9],laugh:[-.92,12,2,0,1,0,76,62],joy:[-1,8,1,0,.9,0,54,10],sip:[.03,1,-2,0,.06,0,19,17],chew:[-.83,4,-2,0,.12,0,27,6],grouch:[.52,-10,11,0,-.17,0,19,5],shut:[.01,-4,19,0,-.31,0,26,6],gap:[1,8,-2,0,1,1,86,33],sly:[.54,1,4,0,1,1,87,29]};function kc(s,e="player",{space:t="world",resolution:n=1024}={}){let i=e==="engineer",a=e==="boss",o=e==="tycoon",c=e==="worker",l=new s.Group;l.name="hat/"+e;let h=inkElement("canvas"),r=h.getContext("2d"),[d,p]=n===0?Ec():[n,n];h.width=d,h.height=p;let f=new s.CanvasTexture(h);f.colorSpace=s.SRGBColorSpace,f.generateMipmaps=!0,f.minFilter=s.LinearMipmapLinearFilter,f.magFilter=s.LinearFilter;let m=new s.MeshBasicMaterial({map:f,side:s.DoubleSide,transparent:!0,alphaTest:.012,toneMapped:!1});m.forceSinglePass=!0;let w=new s.Mesh(new s.PlaneGeometry(2.4,2.4),m);w.position.y=.9,w.castShadow=!0,w.userData.ink=!0,l.add(w);let T={L:new s.Vector3,R:new s.Vector3};function _(M,te,re=1){M&&(r.fillStyle=M,r.fill()),te&&re&&(r.lineWidth=re,r.strokeStyle=te,r.stroke())}function b(M,te,re,Z,se,J,ge,de=0){r.beginPath(),r.ellipse(M,te,Vn(.01,re),Vn(.01,Z),de,0,2*_r),_(se,J,ge)}function v(M,te,re,Z=Ne,se,J){b(M,te,re,re,Z,se,J)}function x(M,te,re,Z){let se=new Path2D(M);return te&&(r.fillStyle=te,r.fill(se)),re&&Z&&(r.strokeStyle=re,r.lineWidth=Z,r.stroke(se)),se}function R(M,te,re,Z,se,J=Ne){r.beginPath(),r.moveTo(M,te),r.lineTo(re,Z),_(null,J,se)}function V(M,te,re,Z,...se){let J=r.createLinearGradient(M,te,re,Z);return se.forEach((ge,de)=>J.addColorStop(de/(se.length-1),ge)),J}function N(M,te,re=10){v(M,te,re,Oc,Ne,4),v(M-2,te-2,re*.46,"#fff2bc")}function S(M,te,re=0){r.save(),r.translate(M,te),r.rotate(re)}function E(){r.restore()}let X={player:"#d1e6d9",artist:"#243870",hero:"#135366",mage:"#21636c",trainer:"#16797f",merchant:"#974a39",boyL:"#fff3c8",boyR:"#3172c7",holt:"#302938",wife:"#652850",digger:"#53647d",sleeper:"#fdf2d5",doc:"#83c8dd",example:"#b7d1d6",man:"#bc3c33",woman:"#35745a",extra:"#337663",gold:"#bf7624",boy:"#76568b"},W=!1,ae=e==="wife",H=e==="neighbor",Se=e==="artist",Re=S,ye=E,Fe=x,ce=b,Y=R,he=vt,Ce=[];function pe(M,te,re){let Z=re.grow??(Se?1:0),se=re.cover??(Se?1:0);if(!Se||!Z)return;let J=vt(te,-1,1),ge=158+J*91,de=86+160*J+9*Math.max(0,-J),_e=de+73-24*J,ee="#391e28",ze="#802c22";function ne(z,F,K,Me,be,Ie,xe){if(xe<.01)return;let le=z+(K-z)*.28+27*He(Ie),Ae=F+(Me-F)*.34,Pe=Je(z,K,xe),fe=Je(F,Me,xe),$=new Path2D;$.moveTo(z,F),$.quadraticCurveTo(le,Ae,Pe+12*_t(Ie),fe-4),$.lineTo(Pe,fe),r.strokeStyle="#491d2d",r.lineWidth=be+6,r.stroke($),r.strokeStyle="#be5e31",r.lineWidth=be,r.stroke($),r.strokeStyle="#ffcb73",r.lineWidth=be*.27,r.stroke($);for(let Ee=0;Ee<3;Ee++){let oe=.4+Ee*.17,De=z*(1-oe)**2+le*2*(1-oe)*oe+Pe*oe*oe,We=F*(1-oe)**2+Ae*2*(1-oe)*oe+fe*oe*oe,ue=He(Ee*3.1+Ie);x("M"+De+" "+We+" q"+20*ue+" 9 "+21*ue+" "+(5+11*xe)+" l"+6*ue+" 4",null,"#733325",3.3)}}function D(z,F,K,Me,be,Ie,xe){if(xe<.038)return;S(z,F,K+.017*He(M*3.7+Ie)+(re.wind||0)*.05),r.scale(xe,xe);let le=Math.ceil(1.2*Me)+16,Ae=Math.ceil(1.2*be)+16,Pe=Ce[Ie];if(!Pe){let fe=r;Pe=inkElement("canvas"),Pe.width=2*le,Pe.height=Ae+32,r=Pe.getContext("2d"),r.lineCap=fe.lineCap,r.translate(le,Ae);try{let $=[],Ee=ue=>.95+.09*_t(ue*4.2+Ie)+.034*He(ue*13+Ie*.8)+.019*He(ue*29+Ie),oe=ue=>[Me*He(ue)*Ee(ue),-be*(_t(ue)*.74+.26)*Ee(ue)];for(let ue=0;ue<=54;ue++)$.push(oe((ue/54-.5)*2.85));let De=new Path2D;De.moveTo(-7,12);for(let ue of $)De.lineTo(...ue);De.lineTo(13,11),De.closePath(),r.lineJoin="round",r.lineWidth=13,r.strokeStyle="#491d22",r.stroke(De),r.fillStyle=V(4,-be,0,10,"#ffc16c","#aa471f","#802b1f","#421e24","#291729"),r.fill(De),r.save(),r.clip(De);for(let ue=0;ue<47;ue++){let qe=(ue/46-.5)*2.83,[dt,bt]=oe(qe),mt=.92+.05*He(17*ue),ln="M"+dt*.067+" -3 Q"+(dt*.77+6*He(3*ue))+" "+bt*.28+" "+dt*mt+" "+bt*mt;x(ln,null,ue%2?"#632122bc":"#ffb84f9e",ue%3?2.2:4.3)}for(let ue=0;ue<31;ue++){let[qe,dt]=oe(1.38*He(ue*41+Ie)),bt=.29+.58*Math.abs(_t(ue*35.4+3));v(qe*bt,dt*bt,1.8+ue%4,ue%4?"#70231e94":"#fdb739b5")}let We=new Path2D;We.moveTo(...$[0]),$.forEach(ue=>We.lineTo(...ue));for(let[ue,qe]of[[22,"#ac421a"],[14,"#dc782d"],[6,"#ffdea4"]])r.strokeStyle=qe,r.lineWidth=ue,r.stroke(We);r.restore(),Ce[Ie]=Pe}finally{r=fe}}r.drawImage(Pe,-le,-Ae),E()}r.save(),r.beginPath(),r.ellipse(0,0,302,274,0,0,2*_r),r.clip(),r.globalAlpha=vt(Z*1.6);let k=r.createRadialGradient(_e,-33,6,_e,-33,187);k.addColorStop(0,"#462132ed"),k.addColorStop(.64,"#90403778"),k.addColorStop(1,"#753c2600"),r.globalAlpha=vt(se*2),r.fillStyle=k,r.fillRect(-314,-305,630,634);for(let z=0;z<11;z++){let F=Ht(se,z*.018,z*.018+.62),K=z*.36-1.6;ne(_e,-24,_e-(K>.25?57:96)*_t(K)+12*He(z*7),-15+164*He(K),2+z%3,z*13+1,F)}if(se>.11){ne(_e+26,6,de+88,222,10,7,se),ne(_e,10,de+26,140,4,8,se);for(let z=0;z<24;z++)v(de+70+56*_t(37*z),78+94*He(3.35*z),se*(1+z%6),z%3?ze:"#d67b35")}r.globalAlpha=vt(Z*2.7),ne(ge,-188,ge-139,-155,8,7,Z),ne(ge,-172,ge-111,-261,7,10,Z);for(let z=0;z<5;z++)ne(ge,-165,_e+42*_t(z*2),-25+79*He(z*3),14+4*He(z),z*3,Z);if(r.restore(),[[ge-23,-194,-.53,79,141],[ge-80,-211,-1.32,62,146],[ge+54,-82,1.46,101,129],[ge+16,-174,.15,144,195],[ge+12,-124,.96,121,172],[ge-75,-141,-1.11,93,153],[ge+1,-112,.05,94,134],[ge+51,-69,1.18,62,104]].forEach((z,F)=>D(...z,F,Ht(Z,F*.084,F*.084+.401))),se<=.001)return;[[_e+24,-6,2.18,82,108],[de+17,-7,-.93,76,108],[de-10,-24,-.05,89,131],[_e,3,.78,85,124],[de+12,1,1.86,47,94],[_e+34,99,1.96,47,56],[de,-14,-1.76,38,53],[de+6,-21,-.37,55,72],[de+66,44,2.93,29,60]].forEach((z,F)=>D(...z,F+11,Ht(se,F*.056,F*.056+.57)));for(let z=0;z<16;z++){let F=de+15+23*_t(z*2.39),K=9+20*He(z*2.39);v(F,K,se*(6+z%7),ee),v(F+1,K-2,se*(4+z%6),z%2?"#d15518":"#a1361a"),v(F,K-4,se*2.2,"#fcc15b")}}function B(M,te,re){if(!re&&Se){x("M-161 -515 Q-4 -386 152 -515 L158 -487 Q-4 -339 -166 -487Z","#666775",Ne,8);for(let Z=-5;Z<=5;Z++)R(Z*24,-446-Z*Z*1.41,Z*24,-423-Z*Z*1.36,3,"#aeabba");x("M42 -354L145 -354L139 -242L94 -219L44 -241Z","#c7b9aa",Ne,7),x("M42 -354L145 -354L139 -309L94 -287L44 -308Z","#a79689",Ne,6),N(94,-318,8);return}if(!re&&ae){let Z=te.coat??1;for(let se=-8;se<=8;se++)R(se*22,-596,se*22,-17,4,"#886a4e21");if(x("M-169 -497Q0 -362 165 -501",null,"#907c69",9),Z>.02){S(-160*(1-Z),322*(1-Z));for(let se of[-1,1]){S(0,0),r.scale(se,1),x("M25 -570Q72 -211 33 32L448 44L433 -655Z",V(25,0,201,0,"#83cef0","#4295c7","#336294"),Ne,9),x("M38 -533 L141 -422 L66 -351Z","#6caccf",Ne,9),x("M68 -144L142 -179L143 -156L69 -119Z","#3277ab",Ne,6);for(let J=0;J<20;J++)R(49,-322+15*J,55,-319+15*J,4,"#f3dbad");E()}E()}return}if(H)for(let Z=-5;Z<=5;Z++)R(Z*56,-618,Z*56,0,17,"#542b3c70"),R(-180,49*Z-258,180,49*Z-258,12,"#ffc58666");if(e==="hero"||e==="mage"||e==="trainer"){let Z=e==="trainer"?"#ffb438":"#e54832",se=e==="trainer"?"#ffdf64":"#ffb13f";x("M-196 -546L0 -528L191 -556L193 -479Q46 -357 -35 -401Q-143 -419 -196 -501Z",Z,Ne,12),x("M-152 -491Q0 -389 163 -486",null,se,9),re||(x("M-22 -400L-101 -238L-52 -245L-24 -218L10 -401Z M15 -400L45 -296L111 -314L55 -422Z",Z,Ne,9),x("M-147 -424L36 -326L164 -442L175 -388L38 -273L-155 -359Z","#714126",Ne,7),v(39,-305,28,"#ffb849",Ne,7),v(40,-305,14,"#24c7aa")),x("M-195 -158Q12 -104 199 -158L199 -96Q0 -60 -197 -98Z","#523241",Ne,11),re||x("M-41 -141H41V-77H-41Z","#f0b354",Ne,8);return}if(["boyL","boyR"].includes(e)){R(-183,-70,183,-70,19,"#10193c40"),re||(x("M-115 -560Q0 -382 115 -560",null,e==="boyL"?"#235055":"#f3bb57",25),x("M24 -352L121 -352L121 -274Q76 -249 24 -274Z",e==="boyR"?"#185490":"#e7a848",Ne,6),R(26,-339,118,-339,9,gn));return}if(["player","artist"].includes(e)&&!re){let Z=e==="player",se=Z?"#b2d8d0":"#485f95";x("M-153 -537L-95 -555L0 -482L97 -558L149 -530L87 -405L1 -469L-86 -407Z",se,Ne,9),R(0,-473,0,0,5,"#30192773");for(let J=0;J<5;J++)v(7,-403+J*83,10,Z?"#f5edd6":"#bacbd3",Ne,4);x("M45 -346L152 -346L145 -237L91 -218L44 -240Z",se,Ne,6),R(44,-318,147,-318,4,Ne),R(100,-259,123,-259,4,"#fff5d080"),Z||(R(66,-355,66,-406,13,"#eda748"),R(82,-354,82,-392,15,"#eb695b"));return}if(["digger","sleeper","doc","example"].includes(e))for(let Z=-6;Z<=6;Z++)R(Z*34,-609,Z*34,-12,9,e==="sleeper"?"#ca916c85":"#eaf6ff76"),R(Z*34+8,-609,Z*34+8,-12,3,"#20133455");if(re){x("M-196 -525Q0 -445 196 -525",null,"#27172888",8),R(0,-498,0,0,4,"#29132a54");return}if(e==="holt")x("M-113 -583L0 -147L118 -583Z","#fbf7da",Ne,11),x("M-139 -581L-155 -442L-103 -424L-133 -392L0 -116L-74 -564Z M138 -581L153 -442L100 -422L122 -391L0 -116L78 -564Z","#47434d",Ne,8),x("M-80 -483L-5 -445L78 -483L75 -399L0 -434L-81 -398Z",Ne),v(0,-440,13,"#c79855",Ne,5),x("M77 -318l27 -19l15 13l16 -7v14Z","#dfd1c6");else if(e==="wife"){x("M-160 -498Q0 -324 160 -498 M-158 -481Q0 -311 158 -481",null,"#db9d6d",8),b(0,-416,35,42,"#edc276",Ne,5),b(0,-416,20,28,"#287772",Ne,5),v(-8,-427,8,gn);for(let Z=0;Z<4;Z++)N(0,-329+Z*69,10);x("M-183 -101Q0 -65 183 -101L168 -43Q0 -12 -168 -43Z","#411433",Ne,7)}else{x("M-143 -575Q-138 -455 -22 -429L0 -488L30 -425Q131 -454 147 -578L92 -599L0 -522L-109 -598Z",e==="digger"?"#8f714c":"#f1e1cc",Ne,6),R(0,-466,0,-12,6,"#180d243f");for(let Z=0;Z<5;Z++)N(0,-385+Z*75,9);(e==="doc"||e==="digger"||e==="man")&&(x("M46 -331L146 -331L136 -224L95 -209L50 -224Z",e==="man"?"#9a2c2d":"#41638255",Ne,5),R(46,-307,142,-307,6,"#fffada")),e==="woman"&&(x("M-167 -455L79 -39L164 -82L-126 -516Z","#354757",Ne,8),R(-152,-460,90,-70,5,"#b4cec7"))}}function ie(M,te,re,Z,se){let J=-te-52-(typeof re.walk=="number"?17*_t(2*re.walk):0);S(M,te);let ge=se,de=+!!re.seated,_e=se*de*76+Z*27+(typeof re.walk=="number"?45*He(re.walk):0),ee=e==="woman"?"#d5817c":e==="gold"?"#d79335":"#692850",ze=new Path2D("M-138 -154Q-195 -28 "+(_e-228)+" "+(J-16)+"Q"+_e+" "+(J+23)+" "+(_e+227)+" "+(J-16)+"Q215 -65 144 -155Z");r.fillStyle=V(-224,70,230,30,"#361635",ee,ee,"#512447"),r.fill(ze),r.lineWidth=21,r.strokeStyle=Ne,r.stroke(ze),r.save(),r.clip(ze);for(let ne=-3;ne<=3;ne++)r.beginPath(),r.moveTo(ne*34,-111),r.quadraticCurveTo(ne*47+_e*.45,J*.52,_e+ne*61,J),_(null,ne%2?"#ffffff19":"#230d2b37",14);r.beginPath(),r.moveTo(_e-240,J-54),r.quadraticCurveTo(_e,J-12,_e+246,J-54),_(null,"#f3c586a9",10),E(),E()}function we(M,te,re,Z,se){if(e==="sleeper"||e==="extra"){let J=vt(M.capDrop||0);S(0,-194+J*214,.015+.045*He(te*4.5)+J*.074+(M.hatTilt||0));let ge=e==="extra"?"#27774a":"#b5293e",de=x("M-295 -11C-242 -272 97 -263 219 -147C301 -95 321 -5 389 46L346 96L217 12Z",ge,Ne,18);r.save(),r.clip(de);for(let ee=-5;ee<=6;ee++)S(ee*69,0,-.17+ee*.046),x("M-18 83L-16 -268L17 -268L20 83Z","#ffe3bd"),E();E();let _e=He(te*5.7)*11+J*12;R(369,64,376+_e,110,16,Ne),v(376+_e,119,51,ge,Ne,13),v(361+_e,103,10,"#ffc896"),x("M-299 -66Q0 -88 295 -57L306 53Q-20 23 -313 54Z",V(-310,0,302,0,"#c79282","#fff4d8","#fff3cc","#c18871"),Ne,15);for(let ee=-9;ee<=9;ee++)R(31*ee,-43,31*ee,12,4,"#7c3d3833");E()}else if(e==="digger")S(0,-236,(M.hatTilt||0)-.044),b(0,51,426,55,"#8e542c",Ne,22),x("M-225 30Q-204 -187 -162 -191Q10 -216 181 -184Q204 -166 225 33Z",V(-215,0,206,0,"#71351d","#bd7c3b","#925630","#502c20"),Ne,16),x("M-219 -36Q30 1 217 -33L225 27Q0 68 -227 26Z","#412636",Ne,10),N(128,5,21),E();else if(e==="doc"){S(85*re,-179,.02+.09*He(te*5));for(let J of[-1,1])b(J*79,0,66,59,"#aed8ff3b",Ne,12),R(J*79-27,-9,J*79-5,-38,9,gn);R(-14,0,14,0,12),E()}else if(e==="woman"||e==="gold")for(let J=-6;J<=6;J++){let ge=J*.19;b(He(ge)*273,-_t(ge)*260,40,34,"#724434",Ne,8,ge),R(He(ge)*273-11,-_t(ge)*260-15,He(ge)*273+4,-_t(ge)*260-9,5,"#e7bd797e")}e==="wife"&&M.band>0&&M.band<1&&(r.save(),r.beginPath(),r.ellipse(0,2,306,277,0,0,2*_r),r.clip(),S(0,-420+840*M.band,.116),r.globalCompositeOperation="screen",r.fillStyle=V(0,-76,0,76,"#b4d2ff00","#d0e1ff72","#d0ebff87","#a0c6ff00"),r.fillRect(-390,-77,780,155),E(),E())}let me=new Map,Te=d>=1400?3:2;function u(M,te,re){let Z=JSON.stringify([M,te.color,te.labour,te.plaid,te.braces,Math.round((te.coat??1)*48)]);if(!me.has(Z)){let ee=r,ze=[!1,!0].map(ne=>{let D=inkElement("canvas");return D.width=M*2*Te,D.height=666*Te,r=D.getContext("2d"),r.scale(Te,Te),r.translate(M,624),r.lineJoin="round",r.lineCap="round",g(M,0,te,ne,!0),r=ee,D});me.size>=4&&me.delete(me.keys().next().value),me.set(Z,ze)}let se=me.get(Z),J=te.color||X[e]||"#615478",ge=new Path2D(`M${-M+65} -594Q0 -654 ${M-65} -594C${M+6} -545 ${M+91} -14 ${M-53} 0Q0 20 ${53-M} 0C${-M-91} -14 ${-M-6} -545 ${65-M} -594Z`);r.save(),r.clip(ge),r.fillStyle=J,r.fillRect(-M-12,-640,M*2+24,693);let de=1/Te;for(let ee=0;ee<2*M*Te;ee++){let ze=-M+ee*de,{back:ne,u:D}=Nc((ze+de*.5)/M,re.body),k=se[+ne];r.drawImage(k,vt((1+D)*M*Te-1,0,2*M*Te-2),0,2,666*Te,ze-de,-624,de*3.1,666)}let _e=Math.abs(re.side);if(_e>.12){r.globalAlpha=Lt((_e-.12)*2)*.74;let ee=-Math.sign(re.side)*re.front*M;x(`M${ee*.65} -565 Q${ee*1.12} -306 ${ee*.93} -46`,null,"#2413268a",6),x(`M${ee*.65+6} -565 Q${ee*1.12+7} -306 ${ee*.93+6} -46`,null,"#fff6ca68",3),r.globalAlpha=1}r.fillStyle=V(-M,-305,M,-305,"#1d0e262b","#fff5dc27","#ffffff09","#1e0f2219","#1a0b294d"),r.fillRect(-M-15,-630,2*M+30,680),x(`M${30-M} -468Q${-M-3} -370 ${-M+10} -179`,null,"#fff2c482",7),r.restore(),r.lineWidth=28,r.strokeStyle=Ne,r.stroke(ge)}function g(M,te,re,Z,se=!1){if(re.view&&!se)return u(M,re,re.view);let J=re.color||X[e]||"#615478";if(se)r.save(),r.fillStyle=J,r.fillRect(-M,-624,2*M,666);else{let ge=x(`M${-M+65} -594Q0 -654 ${M-65} -594C${M+6} -545 ${M+91} -14 ${M-53} 0Q0 20 ${53-M} 0C${-M-91} -14 ${-M-6} -545 ${65-M} -594Z`,J,Ne,29);r.save(),r.clip(ge)}r.fillStyle=V(-M,-280,M,-280,"#ffffff09","#ffffff2a","#ffffff05","#1604141d","#150a193e"),r.fillRect(-M-60,-620,M*2+120,700);for(let ge=0;ge<116;ge++)v(-M+ge*79.65%(2*M),-570+ge*ge*31.7%560,3+ge%3,ge%3?"#1e092114":"#ffffff21");se||x(`M${30-M} -468Q${-M-3} -370 ${-M+10} -179`,null,"#fff2c482",7),S(te*M*.61,0),B(M,re,Z),E(),E()}function y(M,te,re,Z,se){let J=M.emotion||"neutral",ge=M.from||"neutral",de=(ns[J]||ns.neutral).map((fe,$)=>Je((ns[ge]||ns.neutral)[$],fe,vt(M.faceMix??1))),[_e,ee,ze,ne,D,k,G,O]=de,z=vt(M.voice||0),F=vt(M.look??re,-1,1),K=(te+({player:.42,artist:1.04,hero:.61,mage:.55,boyL:.38,boyR:1.19,trainer:2.08,merchant:1.91,holt:.86,wife:.19,doc:.63,digger:1.55,woman:1.3,man:.45,extra:1.22}[e]||0))%3.14,Me=vt(M.blink??Vn(Lt(1-_i(K-.21)/.095),Lt(1-_i(K-2.03)/.079))),be=M.hair||{player:"#2f303d",artist:"#242237",hero:"#753521",mage:"#753521",boyL:"#642f22",boyR:"#313043",trainer:"#66352b",merchant:"#703f23",holt:"#d76a25",doc:"#2a2330",wife:"#271e31",woman:"#693729",digger:"#c59259",extra:"#935834"}[e]||"#342630";e==="wife"&&(S(-129*re-(M.swing||0)*60,-259+32*(M.swing||0),-.12+(M.swing||0)),b(0,0,124,104,V(-108,-92,86,75,"#56405b","#22152c","#322038"),Ne,19),x("M-87 -32Q-50 -86 43 -58 M-82 -9 Q22 -58 92 -8",null,"#cea5b34f",8),R(-144,57,139,-51,12,"#ffc056"),N(145,-55,23),E());function Ie(fe,$,Ee,oe){if(!M.jaw)return b(0,Ee,fe,$,oe);let{strength:De,open:We}=M.jaw;r.beginPath();for(let ue=0;ue<=160;ue++){let qe=ue*_r/80,dt=Ee+$*He(qe),bt=De*Ht(dt,12,168)*Ht(dt,291,211)*(_t(qe)>0?1:0),mt=fe*_t(qe);mt+=bt*(.27*Vn(0,fe-mt)+.057*fe+We*21),ue===0?r.moveTo(mt,dt):r.lineTo(mt,dt)}r.closePath(),r.fillStyle=oe,r.fill()}Ie(316,291,8,Ne);let xe=r.createRadialGradient(-32,-56,147,0,1,297);xe.addColorStop(0,gn),xe.addColorStop(.64,"#fcf9f8"),xe.addColorStop(1,"#d7cdd7");let le=M.view,Ae=le?le.headSide:re,Pe=le?Math.abs(Ae):0;if(Ie(299,267,-2,Z?be:xe),r.save(),r.clip(),Z)for(let fe=-6;fe<=6;fe++)x(`M${35*fe} -127q${13*fe} 91 ${9*fe} 177`,null,"#17081938",7);else{if(M.blush>0){let fe=290-620*vt(M.blush),$=(Ee,oe)=>{r.beginPath(),r.moveTo(-320,305);for(let De=-320;De<=330;De+=13)r.lineTo(De,fe+Ee+9*He(15*te+.025*De)+6*He(.047*De-te*9));r.lineTo(330,305),_(oe)};if($(-8,"#ce96ed"),$(3,V(-235,-223,180,224,"#ad5ce2","#a145cb","#682079")),M.blush<.9)for(let Ee=0;Ee<7;Ee++){let oe=He(100*Ee)*237,De=fe+17+(Ee*33+1700-te*94)%210;v(oe,De,5+Ee%3,"#e1a3ff3a","#f7ccfeab",3)}}{S(re*89,0);let fe=x(e==="artist"?"M-350 75L-218 -72L-202 -38Q-158 -46 -64 -123L-104 -67L96 -145Q124 -103 223 -71L194 -112L347 -22L345 -322L-345 -345Z":e==="boyR"?"M-380 80L-248 -105L-152 -98L-87 -159L14 -96L76 -152L154 -84L195 -106L337 7L367 -329L-362 -348Z":e==="player"?"M-328 9L-263 -83Q-154 -74 -64 -149L-85 -113L-3 -148L87 -120L59 -166Q122 -80 261 -84L337 7L359 -344L-366 -344Z":"M-365 12C-269 21 -193 -65 -121 -107Q-44 -139 -33 -198Q76 -129 156 -120Q282 -115 297 -18L424 -55L350 -352L-373 -329Z",be,Ne,11);r.save(),r.clip(fe);for(let $=0;$<5;$++)r.beginPath(),r.moveTo(-265,-51-$*29),r.quadraticCurveTo(-40,-117-$*48,-32,-234-$*18),r.quadraticCurveTo(53,-176-$*23,303,-78-$*40),_(null,$%2?"#1e163b3f":"#fff3d545",$===2?14:7);E(),E()}if(le){let fe=Lt((Math.abs(le.head)-.25)/2.35);if(fe>.001){S(0,0),r.scale(Math.sign(le.head)||1,1);let $=-323+fe*648;x(`M-325 -280L${$+39} -280 Q${$+14} -135 ${$-5} -80 C${$-26} -22 ${$-4} 36 ${$-62} 62 Q${$-94} 75 ${$-107} 262L-328 294Z`,be,Ne,8),x(`M${$-58} -142L${$-84} -82 M${$-42} -134L${$-66} -70`,null,"#faca944f",6),E()}}}if(E(),!Z){let fe=le?Lt((Math.abs(le.head)-.54)/1.31):0,$=le?(126+64*fe)*Ae:103*re,Ee=_i(re)*8;if(S($,Ee),le&&(r.scale(1-.48*fe,1),r.globalAlpha=Lt((2.26-Math.abs(le.head))/.52)),M.whiskers&&x("M-274 62Q-48 233 243 86Q302 66 284 162Q261 347 42 407Q19 408 -28 390Q-203 371 -272 201Q-302 126 -274 62Z",V(-174,153,129,350,"#fcf3de","#c7bfb8","#dedad5"),Ne,12),M.whiskers)for(let oe=0;oe<18;oe++){let De=He(oe*13.142)*187;x(`M${De} ${170+oe*49%87}l${He(oe)*33+13} 57`,null,"#4c35332d",3)}for(let oe of[-1,1]){let De=oe*85,We=-31,ue=vt(oe<0?M.blinkL??Me:M.blinkR??Me),qe=(1-ue)*vt(_e);if(S(De,We),le&&oe*le.headSide>0){let Qe=Lt((Math.abs(le.head)-1.075)/.458);r.scale(1-.85*Qe,1),r.globalAlpha*=1-Qe}let dt=Je(27,54,ne),bt=Je(40,54,ne)*qe,mt=Vn(-_e,ue*.21);if(bt>2&&(b(F*8,0,dt,bt,Ne),ne>.2&&bt>2&&(r.save(),r.globalAlpha*=Lt((ne-.2)/.4),b(F*8,0,dt*ne*.768,bt*ne*.78,gn),b(F*23,-1,14*ne,16*qe*ne,Ne),r.restore())),ne<.98){let Qe=-29*qe*(1-ne)-ne*qe*52;r.save(),r.globalAlpha*=1-Lt((ne-.18)/.57),r.beginPath(),r.moveTo(-47,Qe+14*mt),r.quadraticCurveTo(-3,Qe-59*mt-6,48,Qe+14*mt),r.lineTo(47,Qe+14*mt+7),r.quadraticCurveTo(-2,Qe-59*mt+11,-47,Qe+14*mt+7),_(Ne,Ne,5*(1-ne)),r.restore()}if(M.support&&ue>.52){let Qe=Lt((ue-.52)/.48);x("M-42 "+Qe*4+" Q0 "+-19*Qe+" 42 "+Qe*4,null,Ne,18*Qe)}else ne>.92&&ue>.6&&R(-41,0,41,0,15*Lt((ue-.6)/.4));let ln=J==="confused"||J==="smug"?oe*12:0;r.translate(-oe*10,-72-ee+ln-6*z+3*He(te*4+oe)-4*qe),r.rotate(-oe*ze*.022),x("M-55 3Q-13 -23 20 -13Q42 -8 52 3L51 13L-52 10Z",Ne,Ne,3),E()}if(M.glasses||e==="player"){for(let oe of[-1,1])b(oe*85,-33,81,75,"#bed6ed21",Ne,14),R(oe*85-53,-60,oe*85-31,-81,7,gn);R(-7,-41,7,-41,9)}if(!M.jaw){S(7*F,(e==="holt"||e==="man"?109:80)+z*8);let oe=G+z*(14+12*He(te*24)),De=O+z*(68+16*He(te*21)),We=D*38,ue=-De*.5,qe=De*.5;r.beginPath(),r.moveTo(-oe,-We);let dt=k*Lt((.5-D)*3)*(1-z*.7),bt=Je(.93,1.04,dt),mt=Je(.85,1.05,dt);if(r.bezierCurveTo(-oe*bt,ue-7-We*.08,oe*bt,ue-7-We*.08,oe,-We),r.bezierCurveTo(oe*mt,qe+8+D*21,-oe*mt,qe+8+D*21,-oe,-We),r.closePath(),_(Ne,Ne,6),r.save(),r.clip(),De>28&&b(6,qe+11,oe*.64,De*.29,"#c95962"),k>.16||z>.54){let ln=D>.35,Qe=k*De*.76*(1-z*.78)+z*11;r.globalAlpha=Vn(Lt(k*2),Lt((z-.54)/.38)),r.fillStyle=gn,r.beginPath(),r.moveTo(-oe*.81,ue+3-We*.34),r.quadraticCurveTo(0,ue+3+We*.54,oe*.81,ue+3-We*.34),r.lineTo(oe*.77,ue+Qe-We*.4),r.quadraticCurveTo(0,ue+Qe+We*.91,-oe*.77,ue+Qe-We*.4),r.fill();for(let Mt=-1;Mt<2;Mt++)R(Mt*oe*.42,-78,Mt*oe*.41,85,6);!ln&&z<.3&&R(-oe,1,oe,1,6)}E(),M.beard&&(x("M-94 -4Q-35 -20 -10 -54Q7 -65 30 -47Q68 -17 93 -14Q63 -3 39 -24Q0 -58 -16 -34Q-57 2 -94 -4Z",Ne),x("M-37 34L-17 20L0 25L22 20L34 36L2 52Z",be,Ne,5)),E()}if(E(),e==="man"||e==="holt"){S($,43+z*3);for(let oe of[-1,1])S(0,0),r.scale(oe,1),x("M0 5C29 -14 48 52 89 17C128 -18 98 -35 93 -27C103 -7 67 -12 54 -20Q9 -43 0 -7Z",e==="holt"?"#d96a22":"#271927",Ne,9),E();E()}e==="digger"&&(R($-22,86,$-238,59+12*He(te*4.1),11,"#dd9b39"),b($-241,58+12*He(te*4.1),34,11,"#f2c35d",Ne,4,-.17))}if(we(M,te,re,Z,be),M.foam>.15)for(let fe=-6;fe<=6;fe++){let $=213-fe*fe*1.94,Ee=fe*34,oe=42*M.foam;ce(Ee,$,oe,oe*.9,gn,"#c7c6d2",6),v(Ee-7,$-11,oe*.34,gn)}if(Z||(S(0,-(M.jaw?.strength||0)*52),pe(te,re,M),E()),M.jaw&&Tc(r,M.jaw),M.shockMark>0){let fe=M.shockMark;for(let[$,Ee,oe,De]of[[225,-234,.68,63],[183,-280,.39,86],[267,-202,1.12,53]])S($,Ee,oe),r.scale(fe,fe),x("M-8 -28 L-19 -"+(De+44)+" L16 -"+(De+34)+" L9 -21Z","#ffd574",5,"#73342a"),E()}if(M.sweat>0){let fe=Se?-1:ae||re<0?1:-1;for(let $=0;$<2;$++){let Ee=(te*1.25+$*.46)%1;S(fe*(267+31*He(Ee*_r)),Ee*235-178);let oe=vt(M.sweat)*(.6+.58*He(Ee*_r));r.scale(oe,oe),r.globalAlpha=Lt(Ee*9)*Lt((1-Ee)*7),x("M0 -46Q-47 8 -25 28Q0 51 24 24Q43 1 0 -46Z","#87c9e6","#4c5169",7),R(-15,8,-14,14,7,gn),E()}}if(M.steam>0)for(let fe of[-1,1])for(let $=0;$<3;$++){let Ee=(te*1.83+$/3+.09*fe)%1;S(fe*(250+104*He(Ee*2.35)),-131-304*Ee);let oe=vt(M.steam)*(.46+.89*Ee);r.scale(oe,oe),r.globalAlpha=Lt(Ee*12)*Lt((1-Ee)*3),x("M-68 26C-116 5 -86 -49 -53 -46Q-17 -96 39 -51C95 -62 132 23 62 32Q39 65 -9 36Q-47 53 -68 26Z",V(0,-53,0,46,gn,gn,"#d7d1ec"),"#716279",6),E()}}function L(M={}){let te=M.view,re=M.t||0,Z=te?Math.abs(te.head)>2.68:_i(M.turn||0)>=1.9,se=te?te.side:Z?0:vt(M.turn||0,-1,1),J=M.hatType||(i?"news":a?"bowler":c?"worker":"top"),ge=Cc(l,M.inkCamera,d,p,1.2,.9,M.reflected);if(Rc(h,r,w,ge,2.4),r.lineCap=r.lineJoin="round",M.nape)return Lc(r,M.nape),f.needsUpdate=!0,Ue;let de=typeof M.walk=="number",_e=de?M.walk:0,ee=+!!M.seated,ze=M.lean||0,ne=M.tilt||0,D=e==="man"?211:W?165:176,k=M.hipX!=null?1e3*M.hipX:de?12*He(_e):0,G=-591+(de?21*_t(_e*2):0)-ee*27+(M.crouch||0)*300,O=3*He(re*4.79+D)-3,z=($,Ee)=>[k+$*_t(ze)-Ee*He(ze),G+$*He(ze)+Ee*_t(ze)],F=M.legDir??(te?te.side:se<0?-1:1),K=[];for(let $ of[-1,1]){let Ee=$<0?"L":"R",oe=M[Ee],[De,We]=z(($*.78*(te?te.front:1)+se*(te?.08:.35))*D,-447+O),ue=oe?1e3*oe[0]:De+(te?34*se:0)+$*(te?te.front:1)*(42+6*He(3*re+$))-(de?154*$*He(_e-.31):0),qe=oe?-1e3*oe[1]:-622-(de?73*He(_e)**2:0)-ee*142+5*_t(3*re+$);T[Ee].set(ue*.001,-qe*.001,.012);let dt=ue-De,bt=qe-We,mt=Math.hypot(dt,bt),ln=gu(Vn(0,234**2-.25*mt*mt))+14,Qe=Math.atan2(_i(dt)+22,_i(bt)+37),Mt=M["elbow"+Ee],ut=Mt?Mt[0]*1e3:(De+ue)/2+$*(te?te.front:1)*ln*_t(Qe*.73)-(te?se*58:0),yt=Mt?-Mt[1]*1e3:(We+qe)/2+ln*He(Qe*.73),Qt=(M.steps?$>0:$*se>.1||!te&&Z)?Qr:Ne;K.push(()=>{if(M["noArm"+Ee])return;if(r.beginPath(),r.moveTo(De,We),r.quadraticCurveTo(Je(De,ut,.47)+$*9,Je(We,yt,.47),Je(ut,De,.22),Je(yt,We,.22)),r.quadraticCurveTo(ut,yt,Je(ut,ue,.24),Je(yt,qe,.24)),r.lineTo(ue,qe),M.reaching&&_(null,"#f9b67980",35),_(null,Qt,28),(ae||H||Se)&&(R(De,We,Je(De,ut,.71),Je(We,yt,.71),55,Ne),R(De,We,Je(De,ut,.71),Je(We,yt,.71),39,Se?"#85818d":H?"#ae5342":M.coat>.28?"#60abd0":"#ede7df")),ae&&M.parka){Ic(r,M.parka,Ee,De,We,ut,yt,ue,qe);let St=Ee==="R"?M.parka.farSlip:M.parka.nearSlip,Yt=Ee==="R"?M.parka.farFree:M.parka.nearFree;if(St>.403&&Yt<.096)return;if(St>.315&&Yt<.22){v(ue,qe,38*(1-Lt((St-.315)/.088)+Lt((Yt-.096)/.124)),Qt);return}}if(ae&&M.coat>.12){let St=M.coat*.88;R(De,We,ut,yt,60,Ne),R(ut,yt,Je(ut,ue,St),Je(yt,qe,St),60,Ne),R(De,We,ut,yt,45,"#68bde4"),R(ut,yt,Je(ut,ue,St),Je(yt,qe,St),45,"#68bde4")}if(M.reaching&&Ee==="L"){if(M.reaching.onCoat)return;qo(r,ue,qe,M.reaching.angle,M.reaching.grab);return}if(M.brace&&Ee==="L"){v(ue,qe,38*(1-M.brace),Qt),Ac(r,ue,qe,M.brace);return}v(ue,qe,38,Qt),Se&&$<0&&M.ring!==!1&&(S(ue,qe,Math.atan2(qe-yt,ue-ut)),R(-14,-30,-12,30,10,"#ebac38"),R(-14,-22,-13,-10,5,"#fff6b8"),E());let Un=vt(M["finger"+Ee]||0,0,2);if(Un>0){S(ue,qe,M["fingerAngle"+Ee]||0);let St=vt(Un),Yt=vt(Un-1);R(0,0,-32*Yt,-126*St,28,Qt),Yt&&R(0,-4,61*Yt,-12-103*Yt,28,Qt),E()}})}function Me($){if(M.support){let[Qe,Mt,ut,yt]=M.support[$<0?0:1].map((Un,St)=>Un*(St%2?-1e3:1e3)),Qt=z(51*$,-53);r.beginPath(),r.moveTo(...Qt),r.lineTo(Je(Qt[0],Qe,.83),Je(Qt[1],Mt,.83)),r.quadraticCurveTo(Qe,Mt,Je(Qe,ut,.13),Je(Mt,yt,.13)),r.lineTo(ut,yt),r.lineTo(ut+($>0?52:-36),yt+($>0?6:-35)),_(null,$<0?Ne:Qr,29);return}if(M.steps){let Qe=M.steps[$>0?1:0],Mt=k+68*$*(Qe.depth?.64:1),ut=G-43,yt=Qe.x*1e3,Qt=-Qe.y*1e3,Un=Qe.depth?1:$*.82,St=Je((M.feet?.[$>0?1:0]?.[0]??.11*$)*1e3,yt,Qe.weight),Yt=Je(-14-(M.feet?.[$>0?1:0]?.[1]??0)*1e3,Qt,Qe.weight),vs=M.parka&&$>0?M.parka.kick:0,Zr=Je(Mt,St,.465)+(Qe.depth?1:$*.52)*(46+142*Qe.high+53*Qe.lift)*Qe.weight+(1-Qe.weight)*(62+42*vs),Xr=Math.max(ut+61,Je(ut,Yt,.476)-Qe.weight*(Qe.high*78+18*Qe.lift)-vs*153),il=vt(1.7*Qe.lift)*Qe.weight;r.beginPath(),r.moveTo(Mt,ut),r.quadraticCurveTo(Je(Mt,Zr,.55),Je(ut,Xr,.53),Je(Zr,Mt,.139),Je(Xr,ut,.139)),r.quadraticCurveTo(Zr,Xr,Je(Zr,St,.127),Je(Xr,Yt,.127)),r.lineTo(St,Yt),r.lineTo(St+Un*(66-23*il),Yt+il*57*(1-Qe.phase*1.35)-4*Qe.high+vs*46),M.reaching&&_(null,"#f9b67973",35),_(null,$<0?Ne:Qr,28);return}let Ee=$*He(_e),oe=de?Vn(0,$*_t(_e)):0;if(M.low){let Qe=k+62*$,Mt=G-47,ut=M.feet[$>0?1:0],yt=1e3*ut[0],Qt=-1e3*ut[1]-14,Un=Qe+61+37*_t(re*15*$),St=Qt-45-49*(1+$*He(16*re));x("M"+Qe+" "+Mt+" Q"+(Un+43)+" "+(St-19)+" "+Un+" "+St+" L"+yt+" "+Qt+" l-56 -6",null,$<0?Ne:Qr,28);return}let De=M.feet?.[$>0?1:0],We=k+74*$*(te?te.front+.49*te.side*te.side:1),ue=G-47,qe=De?De[0]*1e3:$*(ee?70:96)*(te?te.front+.83*te.side*te.side:1)+(de?183*Ee:0)+(ee?80*F:0),dt=De?-De[1]*1e3-16:-16-oe*102-ee*(46+19*_t(re*4+$)),bt=ee?M.feet?114:178:56+106*oe+Vn(0,(560-(dt-ue))*.36),mt=Je(We,qe,.49)+F*bt,ln=Je(ue,dt,ee?.31:.49);r.beginPath(),r.moveTo(We,ue),r.bezierCurveTo(We+F*bt*.43,ue+96,mt,ln-93,mt,ln),r.bezierCurveTo(mt,ln+92,qe,dt-93,qe,dt),r.lineTo(qe+F*(ee?48:51),dt+oe*21+ee*22),_(null,$*se>.1?Qr:Ne,27)}let be=se<0?-1:1;if(e==="hero"||e==="mage"){S(k,G,ze);let $=-(se||.23)*93+43*He(re*4.25+(de?_e:0));x(`M-156 -531 Q-184 -222 ${$-229} 161Q${$-105} 137 ${$} 187Q${$+129} 169 ${$+236} 155Q168 -173 155 -526Z`,"#a33128",Ne,16),x(`M${$-208} 129Q${$-137} 99 ${$} 154L${$+205} 132`,null,"#f59643",11),E()}W&&ie(k,G,M,se,se<0?-1:1),!ee&&!W&&!M.noLegs&&(Me(-be),M.support||Me(be));let Ie=se>0?1:0,xe=M.parka||M.reaching?!0:M.steps?M.steps[0].depth&&M.steps[0].weight>.99:te?_i(se)>.32||te.front<0:Z||_i(se)>.47&&!M[Ie?"R":"L"],le=te?te.front<-.72:Z;xe&&!M.frontFar&&K[Ie](),le&&K[1-Ie](),M.parka&&es(r,M.parka,"back"),S(k,G,ze),g(D,se,M,Z),E(),M.support&&Me(be),M.parka&&es(r,M.parka,"front"),ee&&!W&&!M.noLegs&&(Me(-be),Me(be));let Ae=M.neckDetail?1:0;if(Ae){if(S(k,G,ze),x("M-92 -624L-84 -468 Q-2 -426 86 -472 L88 -624Z",V(-86,-486,78,-501,"#b7a4aa","#efdbcf","#e2c6c2","#a999a3"),Ne,11),M.thread){r.save(),r.beginPath(),r.rect(-81,-590,161,134),r.clip(),r.globalAlpha=vt(M.thread);let $=1-(M.taut||0),Ee=(M.threadMotion||0)*127;S(-63,Ee);let oe="M7 -593 C"+-17*$+" -518 "+(4+$*43*He(re*6))+" -532 8 -490 Q"+-26*$+" -466 8 -439";x(oe,null,"#7c554f77",17),x(oe,null,"#ffeece",11),r.shadowBlur=10*ge.pp/1e3,r.shadowColor="#fff7e2",x(oe,null,"white",6),E(),E()}E()}let[Pe,fe]=z(0,-829+O-Ae*61);return S(Pe,fe,ne+ze*.68+(de?.027*He(_e-.49):.007*He(re*3.1))),y(M,re,te?te.headSide:se,Z,J),E(),(e==="hero"||e==="mage")&&Z&&(S(k,G,ze),x("M-161 -517L-128 -457L-94 -474Q-68 -318 -172 70Q0 24 174 72Q110 -242 104 -477L170 -501Z","#c64032",Ne,10),x("M-148 45Q0 -4 157 45",null,Oc,10),E()),(!xe||M.frontFar)&&K[Ie](),le||K[1-Ie](),M.parka&&es(r,M.parka,"grip"),f.needsUpdate=!0,Ue}let P={},C=0,A=-1,j=null;function U(M){if(t==="screen"&&!P.cameraMode||P.screenLocked)return Ue;let te=Dc(l,M,P);if(j&&A===C&&Math.abs(te.bearing-j.bearing)<1e-8)return Ue;l.rotation.y=te.bearing,l.updateWorldMatrix(!0,!0);let re={...P,view:te};return re.gripL&&(re.L=ts(l,M,re.gripL)),re.gripR&&(re.R=ts(l,M,re.gripR)),A=C,j=te,L(re)}function Q(M={}){return P=M,C++,M.camera?U(M.camera):L(t==="screen"?M:{...M,view:j??void 0})}function ve(M={}){return P={...M,screenLocked:!0},C++,j=null,L(P)}function q(M,te={}){return P={...te,cameraMode:!0},C++,U(M)}w.onBeforeRender=(M,te,re)=>U(re),l.userData.prepareInk=U;let Ue={root:l,canvas:h,plane:w,pose:Q,poseScreen:ve,poseFromCamera:q,updateView:U,get view(){return j},hand:M=>T[M==="L"||M===-1?"L":"R"].clone(),dispose(){w.geometry.dispose(),m.dispose(),f.dispose()}};return Q()}var zc=s=>Math.atan2(Math.sin(s),Math.cos(s));function vu(s,e,t){let n=zc(s-t),i=zc(e-t),a=Math.sin(n),o=Math.cos(n);return{bearing:t,body:n,head:i,side:a,front:o,headSide:Math.sin(i),headFront:Math.cos(i),farArm:a>0?"R":"L"}}function Fc(s,e,t={}){let n=s.position.clone();e.getWorldPosition(n),s.parent&&s.parent.worldToLocal(n),n.sub(s.position),e.isOrthographicCamera&&(e.getWorldDirection(n).negate(),s.parent&&n.transformDirection(s.parent.matrixWorld.clone().invert()));let i=Math.atan2(n.x,n.z),a=t.bodyYaw??s.userData.bodyYaw??0,o=t.headYaw??a+(t.neckYaw??0);return vu(a,o,i)}function $o(s,e,t){let n=s.worldToLocal(t.clone()),i=s.position.clone();if(e.isOrthographicCamera)return[n.x,n.y];e.getWorldPosition(i),s.worldToLocal(i);let a=i.z-n.z;if(Math.abs(a)<1e-5)throw RangeError("contact behind projection plane");let o=i.z/a;return[i.x+(n.x-i.x)*o,i.y+(n.y-i.y)*o]}function Bc(s,e){let t=Math.asin(Math.max(-1,Math.min(1,s)))-e,n=Math.cos(t)<0;return{back:n,u:Math.sin(t)*(n?-1:1)}}var Be="#2b1c28",Vc="#453441";var Gc="#efba52",Gn="#fffdfb",{sin:nt,cos:In,abs:bi,min:xu,max:ti,sqrt:yu,PI:is}=Math,zt=(s,e=0,t=1)=>ti(e,xu(t,s)),kt=(s,e,t)=>s+(e-s)*t,an=s=>zt(s)**2*(3-2*zt(s)),rs={neutral:[.69,0,0,0,0,0,29,7],calm:[.38,1,1,0,.24,0,28,5],angry:[.68,-9,21,0,-.23,1,65,68],effort:[.47,-8,18,0,-.1,.94,60,30],smug:[.55,5,4,0,.25,0,31,5],smile:[.78,4,0,0,.62,0,49,6],grin:[1,9,1,1,1,1,89,35],shock:[1,20,-7,1,-.28,0,32,55],worried:[.96,12,-16,0,-.47,0,40,13],sad:[.46,4,-18,0,-.63,0,40,7],confused:[.61,8,-2,0,-.12,0,27,9],laugh:[-.92,12,2,0,1,0,76,62],joy:[-1,8,1,0,.9,0,54,10],sip:[.03,1,-2,0,.06,0,19,17],chew:[-.83,4,-2,0,.12,0,27,6],grouch:[.52,-10,11,0,-.17,0,19,5],shut:[.01,-4,19,0,-.31,0,26,6],gap:[1,8,-2,0,1,1,86,33],sly:[.54,1,4,0,1,1,87,29]};function Hc(s,e="player",{space:t="world",resolution:n=1024}={}){let i=e==="engineer",a=e==="boss",o=e==="tycoon",c=e==="worker",l=new s.Group;l.name="hat/"+e;let h=inkElement("canvas"),r=h.getContext("2d"),d=h.width=h.height=n,p=new s.CanvasTexture(h);p.colorSpace=s.SRGBColorSpace,p.generateMipmaps=!0,p.minFilter=s.LinearMipmapLinearFilter;let f=new s.MeshBasicMaterial({map:p,side:s.DoubleSide,transparent:!0,alphaTest:.07,toneMapped:!1});f.forceSinglePass=!0;let m=new s.Mesh(new s.PlaneGeometry(2.4,2.4),f);m.position.y=.9,m.castShadow=!0,m.userData.ink=!0,l.add(m);let w={L:new s.Vector3,R:new s.Vector3};function T(u,g,y=1){u&&(r.fillStyle=u,r.fill()),g&&y&&(r.lineWidth=y,r.strokeStyle=g,r.stroke())}function _(u,g,y,L,P,C,A,j=0){r.beginPath(),r.ellipse(u,g,ti(.01,y),ti(.01,L),j,0,2*is),T(P,C,A)}function b(u,g,y,L=Be,P,C){_(u,g,y,y,L,P,C)}function v(u,g,y,L){let P=new Path2D(u);return g&&(r.fillStyle=g,r.fill(P)),y&&L&&(r.strokeStyle=y,r.lineWidth=L,r.stroke(P)),P}function x(u,g,y,L,P,C=Be){r.beginPath(),r.moveTo(u,g),r.lineTo(y,L),T(null,C,P)}function R(u,g,y,L,...P){let C=r.createLinearGradient(u,g,y,L);return P.forEach((A,j)=>C.addColorStop(j/(P.length-1),A)),C}function V(u,g,y=10){b(u,g,y,Gc,Be,4),b(u-2,g-2,y*.46,"#fff2bc")}function N(u,g,y=0){r.save(),r.translate(u,g),r.rotate(y)}function S(){r.restore()}let E={player:"#d1e6d9",artist:"#243870",hero:"#135366",mage:"#21636c",trainer:"#16797f",merchant:"#974a39",boyL:"#fff3c8",boyR:"#3172c7",holt:"#302938",wife:"#652850",digger:"#53647d",sleeper:"#fdf2d5",doc:"#83c8dd",example:"#b7d1d6",man:"#bc3c33",woman:"#35745a",extra:"#337663",gold:"#bf7624",boy:"#76568b"},X=["wife","woman","gold"].includes(e);function W(u,g,y){if(e==="hero"||e==="mage"||e==="trainer"){let L=e==="trainer"?"#ffb438":"#e54832",P=e==="trainer"?"#ffdf64":"#ffb13f";v("M-196 -546L0 -528L191 -556L193 -479Q46 -357 -35 -401Q-143 -419 -196 -501Z",L,Be,12),v("M-152 -491Q0 -389 163 -486",null,P,9),y||(v("M-22 -400L-101 -238L-52 -245L-24 -218L10 -401Z M15 -400L45 -296L111 -314L55 -422Z",L,Be,9),v("M-147 -424L36 -326L164 -442L175 -388L38 -273L-155 -359Z","#714126",Be,7),b(39,-305,28,"#ffb849",Be,7),b(40,-305,14,"#24c7aa")),v("M-195 -158Q12 -104 199 -158L199 -96Q0 -60 -197 -98Z","#523241",Be,11),y||v("M-41 -141H41V-77H-41Z","#f0b354",Be,8);return}if(["boyL","boyR"].includes(e)){x(-183,-70,183,-70,19,"#10193c40"),y||(v("M-115 -560Q0 -382 115 -560",null,e==="boyL"?"#235055":"#f3bb57",25),v("M24 -352L121 -352L121 -274Q76 -249 24 -274Z",e==="boyR"?"#185490":"#e7a848",Be,6),x(26,-339,118,-339,9,Gn));return}if(["player","artist"].includes(e)&&!y){let L=e==="player",P=L?"#b2d8d0":"#485f95";v("M-153 -537L-95 -555L0 -482L97 -558L149 -530L87 -405L1 -469L-86 -407Z",P,Be,9),x(0,-473,0,0,5,"#30192773");for(let C=0;C<5;C++)b(7,-403+C*83,10,L?"#f5edd6":"#bacbd3",Be,4);v("M45 -346L152 -346L145 -237L91 -218L44 -240Z",P,Be,6),x(44,-318,147,-318,4,Be),x(100,-259,123,-259,4,"#fff5d080"),L||(x(66,-355,66,-406,13,"#eda748"),x(82,-354,82,-392,15,"#eb695b"));return}if(["digger","sleeper","doc","example"].includes(e))for(let L=-6;L<=6;L++)x(L*34,-609,L*34,-12,9,e==="sleeper"?"#ca916c85":"#eaf6ff76"),x(L*34+8,-609,L*34+8,-12,3,"#20133455");if(y){v("M-196 -525Q0 -445 196 -525",null,"#27172888",8),x(0,-498,0,0,4,"#29132a54");return}if(e==="holt")v("M-113 -583L0 -147L118 -583Z","#fbf7da",Be,11),v("M-139 -581L-155 -442L-103 -424L-133 -392L0 -116L-74 -564Z M138 -581L153 -442L100 -422L122 -391L0 -116L78 -564Z","#47434d",Be,8),v("M-80 -483L-5 -445L78 -483L75 -399L0 -434L-81 -398Z",Be),b(0,-440,13,"#c79855",Be,5),v("M77 -318l27 -19l15 13l16 -7v14Z","#dfd1c6");else if(e==="wife"){v("M-160 -498Q0 -324 160 -498 M-158 -481Q0 -311 158 -481",null,"#db9d6d",8),_(0,-416,35,42,"#edc276",Be,5),_(0,-416,20,28,"#287772",Be,5),b(-8,-427,8,Gn);for(let L=0;L<4;L++)V(0,-329+L*69,10);v("M-183 -101Q0 -65 183 -101L168 -43Q0 -12 -168 -43Z","#411433",Be,7)}else{v("M-143 -575Q-138 -455 -22 -429L0 -488L30 -425Q131 -454 147 -578L92 -599L0 -522L-109 -598Z",e==="digger"?"#8f714c":"#f1e1cc",Be,6),x(0,-466,0,-12,6,"#180d243f");for(let L=0;L<5;L++)V(0,-385+L*75,9);(e==="doc"||e==="digger"||e==="man")&&(v("M46 -331L146 -331L136 -224L95 -209L50 -224Z",e==="man"?"#9a2c2d":"#41638255",Be,5),x(46,-307,142,-307,6,"#fffada")),e==="woman"&&(v("M-167 -455L79 -39L164 -82L-126 -516Z","#354757",Be,8),x(-152,-460,90,-70,5,"#b4cec7"))}}function ae(u,g,y,L,P){let C=-g-52-(typeof y.walk=="number"?17*In(2*y.walk):0);N(u,g);let A=P,j=+!!y.seated,U=P*j*76+L*27+(typeof y.walk=="number"?45*nt(y.walk):0),Q=e==="woman"?"#d5817c":e==="gold"?"#d79335":"#692850",ve=new Path2D("M-138 -154Q-195 -28 "+(U-228)+" "+(C-16)+"Q"+U+" "+(C+23)+" "+(U+227)+" "+(C-16)+"Q215 -65 144 -155Z");r.fillStyle=R(-224,70,230,30,"#361635",Q,Q,"#512447"),r.fill(ve),r.lineWidth=21,r.strokeStyle=Be,r.stroke(ve),r.save(),r.clip(ve);for(let q=-3;q<=3;q++)r.beginPath(),r.moveTo(q*34,-111),r.quadraticCurveTo(q*47+U*.45,C*.52,U+q*61,C),T(null,q%2?"#ffffff19":"#230d2b37",14);r.beginPath(),r.moveTo(U-240,C-54),r.quadraticCurveTo(U,C-12,U+246,C-54),T(null,"#f3c586a9",10),S(),S()}function H(u,g,y,L,P){if(e==="sleeper"||e==="extra"){let C=zt(u.capDrop||0);N(0,-194+C*214,.015+.045*nt(g*4.5)+C*.074+(u.hatTilt||0));let A=e==="extra"?"#27774a":"#b5293e",j=v("M-295 -11C-242 -272 97 -263 219 -147C301 -95 321 -5 389 46L346 96L217 12Z",A,Be,18);r.save(),r.clip(j);for(let Q=-5;Q<=6;Q++)N(Q*69,0,-.17+Q*.046),v("M-18 83L-16 -268L17 -268L20 83Z","#ffe3bd"),S();S();let U=nt(g*5.7)*11+C*12;x(369,64,376+U,110,16,Be),b(376+U,119,51,A,Be,13),b(361+U,103,10,"#ffc896"),v("M-299 -66Q0 -88 295 -57L306 53Q-20 23 -313 54Z",R(-310,0,302,0,"#c79282","#fff4d8","#fff3cc","#c18871"),Be,15);for(let Q=-9;Q<=9;Q++)x(31*Q,-43,31*Q,12,4,"#7c3d3833");S()}else if(e==="digger")N(0,-236,(u.hatTilt||0)-.044),_(0,51,426,55,"#8e542c",Be,22),v("M-225 30Q-204 -187 -162 -191Q10 -216 181 -184Q204 -166 225 33Z",R(-215,0,206,0,"#71351d","#bd7c3b","#925630","#502c20"),Be,16),v("M-219 -36Q30 1 217 -33L225 27Q0 68 -227 26Z","#412636",Be,10),V(128,5,21),S();else if(e==="doc"){N(85*y,-179,.02+.09*nt(g*5));for(let C of[-1,1])_(C*79,0,66,59,"#aed8ff3b",Be,12),x(C*79-27,-9,C*79-5,-38,9,Gn);x(-14,0,14,0,12),S()}else if(e==="woman"||e==="gold")for(let C=-6;C<=6;C++){let A=C*.19;_(nt(A)*273,-In(A)*260,40,34,"#724434",Be,8,A),x(nt(A)*273-11,-In(A)*260-15,nt(A)*273+4,-In(A)*260-9,5,"#e7bd797e")}e==="wife"&&u.band>0&&u.band<1&&(r.save(),r.beginPath(),r.ellipse(0,2,306,277,0,0,2*is),r.clip(),N(0,-420+840*u.band,.116),r.globalCompositeOperation="screen",r.fillStyle=R(0,-76,0,76,"#b4d2ff00","#d0e1ff72","#d0ebff87","#a0c6ff00"),r.fillRect(-390,-77,780,155),S(),S())}let Se=new Map;function Re(u,g,y){let L=JSON.stringify([u,g.color,g.labour,g.plaid,g.braces]);if(!Se.has(L)){let U=r,Q=[!1,!0].map(ve=>{let q=inkElement("canvas");return q.width=u*2,q.height=666,r=q.getContext("2d"),r.translate(u,624),r.lineJoin="round",r.lineCap="round",ye(u,0,g,ve,!0),r=U,q});Se.set(L,Q)}let P=Se.get(L),C=g.color||E[e]||"#615478",A=new Path2D(`M${-u+65} -594Q0 -654 ${u-65} -594C${u+6} -545 ${u+91} -14 ${u-53} 0Q0 20 ${53-u} 0C${-u-91} -14 ${-u-6} -545 ${65-u} -594Z`);r.save(),r.clip(A),r.fillStyle=C,r.fillRect(-u-12,-640,u*2+24,693);for(let U=-u;U<u;U+=2){let{back:Q,u:ve}=Bc((U+1)/u,y.body),q=P[+Q];r.drawImage(q,zt((1+ve)*u-1,0,2*u-2),0,2,666,U-1,-624,4.1,666)}let j=Math.abs(y.side);if(j>.12){r.globalAlpha=an((j-.12)*2)*.74;let U=-Math.sign(y.side)*y.front*u;v(`M${U*.65} -565 Q${U*1.12} -306 ${U*.93} -46`,null,"#2413268a",6),v(`M${U*.65+6} -565 Q${U*1.12+7} -306 ${U*.93+6} -46`,null,"#fff6ca68",3),r.globalAlpha=1}r.fillStyle=R(-u,-305,u,-305,"#1d0e262b","#fff5dc27","#ffffff09","#1e0f2219","#1a0b294d"),r.fillRect(-u-15,-630,2*u+30,680),v(`M${30-u} -468Q${-u-3} -370 ${-u+10} -179`,null,"#fff2c482",7),r.restore(),r.lineWidth=28,r.strokeStyle=Be,r.stroke(A)}function ye(u,g,y,L,P=!1){if(y.view&&!P)return Re(u,y,y.view);let C=y.color||E[e]||"#615478";if(P)r.save(),r.fillStyle=C,r.fillRect(-u,-624,2*u,666);else{let A=v(`M${-u+65} -594Q0 -654 ${u-65} -594C${u+6} -545 ${u+91} -14 ${u-53} 0Q0 20 ${53-u} 0C${-u-91} -14 ${-u-6} -545 ${65-u} -594Z`,C,Be,29);r.save(),r.clip(A)}r.fillStyle=R(-u,-280,u,-280,"#ffffff09","#ffffff2a","#ffffff05","#1604141d","#150a193e"),r.fillRect(-u-60,-620,u*2+120,700);for(let A=0;A<116;A++)b(-u+A*79.65%(2*u),-570+A*A*31.7%560,3+A%3,A%3?"#1e092114":"#ffffff21");P||v(`M${30-u} -468Q${-u-3} -370 ${-u+10} -179`,null,"#fff2c482",7),N(g*u*.61,0),W(u,y,L),S(),S()}function Fe(u,g,y,L,P){let C=u.emotion||"neutral",A=u.from||"neutral",j=(rs[C]||rs.neutral).map((D,k)=>kt((rs[A]||rs.neutral)[k],D,zt(u.faceMix??1))),[U,Q,ve,q,Ue,M,te,re]=j,Z=zt(u.voice||0),se=zt(u.look??y,-1,1),J=(g+({player:.42,artist:1.04,hero:.61,mage:.55,boyL:.38,boyR:1.19,trainer:2.08,merchant:1.91,holt:.86,wife:.19,doc:.63,digger:1.55,woman:1.3,man:.45,extra:1.22}[e]||0))%3.14,ge=zt(u.blink??ti(an(1-bi(J-.21)/.095),an(1-bi(J-2.03)/.079))),de=u.hair||{player:"#2f303d",artist:"#242237",hero:"#753521",mage:"#753521",boyL:"#642f22",boyR:"#313043",trainer:"#66352b",merchant:"#703f23",holt:"#d76a25",doc:"#2a2330",wife:"#271e31",woman:"#693729",digger:"#c59259",extra:"#935834"}[e]||"#342630";e==="wife"&&(N(-129*y,-259,-.12),_(0,0,124,104,R(-108,-92,86,75,"#56405b","#22152c","#322038"),Be,19),v("M-87 -32Q-50 -86 43 -58 M-82 -9 Q22 -58 92 -8",null,"#cea5b34f",8),x(-144,57,139,-51,12,"#ffc056"),V(145,-55,23),S()),e==="boyR"&&(N(-88-51*y,-215,-.1+.043*nt(g*6)),v("M-87 30Q-132 -52 -174 -69Q-114 -87 -60 -54Q-127 -107 -132 -131Q-41 -122 13 -59L-4 -113Q74 -84 87 30Z",de,Be,16),v("M-88 -98Q-41 -81 -5 -41M-115 -53L-71 -36",null,"#9899b0",7),S()),_(0,8,316,291,Be);let _e=r.createRadialGradient(-32,-56,147,0,1,297);_e.addColorStop(0,Gn),_e.addColorStop(.64,"#fcf9f8"),_e.addColorStop(1,"#d7cdd7");let ee=u.view,ze=ee?ee.headSide:y,ne=ee?Math.abs(ze):0;if(_(0,-2,299,267,L?de:_e),r.save(),r.clip(),L)for(let D=-6;D<=6;D++)v(`M${35*D} -127q${13*D} 91 ${9*D} 177`,null,"#17081938",7);else{if(u.blush>0){let D=290-620*zt(u.blush),k=(G,O)=>{r.beginPath(),r.moveTo(-320,305);for(let z=-320;z<=330;z+=13)r.lineTo(z,D+G+9*nt(15*g+.025*z)+6*nt(.047*z-g*9));r.lineTo(330,305),T(O)};if(k(-8,"#ce96ed"),k(3,R(-235,-223,180,224,"#ad5ce2","#a145cb","#682079")),u.blush<.9)for(let G=0;G<7;G++){let O=nt(100*G)*237,z=D+17+(G*33+1700-g*94)%210;b(O,z,5+G%3,"#e1a3ff3a","#f7ccfeab",3)}}{N(y*89,0);let D=v(e==="artist"?"M-350 75L-218 -72L-202 -38Q-158 -46 -64 -123L-104 -67L96 -145Q124 -103 223 -71L194 -112L347 -22L345 -322L-345 -345Z":e==="boyR"?"M-380 80L-248 -105L-152 -98L-87 -159L14 -96L76 -152L154 -84L195 -106L337 7L367 -329L-362 -348Z":e==="player"?"M-328 9L-263 -83Q-154 -74 -64 -149L-85 -113L-3 -148L87 -120L59 -166Q122 -80 261 -84L337 7L359 -344L-366 -344Z":"M-365 12C-269 21 -193 -65 -121 -107Q-44 -139 -33 -198Q76 -129 156 -120Q282 -115 297 -18L424 -55L350 -352L-373 -329Z",de,Be,11);r.save(),r.clip(D);for(let k=0;k<5;k++)r.beginPath(),r.moveTo(-265,-51-k*29),r.quadraticCurveTo(-40,-117-k*48,-32,-234-k*18),r.quadraticCurveTo(53,-176-k*23,303,-78-k*40),T(null,k%2?"#1e163b3f":"#fff3d545",k===2?14:7);S(),S()}if(ee){let D=an((Math.abs(ee.head)-.25)/2.35);if(D>.001){N(0,0),r.scale(Math.sign(ee.head)||1,1);let k=-323+D*648;v(`M-325 -280L${k+39} -280 Q${k+14} -135 ${k-5} -80 C${k-26} -22 ${k-4} 36 ${k-62} 62 Q${k-94} 75 ${k-107} 262L-328 294Z`,de,Be,8),v(`M${k-58} -142L${k-84} -82 M${k-42} -134L${k-66} -70`,null,"#faca944f",6),S()}}}if(S(),!L){let D=ee?an((Math.abs(ee.head)-.54)/1.31):0,k=ee?(126+64*D)*ze:103*y,G=bi(y)*8;if(N(k,G),ee&&(r.scale(1-.48*D,1),r.globalAlpha=an((2.26-Math.abs(ee.head))/.52)),u.whiskers&&v("M-274 62Q-48 233 243 86Q302 66 284 162Q261 347 42 407Q19 408 -28 390Q-203 371 -272 201Q-302 126 -274 62Z",R(-174,153,129,350,"#fcf3de","#c7bfb8","#dedad5"),Be,12),u.whiskers)for(let le=0;le<18;le++){let Ae=nt(le*13.142)*187;v(`M${Ae} ${170+le*49%87}l${nt(le)*33+13} 57`,null,"#4c35332d",3)}for(let le of[-1,1]){let Ae=le*85,Pe=-31,fe=zt(le<0?u.blinkL??ge:u.blinkR??ge),$=(1-fe)*zt(U);if(N(Ae,Pe),ee&&le*ee.headSide>0){let ue=an((Math.abs(ee.head)-1.075)/.458);r.scale(1-.85*ue,1),r.globalAlpha*=1-ue}let Ee=kt(27,54,q),oe=kt(40,54,q)*$,De=ti(-U,fe*.21);if(oe>2&&(_(se*8,0,Ee,oe,Be),q>.06&&(_(se*8,0,Ee*q*.768,oe*q*.78,Gn),_(se*23,-1+(u.down||0)*13,14*q,16*$*q,Be))),q<.98){let ue=-29*$*(1-q);r.beginPath(),r.moveTo(-47,ue+14*De),r.quadraticCurveTo(-3,ue-59*De-6,48,ue+14*De),r.lineTo(47,ue+14*De+7),r.quadraticCurveTo(-2,ue-59*De+11,-47,ue+14*De+7),T(Be,Be,5*(1-q))}q>.92&&fe>.6&&x(-41,0,41,0,15*an((fe-.6)/.4));let We=C==="confused"||C==="smug"?le*12:0;r.translate(-le*10,-72-Q+We-6*Z+3*nt(g*4+le)-4*$),r.rotate(-le*ve*.022),v("M-55 3Q-13 -23 20 -13Q42 -8 52 3L51 13L-52 10Z",Be,Be,3),S()}if(u.glasses||e==="player"){for(let le of[-1,1])_(le*85,-33,81,75,"#bed6ed21",Be,14),x(le*85-53,-60,le*85-31,-81,7,Gn);x(-7,-41,7,-41,9)}N(7*se,(e==="holt"||e==="man"?109:80)+Z*8);let O=te+Z*(11+7*nt(g*22)),z=re+Z*(47+9*nt(g*18)),F=Ue*38,K=-z*.5,Me=z*.5;r.beginPath(),r.moveTo(-O,-F);let be=M*an((.5-Ue)*3)*(1-Z*.7),Ie=kt(.93,1.04,be),xe=kt(.85,1.05,be);if(r.bezierCurveTo(-O*Ie,K-7-F*.08,O*Ie,K-7-F*.08,O,-F),r.bezierCurveTo(O*xe,Me+8+Ue*21,-O*xe,Me+8+Ue*21,-O,-F),r.closePath(),T(Be,Be,6),r.save(),r.clip(),z>28&&_(6,Me+11,O*.64,z*.29,"#c95962"),M>.16||Z>.54){let le=Ue>.35,Ae=M*z*.76*(1-Z*.78)+Z*11;r.globalAlpha=ti(an(M*2),an((Z-.54)/.38)),r.fillStyle=Gn,r.beginPath(),r.moveTo(-O*.81,K+3-F*.34),r.quadraticCurveTo(0,K+3+F*.54,O*.81,K+3-F*.34),r.lineTo(O*.77,K+Ae-F*.4),r.quadraticCurveTo(0,K+Ae+F*.91,-O*.77,K+Ae-F*.4),r.fill();for(let Pe=-1;Pe<2;Pe++)x(Pe*O*.42,-78,Pe*O*.41,85,6);!le&&Z<.3&&x(-O,1,O,1,6)}if(S(),u.beard&&(v("M-94 -4Q-35 -20 -10 -54Q7 -65 30 -47Q68 -17 93 -14Q63 -3 39 -24Q0 -58 -16 -34Q-57 2 -94 -4Z",Be),v("M-37 34L-17 20L0 25L22 20L34 36L2 52Z",de,Be,5)),S(),S(),e==="man"||e==="holt"){N(k,43+Z*3);for(let le of[-1,1])N(0,0),r.scale(le,1),v("M0 5C29 -14 48 52 89 17C128 -18 98 -35 93 -27C103 -7 67 -12 54 -20Q9 -43 0 -7Z",e==="holt"?"#d96a22":"#271927",Be,9),S();S()}e==="digger"&&(x(k-22,86,k-238,59+12*nt(g*4.1),11,"#dd9b39"),_(k-241,58+12*nt(g*4.1),34,11,"#f2c35d",Be,4,-.17))}if(H(u,g,y,L,de),u.sweat>0){let D=y<0?1:-1;for(let k=0;k<2;k++){let G=(g*1.25+k*.46)%1;N(D*(267+31*nt(G*is)),G*235-178);let O=zt(u.sweat)*(.6+.58*nt(G*is));r.scale(O,O),v("M0 -46Q-47 8 -25 28Q0 51 24 24Q43 1 0 -46Z","#87c9e6","#4c5169",7),x(-15,8,-14,14,7,Gn),S()}}if(u.steam>0)for(let D of[-1,1])for(let k=0;k<3;k++){let G=(g*1.83+k/3+.09*D)%1;N(D*(250+104*nt(G*2.35)),-131-304*G);let O=zt(u.steam)*(.46+.89*G);r.scale(O,O),r.globalAlpha=an(G*12)*an((1-G)*3),v("M-68 26C-116 5 -86 -49 -53 -46Q-17 -96 39 -51C95 -62 132 23 62 32Q39 65 -9 36Q-47 53 -68 26Z",R(0,-53,0,46,Gn,Gn,"#d7d1ec"),"#716279",6),S()}}function ce(u={}){let g=u.view,y=u.t||0,L=g?Math.abs(g.head)>2.68:bi(u.turn||0)>=1.9,P=g?g.side:L?0:zt(u.turn||0,-1,1),C=u.hatType||(i?"news":a?"bowler":c?"worker":"top");r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,d,d),r.setTransform(d/2400,0,0,d/2400,d*.5,d*.875),r.lineCap=r.lineJoin="round";let A=typeof u.walk=="number",j=A?u.walk:0,U=+!!u.seated,Q=u.lean||0,ve=u.tilt||0,q=e==="man"?211:X?165:176,Ue=A?12*nt(j):0,M=-591+(A?21*In(j*2):0)-U*27+(u.crouch||0)*300,te=3*nt(y*4.79+q)-3,re=(D,k)=>[Ue+D*In(Q)-k*nt(Q),M+D*nt(Q)+k*In(Q)],Z=u.legDir??(g?g.side:P<0?-1:1),se=[];for(let D of[-1,1]){let k=D<0?"L":"R",G=u[k],[O,z]=re((D*.78*(g?g.front:1)+P*(g?.08:.35))*q,-447+te),F=G?1e3*G[0]:O+(g?34*P:0)+D*(g?g.front:1)*(42+6*nt(3*y+D))-(A?154*D*nt(j-.31):0),K=G?-1e3*G[1]:-622-(A?73*nt(j)**2:0)-U*142+5*In(3*y+D);w[k].set(F*.001,-K*.001,.012);let Me=F-O,be=K-z,Ie=Math.hypot(Me,be),xe=yu(ti(0,234**2-.25*Ie*Ie))+14,le=Math.atan2(bi(Me)+22,bi(be)+37),Ae=(O+F)/2+D*(g?g.front:1)*xe*In(le*.73)-(g?P*58:0),Pe=(z+K)/2+xe*nt(le*.73),fe=D*P>.1||!g&&L?Vc:Be;se.push(()=>{if(u["noArm"+k])return;r.beginPath(),r.moveTo(O,z),r.quadraticCurveTo(kt(O,Ae,.47)+D*9,kt(z,Pe,.47),kt(Ae,O,.22),kt(Pe,z,.22)),r.quadraticCurveTo(Ae,Pe,kt(Ae,F,.24),kt(Pe,K,.24)),r.lineTo(F,K),T(null,fe,28),["boyR","wife","player","artist"].includes(e)&&(x(O,z,kt(O,Ae,.71),kt(z,Pe,.71),55,Be),x(O,z,kt(O,Ae,.71),kt(z,Pe,.71),39,e==="boyR"?"#3278cb":e==="wife"?"#e7a331":e==="artist"?"#364976":"#c7e1d6")),b(F,K,38,fe);let $=zt(u["finger"+k]||0,0,2);if($>0){N(F,K,u["fingerAngle"+k]||0);let Ee=zt($),oe=zt($-1);x(0,0,-32*oe,-126*Ee,28,fe),oe&&x(0,-4,61*oe,-12-103*oe,28,fe),S()}})}function J(D){let k=D*nt(j),G=A?ti(0,D*In(j)):0,O=u.feet?.[D>0?1:0],z=Ue+74*D*(g?g.front+.49*g.side*g.side:1),F=M-47,K=O?O[0]*1e3:D*(U?70:96)*(g?g.front+.83*g.side*g.side:1)+(A?183*k:0)+(U?80*Z:0),Me=O?-O[1]*1e3-16:-16-G*102-U*(46+19*In(y*4+D)),be=U?u.feet?114:178:56+106*G+ti(0,(560-(Me-F))*.36),Ie=kt(z,K,.49)+Z*be,xe=kt(F,Me,U?.31:.49);r.beginPath(),r.moveTo(z,F),r.bezierCurveTo(z+Z*be*.43,F+96,Ie,xe-93,Ie,xe),r.bezierCurveTo(Ie,xe+92,K,Me-93,K,Me),r.lineTo(K+Z*(U?48:51),Me+G*21+U*22),T(null,D*P>.1?Vc:Be,27)}let ge=P<0?-1:1;if(e==="hero"||e==="mage"){N(Ue,M,Q);let D=-(P||.23)*93+43*nt(y*4.25+(A?j:0));v(`M-156 -531 Q-184 -222 ${D-229} 161Q${D-105} 137 ${D} 187Q${D+129} 169 ${D+236} 155Q168 -173 155 -526Z`,"#a33128",Be,16),v(`M${D-208} 129Q${D-137} 99 ${D} 154L${D+205} 132`,null,"#f59643",11),S()}X&&ae(Ue,M,u,P,P<0?-1:1),!U&&!X&&!u.noLegs&&(J(-ge),J(ge));let de=P>0?1:0,_e=u.frontHands&&!L?!1:g?bi(P)>.32||g.front<0:L||bi(P)>.47&&!u[de?"R":"L"],ee=g?g.front<-.72:L;_e&&se[de](),ee&&se[1-de](),N(Ue,M,Q),ye(q,P,u,L),S(),U&&!X&&!u.noLegs&&(J(-ge),J(ge));let[ze,ne]=re(0,-829+te);return N(ze,ne,ve+Q*.68+(A?.027*nt(j-.49):.007*nt(y*3.1))),Fe(u,y,g?g.headSide:P,L,C),S(),(e==="hero"||e==="mage")&&L&&(N(Ue,M,Q),v("M-161 -517L-128 -457L-94 -474Q-68 -318 -172 70Q0 24 174 72Q110 -242 104 -477L170 -501Z","#c64032",Be,10),v("M-148 45Q0 -4 157 45",null,Gc,10),S()),_e||se[de](),ee||se[1-de](),p.needsUpdate=!0,Te}let Y={},he=0,Ce=-1,pe=null;function B(u){if(t==="screen"&&!Y.cameraMode||Y.screenLocked)return Te;let g=Fc(l,u,Y);if(pe&&Ce===he&&Math.abs(g.bearing-pe.bearing)<1e-8)return Te;l.rotation.y=g.bearing,l.updateWorldMatrix(!0,!0);let y={...Y,view:g};return y.gripL&&(y.L=$o(l,u,y.gripL)),y.gripR&&(y.R=$o(l,u,y.gripR)),Ce=he,pe=g,ce(y)}function ie(u={}){return Y=u,he++,u.camera?B(u.camera):ce(t==="screen"?u:{...u,view:pe??void 0})}function we(u={}){return Y={...u,screenLocked:!0},he++,pe=null,ce(Y)}function me(u,g={}){return Y={...g,cameraMode:!0},he++,B(u)}m.onBeforeRender=(u,g,y)=>B(y),l.userData.prepareInk=B;let Te={root:l,canvas:h,plane:m,pose:ie,poseScreen:we,poseFromCamera:me,updateView:B,get view(){return pe},hand:u=>w[u==="L"||u===-1?"L":"R"].clone(),dispose(){m.geometry.dispose(),f.dispose(),p.dispose()}};return ie()}var{sin:Yo,cos:Wc,PI:as,pow:qf,abs:$f,min:Yf,max:Jf,sqrt:Kf}=Math;var ep=new An,tp=new pn(1,1,1,20),np=new Cn(1,16,10);function Qc(s,e,t,n,i=!1){s.save(),s.translate(e,t),s.scale(n/500,n/500),s.lineJoin=s.lineCap="round";let a=i?"#fffad3":"#342533";function o(h,r,d=14){let p=new Path2D(h);return i||(s.fillStyle=r,s.fill(p)),s.lineWidth=d,s.strokeStyle=a,s.stroke(p),p}function c(h,r,d){let p=s.createLinearGradient(-174,h,188,109);return[r,"#fffae5",d].forEach((f,m)=>p.addColorStop(m/2,f)),p}i&&s.setLineDash([19,14]);let l=o("M-209 48C-218 -66 -142 -131 -51 -137C68 -148 170 -105 191 -19L209 42Z",c(-53,"#e1ba7d","#d5a467"));if(!i){s.save(),s.clip(l);for(let h=-10;h<=10;h++)s.strokeStyle=h%2?"#b1764d43":"#fff9e693",s.lineWidth=7,s.beginPath(),s.moveTo(h*26,47),s.quadraticCurveTo(h*23,-97,h*7-22,-151),s.stroke();s.restore()}if(o("M-211 -2 Q-13 -44 210 -8Q232 4 238 72Q243 120 211 135Q12 166 -214 135Q-245 127 -238 57Q-235 4 -211 -2Z",c(-14,"#e8c588","#d7aa69")),!i){for(let h of[5,104])s.beginPath(),s.moveTo(-225,h+13),s.quadraticCurveTo(0,h+(h<10?-25:51),227,h+11),s.strokeStyle="#236683",s.lineWidth=16,s.stroke();for(let h=-4;h<=4;h++){let r=h*47,d=59+2*Wc(h*.7);s.fillStyle="#88532a",s.beginPath(),s.ellipse(r,d,14,24,0,0,2*as),s.fill(),s.strokeStyle="#ffde91",s.lineWidth=5,s.stroke(),s.fillStyle="#291e2c",s.beginPath(),s.ellipse(r,d,8,15,0,0,2*as),s.fill()}s.fillStyle="#fffef4",s.beginPath(),s.roundRect(-159,-70,57,14,7),s.fill()}s.restore()}function jc(s,e,t,n,i=0,a=!1,o=0){s.save(),s.translate(e,t),s.scale(n/100,n/100),s.rotate(.06*Yo(o));let c=a?"#102f33":"#322340",l=a?"#658549":i?"#ee7560":"#26c6ad",h=a?"#adc350":"#fff3ca",r=a?"#284239":i?"#8f395d":"#3e387a",d=a?"#badb68":"#ffc257",p=(m,w,T=3.3)=>{let _=new Path2D(m);s.fillStyle=w,s.strokeStyle=c,s.lineJoin="round",s.lineWidth=T,s.fill(_),s.stroke(_)},f=(m,w,T,_,b,v=3)=>{s.fillStyle=b,s.beginPath(),s.ellipse(m,w,T,_,0,0,2*as),s.fill(),v&&(s.strokeStyle=c,s.lineWidth=v,s.stroke())};i?p("M-23 -20L-35 -46L-9 -34L4 -39L31 -45L29 0Z",l):(s.save(),s.rotate(.109*Yo(o*2)),p("M-17 36Q-55 40 -53 -6Q-39 14 -16 2Z",l),p("M-53 -5L-67 -12L-48 -20L-40 -5Z",d),p("M-49 14L-41 5L-32 9L-43 23Z",r,2),s.restore(),p("M-19 -29L-29 -46L-11 -39L-4 -57L7 -40L24 -46L15 -25Z",d)),f(0,12,30,31,l),f(2,19,21,21,h,1.8),f(-17,39,12,6,l),f(19,39,12,6,l),f(0,-12,34,25,l),f(0,-13,31,15,r);for(let m of[-1,1])f(m*14,-12,8,10,h,2),f(2+m*14,-11,3.8,6,c,0),f(-.1+m*14,-15,1.8,2,"#fff",0);f(2,1,16,7,h,2),f(-3,0,1.5,2,c,0),f(6,0,1.5,2,c,0),s.restore()}var{sin:it,cos:ht,PI:sn,pow:Xp,abs:qp,min:Mu,max:ss,sqrt:$p}=Math,Wt=s=>ss(0,Mu(1,s)),rt=(s,e,t)=>s+(e-s)*t,Ze=(s,e,t)=>{let n=Wt((s-e)/(t-e));return n*n*(3-2*n)},vn=(s,e,t,n)=>Ze(s,e,t)*Ze(s,n,t),Jo=(...s)=>new I(...s);function Mi(s,e=0,t=0,n=0){let i=new En;return i.position.set(e,t,n),s.add(i),i}function Hi(s,e=0,t=.78,n){return new mi({color:s,roughness:t,metalness:e,...n?{map:n}:{}})}var Yp=new An,Jp=new pn(1,1,1,20),Kp=new Cn(1,16,10);var Zc=[],Wi="#231828",os="#fffdf8";function Xc(s,e,t,n,i){let{turn:a,tilt:o,smile:c,raise:l,shock:h,shut:r,joy:d,glance:p,down:f,talk:m,lean:w,lift:T,point:_}=n,b=e?1:-1,v=e?"#215074":"#162444",x=e?"#92c4de":"#214575",R=e?"#cff4ff":"#55b6cf";function V(ce,Y,he,Ce,...pe){let B=s.createLinearGradient(ce,Y,he,Ce);return pe.forEach((ie,we)=>B.addColorStop(we/(pe.length-1),ie)),B}function N(ce,Y="",he=0,Ce=Wi){return Y&&(s.fillStyle=Y,s.fill(ce)),he>0&&(s.lineWidth=he,s.strokeStyle=Ce,s.stroke(ce)),ce}function S(ce,...Y){return N(new Path2D(ce),...Y)}function E(ce,Y,he,Ce,pe,B=0,ie=Wi,we=0){let me=new Path2D;return me.ellipse(ce,Y,Math.max(he,.01),Math.max(Ce,.01),we,0,2*sn),N(me,pe,B,ie)}function X(ce,Y,he,Ce,pe,B=Wi){let ie=new Path2D;ie.moveTo(ce,Y),ie.lineTo(he,Ce),N(ie,"",pe,B)}function W(ce,Y,he,Ce,pe,B,ie=10,we=Wi){let me=new Path2D;me.moveTo(ce,Y),me.quadraticCurveTo(he,Ce,pe,B),N(me,"",ie,we)}function ae(ce,Y,he,Ce){s.save(),s.translate(ce,Y),s.rotate(he),Ce(),s.restore()}s.clearRect(0,0,1200,1400),s.save(),s.translate(600,474),s.lineJoin="round",s.lineCap="round";let H=d*(8+13*it(t*24))+h*12+it(4*t+b)*4,Se=w*59+a*24,Re=f*24-H-l*8,ye=V(-270,85,224,5,e?"#ffcd87":"#ffce94",os,"#fffefa",e?"#d7e8f1":"#dfedff"),Fe=[];for(let ce of[-1,1]){let Y=ce===b,he=Y?T:_,Ce=ce*(Y?231:279)+Se*.33;Y?Ce+=Se*.38+ce*22*he:Ce+=ce*40*he;let pe=.21*ce,B=Y?.004+.103*n.armScale*ht(pe):.006+.05*n.armScale,ie=n.kitchen?.225+.206*he:B+(Y?.208:.349)*he,we=Math.max(Y?369:203,(n.armCenter+.226*n.armScale-ie)*1e3/n.armScale),me=ce*(313+52*he),Te=(n.kitchen?590:568)-109*he+ht(t*3)*8;n.targets&&([Ce,we,me,Te]=n.targets[ce===1?1:0]);let u=ce*146+Se*.53,g=344-H*.46;X(u,g,me,Te,69),X(u,g,me,Te,49,"#ffefe0");let y=rt(u,me,.56),L=rt(g,Te,.56);X(u,g,y,L,122),X(u,g,y,L,90,x),X(u-13,g-13,y-13,L-13,17,R),ae(y,L,-ce*.61,()=>{S("M-51 -23L53 -22L59 18L-56 22Z",v,8),X(-42,-9,43,-9,6,R)}),Fe.push({x:Ce,y:we,ex:me,ey:Te,side:ce,inner:Y,tipAngle:pe})}ae(Se*.33,-H*.4,.043*w,()=>{let ce=Zc[+e];if(!ce){let Y=s;ce=inkElement("canvas"),ce.width=480,ce.height=720,s=ce.getContext("2d"),s.lineJoin=s.lineCap="round",s.translate(240,-220);try{let he=S(n.standing?"M-189 742 Q-202 648 -198 430 Q-212 311 -124 280 L-70 246H69L130 288 Q209 304 196 433L188 737Q177 824 94 819H-103Q-182 813 -189 742Z":"M-204 918L-198 430Q-218 314 -123 280L-70 246H69L130 288Q209 304 196 433L215 918Z",V(-211,356,200,409,v,x,x,v),16);if(s.save(),s.clip(he),e){for(let Ce=-5;Ce<6;Ce++)X(36*Ce-25,288,46*Ce+21,794,9,v);S("M-100 275L-115 812H131L83 271Z","#fff4d6",9,v),S("M-85 441L90 410L78 449L-84 474Z","#c4483e",4),E(-1,527,64,61,"#44785a",8,v),X(-57,510,59,502,19,"#9b3139"),S("M-85 269L-26 338L-94 376L-143 300Z",x,10,v),S("M80 262L18 340L100 374L126 302Z",x,10,v);for(let Ce=0;Ce<5;Ce++)E(-119,415+Ce*74,7,7,"#c7eafa",4,v)}else{for(let Ce=0;Ce<12;Ce++){let pe=-230+Ce*41;for(let B=297;B<851;B+=71){let ie=B+22*it(Ce*.8);X(pe,ie,pe+25,ie+17,10,"#4ba8c7"),X(pe+25,ie+17,pe+39,ie+7,10,"#4ba8c7"),X(pe,ie+21,pe+25,ie+38,8,"#111a38"),X(pe+25,ie+38,pe+39,ie+28,7,"#111a38"),(Ce+Math.floor(B/71))%3===0&&E(pe+11,ie+47,5,9,"#94d6eb")}}W(-129,253,0,424,129,253,38,v),W(-124,280,0,417,124,280,7,R)}s.restore(),W(-165,397,-175,470,-149,512,7,R),Zc[+e]=ce}finally{s=Y}}s.drawImage(ce,-240,220)}),ae(Se,Re,o,()=>{if(e)for(let Y=0;Y<8;Y++)E((Y>3?1:-1)*(258+9*it(Y*7)),Y%4*51-111,69,87,"#372634",12);else for(let Y=0;Y<32;Y++){let he=Y*sn/16,Ce=286*ht(he),pe=294*it(he);pe<215&&E(Ce,pe+39+23*ht(Y*11),43+12*ht(Y*18),71,"#251927",14)}e||S("M-265 101Q-380 111 -334 -45Q-388 -196 -252 -283Q-174 -379 -52 -350Q55 -411 159 -341Q309 -334 296 -181Q380 -124 307 12Q321 64 264 130Z","#392333",18);for(let Y of[-1,1]){let he=Y*287-12*a;E(he,34,41,59,ye,14),W(he+Y*13,18,he-Y*14,22,he,48,9,"#bc785a")}let ce=E(0,0,300,297,ye,20);s.save(),s.clip(ce),S("M-327 -106Q-249 238 -72 252Q210 277 302 51Q210 387 -130 309L-333 157Z","#9a6f653b"),e&&(S("M-331 51L-231 -24Q-193 -205 -116 -286L-220 -299L-324 -120Z","#3c2631",11),S("M335 25L231 -17Q258 -166 153 -272L278 -223L343 -106Z","#35212b",11),W(-263,-96,-240,-175,-217,-196,10,"#784a42")),s.restore(),ae(28*a,0,0,()=>{if(e)W(-109,-232,-62,-267,33,-250,7,"#eedfd0");else{S("M-292 16Q-336 -95 -286 -183Q-325 -206 -304 -266Q-251 -241 -220 -290Q-141 -392 -39 -323Q14 -393 113 -355Q198 -346 221 -292Q323 -278 305 -182L342 -190Q328 -118 257 -128L275 -97Q211 -111 188 -156Q144 -189 90 -180Q117 -161 104 -125Q53 -180 14 -157Q-40 -129 -119 -176Q-106 -148 -142 -127Q-148 -180 -201 -158L-243 -108L-248 22Z",V(-204,-324,3,-73,"#5c3429","#341f2b","#241727"),16),W(-251,-198,-196,-249,-142,-225,12,"#b65b32"),W(-159,-264,-107,-318,-59,-271,14,"#b65b32"),W(-57,-231,-1,-277,54,-236,8,"#784333"),W(121,-300,182,-305,213,-239,13,"#8e4a35"),W(202,-221,247,-249,272,-211,8,"#8e4a35");for(let Y=-5;Y<6;Y++)W(Y*44,-214+11*it(Y*13),Y*44-39,-146+27*ht(Y*5),Y*44+9,-124+14*ht(Y*3),17,"#301d2b")}}),ae(90*a,f*26-l*12,0,()=>{s.scale(1-Math.abs(a)*.1,1);for(let pe of[-1,1]){let B=pe*(89+h*5),ie=-13+f*7,we=Wt(ss(r,d*.981));e&&(X(B+pe*92,-22,pe*282-a*72,-17,13,v),E(B,2,88,73,"#a3d8e926",13,"#433443",-.074*pe),W(B-58,-41,B-39,-75,B+3,-69,11,"#74b9c697"));let me=(51+h*17-19*c)*(1-we);if(me>4){h>.08&&E(B,ie,48+12*h,me+19,"#fff",10);let u=B+p*21,g=ie+f*11;E(u,g,22+8*h,me,Wi),me>17&&E(u-6,g-me*.51,6,8,"#fff")}we>.5&&W(B-39,ie+8,B,ie-38*d,B+39,ie+4,15);let Te=-94-l*25-h*25+pe*c*9;e||(Te+=12),W(B-43,Te+pe*11*c,B,Te-11-12*h,B+41,Te-pe*15*c,16)}e&&W(-8,-11,0,-22,8,-11,13);let Y=42+47*c+18*d-13*h,he=5+64*h+m*28+d*(63+15*ht(t*25))+c*19;ae(0,e?130:153,-.088*c*b,()=>{if(he<12)W(-Y,0,0,c*59-14*h,Y,-5*c,14);else{let pe=new Path2D;pe.moveTo(-Y,0),pe.quadraticCurveTo(0,39*c-36*h,Y,-5*c),pe.bezierCurveTo(Y*.78,he*1.35,-Y*.79,he*1.35,-Y,0),pe.closePath(),N(pe,"#421e2a",14),s.save(),s.clip(pe),E(0,he+6,Y*.68,he*.38,"#ee6d7f"),(!h||h<.35)&&W(-Y,7,0,39*c+10,Y,5,18,os),s.restore()}}),e||(s.translate(0,27),s.scale(.806,.69),S("M0 78Q-34 46 -86 82Q-109 100 -138 87Q-126 140 -53 127Q-14 123 0 107Q27 134 77 128Q120 129 136 89Q114 103 83 79Q27 48 0 78Z","#3c2426",10),W(-87,98,-42,70,-20,85,6,"#a55134"),W(31,83,60,80,87,100,5,"#a55134"))})}),s.restore(),s=i,s.clearRect(0,0,1200,1400),s.save(),s.translate(600,474),s.lineJoin="round",s.lineCap="round";for(let{x:ce,y:Y,ex:he,ey:Ce,side:pe,inner:B,tipAngle:ie}of Fe){X(he,Ce,ce,Y,66),X(he,Ce,ce,Y,47,"#fff2e1"),W(he,Ce-8,(he+ce)*.5,(Ce+Y)*.5-9,ce,Y-8,14,"#fffdfa");let we=ce-he,me=Y-Ce,Te=ss(.01,Math.hypot(we,me)),u=n.contact[pe===1?1:0];u.x=ce,u.y=Y,u.inner=B,u.angle=ie,e&&B&&E(ce-48*we/Te,Y-48*me/Te,34,35,"#ebcc8d",10),ae(ce,Y,B?0:.2*pe,()=>{B&&!n.kitchen?ae(0,0,ie,()=>{S("M-13 -153H14V64L0 102L-13 64Z",e?"#428a97":"#ffb43d",7),S("M-13 -153V-177H14V-153Z","#d95547",6),X(-15,-143,15,-143,15,"#485662"),X(0,92,0,102,5)}):_>.4&&!B&&(X(0,-29,-56*pe,-90,56,Wi),X(0,-29,-56*pe,-90,34,os)),E(0,0,54,49,V(0,45,-8,-21,"#ffd7bc",os),11);for(let g=0;g<2;g++)W(-21*pe,-18+g*22,2*pe,-14+g*22,17*pe,-22+g*22,6);E(pe*21,-30,29,20,"#fff6dd",7,Wi,.31*pe)})}s.restore()}var Xe="#2b1c28",tl="#453441";var us="#efba52",jr="#fffdfb",{sin:Ft,cos:ni,abs:Si,min:wu,max:Hn,sqrt:Tu,PI:ds}=Math,on=(s,e=0,t=1)=>Hn(e,wu(t,s)),Bt=(s,e,t)=>s+(e-s)*t,Xt=s=>on(s)**2*(3-2*on(s)),fs={scream:[1,15,-18,.92,-.31,0,58,18],neutral:[.69,0,0,0,0,0,29,7],calm:[.38,1,1,0,.24,0,28,5],angry:[.68,-9,21,0,-.23,1,65,68],effort:[.47,-8,18,0,-.1,.94,60,30],smug:[.55,5,4,0,.25,0,31,5],smile:[.78,4,0,0,.62,0,49,6],grin:[1,9,1,1,1,1,89,35],shock:[1,20,-7,1,-.28,0,32,55],worried:[.96,12,-16,0,-.47,0,40,13],sad:[.46,4,-18,0,-.63,0,40,7],confused:[.61,8,-2,0,-.12,0,27,9],laugh:[-.92,12,2,0,1,0,76,62],joy:[-1,8,1,0,.9,0,54,10],sip:[.03,1,-2,0,.06,0,19,17],chew:[-.83,4,-2,0,.12,0,27,6],grouch:[.52,-10,11,0,-.17,0,19,5],shut:[.01,-4,19,0,-.31,0,26,6],gap:[1,8,-2,0,1,1,86,33],sly:[.54,1,4,0,1,1,87,29]};function qc(s,e="player",{space:t="world",resolution:n=1024}={}){let i=e==="engineer",a=e==="boss",o=e==="tycoon",c=e==="worker",l=new s.Group;l.name="hat/"+e;let h=inkElement("canvas"),r=h.getContext("2d"),d=n,p=n;h.width=d,h.height=p;let f=new s.CanvasTexture(h);f.colorSpace=s.SRGBColorSpace,f.generateMipmaps=!0,f.minFilter=s.LinearMipmapLinearFilter,f.magFilter=s.LinearFilter;let m=new s.MeshBasicMaterial({map:f,side:s.DoubleSide,transparent:!0,alphaTest:.012,toneMapped:!1});m.forceSinglePass=!0;let w=new s.Mesh(new s.PlaneGeometry(2.4,2.4),m);w.position.y=.9,w.castShadow=!0,w.userData.ink=!0,l.add(w);let T={L:new s.Vector3,R:new s.Vector3};function _(B,ie,we=1){B&&(r.fillStyle=B,r.fill()),ie&&we&&(r.lineWidth=we,r.strokeStyle=ie,r.stroke())}function b(B,ie,we,me,Te,u,g,y=0){r.beginPath(),r.ellipse(B,ie,Hn(.01,we),Hn(.01,me),y,0,2*ds),_(Te,u,g)}function v(B,ie,we,me=Xe,Te,u){b(B,ie,we,we,me,Te,u)}function x(B,ie,we,me){let Te=new Path2D(B);return ie&&(r.fillStyle=ie,r.fill(Te)),we&&me&&(r.strokeStyle=we,r.lineWidth=me,r.stroke(Te)),Te}function R(B,ie,we,me,Te,u=Xe){r.beginPath(),r.moveTo(B,ie),r.lineTo(we,me),_(null,u,Te)}function V(B,ie,we,me,...Te){let u=r.createLinearGradient(B,ie,we,me);return Te.forEach((g,y)=>u.addColorStop(y/(Te.length-1),g)),u}function N(B,ie,we=10){v(B,ie,we,us,Xe,4),v(B-2,ie-2,we*.46,"#fff2bc")}function S(B,ie,we=0){r.save(),r.translate(B,ie),r.rotate(we)}function E(){r.restore()}let X=!1,W=!1,ae=!1,H=!1,Se={};function Re(B,ie,we){S(B,ie),r.scale(we,we),x("M-42 -38Q-17 -33 0 -50Q17 -33 42 -38L39 8Q36 34 0 49Q-36 34 -39 8Z",us,Xe,7),x("M0 -31L7 -9L32 -8L13 5L19 28L0 15L-19 28L-13 5L-32 -8L-7 -9Z","#fff2bc","#a26a39",3),E()}function ye(B,ie,we){if(ie.gang){x("M-187 -535L-14 -402L157 -541L91 -377L40 -397L-124 -115L-14 -359L-92 -354Z","#939199",Xe,12),R(-105,-113,118,-279,11,"#ccbaa2"),R(-90,-143,101,-286,4,"#ffffdf"),R(-192,-34,188,-34,34,Xe);for(let me=-2;me<=2;me++)N(55*me,-34,8);we&&x("M-34 -376L92 -440L40 -354L104 -249L-57 -129L3 -248L-99 -231L-55 -288L-93 -343Z","#eddab7",Xe,10);return}x("M-158 -521L-78 -542L0 -466L82 -542L159 -511L93 -390L0 -455L-83 -390Z",ie.medic?"#a9c2ce":"#6696c3",Xe,9),R(-1,-444,-1,-50,6,Xe),R(-179,-64,179,-64,41,ie.medic?"#848790":Xe),x("M-32 -83H31V-44H-32Z",us,Xe,6);for(let me=0;me<4;me++)N(8,-360+me*76,9);x("M-143 -328L-46 -328L-53 -223L-99 -205L-139 -226Z",ie.medic?"#adbccd":"#355476",Xe,7),R(-138,-304,-51,-304,8),N(-95,-283,8),ie.medic?(R(88,-367,88,-269,29,"#c13439"),R(39,-318,137,-318,29,"#c13439")):(Re(88,-319,1.05),x("M-36 -458L36 -458L16 -400L34 -220L0 -190L-32 -220L-15 -400Z","#1d263b",Xe,5))}function Fe(B){S(0,-195,-.035),x("M-280 -20L-338 -128Q-367 -172 -278 -190L-33 -242Q-2 -250 46 -241L311 -182Q369 -168 329 -120L274 -14Z",V(-335,-188,301,-10,"#1c243f","#4474ab","#304a74","#101732"),Xe,20),x("M-279 -81Q0 -127 280 -81L273 11Q-26 -21 -271 11Z","#1d263b",Xe,16),x("M-277 -43Q-6 -73 275 -45",null,us,10),S(67*B,0),x("M-245 5Q-65 -53 262 -2Q326 25 214 53Q77 73 -120 61Q-223 54 -245 5Z","#1c2338",Xe,13),x("M-167 29Q-39 52 199 36",null,"#717994",7),Re(0,-106,1.39),E(),E()}function ce(B,ie,we,me,Te){if(B.medic)x("M-248 -148L-227 -319Q-13 -389 218 -313L252 -149Q7 -214 -248 -148Z",V(-224,-211,244,-262,"#97a3ad","#fffdfb","#cad8dd"),Xe,16),S(we*89,-259),R(-46,0,46,0,33,"#c51f3b"),R(0,-44,0,44,33,"#c51f3b"),E();else if(B.gang){if(B.beanie){x("M-298 -94 Q-289 -304 -98 -312 Q216 -355 299 -115Z","#484459",Xe,19),x("M-316 -176Q-68 -198 312 -166L308 -101Q-106 -134 -310 -87Z","#69667a",Xe,15);for(let u=-8;u<=8;u++)R(u*35,-169,u*35,-133+3*(u%3),6,Xe)}}else B.noCap||Fe(we)}function Y(B,ie,we,me,Te=!1){let u=we.color||Se[e]||"#615478";if(Te)r.save(),r.fillStyle=u,r.fillRect(-B,-624,2*B,666);else{let g=x(`M${-B+65} -594Q0 -654 ${B-65} -594C${B+6} -545 ${B+91} -14 ${B-53} 0Q0 20 ${53-B} 0C${-B-91} -14 ${-B-6} -545 ${65-B} -594Z`,u,Xe,29);r.save(),r.clip(g)}r.fillStyle=V(-B,-280,B,-280,"#ffffff09","#ffffff2a","#ffffff05","#1604141d","#150a193e"),r.fillRect(-B-60,-620,B*2+120,700);for(let g=0;g<116;g++)v(-B+g*79.65%(2*B),-570+g*g*31.7%560,3+g%3,g%3?"#1e092114":"#ffffff21");Te||x(`M${30-B} -468Q${-B-3} -370 ${-B+10} -179`,null,"#fff2c482",7),S(ie*B*.61,0),ye(B,we,me),E(),E()}function he(B,ie,we,me,Te){let u=B.emotion||"neutral",g=B.from||"neutral",y=(fs[u]||fs.neutral).map((_e,ee)=>Bt((fs[g]||fs.neutral)[ee],_e,on(B.faceMix??1))),[L,P,C,A,j,U,Q,ve]=y,q=on(B.voice||0),Ue=on(B.look??we,-1,1),M=(ie+({player:.42,artist:1.04,hero:.61,mage:.55,boyL:.38,boyR:1.19,trainer:2.08,merchant:1.91,holt:.86,wife:.19,doc:.63,digger:1.55,woman:1.3,man:.45,extra:1.22}[e]||0))%3.14,te=on(B.blink??Hn(Xt(1-Si(M-.21)/.095),Xt(1-Si(M-2.03)/.079))),re=B.hair||{player:"#2f303d",artist:"#242237",hero:"#753521",mage:"#753521",boyL:"#642f22",boyR:"#313043",trainer:"#66352b",merchant:"#703f23",holt:"#d76a25",doc:"#2a2330",wife:"#271e31",woman:"#693729",digger:"#c59259",extra:"#935834"}[e]||"#342630";function Z(_e,ee,ze,ne){if(!B.jaw)return b(0,ze,_e,ee,ne);let{strength:D,open:k}=B.jaw;r.beginPath();for(let G=0;G<=160;G++){let O=G*ds/80,z=ze+ee*Ft(O),F=D*Ze(z,12,168)*Ze(z,291,211)*(ni(O)>0?1:0),K=_e*ni(O);K+=F*(.27*Hn(0,_e-K)+.057*_e+k*21),G===0?r.moveTo(K,z):r.lineTo(K,z)}r.closePath(),r.fillStyle=ne,r.fill()}Z(316,291,8,Xe);let se=r.createRadialGradient(-32,-56,147,0,1,297);se.addColorStop(0,jr),se.addColorStop(.64,"#fcf9f8"),se.addColorStop(1,"#d7cdd7");let J=B.view,ge=J?J.headSide:we,de=J?Math.abs(ge):0;if(Z(299,267,-2,me?re:se),r.save(),r.clip(),me)for(let _e=-6;_e<=6;_e++)x(`M${35*_e} -127q${13*_e} 91 ${9*_e} 177`,null,"#17081938",7);else{{S(we*89,0);let _e=x(e==="artist"?"M-350 75L-218 -72L-202 -38Q-158 -46 -64 -123L-104 -67L96 -145Q124 -103 223 -71L194 -112L347 -22L345 -322L-345 -345Z":e==="boyR"?"M-380 80L-248 -105L-152 -98L-87 -159L14 -96L76 -152L154 -84L195 -106L337 7L367 -329L-362 -348Z":e==="player"?"M-328 9L-263 -83Q-154 -74 -64 -149L-85 -113L-3 -148L87 -120L59 -166Q122 -80 261 -84L337 7L359 -344L-366 -344Z":"M-365 12C-269 21 -193 -65 -121 -107Q-44 -139 -33 -198Q76 -129 156 -120Q282 -115 297 -18L424 -55L350 -352L-373 -329Z",re,Xe,11);r.save(),r.clip(_e);for(let ee=0;ee<5;ee++)r.beginPath(),r.moveTo(-265,-51-ee*29),r.quadraticCurveTo(-40,-117-ee*48,-32,-234-ee*18),r.quadraticCurveTo(53,-176-ee*23,303,-78-ee*40),_(null,ee%2?"#1e163b3f":"#fff3d545",ee===2?14:7);E(),E()}if(J){let _e=Xt((Math.abs(J.head)-.25)/2.35);if(_e>.001){S(0,0),r.scale(Math.sign(J.head)||1,1);let ee=-323+_e*648;x(`M-325 -280L${ee+39} -280 Q${ee+14} -135 ${ee-5} -80 C${ee-26} -22 ${ee-4} 36 ${ee-62} 62 Q${ee-94} 75 ${ee-107} 262L-328 294Z`,re,Xe,8),x(`M${ee-58} -142L${ee-84} -82 M${ee-42} -134L${ee-66} -70`,null,"#faca944f",6),E()}}}if(E(),!me){let _e=J?Xt((Math.abs(J.head)-.54)/1.31):0,ee=J?(126+64*_e)*ge:103*we,ze=Si(we)*8;S(ee,ze),J&&(r.scale(1-.48*_e,1),r.globalAlpha=Xt((2.26-Math.abs(J.head))/.52));for(let ne of[-1,1]){let D=ne*85,k=-31,G=on(ne<0?B.blinkL??te:B.blinkR??te),O=(1-G)*on(L);if(S(D,k),J&&ne*J.headSide>0){let be=Xt((Math.abs(J.head)-1.075)/.458);r.scale(1-.85*be,1),r.globalAlpha*=1-be}let z=Bt(27,54,A),F=Bt(40,54,A)*O,K=Hn(-L,G*.21);if(F>2&&(b(Ue*8,0,z,F,Xe),A>.2&&F>2&&(r.save(),r.globalAlpha*=Xt((A-.2)/.4),b(Ue*8,0,z*A*.768,F*A*.78,jr),b(Ue*23,-1,14*A,16*O*A,Xe),r.restore())),A<.98){let be=-29*O*(1-A)-A*O*52;r.save(),r.globalAlpha*=1-Xt((A-.18)/.57),r.beginPath(),r.moveTo(-47,be+14*K),r.quadraticCurveTo(-3,be-59*K-6,48,be+14*K),r.lineTo(47,be+14*K+7),r.quadraticCurveTo(-2,be-59*K+11,-47,be+14*K+7),_(Xe,Xe,5*(1-A)),r.restore()}if(B.support&&G>.52){let be=Xt((G-.52)/.48);x("M-42 "+be*4+" Q0 "+-19*be+" 42 "+be*4,null,Xe,18*be)}else A>.92&&G>.6&&R(-41,0,41,0,15*Xt((G-.6)/.4));let Me=u==="confused"||u==="smug"?ne*12:0;r.translate(-ne*10,-72-P+Me-6*q+3*Ft(ie*4+ne)-4*O),r.rotate(-ne*C*.022),x("M-55 3Q-13 -23 20 -13Q42 -8 52 3L51 13L-52 10Z",Xe,Xe,3),E()}if(B.glasses||e==="player"){for(let ne of[-1,1])b(ne*85,-33,81,75,"#bed6ed21",Xe,14),R(ne*85-53,-60,ne*85-31,-81,7,jr);R(-7,-41,7,-41,9)}if(!B.jaw){S(7*Ue,(e==="holt"||e==="man"?109:80)+q*8);let ne=Q+q*(14+12*Ft(ie*24)),D=ve+q*(68+16*Ft(ie*21)),k=j*38,G=-D*.5,O=D*.5;r.beginPath(),r.moveTo(-ne,-k);let z=U*Xt((.5-j)*3)*(1-q*.7),F=Bt(.93,1.04,z),K=Bt(.85,1.05,z);if(r.bezierCurveTo(-ne*F,G-7-k*.08,ne*F,G-7-k*.08,ne,-k),r.bezierCurveTo(ne*K,O+8+j*21,-ne*K,O+8+j*21,-ne,-k),r.closePath(),_(Xe,Xe,6),r.save(),r.clip(),D>28&&b(6,O+11,ne*.64,D*.29,"#c95962"),U>.16||q>.54){let Me=j>.35,be=U*D*.76*(1-q*.78)+q*11;r.globalAlpha=Hn(Xt(U*2),Xt((q-.54)/.38)),r.fillStyle=jr,r.beginPath(),r.moveTo(-ne*.81,G+3-k*.34),r.quadraticCurveTo(0,G+3+k*.54,ne*.81,G+3-k*.34),r.lineTo(ne*.77,G+be-k*.4),r.quadraticCurveTo(0,G+be+k*.91,-ne*.77,G+be-k*.4),r.fill();for(let Ie=-1;Ie<2;Ie++)R(Ie*ne*.42,-78,Ie*ne*.41,85,6);!Me&&q<.3&&R(-ne,1,ne,1,6)}E(),B.beard&&(x("M-94 -4Q-35 -20 -10 -54Q7 -65 30 -47Q68 -17 93 -14Q63 -3 39 -24Q0 -58 -16 -34Q-57 2 -94 -4Z",Xe),x("M-37 34L-17 20L0 25L22 20L34 36L2 52Z",re,Xe,5)),E()}if(E(),e==="man"||e==="holt"){S(ee,43+q*3);for(let ne of[-1,1])S(0,0),r.scale(ne,1),x("M0 5C29 -14 48 52 89 17C128 -18 98 -35 93 -27C103 -7 67 -12 54 -20Q9 -43 0 -7Z",e==="holt"?"#d96a22":"#271927",Xe,9),E();E()}}if(ce(B,ie,we,me,re),B.sweat>0){let _e=H?-1:W||we<0?1:-1;for(let ee=0;ee<2;ee++){let ze=(ie*1.25+ee*.46)%1;S(_e*(267+31*Ft(ze*ds)),ze*235-178);let ne=on(B.sweat)*(.6+.58*Ft(ze*ds));r.scale(ne,ne),r.globalAlpha=Xt(ze*9)*Xt((1-ze)*7),x("M0 -46Q-47 8 -25 28Q0 51 24 24Q43 1 0 -46Z","#87c9e6","#4c5169",7),R(-15,8,-14,14,7,jr),E()}}}function Ce(B={}){let ie=B.view,we=B.skin,me=we?{c:r,path:x,line:R,oval:b,dot:v,begin:S,end:E,grad:V,ink:Xe,dim:tl}:null,Te=B.t||0,u=ie?Math.abs(ie.head)>2.68:Si(B.turn||0)>=1.9,g=ie?ie.side:u?0:on(B.turn||0,-1,1),y=B.hatType||(i?"news":a?"bowler":c?"worker":"top");r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,d,p),r.setTransform(d/2400,0,0,p/2400,d*.5,p*.875),r.lineJoin=r.lineCap="round";let L=typeof B.walk=="number",P=L?B.walk:0,C=+!!B.seated,A=B.lean||0,j=B.tilt||0,U=we?306:e==="man"?211:X?165:176,Q=B.hipX!=null?1e3*B.hipX:L?12*Ft(P):0,ve=-591+(L?21*ni(P*2):0)-C*27+(B.crouch||0)*300,q=3*Ft(Te*4.79+U)-3,Ue=(ne,D)=>[Q+ne*ni(A)-D*Ft(A),ve+ne*Ft(A)+D*ni(A)],M=[],te=B.legDir??(ie?ie.side:g<0?-1:1),re=[];for(let ne of[-1,1]){let D=ne<0?"L":"R",k=B[D],[G,O]=Ue((ne*.78*(ie?ie.front:1)+g*(ie?.08:.35))*U,(we?-526:-447)+q),z=k?1e3*k[0]:G+(ie?34*g:0)+ne*(ie?ie.front:1)*(42+6*Ft(3*Te+ne))-(L?154*ne*Ft(P-.31):0),F=k?-1e3*k[1]:-622-(L?73*Ft(P)**2:0)-C*142+5*ni(3*Te+ne);T[D].set(z*.001,-F*.001,.012);let K=z-G,Me=F-O,be=Math.hypot(K,Me),Ie=Tu(Hn(0,(we?305:234)**2-.25*be*be))+14,xe=Math.atan2(Si(K)+22,Si(Me)+37),le=B["elbow"+D],Ae=le?le[0]*1e3:(G+z)/2+ne*(ie?ie.front:1)*Ie*ni(xe*.73)-(ie?g*58:0),Pe=le?-le[1]*1e3:(O+F)/2+Ie*Ft(xe*.73),fe=(B.steps?ne>0:ne*g>.1||!ie&&u)?tl:Xe;M.push({ax:G,ay:O,ex:Ae,ey:Pe,hx:z,hy:F}),re.push(()=>{if(B["noArm"+D])return;if(r.beginPath(),r.moveTo(G,O),r.quadraticCurveTo(Bt(G,Ae,.47)+ne*9,Bt(O,Pe,.47),Bt(Ae,G,.22),Bt(Pe,O,.22)),r.quadraticCurveTo(Ae,Pe,Bt(Ae,z,.24),Bt(Pe,F,.24)),r.lineTo(z,F),B.reaching&&_(null,"#f9b67980",35),_(null,fe,28),R(G,O,Bt(G,Ae,.71),Bt(O,Pe,.71),56,Xe),R(G,O,Bt(G,Ae,.71),Bt(O,Pe,.71),38,B.color),B.radio&&D==="L"){S(z,F,-.18),R(30,-61,30,-204,14),x("M-52 -88H51V83H-52Z","#374660",Xe,12);for(let Ee=0;Ee<3;Ee++)R(-34,-70+15*Ee,32,-70+15*Ee,7,Xe);v(32,48,9,"#52e2d9"),E()}we?we.glove(me,ne,G,O,Ae,Pe,z,F):v(z,F,38,fe);let $=on(B["finger"+D]||0,0,2);if($>0){S(z,F,B["fingerAngle"+D]||0);let Ee=on($),oe=on($-1);R(0,0,-32*oe,-126*Ee,28,fe),oe&&R(0,-4,61*oe,-12-103*oe,28,fe),E()}})}function Z(ne){let D=ne*Ft(P),k=L?Hn(0,ne*ni(P)):0,G=B.feet?.[ne>0?1:0],O=Q+74*ne*(ie?ie.front+.49*ie.side*ie.side:1),z=ve-47,F=G?G[0]*1e3:ne*(C?70:96)*(ie?ie.front+.83*ie.side*ie.side:1)+(L?183*D:0)+(C?80*te:0),K=G?-G[1]*1e3-16:-16-k*102-C*(46+19*ni(Te*4+ne)),Me=C?B.feet?114:178:56+106*k+Hn(0,(560-(K-z))*.36),be=Bt(O,F,.49)+te*Me,Ie=Bt(z,K,C?.31:.49);r.beginPath(),r.moveTo(O,z),r.bezierCurveTo(O+te*Me*.43,z+96,be,Ie-93,be,Ie),r.bezierCurveTo(be,Ie+92,F,K-93,F,K),r.lineTo(F+te*(C?48:51),K+k*21+C*22),we||_(null,ne*g>.1?tl:Xe,27),we&&we.knee(me,ne,be+ne*58,Ie,F,K,te,O+ne*50,z)}if(we?.volumes)return we.volumes(me,B,{x:Q,y:ve,lean:A,tilt:j},M),f.needsUpdate=!0,pe;let se=g<0?-1:1;!C&&!X&&!B.noLegs&&(Z(-se),B.support||Z(se));let J=g>0?1:0,ge=B.parka||B.reaching?!0:B.steps?B.steps[0].depth&&B.steps[0].weight>.99:ie?Si(g)>.32||ie.front<0:u||Si(g)>.47&&!B[J?"R":"L"],de=ie?ie.front<-.72:u;ge&&!B.frontFar&&re[J](),de&&re[1-J](),S(Q,ve,A),we?we.torso(me,g,u):Y(U,g,B,u),E();let _e=0,[ee,ze]=Ue(0,-829+q-_e*61);if(S(ee,ze,j+A*.68+(L?.027*Ft(P-.49):.007*Ft(Te*3.1))),we?we.face(me,ie?ie.headSide:g,u):he(B,Te,ie?ie.headSide:g,u,y),E(),(!ge||B.frontFar)&&re[J](),de||re[1-J](),B.noCap){let ne=T.R;S(1e3*ne.x,-1e3*ne.y,B.capAngle),r.scale(B.capSize,B.capSize),S(-229,179),Fe(.08),E(),E(),v(ne.x*1e3,-1e3*ne.y,38)}return f.needsUpdate=!0,pe}let pe={root:l,plane:w,draw:Ce,hands:T};return pe}var ft="#140f19",$c="#ffefb9",Lu="#fffbea";var ps="#91422a",{abs:Qi,min:m0,max:nl,hypot:Yc,atan2:Au,PI:ms}=Math;function Jc(s){return{volumes(e,t,n,i){let{t:a,base:o,lit:c,index:l,phase:h,turn:r,back:d,o:p}=s(),{c:f,begin:m,end:w,grad:T,oval:_,path:b,line:v,dot:x}=e,R="#3a391f",V="#181521",N="#d4ce69",S=r,E=(A,j=ft,U=5)=>b(A,j,U?ft:null,U),X=A=>b(A,$c);function W(A,j,U,Q,ve,q,Ue=.65,M=2.3,te=ft){for(let re=0;re<U;re++){let Z=ve*(.94+.17*it(re*4.77)-.24*re/U),se=A+Q*re,J=j+q*re+ht(re*3.1);b("M"+se+" "+J+"l"+Z*Ue+" "+Z+"l"+M+" -1Z",te)}}let ae=(A,j)=>{f.save(),f.clip(A),j(),f.restore()},H=(A,j,U,Q)=>T(A,j,U,Q,R,o,c),Se=(A,j,U,Q)=>T(A,j,U,Q,"#2d1820",ps,"#bb6941"),Re=p.leap||0,ye=p.run||0,{x:Fe,lean:ce,tilt:Y}=n,he=n.y-144,Ce=ce*.85,pe=1.824,B=([A,j])=>[Fe+pe*((A-324)*ht(Ce)-(j-700)*it(Ce)),he+pe*((A-324)*it(Ce)+(j-700)*ht(Ce))],ie=(A,j,U=Ce,Q=1)=>{let ve=B([A,j]);m(...ve,U),f.scale(pe*Q,pe*Q),f.translate(-A,-j)};function we(A,j,U,Q,ve=1,q=1){m(...A,Q),f.scale(q*pe*ve,pe*ve),f.translate(-j,-U)}function me(A=!1){if(ie(350,700),f.translate(324,733),f.scale(1,1-.044*d),f.translate(-324,-733),A&&d<.999){let Q=500*Ze(d,.17,.72);f.beginPath(),f.rect(S>=0?70:578-Q,236,Q,560),f.clip()}f.translate(324-65*S*(1-.59*d),509),f.scale(1-.08*Qi(S)+.037*d,1),f.translate(-324,-509);let j=E("M148 515C144 400 207 308 319 305C434 301 504 402 499 515C498 632 423 737 324 739C220 737 149 635 148 515Z",T(183,636,430,344,"#221624","#5d3523","#9b6440","#ca9753"),10);if(ae(j,()=>{E("M154 523L201 502L228 413L211 360M229 413L322 380L321 308M322 380L408 410L432 355M408 409L445 502L501 518M444 502L396 591L421 675M393 590L323 619L322 733M323 619L244 588L215 666M245 588L201 501",null,9),b("M151 423Q179 573 280 636L231 622L273 656Q379 709 494 534L479 695L346 769L177 717Z M214 485L237 422L291 402L254 427Z M255 574L312 587L374 574L322 609Z",ft),W(223,506,16,7,48,1),W(342,581,12,7,44,-4),W(260,367,12,8,35,-2),E("M190 359C124 554 220 706 324 707Q465 685 489 434L514 618L381 750L167 722L103 447Z","#805031",6),b("M159 496Q181 664 324 707Q469 670 491 490Q473 698 324 726Q187 703 159 496Z",ft),E("M195 641L219 624M251 666L237 699M320 704L323 742M380 686L401 727M432 649L466 672",null,5),W(349,439,8,7,67,-1,.58,2),W(331,455,8,7,51,-1,-.38,1.8),d>.07&&(m(0,0),f.globalAlpha=Ze(d,.07,.45),E("M140 543Q321 587 507 545L502 596Q339 643 146 590Z",Se(243,614,322,549),8),b("M163 564Q319 606 491 564Q346 615 163 564Z",ft),W(192,565,18,6,36,1),W(399,582,12,6,24,-1),b("M306 568L386 567L342 572Z","#f3ab72"),w()),X("M337 390L399 410L412 442L390 420Z M401 658L429 635L467 559Q449 631 401 658Z")}),A||d>=.999){w();return}if(d>.001){let Q=Ze(d,.001,.32);f.beginPath(),f.ellipse(324,516,361-Q*191,345-Q*140,0,0,2*ms),f.clip()}f.translate(324,509),f.scale(1/(1-.08*Qi(S)+.037*d),1),f.translate(-324+65*S*(1-.59*d),-509),f.translate(322+448*Math.sign(S)*d,526),f.scale(1-Qi(S)*.15,1),f.translate(-322+51*S,-526),E("M189 411Q218 368 255 350L341 335Q398 323 432 352L467 394L448 476Q472 590 414 706L386 760Q326 794 263 711L207 650Z",ft,9),E("M225 364Q294 399 357 370L420 346Q383 384 322 406L332 392L303 395L286 379L264 375L270 384Z",R,3),X("M316 414L354 365L347 385L392 354L338 403Z");let U=(Q,ve,q,Ue=0)=>{let M=E(Q,T(ve,q,ve+130,q-84,"#764124","#d4974c","#f5cd73","#ffdf94"),6);ae(M,()=>{E("M"+ve+" "+q+"q-34 -73 39 -110l-13 30l33 -23q-62 76 41 110l-84 20Z","#342029",0),W(ve+7,q-50,10,9,42,.35,.72,3),W(ve+12,q-15,9,9,-38,0,.68,2),Ue&&W(ve+60,q-126,7,7,43,3,.54,3)})};U("M217 430C214 390 229 382 263 397Q314 406 325 428Q333 452 340 501Q342 516 317 516L249 515Q229 512 226 497Z",223,506,1),U("M332 431Q332 419 366 401L403 381Q428 366 436 391Q451 433 442 485Q436 500 403 503L360 511Q344 517 342 490Z",341,501,1),U("M226 555Q220 517 253 517L321 517Q342 515 348 554L244 578Z",227,562),U("M352 552Q346 520 374 512L427 496Q452 490 446 539L361 558Z",355,551),U("M237 632Q300 611 349 616L368 726Q307 727 269 715Z",256,721),U("M355 610L426 591Q435 644 392 711L376 722Z",359,704),X("M303 419Q324 419 321 476L309 435L295 430Z M393 396Q423 371 430 405L422 400L425 412L414 393Z M381 590L438 583L420 604Z"),E("M169 579Q234 561 322 555L442 538Q450 555 434 588Q304 611 177 626Z",Se(193,590,365,539),7),E("M172 590L217 578L200 589L210 594L183 600L184 618L174 606Z M416 546L430 547L414 565L433 563L422 580L394 586Z",ft,1),X("M241 571L350 556L294 569L250 576Z"),W(208,576,16,6.6,35,-1),W(383,556,6,6,28,-1),m(321,578),(l===1||l===2)&&(f.save(),l===2&&f.scale(-1,1),E("M-101 -199L-75 -195L114 3L89 14Z",ps,6),v(-94,-194,90,8,2,"#daa564"),w()),E("M-12 0C-57 21 -49 67 -81 96L-48 85L-32 99Q-22 46 -5 19L24 81L54 75L9 -11Z",ps,6),E("M-29 -10L0 -29L27 -11L22 12L5 23L-24 13Z",ps,5),v(-9,-12,8,-17,4,"#db9862"),w(),w()}function Te(){let A=S*.8,j=B([324+A*39,291-(p.up||0)*18-14*d]),U=[1,1,-1,-1][l];we(j,318,291,Y+.55*ce+.05*S,1,U);let Q=A*U,ve=it(a*4.4+l),q=Wt(Re+ye),Ue=S*U,M=Ze(d,.05,.97),te=318-rt(76+Ue*16,80*Ue,M),re=271+7*ve*.13+7*M;function Z(){m(te,re,-.055*ve+.2*q+.11*Ue);let ge=it(a*4.4+l-.83)*9,de=it(a*4.4+l-1.6)*11;f.scale(1+q*.18+M*(.14+.24*nl(0,-Ue)),1),E(`M-2 2C-51 9 -34 ${48+ge} -115 ${55+de}Q-83 ${74+de} -43 ${56+ge}Q-17 42 4 9Z`,T(-108,37,-12,29,"#e42032","#b4172b","#590f21"),6),b(`M-9 10Q-50 ${65+ge} -97 ${57+de}Q-58 ${58+ge} -9 10Z`,"#ff6251"),E(`M3 -3C-50 ${-70+ge} -107 ${-15+de} -155 ${-45+de}Q-123 ${2+de} -77 ${-3+ge}C-49 ${-9+ge} -34 17 3 6Z`,T(-105,-36,-82,8,"#ff5646","#ce1128","#7f1227"),6),b(`M-137 ${-32+de}C-116 ${-21+de} -74 ${-43+ge} -49 ${-28+ge}Q-109 ${-22+de} -137 ${-32+de}Z`,"#ff9980"),b("M-65 -7L-3 -3L-2 16L-22 32L-17 16L-45 26L-25 9Z",ft),E("M-19 -15Q-2 -28 15 -14L22 1L12 16Q-7 27 -21 10Q-26 -1 -19 -15Z",T(-16,-13,15,12,"#fc5c47","#c11730","#6b1122"),5),b("M-11 -16L-6 2L5 11Q-9 7 -14 -3Z M6 -17L11 -6L13 5L18 -1Z",ft),b("M-20 1L-14 -12L-17 1Z M-4 -14L4 -16L6 -11Z","#ffd29d"),w()}Z();let se=E("M230 292Q226 246 256 216Q281 189 326 191C380 191 410 229 410 286C410 338 367 370 320 370Q230 363 230 292Z",H(260,341,353,202),8);ae(se,()=>{b("M215 320L236 233L282 202Q248 229 265 275L248 265Q251 345 365 359L338 377L254 362Z",ft),W(246,236,10,5,21,-2,.65,2.4),W(244,302,12,6,36,2,.75,2.2),X("M263 220Q310 176 361 208Q317 189 263 220ZM359 208L374 217L379 226Z")});let J=E("M227 270L235 237C277 254 363 253 399 234Q409 241 412 266L411 287C373 306 264 311 225 289Z",T(227,243,412,276,"#8e1426","#e31b2c","#c50c20","#fa3e38"),6);if(ae(J,()=>{if(b("M221 257L266 270L237 268L271 286L231 274L248 300L216 293Z M420 259L390 267L407 258L384 254L421 241Z","#721428"),b("M240 243Q314 265 388 242Q320 271 239 248Z M325 293L381 285L401 278Q382 290 325 293Z","#ff8a71"),d<.999){m(319+28*Q+284*d*U*S,0),f.scale(1-.17*Qi(Q),1),f.translate(-332,0),E("M237 249Q296 256 331 272Q367 253 406 246L389 269L399 268L370 292L353 289L333 297L310 296L300 290L294 293Q266 283 237 249Z",ft,1);let ge=Wt(p.blink??vn((a+l*.47)%2.9,1.35,1.427,1.49));for(let de of[-1,1])m(332+de*36,275),f.scale(de*1.14,nl(.008,(1-ge)*(1.24+.57*(p.fear||0)+.18*(p.talk||0)))),b("M-18 6Q-3 -2 17 -10Q9 11 -18 6Z",Lu),w();w()}}),d<.999){let ge=r*U,de=41*ge,_e=Wt(p.talk||0);if(m(0,0),d>.001){let xe=Ze(d,.001,.32);f.beginPath(),f.ellipse(320,282,173-87*xe,196-110*xe,0,0,2*ms),f.clip()}if(m(318+18*ge,305),d>.001){let xe=Ze(d,.015,.54);f.beginPath(),f.ellipse(Math.sign(ge)*216*xe,10,153-61*xe,151-96*xe,0,0,2*ms),f.clip()}f.scale(1-.12*Qi(ge),1);let ee=50*_e;E("M-110 -13Q-99 -51 -70 -34Q0 -4 73 -35Q110 -51 117 -3Q128 "+(44+ee*.5)+" 97 "+(66+ee*.6)+"Q79 "+(73+ee*.7)+" 38 "+(63+ee*.92)+"Q0 "+(99+ee)+" -37 "+(66+ee*.94)+" Q-92 "+(79+ee*.7)+" -107 "+(50+ee*.59)+"Q-120 23 -110 -13Z",H(-66,65,41,-29),8);let ze=de*.46,ne=xe=>ze*(1-xe*xe)+(86-10*_e)*xe,D=xe=>3+(54-39*_e)*(1-Ze(Qi(xe),-.04,.91)),k=xe=>30-4*_e+5*(1-xe*xe)-4*xe*xe*xe*xe,G=xe=>k(xe)+_e*(58-25*xe*xe),O=xe=>G(xe)+13+6*(1-xe*xe)-_e*(4+2*xe*xe),z=(xe,le=!1)=>Array.from({length:41},(Ae,Pe)=>{let fe=(le?20-Pe:Pe-20)/20;return ne(fe)+" "+xe(fe)}).join(" L"),F=(xe,le)=>"M"+z(xe)+" L"+z(le,!0)+"Z",K=ne(1),Me=O(1),be=new Path2D("M"+z(xe=>2)+` Q${K+11} 11 ${K+5} ${Me-13} Q${K+4} ${Me} ${K} ${Me} L`+z(O,!0)+` Q${-K-7} ${Me} ${-K-6} ${Me-14} Q${-K-9} 8 ${-K} 2Z`);f.fillStyle=ft,f.fill(be),f.strokeStyle=ft,f.lineWidth=7,f.stroke(be),ae(be,()=>{let xe=Ze(_e,.12,.6);m(ze*.55,G(0)+4+8*(1-xe)),_(0,0,52*xe,25*xe,"#b33747"),_(-9,-7*xe,24*xe,10*xe,"#ed6e65"),w();function le(Ae,Pe,fe){let $=E(F(Ee=>Ae(Ee)+(fe?5:3)*Math.pow(Ee,10),Ee=>Pe(Ee)-4*Math.pow(Ee,8)),fe?"#fff9de":"#e9dfbc",2.8);ae($,()=>{let Ee=fe?Ae:Pe;b(F(Ee,oe=>Ee(oe)+(fe?3:-3)),fe?"#d7c8aa":"#c3ab8f");for(let oe=-3;oe<=3;oe++){let De=oe/4,We=ne(De);v(We-De*3,Ae(De)-5,We+De*3,Pe(De)+5,2.4,"#423439")}})}le(Ae=>0,k,!0),le(G,O,!1)});let Ie=E("M-109 -1Q-101 -41 -76 -33Q-7 -4 81 -37Q105 -43 113 -6L106 17Q97 0 "+K+" "+D(1)+" L"+z(D,!0)+"Q-98 -2 -104 26Z",T(-53,-24,24,52,"#40381e",o,c,"#f4dc80"),4);ae(Ie,()=>{b("M-114 -35L108 -40L62 -11L24 -3L8 4L-29 -2L-51 3Z M-107 -1L-85 -26L-91 -4Z",ft),W(-63,-14,15,7,17,.5,.75,2),v(ze-15,4,ze-11,6,2.7,ft),v(ze+10,6,ze+14,4,2.7,ft),b("M"+(ze-14)+" "+(D(0)-10)+"q14 6 29 -1l-9 5Z",$c),X("M-94 -17L-86 -28L-58 -19Z")}),w(),w()}d>.02&&(m(0,0),f.beginPath(),f.ellipse(te,re,201*Ze(d,.02,.54),148*Ze(d,.02,.54),0,0,2*ms),f.clip(),Z(),w()),w()}function u(A,j,U,Q){let ve=j[0]-A[0],q=j[1]-A[1];m(...A,Au(-ve,q)),f.scale(U*pe,pe),Q(Yc(ve,q)/pe),w()}function g(A,j,U,Q=0){m(0,A,Q),f.scale(j/60,U/30);let ve=E("M-58 -23Q-6 -38 56 -23Q72 -6 57 23Q12 15 -55 26Q-71 6 -58 -23Z",Se(-49,11,45,-29),6);ae(ve,()=>{b("M-69 -20L-35 -24Q-51 -7 -36 32L-72 26Z M-59 -1Q-9 -16 65 -1Q-6 -7 -62 6Z",ft),W(-47,1,7,5,21,-1,.54,2.4),b("M-20 -24Q11 -34 55 -20Q10 -26 -20 -21Z M4 -6Q24 -10 46 -4Z","#f39a61")}),w()}function y(A){let j=E("M-38 -32Q-1 -55 35 -39Q63 -30 59 12Q58 35 33 46Q13 59 -3 47Q-28 55 -42 35Q-57 14 -38 -32Z",H(-41,1,40,31),7);ae(j,()=>{b("M-46 -41L54 -52L59 -22Q26 -40 -5 -20L-20 1L-14 -20L-44 10ZM-42 19Q-20 27 3 3Q-7 32 8 49L-8 54Q-7 28 -42 34Z",ft),W(11,-39,8,5,23,1,.55,2),b("M15 5Q42 1 43 -13Q45 13 15 5ZM11 31Q25 37 39 27Q33 40 11 31Z",R),X("M44 26L52 7Q56 24 44 26Z M-23 42L-12 40L-13 44Z")}),m(0,0),f.globalAlpha=1-Ze(d,.28,.7),E("M-44 23Q-67 -1 -43 -21Q-22 -35 7 -16Q17 -7 8 6Q-1 16 -20 9Q-19 24 -32 25Z",H(-32,15,-18,-28),5),b("M-45 15L-45 -8L-35 15L-22 8L-25 24Z",R),X("M-36 -19L-18 -26L-8 -22Z"),w(),d>.28&&(m(0,0),f.globalAlpha=Ze(d,.28,.7),E("M-38 -19Q-20 -29 27 -21Q46 -12 41 18Q25 23 14 14Q-9 24 -34 17Z",H(-27,16,29,-20),4),b("M7 17L4 -7L12 3L13 16Z",ft),W(-31,-22,5,6,25,-.2,.54,1.9),w())}let L=[];function P(A){let j=A<0?0:1,{hx:U,hy:Q}=i[j],ve=B([324+A*(139-9*Qi(S)+12*d)+S*(26-56*Ze(d,0,.4)),421]),q=[U,Q],Ue=U-ve[0],M=Q-ve[1],te=Ze(M,444,10),re=Ze(Yc(Ue,M),590,170),Z=Wt((A*Ue-166)/180),se=[rt(ve[0],U,.48)+A*(63+re*91+te*32-91*te*Z),rt(ve[1],Q,.48)+nl(0,-M)*.51+te*(130+re*60+100*Z)];L.push({part:"arm",k:A,q:ve,e:se,h:q}),u(ve,se,A,J=>{let ge=E(`M-50 -13C-42 -62 25 -74 55 -28Q76 -3 59 ${J*.4}Q70 ${J*.66} 43 ${J+10}Q-4 ${J+52} -44 ${J+12}Q-71 ${J*.68} -54 ${J*.31}Z`,H(-52,J*.63,55,0),7);ae(ge,()=>{b(`M-72 -34L-30 -54Q-59 -14 -31 ${J*.29}Q-6 ${J*.45} 29 ${J*.21}Q7 ${J*.54} -32 ${J*.46}Q-38 ${J*.67} -12 ${J*.84}L-13 ${J*.62}L31 ${J+13}L-78 ${J+25}Z`,ft),W(-42,2,9,6,36,-1,.68,2.5),W(-32,J*.59,8,6,J*.32,1,.59,2.6),X("M-14 -48Q28 -66 55 -12Q28 -45 -14 -48Z"),b(`M58 ${J*.43}Q54 ${J*.67} 24 ${J*.78}L40 ${J*.54}Z`,c)})}),u(se,q,A,J=>{let ge=E(`M-41 -23Q9 -50 39 -24C78 ${J*.28} 54 ${J*.46} 35 ${J-4}L-32 ${J}Q-65 ${J*.5} -41 -23Z`,H(-40,31,53,J*.43),7);ae(ge,()=>{b(`M-60 -26L37 -31L41 6L17 -2L-19 18L-29 ${J*.56}L-16 ${J*.44}L-24 ${J}L-58 ${J}Z`,ft),W(-31,J*.24,8,5,J*.39,-.45,.43,2.6),X(`M43 16Q62 34 39 ${J*.63}L44 ${J*.36}L36 ${J*.26}Z`)}),g(2,63,31,.05),g(J-40,47,19,-.055);let de=A<0&&l===0?1-Wt(p.palm||0):1;de>.001&&(m(0,J,-.07),f.scale(de,de),y(A),w())})}function C(A){let j=t.feet[A<0?0:1],U=B([324+A*65,674]),Q=[1e3*j[0],-1e3*j[1]+12-88],ve=Ze(Q[1]-U[1],660,222),q=[rt(U[0],Q[0],.46)+A*(35+139*ve)+S*(18+43*ve),rt(U[1],Q[1],.46)-ve*37];L.push({part:"leg",k:A,q:U,e:q,h:Q}),u(U,q,A,M=>{let te=E(`M-62 -15Q2 -58 51 -17Q93 ${M*.36} 51 ${M+10}Q-3 ${M+54} -46 ${M+12}Q-93 ${M*.45} -62 -15Z`,H(-41,24,64,M*.53),8);ae(te,()=>{b(`M-87 -20L61 -23Q53 ${M*.22} 4 ${M*.41}L13 ${M*.22}Q-34 ${M*.25} -41 ${M*.57}L-13 ${M*.38}Q-24 ${M*.65} 7 ${M*.88}L-83 ${M}Z`,ft),W(-24,M*.52,8,7,M*.3,-2,.68,2.7),W(-48,M*.89,9,7,-M*.23,-1,.86,2),X(`M50 ${M*.16}Q72 ${M*.26} 59 ${M*.61}L52 ${M*.38}L36 ${M*.29}Z`)})}),u(q,Q,A,M=>{let te=E(`M-49 -12L46 -12Q83 ${M*.33} 46 ${M*.68}L31 ${M+15}L-34 ${M+18}Q-42 ${M*.74} -59 ${M*.45}Q-64 ${M*.22} -49 -12Z`,H(-48,M*.21,51,M*.61),7);ae(te,()=>{b(`M-73 -11L63 9L55 52L29 32L-27 53L-17 42Q-40 ${M*.67} -7 ${M*.85}L-33 ${M*.76}L-27 ${M+14}L-69 ${M}Z`,ft),W(-29,M*.29,8,7,M*.44,.2,.53,2.6),W(-37,M*.7,6,6,-M*.32,1,.62,1.9),X(`M46 ${M*.3}L54 ${M*.48}L38 ${M*.69}L44 ${M*.5}Z`)}),g(2,73,35,-.06)}),we(Q,0,0,0,1,A),f.scale(1-.13*d,1);let Ue=E("M-34 -11Q-36 1 -47 16Q-65 41 -40 45L-9 45L-4 38L1 45L67 45Q84 39 70 21Q59 7 39 0L32 -13",H(-41,27,42,18),7);ae(Ue,()=>{b("M-51 -11L-21 -10L-31 13L-20 11L-37 33L-39 49L-66 48ZM-13 48Q-13 19 24 16Q-4 26 5 51Z",ft),W(-19,-18,6,5,21,0,.7,2),m(0,0),f.globalAlpha=1-Ze(d,.12,.65),E("M41 43Q41 29 59 32L65 44Z M-34 45Q-29 33 -21 38L-20 46Z","#f1db95",2),w(),X("M20 3Q41 3 55 18L41 13Z")}),w()}C(-1),C(1),ie(324,450),E("M173 437Q173 357 329 341Q471 337 473 429L419 501L230 501Z",R,9),w(),d<.999&&me(),P(-1),P(1),Te(),d>.17&&me(!0),p.audit&&p.audit({joints:L,back:d,turn:r,probes:[[199,431],[449,431],[324,343]].map(B)})}}}var{min:Eu,max:Kc,abs:Cu}=Math;function gs(s,e=0){let t=Mi(s),n=qc({CanvasTexture:at.CanvasTexture,DoubleSide:at.DoubleSide,Group:at.Group,LinearFilter:at.LinearFilter,LinearMipmapLinearFilter:at.LinearMipmapLinearFilter,Mesh:at.Mesh,MeshBasicMaterial:at.MeshBasicMaterial,PlaneGeometry:at.PlaneGeometry,SRGBColorSpace:at.SRGBColorSpace,Vector3:at.Vector3},"man",{resolution:e===0?864:576}),i=.598;t.name="studio/ink-hero-"+e,t.add(n.root),n.root.scale.setScalar(i);let a=[-1,1].map(_=>({side:_,front:1,pad:Mi(n.root)})),o=["#81933d","#678641","#8d963f","#8b9b42"][e],c=["#d0d977","#acc96c","#ded87b","#d7d870"][e],l=0,h={},r=0,d=!1,p=0,f=0,m=0,w=Jc(()=>({base:o,lit:c,o:h,t:l,turn:r,back:d,phase:f,force:m,index:e}));function T(_,b={}){l=_,h=b;let{camera:v,run:x=0,leap:R=0,carry:V=0,wave:N=0,stance:S=0,tuck:E=0,up:X=0}=b;t.updateWorldMatrix(!0,!1);let W=v?t.worldToLocal(v.position.clone()):Jo(0,0,3),ae=!!h.spin||!!h.shell,H=Math.atan2(W.x,W.z),Se=Math.atan2(W.y-.5,Math.hypot(W.x,W.z));if(ae&&t.parent?.parent&&v){let me=t.parent.parent.worldToLocal(v.position.clone()).sub(t.parent.position);H=Math.atan2(me.x,me.z),Se=0}if(n.root.rotation.set(-Se*(.26+.62*Ze(Cu(Se),.4,.78)),H,0,"YXZ"),n.root.position.set(0,0,0),(h.shell||h.bank!=null)&&v){let me=Jo(0,.435,0);n.root.quaternion.copy(t.getWorldQuaternion(new at.Quaternion).invert().multiply(v.getWorldQuaternion(new at.Quaternion))),n.root.rotateZ(h.bank||0),n.root.position.copy(me).sub(me.clone().applyQuaternion(n.root.quaternion)),H=h.shell?.28*it(l*3+e):H*.65}r=Math.max(-1,Math.min(1,-it(H)+(h.turn||0))),d=h.shell===!0?1:Ze(ht(H),-.21,-.74),f=h.phase??l*12+e,m=N*vn(l,1.3,1.99,2.7);let Re=S?h.stanceBlend??1:0,ye=it(l*2.97+e),Fe=S?S-1:e,ce=it(f),Y=x*ce,he=r*(.13*x+.217*R+.12*E)+.013*ye+Re*[-.16,.16,.04,-.11][Fe],Ce={},pe=[];for(let me of[-1,1]){let Te=me>0,u=me*(422+6*ye+R*126)+r*88+x*90*me*ce,g=617+9*me+9*ht(3.04*l+e)+184*x*(.5+.5*me*ht(f))+R*(Te?312:95),y=N*(Te?1:1-.73*Ze(l,2.4,3.8));if(u=rt(u,me*(442+16*Ze(l,2.4,3.8))+r*41,y),g=rt(g,rt(1055+108*me,920+82*me-314*E,Ze(l,2.4,3.8)),y),e===0&&l<2.64){let C=vn(l,1.05,1.51,2.64);u=rt(u,me*(Te?253:381),C),g=rt(g,Te?764:1128,C)}if(e===0&&l>=10.42&&l<12.6&&Te&&(u=rt(u,540,N),g=rt(g,681,N)),h.shell&&(u=me*442,g=Te?1191:900),e===2&&l>77.5&&!Te){let C=Ze(l,77.64,78.19);u=rt(u,-494,C),g=rt(g,982,C)}let L=Wt(R+.64*x);if(!h.shell){let C=(1-N)*(1-V)*(1-Ze(l,74,76)),A=.07*it(2.69*l+e)+.58*x*ce,j=L*(Fe===1?1:Fe===3?.62:0);u+=C*(60*me*A+119*r*L),g+=C*(me*(103*L*ht(f)+8*ht(2.74*l+e))+j*(Te?268:139)+L*78)}if(u=rt(u,[me*425,me*366-48,me*516,me*411+16][Fe],Re),g=rt(g,(Te?[731,1406,854,1390]:[1433,708,1196,783])[Fe]+ye*8,Re),l>=80.03&&l<82.14&&!Te){let C=Ze(l,80.03,80.279)*(1-Ze(l,81.89,82.14));u=rt(u,-426,C),g=rt(g,967,C)}if(h.spin){let C=h.spin;u=rt(u,me*(e===3?336:261),C),g=rt(g,(e===3?762:692)+me*82,C)}let P=192+85*E+R*68+[135,40,162,28][Fe]*Re;pe.push([.001*(me*P+93*me*Y),.001*(Kc(0,me*ht(f))*187*x+R*(me>0?119+38*e:212+29*ht(f)*x)+12)]),Ce[Te?"R":"L"]=[rt(u*.001,me*.187/i,V),rt((g-218*E)*.001,.369/i,V)]}let B=r,we={front:1-.19*r*r,side:B,headSide:Kc(-1,Eu(1,r+.21*(h.look||0))),head:d?sn:r};n.draw({skin:w,t:l,view:we,color:o,lean:he,tilt:-X*.09+.06*r+.015*it(l*3.1+e),walk:void 0,hipX:.021*ce*x,crouch:E*.74+.28*R+.11*x*(.5+.5*ht(f*2))+rt([.053,.14,.12,.02][Fe],[.12,.025,.32,.01][Fe],Re),feet:pe,...Ce}),a.forEach(({side:me,pad:Te})=>Te.position.copy(n.hands[me<0?"L":"R"])),n.root.updateWorldMatrix(!0,!0)}return{root:t,pose:T,legs:a}}var I0=new at.MeshBasicMaterial({color:1052441,side:at.BackSide}),U0=new at.SphereGeometry(1,24,16);var G0=Hi(16760661,.43,.27);var Iu=2*sn;function nh(s,e,t){s.clearRect(0,0,1240,1480),s.save(),s.translate(620,560),s.lineJoin="round",s.lineCap="round";let n="#170f1b",i="#b15e37",a="#ffefcb";function o(S,E,X=0,W=n){let ae=new Path2D(S);return E&&(s.fillStyle=E,s.fill(ae)),X&&(s.strokeStyle=W,s.lineWidth=X,s.stroke(ae)),ae}function c(S,E,X,W,ae,H=0,Se=0){s.beginPath(),s.ellipse(S,E,X,W,Se,0,Iu),s.fillStyle=ae,s.fill(),H&&(s.strokeStyle=n,s.lineWidth=H,s.stroke())}function l(S,E,X=-345,W=275,ae=-110,H=110){let Se=s.createLinearGradient(ae,X,H,W);return Se.addColorStop(0,S),Se.addColorStop(1,E),Se}function h(S,E,X,W,ae,H,Se,Re){s.beginPath(),s.moveTo(S,E),s.quadraticCurveTo(X,W,ae,H),s.lineWidth=Se,s.strokeStyle=Re,s.stroke()}function r(S,E,X,W,ae,H){s.beginPath(),s.moveTo(S,E),s.quadraticCurveTo(S+.34*X+.024*W,E+.34*W-.024*X,S+X,E+W),s.quadraticCurveTo(S+.5*X+ae*W/80,E+.5*W-ae*X/80,S,E),s.fillStyle=H,s.fill()}function d(S,E,X,W,ae,H,Se,Re,ye=9){for(let Fe=0;Fe<Se;Fe++){let ce=Fe/(Se-1),Y=it(Fe*25.39+S*11.09+E*3.2),he=.82+.283*Y;r(S+ce*X+Y*3,E+ce*W+6*ht(Fe*4.951),ae*he+Y*4,H*he+7*ht(Fe*8.6),ye+2*Y,Re)}}let p=Ze(e,83.8,84.31),f=Ze(e,85.817,86.077),m=vn(e,87.29,87.408,87.791),w=Ze(e,83.48,84.24)-.39*f,T=.634*Ze(e,81.97,82.64)-.594*Ze(e,83.12,83.77)+.71*it((e-84.17)*6.5)*vn(e,84.12,84.83,85.9),_=.044*it(4*e)+.087*T-.097*m,b=it(e*3.1),v=.81*Ze(e,82.01,83.273)-.76*Ze(e,83.526,84.251)+.26*m;s.save(),s.translate(0,-5*b),o("M-282 786 L-294 453 Q-309 246 -175 189 L-86 146 L97 148 Q255 192 286 367 L308 808Z",l("#ecac53","#713524",248,722),17),o("M-219 245 L0 548 L205 207 L115 135 L-107 123Z",n),o("M-167 211 Q-94 327 68 463 L43 545 L-262 280Z",l("#f4ba61","#a15c28",210,462),12),o("M-207 224 Q-146 329 60 510 L-3 493 L-140 407 L-227 282Z","#643522"),o("M101 228 Q123 287 -92 502 L-142 543 L-137 633 Q95 478 245 269 L195 203Z",l("#ffda86","#b3642a",287,529),14),o("M137 294 Q119 348 -62 510 Q28 462 98 389 L50 455 Q170 338 185 255Z","#854322"),o("M194 239 L126 352 M122 372 L95 399 M-157 287 L-115 346",null,7,"#ffdea3"),o("M-243 672 Q0 720 261 629 L277 725 Q1 805 -265 748Z",n,12);for(let S of[-1,1])s.save(),s.scale(S,1),s.translate(0,-21*v),o("M177 210 Q242 190 288 255 L282 232 Q365 325 374 480 L393 565 L369 546 L354 690 L326 632 L296 686 L244 605 L141 571 Q142 470 181 367 L149 405 Q175 310 234 273Z",l("#f5be62","#8b442a",250,559,314,154),15),o("M192 565 L210 389 L235 346 L201 382 L229 314 Q262 338 277 427 L297 394 Q311 465 276 562Z","#643825"),o("M307 283 L350 414 L320 376 L355 491 Q337 424 372 547 Q373 393 307 283Z","#ffde89"),o("M199 249 Q234 219 263 263 L292 278 Q241 204 199 249Z",a),o("M249 284 Q334 400 296 532 M224 326 L247 302 L237 347 M365 503 L339 542 L323 492 M163 439 L152 490",null,8),d(242,309,39,103,-25,54,10,n,13),d(324,370,23,70,-21,49,7,"#4e2924",11),d(338,484,0,100,-53,73,11,n,14),o("M198 455 Q278 404 313 522 L311 571 L265 620 L270 580 L203 630 L214 589 L170 613 Q149 553 198 455Z",n,10),o("M182 470 Q267 419 311 508 Q287 400 215 435Z","#ffc564"),s.restore();s.restore(),o("M-147 111 L-164 296 L-143 281 L-122 319 L-94 301 L-25 388 L-33 341 L12 390 L46 354 L82 361 L80 320 L136 288 L130 177Z","#281725",12),s.save(),s.translate(32*T,54*w-25*m+4*b),s.rotate(_);for(let S of[-1,1])s.save(),s.scale(S,1),s.translate(142,-185),s.rotate(.057*b+.12*w+S*.115*T-.19*m),s.scale(1-S*.091*T,1),o("M-71 7 Q-36 -75 33 -102 L80 -141 L70 -123 L171 -169 L232 -195 L211 -169 L224 -171 L159 -106 L182 -117 L141 -65 L135 -43 Q110 2 76 41 L75 21 L27 71Z",l("#ae6453","#42202b",-160,0,60,134),13),o("M12 -29 Q33 -86 190 -160 L141 -111 L160 -117 Q108 -53 98 -24 L55 28Z","#311822",6),o("M47 -49 L104 -101 L78 -87 L171 -145 L109 -83 L126 -90 Q60 2 65 15 Q73 -44 47 -49Z","#be6462"),o("M27 -89 L79 -130 L73 -118 L202 -181 L130 -133 L149 -154 L109 -129Z","#f4be90"),d(86,-23,76,-87,-38,15,12,"#180f1c",13),d(45,-85,74,-50,60,-34,9,"#351d2b",8),d(45,-69,45,-36,43,-35,7,"#e48b71",6),s.restore();o("M-236 -131 L-285 -187 L-252 -178 L-288 -227 L-242 -209 L-271 -249 L-187 -215 L-216 -261 L-172 -247 L-199 -304 L-145 -273 L-158 -318 L-112 -301 L-123 -339 L-71 -293 L-84 -345 L-27 -303 L-26 -353 L5 -319 L26 -346 L29 -310 L89 -344 L67 -304 L121 -321 L103 -297 L161 -313 L148 -272 L206 -294 L188 -252 L235 -263 L206 -228 L274 -244 L243 -195 L274 -196 L238 -134 L287 -143 L266 -97 L305 -102 L276 -52 L302 -48 L274 15 L304 -4 L278 58 L319 53 L274 116 L297 105 L254 168 L269 165 L213 195 L232 202 L180 236 L163 218 L142 259 L113 241 L92 282 L62 260 L32 294 L10 261 L-20 305 L-35 275 L-67 293 L-76 242 L-138 263 L-137 240 L-185 254 L-158 222 L-242 231 L-217 187 L-276 207 L-262 170 L-310 187 L-276 115 L-320 133 L-275 72 L-321 81 L-276 17 L-309 21 L-273 -24 L-301 -45 L-269 -62 L-292 -115Z",l("#a66350","#361e2d",-260,210,-91,93),14);for(let S of[-1,1])s.save(),s.scale(S,1),o("M102 -151 Q242 -156 271 -56 L243 -67 L280 5 L252 -12 L259 72 L193 171 L166 155 L180 210 L69 240 L9 138Z",l("#682f30","#a55837",-129,133,187,115)),d(145,-190,123,128,45,-42,17,n,13),d(214,-58,17,183,85,-69,22,"#1c1020",13),d(195,4,-12,128,85,-62,14,"#dc895c",10),d(127,32,1,122,82,43,17,"#512632",11),d(138,97,81,73,24,90,14,n,14),d(117,134,80,54,23,78,11,"#ebc8a9",8),d(120,169,74,7,27,83,10,"#4c242b",8),d(70,161,96,39,23,76,15,"#20121d",14),d(10,-232,129,-11,75,-74,19,n,11),d(14,-231,106,-19,53,-80,9,"#ffe9c9",9),d(7,-233,75,-11,45,-88,13,"#c8978d",10),d(10,-126,67,-25,57,-86,10,"#e48d62",9),s.restore();s.save(),s.translate(T*89,w*24-15*m);let x=it((e-81.03)*6.15)*Ze(e,83.47,82.39)-f*.87,R=Math.max(vn(e,81.66,81.74,81.83),vn(e,82.57,82.63,82.76));for(let S of[-1,1]){let E=S>0?1:0,X=Wt((1-p)*.772+f*E*.918+m*(E?.42:.43))*(1-R),W=35*(1-X)-E*f*36-m*25;if(s.save(),s.scale(S,1),s.scale(1-.17*T*S,1),o("M10 -44 Q13 -121 121 -152 Q196 -169 237 -117 L201 -116 L229 -96 L198 -89 L218 -73 L174 -62 Q159 -11 46 -21Z","#311523"),s.save(),s.translate(0,W),o("M8 -69 Q21 -175 102 -219 L80 -183 L168 -230 L143 -198 L213 -211 L182 -181 L223 -173 L185 -151 L224 -146 L183 -124 Q96 -121 26 -68Z","#49232a",11),o("M29 -97 L59 -155 L42 -122 L119 -197 L106 -171 L180 -193 L154 -166 L203 -156 Q99 -154 29 -97Z","#be8f72"),d(37,-109,99,-52,71,-33,18,"#211320",10),d(42,-130,82,-34,55,-55,9,"#ffdeb4",9),s.restore(),s.save(),s.translate(0,12*(1-X)),X>.038){s.save();let ae=o("M28 -56 Q96 "+(-60-X*80)+" 191 -94 L178 -84 Q156 "+(-86+X*112)+" 28 -56Z","#ffefc1",10);s.clip();let H=107+x*38*S;c(H,-70,18+3*m,31,n),c(H-5,-82,6,6,"#fff"),s.restore()}h(29,-55,94,-37-X*109,191,-94,11,n),h(60,-28,126,-8+15*X,165,-51,6,"#2c1420"),h(159,-39,188,-52,202,-73,5,"#c17854"),r(193,-79,44,-14,19,n),r(186,-64,51,-7,15,n),s.restore(),s.restore()}let V=51+T*88,N=vn(e,85.888,86.242,86.831)*12+m*12;s.save(),s.translate(V,0),o("M-188 102 Q-174 207 -112 223 L-131 247 L-70 229 L-67 266 L-31 248 L3 271 L31 248 L72 255 L63 229 L124 231 L112 210 Q165 181 170 131Z",l("#673232","#241424",125,255),10),d(-104,185,173,0,1,64,26,"#2b1624",13),d(-79,181,137,0,6,55,18,"#c78463",10),o("M-148 131 Q-40 "+(181+N)+" 106 124 Q76 "+(191+N)+" -34 "+(177+N)+" Q-109 174 -148 131Z",n,5),h(-45,190+N,0,198+N,55,182+N,7,"#d7a278"),o("M-56 -41 Q-106 -4 -161 23 L-145 24 L-196 62 L-177 66 Q-223 120 -170 151 L-186 158 L-118 166 L-136 184 L-66 169 Q-31 171 0 151 Q72 169 132 140 L160 139 L148 126 L189 99 L170 84 L175 61 Q151 27 96 10 L113 4 L51 -27 Q8 -56 -56 -41Z",l("#974b40","#57232c",-64,134,-60,108),8);for(let S of[-1,1]){s.save(),s.scale(S,1),d(22,4,36,95,96,32,16,"#3b1725",11),d(22,13,39,96,99,31,14,"#cb7752",9),d(33,62,11,57,79,51,10,"#241421",11),d(20,-19,85,32,38,-13,15,"#be8273",10);for(let E=0;E<4;E++)c(83+E%2*23,67+15*E,4.7,3.8,n);s.restore()}d(-51,-25,99,26,2,53,14,"#d38973",9),o("M-43 50 Q-31 28 17 33 Q54 37 53 60 Q51 88 17 105 Q1 115 -33 84 Q-49 74 -43 50Z","#17111e",7),o("M-35 53 Q-15 29 27 43 L43 54 L21 54 L27 61 Q-16 48 -35 63Z","#96a1a1"),c(18,45,11,4,"#fff9e2"),h(7,105,4,134,8,147,8,n),h(-91,143,-27,159,8,147,7,n),h(8,147,51,153,81,136,7,n);for(let S of[-1,1])for(let E=0;E<5;E++){let X=S*(438-E*18)-V*.54,W=3+E*56+w*(83+12*E)+11*it(e*4.62+E)+18*m;h(S*(78+E*8),67+E*14,S*(246+E*8),-17+41*E+w*25,X,W,9-E*.75,n),E%2===0&&h(S*(84+E*8),62+E*14,S*(246+E*8),-22+41*E+w*25,X,W-4,2.1,"#ffdab3")}s.restore(),s.restore(),s.restore(),s.restore()}var pt="#13121b",lt="#fff2d6",xn="#aca28c";var Uu=[{body:[166,161,.18,1],head:[201,109,.075,1.08],hips:[153,202],legs:[[85,186,62,254],[232,216,267,254]],arms:[[98,140,51,195,121,213,-.12,1.19],[225,139,263,178,302,132,.43,.85]]},{body:[178,117,-.129,1],head:[167,53,-.115,.96],hips:[190,175],legs:[[131,214,106,254],[232,210,232,254]],arms:[[115,104,72,158,56,85,-.37,.9],[233,96,274,160,262,200,.22,1.06]]},{body:[172,149,.31,.89],head:[193,92,.16,.95],hips:[155,196],legs:[[116,211,74,254],[219,187,264,248]],arms:[[121,110,76,108,38,77,-.49,.8],[220,130,263,150,319,166,1.21,.98]]},{body:[161,129,-.26,.98],head:[143,65,-.13,.96],hips:[174,176],legs:[[117,206,132,254],[243,146,265,215]],arms:[[100,116,60,172,46,99,-.48,.91],[212,99,266,63,306,25,.76,.76]]}];function ih(s){let{body:e,head:t,hips:n,legs:i,arms:a}=Uu[s],o=[],c=(E,X)=>[E,X];function l(E,X,W,ae,H){let Se=c,Re=Math.cos(W)*ae,ye=Math.sin(W)*ae;c=(Fe,ce)=>Se(E+Fe*Re-ce*ye,X+ce*Re+Fe*ye),H(),c=Se}function h(E,X=2,W=pt,ae=""){let H=[];for(let Re=0;Re<E.length;Re+=2){let ye=c(E[Re],E[Re+1]);(!Re||H.at(-1)[0]!==ye[0]||H.at(-1)[1]!==ye[1])&&H.push(ye)}if(ae&&X>=1.55)for(let Re=0;Re<2;Re++)H=H.flatMap((ye,Fe,ce)=>{let Y=ce[(Fe+1)%ce.length],he=Re?.235:.212;return[[(1-he)*ye[0]+he*Y[0],(1-he)*ye[1]+he*Y[1]],[he*ye[0]+(1-he)*Y[0],he*ye[1]+(1-he)*Y[1]]]});ae&&H.push(H[0]);let Se=[];H=H.filter((Re,ye,Fe)=>!ye||Re[0]!==Fe[ye-1][0]||Re[1]!==Fe[ye-1][1]);for(let Re=1;Re<H.length;Re++)Se.push(Math.hypot(H[Re][0]-H[Re-1][0],H[Re][1]-H[Re-1][1]));Se.length&&o.push({points:H,d:Se,w:X,colour:W,fill:ae})}let r=(E,X=pt,W=.72,ae=pt)=>h(E,W,ae,X),d=(E,X=.43)=>r(E,lt,X,lt),p=(E,X=1.8,W=pt)=>h(E,X,W),f=(E,X,W,ae,H,Se,Re=1,ye=pt,Fe=0)=>{for(let ce=0;ce<W;ce++){let Y=E+ce*ae,he=X+ce*Fe,Ce=.82+.17*Math.sin(ce*3.1);r([Y,he,Y+Re,he+.07*Se,Y+H*Ce,he+Se*Ce],ye,.25,ye)}};function m(E,X,W,ae,H,Se,Re=!1){let ye=Math.hypot(W-E,ae-X),Fe=Math.atan2(ae-X,W-E)-Math.PI/2;l(E,X,Fe,1,()=>{r([-H*.64,-H*.52,0,-H*.76,H*.82,-H*.45,H,ye*.338,H*.82,ye*.704,H*.54,ye+H*.44,-H*.37,ye+H*.58,-H*.77,ye*.91,-H,ye*.363],pt,3.8),r([-H*.58,-H*.337,H*.237,-H*.58,H*.756,-H*.105,H*.69,ye*.29,H*.44,ye*.57,H*.066,ye*.766,-H*.171,ye*.47,-H*.14,ye*.81,-H*.49,ye*.667,-H*.766,ye*.227],xn),d([-H*.59,-H*.19,H*.277,-H*.46,H*.615,-H*.07,H*.53,ye*.23,H*.08,ye*.47,-H*.267,ye*.304,-H*.406,ye*.569,-H*.643,ye*.111]),r([H*.8,ye*.123,H*.26,ye*.57,-H*.12,ye*.929,H*.58,ye*.706]),f(-H*.53,ye*.4,5,H*.189,H*.231,ye*.344,1.17,pt,1.3),f(-H*.57,ye*.57,6,H*.23,H*.59,-ye*.38,.87,pt,1.9),Re&&(r([-H*.79,ye*.6,-H*.276,ye*.7,H*.599,ye*.664,H*.702,ye*.866,0,ye*.95,-H*.65,ye*.84],pt,1.6,lt),p([-H*.69,ye*.72,-H*.11,ye*.82,H*.58,ye*.765],1.37,lt)),Re||p([H*.67,ye*.49,H*.33,ye*.77,H*.21,ye*.98],1.49,lt)})}function w(E){let[X,W]=n,[ae,H,Se,Re]=i[E],ye=E?1:-1;m(X+ye*24,W-6,ae,H,33,ye),m(ae,H,Se,Re,23,ye),l(ae,H,-ye*.28,1,()=>{r([-22,-10,-14,-21,8,-23,22,-9,16,15,2,23,-20,15],lt,4.2),r([-22,-6,-12,6,6,7,17,1,18,-8,22,-6,16,16,4,22,-21,16]),f(-5,-19,5,4,-9,17,1.7),r([-24,-12,-12,-18,7,-19,23,-14,25,-5,3,-9,-11,-8,-25,-1],pt,1.55,lt),p([-24,-8,-8,-14,13,-13,23,-9],1.4,lt),p([-19,11,4,14,18,8],2,lt)}),l(Se,Re,s===3&&E===1?.43:0,1,()=>{let Fe=ce=>ce.map((Y,he)=>he%2?Y:Y*ye);r(Fe([-14,-10,11,-11,19,-4,40,4,52,17,49,26,-13,28,-19,20]),lt,4.5),r(Fe([-15,-11,9,-11,16,-4,36,6,7,3,-4,11,-13,16,-15,21,48,18,49,25,-12,27,-19,20]));for(let ce=0;ce<3;ce++){let Y=9+ce*13;p(Fe([Y-4,9,Y+1,12,Y+4,20]),2.15),p(Fe([Y+2,14,Y+6,10,Y+9,13]),1.2)}})}function T(){let[E,X,W,ae]=e;l(E-16,X-3,W,ae,()=>{r([-100,-11,-89,-43,-69,-67,-34,-83,9,-86,43,-76,73,-50,89,-18,86,18,56,49,13,72,-31,68,-75,51,-97,22],pt,5),p([-96,-15,-85,-42,-67,-63,-34,-78,-1,-82,35,-75],3,lt),p([-93,12,-69,40,-37,55,14,61],1.3,lt),p([-89,-26,-68,-9,-41,-13,-32,-46,-57,-60,-73,-51],2.65,xn),p([-68,-9,-70,18,-54,44],1.4,lt),p([-33,-45,-9,-57,8,-80],2.5,xn),f(-76,-44,8,4,14,24,1.8,xn,-1),f(-79,-29,6,5,17,-23,1.2,lt,2),f(-93,-16,5,4,6,25,.94,lt,2),f(-60,16,8,5,15,26,1.51,xn),f(-64,34,8,5,19,-21,.89,xn)})}function _(){l(...e,()=>{r([-55,-28,-35,-42,0,-51,44,-44,65,-20,50,21,25,60,-26,66,-58,30],pt,7),r([-39,-31,-17,-41,18,-44,44,-31,51,-11,42,18,25,49,-7,57,-31,39,-47,10],lt,3),r([-43,-17,-20,-9,10,-16,43,-25,54,-8,37,-17,13,-8,17,9,47,5,14,14,11,30,34,24,9,35,3,56,30,47,8,64,-27,62,-48,32,-55,1,-37,9,-22,35,3,49,6,34,-18,29,6,29,10,14,-16,16,-41,0,-17,10,8,8,6,-6,-25,-2]),r([-40,-31,-13,-47,28,-44,45,-29,8,-19,-22,-12]),f(-39,7,7,4.32,10,18,1.37),f(21,8,5,3.43,-7,10,1),p([-44,11,-37,31,-13,52],2,xn)})}function b(E,X,W){l(E,X,W*.34,1,()=>{let ae=H=>H.map((Se,Re)=>Re%2?Se:Se*W);r(ae([-32,-13,-15,-30,10,-33,31,-18,38,7,8,25,-16,22,-28,9]),pt,5),r(ae([-28,-12,-12,-27,8,-28,27,-13,31,2,12,10,-6,9,-17,0,-9,-13,12,-20,-11,-17,-24,-4]),lt),r(ae([-12,-1,12,-14,24,-6,9,-9,-4,1])),p(ae([-16,12,4,18,23,10]),2.1,lt),p(ae([-24,17,-3,25,21,20]),1.84,lt),f(-9,-25,6,4,-9*W,13,1.19)})}function v(E,X,W,ae){l(E,X,W,ae,()=>{r([-30,-16,-16,-29,22,-29,35,-13,32,14,12,28,-19,24,-32,8],pt,4.9);for(let H=0;H<3;H++){let Se=-19+H*18,Re=[2,-2,1][H];l(Se,Re,H*.072-.056,1,()=>{r([-10,-19,-5,-26,5,-27,10,-21,9,-6,5,6,-7,8,-10,2],lt,2.4),r([-8,-17,-3,-9,6,-11,10,-18,9,-3,4,7,-7,8,-10,3]),p([-8,-16,-2,-18,4,-17],1.57),p([-5,-5,2,-6],1.42,lt)})}r([-32,-7,-19,-14,-10,-9,5,-3,4,5,-12,13,-23,9,-19,19,-31,9],lt,2.7),r([-29,0,-20,-4,-15,2,-3,2,3,-2,3,5,-12,13,-23,9]),f(-7,12,6,4,8,-11,.86,xn,1),p([13,15,24,9,26,0],2.4,xn)})}function x(E){let[X,W,ae,H,Se,Re,ye,Fe]=a[E],ce=E?1:-1;m(X,W,ae,H,25,ce,!0),b(X,W,ce),m(ae,H,Se,Re,27*Fe,ce,!0),v(Se,Re,ye,Fe)}function R(){l(...t,()=>{r([-33,-12,-59,-27,-83,-24,-110,-42,-95,-20,-78,-13,-60,-17,-38,-2],pt,2.1,lt),r([-42,-8,-65,-13,-75,-1,-104,3,-86,10,-67,8,-56,-2,-37,-1],pt,1.9,lt),p([-43,-11,-64,-22,-76,-20,-93,-29],1.53,lt),p([-45,-8,-63,-8,-72,3,-89,4],1.23,lt),r([-40,-2,-40,-20,-31,-35,-16,-43,6,-45,24,-41,36,-32,41,-17,40,-2,49,6,50,24,42,37,24,42,-7,42,-31,34,-47,23,-49,5],lt,4.14),r([-42,-12,-39,-25,-30,-36,-13,-43,6,-43,-7,-39,-18,-27,-13,-21,6,-17,21,-24,31,-25,38,-30,42,-19,32,-4,-1,2,-33,-2]),f(-21,-37,11,3.8,12,16,1.16,pt,-.33),f(-13,-25,9,4,11,-11,.92,pt,.12),r([-49,-18,-38,-25,-21,-17,10,-9,24,-11,42,-26,45,-8,39,3,14,9,-12,6,-38,0,-46,3],pt,1.7),p([-45,-23,-28,-18,-8,-11,16,-7,25,-9,41,-22],1.84,lt),p([-43,-5,-30,2,2,7,24,5,39,-1],1.37,lt),d([-25,-12,8,-2,1,1,-11,0,-20,-4]),d([20,-2,36,-15,33,-7,28,-2]),r([-47,4,-35,-3,-5,4,13,7,37,3,21,12,9,18,-7,17,-22,8,-37,8,-39,19,-42,25,-46,21],pt),f(-21,6,12,3.84,8,13,1.23,pt,.073),f(-17,11,7,4.5,15,-8,.77,pt,1.15),r([-36,9,-30,10,-16,24,-5,30,15,28,30,21,40,11,46,15,44,26,38,33,23,37,1,36,-18,31,-35,26,-40,21],pt,1),d([-35,14,-30,14,-20,26,-10,31,-28,26,-36,20]),d([14,32,28,27,42,15,42,22,34,30,27,33]);for(let E=0;E<3;E++)p([-29+E*4,15+E*4,-32+E*5.2,23+E*2],1.24),p([27+E*5,25-E*4,31+E*4,32-E*4],1.24);p([-38,18,-26,22,-14,29],1.03),p([23,31,37,24,43,17],1.12),p([-27,31,-8,38,13,39],1.32)})}function V(){l(...e,()=>{r([-50,31,-31,39,5,45,43,34,43,51,5,63,-29,58,-52,49],pt,1.8,lt),p([-42,37,-16,46,2,48,38,39],1.7,xn),p([-44,49,-27,53,2,56,36,49],1.6,lt),r([-2,42,16,39,21,58,4,63],xn,2.2),r([3,45,13,42,16,55,7,57],pt,1),p([6,48,15,50],1.6,lt),f(-29,42,5,4,-5,9,.86,xn,.71)})}let N=283;r([17,N,94,N-7,153,N-3,302,N-7,349,N-1,244,N+3,70,N+5]);for(let E=0;E<5;E++)p([52+E*21,289+E,174+E*29,286+E],1.5);w(0),s!==3&&w(1),x(1),T(),_(),V(),s===3&&w(1),x(0),R(),(s===0||s===2)&&v(...a[0].slice(4)),s===3&&v(...a[1].slice(4));let S=s%2===0?-1:1;for(let E=0;E<8;E++){let X=E*9,W=S<0?25:342,ae=s===0?95:178;r([W+X*.22,ae+E*4,W+S*3+X*.22,ae+E*4+.333,W-S*(E%3===0?59:26),ae+E*3-20])}return o}var Du="#13121b",rh=[0,1,2,3].map(ih);function Nu(){let s=[];function e(i,a=4,o=Du,c=""){s.push({points:i,w:a,colour:o,fill:c,d:i.slice(1).map(([l,h],r)=>Math.hypot(l-i[r][0],h-i[r][1]))})}function t(i,a,o,c,l,h,r){e(Array.from({length:37},(d,p)=>[i+ht(p*sn/18)*o,a+it(p*sn/18)*c]),l,r,h)}function n(i,a,...o){let c=[[i,a]];for(;o.length;){let[l,h,r,d]=o.splice(0,4);for(let p=1;p<=16;p++){let f=p/16;c.push([i*(1-f)**2+2*l*f*(1-f)+r*f*f,a*(1-f)**2+2*h*f*(1-f)+d*f*f])}i=r,a=d}e(c,8)}return{a:s,line:e,curve:n,oval:t}}function Ou(){let{a:s,line:e,oval:t,curve:n}=Nu(),i="#14131e",a="#fff7e2";function o(c,l=3,h="",r=i){let d=[];for(let p=0;p<c.length;p+=2)d.push([c[p],c[p+1]]);h&&d.push(d[0]),e(d,l,r,h)}for(let c=0;c<11;c++)o([55+c*6,271+c,292-c*3,263+c*1.7],2.65);o([149,216,126,244,113,261,116,270,180,270,174,257,152,252,174,217],4,a),o([210,225,230,252,256,274,284,271,282,260,271,255,257,250,242,219],4,a),o([130,232,140,246,160,249,159,238],2,i),o([241,247,254,241,261,253,247,256],2,i),t(212,171,66,79,6,i),t(214,171,58,75,3,a),o([241,106,237,134,265,154,243,178,260,212,239,231],5);for(let c=0;c<12;c++)o([226+c*2,194,249+c*2,164],1.2);o([173,129,160,113,189,55,214,56,211,91,224,121],4,a),o([185,86,185,69,199,62,191,84,198,103],3,i),o([143,124,165,104,197,107,225,131,232,172,219,207,192,233,151,240,125,202,119,164],5,a),o([164,108,159,147,172,165,160,201,170,235],3),o([126,146,159,147,217,141],4),o([124,187,167,196,219,182],4),o([135,205,172,212,224,190,224,201,180,222,144,220],3,i);for(let c=0;c<8;c++)o([178+5*c,181-c*2,188+5*c,167-c*2],1.1);o([153,127,111,128,74,151,81,172,99,167,122,158,142,163],4,a),o([217,125,247,151,280,144,287,125,246,116,220,106,202,109],4,a);for(let c=0;c<2;c++){let l=c?272:86,h=c?144:159;t(l,h,19,17,4,a);for(let r=0;r<3;r++)t(l-11+r*11,h+8+(r-1)**2*2,6,9,2,a);o([l-13,h-14,l-6,h-23,l+13,h-11],3)}o([203,32,231,20,255,36,232,28,220,44,239,56,215,56],3,i),o([146,41,155,25,170,18,190,20,204,29,216,58,204,78,185,79,169,74,142,62,110,67,118,52],4,a),n(152,29,161,9,185,18),o([141,39,164,34,182,32,206,40,214,50,189,39,165,41,142,48],2,i),o([146,46,158,52,172,51,173,39],2),t(156,49,2.1,2.7,1,i),o([118,64,142,59,170,58,186,63,181,70,152,64,131,62],2,i),o([183,54,190,60,182,72],2);for(let c=0;c<7;c++)o([176+3*c,26,183+3*c,20+c],1.26);return s}var lm=Ou();function ah(s,e,t,n,i,a=1,o=1){s.save(),s.translate(t+(o===-1?366*i:0),n),s.scale(i*o,i),s.lineJoin="round",s.lineCap="round";let l=e.reduce((p,f)=>p+f.d.reduce((m,w)=>m+w,0)+22,0)*a,h,r,d=0;e:for(let p=0;p<e.length;p++){let{points:f,w:m,colour:w,fill:T,d:_}=e[p];if(s.strokeStyle=w,s.lineWidth=m,p&&l<22){let b=Wt(l/22);h=rt(h,f[0][0],b),r=rt(r,f[0][1],b),d=.025*it(b*sn);break}l-=22,[h,r]=f[0],s.beginPath(),s.moveTo(h,r);for(let b=0;b<_.length;b++){let v=Wt(l/_[b]);if(h=rt(h,f[b+1][0],v),r=rt(r,f[b+1][1],v),s.lineTo(h,r),l-=_[b],v<1){s.stroke();break e}}T&&(s.fillStyle=T,s.fill()),s.stroke()}return s.restore(),[(t+i*(o===1?h:366-h)-600)/1e3,.003+d,(n+i*r-425)/1e3]}var ku=Hi(16773346,0,.77),zu=Hi(16768453,0,.61);for(let s of[ku,zu])s.emissive.copy(s.color),s.emissiveIntensity=.19;function Fu(s,e,t){let n=[dc,xc,wc,kc,null,Hc][s]({CanvasTexture:$n,DoubleSide:Vi,Group:En,LinearFilter:Wa,LinearMipmapLinearFilter:Qa,Mesh:dn,MeshBasicMaterial:kn,PlaneGeometry:zn,SRGBColorSpace:Zt,Vector3:I},e,{space:"screen",resolution:t});return i=>(n.poseScreen(i),n.canvas)}function Bu(s){let e=gs(new En,s),t;return e.root.traverse(n=>{n.material?.map?.image&&(t=n.material.map.image)}),(n,i)=>(e.pose(n,i),t)}return hh(Vu);})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
