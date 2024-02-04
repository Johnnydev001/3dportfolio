import {
  EffectComposer,
  Vignette,
  DepthOfField,
  Bloom,
  Autofocus,
  SSAO,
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
        />
        <SSAO
          intensity={20}
          radius={0.1}
          luminanceInfluence={0}
          bias={0.035}
          worldDistanceThreshold={0}
          worldDistanceFalloff={0}
          worldProximityThreshold={0}
          worldProximityFalloff={0}
        /> */}

        <Autofocus />
      </EffectComposer>
    </>
  );
};
