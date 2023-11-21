import { SoftShadows } from "@react-three/drei";

export const LightsComponent = () => {
  return (
    <>
      <SoftShadows samples={80} focus={1} size={20} />
      <directionalLight castShadow position={[0, 5, 2]} intensity={1.2}>
        <orthographicCamera
          attach="shadow-camera"
          args={[-10, 10, -20, 20, 0.25, 500]}
        />
      </directionalLight>

      <ambientLight intensity={0.25} />
    </>
  );
};
