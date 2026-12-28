import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{C as t,Nt as n,O as r,Rt as i,V as a,Vt as o,_ as s,dn as c,fn as l,ft as u,gn as d,gt as f,it as p,j as m,mn as h,mt as g,o as _,pn as v,qt as y,s as b,v as x,xn as ee}from"./r3f-CvgfQ7_2.js";import{a as te,i as S,n as C,r as w,t as T}from"./OutputPass-CgJ_2BcI.js";import{C as E,O as D,b as O,h as k,k as ne,m as re,w as ie}from"./MuseumPage-BtQRhGve.js";import{r as A}from"./compileTarget-DT6ykG9N.js";import{i as j}from"./museum.config-DX_6jVeH.js";import{o as ae}from"./interiorDetailLayout-B-L5R71I.js";var M=e(ee(),1),N={xs:[-15.5,-7,7,15.5],z:24.95,y0:1.25,y1:8.75,halfW:1.1},P=new v(.24,-.55,-.8).normalize(),F={uWin:{value:0},uSkyRect:{value:new h},uSky:{value:new h}},I=e=>e.toFixed(4),L=`
uniform float uWin;
uniform vec4 uSkyRect;
uniform vec4 uSky;
float dlBox(float d, float hw, float s) { return 1.0 - smoothstep(hw - s, hw + s, abs(d)); }
float dlBar(float d, float s) { return mix(1.0, smoothstep(0.0, 0.05 + s, abs(d)), 0.05 / (0.05 + s * 0.6)); }
float windowLight(vec3 p) {
  if (p.z > 24.6 || p.z < 0.0 || abs(p.x) > 17.5 || p.y > 9.0) return 0.0;
  float t = (${I(N.z)} - p.z) / ${I(-P.z)};
  vec2 h = p.xy - t * vec2(${I(P.x)}, ${I(P.y)});
  float s = 0.03 + 0.016 * t;
  float ax = abs(h.x);
  float dx = ax - (ax < 11.25 ? 7.0 : 15.5);
  float dy = h.y - 5.0;
  return dlBox(dx, 1.1, s) * dlBox(dy, 3.75, s) * dlBar(abs(dx) - 0.55, s)
    * dlBar(dy, s) * dlBar(abs(dy) - 2.5, s);
}
float skyLight(vec3 p) {
  float k = uSky.z - p.y;
  if (k < 0.0) return 0.0;
  vec2 q = p.xz - uSky.xy * k;
  vec2 c = (uSkyRect.xy + uSkyRect.zw) * 0.5;
  vec2 hw = (uSkyRect.zw - uSkyRect.xy) * 0.5;
  float s = 0.05 + 0.035 * k;
  vec2 d = q - c;
  // beams between the glazing bars, 2.5 m apart along the skylight
  float along = hw.x > hw.y ? d.x + hw.x + 1.0 : d.y + hw.y + 1.0;
  float bar = abs(fract(along / 2.5 + 0.5) - 0.5) * 2.5;
  return dlBox(d.x, hw.x, s) * dlBox(d.y, hw.y, s) * mix(0.45, 1.0, smoothstep(0.02, 0.2 + s, bar));
}
float daylightAt(vec3 p) {
  float l = 0.0;
  if (uWin > 0.0) l += uWin * windowLight(p);
  if (uSky.w > 0.0) l += uSky.w * 0.6 * skyLight(p);
  return l;
}
`,R=j.find(e=>e.kind===`lobby`),z=ae(j,e=>D(e).ceiling===`skylight`),B=14,V=(e,t,n)=>Math.hypot(Math.max(n.minX-e,0,e-n.maxX),Math.max(n.minZ-t,0,t-n.maxZ));function H(e,t,n){let r=e=>1-u.smoothstep(e,B*.5,B),i=n*r(V(e,t,R.rect)),a=null,o=B;for(let n of z){let r=V(e,t,n.rect);r<o&&(o=r,a=n)}F.uWin.value=i;let s=F.uSky.value;if(a){let e=a.rect;F.uSkyRect.value.set(e.minX,e.minZ,e.maxX,e.maxZ),s.set(a.driftX/a.top,a.driftZ/a.top,a.top,n*r(o))}else s.w=0;return i>.01||s.w>.01}var U=700,W=11;function G(){let e=new Float32Array(U*3),t=7;for(let n=0;n<e.length;n++)t=t*16807%0x7fffffff,e[n]=t/0x7fffffff;let r=new x;r.setAttribute(`position`,new s(e,3));let i=new y({uniforms:{...F,uTime:{value:0},uPx:{value:1}},vertexShader:`
      ${L}
      uniform float uTime;
      uniform float uPx;
      varying float vA;
      void main() {
        float b = ${I(W)};
        vec3 drift = vec3(sin(uTime * 0.11 + position.y * 40.0) * 0.35, uTime * -0.025, cos(uTime * 0.09 + position.x * 40.0) * 0.35);
        vec3 p = mod(position * b + drift - cameraPosition, b) - b * 0.5 + cameraPosition;
        float d = distance(p, cameraPosition);
        vA = daylightAt(p) * smoothstep(0.6, 1.6, d) * (1.0 - smoothstep(b * 0.36, b * 0.5, d))
          * (0.45 + 0.55 * sin(uTime * (0.6 + position.z) + position.x * 60.0));
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        gl_PointSize = vA > 0.01 ? clamp(uPx * (0.006 + 0.007 * position.z) / d, 1.5, 7.0) : 0.0;
      }`,fragmentShader:`
      varying float vA;
      void main() {
        float r = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(vec3(1.0, 0.9, 0.72) * vA * (1.0 - smoothstep(0.2, 1.0, r)) * 0.9, 0.0);
      }`,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201}),a=new n(r,i);return a.frustumCulled=!1,a.renderOrder=5,a.name=`daylight-dust`,{points:a,update(e,t){i.uniforms.uTime.value=e,i.uniforms.uPx.value=t},dispose(){r.dispose(),i.dispose()}}}var K=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function q(e,t,n){let r=.2126*e+.7152*t+.0722*n,i=(1-K(.05,.5,r))*K(0,.08,r),a=K(.4,.85,r)*(1-.55*K(.88,1,r)),o=[1+.045*i+.022*a,1-.005*i+.002*a,1-.06*i-.052*a];return[e,t,n].map((e,t)=>{let n=(e+(e*e*(3-2*e)-e)*.2)*o[t];return Math.min(1,Math.max(0,n))})}function oe(e=32){let n=new Uint8Array(e**3*4),a=0;for(let t=0;t<e;t++)for(let r=0;r<e;r++)for(let i=0;i<e;i++){let o=q(i/(e-1),r/(e-1),t/(e-1));for(let e of o)n[a++]=Math.round(e*255);n[a++]=255}let o=new r(n,e,e,e);return o.format=i,o.minFilter=o.magFilter=p,o.wrapS=o.wrapT=o.wrapR=t,o.unpackAlignment=4,o.needsUpdate=!0,o}var J=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,Y=`
  uniform sampler2D tDepth;
  uniform mat4 uInvViewProj;
  vec3 worldAt(vec2 uv) {
    vec4 p = uInvViewProj * vec4(vec3(uv, texture2D(tDepth, uv).r) * 2.0 - 1.0, 1.0);
    return p.xyz / p.w;
  }
`,X=14,se=()=>new y({uniforms:{...F,tDepth:{value:null},uInvViewProj:{value:new g},uEye:{value:new v},uSunDir:{value:P}},vertexShader:J,fragmentShader:`
      ${L}
      ${Y}
      uniform vec3 uEye;
      uniform vec3 uSunDir;
      varying vec2 vUv;
      void main() {
        vec3 v = worldAt(vUv) - uEye;
        float len = min(length(v), 36.0);
        vec3 dir = normalize(v);
        float dl = len / ${X}.0;
        float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
        float sum = 0.0;
        for (int i = 0; i < ${X}; i++) sum += daylightAt(uEye + dir * dl * (float(i) + jitter));
        // haze scatters forwards: beams are brightest when looking towards the light
        float phase = 0.6 + 0.6 * pow(clamp(dot(dir, -uSunDir) * 0.5 + 0.5, 0.0, 1.0), 3.0);
        gl_FragColor = vec4(sum * dl * phase);
      }`,depthTest:!1,depthWrite:!1}),ce={uniforms:{...F,tScene:{value:null},tBeams:{value:null},tDepth:{value:null},uInvViewProj:{value:new g},uBeamTexel:{value:new l},uLight:{value:0}},vertexShader:J,fragmentShader:`
    ${L}
    ${Y}
    uniform sampler2D tScene;
    uniform sampler2D tBeams;
    uniform vec2 uBeamTexel;
    uniform float uLight;
    varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tScene, vUv);
      if (uLight > 0.0) {
        float open = clamp(c.a, 0.0, 1.0);
        c.rgb *= 1.0 + vec3(0.72, 0.6, 0.42) * daylightAt(worldAt(vUv)) * open;
        float beam = 0.0;
        for (int x = -1; x <= 1; x++)
          for (int y = -1; y <= 1; y++) beam += texture2D(tBeams, vUv + vec2(x, y) * uBeamTexel).r;
        // levels off, so a long look through the haze never washes the hall out
        float haze = 0.09 * (1.0 - exp(-beam / 9.0 * 0.13));
        c.rgb += vec3(1.0, 0.8, 0.54) * haze * mix(0.15, 1.0, open);
      }
      gl_FragColor = c;
    }`},le={uniforms:{tDiffuse:{value:null},tScene:{value:null},tLut:{value:null},darkness:{value:.32},aspect:{value:16/9}},vertexShader:J,fragmentShader:`
    precision highp sampler3D;
    uniform sampler2D tDiffuse;
    uniform sampler2D tScene;
    uniform sampler3D tLut;
    uniform float darkness;
    uniform float aspect;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      vec3 look = texture(tLut, clamp(c.rgb, 0.0, 1.0) * ${(31/32).toFixed(6)} + ${(.5/32).toFixed(6)}).rgb;
      // alpha 0 marks a carpet: its photograph keeps its own colours
      c.rgb = mix(c.rgb, look, clamp(texture2D(tScene, vUv).a, 0.0, 1.0));
      vec2 d = (vUv - 0.5) * vec2(aspect, 1.0) / max(aspect, 1.0);
      float v = smoothstep(0.78, 0.18, length(d) * 1.12);
      c.rgb *= mix(1.0, v, darkness);
      c.rgb += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
      gl_FragColor = vec4(c.rgb, 1.0);
    }
  `},Z=new Map;function Q(e){e.traverse(e=>{let t=e;if(t.isMesh)for(let e of Array.isArray(t.material)?t.material:[t.material]){if(!(e instanceof f)||Z.has(e))continue;let t=k(e);t!==1&&(e.color.multiplyScalar(t),Z.set(e,t))}})}function $(){Z.forEach((e,t)=>t.color.multiplyScalar(1/e)),Z.clear()}function ue(e,t,n){let r=re[t],i=new d(2,2,{type:a,samples:n?0:r.msaa,depthTexture:new m(2,2,c)}),s=new d(2,2,{type:a,format:o,depthBuffer:!1}),u=new w(e,new d(2,2,{type:a})),f=new S(ce),p=f.uniforms;p.uWin=F.uWin,p.uSky=F.uSky,p.uSkyRect=F.uSkyRect,p.tScene.value=i.texture,p.tDepth.value=i.depthTexture,p.tBeams.value=s.texture;let h=new C(new l(256,256),r.bloomStrength,r.bloomRadius,r.bloomThreshold),g=new T,_=new S(le),v=oe();_.uniforms.tLut.value=v,_.uniforms.tScene.value=i.texture;for(let e of[f,h,g,_])u.addPass(e);let y=se();y.uniforms.tDepth.value=i.depthTexture;let b=new te(y);return{composer:u,sceneTarget:i,setSize(e,t,n){let r=Math.max(2,Math.floor(e*n)),a=Math.max(2,Math.floor(t*n));i.setSize(r,a),s.setSize(r>>1,a>>1),p.uBeamTexel.value.set(2/r,2/a),u.setPixelRatio(n),u.setSize(e,t),_.uniforms.aspect.value=e/Math.max(1,t)},renderPlain(){g.renderToScreen=!0,g.render(e,i,i,0,!1)},daylight(t,n){p.uLight.value=+!!n,n&&(p.uInvViewProj.value.copy(t.matrixWorld).multiply(t.projectionMatrixInverse),y.uniforms.uInvViewProj.value.copy(p.uInvViewProj.value),y.uniforms.uEye.value.setFromMatrixPosition(t.matrixWorld),e.setRenderTarget(s),b.render(e),e.setRenderTarget(null))},dispose(){b.dispose(),y.dispose(),v.dispose();for(let e of[f,h,g,_])e.dispose();u.dispose(),s.dispose(),i.depthTexture?.dispose(),i.dispose()}}}function de({tier:e,extras:t,plain:n=!1}){let r=b(e=>e.gl),i=b(e=>e.scene),a=b(e=>e.camera),o=b(e=>e.size),s=b(e=>e.viewport.dpr),c=(0,M.useMemo)(()=>ue(r,e,n),[r,e,n]);(0,M.useEffect)(()=>c.setSize(o.width,o.height,s),[c,o,s]),(0,M.useEffect)(()=>(O.value=+!n,A(c.sceneTarget),()=>{O.value=0,A(null),c.dispose()}),[c,n]);let l=(0,M.useMemo)(()=>t?new ne:null,[t]);(0,M.useEffect)(()=>l?.setSize(o.width*s,o.height*s),[l,o,s]),(0,M.useEffect)(()=>()=>l?.dispose(),[l]);let u=(0,M.useMemo)(()=>t?G():null,[t]);return(0,M.useEffect)(()=>{if(!u)return;i.add(u.points);let e=()=>i.getObjectByName(`daylight-shafts`),t=()=>{let t=e();t&&(t.visible=!1)};t();let n=window.setInterval(t,1e3);return()=>{window.clearInterval(n);let t=e();t&&(t.visible=!0),i.remove(u.points),u.dispose()}},[u,i]),(0,M.useEffect)(()=>{Q(i);let e=window.setInterval(()=>Q(i),2e3);return()=>{window.clearInterval(e),$()}},[i]),_(({clock:e},t)=>{let d=!1;if(l&&u){a.updateMatrixWorld();let{x:t,z:n}=a.position;d=H(t,n,E(ie(),0)),u.points.visible=!1,l.update(r,i,a),u.points.visible=d,u.update(e.elapsedTime,o.height*s/(2*Math.tan(a.fov*Math.PI/360)))}if(r.setRenderTarget(c.sceneTarget),r.clear(),r.render(i,a),r.setRenderTarget(null),n)return c.renderPlain();c.daylight(a,d),c.composer.render(t)},1),null}export{de as default};