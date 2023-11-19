import { Environment, SoftShadows } from "@react-three/drei";
export const LightsComponent = () => {
  return (
    <>
      {/* <Environment preset="city" /> */}
      <SoftShadows samples={100} focus={1.5} size={100} />
      <directionalLight castShadow position={[0, 10, 5]} intensity={1.2}>
        <orthographicCamera
          attach="shadow-camera"
          args={[-10, 10, -20, 20, 0.25, 300]}
        />
      </directionalLight>

      <ambientLight intensity={0.25} />
    </>
  );
};
