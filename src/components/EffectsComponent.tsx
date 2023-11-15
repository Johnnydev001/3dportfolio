import {
  EffectComposer,
  Vignette,
  DepthOfField,
  Bloom,
} from "@react-three/postprocessing";

export const EffectsComponent = () => {
  return (
    <>
      <color attach={"background"} args={["#0d6b71"]} />
      <fog attach={"fog"} args={["#0d6b71", 25, 25]} />
      <EffectComposer>
        <Bloom
          luminanceThreshold={0.1}
          luminanceSmoothing={0.1}
          mipmapBlur
          intensity={0.2}
          levels={1.5}
          radius={1}
        />

        <DepthOfField
          height={480}
          focusDistance={0}
          focalLength={0.025}
          bokehScale={1.25}
        />
        <Vignette eskil={false} opacity={0.1} />
      </EffectComposer>
    </>
  );
};
