export const irisVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

// Procedural iris: radial fibres, collarette, crypts, limbal ring, cornea highlight.
// uProgress (0..1, scroll) dilates the pupil and pushes the camera into it until the frame is black.
export const irisFragment = (octaves: number) => /* glsl */ `
precision highp float;
#define OCT ${octaves}
uniform float uTime;
uniform vec2 uRes;
uniform float uProgress;
uniform vec2 uMouse;
uniform vec2 uCenter;
uniform float uIntro;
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

void main() {
  vec2 uv = vUv;
  float minRes = min(uRes.x, uRes.y);
  float prog = uProgress;
  float t = uTime;

  // Centre drifts to the middle of the screen as we dive in.
  vec2 centre = mix(uCenter, vec2(0.0), smoothstep(0.0, 0.5, prog));
  vec2 m = (uMouse - 0.5) * vec2(1.0, -1.0);
  vec2 p = (uv - 0.5) * uRes / minRes - centre - m * 0.025 * (1.0 - prog);
  float zoom = 1.0 + 11.0 * pow(prog, 2.3);
  p /= zoom;

  float r = length(p);
  float a = atan(p.y, p.x);
  vec2 dir = vec2(cos(a), sin(a));

  float irisR = 0.34;
  float pupilR = mix(0.082, 0.15, smoothstep(0.05, 0.7, prog)) + 0.003 * sin(t * 0.6);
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

  // Cornea reflections.
  vec2 hp = p - vec2(-0.1, 0.11) + m * 0.03;
  float hl = exp(-dot(hp, hp) * 850.0);
  vec2 hp2 = p - vec2(0.085, -0.095);
  float hl2 = exp(-dot(hp2, hp2) * 3000.0) * 0.35;
  float arc = exp(-pow((length(p - vec2(0.02, -0.02)) - 0.29) * 60.0, 2.0)) * smoothstep(0.2, 0.9, dir.y * 0.7 - dir.x * 0.7) * 0.18;
  col += vec3(1.0, 0.97, 0.92) * (hl * 0.8 + hl2 + arc) * (1.0 - smoothstep(0.0, 0.4, prog));

  float sheen = fbm(vec3(p * 6.0, t * 0.12));
  col += vec3(0.18, 0.32, 0.32) * pow(sheen, 3.0) * 0.4 * irisMask;

  vec2 q = uv - 0.5;
  col *= 1.0 - dot(q, q) * 1.3;
  col *= 1.0 - smoothstep(0.8, 0.98, prog);
  col *= uIntro;

  float g = hash(vec3(uv * uRes, floor(t * 24.0))) - 0.5;
  col += g * 0.03;
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}
`;
