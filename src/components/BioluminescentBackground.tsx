import { useEffect, useRef } from 'react';

const vertexShader = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const fragmentShader = `
precision highp float;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_mouse;

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
}

vec2 rotate(vec2 uv, float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return vec2(uv.x * c - uv.y * s, uv.x * s + uv.y * c);
}

void main() {
  vec2 st = (gl_FragCoord.xy - u_resolution * 0.5) / min(u_resolution.x, u_resolution.y);
  float t = u_time * 0.2;

  // Halvorsen strange attractor
  float a = 1.89;
  vec3 p = vec3(st * 2.0, 0.0);
  float dt = 0.01;
  for(int i = 0; i < 5; i++) {
    float dx = -a * p.x - 4.0 * p.y - 4.0 * p.z - p.y * p.y;
    float dy = -a * p.y - 4.0 * p.z - 4.0 * p.x - p.z * p.z;
    float dz = -a * p.z - 4.0 * p.x - 4.0 * p.y - p.x * p.x;
    p += vec3(dx, dy, dz) * dt;
  }

  // Rotate
  vec2 rotated = rotate(st, t * 0.5);

  // Warp field
  float orbitX = st.x + p.x * 0.1;
  float orbitY = st.y + p.y * 0.1;
  float dist = length(vec2(orbitX, orbitY));
  float angle = atan(orbitY, orbitX);
  float spiral = sin(angle * 3.0 + dist * 8.0 - t * 2.0) * 0.5 + 0.5;
  float spiral2 = sin(angle * 5.0 - dist * 6.0 + t * 1.5) * 0.5 + 0.5;
  float spiral3 = cos(dist * 10.0 - t) * 0.5 + 0.5;

  // Mouse interaction
  vec2 mouseNorm = (u_mouse - u_resolution * 0.5) / min(u_resolution.x, u_resolution.y);
  float mouseDist = length(st - mouseNorm);
  float mouseGlow = exp(-mouseDist * mouseDist * 8.0);
  float ripple = sin(mouseDist * 20.0 - u_time * 3.0) * mouseGlow;

  // Noise
  float noise = random(st * 10.0 + u_time) * 0.05;

  // Glow
  float glow = (spiral * 0.5 + spiral2 * 0.3 + spiral3 * 0.2) * (1.0 - dist * 0.8) + ripple + noise;

  // Colors
  vec3 color1 = vec3(0.0, 1.0, 0.58);
  vec3 color2 = vec3(0.42, 0.36, 0.90);
  vec3 color3 = vec3(0.20, 0.20, 1.0);
  vec3 color4 = vec3(1.0, 0.0, 0.50);

  float colorMix = sin(p.x * 2.0 + t) * 0.5 + 0.5;
  vec3 finalColor = mix(color1, color2, colorMix);
  finalColor = mix(finalColor, color3, spiral * 0.5);
  finalColor = mix(finalColor, color4, mouseGlow * 0.6);

  float alpha = glow * 0.8 + mouseGlow * 0.5;

  gl_FragColor = vec4(finalColor, alpha);
}
`;

export default function BioluminescentBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: false });
    if (!gl) return;

    // Compile shaders
    function compileShader(src: string, type: number) {
      const shader = gl!.createShader(type)!;
      gl!.shaderSource(shader, src);
      gl!.compileShader(shader);
      return shader;
    }

    const vs = compileShader(vertexShader, gl.VERTEX_SHADER);
    const fs = compileShader(fragmentShader, gl.FRAGMENT_SHADER);

    const program = gl.createProgram()!;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    // Fullscreen quad
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      -1, -1, 1, -1, -1, 1,
      -1, 1, 1, -1, 1, 1,
    ]), gl.STATIC_DRAW);

    const aPosition = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    // Uniforms
    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');

    // Enable blending
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    function resize() {
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      canvas!.width = canvas!.offsetWidth * dpr;
      canvas!.height = canvas!.offsetHeight * dpr;
      gl!.viewport(0, 0, canvas!.width, canvas!.height);
    }

    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e: MouseEvent) => {
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      mouseRef.current.x = e.clientX * dpr;
      mouseRef.current.y = (canvas!.offsetHeight - e.clientY) * dpr;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const startTime = performance.now();

    function render() {
      const time = (performance.now() - startTime) / 1000;
      gl!.uniform2f(uResolution, canvas!.width, canvas!.height);
      gl!.uniform1f(uTime, time);
      gl!.uniform2f(uMouse, mouseRef.current.x, mouseRef.current.y);
      gl!.drawArrays(gl!.TRIANGLES, 0, 6);
      rafRef.current = requestAnimationFrame(render);
    }

    rafRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  );
}
