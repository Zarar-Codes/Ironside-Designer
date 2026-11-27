import * as THREE from 'three';
import { ProceduralTextureSet } from './proceduralTextures';

export interface ResidenceMaterials {
  concrete: THREE.MeshStandardMaterial;
  stone: THREE.MeshStandardMaterial;
  timber: THREE.MeshStandardMaterial;
  charcoalTrim: THREE.MeshStandardMaterial;
  bronzeMetal: THREE.MeshPhysicalMaterial;
  glass: THREE.MeshPhysicalMaterial;
  water: THREE.MeshPhysicalMaterial;
  poolBasin: THREE.MeshStandardMaterial;
  interiorWall: THREE.MeshStandardMaterial;
  interiorGlow: THREE.MeshStandardMaterial;
  foliageDark: THREE.MeshStandardMaterial;
  foliageLight: THREE.MeshStandardMaterial;
  bark: THREE.MeshStandardMaterial;
  clay: THREE.MeshStandardMaterial;
  clayAccent: THREE.MeshStandardMaterial;
}

export interface QueenslandResidenceBuild {
  root: THREE.Group;
  groundGroup: THREE.Group;
  upperGroup: THREE.Group;
  roofGroup: THREE.Group;
  interiorLights: THREE.PointLight[];
  materials: ResidenceMaterials;
  setClayMode: (clayEnabled: boolean) => void;
  setInteriorGlow: (intensity: number) => void;
  dispose: () => void;
}

export function buildQueenslandResidence(
  textures: ProceduralTextureSet,
  isSoftwareGl: boolean,
): QueenslandResidenceBuild {
  const root = new THREE.Group();
  const groundGroup = new THREE.Group();
  const upperGroup = new THREE.Group();
  const roofGroup = new THREE.Group();

  root.add(groundGroup, upperGroup, roofGroup);

  const geometries: THREE.BufferGeometry[] = [];
  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };

  // PBR Materials with distinct roughness/metalness contrast across adjacent parts
  const materials: ResidenceMaterials = {
    concrete: new THREE.MeshStandardMaterial({
      map: textures.concreteMap,
      bumpMap: textures.concreteBump,
      bumpScale: 0.035,
      roughness: 0.86,
      metalness: 0.04,
    }),
    stone: new THREE.MeshStandardMaterial({
      map: textures.stoneMap,
      bumpMap: textures.stoneBump,
      bumpScale: 0.04,
      roughness: 0.78,
      metalness: 0.02,
    }),
    timber: new THREE.MeshStandardMaterial({
      map: textures.timberMap,
      bumpMap: textures.timberBump,
      bumpScale: 0.025,
      roughness: 0.62,
      metalness: 0.04,
    }),
    charcoalTrim: new THREE.MeshStandardMaterial({
      color: 0x201f1d,
      roughness: 0.42,
      metalness: 0.55,
    }),
    bronzeMetal: new THREE.MeshPhysicalMaterial({
      color: 0x5c4a35,
      roughness: 0.24,
      metalness: 0.88,
      clearcoat: 0.25,
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0xdbe6e8,
      roughness: 0.08,
      metalness: 0.05,
      transmission: isSoftwareGl ? 0 : 0.68,
      ior: 1.52,
      thickness: 0.35,
      transparent: true,
      opacity: isSoftwareGl ? 0.3 : 0.92,
      depthWrite: false,
    }),
    water: new THREE.MeshPhysicalMaterial({
      color: 0x2b6670,
      roughness: 0.06,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity: 0.78,
    }),
    poolBasin: new THREE.MeshStandardMaterial({
      map: textures.poolTileMap,
      roughness: 0.45,
      metalness: 0.05,
    }),
    interiorWall: new THREE.MeshStandardMaterial({
      color: 0xefeae1,
      roughness: 0.9,
      metalness: 0.0,
    }),
    interiorGlow: new THREE.MeshStandardMaterial({
      color: 0xfff0d4,
      emissive: new THREE.Color(0xffbd6b),
      emissiveIntensity: 0.45,
      roughness: 0.5,
      metalness: 0.0,
    }),
    foliageDark: new THREE.MeshStandardMaterial({
      color: 0x3b4d37,
      roughness: 0.76,
      metalness: 0.02,
    }),
    foliageLight: new THREE.MeshStandardMaterial({
      color: 0x566c49,
      roughness: 0.72,
      metalness: 0.02,
    }),
    bark: new THREE.MeshStandardMaterial({
      color: 0x625648,
      roughness: 0.92,
      metalness: 0.0,
    }),
    clay: new THREE.MeshStandardMaterial({
      color: 0xedeae3,
      roughness: 0.92,
      metalness: 0.0,
    }),
    clayAccent: new THREE.MeshStandardMaterial({
      color: 0xd7d1c6,
      roughness: 0.88,
      metalness: 0.02,
    }),
  };

  // Track original material references for Clay Model toggle
  const swappableMeshes: { mesh: THREE.Mesh; original: THREE.Material; clayMat: THREE.Material }[] = [];

  const addPart = (
    parent: THREE.Object3D,
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    position: [number, number, number],
    options?: {
      castShadow?: boolean;
      receiveShadow?: boolean;
      clayMat?: THREE.Material;
      renderOrder?: number;
      rotation?: [number, number, number];
    },
  ): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(position[0], position[1], position[2]);
    if (options?.rotation) {
      mesh.rotation.set(options.rotation[0], options.rotation[1], options.rotation[2]);
    }
    mesh.castShadow = options?.castShadow ?? true;
    mesh.receiveShadow = options?.receiveShadow ?? true;
    if (options?.renderOrder !== undefined) mesh.renderOrder = options.renderOrder;
    parent.add(mesh);

    if (material !== materials.glass && material !== materials.water) {
      swappableMeshes.push({
        mesh,
        original: material,
        clayMat: options?.clayMat ?? materials.clay,
      });
    }
    return mesh;
  };

  // =========================================================
  // SITE PLINTH & LANDSCAPE BASE (Grounded flush at y = 0)
  // =========================================================
  // Soft radial contact shadow plane directly at y = 0.005
  const contactShadowMat = new THREE.MeshBasicMaterial({
    map: textures.contactShadowMap,
    transparent: true,
    depthWrite: false,
    opacity: 0.55,
  });
  const shadowPlane = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(24, 19)), contactShadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.set(0.3, 0.005, 0.2);
  groundGroup.add(shadowPlane);

  // Main architectural travertine site podium (y = 0 to 0.34)
  addPart(groundGroup, trackGeo(new THREE.BoxGeometry(15.4, 0.34, 12.2)), materials.stone, [0, 0.17, 0], {
    castShadow: false,
    receiveShadow: true,
    clayMat: materials.clayAccent,
  });

  // Stepped entry pavers (y = 0 to 0.16, offset cleanly to avoid z-fighting)
  for (let s = 0; s < 3; s++) {
    addPart(
      groundGroup,
      trackGeo(new THREE.BoxGeometry(2.6, 0.12, 0.72)),
      materials.stone,
      [4.5, 0.06 + s * 0.05, 6.4 + (2 - s) * 0.78],
      { clayMat: materials.clayAccent },
    );
  }

  // =========================================================
  // LAP POOL & GLASS POOL FENCE (Front-left courtyard)
  // =========================================================
  // Pool recessed coping surround
  addPart(groundGroup, trackGeo(new THREE.BoxGeometry(6.8, 0.08, 3.3)), materials.poolBasin, [-3.3, 0.36, 3.65], {
    castShadow: false,
    receiveShadow: true,
    clayMat: materials.clayAccent,
  });
  // Reflective lap pool water surface (offset >= 0.03 above basin)
  const waterMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(6.4, 0.05, 2.9)), materials.water);
  waterMesh.position.set(-3.3, 0.41, 3.65);
  waterMesh.receiveShadow = true;
  groundGroup.add(waterMesh);

  // Glass pool fence panels + InstancedMesh stainless spigots
  addPart(groundGroup, trackGeo(new THREE.BoxGeometry(6.6, 0.95, 0.04)), materials.glass, [-3.3, 0.84, 1.85], {
    castShadow: false,
    receiveShadow: false,
    renderOrder: 5,
  });
  const spigotGeo = trackGeo(new THREE.CylinderGeometry(0.035, 0.04, 0.16, 10));
  const spigotCount = 8;
  const spigots = new THREE.InstancedMesh<THREE.BufferGeometry, THREE.Material>(
    spigotGeo,
    materials.bronzeMetal,
    spigotCount,
  );
  const dummy = new THREE.Object3D();
  for (let i = 0; i < spigotCount; i++) {
    dummy.position.set(-6.2 + i * 0.83, 0.42, 1.85);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    spigots.setMatrixAt(i, dummy.matrix);
  }
  spigots.instanceMatrix.needsUpdate = true;
  spigots.computeBoundingSphere();
  groundGroup.add(spigots);

  // Timber alfresco pool deck beside water (offset cleanly above podium)
  addPart(groundGroup, trackGeo(new THREE.BoxGeometry(4.2, 0.08, 2.9)), materials.timber, [2.6, 0.38, 3.65], {
    castShadow: false,
    receiveShadow: true,
    clayMat: materials.clayAccent,
  });

  // Two minimalist poolside sun loungers (composite multi-part furniture)
  for (const lx of [1.65, 3.2]) {
    addPart(groundGroup, trackGeo(new THREE.BoxGeometry(0.75, 0.12, 1.85)), materials.charcoalTrim, [lx, 0.56, 3.7], {
      clayMat: materials.clayAccent,
    });
    addPart(groundGroup, trackGeo(new THREE.BoxGeometry(0.72, 0.1, 1.35)), materials.interiorWall, [lx, 0.67, 3.85], {
      clayMat: materials.clay,
    });
    addPart(
      groundGroup,
      trackGeo(new THREE.BoxGeometry(0.72, 0.1, 0.55)),
      materials.interiorWall,
      [lx, 0.82, 2.98],
      { rotation: [0.48, 0, 0], clayMat: materials.clay },
    );
  }

  // =========================================================
  // GROUND FLOOR PAVILION (Living, Kitchen, Concrete Core)
  // =========================================================
  // Ground interior finished floor slab (y = 0.34 to 0.46)
  addPart(groundGroup, trackGeo(new THREE.BoxGeometry(12.6, 0.12, 7.0)), materials.stone, [0.2, 0.4, -1.6], {
    castShadow: false,
    receiveShadow: true,
    clayMat: materials.clayAccent,
  });

  // Ground rear limestone spine wall
  addPart(groundGroup, trackGeo(new THREE.BoxGeometry(12.6, 3.0, 0.42)), materials.stone, [0.2, 1.96, -4.9], {
    clayMat: materials.clay,
  });

  // Monumental Board-Formed Concrete Structural Core (2-storey vertical mass anchored in ground)
  addPart(groundGroup, trackGeo(new THREE.BoxGeometry(2.6, 3.15, 5.4)), materials.concrete, [0.45, 2.02, -2.0], {
    clayMat: materials.clayAccent,
  });

  // Left limestone feature blade wall framing living pavilion
  addPart(groundGroup, trackGeo(new THREE.BoxGeometry(0.45, 3.0, 6.8)), materials.stone, [-6.0, 1.96, -1.6], {
    clayMat: materials.clay,
  });

  // Right entry/garage architectural wing
  addPart(groundGroup, trackGeo(new THREE.BoxGeometry(3.8, 3.0, 5.2)), materials.concrete, [4.8, 1.96, -2.2], {
    clayMat: materials.clay,
  });
  // Recessed timber garage door panel on right wing
  addPart(groundGroup, trackGeo(new THREE.BoxGeometry(2.8, 2.25, 0.14)), materials.timber, [4.8, 1.56, 0.42], {
    clayMat: materials.clayAccent,
  });

  // Interior Architectural Details (visible through floor-to-ceiling glazing)
  // Monolithic travertine kitchen island
  addPart(groundGroup, trackGeo(new THREE.BoxGeometry(2.5, 0.9, 0.95)), materials.stone, [-2.5, 0.91, -2.5], {
    clayMat: materials.clayAccent,
  });
  // Fluted timber rear kitchen joinery wall
  addPart(groundGroup, trackGeo(new THREE.BoxGeometry(4.2, 2.75, 0.45)), materials.timber, [-3.3, 1.84, -4.4], {
    clayMat: materials.clayAccent,
  });
  // Warm architectural interior ceiling cove light planes (ground)
  const groundGlowPlane = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(4.8, 0.06, 3.6)), materials.interiorGlow);
  groundGlowPlane.position.set(-3.1, 3.38, -2.2);
  groundGroup.add(groundGlowPlane);

  // Bronze-anodized architectural glazing mullions (ground living pavilion)
  for (const mx of [-5.6, -3.9, -2.2, -0.85]) {
    addPart(groundGroup, trackGeo(new THREE.BoxGeometry(0.08, 3.0, 0.12)), materials.bronzeMetal, [mx, 1.96, 1.65], {
      clayMat: materials.clayAccent,
    });
  }
  addPart(groundGroup, trackGeo(new THREE.BoxGeometry(4.9, 0.1, 0.14)), materials.bronzeMetal, [-3.25, 3.41, 1.65], {
    clayMat: materials.clayAccent,
  });
  // Ground floor-to-ceiling glass
  addPart(groundGroup, trackGeo(new THREE.BoxGeometry(4.75, 2.9, 0.05)), materials.glass, [-3.25, 1.96, 1.65], {
    castShadow: false,
    receiveShadow: false,
    renderOrder: 4,
  });

  // =========================================================
  // UPPER STOREY CANTILEVERED PAVILION (Separates cleanly in Exploded view)
  // =========================================================
  // Cantilevered Mid-Floor Structural Concrete Slab (y = 3.46 to 3.84)
  addPart(upperGroup, trackGeo(new THREE.BoxGeometry(13.8, 0.38, 8.2)), materials.concrete, [0.3, 3.65, -1.2], {
    clayMat: materials.clayAccent,
  });

  // Warm Spotted Gum Timber Soffit Lining under cantilever overhang
  addPart(upperGroup, trackGeo(new THREE.BoxGeometry(13.4, 0.06, 2.6)), materials.timber, [0.3, 3.43, 1.55], {
    castShadow: false,
    receiveShadow: true,
    clayMat: materials.clay,
  });

  // Upper Concrete Core Extension
  addPart(upperGroup, trackGeo(new THREE.BoxGeometry(2.6, 3.0, 5.4)), materials.concrete, [0.45, 5.34, -2.0], {
    clayMat: materials.clayAccent,
  });

  // Upper Master Suite Sculptural Volume (Right Wing)
  addPart(upperGroup, trackGeo(new THREE.BoxGeometry(4.9, 2.95, 5.8)), materials.stone, [4.2, 5.31, -1.9], {
    clayMat: materials.clay,
  });
  // Recessed timber alcove inside upper balcony
  addPart(upperGroup, trackGeo(new THREE.BoxGeometry(4.5, 2.85, 0.25)), materials.timber, [4.2, 5.26, 0.88], {
    clayMat: materials.clayAccent,
  });
  // Upper balcony glazing & bronze mullions
  for (const ux of [2.1, 3.5, 4.9, 6.2]) {
    addPart(upperGroup, trackGeo(new THREE.BoxGeometry(0.07, 2.85, 0.11)), materials.bronzeMetal, [ux, 5.26, 1.02], {
      clayMat: materials.clayAccent,
    });
  }
  addPart(upperGroup, trackGeo(new THREE.BoxGeometry(4.1, 2.75, 0.05)), materials.glass, [4.15, 5.26, 1.02], {
    castShadow: false,
    receiveShadow: false,
    renderOrder: 4,
  });

  // Upper Balcony Frameless Glass Balustrade + Bronze Handrail
  addPart(upperGroup, trackGeo(new THREE.BoxGeometry(4.7, 0.98, 0.04)), materials.glass, [4.2, 4.33, 2.75], {
    castShadow: false,
    receiveShadow: false,
    renderOrder: 5,
  });
  addPart(upperGroup, trackGeo(new THREE.BoxGeometry(4.74, 0.05, 0.07)), materials.bronzeMetal, [4.2, 4.84, 2.75], {
    clayMat: materials.clayAccent,
  });

  // Upper Left Bedroom Wing
  addPart(upperGroup, trackGeo(new THREE.BoxGeometry(5.1, 2.95, 5.4)), materials.interiorWall, [-3.4, 5.31, -2.1], {
    clayMat: materials.clay,
  });
  addPart(upperGroup, trackGeo(new THREE.BoxGeometry(4.8, 2.7, 0.05)), materials.glass, [-3.4, 5.26, 0.65], {
    castShadow: false,
    receiveShadow: false,
    renderOrder: 4,
  });

  // InstancedMesh Vertical Spotted-Gum Timber Privacy Batten Screen (32 slats with natural tint variation)
  const battenCount = 32;
  const battenGeo = trackGeo(new THREE.BoxGeometry(0.06, 2.85, 0.14));
  const battenInstanced = new THREE.InstancedMesh(battenGeo, materials.timber, battenCount);
  battenInstanced.castShadow = true;
  battenInstanced.receiveShadow = true;
  const tempColor = new THREE.Color();
  for (let i = 0; i < battenCount; i++) {
    dummy.position.set(-5.75 + i * 0.155, 5.28, 0.92);
    dummy.rotation.set(0, 0.18, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    battenInstanced.setMatrixAt(i, dummy.matrix);
    const shade = 0.88 + ((i * 19) % 10) * 0.025;
    tempColor.setRGB(shade, shade * 0.97, shade * 0.93);
    battenInstanced.setColorAt(i, tempColor);
  }
  battenInstanced.instanceMatrix.needsUpdate = true;
  if (battenInstanced.instanceColor) battenInstanced.instanceColor.needsUpdate = true;
  battenInstanced.computeBoundingSphere();
  upperGroup.add(battenInstanced);

  // Upper warm glowing ceiling planes
  const upperGlowRight = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.8, 0.06, 2.8)), materials.interiorGlow);
  upperGlowRight.position.set(4.1, 6.72, -1.2);
  upperGroup.add(upperGlowRight);

  const upperGlowLeft = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(4.0, 0.06, 2.8)), materials.interiorGlow);
  upperGlowLeft.position.set(-3.4, 6.72, -1.4);
  upperGroup.add(upperGlowLeft);

  // =========================================================
  // ROOF ASSEMBLY (Cantilevered Flat Architectural Roof + Fascia + Skylight)
  // =========================================================
  // Primary cantilevered roof slab (y = 6.8 to 7.22)
  addPart(roofGroup, trackGeo(new THREE.BoxGeometry(14.8, 0.42, 9.2)), materials.concrete, [0.35, 7.01, -1.05], {
    clayMat: materials.clayAccent,
  });
  // Crisp dark charcoal / bronze architectural fascia shadowline trim
  addPart(roofGroup, trackGeo(new THREE.BoxGeometry(14.92, 0.14, 9.32)), materials.charcoalTrim, [0.35, 7.24, -1.05], {
    clayMat: materials.clayAccent,
  });
  // Warm timber-lined eaves underside on upper roof overhang
  addPart(roofGroup, trackGeo(new THREE.BoxGeometry(14.3, 0.06, 3.0)), materials.timber, [0.35, 6.77, 1.9], {
    castShadow: false,
    receiveShadow: true,
    clayMat: materials.clay,
  });
  // Architectural roof skylight box + glazed top
  addPart(roofGroup, trackGeo(new THREE.BoxGeometry(3.0, 0.24, 1.8)), materials.charcoalTrim, [-1.8, 7.36, -1.8], {
    clayMat: materials.clayAccent,
  });
  addPart(roofGroup, trackGeo(new THREE.BoxGeometry(2.75, 0.04, 1.55)), materials.glass, [-1.8, 7.49, -1.8], {
    castShadow: false,
    receiveShadow: false,
    renderOrder: 6,
  });

  // =========================================================
  // SUBTROPICAL BRISBANE LANDSCAPING (Composite Multi-Part Trees & Instanced Pebbles)
  // =========================================================
  const buildSubtropicalTree = (x: number, z: number, heightScale: number) => {
    const tree = new THREE.Group();
    tree.position.set(x, 0, z); // bottom-center flush with ground

    // Multi-segment sculpted trunk
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.18 * heightScale, 1.1 * heightScale, 0.08 * heightScale),
      new THREE.Vector3(-0.08 * heightScale, 2.3 * heightScale, -0.06 * heightScale),
    ]);
    const trunkGeo = trackGeo(new THREE.TubeGeometry(trunkCurve, 10, 0.11 * heightScale, 8, false));
    addPart(tree, trunkGeo, materials.bark, [0, 0, 0], { clayMat: materials.clayAccent });

    // Layered organic canopy clusters (never a single sphere)
    const crownOffsets: [number, number, number, number, boolean][] = [
      [-0.1, 2.55, 0.0, 0.92, true],
      [0.62, 2.28, 0.35, 0.68, false],
      [-0.68, 2.32, -0.25, 0.72, false],
      [0.18, 2.88, -0.35, 0.64, true],
      [-0.25, 2.2, 0.58, 0.6, false],
    ];
    for (const [cx, cy, cz, rad, isLight] of crownOffsets) {
      const geo = trackGeo(new THREE.DodecahedronGeometry(rad * heightScale, 1));
      geo.scale(1.18, 0.62, 1.08);
      addPart(
        tree,
        geo,
        isLight ? materials.foliageLight : materials.foliageDark,
        [cx * heightScale, cy * heightScale, cz * heightScale],
        { clayMat: materials.clay },
      );
    }

    groundGroup.add(tree);
  };

  buildSubtropicalTree(-8.4, 2.8, 1.25);
  buildSubtropicalTree(-7.9, -4.6, 1.42);
  buildSubtropicalTree(8.5, -2.4, 1.18);
  buildSubtropicalTree(7.4, 4.4, 0.88);

  // Planter strip + InstancedMesh architectural garden pebbles (36 stones)
  addPart(groundGroup, trackGeo(new THREE.BoxGeometry(5.6, 0.24, 1.25)), materials.concrete, [4.6, 0.44, 1.9], {
    clayMat: materials.clayAccent,
  });
  const pebbleGeo = trackGeo(new THREE.DodecahedronGeometry(0.14, 0));
  const pebbleCount = 36;
  const pebbles = new THREE.InstancedMesh(pebbleGeo, materials.foliageDark, pebbleCount);
  for (let i = 0; i < pebbleCount; i++) {
    const px = 2.1 + (i % 12) * 0.45 + ((i * 13) % 7) * 0.03;
    const pz = 1.52 + Math.floor(i / 12) * 0.36;
    const sc = 0.75 + ((i * 23) % 10) * 0.055;
    dummy.position.set(px, 0.6, pz);
    dummy.rotation.set(i * 0.5, i * 1.1, 0);
    dummy.scale.set(sc * 1.2, sc * 0.65, sc);
    dummy.updateMatrix();
    pebbles.setMatrixAt(i, dummy.matrix);
    const tint = 0.78 + ((i * 17) % 10) * 0.04;
    tempColor.setRGB(tint * 0.42, tint * 0.55, tint * 0.36);
    pebbles.setColorAt(i, tempColor);
  }
  pebbles.instanceMatrix.needsUpdate = true;
  if (pebbles.instanceColor) pebbles.instanceColor.needsUpdate = true;
  pebbles.computeBoundingSphere();
  groundGroup.add(pebbles);

  // =========================================================
  // WARM INTERIOR ARCHITECTURAL LIGHTING (Controlled by Daylight cycle)
  // =========================================================
  const livingLight = new THREE.PointLight(0xffc987, 3.2, 12, 1.8);
  livingLight.position.set(-3.1, 2.7, -1.6);
  groundGroup.add(livingLight);

  const upperLight = new THREE.PointLight(0xffc57d, 2.4, 10, 1.8);
  upperLight.position.set(4.1, 5.8, -0.8);
  upperGroup.add(upperLight);

  const interiorLights = [livingLight, upperLight];

  const setClayMode = (clayEnabled: boolean) => {
    for (const item of swappableMeshes) {
      item.mesh.material = clayEnabled ? item.clayMat : item.original;
    }
    battenInstanced.material = clayEnabled ? materials.clayAccent : materials.timber;
    spigots.material = clayEnabled ? materials.clayAccent : materials.bronzeMetal;
    pebbles.material = clayEnabled ? materials.clay : materials.foliageDark;
    waterMesh.visible = !clayEnabled;
  };

  const setInteriorGlow = (intensity: number) => {
    materials.interiorGlow.emissiveIntensity = 0.25 + intensity * 1.9;
    livingLight.intensity = 1.2 + intensity * 9.5;
    upperLight.intensity = 0.9 + intensity * 7.2;
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    Object.values(materials).forEach((m) => m.dispose());
    contactShadowMat.dispose();
  };

  return {
    root,
    groundGroup,
    upperGroup,
    roofGroup,
    interiorLights,
    materials,
    setClayMode,
    setInteriorGlow,
    dispose,
  };
}
