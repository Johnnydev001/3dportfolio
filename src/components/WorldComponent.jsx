import { Canvas } from "@react-three/fiber";
import { Perf } from "r3f-perf";
import React, { Suspense, useEffect, useState } from "react";
import { MemoizedEffectsComponent } from "@components/EffectsComponent.jsx";
import { PerformanceMonitor, Stage } from "@react-three/drei";
import { OfficeComponent } from "@components/models/office/OfficeComponent.jsx";
import { MemoizedLoaderIcon } from "@components/icons/LoaderIcon.jsx";

export const WorldComponent = ({
  state,
  cameraControlsRef,
  springs,
  api,
  dispatch,
  maxPolarAngle,
  setMaxPolarAngle,
  errors,
  loaded,
  progress,
  isCameraControlsEnabled,
  setIsCameraControlsEnabled,
  isPerformanceDegraded = false,
  setIsPerformanceDegraded,
  setFps,
}) => {
  const [adjustCamera, setAdjustCamera] = useState(true);

  const renderCustomLoader = () => {
    const mappedErrors = errors.map((error) => (
      <strong className={"font-bold max-w-screen-md"}>{error}</strong>
    ));

    return (
      <section
        className={`flex flex-col gap-y-4 items-center justify-center text-center justify-items-center text-sm text-gray-500`}
      >
        <MemoizedLoaderIcon />
        <strong>
          <h1 className={"text-xl"}>Loading environment... </h1>
        </strong>
        <article className={"grid text-md mb-1 text-center"}>
          <span>
            <strong>{loaded} </strong> objects loaded - {progress.toFixed(0)}%
            complete.
          </span>
          {errors.length > 0 && (
            <article>
              <p className={"text-red mt-4 mb-2 "}>Errors found: </p>
              <div className={"grid"}>{mappedErrors}</div>
            </article>
          )}
        </article>
      </section>
    );
  };

  useEffect(() => {
    setAdjustCamera(!isCameraControlsEnabled);
  }, [isCameraControlsEnabled]);

  return (
    <>
      {progress === 100 ? (
        <Canvas
          dpr={isPerformanceDegraded ? [1, 1] : [1, 2]}
          flat
          shadows={isPerformanceDegraded ? "basic" : "soft"}
          gl={{
            antialias: !isPerformanceDegraded,
          }}
          camera={{
            position: [0, 5, 13],
            fov: 65,
          }}
        >
          <Perf position={"bottom-left"} />

          <Suspense fallback={null}>
            <MemoizedEffectsComponent
              isNightModeToggled={state.isNightModeToggled}
              isPerformanceDegraded={isPerformanceDegraded}
            />

            <Stage
              shadows={false}
              environment={null}
              adjustCamera={adjustCamera}
            >
              <PerformanceMonitor
                onChange={(e) => {
                  if (e.fps < 20) {
                    setFps(e.fps);
                  }
                }}
                onIncline={() => setIsPerformanceDegraded(false)}
                onDecline={() => setIsPerformanceDegraded(true)}
              >
                <OfficeComponent
                  cameraControlsRef={cameraControlsRef}
                  springs={springs}
                  api={api}
                  state={state}
                  dispatch={dispatch}
                  isNightModeToggled={state.isNightModeToggled}
                  maxPolarAngle={maxPolarAngle}
                  setMaxPolarAngle={setMaxPolarAngle}
                  isCameraControlsEnabled={isCameraControlsEnabled}
                  setIsCameraControlsEnabled={setIsCameraControlsEnabled}
                  adjustCamera={adjustCamera}
                  setAdjustCamera={setAdjustCamera}
                />
              </PerformanceMonitor>
            </Stage>
          </Suspense>
        </Canvas>
      ) : (
        <section
          className={
            "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 "
          }
        >
          {renderCustomLoader()}
        </section>
      )}
    </>
  );
};
