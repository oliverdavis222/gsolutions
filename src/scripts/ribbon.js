import {
  ACESFilmicToneMapping, BufferGeometry, Color, CubicBezierCurve3, DataTexture, DirectionalLight,
  Float32BufferAttribute, Group, LinearFilter, LinearMipmapLinearFilter, MathUtils, Mesh, MeshBasicMaterial,
  MeshPhysicalMaterial, PerspectiveCamera, PCFShadowMap, PlaneGeometry, PMREMGenerator,
  RepeatWrapping, RGBAFormat, Scene, ShaderMaterial, Vector3, WebGLRenderer,
} from 'three';

const sliceCount = 8;
const stepsPerCurve = 24;

// The two spatial rails describe one twisted ribbon from the long tip, around
// the heel, and back to the short tip. Z brings the return over the lower arc.
function rail(points) {
  const vertices = points.map(([x, y, z]) => new Vector3(x - 360, 240 - y, z));
  const curves = [];
  for (let i = 0; i < vertices.length - 1; i += 3) {
    curves.push(new CubicBezierCurve3(...vertices.slice(i, i + 4)));
  }
  return curves;
}

function ribbonStations() {
  const outer = rail([
    [628,12,-44], [464,44,-37], [300,63,-23], [193,134,-12],
    [126,178,-5], [86,248,-14], [85,317,-18],
    [84,375,-21], [115,423,24], [175,445,53],
    [250,463,82], [381,429,67], [461,385,19],
    [520,354,-16], [561,326,-36], [565,301,-22],
    [573,252,18], [465,239,83], [333,262,80],
  ]);
  const inner = rail([
    [568,80,-8], [428,122,7], [293,159,26], [212,215,48],
    [176,240,60], [161,276,69], [171,309,63],
    [178,340,57], [200,367,37], [236,378,22],
    [301,398,-2], [422,349,-25], [493,296,-60],
    [541,260,-84], [599,274,-101], [606,232,-84],
    [613,179,-50], [502,185,12], [373,220,49],
  ]);

  const stations = [];
  const last = outer.length * stepsPerCurve;
  for (let i = 0; i <= last; i++) {
    const segment = Math.min(outer.length - 1, Math.floor(i / stepsPerCurve));
    const t = i / stepsPerCurve - segment;
    const a = outer[segment].getPoint(t);
    const across = inner[segment].getPoint(t).sub(a);
    const along = outer[segment].getTangent(t).add(inner[segment].getTangent(t));
    const normal = along.cross(across).normalize();
    stations.push({ a, across, normal });
  }
  return stations;
}

function millSlice(stations, index) {
  // Closed bevelled cross-section. The narrow faces and both cut ends are
  // geometry, so neighbouring pieces actually occlude one another.
  const profile = [
    [.065,1], [.5,1], [.935,1], [.988,.88], [1,.52], [1,-.52],
    [.988,-.88], [.935,-1], [.5,-1], [.065,-1], [.012,-.88], [0,-.52], [0,.52], [.012,.88],
  ];
  const positions = [], uvs = [], indices = [];
  const point = new Vector3();
  const perimeter = profile.length;
  const last = stations.length - 1;
  for (let i = 0; i <= last; i++) {
    const { a, across, normal } = stations[i];
    for (const [s, height] of profile) {
      const width = (index + .012 + .976 * s) / sliceCount;
      const crown = 5.1 * Math.sin(Math.PI * width);
      point.copy(a).addScaledVector(across, width).addScaledVector(normal, crown + height * 2.5);
      positions.push(point.x, point.y, point.z);
      uvs.push(i / last, width);
    }
    if (i === last) continue;
    for (let k = 0; k < perimeter; k++) {
      const here = i * perimeter + k, next = i * perimeter + (k + 1) % perimeter;
      indices.push(here, here + perimeter, next, next, here + perimeter, next + perimeter);
    }
  }
  // Independent vertices give each machined end a flat normal.
  for (const ring of [0, last]) {
    const first = positions.length / 3;
    for (let k = 0; k < perimeter; k++) {
      const v = (ring * perimeter + k) * 3;
      positions.push(positions[v], positions[v + 1], positions[v + 2]);
      uvs.push(profile[k][0], .5 + .5 * profile[k][1]);
    }
    for (let k = 1; k < perimeter - 1; k++) {
      if (ring === 0) indices.push(first, first + k, first + k + 1);
      else indices.push(first, first + k + 1, first + k);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeTangents();
  return geometry;
}

// Fine scratches follow the length of the cut. Only the surface roughness
// and bump use this texture. The silhouette and reflections come from the mesh.
function brushedFinish() {
  const width = 64, height = 256;
  const pixels = new Uint8Array(width * height * 4);
  let seed = 7;
  const noise = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296);
  for (let y = 0; y < height; y++) {
    const stroke = 155 + 82 * noise();
    for (let x = 0; x < width; x++) {
      const at = 4 * (y * width + x);
      pixels.fill(stroke + 15 * noise(), at, at + 3);
      pixels[at + 3] = 255;
    }
  }
  const grain = new DataTexture(pixels, width, height, RGBAFormat);
  grain.wrapS = grain.wrapT = RepeatWrapping;
  grain.repeat.set(5, 1);
  grain.minFilter = LinearMipmapLinearFilter;
  grain.magFilter = LinearFilter;
  grain.generateMipmaps = true;
  grain.needsUpdate = true;
  return grain;
}

// Softboxes and dark gaps give the brushed metal a reflection that changes
// with the orientation of each face.
function studioReflections(renderer) {
  const room = new Scene();
  room.background = new Color().setRGB(.22, .23, .235);
  const card = new PlaneGeometry(1, 1);
  function softbox(x, y, z, width, height, brightness) {
    const material = new MeshBasicMaterial({ color: new Color().setRGB(brightness, brightness, brightness) });
    const panel = new Mesh(card, material);
    panel.position.set(x, y, z);
    panel.scale.set(width, height, 1);
    panel.lookAt(0, 0, 0);
    room.add(panel);
  }
  softbox(-4, 3, 4, 4, 9, 3.5);
  softbox(4, 2, 2, 2.7, 8, 2.1);
  softbox(0, 5, -2, 8, 4, 4.8);
  softbox(-3, -1, -4, 2.5, 7, 1.8);
  softbox(2, -1, 5, 2, 7, .045);
  const generator = new PMREMGenerator(renderer);
  const environment = generator.fromScene(room, .045, .1, 24, { size: 128 });
  for (const panel of room.children) panel.material.dispose();
  card.dispose();
  generator.dispose();
  return environment;
}

export function createRibbon(canvas) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setClearColor(0, 0);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = .75;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  // A long lens makes axial travel visible while keeping the G's proportions.
  const camera = new PerspectiveCamera(12, 1.5, 10, 4000);
  camera.position.z = 2450;
  const environment = studioReflections(renderer);
  scene.environment = environment.texture;

  const key = new DirectionalLight(0xfff9ee, 1.65);
  key.position.set(-350, 600, 450);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -390, right: 390, top: 360, bottom: -360, near: 1, far: 1500 });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.normalBias = .3;
  key.shadow.bias = -.00025;
  key.shadow.intensity = .55;
  scene.add(key);
  const fill = new DirectionalLight(0xdde9ff, .9);
  fill.position.set(220, 180, -380);
  scene.add(fill);

  const grain = brushedFinish();
  const material = new MeshPhysicalMaterial({
    color: 0xa6a6a2, metalness: .95, roughness: .33, anisotropy: .42,
    roughnessMap: grain, bumpMap: grain, bumpScale: .21, envMapIntensity: .82,
  });
  const stations = ribbonStations();
  const group = new Group();
  for (let i = 0; i < sliceCount; i++) {
    const slice = new Mesh(millSlice(stations, i), material);
    slice.castShadow = slice.receiveShadow = true;
    group.add(slice);
  }
  scene.add(group);

  const shadow = new Mesh(new PlaneGeometry(660, 40), new ShaderMaterial({
    transparent: true, depthWrite: false,
    vertexShader: `varying vec2 vUV;
      void main() { vUV = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `varying vec2 vUV;
      void main() {
        vec2 p = (vUV - .5) * 2.;
        float ambient = .15 * exp(-4. * p.x*p.x - 7. * p.y*p.y);
        float contact = .25 * exp(-16. * (p.x + .22) * (p.x + .22) - 50. * p.y*p.y);
        gl_FragColor = vec4(.14, .16, .18, ambient + contact);
      }`,
  }));
  shadow.position.set(-36, -210, -250);
  scene.add(shadow);

  function resize() {
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (!width || !height) return;
    // Supersample the narrow bevels on standard-density displays.
    renderer.setPixelRatio(MathUtils.clamp(devicePixelRatio, 1.4, 1.8));
    renderer.setSize(width, height, false);
    const half = Math.max(240, 360 * height / width);
    camera.aspect = width / height;
    camera.fov = MathUtils.radToDeg(2 * Math.atan(half / camera.position.z));
    camera.updateProjectionMatrix();
  }

  // A broad pulse keeps the depth difference between neighbouring plates small.
  // Each complete slice recedes along local Z, then returns to its seat.
  function depthPulse(layer, centre) {
    const d = (layer - centre) / .62;
    return Math.exp(-1.4 * d * d);
  }
  const heel = new Vector3(-135, -208, 56), contact = new Vector3();
  function draw(scroll, pointerX, pointerY, entrance, hover = 0) {
    // Like the capability chapters, settle briefly into the middle pose.
    // Both transitions use absolute scroll progress so they retrace on the way up.
    const gather = MathUtils.smootherstep(scroll, 0, .45);
    const settle = MathUtils.smootherstep(scroll, .52, 1);
    const scrollLayer = -.19 + .69 * (gather + settle);
    const turn = gather - .68 * settle;
    const reveal = MathUtils.smoothstep(entrance, 0, .15) * (1 - MathUtils.smoothstep(entrance, .76, 1));
    const scrub = gather * (1 - settle);
    const total = Math.max(1, reveal + scrub + hover);
    const pointerLayer = .5 + .42 * pointerX - .11 * pointerY;
    for (let i = 0; i < sliceCount; i++) {
      const layer = i / (sliceCount - 1);
      const pulse = reveal * depthPulse(layer, 1.38 * entrance - .19)
        + scrub * depthPulse(layer, scrollLayer)
        + hover * depthPulse(layer, pointerLayer);
      group.children[i].position.z = -23 * pulse / total;
    }

    group.rotation.set(
      .12 * Math.tanh(pointerY - .63 * turn + .20 * reveal),
      .34 * Math.tanh(pointerX + .88 * turn - .58 * reveal * (1 - .45 * entrance)),
      0,
    );
    scene.environmentRotation.y = -.22 * reveal + .14 * turn - .12 * pointerX;
    contact.copy(heel).applyQuaternion(group.quaternion);
    const shadowScale = (camera.position.z - shadow.position.z) / (camera.position.z - contact.z);
    shadow.scale.setScalar(shadowScale);
    shadow.position.x = (-36 + (contact.x - heel.x) * .8) * shadowScale;
    shadow.position.y = (-210 + contact.y - heel.y) * shadowScale;
    renderer.render(scene, camera);
  }
  resize();
  return {
    resize, draw,
    dispose() {
      for (const slice of group.children) slice.geometry.dispose();
      material.dispose(); grain.dispose(); environment.dispose(); key.shadow.dispose();
      shadow.geometry.dispose(); shadow.material.dispose(); renderer.dispose();
    },
  };
}
