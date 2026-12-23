import type { Glow, GlowField } from '../data/glows.ts'
import { glowFalloff } from './glowFalloff.ts'

const float = (value: number) => value.toFixed(3)
const vec = (...values: number[]) => `vec${values.length}(${values.map(float).join(', ')})`

const rgb = (hex: string) =>
    vec(...[1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255))

function addGlow(glow: Glow) {
    const { x, y, spreadX, spreadY, opacity } = glowFalloff(glow)
    const { drift } = glow
    return `c = glow(c, p, ${[
        rgb(glow.color),
        float(opacity),
        vec(x, y),
        vec(spreadX, spreadY),
        vec(drift.x, drift.y),
        float(drift.scale),
        float(drift.seconds),
    ].join(', ')});`
}

const keepGlowsRound = ({ width, height }: GlowField['artboard']) =>
    `roundness = sqrt(vec2(1. / aspect, aspect) * ${vec(width / height, height / width)});`

export const gradientShader = ({ artboard, ground, glows, circular = false }: GlowField) => `
precision highp float;
uniform vec2 resolution;
uniform float seconds;
vec2 roundness = vec2(1.);

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(
    mix(hash(i), hash(i + vec2(1, 0)), f.x),
    mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x),
    f.y
  );
}

float softNoise(vec2 p) {
  return (noise(p) * 3. + noise(p * 2.02 + vec2(1.7, 9.2))) / 4.;
}

vec3 glow(vec3 c, vec2 p, vec3 color, float opacity, vec2 center, vec2 spread, vec2 drift, float growth, float duration) {
  float t = .5 - .5 * cos(3.14159 * seconds / duration);
  vec2 d = (p - center - drift * t) / (spread * roundness * mix(1., growth, t));
  return mix(c, color, opacity * exp(-.5 * dot(d, d)));
}

void main() {
  vec2 uv = vec2(gl_FragCoord.x, resolution.y - gl_FragCoord.y) / resolution;
  float aspect = resolution.x / resolution.y;
  vec2 field = vec2(uv.x * aspect * 1.5 + uv.y * .5, uv.y * 1.1);
  float s = seconds * .14;
  vec2 q = vec2(softNoise(field + vec2(0., s)), softNoise(field + vec2(5.2, 1.3) - s));
  vec2 w = vec2(
    softNoise(field + 1.6 * q + vec2(1.7, 9.2) + s * 1.3),
    softNoise(field + 1.6 * q + vec2(8.3, 2.8) - s)
  );

  // Moves less in the middle and at the bottom, where text sits, so it stays readable.
  float awayFromLogo = smoothstep(.08, .45, length((uv - .5) * vec2(aspect, 1.)));
  float awayFromSignOff = 1. - smoothstep(.6, 1., uv.y);
  vec2 bend = (w - .5) * ${circular ? '.15' : '.6'} * awayFromLogo * awayFromSignOff;
  vec2 p = (uv + bend * vec2(1. / aspect, 1.)) * ${vec(artboard.width, artboard.height)};

  ${circular ? keepGlowsRound(artboard) : ''}
  vec3 c = ${rgb(ground)};
  ${glows.map(addGlow).join('\n  ')}

  gl_FragColor = vec4(c, 1.);
}`
