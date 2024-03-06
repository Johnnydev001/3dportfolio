import { Canvas } from "@react-three/fiber";
import { FooterComponent } from "./FooterComponent.jsx";

import React, {
  useCallback,
  useEffect,
  useReducer,
  useRef,
  useState,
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

  const handleNavbarLinkClick = useCallback(() => {
    api.start({
      rotation: [Math.PI / 2, 0, 0],
    });
    cameraControlsRef.current.setLookAt(0, 3, 10, 0, -2, -5, true);
  }, []);

  const handleNightModeToggle = useCallback(() => {
    dispatch({ type: "toggleNightDayMode" });
  }, []);

  const handleCameraToggle = useCallback(() => {
    dispatch({ type: "toggleGameMode" });
  }, []);

  const handleDefaultEnterClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (event.code === "Enter" || event.code === "NumpadEnter") {
      setStartWorldExperience(false);
      setStartWebsiteExperience(true);
    }
  };

  const handleBeginWorldExperience = (event) => {
    event.preventDefault();
    event.stopPropagation();

    setStartWebsiteExperience(false);
    setStartWorldExperience(true);
  };

  const handleBeginWebsiteExperience = (event) => {
    event.preventDefault();
    event.stopPropagation();

    setStartWorldExperience(false);
    setStartWebsiteExperience(true);
  };

  const handleToggleInformationDialog = (event) => {
    event.preventDefault();
    event.stopPropagation();

    setDisplayInformationDialog(!displayInformationDialog);
  };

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
            onClick={handleToggleInformationDialog}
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
          <h2 className={"text-xl"}>Welcome!</h2>
        </strong>
        <section className={"text-md "}>
          <h3 className={"font-thin "}>
            Please choose which content to visit:
          </h3>

          <div className="flex space-x-6 my-6 items-center justify-center">
            <button
              title="A 3D world where the user can interact with the elements and know about my professional path as a software engineer in an gamified way (requires some GPU usage)."
              onClick={handleBeginWorldExperience}
              aria-label={"begin-experience-button-3d-world"}
              className={
                "rounded-lg hover:opacity-100 px-4 py-1 animate-pulse hover:animate-none  border-[1px] border-black text-lg shadow-2xl"
              }
            >
              3D World
            </button>

            <button
              title="A normal website portfolio where the user can navigate and discover more about me in a traditional way (requires no GPU usage)."
              onClick={handleBeginWebsiteExperience}
              aria-label={"begin-experience-button-website"}
              className={
                "rounded-lg hover:opacity-100 px-4 py-1 animate-pulse hover:animate-none  border-[1px] border-black text-lg shadow-2xl"
              }
            >
              Close
            </button>
          </div>

          <h4>Enjoy!</h4>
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
    document.addEventListener("toggleAboutClick", handleNavbarLinkClick);
    document.addEventListener("toggleExperienceClick", handleNavbarLinkClick);
    document.addEventListener("toggleNightDayMode", handleNightModeToggle);
    document.addEventListener("toggleGameMode", handleCameraToggle);
    document.addEventListener("keydown", handleDefaultEnterClick);
    document.addEventListener(
      "toggleInformation",
      handleToggleInformationDialog,
    );

    return () => {
      document.removeEventListener("toggleAboutClick", handleNavbarLinkClick);
      document.removeEventListener(
        "toggleExperienceClick",
        handleNavbarLinkClick,
      );
      document.removeEventListener("toggleNightDayMode", handleNightModeToggle);
      document.removeEventListener("toggleGameMode", handleCameraToggle);
      document.removeEventListener("keydown", handleDefaultEnterClick);
      document.removeEventListener(
        "toggleInformation",
        handleToggleInformationDialog,
      );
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
      {startWorldExperience ? (
        <main className="relative overflow-hidden xs:w-[844px] xs:h-[844px] md:h-full lg:h-full xl:h-full md:w-full lg:w-full xl:w-full ">
          <HeaderComponent isNightToggleIconClick={state.isNightModeToggled} />

          <dialog
            open={displayInformationDialog}
            className={
              "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 bg-white/50 p-11 backdrop-blur-3xl rounded-lg"
            }
          >
            {renderInformationDialog()}
          </dialog>

          <Canvas
            dpr={[1, 2]}
            flat
            shadows
            camera={{
              position: [0, 5, 13],
              fov: 66,
            }}
            className="fixed top-0 left-0 z-0 w-full h-full"
          >
            <Perf position={"bottom-left"} />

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
              />
            </Stage>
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
