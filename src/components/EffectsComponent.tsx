import { Environment } from "@react-three/drei";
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
          intensity={isNightToggleIconClick ? 0.2 : 0}
          levels={1.3}
          radius={1}
        />
      </EffectComposer> */}
      <ambientLight intensity={2} />
      <Environment
        near={1}
        far={1000}
        resolution={256}
        frames={Infinity}
        files="../../public/hdri/room.hdr"
      >
        <mesh scale={100} position={[0, 10, -2]}>
          <meshBasicMaterial color="white" />
          <circleGeometry />
        </mesh>
      </Environment>
    </>
  );
};
