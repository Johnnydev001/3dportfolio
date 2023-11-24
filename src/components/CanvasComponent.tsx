import { Canvas } from "@react-three/fiber";
import { QuestionIcon } from "./icons/QuestionIcon";

import { NavbarComponent } from "./NavbarComponent";
import { FooterComponent } from "./FooterComponent";

import { WorldComponent } from "./WorldComponent";
import { Perf } from "r3f-perf";
import { EffectsComponent } from "./EffectsComponent";
import { Suspense, useCallback, useEffect, useReducer } from "react";
import { Loader, OrbitControls, Sky } from "@react-three/drei";
import { LightsComponent } from "./LightsComponent";
import { HelpOverlayComponent } from "./HelperOverlayComponent";
import { CameraIcon } from "./icons/CameraIcon";
import { PersonIcon } from "./icons/PersonIcon";

export const CanvasComponent = () => {
  const initialState = {
    isQuestionIconClick: false,
    isNightToggleIconClick: false,
    isThirdPersonModeClick: false,
  };

  const reducer = (state, action) => {
    switch (action.type) {
      case "toggleQuestionClick":
        return {
          ...state,
          isQuestionIconClick: !state.isQuestionIconClick,
        };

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

  const handleQuestionIconToggle = useCallback(() => {
    dispatch({ type: "toggleQuestionClick" });
  }, []);

  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    document.addEventListener("toggleNightDayMode", handleNightModeToggle);
    document.addEventListener("toggleQuestionClick", handleQuestionIconToggle);

    return () => {
      document.removeEventListener("toggleNightDayMode", handleNightModeToggle);
      document.removeEventListener(
        "toggleQuestionClick",
        handleQuestionIconToggle
      );
    };
  });

  return (
    <section className="relative h-full">
      <Loader />

      <NavbarComponent isNightToggleIconClick={state.isNightToggleIconClick} />

      <Canvas
        onPointerDown={(e: any) => {
          e.target.requestPointerLock();
        }}
        shadows
        camera={{
          position: [0, 10, 0],
          rotation: [0, 0, Math.PI],
        }}
        style={{
          zIndex: 1,
        }}
      >
        <Suspense>
          <color
            attach={"background"}
            args={[`${state.isNightToggleIconClick ? "#007381" : "#00ADC2"}`]}
          />
          <fog
            attach={"fog"}
            args={[
              `${state.isNightToggleIconClick ? "#007381" : "#00ADC2"}`,
              25,
              25,
            ]}
          />
          {/* <Sky /> */}
          <LightsComponent />
          <EffectsComponent
            isNightToggleIconClick={state.isNightToggleIconClick}
          />

          <WorldComponent />
          <OrbitControls />
          <Perf position={"bottom-left"} />
        </Suspense>
      </Canvas>

      <aside className="flex justify-center px-28 gap-4 items-center  font-normal z-10 fixed bottom-0 w-full h-16 xs:text-xs sm:text-sm md:text-md lg:text-lg ">
        <FooterComponent />

        <section className="relative">
          {state.isQuestionIconClick && <HelpOverlayComponent />}

          <div className="flex space-x-4">
            <button className="cursor-pointer">
              {state.isThirdPersonModeClick ? <CameraIcon /> : <PersonIcon />}
            </button>
            <button className="cursor-pointer">
              <QuestionIcon />
            </button>
          </div>
        </section>
      </aside>
    </section>
  );
};
