import { Environment } from "@react-three/drei";
export const LightsComponent = () => {
  return (
    <>
      <Environment files="../../public/hdri/room.hdr" />

      {/* <Environment background>
        <mesh scale={10} position={[0, 0, -5]}>
          <meshBasicMaterial color={"red"} />
          <planeGeometry args={[100, 100]} />
        </mesh>
      </Environment> */}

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
