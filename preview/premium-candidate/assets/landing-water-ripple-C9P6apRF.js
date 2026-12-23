var ae=Object.defineProperty;var oe=(a,o,e)=>o in a?ae(a,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[o]=e;var I=(a,o,e)=>oe(a,typeof o!="symbol"?o+"":o,e);class ${constructor(o,e,s=.968){I(this,"width");I(this,"height");I(this,"prev");I(this,"curr");I(this,"next");I(this,"damping");this.width=Math.max(16,Math.floor(o)),this.height=Math.max(12,Math.floor(e));const c=this.width*this.height;this.prev=new Float32Array(c),this.curr=new Float32Array(c),this.next=new Float32Array(c),this.damping=s}disturb(o,e,s=.65,c=2.6){const l=Math.round(Math.max(0,Math.min(1,o))*(this.width-1)),M=Math.round(Math.max(0,Math.min(1,e))*(this.height-1)),d=Math.max(1,Math.ceil(c)),E=c*c,L=Math.max(1,l-d),R=Math.min(this.width-2,l+d),p=Math.max(1,M-d),h=Math.min(this.height-2,M+d);for(let r=p;r<=h;r++){const y=r-M,v=r*this.width;for(let m=L;m<=R;m++){const A=m-l,u=A*A+y*y;if(u<=E){const U=Math.cos(Math.sqrt(u)/Math.max(.01,c)*Math.PI*.5),f=v+m;this.curr[f]=Math.max(-1.6,Math.min(1.6,this.curr[f]+s*U))}}}}step(){const{width:o,height:e,prev:s,curr:c,next:l,damping:M}=this;let d=0;for(let E=1;E<e-1;E++){const L=E*o;for(let R=1;R<o-1;R++){const p=L+R,r=((c[p-1]+c[p+1]+c[p-o]+c[p+o])*.5-s[p])*M;l[p]=r,d+=Math.abs(r)}}return this.prev=c,this.curr=l,this.next=s,d}clear(){this.prev.fill(0),this.curr.fill(0),this.next.fill(0)}}const ie=`
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`,se=`
precision mediump float;
varying vec2 v_uv;
uniform sampler2D u_photo;
uniform sampler2D u_wave;
uniform vec2 u_texel;
uniform float u_waterline;
uniform float u_strength;

void main() {
  // Pool surface spans lower portion of opening-dawn villa photograph;
  // softly feather across the waterline so villa architecture stays razor sharp.
  float poolMask = smoothstep(u_waterline - 0.06, u_waterline + 0.07, v_uv.y);

  float hL = texture2D(u_wave, v_uv - vec2(u_texel.x, 0.0)).r;
  float hR = texture2D(u_wave, v_uv + vec2(u_texel.x, 0.0)).r;
  float hU = texture2D(u_wave, v_uv - vec2(0.0, u_texel.y)).r;
  float hD = texture2D(u_wave, v_uv + vec2(0.0, u_texel.y)).r;

  vec2 slope = vec2(hR - hL, hD - hU);
  float slopeMag = length(slope);
  if (slopeMag < 0.0025) {
    gl_FragColor = vec4(0.0);
    return;
  }

  // Refracted pool reflection with subtle chromatic dispersion on wave crests
  vec2 offset = slope * u_strength * (0.14 + 0.86 * poolMask);
  vec2 uvR = clamp(v_uv + offset * 1.06, 0.002, 0.998);
  vec2 uvG = clamp(v_uv + offset, 0.002, 0.998);
  vec2 uvB = clamp(v_uv + offset * 0.94, 0.002, 0.998);

  vec3 refracted = vec3(
    texture2D(u_photo, uvR).r,
    texture2D(u_photo, uvG).g,
    texture2D(u_photo, uvB).b
  );

  // Warm dawn sunlight glint along sunward wave slopes (upper-left sunrise)
  vec3 normal = normalize(vec3(-slope.x * 4.6, -slope.y * 4.6, 1.0));
  vec3 lightDir = normalize(vec3(-0.36, -0.42, 0.83));
  float spec = pow(max(dot(normal, lightDir), 0.0), 22.0) * smoothstep(0.008, 0.09, slopeMag);
  vec3 dawnGold = vec3(1.0, 0.91, 0.74);
  vec3 coolRim = vec3(0.76, 0.87, 1.0);
  float fresnel = smoothstep(0.01, 0.095, slopeMag) * 0.24;

  vec3 color = clamp(
    refracted + dawnGold * (spec * (0.16 + 0.34 * poolMask)) + coolRim * (fresnel * (0.08 + 0.14 * poolMask)),
    0.0,
    1.0
  );
  float alpha = clamp(smoothstep(0.004, 0.05, slopeMag) * (0.18 + 0.74 * poolMask), 0.0, 0.92);
  // WebGL canvas uses default premultipliedAlpha:true; premultiply RGB by alpha
  // to prevent blown-out white additive halos over bright sky regions on WebKit/GPU.
  gl_FragColor = vec4(color * alpha, alpha);
}
`;function J(a){try{const o=a.getExtension("WEBGL_debug_renderer_info");if(!o)return!1;const e=String(a.getParameter(o.UNMASKED_RENDERER_WEBGL)??"");return/swiftshader|llvmpipe|software|mesa offscreen|microsoft basic/i.test(e)}catch{return!1}}function le(){var a;try{const o=document.createElement("canvas"),e=o.getContext("webgl",{alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"})??o.getContext("experimental-webgl",{alpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return!1;const s=J(e);return(a=e.getExtension("WEBGL_lose_context"))==null||a.loseContext(),!s}catch{return!1}}function j(a,o,e){const s=a.createShader(o);return s?(a.shaderSource(s,e),a.compileShader(s),a.getShaderParameter(s,a.COMPILE_STATUS)?s:(a.deleteShader(s),null)):null}function ce(a,o){if(!le())return null;const e=a.getContext("webgl",{alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"})??a.getContext("experimental-webgl",{alpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e||J(e))return null;const s=j(e,e.VERTEX_SHADER,ie),c=j(e,e.FRAGMENT_SHADER,se);if(!s||!c)return s&&e.deleteShader(s),c&&e.deleteShader(c),null;const l=e.createProgram();if(!l)return e.deleteShader(s),e.deleteShader(c),null;if(e.attachShader(l,s),e.attachShader(l,c),e.linkProgram(l),e.deleteShader(s),e.deleteShader(c),!e.getProgramParameter(l,e.LINK_STATUS))return e.deleteProgram(l),null;const M=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,M),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const d=e.createTexture(),E=e.createTexture();if(!M||!d||!E)return e.deleteProgram(l),null;e.useProgram(l);const L=e.getAttribLocation(l,"a_pos");e.enableVertexAttribArray(L),e.vertexAttribPointer(L,2,e.FLOAT,!1,0,0);const R=e.getUniformLocation(l,"u_photo"),p=e.getUniformLocation(l,"u_wave"),h=e.getUniformLocation(l,"u_texel"),r=e.getUniformLocation(l,"u_waterline"),y=e.getUniformLocation(l,"u_strength");e.uniform1i(R,0),e.uniform1i(p,1),e.uniform1f(y,.042);let v=!1,m=null;function A(u){if(!(!e||e.isContextLost()||!u.complete||u.naturalWidth===0))try{e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,d),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,u),v=!0}catch{v=!1}}return A(o),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,E),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.disable(e.BLEND),{kind:"webgl",uploadPhoto:A,resize(u,U,f){const D=Math.min(window.devicePixelRatio||1,f),w=Math.max(1,Math.round(u*D)),T=Math.max(1,Math.round(U*D));(a.width!==w||a.height!==T)&&(a.width=w,a.height=T),e.viewport(0,0,w,T)},draw(u,U){if(!v||e.isContextLost())return;const f=u.width*u.height;(!m||m.length!==f)&&(m=new Uint8Array(f));const D=u.curr;for(let w=0;w<f;w++){const T=Math.round(128+D[w]*112);m[w]=T<0?0:T>255?255:T}e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(l),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,d),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,E),e.texImage2D(e.TEXTURE_2D,0,e.LUMINANCE,u.width,u.height,0,e.LUMINANCE,e.UNSIGNED_BYTE,m),e.uniform2f(h,1/u.width,1/u.height),e.uniform1f(r,U),e.drawArrays(e.TRIANGLE_STRIP,0,4)},dispose(){e.isContextLost()||(e.deleteTexture(d),e.deleteTexture(E),e.deleteBuffer(M),e.deleteProgram(l))}}}function ue(a,o){var H;let e=a.querySelector(".opening-water");const s=a.querySelector(".opening-photo"),c=navigator.connection,l={engine:"off",disturbNormalized:()=>{},destroy:()=>{}};if(!e||!s||o.matches||c!=null&&c.saveData)return e&&(e.hidden=!0,e.dataset.waterEngine="off",e.dataset.waterActive="0"),l;const M=new AbortController,{signal:d}=M,E=((H=window.matchMedia)==null?void 0:H.call(window,"(pointer: coarse)").matches)??!1,L=typeof navigator.hardwareConcurrency=="number"&&navigator.hardwareConcurrency<=4;let R=E||L?1.25:1.75,p=new $(E||L?84:120,E||L?48:68),h=ce(e,s),r=h?null:e.getContext("2d");if(!h&&!r)return e.hidden=!0,e.dataset.waterEngine="off",l;let y=h?"webgl":"canvas2d";e.hidden=!1,e.dataset.waterEngine=y,e.dataset.waterActive="0";const v=[];let m=0,A=!0,u=0,U=0,f=null,D=0,w=!1;function T(){return window.innerWidth<=639?.67:.64}function N(){if(!e||w)return;const i=e.getBoundingClientRect();if(!(i.width<10||i.height<10)){if(h)h.resize(i.width,i.height,R);else if(r){const t=Math.min(window.devicePixelRatio||1,R),n=Math.max(1,Math.round(i.width*t)),g=Math.max(1,Math.round(i.height*t));(e.width!==n||e.height!==g)&&(e.width=n,e.height=g),r.setTransform(t,0,0,t,0,0)}}}function Q(i){if(!r||!e)return;const t=e.getBoundingClientRect(),n=t.width,g=t.height;if(r.clearRect(0,0,n,g),!v.length)return;const P=g*T();r.save(),r.globalCompositeOperation="screen";for(let x=v.length-1;x>=0;x--){const _=v[x];if(_.age+=i,_.age>=_.maxAge){v.splice(x,1);continue}const S=_.age/_.maxAge,ne=1-Math.pow(1-S,2.4),C=_.maxRadius*ne,W=_.v>=T()-.04,O=W?C*.34:C*.62,z=Math.sin(S*Math.PI)*(1-S)*_.strength,Y=_.u*n,k=_.v*g;r.beginPath(),r.ellipse(Y,k,Math.max(2,C),Math.max(1.5,O),0,0,Math.PI*2),r.strokeStyle=`rgba(255, 236, 198, ${(z*(W?.52:.28)).toFixed(3)})`,r.lineWidth=Math.max(.8,(1-S)*(W?2.4:1.5)),r.stroke(),C>14&&(r.beginPath(),r.ellipse(Y,k,C*.68,O*.68,0,0,Math.PI*2),r.strokeStyle=`rgba(186, 214, 255, ${(z*(W?.34:.16)).toFixed(3)})`,r.lineWidth=Math.max(.6,(1-S)*1.4),r.stroke()),k>=P-18&&C>8&&(r.beginPath(),r.ellipse(Y,k,C*.36,O*.36,0,Math.PI*1.05,Math.PI*1.95),r.strokeStyle=`rgba(255, 245, 224, ${(z*.38).toFixed(3)})`,r.lineWidth=1.1,r.stroke())}r.restore()}function q(){w||m||!A||document.hidden||o.matches||(U=performance.now(),e&&(e.dataset.waterActive="1"),m=requestAnimationFrame(V))}function X(){m&&(cancelAnimationFrame(m),m=0),e&&(e.dataset.waterActive="0")}function V(i){if(m=0,w||!A||document.hidden||o.matches){X();return}const t=performance.now(),n=Math.min(.05,Math.max(.008,(i-U)/1e3));U=i;let g=!1;if(h){const x=p.step();h.draw(p,T()),g=x>.015}else r&&(Q(n),g=v.length>0);if(performance.now()-t>18){if(u++,u>=6){if(u=0,R>1)R=1,p=new $(68,38),N();else if(h&&e){h.dispose(),h=null;const x=e.cloneNode(!1);e.replaceWith(x),b==null||b.unobserve(e),e=x,b==null||b.observe(e),r=e.getContext("2d"),y=r?"canvas2d":"off",e.dataset.waterEngine=y,N()}}}else u=Math.max(0,u-1);g?m=requestAnimationFrame(V):X()}function F(i,t,n=.65,g=2.6){if(w||o.matches)return;const P=Math.max(.01,Math.min(.99,i)),x=Math.max(.01,Math.min(.99,t));if(h){p.disturb(P,x,n,g);const _=T();if(x<_){const S=Math.min(.95,_+(_-x)*.42);p.disturb(P,S,n*.55,g*1.15)}}else v.length>=22&&v.shift(),v.push({u:P,v:x,age:0,maxAge:1.45+n*.55,maxRadius:((e==null?void 0:e.getBoundingClientRect().width)??360)*(.085+n*.065),strength:Math.min(1,n)});q()}function B(i,t){if(!e)return null;const n=e.getBoundingClientRect();if(n.width<=0||n.height<=0)return null;const g=(i-n.left)/n.width,P=(t-n.top)/n.height;return g<0||g>1||P<0||P>1?null:{u:g,v:P}}function Z(i){if(i.pointerType==="touch")return;const t=B(i.clientX,i.clientY);t&&(f&&Math.hypot(t.u-f.u,t.v-f.v)<.008||(f=t,F(t.u,t.v,.36,2.2)))}function ee(i){const t=B(i.clientX,i.clientY);t&&(f=t,F(t.u,t.v,.9,3.2))}function te(i){const t=i.touches[0];if(!t)return;const n=B(t.clientX,t.clientY);n&&(f=n,F(n.u,n.v,.85,3))}function re(i){const t=i.touches[0];if(!t)return;const n=B(t.clientX,t.clientY);n&&(f&&Math.hypot(n.u-f.u,n.v-f.v)<.014||(f=n,F(n.u,n.v,.34,2.1)))}s.addEventListener("load",()=>h==null?void 0:h.uploadPhoto(s),{signal:d}),a.addEventListener("pointermove",Z,{passive:!0,signal:d}),a.addEventListener("pointerdown",ee,{passive:!0,signal:d}),a.addEventListener("touchstart",te,{passive:!0,signal:d}),a.addEventListener("touchmove",re,{passive:!0,signal:d}),window.addEventListener("resize",N,{passive:!0,signal:d}),document.addEventListener("visibilitychange",()=>{document.hidden?X():A&&(v.length>0||h)&&q()},{signal:d}),o.addEventListener("change",()=>{o.matches&&(X(),p.clear(),v.length=0,e&&(e.hidden=!0,e.dataset.waterEngine="off"))},{signal:d});const G=typeof IntersectionObserver<"u"?new IntersectionObserver(i=>{A=i.some(t=>t.isIntersecting),A||X()},{threshold:.05}):null;G==null||G.observe(a);const b=typeof ResizeObserver<"u"?new ResizeObserver(N):null;b==null||b.observe(e),N();const K=()=>{if(w||!A||document.hidden||o.matches)return;const i=T(),t=.28+Math.random()*.44,n=i+.1+Math.random()*.14;F(t,n,.44,2.4)};return D=window.setInterval(K,5200),window.setTimeout(K,420),{get engine(){return y},disturbNormalized:F,destroy(){w=!0,M.abort(),X(),clearInterval(D),G==null||G.disconnect(),b==null||b.disconnect(),h==null||h.dispose(),h=null,p.clear(),v.length=0}}}export{$ as WaterHeightfield,ue as mountOpeningWaterRipple};
