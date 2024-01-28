import {
  EffectComposer,
  Vignette,
  DepthOfField,
  Bloom,
  Autofocus,
} from "@react-three/postprocessing";

export const EffectsComponent = (props: {
  isNightToggleIconClick: boolean;
}) => {
  const { isNightToggleIconClick = false } = props;
  return (
    <>
      <EffectComposer>
        {/* <Bloom
          luminanceThreshold={0.1}
          luminanceSmoothing={0.1}
          mipmapBlur
          intensity={isNightToggleIconClick ? 0.2 : 0}
          levels={1.3}
          radius={1}
        />
        <DepthOfField
          height={480}
          focusDistance={0}
          focalLength={0.025}
          bokehScale={0.5}
        /> */}

        <Autofocus mouse={true} />
      </EffectComposer>
    </>
  );
};
