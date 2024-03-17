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
import { useSpring } from "@react-spring/three";
import { initialState, reducer } from "../state/reducer.js";
import { InformationIcon } from "@components/icons/InformationIcon.jsx";
import { WorldComponent } from "@components/WorldComponent.jsx";
import { WebsiteComponent } from "@components/WebsiteComponent.jsx";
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

  const renderIntroSection = () => {
    return (
      <section
        className={
          "grid text-black items-center justify-center text-center justify-items-center"
        }
      >
        <section
          className={
            "text-md grid grid-rows-[8rem_16rem_0.5rem]  text-center justify-items-center items-center"
          }
        >
          <img
            className={"w-72"}
            src={"../../public/imgs/logoBlack.svg"}
            alt={"João Saraiva"}
          />

          <div
            className={
              "grid  items-center justify-center justify-items-center mt-10"
            }
          >
            <div className={"grid"}>
              <h2 className={"font-bold text-xl mb-4"}>Welcome!</h2>
              <h3 className={"font-thin "}>
                Please choose which content to visit:
              </h3>
            </div>
            <div className="flex space-x-6 justify-items-center items-center justify-center my-6">
              <button
                title="A 3D world where the user can interact with the elements and know about my professional path as a software engineer in an gamified way (requires some GPU usage)."
                onClick={(event) =>
                  handleEventListeners(event, "worldExperienceStart")
                }
                aria-label={"begin-experience-button-3d-world"}
                className={
                  "rounded-lg hover:opacity-100 px-4 py-1 animate-pulse hover:animate-none  border-[1px] border-black text-lg shadow-2xl mx-auto bg-blue-800 text-white"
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
                  "rounded-lg hover:opacity-100 px-4 py-1 animate-pulse hover:animate-none  border-[1px] border-black text-lg shadow-2xl mx-auto bg-blue-800 text-white"
                }
              >
                Website
              </button>
            </div>
            <h4 className={"text-lg mt-4"}>Enjoy!</h4>
          </div>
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
      {startWorldExperience && !startWebsiteExperience ? (
        <>
          <HeaderComponent isNightToggleIconClick={state.isNightModeToggled} />
          <main className="relative overflow-hidden xs:w-[844px] xs:h-[844px] md:h-full lg:h-full xl:h-full md:w-full lg:w-full xl:w-full ">
            <WorldComponent
              {...{
                state,
                cameraControlsRef,
                springs,
                api,
                dispatch,
                setAdjustCamera,
                maxPolarAngle,
                setMaxPolarAngle,
                errors,
                loaded,
                progress,
              }}
            />
          </main>
          <footer className="flex justify-center px-28 gap-4 items-center  font-normal z-10 fixed -bottom-1 w-full h-10 xs:text-xs sm:text-sm md:text-md lg:text-md ">
            <FooterComponent
              isNightToggleIconClick={state.isNightModeToggled}
            />
          </footer>
        </>
      ) : !startWorldExperience && startWebsiteExperience ? (
        <WebsiteComponent state={state} />
      ) : (
        <section
          className={
            "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 "
          }
        >
          {renderIntroSection()}
        </section>
      )}
    </section>
  );
};
