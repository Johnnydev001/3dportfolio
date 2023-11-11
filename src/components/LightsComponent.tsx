import { Environment, SoftShadows } from "@react-three/drei";
export const LightsComponent = () => {
  return (
    <>
      {/* <Environment preset="studio" /> */}
      <SoftShadows samples={35} focus={1} size={70} />
      <directionalLight
        castShadow
        position={[0, 8, 0]}
        intensity={1.5}
        shadow-mapSize={1024}
      >
        <orthographicCamera
          attach="shadow-camera"
          args={[-10, 10, -10, 10, 0.1, 50]}
        />
      </directionalLight>
      <ambientLight intensity={0.2} />
    </>
  );
};
