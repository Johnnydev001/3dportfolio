import { Canvas } from "@react-three/fiber";
import { FooterComponent } from "./FooterComponent.jsx";

import React, {
  useCallback,
  useEffect,
  useReducer,
  useRef,
  useState,
} from "react";
import { useProgress, Center } from "@react-three/drei";
import { HeaderComponent } from "./HeaderComponent.jsx";
import { EffectsComponent } from "./EffectsComponent.jsx";
import { LoaderIcon } from "@components/icons/LoaderIcon.jsx";
import { Perf } from "r3f-perf";
import { OfficeComponent } from "@components/models/office/OfficeComponent.jsx";
import { useSpring } from "@react-spring/three";
import { initialState, reducer } from "../state/reducer.js";

export const CanvasComponent = () => {
  const [startExperience, setStartExperience] = useState(false);
  const [state, dispatch] = useReducer(reducer, initialState);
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
    []
  );

  const handleNavbarLinkClick = useCallback(() => {
    api.start({
      rotation: [Math.PI / 2, 0, 0],
    });
    cameraControlsRef.current.setLookAt(0, -0.5, 9, 0, -2, -5, true);
  }, []);

  const handleNightModeToggle = useCallback(() => {
    dispatch({ type: "toggleNightDayMode" });
  }, []);

  const handleCameraToggle = useCallback(() => {
    dispatch({ type: "toggleGameMode" });
  }, []);

  const handleBeginExperience = (event) => {
    event.preventDefault();
    event.stopPropagation();

    setStartExperience(true);
  };

  const renderCustomLoader = () => {
    const mappedErrors = errors.map((error) => (
      <strong className={"font-bold max-w-screen-md"}>{error}</strong>
    ));

    return (
      <section
        className={
          "flex text-black flex-col gap-y-4 items-center justify-center text-center justify-items-center text-sm"
        }
      >
        <strong>
          <h1 className={"text-xl"}>Loading experience... </h1>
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
        <LoaderIcon />
      </section>
    );
  };

  const renderIntroSection = () => {
    return (
      <section
        className={
          "flex text-black flex-col gap-y-4 items-center justify-center text-center"
        }
      >
        <strong>
          <h2 className={"text-xl"}>Welcome!</h2>
        </strong>
        <section className={"text-md "}>
          <h3 className={"font-thin "}>
            In this little 3D world, i'll showcase my experience as a full-stack
            web developer.
          </h3>
          <h4 className={"font-thin mb-4"}>Feel free to explore and enjoy!</h4>
        </section>

        <button
          className={
            "rounded-lg hover:opacity-100 px-4 py-1 animate-pulse hover:animate-none  border-[1px] border-black text-lg shadow-2xl"
          }
          aria-label={"begin-experience-button"}
          onClick={handleBeginExperience}
        >
          Start
        </button>
      </section>
    );
  };

  useEffect(() => {
    api.start({
      rotation: [state.laptop.open === false ? Math.PI / 2 : Math.PI, 0, 0],
    });
  }, []);

  useEffect(() => {
    document.addEventListener("toggleAboutClick", handleNavbarLinkClick);
    document.addEventListener("toggleExperienceClick", handleNavbarLinkClick);
    document.addEventListener("toggleNightDayMode", handleNightModeToggle);
    document.addEventListener("toggleGameMode", handleCameraToggle);

    return () => {
      document.removeEventListener("toggleAboutClick", handleNavbarLinkClick);
      document.removeEventListener(
        "toggleExperienceClick",
        handleNavbarLinkClick
      );
      document.removeEventListener("toggleNightDayMode", handleNightModeToggle);
      document.removeEventListener("toggleGameMode", handleCameraToggle);
    };
  });
  return (
    <section
      className={`z-10 relative xs:w-screen overflow-hidden xs:min-h-[844px] sm:min-h-[844px]  md:w-full lg:w-full xl:w-full md:h-full lg:h-full xl:h-full   bg-gradient-radial ${
        state.isNightModeToggled
          ? "from-[#517fa4] to-[#243949]"
          : "from-[#ffffff] to-[#3b4852]"
      }`}
    >
      {startExperience ? (
        <main className="relative overflow-hidden xs:w-[844px] xs:h-[844px] md:h-full lg:h-full xl:h-full md:w-full lg:w-full xl:w-full ">
          <HeaderComponent isNightToggleIconClick={state.isNightModeToggled} />

          <Canvas
            dpr={[1, 2]}
            flat
            shadows
            camera={{
              near: 1,
              far: 40,
              position: [0, 5, 20],
              fov: 66,
            }}
            className="fixed top-0 left-0 z-0 w-full h-full"
          >
            <Perf position={"bottom-left"} />

            <EffectsComponent isNightModeToggled={state.isNightModeToggled} />

            <Center disableY>
              <OfficeComponent
                cameraControlsRef={cameraControlsRef}
                springs={springs}
                api={api}
                state={state}
                dispatch={dispatch}
                isNightModeToggled={state.isNightModeToggled}
              />
            </Center>
          </Canvas>

          <aside className="flex justify-center px-28 gap-4 items-center  font-normal z-10 fixed -bottom-1 w-full h-10 xs:text-xs sm:text-sm md:text-md lg:text-md ">
            <FooterComponent />
          </aside>
        </main>
      ) : (
        <>
          <section
            className={
              "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 "
            }
          >
            {progress === 100 ? renderIntroSection() : renderCustomLoader()}
          </section>
        </>
      )}
    </section>
  );
};
