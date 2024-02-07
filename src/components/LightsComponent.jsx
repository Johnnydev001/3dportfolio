import { Environment } from "@react-three/drei";
export const LightsComponent = () => {
  return (
    <>
      <ambientLight intensity={10} />
      <Environment files="../../public/hdri/room.hdr" />

      {/* 
        <orthographicCamera
          attach="shadow-camera"
          args={[-10, 10, -20, 20, 0.25, 500]}
        />
      </directionalLight>

      <SpotLight
        position={[0, 2, 3]}
        power={2}
        intensity={10}
        castShadow
        color={"#56926f"}
      />
  */}
    </>
  );
};
