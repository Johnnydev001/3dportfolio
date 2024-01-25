import { BakeShadows, SoftShadows, Environment } from "@react-three/drei";

export const LightsComponent = () => {
  return (
    <>
      {/* <Environment preset="city" /> */}
      <SoftShadows samples={80} focus={1} size={20} />
      <directionalLight castShadow position={[0, 2, 2]} intensity={1}>
        <orthographicCamera
          attach="shadow-camera"
          args={[-10, 10, -20, 20, 0.25, 500]}
        />
      </directionalLight>

      <ambientLight intensity={1} />
    </>
  );
};
