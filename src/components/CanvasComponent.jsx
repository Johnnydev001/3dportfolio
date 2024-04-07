import { FooterComponent } from "./FooterComponent.jsx";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useProgress, Stage } from "@react-three/drei";
import { HeaderComponent } from "./HeaderComponent.jsx";
import { useSpring } from "@react-spring/three";
import { WorldComponent } from "@components/WorldComponent.jsx";
import { initialState } from "../state/reducer.js";
export const CanvasComponent = (props) => {
  const { state = initialState, dispatch } = props;
  const [isCameraControlsEnabled, setIsCameraControlsEnabled] = useState(true);

  const [displayInformationDialog, setDisplayInformationDialog] =
    useState(false);

  const [maxPolarAngle, setMaxPolarAngle] = useState(Math.PI / 2.5);

  const cameraControlsRef = useRef();
  const { progress, errors, loaded } = useProgress();
  const [springs, api] = useSpring(
    () => ({
      rotation: [Math.PI, 0, 0],
      config: (key) => {
        switch (key) {
          case "rotation":
            return {
              duration: 2000,
            };

          default:
            break;
        }
      },
    }),
    [],
  );

  const handleEventListeners = useCallback((event, actionName) => {
    event.preventDefault();
    event.stopPropagation();

    switch (actionName) {
      case "navbarClick": {
        setIsCameraControlsEnabled(true);

        setMaxPolarAngle(Math.PI / 2.5);
        api.start({
          rotation: [Math.PI / 2, 0, 0],
        });
        cameraControlsRef.current.setLookAt(0, 3, 10, 0, -2, -5, true);
        break;
      }

      case "toggleNightMode": {
        dispatch({ type: "toggleNightMode" });
        break;
      }

      case "toggleDayMode": {
        dispatch({ type: "toggleDayMode" });
        break;
      }

      case "cameraToggle": {
        dispatch({ type: "toggleGameMode" });
        break;
      }

      case "toggleInformation": {
        setDisplayInformationDialog(!displayInformationDialog);
        break;
      }
      default:
        break;
    }
  }, []);

  useEffect(() => {
    api.start({
      rotation: [state.laptop.open === false ? Math.PI / 2 : Math.PI, 0, 0],
    });
  }, []);

  useEffect(() => {
    document.addEventListener("toggleAboutClick", (event) =>
      handleEventListeners(event, "navbarClick"),
    );
    document.addEventListener("toggleExperienceClick", (event) =>
      handleEventListeners(event, "navbarClick"),
    );
    document.addEventListener("toggleNightMode", (event) =>
      handleEventListeners(event, "toggleNightMode"),
    );

    document.addEventListener("toggleDayMode", (event) =>
      handleEventListeners(event, "toggleDayMode"),
    );
    // to be used when the ragdoll is implemented
    document.addEventListener("toggleGameMode", (event) =>
      handleEventListeners(event, "cameraToggle"),
    );
    document.addEventListener("keydown", (event) =>
      handleEventListeners(event, "websiteExperienceStart"),
    );
    document.addEventListener("toggleInformation", (event) =>
      handleEventListeners(event, "toggleInformation"),
    );

    return () => {
      document.removeEventListener("toggleAboutClick", (event) =>
        handleEventListeners(event, "navbarClick"),
      );
      document.removeEventListener("toggleExperienceClick", (event) =>
        handleEventListeners(event, "navbarClick"),
      );
      document.removeEventListener("toggleNightDayMode", (event) =>
        handleEventListeners(event, "toggleNightDayMode"),
      );
      document.removeEventListener("toggleGameMode", (event) =>
        handleEventListeners(event, "cameraToggle"),
      );
      document.removeEventListener("keydown", (event) =>
        handleEventListeners(event, "websiteExperienceStart"),
      );
      document.removeEventListener("toggleInformation", (event) =>
        handleEventListeners(event, "toggleInformation"),
      );
    };
  });
  return (
    <section
      className={`h-screen z-10 relative xs:w-screen overflow-hidden w-full  ${
        state.isNightModeToggled
          ? " bg-gradient-radial from-[#517fa4] to-slate-900"
          : " bg-gradient-radial from-[#ffffff] to-[#3b4852]"
      }`}
    >
      <HeaderComponent isNightModeToggled={state.isNightModeToggled} />
      <main className="relative overflow-hidden xs:w-[844px] xs:h-[844px] md:h-full lg:h-full xl:h-full md:w-full lg:w-full xl:w-full ">
        <WorldComponent
          state={state}
          cameraControlsRef={cameraControlsRef}
          springs={springs}
          api={api}
          dispatch={dispatch}
          maxPolarAngle={maxPolarAngle}
          setMaxPolarAngle={setMaxPolarAngle}
          errors={errors}
          loaded={loaded}
          progress={progress}
          isCameraControlsEnabled={isCameraControlsEnabled}
          setIsCameraControlsEnabled={setIsCameraControlsEnabled}
        />
      </main>
      <footer className="flex justify-center px-28 gap-4 items-center  font-normal z-[100000000] fixed -bottom-1 w-full h-10 xs:text-xs sm:text-sm md:text-md lg:text-md ">
        <FooterComponent
          isNightToggleIconClick={state.isNightModeToggled}
          isWebsite={false}
        />
      </footer>
    </section>
  );
};
