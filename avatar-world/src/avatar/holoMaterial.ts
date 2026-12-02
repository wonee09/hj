import { Color, ShaderMaterial } from 'three'

/**
 * AI 아바타(홀로그램) ↔ 실제 사람(불투명 실체)을 하나의 재질로 표현한다.
 * uReveal 0 = 홀로그램, 1 = 실체. 그 사이 값이면 발밑부터 머리 쪽으로 빛나는 경계선이 올라가며 바뀐다.
 */
const vertex = /* glsl */ `
  varying vec3 vN;
  varying vec3 vW;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`

const fragment = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uRim;
  uniform float uTime;
  uniform float uReveal;
  uniform float uBaseY;
  uniform float uGlow;
  varying vec3 vN;
  varying vec3 vW;
  void main() {
    vec3 N = normalize(vN);
    vec3 V = normalize(cameraPosition - vW);
    vec3 L = normalize(vec3(0.45, 1.0, 0.65));
    float d = dot(N, L);
    float toon = d > 0.45 ? 1.0 : (d > -0.1 ? 0.82 : 0.66);
    float rim = pow(1.0 - max(dot(N, V), 0.0), 2.4);

    vec3 solid = uColor * toon + vec3(1.0) * rim * 0.10 + uColor * uGlow;

    float scan = 0.5 + 0.5 * sin(vW.y * 34.0 - uTime * 3.5);
    vec3 tint = mix(uColor, uRim, 0.38);
    vec3 holo = tint * (0.62 + 0.3 * toon) + uRim * rim * 1.25 + uRim * scan * 0.08 + uColor * uGlow;

    float hy = (vW.y - uBaseY) / 1.45;
    float line = uReveal * 1.25 - 0.12;
    float s = step(hy, line);
    float band = (1.0 - smoothstep(0.0, 0.05, abs(hy - line))) * step(0.001, uReveal) * step(uReveal, 0.999);

    vec3 col = mix(holo, solid, s) + uRim * band * 2.2;
    float a = mix(0.8 + rim * 0.2, 1.0, s);
    gl_FragColor = vec4(col, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

export function makeHolo(hex: string, glow = 0) {
  return new ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    transparent: true,
    depthWrite: true,
    uniforms: {
      uColor: { value: new Color(hex) },
      uRim: { value: new Color('#7fe6ff') },
      uTime: { value: 0 },
      uReveal: { value: 0 },
      uBaseY: { value: 0 },
      uGlow: { value: glow },
    },
  })
}

export function shade(hex: string, l: number) {
  return '#' + new Color(hex).offsetHSL(0, 0, l).getHexString()
}
