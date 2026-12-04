import{t as e}from"./webgl.CoFtF7kG.js";var t=`#version 300 es
precision highp float;

layout(location = 0) in vec3 a_sheet;
uniform vec3 u_shape;
uniform vec2 u_tilt;
uniform float u_aspect;
out vec3 v_world;
out vec3 v_paper;

const float TAU = 6.2831853;

vec3 path(float u, float sheet) {
  float stagger = (sheet - 1.0) * 0.18;
  float angle = u * TAU * 0.94 + sheet * 0.62;
  vec3 coil = vec3(
    0.60 * cos(angle) + 0.19 * cos(angle * 2.8 + sheet),
    0.54 * sin(angle) + 0.13 * sin(angle * 3.1 + sheet),
    0.26 * sin(angle * 1.86 + sheet) + stagger
  );

  float loop = (u * 1.03 + 0.15 * sheet) * TAU;
  vec3 braid = vec3(
    0.68 * sin(loop) + stagger * 1.25,
    0.40 * sin(2.0 * loop + 0.15 * sheet),
    0.25 * cos(loop * 2.0 + sheet) + stagger
  );
  braid.xy = mat2(0.90, 0.43, -0.43, 0.90) * braid.xy;

  vec3 opening = vec3(
    (u - 0.5) * 1.68 + 0.08 * sin(u * TAU + sheet),
    (u - 0.54) * 0.48 + 0.26 * sin(u * TAU - 0.65 * sheet) + stagger * 2.05,
    0.26 * cos(u * TAU + sheet * 0.75) + stagger
  );

  return coil * u_shape.x + braid * u_shape.y + opening * u_shape.z;
}

void main() {
  float u = a_sheet.x;
  float across = a_sheet.y;
  float sheet = a_sheet.z;
  vec3 tangent = normalize(path(u + 0.002, sheet) - path(u - 0.002, sheet));
  vec3 side = normalize(cross(tangent, vec3(0.12, -0.21, 1.0)));
  vec3 bend = cross(side, tangent);
  float crease = sin(u * TAU * 1.22 + sheet * 1.8);
  float width = mix(0.143, 0.045, pow(abs(2.0 * u - 1.0), 5.0));
  vec3 curl = side * cos(crease) + bend * sin(crease);
  vec3 point = path(u, sheet) + curl * (across * width);
  point += bend * 0.048 * across * across;
  point += side * 0.009 * across * sin(74.0 * u + sheet * 2.0);

  float cx = cos(u_tilt.x);
  float sx = sin(u_tilt.x);
  point.yz = mat2(cx, sx, -sx, cx) * point.yz;
  float cy = cos(u_tilt.y);
  float sy = sin(u_tilt.y);
  point.xz = mat2(cy, sy, -sy, cy) * point.xz;
  v_world = point;
  v_paper = a_sheet;

  float perspective = 1.0 / (1.0 - 0.20 * point.z);
  gl_Position = vec4(point.x * 1.03 / u_aspect, point.y * 1.03, -point.z * 0.44, 1.0);
  gl_Position.xyz *= perspective;
}
`,n=`#version 300 es
precision mediump float;

in vec3 v_world;
in vec3 v_paper;
out vec4 outColor;

void main() {
  vec3 paper = vec3(0.94, 0.86, 0.71);
  if (v_paper.z > 0.5) paper = vec3(0.40, 0.54, 0.93);
  if (v_paper.z > 1.5) paper = vec3(0.92, 0.63, 0.44);

  vec3 normal = normalize(cross(dFdx(v_world), dFdy(v_world)));
  vec3 light = normalize(vec3(-0.49, 0.73, 1.0));
  float lit = pow(max(0.0, dot(normal, light)), 0.65);
  float crease = 0.6 + 0.4 * cos((v_paper.y - 0.17) * 3.8);
  float grain = fract(sin(dot(floor(v_paper.xy * 1200.0), vec2(12.99, 78.23))) * 43758.54);
  float rim = smoothstep(0.91, 1.0, abs(v_paper.y));
  vec3 colour = paper * (0.32 + lit * 0.55 + crease * 0.14 + grain * 0.07);
  colour = mix(colour, paper * 1.02, rim * 0.55);

  outColor = vec4(colour, 1.0);
}
`;function r(){let e=[];for(let t=0;t<3;t++)for(let n=0;n<108;n++){let r=n/108,i=(n+1)/108;for(let n=0;n<10;n++){let a=2*n/10-1,o=2*(n+1)/10-1;e.push(r,a,t,i,a,t,i,o,t,r,a,t,i,o,t,r,o,t)}}return new Float32Array(e)}function i(i){let a=i.getContext(`webgl2`,{antialias:!0,powerPreference:`low-power`});if(!a)return null;let o=e(a,t,n),s=o?a.createBuffer():null;if(!o||!s)return o&&a.deleteProgram(o),null;let c=r();a.useProgram(o),a.bindBuffer(a.ARRAY_BUFFER,s),a.bufferData(a.ARRAY_BUFFER,c,a.STATIC_DRAW),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,3,a.FLOAT,!1,0,0),a.enable(a.DEPTH_TEST),a.clearColor(0,0,0,0);let l=a.getUniformLocation(o,`u_shape`),u=a.getUniformLocation(o,`u_tilt`),d=a.getUniformLocation(o,`u_aspect`);return{draw(e,t,n){let r=Math.min(window.devicePixelRatio||1,1.5),o=Math.max(1,Math.round(i.clientWidth*r)),s=Math.max(1,Math.round(i.clientHeight*r));(i.width!==o||i.height!==s)&&(i.width=o,i.height=s,a.viewport(0,0,o,s)),a.uniform3f(l,e[0],e[1],e[2]),a.uniform2f(u,t,n),a.uniform1f(d,o/s),a.clear(a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT),a.drawArrays(a.TRIANGLES,0,c.length/3)},dispose(){a.deleteBuffer(s),a.deleteProgram(o)}}}export{i as createRibbonRenderer};