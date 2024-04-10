import { FooterComponent } from "./FooterComponent.jsx";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useProgress } from "@react-three/drei";
import { HeaderComponent } from "./HeaderComponent.jsx";
import { useSpring } from "@react-spring/three";
import { WorldComponent } from "@components/WorldComponent.jsx";
import { initialState } from "../state/reducer.js";
export const CanvasComponent = (props) => {
  const { state = initialState, dispatch } = props;

  const [isCameraControlsEnabled, setIsCameraControlsEnabled] = useState(true);
  const [isPerformanceDegraded, setIsPerformanceDegraded] = useState(false);
  const [isFpsWarningOpened, setIsFpsWarningOpened] = useState(false);
  const [fps, setFps] = useState(null);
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
        setMaxPolarAngle(Math.PI / 2.5);
        api.start({
          rotation: [Math.PI / 2, 0, 0],
        });
        setIsCameraControlsEnabled(true);
        cameraControlsRef.current.setLookAt(0, 3, 6, 0, 0, -5, true);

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
      <HeaderComponent
        isNightModeToggled={state.isNightModeToggled}
        isWebsite={false}
      />
      {fps && fps < 20 && !isFpsWarningOpened && (
        <aside
          className={
            "z-[1000000000] sm:min-w-70 md:min-w-75 lg:min-w-80 text-center backdrop-blur-xl bg-white absolute  top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 p-8 border-[1px] rounded-lg"
          }
        >
          <section className={"grid space-y-4 text-center"}>
            <div className={"grid space-y-2"}>
              <h1
                className={
                  "text-amber-600 xs:text-sm sm:text-md md:text-lg lg:text-xl font-bold"
                }
              >
                Warning: Low performance detected
              </h1>
              <p
                className={
                  "xs:text-xs sm:text-sm md:text-md lg:text-lg font-thin"
                }
              >
                Your device is struggling to keep up with the performance,
                probably due to GPU limitations. Consider opening the website on
                a desktop or laptop for a better experience.
              </p>
            </div>

            <button
              title={"Home page"}
              aria-label={"Go to home page"}
              className=" justify-self-center xs:text-xs sm:text-sm md:text-md lg:text-lg text-lg text-center justify-center self-center xs:px-2 sm:px-3 md:px-5 lg:px-8 py-2 text-white rounded-lg  hover:bg-[#066ffa] bg-[#004aad] transition duration-700 ease-in-out hover:scale-[1.05] shadow-2xl  font-medium "
              onClick={() => setIsFpsWarningOpened(true)}
            >
              Close
            </button>
          </section>
        </aside>
      )}

      <main className="relative overflow-hidden xs:w-[844px] h-screen">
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
          isPerformanceDegraded={isPerformanceDegraded}
          setIsPerformanceDegraded={setIsPerformanceDegraded}
          setFps={setFps}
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
