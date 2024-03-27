import { WebsiteComponent } from "@components/WebsiteComponent.jsx";
import React, { useCallback, useReducer, useState } from "react";
import { CanvasComponent } from "@components/CanvasComponent.jsx";
import { initialState, reducer } from "../state/reducer.js";

export const WrapperComponent = () => {
  const [startWorldExperience, setStartWorldExperience] = useState(false);
  const [startWebsiteExperience, setStartWebsiteExperience] = useState(false);
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleClick = useCallback((event, actionName) => {
    event.preventDefault();
    event.stopPropagation();

    switch (actionName) {
      case "worldExperienceStart": {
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
    }
  }, []);

  const renderIntroSection = () => {
    return (
      <section
        className={
          "text-md grid grid-rows-[10rem_16rem]  text-center justify-items-center items-center text-white"
        }
      >
        <a href={"/"}>
          <img
            className={"w-72"}
            src={"../../public/imgs/logoWhite.svg"}
            alt={"João Saraiva"}
          />
        </a>

        <div
          className={"grid items-center justify-center justify-items-center"}
        >
          <div className={"grid text-center"}>
            <h3
              className={
                "text-2xl xs:text-sm sm:text-md md:text-xl lg:text-2xl"
              }
            >
              Welcome to my web portfolio.
            </h3>
            <h3
              className={
                "text-xl xs:text-xs sm:text-sm md:text-md lg:text-xl text-center font-thin text-gray-400"
              }
            >
              Please choose one option:
            </h3>
          </div>
          <div className="mt-8 flex xs:space-x-2 sm:space-x-2 md:space-x-4 lg:space-x-6 justify-items-center items-center justify-center my-6">
            <button
              title="A 3D environment of a small workplace, where the user can interact with several objects. Requires some GPU usage and better viewed in a PC"
              onClick={(event) => handleClick(event, "worldExperienceStart")}
              aria-label={"begin-experience-button-3d-world"}
              className={
                " text-white hover:bg-[#066ffa] bg-[#004aad] transition duration-700 ease-in-out hover:scale-[1.05] hover:shadow-xl  rounded-md font-medium  text-lg px-4 py-1 animate-pulse hover:animate-none"
              }
            >
              3D World
            </button>

            <button
              title="A regular responsive website portfolio."
              onClick={(event) => handleClick(event, "websiteExperienceStart")}
              aria-label={"begin-experience-button-website"}
              className={
                " text-white hover:bg-[#066ffa] bg-[#004aad] transition duration-700 ease-in-out hover:scale-[1.05] hover:shadow-xl  rounded-md font-medium  text-lg px-4 py-1 animate-pulse hover:animate-none"
              }
            >
              Web page
            </button>
          </div>
          <h4 className={"text-lg text-gray-300"}>Enjoy!</h4>
        </div>
      </section>
    );
  };

  return (
    //${
    //         startWorldExperience && state.isNightModeToggled
    //           ? " bg-gradient-radial from-[#517fa4] to-[#243949]"
    //           : " bg-gradient-radial from-[#ffffff] to-[#3b4852]"
    //       }
    <div
      className={"bg-[url('imgs/blues.jpg')] bg-cover bg-no-repeat bg-center"}
    >
      {startWorldExperience && !startWebsiteExperience ? (
        <CanvasComponent state={state} dispatch={dispatch} />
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
    </div>
  );
};
