import {
  ACESFilmicToneMapping, Color, DirectionalLight, DynamicDrawUsage, InstancedMesh,
  LatheGeometry, MathUtils, MeshStandardMaterial, Object3D, OrthographicCamera,
  PMREMGenerator, Scene, Vector2, WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// One piece of tooling cuts every leaf. Small bevels catch the studio lights
// as the same set of titanium leaves moves between three arrangements.
function makeLeaf() {
  const section = [
    [.69, -.019], [.705, -.025], [.98, -.025], [1, -.018],
    [1.004, 0], [1, .018], [.98, .025], [.705, .025], [.69, .019], [.69, -.019],
  ];
  const geometry = new LatheGeometry(section.map(([r, h]) => new Vector2(r, h)), 112);
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), z = position.getZ(i);
    const angle = Math.atan2(z, x);
    const radius = 1 + .055 * Math.cos(3 * angle + .5);
    position.setXYZ(i, x * radius * 1.16, position.getY(i) * .5 + .06 * Math.sin(2 * angle), z * radius);
  }
  geometry.computeVertexNormals();
  return geometry;
}

export function createSculpture(canvas) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setClearColor(0, 0);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  const scene = new Scene();
  const camera = new OrthographicCamera(-2, 2, 2, -2, .1, 30);
  camera.position.z = 8;
  const studio = new RoomEnvironment();
  const generator = new PMREMGenerator(renderer);
  const environment = generator.fromScene(studio, .025);
  scene.environment = environment.texture;
  scene.environmentRotation.y = 1.35;
  studio.dispose();
  generator.dispose();

  const key = new DirectionalLight(0xfff9ed, 2.4);
  key.position.set(-3, 5, 4);
  scene.add(key);
  const rim = new DirectionalLight(0xcad9f0, 1.7);
  rim.position.set(3, 2, -1);
  scene.add(rim);
  const geometry = makeLeaf();
  const material = new MeshStandardMaterial({ color: 0x929da8, metalness: .95, roughness: .205, envMapIntensity: 1.25 });
  const count = 33;
  const leaves = new InstancedMesh(geometry, material, count);
  leaves.instanceMatrix.setUsage(DynamicDrawUsage);
  leaves.frustumCulled = false;
  scene.add(leaves);
  const leaf = new Object3D();
  const silver = new Color(0xf5f5f3), graphite = new Color(0x9cabb9);
  const finish = new Color();
  for (let i = 0; i < count; i++) {
    leaves.setColorAt(i, finish.copy(silver).lerp(graphite, .24 + .18 * Math.cos(i * .7)));
  }

  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
    renderer.setSize(width, height, false);
    const aspect = width / height;
    const halfHeight = Math.max(1.82, 2.2 / aspect);
    camera.left = -halfHeight * aspect;
    camera.right = halfHeight * aspect;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
  }

  function draw(progress, pointerX = 0, pointerY = 0, scroll = 0) {
    const spread = MathUtils.smootherstep(progress, .12, .88);
    const stack = MathUtils.smootherstep(progress, 1.12, 1.88);
    // Interpolate absolute poses so reversing the scroll retraces the motion.
    function pose(a, b, c) { return MathUtils.lerp(MathUtils.lerp(a, b, spread), c, stack); }
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1), u = t - .5;
      const tier = Math.floor(i / 11) - 1;
      const wave = Math.sin(u * Math.PI * 1.55);
      leaf.position.set(
        pose(.10 * wave, u * 1.95, tier * .14),
        pose(u * 1.26, wave * .43, tier * .8 + (i % 11 - 5) * .046),
        pose(.16 * Math.cos(t * Math.PI), -.33 * Math.cos(t * Math.PI * 2), tier * .08)
      );
      leaf.rotation.set(
        pose(.035 * wave, .50 + 1.76 * u, tier * .06),
        pose(1.15 * u, u * 1.52, tier * .4),
        pose(0, -1.14 + .8 * wave, tier * .05)
      );
      const size = pose(1.10 + .08 * Math.cos(u * Math.PI * 2), .87 + .1 * Math.cos(u * 4), 1.02 - tier * .07);
      leaf.scale.setScalar(size);
      leaf.updateMatrix();
      leaves.setMatrixAt(i, leaf.matrix);
    }
    leaves.instanceMatrix.needsUpdate = true;
    leaves.rotation.set(pose(.78, .10, .45) + pointerY * .055, -.12 + progress * .16 + pointerX * .1, pose(-.46, .09, -.23));
    leaves.position.y = scroll * .13;
    leaves.scale.setScalar(1 + scroll * .055);
    renderer.render(scene, camera);
  }

  resize();
  return {
    draw, resize,
    dispose() {
      leaves.dispose(); geometry.dispose(); material.dispose();
      environment.dispose(); renderer.dispose();
    },
  };
}
