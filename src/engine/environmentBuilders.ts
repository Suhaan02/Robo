import * as THREE from 'three';
import type { EnvironmentId } from '../core/types';
import { getEnvironmentById } from '../core/environmentConfig';

export interface BuiltEnvironment {
  particleGeometry: THREE.BufferGeometry;
  propGroup: THREE.Group;
  modeIndex: number;
}

const MODE_INDEX_MAP: Record<EnvironmentId, number> = {
  galaxy: 0,
  black_hole: 1,
  particle_explosion: 2,
  cosmic_tunnel: 3,
  neon_wave: 4,
};

function hexColors(palette: [string, string, string, string]): THREE.Color[] {
  return palette.map((hex) => new THREE.Color(hex));
}

function pickPaletteColor(
  colors: THREE.Color[],
  t: number,
  out: THREE.Color
): THREE.Color {
  const scaled = Math.max(0, Math.min(0.9999, t)) * (colors.length - 1);
  const idx = Math.floor(scaled);
  const frac = scaled - idx;
  out.copy(colors[idx]).lerp(colors[idx + 1], frac);
  return out;
}

export function buildEnvironmentScene(
  envId: EnvironmentId,
  particleCount: number
): BuiltEnvironment {
  const def = getEnvironmentById(envId);
  const palette = hexColors(def.palette);

  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const sizes = new Float32Array(particleCount);
  const randoms = new Float32Array(particleCount * 3);
  const targetPos = new Float32Array(particleCount * 3);

  const tmpColor = new THREE.Color();

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    const r1 = Math.random();
    const r2 = Math.random();
    const r3 = Math.random();

    randoms[i3] = r1;
    randoms[i3 + 1] = r2;
    randoms[i3 + 2] = r3;

    // Secondary sphere target for Closed Fist energy compression
    const theta = r1 * Math.PI * 2;
    const phi = Math.acos(2 * r2 - 1);
    const sphereR = 1.6 + r3 * 0.7;
    targetPos[i3] = sphereR * Math.sin(phi) * Math.cos(theta);
    targetPos[i3 + 1] = sphereR * Math.cos(phi);
    targetPos[i3 + 2] = sphereR * Math.sin(phi) * Math.sin(theta);

    let x = 0;
    let y = 0;
    let z = 0;
    let colorMix = r1;
    let ptSize = 1.8 + r2 * 2.4;

    if (envId === 'galaxy') {
      const arms = 4;
      const radius = Math.pow(r1, 0.72) * 11.5;
      const armAngle = ((i % arms) / arms) * Math.PI * 2;
      const spinAngle = radius * 0.68;
      const scatter = (Math.random() - 0.5) * (0.35 + radius * 0.14);
      const scatterY = (Math.random() - 0.5) * (0.95 / (1 + radius * 0.22));
      const angle = armAngle + spinAngle + scatter;

      x = Math.cos(angle) * radius;
      y = scatterY;
      z = Math.sin(angle) * radius;
      colorMix = Math.min(1, radius / 11.5 + (r3 - 0.5) * 0.25);
      ptSize = radius < 1.8 ? 2.6 + r2 * 2.4 : 1.5 + r2 * 2.2;
    } else if (envId === 'black_hole') {
      if (r3 >= 0.86) {
        // Polar relativistic jet particles
        const sign = i % 2 === 0 ? 1 : -1;
        x = (Math.random() - 0.5) * 0.9;
        y = sign * (1.2 + r1 * 8.5);
        z = (Math.random() - 0.5) * 0.9;
        colorMix = 0.55 + r2 * 0.45;
        ptSize = 2.0 + r2 * 2.2;
      } else {
        // Accretion disk vortex
        const radius = 1.85 + Math.pow(r1, 0.85) * 9.5;
        const angle = r2 * Math.PI * 2 + radius * 0.45;
        x = Math.cos(angle) * radius;
        y = (Math.random() - 0.5) * (0.28 + (radius - 1.85) * 0.08);
        z = Math.sin(angle) * radius;
        // Inner ring hot orange/blue, outer disk violet/dark
        colorMix = Math.max(0.15, 1.0 - (radius - 1.85) / 9.5);
        ptSize = radius < 3.4 ? 2.5 + r2 * 2.3 : 1.5 + r2 * 1.9;
      }
    } else if (envId === 'particle_explosion') {
      const shell = i % 3;
      const baseR = shell === 0 ? 2.2 + r1 * 2.2 : shell === 1 ? 4.8 + r1 * 2.6 : 7.5 + r1 * 2.5;
      const aTheta = r1 * Math.PI * 2;
      const aPhi = Math.acos(2 * r2 - 1);
      x = baseR * Math.sin(aPhi) * Math.cos(aTheta);
      y = baseR * Math.cos(aPhi);
      z = baseR * Math.sin(aPhi) * Math.sin(aTheta);
      colorMix = (shell * 0.32 + r3 * 0.35) % 1;
      ptSize = 1.9 + r2 * 2.6;
    } else if (envId === 'cosmic_tunnel') {
      const radius = 2.4 + Math.pow(r1, 0.6) * 4.4;
      const angle = r2 * Math.PI * 2;
      x = Math.cos(angle) * radius;
      y = Math.sin(angle) * radius;
      z = (r3 - 0.5) * 36.0;
      colorMix = (r1 * 0.7 + (Math.sin(angle * 3.0) * 0.5 + 0.5) * 0.3) % 1;
      ptSize = 1.8 + r2 * 2.4;
    } else {
      // NEON WAVE MODE: structured 3D wave grid + ambient crests
      const side = Math.ceil(Math.sqrt(particleCount));
      const gx = i % side;
      const gz = Math.floor(i / side);
      const span = 18.0;
      x = (gx / side - 0.5) * span + (r1 - 0.5) * 0.14;
      z = (gz / side - 0.5) * span + (r2 - 0.5) * 0.14;
      y = Math.sin(x * 0.45) * Math.cos(z * 0.45) * 0.75;
      colorMix = ((x / span + 0.5) * 0.6 + (z / span + 0.5) * 0.4) % 1;
      ptSize = 1.8 + r3 * 1.8;
    }

    positions[i3] = x;
    positions[i3 + 1] = y;
    positions[i3 + 2] = z;

    pickPaletteColor(palette, colorMix, tmpColor);
    colors[i3] = tmpColor.r;
    colors[i3 + 1] = tmpColor.g;
    colors[i3 + 2] = tmpColor.b;

    sizes[i] = ptSize;
  }

  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
  particleGeometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  particleGeometry.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 3));
  particleGeometry.setAttribute('aTargetPos', new THREE.BufferAttribute(targetPos, 3));

  const propGroup = buildCenterpieceGroup(envId);

  return {
    particleGeometry,
    propGroup,
    modeIndex: MODE_INDEX_MAP[envId],
  };
}

/**
 * Builds a multi-part procedural 3D centerpiece group (3-6 distinct meshes)
 * tailored to each environment so every world has tactile depth & silhouette contrast.
 */
function buildCenterpieceGroup(envId: EnvironmentId): THREE.Group {
  const group = new THREE.Group();

  if (envId === 'galaxy') {
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x00f5ff,
      emissiveIntensity: 2.4,
      roughness: 0.15,
      metalness: 0.2,
      transparent: true,
      opacity: 0.85,
    });
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.36, 2), coreMat);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x1677ff,
      emissive: 0x9b5cff,
      emissiveIntensity: 1.35,
      roughness: 0.2,
      metalness: 0.8,
      transparent: true,
      opacity: 0.35,
    });
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.022, 12, 72), ringMat);
    innerRing.rotation.x = Math.PI / 2;
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.015, 12, 96), ringMat);
    outerRing.rotation.x = Math.PI / 2 + 0.14;
    group.add(core, innerRing, outerRing);
  } else if (envId === 'black_hole') {
    // Event Horizon obsidian singularity
    const horizonMat = new THREE.MeshPhysicalMaterial({
      color: 0x020206,
      roughness: 0.08,
      metalness: 0.95,
      clearcoat: 1.0,
    });
    const horizon = new THREE.Mesh(new THREE.SphereGeometry(1.38, 40, 40), horizonMat);

    // Photon sphere glow ring
    const photonMat = new THREE.MeshStandardMaterial({
      color: 0xff8a32,
      emissive: 0xff6a1a,
      emissiveIntensity: 2.1,
      roughness: 0.15,
      metalness: 0.6,
    });
    const photonRing = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.055, 16, 96), photonMat);
    photonRing.rotation.x = Math.PI / 2;

    // Gravitational lensing halo perpendicular to disk
    const lensMat = new THREE.MeshStandardMaterial({
      color: 0x9b5cff,
      emissive: 0x1677ff,
      emissiveIntensity: 1.2,
      roughness: 0.3,
      metalness: 0.7,
      transparent: true,
      opacity: 0.55,
    });
    const lensArc = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.03, 12, 96), lensMat);
    lensArc.rotation.y = 0.25;

    group.add(horizon, photonRing, lensArc);
  } else if (envId === 'particle_explosion') {
    const cageMat = new THREE.MeshStandardMaterial({
      color: 0xff5e9c,
      emissive: 0x9b5cff,
      emissiveIntensity: 1.1,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.35, 1), cageMat);
    const seedMat = new THREE.MeshStandardMaterial({
      color: 0xffd166,
      emissive: 0xff5e9c,
      emissiveIntensity: 1.8,
      roughness: 0.2,
      metalness: 0.7,
    });
    const seed = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), seedMat);
    const orbitMat = new THREE.MeshStandardMaterial({
      color: 0x00f5ff,
      emissive: 0x00f5ff,
      emissiveIntensity: 1.0,
      roughness: 0.2,
      metalness: 0.85,
    });
    const orbit = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.025, 12, 72), orbitMat);
    orbit.rotation.set(0.65, 0.4, 0);
    group.add(cage, seed, orbit);
  } else if (envId === 'cosmic_tunnel') {
    const ringColors = [0x1677ff, 0x9b5cff, 0xff35c5];
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: ringColors[i % ringColors.length],
        emissive: ringColors[i % ringColors.length],
        emissiveIntensity: 1.1,
        roughness: 0.2,
        metalness: 0.8,
        transparent: true,
        opacity: 0.42,
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.035, 10, 64), mat);
      ring.position.z = -12 + i * 4.5;
      ring.userData.tunnelRing = true;
      ring.userData.baseZ = ring.position.z;
      group.add(ring);
    }
  } else {
    // NEON WAVE MODE: harmonic horizon anchors
    const emitterMat = new THREE.MeshStandardMaterial({
      color: 0x00f5ff,
      emissive: 0x00e6a0,
      emissiveIntensity: 1.4,
      roughness: 0.2,
      metalness: 0.6,
      transparent: true,
      opacity: 0.28,
    });
    const frameRing = new THREE.Mesh(new THREE.TorusGeometry(9.6, 0.03, 12, 96), emitterMat);
    frameRing.rotation.x = Math.PI / 2;
    frameRing.position.y = -1.2;
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(5.2, 0.022, 10, 72), emitterMat);
    innerRing.rotation.x = Math.PI / 2;
    innerRing.position.y = -1.2;
    const coreBeacon = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.55, 0),
      new THREE.MeshStandardMaterial({
        color: 0x00e6a0,
        emissive: 0x00f5ff,
        emissiveIntensity: 1.8,
        wireframe: true,
        transparent: true,
        opacity: 0.75,
      })
    );
    coreBeacon.position.y = 1.4;
    group.add(frameRing, innerRing, coreBeacon);
  }

  return group;
}

export function disposeObjectTree(root: THREE.Object3D): void {
  root.traverse((child) => {
    if ((child as THREE.Mesh).isMesh || (child as THREE.Points).isPoints) {
      const obj = child as THREE.Mesh | THREE.Points;
      obj.geometry?.dispose();
      const mat = obj.material;
      if (Array.isArray(mat)) {
        mat.forEach((m) => m.dispose());
      } else if (mat) {
        mat.dispose();
      }
    }
  });
}
