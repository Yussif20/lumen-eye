"use client";

import { useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { irisFragment, irisVertex } from "./irisShader";

type Props = {
  progress: RefObject<number>;
  intro: RefObject<number>;
  /** 0 = lids closed, 1 = open. Driven by the hero intro. */
  open: RefObject<number>;
  frozen: boolean;
  lowPower: boolean;
  rtl: boolean;
  /** False while the hero is off screen: rendering pauses. */
  active?: boolean;
  onReady?: () => void;
};

const BLINK_EVERY = 7.5;
const BLINK_LEN = 0.26;

/** 1 most of the time, dipping to 0 for a quick blink every few seconds. */
function blinkFactor(t: number) {
  const phase = (t % BLINK_EVERY) / BLINK_LEN;
  if (phase > 1) return 1;
  return 1 - Math.sin(phase * Math.PI) ** 2;
}

function IrisPlane({ progress, intro, open, frozen, lowPower, rtl, onReady }: Props) {
  const { size } = useThree();
  const mouse = useRef(new THREE.Vector2(0.3, 0.3));
  const target = useRef(new THREE.Vector2(0.3, 0.3));
  const ready = useRef(false);

  const matRef = useRef<THREE.ShaderMaterial>(null);
  const fragment = useMemo(() => irisFragment(lowPower ? 3 : 4), [lowPower]);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uProgress: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.3, 0.3) },
      uCenter: { value: new THREE.Vector2(0, 0) },
      uIntro: { value: 0 },
      uOpen: { value: 0 },
      uMirror: { value: 1 },
    }),
    [],
  );

  useFrame((state, delta) => {
    const mat = matRef.current;
    if (!mat) return;
    if (!ready.current) {
      ready.current = true;
      onReady?.();
    }
    const u = mat.uniforms;
    if (!frozen) u.uTime.value += Math.min(delta, 0.05);
    u.uRes.value.set(size.width, size.height);
    // Eye sits beside the headline on wide screens (right in English, left in Arabic), above it on tall ones.
    const aspect = size.width / size.height;
    const side = rtl ? -1 : 1;
    u.uCenter.value.set(aspect > 1.15 ? side * Math.min(0.42, (aspect - 1) * 0.55) : 0, aspect > 1.15 ? 0 : 0.12);
    u.uProgress.value = progress.current ?? 0;
    u.uIntro.value = intro.current ?? 1;
    const blink = frozen ? 1 : blinkFactor(u.uTime.value + 3);
    u.uOpen.value = (open.current ?? 1) * blink;
    // Touch screens have no hover: let the light drift slowly instead.
    if (state.pointer.x === 0 && state.pointer.y === 0) {
      const t = u.uTime.value * 0.25;
      target.current.set(0.5 + Math.cos(t) * 0.35, 0.45 + Math.sin(t * 0.8) * 0.3);
    } else {
      target.current.set((state.pointer.x + 1) / 2, (1 - state.pointer.y) / 2);
    }
    mouse.current.lerp(target.current, 0.05);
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

export default function IrisCanvas({ active = true, ...props }: Props) {
  // Compile the shader off the main thread (KHR_parallel_shader_compile) before drawing anything.
  const [compiled, setCompiled] = useState(false);
  return (
    <Canvas
      frameloop={active && compiled ? "always" : "never"}
      onCreated={({ gl, scene, camera }) => {
        gl.compileAsync(scene, camera)
          .catch(() => {})
          .finally(() => setCompiled(true));
      }}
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
