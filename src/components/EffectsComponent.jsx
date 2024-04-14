import { BakeShadows, Environment } from "@react-three/drei";
import { memo } from "react";

const EffectsComponent = ({
  isNightModeToggled = false,
  isPerformanceDegraded = false,
}) => {
  return (
    <>
      <ambientLight intensity={isNightModeToggled ? 1 : 3} />

      <Environment
        resolution={256}
        frames={isPerformanceDegraded ? 1 : Infinity}
        preset="city"
      />

      <>
        <directionalLight
          shadow-normalBias={0.5}
          castShadow
          position={[0, 10, 5]}
          intensity={2}
          shadow-mapSize={1024}
        >
          <orthographicCamera
            attach="shadow-camera"
            args={[-20, 30, -20, 20, 0.1, 30]}
          />
        </directionalLight>
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -2.55, -20]}
          receiveShadow
        >
          <planeGeometry args={[1000, 1000]} />
          <shadowMaterial
            transparent
            opacity={isNightModeToggled ? 0.7 : 0.45}
          />
        </mesh>
      </>

      {isPerformanceDegraded && <BakeShadows />}
    </>
  );
};

export const MemoizedEffectsComponent = memo(EffectsComponent);
