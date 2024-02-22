import { BakeShadows, Environment, SoftShadows } from "@react-three/drei";
import { EffectComposer, Bloom, N8AO } from "@react-three/postprocessing";

export const EffectsComponent = (props: {
  isNightToggleIconClick: boolean;
}) => {
  const { isNightToggleIconClick = false } = props;

  return (
    <>
      {/* <EffectComposer autoClear>
         <Bloom
          luminanceThreshold={0.1}
          luminanceSmoothing={0.1}
          mipmapBlur
          intensity={isNightToggleIconClick ? 0.05 : 0.025}
          levels={1.3}
          radius={1}
        /> 
      </EffectComposer> */}

        <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -4.38, -20]}
            receiveShadow
        >
            <planeGeometry args={[100, 100]} />
            <shadowMaterial transparent opacity={0.45} />
        </mesh>
        <fog attach="fog" args={["#ffffff", 20, 35]} />
      <ambientLight intensity={3} />

      <Environment resolution={256} preset="city">
        <mesh scale={100} position={[0, 10, -2]}>
          <meshBasicMaterial color="white" />
          <circleGeometry />
        </mesh>
      </Environment>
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
