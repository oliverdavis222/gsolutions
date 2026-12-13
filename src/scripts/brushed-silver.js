import {
  ACESFilmicToneMapping, Color, DataTexture, LinearFilter, LinearMipmapLinearFilter,
  Mesh, MeshBasicMaterial, MeshPhysicalMaterial, PlaneGeometry, PMREMGenerator,
  RepeatWrapping, RGBAFormat, Scene,
} from 'three';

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

export function createBrushedSilver(bumpScale) {
  const grain = brushedFinish();
  return new MeshPhysicalMaterial({
    color: 0xa6a6a2, metalness: .95, roughness: .33, anisotropy: .42,
    roughnessMap: grain, bumpMap: grain, bumpScale, envMapIntensity: .82,
  });
}

// Softboxes and dark gaps give the brushed metal a reflection that changes
// with the orientation of each face.
export function createSilverStudio(renderer, scene) {
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = .75;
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
  scene.environment = environment.texture;
  return environment;
}
