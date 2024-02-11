import { Canvas, useThree } from "@react-three/fiber";

import { FooterComponent } from "./FooterComponent";

import { WorldComponent } from "./WorldComponent";
import { Perf } from "r3f-perf";
import { Suspense, useCallback, useEffect, useReducer, useRef } from "react";
import { Loader, Center, Stage, CameraControls } from "@react-three/drei";
import { HeaderComponent } from "./HeaderComponent";
import { EffectsComponent } from "./EffectsComponent";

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

export const CanvasComponent = () => {
  const worldRef = useRef();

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
        flat
        frameloop={"demand"}
        shadows="soft"
        camera={{
          position: [0, 0, 12],
        }}
        className="bg-gradient-radial from-[#ffff]   to-[#3b4852]"
      >
        <Perf position={"bottom-left"} />
        <CameraControls
          polarRotateSpeed={0.5}
          azimuthRotateSpeed={0.5}
          enabled={true}
          maxPolarAngle={Math.PI / 1.9}
          dollySpeed={0.1}
          truckSpeed={0}
          fitToSphere={worldRef.current}
        />

        <EffectsComponent
          isNightToggleIconClick={state.isNightToggleIconClick}
        />

        <Center>
          <WorldComponent />
        </Center>
      </Canvas>

      <aside className="flex justify-center px-28 gap-4 items-center  font-normal z-10 fixed bottom-0 w-full h-10 xs:text-xs sm:text-sm md:text-md lg:text-md ">
        <FooterComponent />
      </aside>
    </section>
  );
};
