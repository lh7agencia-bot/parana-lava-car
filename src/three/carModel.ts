import * as THREE from 'three';
import {
  createCarbonWeaveTexture,
  createTireTreadBumpTexture,
} from './proceduralTextures';

export type DetailingFinishId = 'lavagem' | 'cera' | 'polimento' | 'vitrificacao';

export interface DetailingFinishSpec {
  id: DetailingFinishId;
  label: string;
  shortDesc: string;
  clearcoat: number;
  clearcoatRoughness: number;
  roughness: number;
  metalness: number;
  envMapIntensity: number;
  showHydroBeads: boolean;
}

export const DETAILING_FINISHES: DetailingFinishSpec[] = [
  {
    id: 'lavagem',
    label: 'Limpeza Neutra',
    shortDesc: 'Limpeza segura com espuma ativa e brilho natural do verniz.',
    clearcoat: 0.45,
    clearcoatRoughness: 0.24,
    roughness: 0.32,
    metalness: 0.65,
    envMapIntensity: 1.05,
    showHydroBeads: false,
  },
  {
    id: 'cera',
    label: 'Cera Carnaúba',
    shortDesc: 'Toque aveludado e calor visual com proteção para o dia a dia.',
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
    roughness: 0.2,
    metalness: 0.78,
    envMapIntensity: 1.35,
    showHydroBeads: false,
  },
  {
    id: 'polimento',
    label: 'Polimento Técnico',
    shortDesc: 'Correção de verniz com reflexo espelhado de alta definição.',
    clearcoat: 1.0,
    clearcoatRoughness: 0.045,
    roughness: 0.12,
    metalness: 0.88,
    envMapIntensity: 1.7,
    showHydroBeads: false,
  },
  {
    id: 'vitrificacao',
    label: 'Vitrificação 9H',
    shortDesc: 'Proteção cerâmica máxima com efeito hidrofóbico visível.',
    clearcoat: 1.0,
    clearcoatRoughness: 0.018,
    roughness: 0.08,
    metalness: 0.94,
    envMapIntensity: 2.0,
    showHydroBeads: true,
  },
];

export interface PaintColorOption {
  id: string;
  label: string;
  hex: string;
}

export const PAINT_COLORS: PaintColorOption[] = [
  { id: 'marinho', label: 'Azul Marinho', hex: '#0B3D91' },
  { id: 'grafite', label: 'Cinza Grafite', hex: '#4A4A4A' },
  { id: 'prata', label: 'Prata Metálico', hex: '#B9C4D4' },
  { id: 'onix', label: 'Preto Ônix', hex: '#141821' },
];

export interface CarRig {
  group: THREE.Group;
  paintMaterial: THREE.MeshPhysicalMaterial;
  droplets: THREE.InstancedMesh;
  dropletSeeds: Array<{
    x: number;
    y: number;
    z: number;
    scale: number;
    phase: number;
  }>;
  dispose: () => void;
}

function createBodyProfileShape(): THREE.Shape {
  const s = new THREE.Shape();
  // Side profile in XY plane (X = length -2.25..+2.25, Y = height 0..1.25)
  s.moveTo(-2.16, 0.22);
  s.lineTo(-2.22, 0.34);
  s.quadraticCurveTo(-2.2, 0.56, -2.02, 0.64);
  // Hood line sloping smoothly toward windshield base
  s.bezierCurveTo(-1.58, 0.72, -1.16, 0.78, -0.78, 0.82);
  // Beltline across doors
  s.lineTo(0.86, 0.86);
  // Rear haunch kick-up
  s.quadraticCurveTo(1.42, 0.92, 1.98, 0.85);
  s.quadraticCurveTo(2.18, 0.82, 2.22, 0.66);
  // Rear fascia down to diffuser
  s.lineTo(2.16, 0.24);
  // Underbody sill with front and rear wheel arch cutouts
  s.lineTo(1.76, 0.22);
  s.absarc(1.38, 0.24, 0.39, 0, Math.PI, false);
  s.lineTo(0.95, 0.21);
  s.lineTo(-0.96, 0.21);
  s.absarc(-1.38, 0.24, 0.39, 0, Math.PI, false);
  s.lineTo(-1.82, 0.22);
  s.closePath();
  return s;
}

function createCabinProfileShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.84, 0.79);
  // Windshield rake
  s.bezierCurveTo(-0.56, 1.06, -0.24, 1.21, 0.08, 1.23);
  // Fastback roofline
  s.bezierCurveTo(0.54, 1.24, 1.06, 1.06, 1.54, 0.84);
  s.lineTo(1.38, 0.79);
  s.closePath();
  return s;
}

function createSplitterProfileShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-2.29, 0.14);
  s.lineTo(-1.85, 0.14);
  s.lineTo(-1.85, 0.21);
  s.lineTo(-2.24, 0.22);
  s.closePath();
  return s;
}

function createRearDiffuserShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(1.82, 0.14);
  s.lineTo(2.24, 0.16);
  s.lineTo(2.19, 0.28);
  s.lineTo(1.82, 0.22);
  s.closePath();
  return s;
}

function createWheelAssembly(
  tireMat: THREE.Material,
  rimMat: THREE.Material,
  discMat: THREE.Material,
  caliperMat: THREE.Material,
): { group: THREE.Group; geometries: THREE.BufferGeometry[] } {
  const wheel = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];

  // 1. Profiled tire via LatheGeometry (axis Y -> rotate Z 90deg so axle is Z)
  const tirePoints = [
    new THREE.Vector2(0.225, -0.12),
    new THREE.Vector2(0.325, -0.13),
    new THREE.Vector2(0.342, -0.095),
    new THREE.Vector2(0.344, 0.095),
    new THREE.Vector2(0.325, 0.13),
    new THREE.Vector2(0.225, 0.12),
    new THREE.Vector2(0.225, -0.12),
  ];
  const tireGeo = new THREE.LatheGeometry(tirePoints, 40);
  tireGeo.rotateX(Math.PI / 2);
  geometries.push(tireGeo);
  const tireMesh = new THREE.Mesh(tireGeo, tireMat);
  tireMesh.castShadow = true;
  tireMesh.receiveShadow = true;
  wheel.add(tireMesh);

  // 2. Alloy rim barrel + outer lip
  const rimBarrelGeo = new THREE.CylinderGeometry(0.23, 0.23, 0.22, 32, 1, true);
  rimBarrelGeo.rotateX(Math.PI / 2);
  geometries.push(rimBarrelGeo);
  const rimBarrel = new THREE.Mesh(rimBarrelGeo, rimMat);
  wheel.add(rimBarrel);

  // Center hub
  const hubGeo = new THREE.CylinderGeometry(0.055, 0.062, 0.14, 24);
  hubGeo.rotateX(Math.PI / 2);
  geometries.push(hubGeo);
  const hub = new THREE.Mesh(hubGeo, rimMat);
  hub.position.z = 0.03;
  wheel.add(hub);

  // 3. 5 Twin-Spoke Alloy Rim Spokes
  const spokeGeo = new THREE.BoxGeometry(0.024, 0.185, 0.026);
  geometries.push(spokeGeo);
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    for (const offset of [-0.024, 0.024]) {
      const spoke = new THREE.Mesh(spokeGeo, rimMat);
      const r = 0.135;
      spoke.position.set(
        Math.cos(angle) * r - Math.sin(angle) * offset,
        Math.sin(angle) * r + Math.cos(angle) * offset,
        0.075,
      );
      spoke.rotation.z = angle - Math.PI / 2;
      wheel.add(spoke);
    }
  }

  // 4. Ventilated brake disc
  const discGeo = new THREE.CylinderGeometry(0.175, 0.175, 0.024, 28);
  discGeo.rotateX(Math.PI / 2);
  geometries.push(discGeo);
  const disc = new THREE.Mesh(discGeo, discMat);
  disc.position.z = 0.015;
  wheel.add(disc);

  // 5. Painted Brake Caliper
  const caliperGeo = new THREE.BoxGeometry(0.075, 0.115, 0.068);
  geometries.push(caliperGeo);
  const caliper = new THREE.Mesh(caliperGeo, caliperMat);
  caliper.position.set(-0.11, 0.07, 0.02);
  caliper.rotation.z = 0.45;
  wheel.add(caliper);

  return { group: wheel, geometries };
}

export function buildDetailCarRig(
  isSoftwareGl: boolean,
  maxAnisotropy: number,
): CarRig {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const carbonTex = createCarbonWeaveTexture(maxAnisotropy);
  const treadTex = createTireTreadBumpTexture(maxAnisotropy);
  textures.push(carbonTex, treadTex);

  // --- Materials (distinct roughness/metalness contrast across parts) ---
  const paintMaterial = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#0B3D91'),
    metalness: 0.94,
    roughness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.018,
    envMapIntensity: 2.0,
  });
  materials.push(paintMaterial);

  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#0b111c'),
    metalness: 0.1,
    roughness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    transparent: true,
    opacity: isSoftwareGl ? 0.72 : 0.84,
    envMapIntensity: 1.6,
  });
  materials.push(glassMaterial);

  const carbonMaterial = new THREE.MeshStandardMaterial({
    map: carbonTex,
    roughness: 0.42,
    metalness: 0.25,
    envMapIntensity: 0.9,
  });
  materials.push(carbonMaterial);

  const tireMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#191b1f'),
    bumpMap: treadTex,
    bumpScale: 0.015,
    roughness: 0.82,
    metalness: 0.04,
  });
  materials.push(tireMaterial);

  const rimMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#d4dce8'),
    roughness: 0.18,
    metalness: 0.94,
    envMapIntensity: 1.5,
  });
  materials.push(rimMaterial);

  const discMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#7f8794'),
    roughness: 0.34,
    metalness: 0.85,
  });
  materials.push(discMaterial);

  const caliperMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#1858cc'),
    roughness: 0.28,
    metalness: 0.45,
  });
  materials.push(caliperMaterial);

  const chromeMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#eef2f7'),
    roughness: 0.08,
    metalness: 0.98,
    envMapIntensity: 1.8,
  });
  materials.push(chromeMaterial);

  const drlHeadlightMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#ffffff'),
    emissive: new THREE.Color('#dbeafe'),
    emissiveIntensity: 2.2,
    roughness: 0.15,
  });
  materials.push(drlHeadlightMat);

  const tailLightMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#dc2626'),
    emissive: new THREE.Color('#ef4444'),
    emissiveIntensity: 2.0,
    roughness: 0.18,
  });
  materials.push(tailLightMat);

  const archInnerMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#0c0e12'),
    roughness: 0.9,
    metalness: 0.05,
  });
  materials.push(archInnerMat);

  // --- Part 1: Primary Sculpted Chassis (ExtrudeGeometry with bevels) ---
  const bodyGeo = new THREE.ExtrudeGeometry(createBodyProfileShape(), {
    depth: 1.74,
    bevelEnabled: true,
    bevelThickness: 0.09,
    bevelSize: 0.075,
    bevelSegments: 5,
    curveSegments: 24,
  });
  bodyGeo.translate(0, 0, -0.87);
  geometries.push(bodyGeo);
  const bodyMesh = new THREE.Mesh(bodyGeo, paintMaterial);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  group.add(bodyMesh);

  // --- Part 2: Sculpted Hood Power Dome & Side Intake Accent ---
  const hoodSculptGeo = new THREE.BoxGeometry(1.18, 0.06, 1.12);
  geometries.push(hoodSculptGeo);
  const hoodSculpt = new THREE.Mesh(hoodSculptGeo, paintMaterial);
  hoodSculpt.position.set(-1.38, 0.72, 0);
  hoodSculpt.rotation.z = -0.09;
  hoodSculpt.castShadow = true;
  group.add(hoodSculpt);

  // --- Part 3: Panoramic Cabin Canopy / Glasshouse ---
  const cabinGeo = new THREE.ExtrudeGeometry(createCabinProfileShape(), {
    depth: 1.32,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 4,
    curveSegments: 20,
  });
  cabinGeo.translate(0, 0, -0.66);
  geometries.push(cabinGeo);
  const cabinMesh = new THREE.Mesh(cabinGeo, glassMaterial);
  cabinMesh.castShadow = true;
  group.add(cabinMesh);

  // Painted Roof Center Spine over Glasshouse
  const roofCapGeo = new THREE.BoxGeometry(1.18, 0.035, 1.02);
  geometries.push(roofCapGeo);
  const roofCap = new THREE.Mesh(roofCapGeo, paintMaterial);
  roofCap.position.set(0.24, 1.28, 0);
  roofCap.rotation.z = -0.08;
  group.add(roofCap);

  // --- Part 4: Carbon Front Splitter & Side Skirts ---
  const splitterGeo = new THREE.ExtrudeGeometry(createSplitterProfileShape(), {
    depth: 1.84,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
  });
  splitterGeo.translate(0, 0, -0.92);
  geometries.push(splitterGeo);
  const splitter = new THREE.Mesh(splitterGeo, carbonMaterial);
  splitter.castShadow = true;
  group.add(splitter);

  const sideSkirtGeo = new THREE.BoxGeometry(1.88, 0.075, 1.86);
  geometries.push(sideSkirtGeo);
  const sideSkirt = new THREE.Mesh(sideSkirtGeo, carbonMaterial);
  sideSkirt.position.set(0, 0.19, 0);
  group.add(sideSkirt);

  // --- Part 5: Rear Diffuser & Lip Spoiler ---
  const diffuserGeo = new THREE.ExtrudeGeometry(createRearDiffuserShape(), {
    depth: 1.72,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
  });
  diffuserGeo.translate(0, 0, -0.86);
  geometries.push(diffuserGeo);
  const diffuser = new THREE.Mesh(diffuserGeo, carbonMaterial);
  group.add(diffuser);

  const spoilerWingGeo = new THREE.BoxGeometry(0.18, 0.03, 1.66);
  geometries.push(spoilerWingGeo);
  const spoilerWing = new THREE.Mesh(spoilerWingGeo, carbonMaterial);
  spoilerWing.position.set(2.14, 0.94, 0);
  spoilerWing.rotation.z = 0.14;
  spoilerWing.castShadow = true;
  group.add(spoilerWing);

  // --- Part 6: Underbody & Recessed Wheel-Well Liners ---
  const underbodyGeo = new THREE.BoxGeometry(3.9, 0.14, 1.54);
  geometries.push(underbodyGeo);
  const underbody = new THREE.Mesh(underbodyGeo, archInnerMat);
  underbody.position.set(0, 0.25, 0);
  group.add(underbody);

  // --- Part 7: Front Grille & LED Headlight Blades ---
  const grilleGeo = new THREE.BoxGeometry(0.08, 0.2, 1.24);
  geometries.push(grilleGeo);
  const grille = new THREE.Mesh(grilleGeo, archInnerMat);
  grille.position.set(-2.22, 0.34, 0);
  group.add(grille);

  const headlightGeo = new THREE.BoxGeometry(0.12, 0.045, 0.36);
  geometries.push(headlightGeo);
  for (const zSide of [-0.66, 0.66]) {
    const lamp = new THREE.Mesh(headlightGeo, drlHeadlightMat);
    lamp.position.set(-2.14, 0.56, zSide);
    lamp.rotation.y = zSide > 0 ? -0.22 : 0.22;
    group.add(lamp);
  }

  // --- Part 8: Full-Width Rear LED Light Bar & Dual Chrome Exhausts ---
  const tailBarGeo = new THREE.BoxGeometry(0.06, 0.042, 1.62);
  geometries.push(tailBarGeo);
  const tailBar = new THREE.Mesh(tailBarGeo, tailLightMat);
  tailBar.position.set(2.23, 0.72, 0);
  group.add(tailBar);

  const exhaustPoints = [
    new THREE.Vector2(0.032, 0),
    new THREE.Vector2(0.042, 0.02),
    new THREE.Vector2(0.042, 0.14),
    new THREE.Vector2(0.034, 0.14),
  ];
  const exhaustGeo = new THREE.LatheGeometry(exhaustPoints, 20);
  exhaustGeo.rotateZ(-Math.PI / 2);
  geometries.push(exhaustGeo);
  for (const zEx of [-0.62, -0.51, 0.51, 0.62]) {
    const tip = new THREE.Mesh(exhaustGeo, chromeMaterial);
    tip.position.set(2.14, 0.22, zEx);
    group.add(tip);
  }

  // --- Part 9: Aerodynamic Wing Mirrors ---
  const mirrorHousingGeo = new THREE.BoxGeometry(0.14, 0.075, 0.19);
  geometries.push(mirrorHousingGeo);
  for (const side of [-1, 1]) {
    const mirror = new THREE.Mesh(mirrorHousingGeo, carbonMaterial);
    mirror.position.set(-0.62, 0.87, side * 0.96);
    mirror.rotation.y = side * 0.25;
    mirror.castShadow = true;
    group.add(mirror);
  }

  // --- Part 10: 4 Complete Wheel Assemblies (flush at y = 0) ---
  const wheelCoords: Array<[number, number, number]> = [
    [-1.38, 0.344, 0.84],
    [-1.38, 0.344, -0.84],
    [1.38, 0.344, 0.84],
    [1.38, 0.344, -0.84],
  ];
  wheelCoords.forEach(([x, y, z]) => {
    const w = createWheelAssembly(
      tireMaterial,
      rimMaterial,
      discMaterial,
      caliperMaterial,
    );
    geometries.push(...w.geometries);
    w.group.position.set(x, y, z);
    if (z < 0) {
      w.group.rotation.y = Math.PI;
    }
    group.add(w.group);
  });

  // --- Part 11: InstancedMesh Hydrophobic Water Beads (Vitrificação 9H mode) ---
  const dropletCount = 68;
  const dropletGeo = new THREE.SphereGeometry(0.015, 10, 8);
  // Flatten slightly like surface tension water beads
  dropletGeo.scale(1, 0.55, 1);
  geometries.push(dropletGeo);

  const dropletMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#e0f2fe'),
    roughness: 0.04,
    metalness: 0.1,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.88,
    envMapIntensity: 2.2,
  });
  materials.push(dropletMat);

  const droplets = new THREE.InstancedMesh(dropletGeo, dropletMat, dropletCount);
  droplets.frustumCulled = false;

  const dropletSeeds: CarRig['dropletSeeds'] = [];
  const dummy = new THREE.Object3D();

  for (let i = 0; i < dropletCount; i++) {
    // Deterministic distribution across hood and roof
    const onRoof = i >= 44;
    const t1 = ((i * 37) % 100) / 100;
    const t2 = ((i * 71) % 100) / 100;

    let x: number;
    let y: number;
    let z: number;

    if (onRoof) {
      x = -0.25 + t1 * 0.95;
      y = 1.302 - (x - 0.24) * 0.078;
      z = (t2 - 0.5) * 0.92;
    } else {
      x = -1.85 + t1 * 0.92;
      y = 0.77 + (x + 1.38) * 0.095;
      z = (t2 - 0.5) * 1.02;
    }

    const scale = 0.65 + (i % 4) * 0.25;
    dropletSeeds.push({ x, y, z, scale, phase: i * 0.45 });

    dummy.position.set(x, y, z);
    dummy.scale.setScalar(scale);
    dummy.updateMatrix();
    droplets.setMatrixAt(i, dummy.matrix);
  }
  droplets.instanceMatrix.needsUpdate = true;
  droplets.computeBoundingSphere();
  group.add(droplets);

  return {
    group,
    paintMaterial,
    droplets,
    dropletSeeds,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
