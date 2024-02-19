import { BakeShadows, Environment, SoftShadows } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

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
          intensity={isNightToggleIconClick ? 0.1 : 0.05}
          levels={1.3}
          radius={1}
        />
      </EffectComposer> */}
      <fog attach="fog" args={["#ffff", 20, 35]} />
      <ambientLight intensity={4} />

      <Environment resolution={256} preset="city">
        <mesh scale={100} position={[0, 10, -2]}>
          <meshBasicMaterial color="white" />
          <circleGeometry />
        </mesh>
      </Environment>
      {/* <directionalLight position={[15, 1, 10]} intensity={2} /> */}
      <directionalLight
        shadow-normalBias={0.1}
        castShadow
        position={[4, 20, 10]}
        intensity={0}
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
