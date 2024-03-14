import { Canvas } from "@react-three/fiber";
import { FooterComponent } from "./FooterComponent.jsx";

import React, {
  Suspense,
  useCallback,
  useEffect,
  useReducer,
  useRef,
  useState,
  lazy,
} from "react";
import { useProgress, Stage } from "@react-three/drei";
import { HeaderComponent } from "./HeaderComponent.jsx";
import { EffectsComponent } from "./EffectsComponent.jsx";
import { LoaderIcon } from "@components/icons/LoaderIcon.jsx";
import { Perf } from "r3f-perf";
import { OfficeComponent } from "@components/models/office/OfficeComponent.jsx";
import { useSpring } from "@react-spring/three";
import { initialState, reducer } from "../state/reducer.js";
import { InformationIcon } from "@components/icons/InformationIcon.jsx";
export const CanvasComponent = () => {
  const [startWorldExperience, setStartWorldExperience] = useState(false);
  const [startWebsiteExperience, setStartWebsiteExperience] = useState(false);
  const [displayInformationDialog, setDisplayInformationDialog] =
    useState(false);

  const [adjustCamera, setAdjustCamera] = useState(false);
  const [maxPolarAngle, setMaxPolarAngle] = useState(Math.PI / 2.5);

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
        cameraControlsRef.current.setLookAt(0, 3, 10, 0, -2, -5, true);
        break;
      }

      case "toggleNightDayMode": {
        toggleNightDayMode;
        dispatch({ type: "" });
        break;
      }

      case "cameraToggle": {
        dispatch({ type: "toggleGameMode" });
        break;
      }

      case "worldExperienceStart": {
        setMaxPolarAngle(Math.PI / 2.5);

        setStartWebsiteExperience(false);
        setStartWorldExperience(true);
        break;
      }

      case "websiteExperienceStart": {
        if (
          event.code === "Enter" ||
          event.code === "NumpadEnter" ||
          event.type === "click"
        ) {
          setStartWorldExperience(false);
          setStartWebsiteExperience(true);
        }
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

  const renderInformationDialog = () => {
    return (
      <section
        className={
          "flex flex-col gap-y-4 items-center justify-center text-center"
        }
      >
        <strong>
          <InformationIcon height={"2rem"} width={"2rem"} />
        </strong>
        <section className={"text-md "}>
          <h3 className={"font-thin "}>Information about this website:</h3>

          <button
            title="Close"
            onClick={(event) =>
              setDisplayInformationDialog(!displayInformationDialog)
            }
            aria-label={"begin-experience-button-3d-world"}
            className={
              "rounded-lg hover:opacity-100 px-4 py-1 animate-pulse hover:animate-none  border-[1px] border-black text-lg shadow-2xl"
            }
          >
            Close
          </button>

          <h4>Enjoy!</h4>
        </section>
      </section>
    );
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
          <h2 className={"text-xl mb-4"}>Welcome my web portfolio!</h2>
        </strong>
        <section className={"text-md "}>
          <h3 className={"font-thin "}>Please choose which content to view:</h3>

          <div className="flex space-x-6 my-6 items-center justify-center">
            <button
              title="A 3D world where the user can interact with the elements and know about my professional path as a software engineer in an gamified way (requires some GPU usage)."
              onClick={(event) =>
                handleEventListeners(event, "worldExperienceStart")
              }
              aria-label={"begin-experience-button-3d-world"}
              className={
                "rounded-lg hover:opacity-100 px-4 py-1 animate-pulse hover:animate-none  border-[1px] border-black text-lg shadow-2xl"
              }
            >
              3D World
            </button>

            <button
              title="A normal website portfolio where the user can navigate and discover more about me in a traditional way (requires no GPU usage)."
              onClick={(event) =>
                handleEventListeners(event, "websiteExperienceStart")
              }
              aria-label={"begin-experience-button-website"}
              className={
                "rounded-lg hover:opacity-100 px-4 py-1 animate-pulse hover:animate-none  border-[1px] border-black text-lg shadow-2xl"
              }
            >
              Website
            </button>
          </div>

          <h4 className={"mt-10"}>Enjoy!</h4>
        </section>
      </section>
    );
  };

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
    document.addEventListener("toggleNightDayMode", (event) =>
      handleEventListeners(event, "toggleNightDayMode"),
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
      className={`z-10 relative xs:w-screen overflow-hidden w-full h-full bg-gradient-radial ${
        state.isNightModeToggled
          ? "from-[#517fa4] to-[#243949]"
          : "from-[#ffffff] to-[#3b4852]"
      }`}
    >
      {startWorldExperience ? (
        <main className="relative overflow-hidden xs:w-[844px] xs:h-[844px] md:h-full lg:h-full xl:h-full md:w-full lg:w-full xl:w-full ">
          <HeaderComponent isNightToggleIconClick={state.isNightModeToggled} />

          {displayInformationDialog && (
            <article
              className={
                "fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-11 rounded-lg z-50 border-[1px]"
              }
            >
              {renderInformationDialog()}
            </article>
          )}

          <Canvas
            dpr={[1, 2]}
            flat
            shadows
            gl={{
              antialias: true,
            }}
            camera={{
              position: [0, 5, 13],
              fov: 65,
            }}
          >
            <Perf position={"bottom-left"} />

            <Suspense fallback={null}>
              <EffectsComponent isNightModeToggled={state.isNightModeToggled} />

              <Stage shadows={false} intensity={0} adjustCamera={adjustCamera}>
                <OfficeComponent
                  cameraControlsRef={cameraControlsRef}
                  springs={springs}
                  api={api}
                  state={state}
                  dispatch={dispatch}
                  isNightModeToggled={state.isNightModeToggled}
                  adjustCamera={adjustCamera}
                  setAdjustCamera={setAdjustCamera}
                  maxPolarAngle={maxPolarAngle}
                  setMaxPolarAngle={setMaxPolarAngle}
                />
              </Stage>
            </Suspense>
          </Canvas>

          <aside className="flex justify-center px-28 gap-4 items-center  font-normal z-10 fixed -bottom-1 w-full h-10 xs:text-xs sm:text-sm md:text-md lg:text-md ">
            <FooterComponent
              isNightToggleIconClick={state.isNightModeToggled}
            />
          </aside>
        </main>
      ) : startWebsiteExperience ? (
        <>website lol</>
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
