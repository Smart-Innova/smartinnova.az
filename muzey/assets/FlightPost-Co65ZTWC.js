import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{R as t,_n as n,cn as r,fn as i,ln as a,lt as o,o as s,s as c}from"./r3f-zh3BhQYP.js";import{a as l,i as u,n as d,r as f,t as p}from"./OutputPass-C7zX4Kzn.js";import{n as m}from"./FlightPage-ORS5eI4S.js";var h=e(n(),1),g=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,_={uniforms:{tDiffuse:{value:null},uSun:{value:new r},uK:{value:0}},vertexShader:g,fragmentShader:`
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
    }`},v={uniforms:{tDiffuse:{value:null}},vertexShader:g,fragmentShader:`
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
    }`};function y(){let e=c(e=>e.gl),n=c(e=>e.scene),g=c(e=>e.camera),y=c(e=>e.size),b=c(e=>e.viewport.dpr),{composer:x,shafts:S,dispose:C}=(0,h.useMemo)(()=>{let a=new i(2,2,{type:t,samples:4}),o=new u(e,a);o.addPass(new f(n,g));let s=new l(_);o.addPass(s);let c=new d(new r(256,256),.34,.55,1);o.addPass(c),o.addPass(new p);let m=new l(v);return o.addPass(m),{composer:o,shafts:s,dispose:()=>{s.dispose(),c.dispose(),m.dispose(),o.dispose()}}},[e,n,g]);(0,h.useEffect)(()=>{x.setPixelRatio(b),x.setSize(y.width,y.height)},[x,y,b]),(0,h.useEffect)(()=>()=>C(),[C]);let w=(0,h.useMemo)(()=>new a,[]);return s((e,t)=>{let n=m.uAirSunDir.value,r=g.getWorldDirection(w).dot(n);w.copy(g.position).addScaledVector(n,100).project(g),S.uniforms.uSun.value.set(w.x*.5+.5,w.y*.5+.5);let i=o.smoothstep(n.y,-.08,.04);S.uniforms.uK.value=.75*i*(1-m.uAirHaze.value)*o.smoothstep(r,.25,.75),x.render(t)},1),null}export{y as default};