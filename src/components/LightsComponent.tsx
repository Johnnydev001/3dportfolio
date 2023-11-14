import { Environment, SoftShadows } from "@react-three/drei";
export const LightsComponent = () => {
  return (
    <>
      {/* <Environment preset="city" /> */}
      <SoftShadows samples={75} focus={1} size={75} />
      <directionalLight
        shadow-mapSize={512}
        castShadow
        position={[0, 15, 5]}
        intensity={1.65}
      >
        <orthographicCamera
          attach="shadow-camera"
          args={[-10, 10, -20, 20, 0.5, 300]}
        />
      </directionalLight>

      <ambientLight intensity={0.25} />
    </>
  );
};
