import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const dummy = new THREE.Object3D();

const pseudoRandom = (seed) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/**
 * Rising Signal Monolith Field (1 draw call via InstancedMesh).
 * Muted stone pillars form an architectural terrain while the central
 * burnt-orange GrowthBasket Signal Core rises smoothly above the noise.
 */
function SignalField({ gridSize, scrollProgressRef }) {
  const meshRef = useRef(null);
  const beaconRef = useRef(null);
  const haloRef = useRef(null);

  const boxGeometry = useMemo(() => new THREE.BoxGeometry(0.76, 1, 0.76), []);
  const stoneMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#DDD8CC",
        roughness: 0.72,
        metalness: 0.06,
      }),
    []
  );

  const beaconMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#C87543",
        emissive: "#C87543",
        emissiveIntensity: 0.24,
        roughness: 0.34,
        metalness: 0.18,
      }),
    []
  );

  const haloMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#E8B18D",
        roughness: 0.2,
        metalness: 0.1,
        transparent: true,
        opacity: 0.48,
      }),
    []
  );

  const ringGeometry = useMemo(
    () => new THREE.TorusGeometry(1.45, 0.035, 16, 64),
    []
  );

  useEffect(() => {
    return () => {
      boxGeometry.dispose();
      stoneMaterial.dispose();
      beaconMaterial.dispose();
      haloMaterial.dispose();
      ringGeometry.dispose();
    };
  }, [boxGeometry, stoneMaterial, beaconMaterial, haloMaterial, ringGeometry]);

  const pillars = useMemo(() => {
    const items = [];
    const half = (gridSize - 1) / 2;

    for (let ix = 0; ix < gridSize; ix++) {
      for (let iz = 0; iz < gridSize; iz++) {
        const gx = ix - half;
        const gz = iz - half;
        const dist = Math.hypot(gx, gz);
        // Leave center clear for the Signal Core sculpture
        if (dist < 1.15) continue;

        const k = ix * gridSize + iz;
        const ringFactor = Math.min(dist / (half * 1.15), 1);
        const baseHeight = 0.35 + (1 - ringFactor * 0.55) * (0.65 + pseudoRandom(k) * 1.45);

        items.push({
          x: gx * 1.06,
          z: gz * 1.06,
          dist,
          phase: pseudoRandom(k + 17) * Math.PI * 2,
          baseHeight,
        });
      }
    }

    return items;
  }, [gridSize]);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const t = clock.elapsedTime;
    const scroll = scrollProgressRef?.current ?? 0;

    for (let i = 0; i < pillars.length; i++) {
      const p = pillars[i];
      const wave = Math.sin(t * 0.9 - p.dist * 0.7 + p.phase) * 0.14;
      const scrollSpread = 1 + scroll * 0.35 * (p.dist * 0.18);
      const height = Math.max(0.2, p.baseHeight + wave - scroll * 0.35);

      dummy.position.set(p.x * scrollSpread, height * 0.5 - 1.1, p.z * scrollSpread);
      dummy.scale.set(1, height, 1);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;

    if (beaconRef.current) {
      const targetY = 0.75 + Math.sin(t * 1.15) * 0.1 + scroll * 1.05;
      beaconRef.current.position.y = THREE.MathUtils.lerp(
        beaconRef.current.position.y,
        targetY,
        0.08
      );
      beaconRef.current.rotation.y = t * 0.22 + scroll * 1.4;
    }

    if (haloRef.current) {
      haloRef.current.rotation.x = Math.PI * 0.38 + Math.sin(t * 0.6) * 0.08;
      haloRef.current.rotation.z = t * 0.18;
      haloRef.current.position.y =
        (beaconRef.current ? beaconRef.current.position.y : 0.75) + 0.15;
    }
  });

  return (
    <group position={[0.45, 0, 0]}>
      <instancedMesh
        ref={meshRef}
        args={[boxGeometry, stoneMaterial, pillars.length]}
        frustumCulled={false}
      />

      {/* Central Burnt-Orange Signal Monolith */}
      <mesh
        ref={beaconRef}
        geometry={boxGeometry}
        material={beaconMaterial}
        position={[0, 0.75, 0]}
        scale={[1.05, 3.6, 1.05]}
      />

      {/* Architectural Orbit Ring */}
      <mesh
        ref={haloRef}
        geometry={ringGeometry}
        material={haloMaterial}
        position={[0, 0.9, 0]}
      />
    </group>
  );
}

/**
 * Lightweight GPU floating particles using a custom soft circular shader.
 */
function SignalDust({ count }) {
  const pointsRef = useRef(null);

  const { geometry, material } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (pseudoRandom(i * 3 + 1) - 0.5) * 10;
      positions[i * 3 + 1] = pseudoRandom(i * 3 + 2) * 5.5 - 1;
      positions[i * 3 + 2] = (pseudoRandom(i * 3 + 3) - 0.5) * 10;
      scales[i] = 0.5 + pseudoRandom(i + 99) * 1.2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color("#C87543") },
      },
      vertexShader: `
        attribute float aScale;
        uniform float uTime;
        varying float vAlpha;
        void main() {
          vec3 pos = position;
          pos.y += sin(uTime * 0.45 + position.x * 0.6) * 0.25;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = aScale * (26.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
          vAlpha = 0.45;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying float vAlpha;
        void main() {
          float dist = distance(gl_PointCoord, vec2(0.5));
          if (dist > 0.5) discard;
          float strength = smoothstep(0.5, 0.0, dist);
          gl_FragColor = vec4(uColor, strength * vAlpha);
        }
      `,
    });

    return { geometry: geo, material: mat };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame(({ clock }) => {
    material.uniforms.uTime.value = clock.elapsedTime;
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.elapsedTime * 0.03;
    }
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

function CameraRig({ scrollProgressRef, enablePointer }) {
  useFrame(({ camera, pointer }) => {
    const scroll = scrollProgressRef?.current ?? 0;
    const px = enablePointer ? pointer.x * 1.15 : 0;
    const py = enablePointer ? pointer.y * 0.45 : 0;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, 2.2 + px, 0.045);
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      4.4 + py + scroll * 1.4,
      0.045
    );
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      9.6 - scroll * 1.8,
      0.05
    );
    camera.lookAt(0.2, 0.35, 0);
  });

  return null;
}

export default function HeroScene({
  tier = "high",
  active = true,
  scrollProgressRef,
  onContextLost,
}) {
  const isLow = tier === "low";
  const isMedium = tier === "medium";
  const gridSize = isLow ? 5 : isMedium ? 7 : 9;
  const maxDpr = isLow ? 1 : isMedium ? 1.35 : 1.75;

  return (
    <Canvas
      dpr={[1, maxDpr]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 34, position: [2.2, 4.4, 9.6] }}
      gl={{
        alpha: true,
        antialias: tier === "high",
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        const handleLost = (event) => {
          event.preventDefault();
          onContextLost?.();
        };
        gl.domElement.addEventListener("webglcontextlost", handleLost, false);
      }}
    >
      <fog attach="fog" args={["#F6F4EF", 9.5, 22]} />
      <ambientLight intensity={1.15} color="#FFFBF4" />
      <directionalLight position={[6, 10, 5]} intensity={1.7} color="#FFF7EC" />
      <directionalLight position={[-6, 4, -4]} intensity={0.65} color="#E8B18D" />

      <SignalField gridSize={gridSize} scrollProgressRef={scrollProgressRef} />
      {!isLow && <SignalDust count={isMedium ? 28 : 56} />}
      <CameraRig
        scrollProgressRef={scrollProgressRef}
        enablePointer={tier === "high"}
      />
    </Canvas>
  );
}
