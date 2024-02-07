import { EffectComposer, Bloom } from "@react-three/postprocessing";

export const EffectsComponent = (props: {
  isNightToggleIconClick: boolean;
}) => {
  const { isNightToggleIconClick = false } = props;

  return (
    <>
      <EffectComposer autoClear>
        <Bloom
          luminanceThreshold={0.1}
          luminanceSmoothing={0.1}
          mipmapBlur
          intensity={isNightToggleIconClick ? 0.2 : 0}
          levels={1.3}
          radius={1}
        />
      </EffectComposer>
    </>
  );
};
