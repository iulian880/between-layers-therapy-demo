function e(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}function t(t,n,r){let i=e(t,t.VERTEX_SHADER,n),a=e(t,t.FRAGMENT_SHADER,r),o=i&&a?t.createProgram():null;return o&&i&&a&&(t.attachShader(o,i),t.attachShader(o,a),t.linkProgram(o)),i&&t.deleteShader(i),a&&t.deleteShader(a),!o||t.getProgramParameter(o,t.LINK_STATUS)?o:(t.deleteProgram(o),null)}function n(e,n){let r=e.getContext(`webgl2`,{antialias:!1,depth:!1,powerPreference:`low-power`});if(!r)return null;let i=t(r,`#version 300 es
precision highp float;

uniform float time;
uniform vec2 size;
uniform vec2 tilt;
uniform vec3 weights;
uniform bool portrait;
uniform int samples;
out vec3 light;
out float softness;

const float tau = 6.28318530718;

float hash(float n) {
  vec3 p = fract(vec3(n) * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

mat2 rotate(float angle) {
  float c = cos(angle), s = sin(angle);
  return mat2(c, s, -s, c);
}

// A closed, folded surface. Each strand shares its neighbours' phase.
vec3 pulse(float a, float b, float t) {
  float u = a + 0.12 * sin(b + 3.0*a + t);
  float v = b + 3.0*u + 0.46*sin(2.0*a - t);
  float r = 0.58 + 0.14*cos(3.0*u+t) + 0.065*sin(5.0*u-t*1.3);
  r += 0.16*cos(v) + 0.07*sin(2.0*v + 3.0*u + t);
  float z = 0.27*sin(2.0*u-t) + 0.15*sin(v);
  return vec3(r*cos(u), r*sin(u), z);
}

// A continuous pair of loops, separated in depth at the crossing.
vec3 connection(float a, float b, float t) {
  float v = b + 2.0*a + t;
  float width = 0.16 + 0.03*cos(4.0*a + t);
  vec2 path = vec2(0.81*sin(a), 0.405*sin(2.0*a));
  vec2 normal = normalize(vec2(-cos(2.0*a), cos(a)));
  vec2 xy = path + normal*width*cos(v);
  return vec3(rotate(0.25 + 0.12*sin(t))*xy, 0.28*cos(a) + width*sin(v));
}

// A spiral of petals opening outwards, with a pulsating central void.
vec3 bloom(float a, float b, float t) {
  float v = b + 0.65*sin(5.0*a + t);
  float r = 0.52 + 0.26*cos(v) + 0.135*cos(5.0*a - v + t);
  float u = a + 0.6*r + 0.16*t;
  return vec3(r*cos(u), r*sin(u), 0.23*sin(v) + 0.16*sin(5.0*a + t));
}

// The portrait has its own open wave that passes below the face.
vec3 current(float x, float b, float t) {
  float v = b + 2.45*x + t;
  float h = 0.16*sin(3.8*x - t) + 0.06*sin(6.7*x + t*0.4);
  float spread = 0.105 + 0.065*cos(x*5.0 - t);
  return vec3(x, -0.385 + h + spread*sin(v) + 0.09*sin(2.0*v - x + t),
              0.27*cos(v) + 0.12*sin(2.0*v + x));
}

void main() {
  float id = float(gl_VertexID);
  float seed = hash(id);
  float strand = float(gl_VertexID / samples);
  float row = strand / 96.0;
  float u = (float(gl_VertexID % samples) + hash(strand)) / float(samples);
  float a = u*tau;
  float b = row*tau;
  float t = time*0.46;
  bool dust = strand >= 96.0;
  bool halo = strand >= 104.0;
  if (dust) b = tau*hash(id + 117.0);
  vec3 pos;
  if (portrait) {
    pos = current(u*2.08 - 1.04, b, t);
    float touch = exp(-8.0*pow(abs(pos.x - tilt.x), 2.0));
    pos.y += (tilt.y * 0.11 + tilt.x * pos.x * 0.12) * cos(pos.x*1.4);
    pos.y += 0.075*length(tilt)*touch*sin(4.0*b + 3.0*t);
    // Ease the crest below the chin and taper near the caption.
    pos.y = -0.43 + 0.36*tanh((pos.y + 0.43)*2.85);
  } else {
    pos = vec3(0);
    if (weights.x > 0.0) pos += weights.x*pulse(a, b, t);
    if (weights.y > 0.0) pos += weights.y*connection(a, b, t*0.7);
    if (weights.z > 0.0) pos += weights.z*bloom(a, b, t);
    pos.yz = rotate(0.24*sin(t) + tilt.y*0.54)*pos.yz;
    pos.xz = rotate(0.36*cos(t*0.63) + tilt.x*0.64)*pos.xz;
    pos.xy *= 0.94 / (1.0 - pos.z*0.20);
    pos.x *= size.y / size.x;
  }
  float depth = smoothstep(-0.4,0.42,pos.z);
  float phase = portrait ? pos.x*3.0 : a*2.0;
  float glint = pow(0.5 + 0.5*cos(phase - 1.85*time + b*0.7), 12.0);
  float warm = smoothstep(-0.42, 0.68, pos.x*1.3 - pos.y*0.54 + 0.27*sin(t+b));
  vec3 cool = mix(vec3(0.12,0.25,1.0), vec3(0.08,0.88,1.0), depth);
  vec3 hot = mix(vec3(0.65,0.18,1.0), vec3(1.0,0.46,0.19), depth);
  if (!portrait) {
    cool = mix(cool, vec3(0.0,0.94,0.77), weights.z);
    hot = mix(hot, vec3(1.0,0.21,0.47), weights.y);
    hot = mix(hot, vec3(0.56,0.39,1.0), weights.z);
  }
  vec3 color = mix(cool, hot, warm);
  float power = (0.46 + 0.54*depth) * (0.6 + hash(strand)*0.8);
  float diameter = 1.65 + depth*0.8;
  softness = 1.0;
  if (halo) {
    diameter = 42.0;
    power *= 0.026 + 0.022*glint;
    softness = 3.0;
  } else if (dust) {
    float offset = pow(seed, 3.0);
    pos.xy += offset * vec2(sin(id*2.5+t), cos(id*6.4-t)) * vec2(0.31,0.39);
    diameter = 1.2 + 3.1*pow(hash(id+40.0), 6.0);
    power *= (0.12 + pow(0.5+0.5*sin(seed*60.0 + time*1.6),4.0)) * (1.0-offset);
  } else {
    power *= 0.49 + 0.32*glint;
  }
  if (portrait) power *= smoothstep(0.0, 0.25, 1.0-abs(pos.x));
  float scale = size.y/720.0;
  gl_PointSize = max(1.35, diameter*scale);
  float coverage = diameter*scale/gl_PointSize;
  light = color * power * coverage*coverage * (portrait ? 1.6 : 1.0);
  gl_Position = vec4(pos.xy, 0.0, 1.0);
}\r
`,`#version 300 es
precision mediump float;
in vec3 light;
in float softness;
out vec4 fragColor;
void main() {
  vec2 p = gl_PointCoord*2.0 - 1.0;
  float d = max(0.0, 1.0-dot(p,p));
  vec3 rgb = light*pow(d,softness);
  fragColor = vec4(rgb, max(max(rgb.r,rgb.g),rgb.b));
}\r
`);if(!i)return null;r.useProgram(i),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE);let a=e=>r.getUniformLocation(i,e),o=a(`size`),s=a(`tilt`),c=a(`weights`),l=a(`time`),u=n?440:896;return r.uniform1i(a(`portrait`),Number(n)),r.uniform1i(a(`samples`),u),{draw(t,n,i,a){r.viewport(0,0,e.width,e.height),r.clear(r.COLOR_BUFFER_BIT),r.uniform2f(o,e.width,e.height),r.uniform1f(l,t),r.uniform2f(s,i,a),r.uniform3fv(c,n),r.drawArrays(r.POINTS,0,u*106)},dispose(){r.deleteProgram(i)}}}export{n as createLightRenderer};