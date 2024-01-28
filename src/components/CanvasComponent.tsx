import { Canvas } from "@react-three/fiber";

import { NavbarComponent } from "./NavbarComponent";
import { FooterComponent } from "./FooterComponent";

import { WorldComponent } from "./WorldComponent";
import { Perf } from "r3f-perf";
import { EffectsComponent } from "./EffectsComponent";
import { Suspense, useCallback, useEffect, useReducer } from "react";
import { Loader, OrbitControls, BakeShadows, Stage } from "@react-three/drei";
import { LightsComponent } from "./LightsComponent";
import { PlayIcon } from "./icons/PlayIcon";
import { VolumeIcon } from "./icons/VolumeIcon";
import { HeaderComponent } from "./HeaderComponent";

export const CanvasComponent = () => {
  const initialState = {
    isNightToggleIconClick: false,
    isThirdPersonModeClick: false,
  };

  const reducer = (state, action) => {
    switch (action.type) {
      case "toggleNightDayMode":
        return {
          ...state,
          isNightToggleIconClick: !state.isNightToggleIconClick,
        };

      case "toggleGameMode":
        return {
          ...state,
          isThirdPersonModeClick: !state.isThirdPersonModeClick,
        };
      default:
        break;
    }
  };

  const handleNightModeToggle = useCallback(() => {
    dispatch({ type: "toggleNightDayMode" });
  }, []);

  const handleCameraToggle = useCallback(() => {
    dispatch({ type: "toggleGameMode" });
  }, []);

  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    document.addEventListener("toggleNightDayMode", handleNightModeToggle);
    document.addEventListener("toggleGameMode", handleCameraToggle);

    return () => {
      document.removeEventListener("toggleNightDayMode", handleNightModeToggle);

      document.removeEventListener("toggleGameMode", handleCameraToggle);
    };
  });

  return (
    <section className="relative h-full">
      <Loader />

      <HeaderComponent isNightToggleIconClick={state.isNightToggleIconClick} />

      <Canvas
        // onPointerDown={(e: any) => {
        //   e.target.requestPointerLock();
        // }}
        shadows
        orthographic
        camera={{
          position: [-70, 10, 200],
        }}
        className="bg-gradient-radial from-gray-500 via-slate-500 to-gray-700"
      >
        <Suspense>
          <OrbitControls
            makeDefault
            maxPolarAngle={Math.PI / 2}
            miPolarAngle={Math.PI / 3}
            minAzimuthAngle={0}
            zoomSpeed={0.3}
          />
          {/* <fog
            attach={"fog"}
            args={[
              `${state.isNightToggleIconClick ? "#353540" : "#ffffff"}`,
              100,
              150,
            ]}
          /> */}
          {/* 
          <EffectsComponent
            isNightToggleIconClick={state.isNightToggleIconClick}
          /> */}
          <LightsComponent />
          <Stage adjustCamera intensity={0.5} environment="city">
            <WorldComponent />
          </Stage>
          <BakeShadows />
        </Suspense>
      </Canvas>

      <aside className="flex justify-center px-28 gap-4 items-center  font-normal z-10 fixed bottom-0 w-full h-10 xs:text-xs sm:text-sm md:text-md lg:text-md ">
        <FooterComponent />
      </aside>
    </section>
  );
};
