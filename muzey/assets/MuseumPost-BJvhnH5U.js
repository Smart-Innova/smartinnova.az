import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{R as t,_n as n,cn as r,fn as i,o as a,pt as o,s}from"./r3f-zh3BhQYP.js";import{a as c,i as l,n as u,r as d,t as f}from"./OutputPass-C7zX4Kzn.js";import{h as p,m}from"./MuseumPage-Dma4v7Yp.js";var h=e(n(),1),g={uniforms:{tDiffuse:{value:null},darkness:{value:.32},aspect:{value:16/9}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float darkness;
    uniform float aspect;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 d = (vUv - 0.5) * vec2(aspect, 1.0) / max(aspect, 1.0);
      float v = smoothstep(0.78, 0.18, length(d) * 1.12);
      c.rgb *= mix(1.0, v, darkness);
      c.rgb += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
      gl_FragColor = c;
    }
  `},_=new Map;function v(e){e.traverse(e=>{let t=e;if(t.isMesh)for(let e of Array.isArray(t.material)?t.material:[t.material]){if(!(e instanceof o)||_.has(e))continue;let t=p(e);t!==1&&(e.color.multiplyScalar(t),_.set(e,t))}})}function y(){_.forEach((e,t)=>t.color.multiplyScalar(1/e)),_.clear()}function b({tier:e}){let n=s(e=>e.gl),o=s(e=>e.scene),p=s(e=>e.camera),_=s(e=>e.size),b=s(e=>e.viewport.dpr),x=m[e],{composer:S,finish:C,dispose:w}=(0,h.useMemo)(()=>{let e=new i(2,2,{type:t,samples:x.msaa}),a=new l(n,e);a.addPass(new d(o,p));let s=new u(new r(256,256),x.bloomStrength,x.bloomRadius,x.bloomThreshold);a.addPass(s),a.addPass(new f);let m=new c(g);return a.addPass(m),{composer:a,finish:m,dispose:()=>{s.dispose(),m.dispose(),a.dispose()}}},[n,o,p,x]);return(0,h.useEffect)(()=>{S.setPixelRatio(b),S.setSize(_.width,_.height),C.uniforms.aspect.value=_.width/Math.max(1,_.height)},[S,C,_,b]),(0,h.useEffect)(()=>{v(o);let e=window.setInterval(()=>v(o),2e3);return()=>{window.clearInterval(e),y(),w()}},[o,w]),a((e,t)=>S.render(t),1),null}export{b as default};