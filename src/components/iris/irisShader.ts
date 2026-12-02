export const irisVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

// Procedural eye: radial fibres, collarette, crypts, limbal ring, cornea reflections and almond lids.
// uProgress (scroll 0..1) dilates the pupil and pushes the camera into it; near the end a lens warp with
// chromatic aberration (uExit) hands over to the next scene. uOpen drives the lids (intro + idle blinks),
// uLight is the pointer in eye space, so fibres and reflections catch light from the cursor side.
export const irisFragment = (octaves: number) => /* glsl */ `
precision highp float;
#define OCT ${octaves}
uniform float uTime;
uniform vec2 uRes;
uniform float uProgress;
uniform vec2 uMouse;
uniform vec2 uCenter;
uniform float uIntro;
uniform float uOpen;
uniform float uMirror;
varying vec2 vUv;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float noise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
    f.z);
}
float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < OCT; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}

// Colour of the eye at eye-space point p (already zoomed), with pointer light direction L.
vec3 eye(vec2 p, vec2 L, float prog, float t) {
  float r = length(p);
  float a = atan(p.y, p.x);
  vec2 dir = vec2(cos(a), sin(a));

  float irisR = 0.34;
  float pupilR = mix(0.082, 0.2, smoothstep(0.05, 0.85, prog)) + 0.003 * sin(t * 0.6);
  float rn = clamp((r - pupilR) / (irisR - pupilR), 0.0, 1.2);

  float fib = fbm(vec3(dir * 5.0, r * 3.0 - t * 0.025));
  float streak = fbm(vec3(dir * 26.0, r * 1.4 + t * 0.015));
  float fine = noise(vec3(dir * 90.0, r * 4.0));

  vec3 cInner = vec3(0.86, 0.58, 0.24);
  vec3 cMid = vec3(0.09, 0.40, 0.44);
  vec3 cOuter = vec3(0.025, 0.11, 0.15);
  vec3 col = mix(cInner, cMid, smoothstep(0.08, 0.5, rn + (fib - 0.5) * 0.4));
  col = mix(col, cOuter, smoothstep(0.55, 1.0, rn));
  col *= 0.45 + 1.0 * streak + 0.25 * fine;

  // Fibres facing the pointer catch more light.
  float facing = dot(dir, L);
  col *= 0.82 + 0.38 * smoothstep(-0.6, 1.0, facing) * (0.6 + 0.6 * streak);

  float coll = exp(-pow((rn - 0.32 + (fib - 0.5) * 0.18) * 13.0, 2.0));
  col += vec3(0.95, 0.68, 0.32) * coll * 0.32;

  float crypt = smoothstep(0.6, 0.72, fbm(vec3(dir * 9.0, r * 7.0 + 3.0)));
  col *= 1.0 - crypt * 0.55 * smoothstep(0.15, 0.4, rn);
  col *= 1.0 - smoothstep(0.78, 1.0, rn) * 0.88;

  float pupilMask = smoothstep(pupilR, pupilR + 0.005, r);
  col *= pupilMask;
  col += vec3(1.0, 0.72, 0.38) * exp(-pow((r - pupilR) * 80.0, 2.0)) * 0.22 * (1.0 - prog * 0.5);

  float irisMask = 1.0 - smoothstep(irisR, irisR + 0.025, r);
  vec3 outside = vec3(0.016, 0.022, 0.026) * (1.0 - smoothstep(irisR, irisR * 2.6, r));
  outside += vec3(0.05, 0.08, 0.08) * exp(-pow((r - irisR - 0.03) * 22.0, 2.0)) * 0.6;
  col = mix(outside, col, irisMask);

  // Cornea reflections: the main highlight slides toward the pointer, a soft sweep follows it.
  vec2 hpos = vec2(-0.1, 0.11) + L * 0.07;
  vec2 hp = p - hpos;
  float hl = exp(-dot(hp, hp) * 850.0);
  vec2 hp2 = p - (vec2(0.085, -0.095) - L * 0.03);
  float hl2 = exp(-dot(hp2, hp2) * 3000.0) * 0.35;
  float sweep = exp(-pow((length(p - L * 0.05) - 0.29) * 55.0, 2.0)) * smoothstep(0.35, 1.0, dot(dir, L)) * 0.22;
  col += vec3(1.0, 0.97, 0.92) * (hl * 0.8 + hl2 + sweep) * (1.0 - smoothstep(0.0, 0.4, prog));

  float sheen = fbm(vec3(p * 6.0, t * 0.12));
  col += vec3(0.18, 0.32, 0.32) * pow(sheen, 3.0) * 0.4 * irisMask;
  return col;
}

void main() {
  vec2 uv = vUv;
  float minRes = min(uRes.x, uRes.y);
  float prog = uProgress;
  float t = uTime;

  vec2 centre = mix(uCenter, vec2(0.0), smoothstep(0.0, 0.5, prog));
  vec2 m = (uMouse - 0.5) * vec2(1.0, -1.0);
  vec2 q = (uv - 0.5) * uRes / minRes - centre;   // eye space, unzoomed
  q.x *= uMirror;
  vec2 base = q - m * 0.025 * (1.0 - prog);
  float zoom = 1.0 + 6.0 * pow(prog, 2.0);

  // Pointer as a light direction in eye space.
  vec2 lp = (uMouse - 0.5) * uRes / minRes * vec2(uMirror, -1.0) - uCenter * vec2(uMirror, 1.0);
  vec2 L = length(lp) > 0.001 ? normalize(lp) : vec2(-0.6, 0.6);

  // Exit: barrel warp + chromatic aberration in the last stretch of the dive.
  float exitAmt = smoothstep(0.3, 0.95, prog);
  // eye() is evaluated exactly once per pixel: GPU drivers unroll every noise loop in each copy,
  // so extra calls multiply compile time. The colour fringe is a cheap radial tint instead.
  float rr = length(base);
  vec2 warped = base * (1.0 - exitAmt * 0.55 * rr * rr * 4.0);
  vec3 col = eye(warped / zoom, L, prog, t);
  if (exitAmt > 0.001) {
    float lum = dot(col, vec3(0.333));
    float fringe = smoothstep(0.2, 1.0, rr) * exitAmt;
    col = mix(col, vec3(lum * 1.35, lum * 0.8, lum * 0.55), fringe * 0.35);
    col += vec3(-0.04, 0.0, 0.07) * fringe * lum * 2.0;
    // Light blooms in from the rim, then everything settles to the next scene's ink.
    float ring = smoothstep(0.25, 1.2, rr) * exitAmt;
    col += vec3(0.85, 0.62, 0.3) * ring * 0.35 * (1.0 - exitAmt);
    col += vec3(0.05, 0.16, 0.18) * ring * exitAmt;
    // Light through the lens: a warm caustic bloom opens inside the pupil, then settles to ink.
    float bloom = smoothstep(0.62, 0.84, prog) * (1.0 - smoothstep(0.86, 1.0, prog));
    float caustic = fbm(vec3(base * 4.0, t * 0.35));
    col += vec3(0.95, 0.68, 0.36) * exp(-dot(base, base) * 2.2) * bloom * (0.35 + 0.65 * caustic) * 0.55;
    col += vec3(0.1, 0.35, 0.36) * exp(-dot(base, base) * 0.8) * bloom * 0.25;
    col *= 1.0 - smoothstep(0.88, 1.0, prog) * 0.94;
  }

  // Almond lids around the eye; they only matter before the dive starts.
  float open = uOpen;
  float lidW = 0.98;
  float aperture = 0.56 * open * (1.0 - pow(clamp(abs(q.x) / lidW, 0.0, 1.0), 2.2));
  float edge = aperture - abs(q.y + 0.01 * q.x * q.x);
  float lidMask = smoothstep(-0.012, 0.018, edge);
  float lidFade = smoothstep(0.08, 0.3, prog);
  float lid = mix(lidMask, 1.0, lidFade);
  float lidShadow = mix(1.0 - 0.55 * exp(-max(edge, 0.0) * 22.0) * step(0.0, q.y) , 1.0, lidFade);
  col *= lidShadow;
  vec3 skin = vec3(0.012, 0.014, 0.016) + vec3(0.06, 0.045, 0.03) * exp(-pow(edge * 30.0, 2.0)) * open;
  col = mix(mix(skin, col, lid), col, lidFade);

  vec2 v = uv - 0.5;
  col *= 1.0 - dot(v, v) * 1.3;
  col *= uIntro;

  float g = hash(vec3(uv * uRes, floor(t * 24.0))) - 0.5;
  col += g * 0.03;
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}
`;
