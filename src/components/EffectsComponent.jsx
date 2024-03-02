import { Environment } from "@react-three/drei";

export const EffectsComponent = ({ isNightModeToggled }) => {
  return (
    <>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -4.38, -20]}
        receiveShadow
      >
        <planeGeometry args={[1000, 1000]} />
        <shadowMaterial transparent opacity={0.45} />
      </mesh>

      <ambientLight intensity={3} />

      <Environment resolution={256} preset="city"></Environment>
      <directionalLight
        shadow-normalBias={0.1}
        castShadow
        position={[4, 30, 10]}
        intensity={2}
        shadow-mapSize={1024}
      >
        <orthographicCamera
          attach="shadow-camera"
          args={[-20, 30, -20, 20, 0.1, 50]}
        />
      </directionalLight>
    </>
  );
};
