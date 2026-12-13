import {
  BufferGeometry, DoubleSide, Float32BufferAttribute, Mesh,
  OrthographicCamera, Scene, ShaderMaterial,
  WebGLRenderer,
} from 'three';

function studio(canvas, mesh, width, height) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setClearColor(0, 0);
  const scene = new Scene();
  scene.add(mesh);
  const camera = new OrthographicCamera(-1, 1, 1, -1, .1, 12);
  camera.position.z = 5;
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
    renderer.setSize(w, h, false);
    const half = Math.max(height / 2, width * h / (2 * w));
    camera.top = half;
    camera.bottom = -half;
    camera.right = half * w / h;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
  }
  resize();
  return {
    resize,
    render: () => renderer.render(scene, camera),
    dispose() {
      mesh.geometry.dispose();
      mesh.material.dispose();
      renderer.dispose();
    },
  };
}

// Each strip has a shallow folded edge. The vertex shader moves the strips
// from staggered individual paths to one continuous, machined surface.
export function createProcessWave(canvas) {
  const strips = 44, segments = 100;
  const positions = [], indices = [];
  for (let strip = 0; strip < strips; strip++) {
    for (let step = 0; step <= segments; step++) {
      for (let edge = 0; edge < 3; edge++) {
        const offset = (edge - 1) * .425;
        positions.push(step / segments, ((strip + .5 + offset) / strips) * 2 - 1, edge - 1);
      }
      if (step === segments) continue;
      const index = (strip * (segments + 1) + step) * 3;
      for (let side = 0; side < 2; side++) {
        const a = index + side;
        indices.push(a, a + 3, a + 1, a + 1, a + 3, a + 4);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  const progress = { value: 0 };
  const material = new ShaderMaterial({
    side: DoubleSide,
    uniforms: { uProgress: progress },
    vertexShader: `
      uniform float uProgress;
      varying vec3 vNormal;
      varying float vEdge;
      vec3 surface(float t, float v) {
        float p = uProgress;
        float twist = 1.1 + 1.45 * sin(5.2 * t - .95 + p * 1.85) + .56 * p;
        float ripple = (1. - p) * .13 * sin(v * 4.5 + t * 5.5);
        float x = 3.68 * (t - .5) + v * .26 * cos(twist);
        float y = .40 * sin(t * 6.0 - .8 + p * 1.55) + v * .66 * cos(twist) + ripple;
        float z = .43 * cos(t * 4.4 + p * 1.4) + v * .77 * sin(twist);
        return vec3(x, y, z);
      }
      void main() {
        float t = position.x, v = position.y;
        vec3 pt = surface(t,v);
        vec3 along = surface(t + .001,v) - pt;
        vec3 across = surface(t,v + .001) - pt;
        vec3 normal = normalize(cross(along, across));
        pt += normal * (.006 * (1. - abs(position.z)));
        vNormal = normalMatrix * normalize(normal + normalize(across) * .28 * position.z);
        vEdge = position.z;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pt,1.);
      }`,
    fragmentShader: `
      varying vec3 vNormal;
      varying float vEdge;
      void main() {
        vec3 n = normalize(vNormal);
        if (!gl_FrontFacing) n = -n;
        vec3 r = reflect(vec3(0.,0.,-1.), n);
        float key = smoothstep(.05,.82,dot(r,normalize(vec3(-.4,.95,.5))));
        float band = smoothstep(.70,.92,abs(dot(r,normalize(vec3(.7,.2,.65)))));
        float rim = pow(1. - abs(n.z),2.3);
        vec3 metal = mix(vec3(.16,.20,.24),vec3(.67,.75,.79),key);
        metal += vec3(.65,.59,.48)*band + rim*vec3(.22,.24,.26);
        metal *= 1. - .19 * abs(vEdge);
        gl_FragColor = vec4(metal,1.);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new Mesh(geometry, material);
  mesh.frustumCulled = false;
  const view = studio(canvas, mesh, 4.45, 2.16);
  return {
    resize: view.resize,
    draw(p, x = 0, y = 0) {
      progress.value = p;
      mesh.rotation.set(.13 + y * .07, -.23 + p * .46 + x * .12, -.09 + p * .10);
      view.render();
    },
    dispose: view.dispose,
  };
}
