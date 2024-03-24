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
          "text-md grid grid-rows-[10rem_16rem]  text-center justify-items-center items-center"
        }
      >
        <a href={"/"}>
          <img
            className={"w-72"}
            src={"../../public/imgs/logoBlack.svg"}
            alt={"João Saraiva"}
          />
        </a>

        <div
          className={"grid items-center justify-center justify-items-center"}
        >
          <div className={"grid text-center"}>
            <h3 className={"text-xl "}>Welcome to my web portfolio.</h3>
            <h3 className={"text-md text-center font-thin text-gray-500"}>
              Please choose one option:
            </h3>
          </div>
          <div className="mt-8 flex xs:space-x-2 sm:space-x-2 md:space-x-4 lg:space-x-6 justify-items-center items-center justify-center my-6">
            <button
              title="A 3D environment of a small workplace, where the user can interact with several objects (requires some GPU usage and better viewed in a PC)."
              onClick={(event) => handleClick(event, "worldExperienceStart")}
              aria-label={"begin-experience-button-3d-world"}
              className={
                " rounded-md hover:opacity-100 hover:bg-[#004aad] bg-[#066ffa] px-4 py-1 animate-pulse hover:animate-none  border-[1px] border-black text-lg shadow-2xl mx-auto text-white"
              }
            >
              3D World
            </button>

            <button
              title="A regular responsive website portfolio."
              onClick={(event) => handleClick(event, "websiteExperienceStart")}
              aria-label={"begin-experience-button-website"}
              className={
                "rounded-md hover:opacity-100 hover:bg-[#004aad] bg-[#066ffa] px-4 py-1 animate-pulse hover:animate-none  border-[1px] border-black text-lg shadow-2xl mx-auto  text-white"
              }
            >
              Website
            </button>
          </div>
          <h4 className={"text-lg text-gray-600"}>Enjoy!</h4>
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
    <>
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
    </>
  );
};
