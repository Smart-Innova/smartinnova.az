import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{V as t,fn as n,ft as r,gn as i,o as a,pn as o,s,w as c,xn as l}from"./r3f-CvgfQ7_2.js";import{i as u,n as d,o as f,r as p,t as m}from"./OutputPass-CgJ_2BcI.js";import{n as h}from"./FlightPage-BG28QmmZ.js";var g=e(l(),1),_=class extends f{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new c}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},v=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,y={uniforms:{tDiffuse:{value:null},uSun:{value:new n},uK:{value:0}},vertexShader:v,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uSun;
    uniform float uK;
    varying vec2 vUv;
    float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      if (uK > 0.003) {
        vec2 st = (uSun - vUv) * 0.85 / 22.0;
        vec2 p = vUv + st * h(gl_FragCoord.xy);
        vec3 s = vec3(0.0);
        float w = 1.0;
        for (int i = 0; i < 22; i++) {
          p += st;
          s += min(max(texture2D(tDiffuse, clamp(p, 0.001, 0.999)).rgb - 0.75, 0.0), 2.5) * w;
          w *= 0.95;
        }
        c.rgb += s / 22.0 * uK;
      }
      gl_FragColor = c;
    }`},b={uniforms:{tDiffuse:{value:null}},vertexShader:v,fragmentShader:`
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
      c.rgb = mix(vec3(l), c.rgb, 1.12);
      c.rgb = mix(c.rgb, c.rgb * c.rgb * (3.0 - 2.0 * c.rgb), 0.28);
      c.rgb *= mix(vec3(0.97, 0.99, 1.04), vec3(1.03, 1.0, 0.96), smoothstep(0.1, 0.8, l));
      c.rgb *= 1.0 - 0.26 * smoothstep(0.35, 0.85, length(vUv - 0.5));
      c.rgb += (h(gl_FragCoord.xy) - 0.5) / 200.0;
      gl_FragColor = c;
    }`};function x(){let e=s(e=>e.gl),c=s(e=>e.scene),l=s(e=>e.camera),f=s(e=>e.size),v=s(e=>e.viewport.dpr),{composer:x,shafts:S,dispose:C}=(0,g.useMemo)(()=>{let r=new i(2,2,{type:t,samples:4}),a=new p(e,r);a.addPass(new _(c,l));let o=new u(y);a.addPass(o);let s=new d(new n(256,256),.34,.55,1);a.addPass(s),a.addPass(new m);let f=new u(b);return a.addPass(f),{composer:a,shafts:o,dispose:()=>{o.dispose(),s.dispose(),f.dispose(),a.dispose()}}},[e,c,l]);(0,g.useEffect)(()=>{x.setPixelRatio(v),x.setSize(f.width,f.height)},[x,f,v]),(0,g.useEffect)(()=>()=>C(),[C]);let w=(0,g.useMemo)(()=>new o,[]);return a((e,t)=>{let n=h.uAirSunDir.value,i=l.getWorldDirection(w).dot(n);w.copy(l.position).addScaledVector(n,100).project(l),S.uniforms.uSun.value.set(w.x*.5+.5,w.y*.5+.5);let a=r.smoothstep(n.y,-.08,.04);S.uniforms.uK.value=.75*a*(1-h.uAirHaze.value)*r.smoothstep(i,.25,.75),x.render(t)},1),null}export{x as default};