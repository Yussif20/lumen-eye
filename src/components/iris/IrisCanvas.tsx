"use client";

import { useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { irisFragment, irisVertex } from "./irisShader";

type Props = {
  progress: RefObject<number>;
  intro: RefObject<number>;
  frozen: boolean;
  lowPower: boolean;
};

function IrisPlane({ progress, intro, frozen, lowPower }: Props) {
  const { size } = useThree();
  const mouse = useRef(new THREE.Vector2(0.5, 0.5));
  const target = useRef(new THREE.Vector2(0.5, 0.5));

  const matRef = useRef<THREE.ShaderMaterial>(null);
  const fragment = useMemo(() => irisFragment(lowPower ? 3 : 5), [lowPower]);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uProgress: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uCenter: { value: new THREE.Vector2(0, 0) },
      uIntro: { value: 0 },
    }),
    [],
  );

  useFrame((state, delta) => {
    const mat = matRef.current;
    if (!mat) return;
    const u = mat.uniforms;
    if (!frozen) u.uTime.value += delta;
    u.uRes.value.set(size.width, size.height);
    // Eye sits right of the headline on wide screens, centred on tall ones.
    const aspect = size.width / size.height;
    u.uCenter.value.set(aspect > 1.15 ? Math.min(0.42, (aspect - 1) * 0.55) : 0, aspect > 1.15 ? 0 : 0.12);
    u.uProgress.value = progress.current ?? 0;
    u.uIntro.value = intro.current ?? 1;
    target.current.set((state.pointer.x + 1) / 2, (1 - state.pointer.y) / 2);
    mouse.current.lerp(target.current, 0.04);
    u.uMouse.value.copy(mouse.current);
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        key={fragment}
        ref={matRef}
        vertexShader={irisVertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function IrisCanvas(props: Props) {
  return (
    <Canvas
      dpr={props.lowPower ? [1, 1.25] : [1, 1.5]}
      gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
      style={{ position: "absolute", inset: 0 }}
      aria-hidden
    >
      <IrisPlane {...props} />
    </Canvas>
  );
}
