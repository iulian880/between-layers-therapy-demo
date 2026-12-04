import{n as e}from"./motion.67zr6YDH.js";var t=`#version 300 es
precision highp float;

layout(location = 0) in vec2 a_position;
layout(location = 1) in vec2 a_drift;
layout(location = 2) in vec2 a_radiusDelay;

uniform vec2 u_size;
uniform float u_progress;
out float v_settled;

void main() {
  float elapsed = clamp((u_progress - a_radiusDelay.y) / 0.65, 0.0, 1.0);
  float remaining = 1.0 - elapsed;
  vec2 position = a_position + a_drift * remaining * remaining * remaining;
  vec2 clip = position / u_size * 2.0 - 1.0;

  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  gl_PointSize = 2.0 * a_radiusDelay.x * mix(0.42, 1.0, elapsed);
  v_settled = elapsed;
}
`,n=`#version 300 es
precision mediump float;

in float v_settled;
out vec4 outColor;

void main() {
  float radius = length(gl_PointCoord - 0.5);
  float coverage = 1.0 - smoothstep(0.30, 0.50, radius);
  vec3 cobalt = vec3(40.0, 63.0, 175.0) / 255.0;
  vec3 ochre = vec3(164.0, 111.0, 54.0) / 255.0;
  vec3 ink = mix(ochre, cobalt, 0.5 + 0.5 * v_settled);
  outColor = vec4(ink * coverage, coverage);
}
`;function r(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}function i(e){let i=r(e,e.VERTEX_SHADER,t),a=r(e,e.FRAGMENT_SHADER,n),o=i&&a?e.createProgram():null;return o&&i&&a&&(e.attachShader(o,i),e.attachShader(o,a),e.linkProgram(o)),i&&e.deleteShader(i),a&&e.deleteShader(a),!o||e.getProgramParameter(o,e.LINK_STATUS)?o:(e.deleteProgram(o),null)}function a(e,t,n,r){let a=i(e);if(!a)return null;let o=e.createBuffer();if(!o)return e.deleteProgram(a),null;let s=new Float32Array(t.length*6);t.forEach(({x:e,y:t,driftX:n,driftY:r,radius:i,delay:a},o)=>{s.set([e,t,n,r,i,a],o*6)}),e.useProgram(a),e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,s,e.STATIC_DRAW);let c=6*Float32Array.BYTES_PER_ELEMENT;for(let t=0;t<3;t++)e.enableVertexAttribArray(t),e.vertexAttribPointer(t,2,e.FLOAT,!1,c,t*8);let l=e.getUniformLocation(a,`u_progress`);return e.uniform2f(e.getUniformLocation(a,`u_size`),n,r),e.viewport(0,0,n,r),e.clearColor(0,0,0,0),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),{kind:`webgl2`,draw(n){e.clear(e.COLOR_BUFFER_BIT),e.uniform1f(l,n),e.drawArrays(e.POINTS,0,t.length)},dispose(){e.useProgram(null),e.deleteBuffer(o),e.deleteProgram(a)}}}function o(e,t,n,r){let i=e.getContext(`webgl2`,{antialias:!1,depth:!1});if(i)return a(i,t,n,r);let o=e.getContext(`2d`);return o?{kind:`canvas2d`,draw(e){o.clearRect(0,0,n,r),o.fillStyle=`#283faf`,o.beginPath();for(let n of t){let t=Math.max(0,Math.min(1,(e-n.delay)/.65)),r=(1-t)**3,i=n.x+n.driftX*r,a=n.y+n.driftY*r,s=n.radius*(.42+t*.58);o.moveTo(i+s,a),o.arc(i,a,s,0,2*Math.PI)}o.fill()},dispose(){o.clearRect(0,0,n,r)}}:null}function s(e,t,n){let r=t<400?40:56,i=Math.round(r*n/t),a=document.createElement(`canvas`);a.width=r,a.height=i;let o=a.getContext(`2d`,{willReadFrequently:!0});if(!o)return[];let s=Math.min(e.naturalWidth,e.naturalHeight*t/n),c=Math.min(e.naturalHeight,e.naturalWidth*n/t),l=(e.naturalWidth-s)*.5,u=(e.naturalHeight-c)*.4;o.drawImage(e,l,u,s,c,0,0,r,i);let d=o.getImageData(0,0,r,i).data,f=t/r,p=[];for(let e=0;e<i;e++)for(let t=0;t<r;t++){let a=1-d[(e*r+t)*4]/255;a<.16||p.push({x:(t+.5)*f,y:(e+.5)*n/i,driftX:(Math.random()-.3)*f*11,driftY:(Math.random()-.5)*f*8,radius:f*(.13+a*.35),delay:.21*t/r+Math.random()*.09})}return p}async function c(e,t,n){try{if(await e.decode(),n.matches)return;let{clientWidth:r,clientHeight:i}=e;if(!r||!i)return;let a=s(e,r,i);if(!a.length)return;t.width=r,t.height=i;let c=o(t,a,r,i);if(!c)return;t.dataset.inkRenderer=c.kind,t.hidden=!1;let l=performance.now(),u=0;function d(){cancelAnimationFrame(u),c?.dispose(),t.hidden=!0,t.style.removeProperty(`opacity`),n.removeEventListener(`change`,d),t.removeEventListener(`webglcontextlost`,d)}let f=e=>{let n=(e-l)/1320;n>=1?d():(c.draw(n),t.style.opacity=String(1-Math.max(0,(n-.45)/.55)),u=requestAnimationFrame(f))};n.addEventListener(`change`,d,{once:!0}),t.addEventListener(`webglcontextlost`,d,{once:!0}),f(l)}catch{}}function l(){let e=document.querySelector(`[data-portrait-print]`),t=matchMedia(`(prefers-reduced-motion: reduce)`);if(!e||t.matches||!(`IntersectionObserver`in window))return;let n=e.querySelector(`img`),r=e.querySelector(`canvas`);if(!n||!r)return;let i=new IntersectionObserver(([e])=>{e.isIntersecting&&(i.disconnect(),c(n,r,t))},{threshold:.14,rootMargin:`0px 0px -14% 0px`});i.observe(e)}e(),l();