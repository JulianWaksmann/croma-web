// Planta 3D de Croma: pétalos, hojas, tallo, raíces y surcos, todo generado con líneas.
const VS = `#version 300 es
precision highp float; precision highp int;
layout(location=0) in vec2 a;
uniform mat4 uVP; uniform int uKind; uniform vec3 uOff; uniform vec2 uShift, uPtr;
uniform float uT, uOpen, uFS, uH, uLeaf, uRoot, uTilt, uSpin;
out vec2 vA; out vec3 vN, vP; flat out float vL;
const float PI = 3.14159265, G = -2.4;
float h1(float n){ return fract(sin(n * 91.7) * 4371.3); }
vec3 blade(float s, float v, float L, float W, float a0, float k, float cup, float ruf, float sd, float wrap, float roll){
  float kk = abs(k) < .02 ? .02 : k, A = a0 + kk * v;
  float r = L * (sin(A) - sin(a0)) / kk, y = L * (cos(a0) - cos(A)) / kk;
  float w = W * pow(max(sin(PI * pow(v, 1.45)), 0.), .62);
  float lift = cup * s * s * w + ruf * sin(s * 4. + sd + v * 5.) * v * v * s * s;
  lift = lift * (1. - wrap) + roll * s * w * (1. - wrap);
  vec3 flat_ = vec3(r - sin(A) * lift, y + cos(A) * lift, s * w);
  float R = max(r, .0) * (1. + .13 * s), th = s * min(w / max(r, .05), 1.35);
  return mix(flat_, vec3(R * cos(th), y, R * sin(th)), wrap);
}
vec3 turn(vec3 b, float t){ return vec3(b.x * cos(t) - b.z * sin(t), b.y, b.x * sin(t) + b.z * cos(t)); }
vec3 stem(float h){
  float sway = sin(uT * .8 + uOff.x) * .018 * h * h;
  return vec3(.17 * sin(h * 1.4) * min(h, 1.) + sway, G + h, .1 * sin(h * .9));
}
vec3 head(vec3 p){
  float c = cos(uTilt), n = sin(uTilt);
  p = turn(p, uSpin);
  return stem(uH) + vec3(p.x, p.y * c - p.z * n, p.y * n + p.z * c) * uFS;
}
vec3 rootC(float id, float v){
  float t = id * 2.4, R = .55 + .75 * h1(id + 3.), D = .75 + .65 * h1(id + 8.);
  v *= uRoot;
  return vec3(cos(t) * R * pow(v + .0001, .85) + .07 * sin(v * 9. + id) * v, G - D * v, sin(t) * R * .5 * v) + vec3(stem(0.).x, 0., 0.);
}
float layerOf(float id){ return id < 3. ? 0. : id < 8. ? 1. : id < 14. ? 2. : 3.; }
vec3 surf(float s, float v){
  float id = float(gl_InstanceID);
  if (uKind == 0) {
    float l = layerOf(id), n = l < .5 ? 3. : l < 1.5 ? 5. : l < 2.5 ? 6. : 7., i = id - (l < .5 ? 0. : l < 1.5 ? 3. : l < 2.5 ? 8. : 14.);
    float o = clamp(uOpen * 1.7 - (3. - l) * .23, 0., 1.); o = o * o * (3. - 2. * o);
    vec4 A = vec4(.72, 1.02, .68, .34), K = vec4(1.72, .75, -.1, -.6), WR = vec4(1., .7, .25, 0.);
    int li = int(l);
    float br = sin(uT * .9 + id) * .025 * o;
    float L = (.62 + .21 * l) * mix(.86, 1. + .08 * h1(id), o), W = .3 + .13 * l;
    vec3 b = blade(s, v, L, W, mix(.35, A[li], o) + br, mix(2.42, K[li], o), .5 - .08 * l, .08 * o, id * 1.7, mix(1., WR[li], o), .2);
    return head(turn(b, i / n * 2. * PI + l * .7 + (h1(id) - .5) * .25));
  }
  if (uKind == 1) {
    vec4 H = vec4(.4, .5, 1.02, 1.42), T = vec4(.25, 3.3, -.5, 3.75), Z = vec4(.82, .74, .8, .62);
    int i = int(id); float g = clamp(uLeaf - id, 0., 1.); g = g * g * (3. - 2. * g);
    vec3 b = blade(s, v, Z[i] * g + .001, .25 * g, .98 + sin(uT * .7 + id * 2.) * .04, -1.05, .55, .03, id, 0., 0.);
    return stem(min(H[i], uH * .97)) + turn(b, T[i]);
  }
  if (uKind == 2) {
    float an = PI * s; return stem(v * uH) + vec3(cos(an), 0., sin(an)) * mix(.036, .024, v);
  }
  if (uKind == 3) {
    float f = v * 1.75, an = PI * s, R = .15 * mix(.6, 1., uOpen);
    return head(vec3(sin(f) * cos(an) * R, .05 + cos(f) * R, sin(f) * sin(an) * R));
  }
  if (uKind == 4) {
    vec3 c = rootC(id, v), t = normalize(rootC(id, v + .02) - c + vec3(0., -.0001, 0.)), n = normalize(cross(t, vec3(.1, .2, 1.))), m = cross(t, n);
    float an = PI * s; return c + (n * cos(an) + m * sin(an)) * mix(.034, .005, v) * step(.001, uRoot);
  }
  float x = s * 11., z = mix(5.5, -15., v), d = length(vec2(x, z * .9));
  float y = .34 * sin(x * .75 + uT * .22 + z * .38) + .2 * sin(x * 1.6 - z * .55 + uT * .16) + .1 * sin(z * 1.4 + uT * .3);
  y *= smoothstep(.1, 3., d);
  vec2 q = vec2(x, z) - uPtr; float e = dot(q, q);
  y += .42 * exp(-e * .55) * smoothstep(.2, 1.6, d) + .26 * exp(-d * d * 3.5);
  return vec3(x, G + y, z);
}
void main(){
  vec3 p = surf(a.x, a.y);
  if (uKind == 5) vN = vec3(0., 1., 0.);
  else {
    float e = .012, sv = a.y > .5 ? -e : e, ss = a.x > 0. ? -e : e;
    vN = normalize(cross(surf(a.x + ss, a.y) - p, surf(a.x, a.y + sv) - p) * (ss * sv > 0. ? 1. : -1.) + 1e-7);
  }
  vP = p + uOff; vA = a; vL = uKind == 0 ? layerOf(float(gl_InstanceID)) + mod(float(gl_InstanceID), 2.) * .1 : 0.;
  gl_Position = uVP * vec4(vP, 1.);
  gl_Position.xy += uShift * gl_Position.w;
}`;
const FS = `#version 300 es
precision highp float; precision highp int;
in vec2 vA; in vec3 vN, vP; flat in float vL; out vec4 o;
uniform int uKind; uniform float uColor, uCut, uPx, uField; uniform vec3 uInk, uBase, uEye; uniform vec4 uHole; uniform vec2 uRes; uniform float uFlood;
const vec3 WINE = vec3(.439, .129, .224), P1 = vec3(1., .761, .906), P2 = vec3(1., .871, .949), P3 = vec3(1., .835, .835);
float line(float f, float w){
  float d = fwidth(f), x = abs(fract(f - .5) - .5) / max(d, 1e-5);
  return mix(1. - smoothstep(w - .6, w + .6, x), clamp(1.6 * w * d, 0., .8), smoothstep(.3, .75, d));
}
void main(){
  float w = .62 * uPx;
  if (uKind == 5) {
    if (vP.z > uCut) discard;
    float dist = length(vP - uEye);
    float a = line(vA.x * 74., w) * smoothstep(17., 6., dist) * smoothstep(1., .82, abs(vA.x)) * uField;
    a *= mix(.09, 1., smoothstep(.6, 1.2, length((gl_FragCoord.xy / uRes * 2. - 1. - uHole.xy) / uHole.zw)));
    o = vec4(uInk * a, a); return;
  }
  vec3 n = normalize(vN), v = normalize(uEye - vP); if (dot(n, v) < 0.) n = -n;
  float sh = clamp(.5 + .5 * dot(n, normalize(vec3(-.45, .8, .6))), 0., 1.), rim = pow(1. - abs(dot(n, v)), 3.);
  if (uKind == 2 || uKind == 4) { o = vec4(mix(uBase, uInk, .55 + .45 * sh), 1.); return; }
  if (uKind == 3) {
    vec2 g = vec2(vA.x * 9., vA.y * 7.); g.x += floor(g.y) * .5; float d = length(fract(g) - .5);
    float dot1 = 1. - smoothstep(.26, .34, d);
    o = vec4(mix(mix(uBase * .8, WINE * .75, uColor), mix(uInk, P3, uColor), dot1 * (.5 + .5 * sh)), 1.); o.rgb = mix(o.rgb, P2, uFlood); return;
  }
  float N = uKind == 0 ? 8. : 6., ao = smoothstep(-.05, .62, vA.y);
  float ln = max(line(vA.x * N, w) * .85, 1. - smoothstep(1.1 * uPx, 2.3 * uPx, (1. - abs(vA.x)) / fwidth(vA.x)));
  float wob = .05 * sin(vA.x * 7. + vL * 9.);
  float rv = smoothstep(0., .1, uColor * 1.35 - vA.y * .95 - .12 + wob - (3. - vL) * .03);
  vec3 pet = uKind == 1 ? P3 : (fract(vL) > .05 ? P2 : P1);
  float dk = dot(uBase, vec3(.33)) < .5 ? 1. : 0.;
  vec3 raw = mix(mix(uBase, WINE, .16) * (.86 + .16 * sh), uBase * mix(.5, 1.22, sh * (.35 + .65 * ao)), dk);
  vec3 col = mix(WINE, pet, clamp(.16 + sh * (.3 + .72 * ao), 0., 1.));
  if (uKind == 1) col = mix(WINE, pet, .22 + .5 * sh);
  vec3 c = mix(raw, col, rv) + rim * .06;
  c = mix(c, mix(uInk, WINE, rv), ln * mix(.95, .5, rv));
  o = vec4(mix(c, P2, uFlood), 1.);
}`;

export function crearFlor(canvas) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!gl) return null;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
  gl.useProgram(pr);
  const U = {}; for (let i = 0; i < gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(pr, i).name; U[n] = gl.getUniformLocation(pr, n); }
  const grid = (nx, ny) => {
    const p = [], ix = [];
    for (let y = 0; y <= ny; y++) for (let x = 0; x <= nx; x++) p.push(x / nx * 2 - 1, y / ny);
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const a = y * (nx + 1) + x, b = a + nx + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); }
    const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(p), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(ix), gl.STATIC_DRAW);
    return { vao, n: ix.length };
  };
  const fine = grid(22, 30), wide = grid(130, 260);
  const draw = (g, kind, count) => { gl.bindVertexArray(g.vao); gl.uniform1i(U.uKind, kind); gl.drawElementsInstanced(gl.TRIANGLES, g.n, gl.UNSIGNED_INT, 0, count); };
  const norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((x) => x / l); };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  // s: estado completo de la escena. No depende del cuadro anterior.
  return function render(s, t) {
    const dpr = Math.min(devicePixelRatio || 1, innerWidth < 800 ? 2 : 1.75), W = Math.round(canvas.clientWidth * dpr), H = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const T = [0.12, s.ty, 0], cp = Math.cos(s.pitch), eye = [T[0] + s.dist * cp * Math.sin(s.yaw), T[1] + s.dist * Math.sin(s.pitch), T[2] + s.dist * cp * Math.cos(s.yaw)];
    const z = norm(eye.map((e, i) => e - T[i])), x = norm(cross([0, 1, 0], z)), y = cross(z, x);
    const asp = W / H, f = 1 / Math.tan(0.36), n = .05, fr = 60, V = [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1];
    const P = [f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (fr + n) / (n - fr), -1, 0, 0, 2 * fr * n / (n - fr), 0], M = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) M[c * 4 + r] += P[k * 4 + r] * V[c * 4 + k];
    gl.uniformMatrix4fv(U.uVP, false, M); gl.uniform3fv(U.uEye, eye); gl.uniform2f(U.uShift, s.sx, s.sy); gl.uniform2f(U.uPtr, s.px, s.pz);
    gl.uniform3fv(U.uInk, s.ink); gl.uniform3fv(U.uBase, s.base); gl.uniform1f(U.uT, t); gl.uniform1f(U.uPx, dpr);
    gl.uniform1f(U.uCut, 6 - 6.05 * s.root); gl.uniform1f(U.uField, s.field); gl.uniform1f(U.uFlood, s.flood); gl.uniform2f(U.uRes, W, H); gl.uniform4f(U.uHole, s.hx, s.hy, s.hw, s.hh); gl.uniform3f(U.uOff, 0, 0, 0);
    if (s.field > .01) { gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2, 4); gl.colorMask(false, false, false, false); draw(wide, 5, 1); gl.colorMask(true, true, true, true); gl.disable(gl.POLYGON_OFFSET_FILL); gl.depthMask(false); draw(wide, 5, 1); gl.depthMask(true); }
    const planta = (off, k) => {
      gl.uniform3fv(U.uOff, off); gl.uniform1f(U.uOpen, s.open * (k.open ?? 1)); gl.uniform1f(U.uFS, s.fs * (k.fs ?? 1)); gl.uniform1f(U.uH, Math.max(.02, s.h * (k.h ?? 1)));
      gl.uniform1f(U.uLeaf, s.leaf); gl.uniform1f(U.uRoot, s.root); gl.uniform1f(U.uTilt, s.tilt + (k.tilt ?? 0)); gl.uniform1f(U.uSpin, s.spin + (k.spin ?? 0)); gl.uniform1f(U.uColor, s.color * (k.color ?? 1));
      draw(fine, 2, 1); draw(fine, 1, 4);
      if (s.root > .01) draw(fine, 4, 9);
      if (s.fs * (k.fs ?? 1) > .01) { draw(fine, 0, 21); draw(fine, 3, 1); }
    };
    planta([0, 0, 0], {});
    if (s.garden > .01) for (const [gx, gz, gh, gs, go, d] of [[-1.9, -.5, .72, .8, .95, 0], [1.85, -.2, .62, .74, 1, .1], [-3.3, -1.6, .95, .9, 1, .2], [3.4, -1.4, .9, .95, .9, .15], [-1, -2.4, 1.05, .8, .6, .3], [1.2, -2.6, 1.12, .85, 1, .35], [-4.9, -2.6, .8, .8, .9, .4], [5, -2.9, 1, .9, 1, .45], [-2.7, .7, .4, .55, .3, .5], [2.9, .8, .42, .55, .6, .55]]) {
      const g = Math.max(0, Math.min(1, s.garden * 1.6 - d)), e = g * g * (3 - 2 * g);
      if (e > .01) planta([gx, 0, gz], { h: gh * e, fs: gs * e, open: go * e, spin: gx, tilt: -.12 * Math.sign(gx) * .5 });
    }
  };
}
