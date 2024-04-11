import { WebsiteComponent } from "@components/WebsiteComponent.jsx";
import React, { useCallback, useReducer, useState } from "react";
import { CanvasComponent } from "@components/CanvasComponent.jsx";
import { initialState, reducer } from "../state/reducer.js";
import { useTranslation } from "react-i18next";

export const WrapperComponent = () => {
  const [startWorldExperience, setStartWorldExperience] = useState(false);
  const [startWebsiteExperience, setStartWebsiteExperience] = useState(false);
  const [state, dispatch] = useReducer(reducer, initialState);

  const [t] = useTranslation();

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
          "text-md flex flex-col  text-center justify-items-center items-center align-baseline text-white"
        }
      >
        <div
          className={
            "grid items-center justify-center justify-items-center px-5"
          }
        >
          <a
            className={"max-w-72"}
            href={"/"}
            title={"Logo"}
            aria-label={"Logo"}
          >
            <img
              loading={"lazy"}
              src={"/imgs/logoWhite.svg"}
              alt={"João Saraiva"}
            />
          </a>
          <div
            className={
              "grid xs:space-y-1 sm:space-y-1 md:space-y-2 lg:space-y-3 text-center"
            }
          >
            <h3 className={"xs:text-md sm:text-lg md:text-2xl lg:text-3xl"}>
              {t("intro.title")}
            </h3>
            <h3
              className={
                "xs:text-sm sm:text-md md:text-lg lg:text-xl mt-2 text-center font-thin text-gray-300"
              }
            >
              {t("intro.subTitle")}
            </h3>
          </div>
          <div className="mt-4 sm:grid sm:space-y-2 md:flex lg:flex  md:space-x-4 lg:space-x-6 justify-items-center items-center justify-center mb-2">
            <button
              title="A 3D environment where the user can navigate and interact with several objects. Requires some GPU usage and better viewed in larger screens."
              onClick={(event) => handleClick(event, "worldExperienceStart")}
              aria-label={
                "A 3D environment where the user can navigate and interact with several objects. Requires some GPU usage and better viewed in larger screens."
              }
              className="xs:text-xs sm:text-sm md:text-md lg:text-lg text-lg text-center justify-center self-center xs:px-2 sm:px-3 md:px-5 lg:px-8 py-2 text-white rounded-lg  hover:bg-[#066ffa] bg-[#004aad] transition duration-700 ease-in-out hover:scale-[1.05] shadow-2xl  font-medium "
            >
              {t("intro.world")}
            </button>

            <button
              title="A regular website portfolio."
              onClick={(event) => handleClick(event, "websiteExperienceStart")}
              aria-label={"A regular website portfolio."}
              className="xs:text-xs sm:text-sm md:text-md lg:text-lg text-lg text-center justify-center self-center xs:px-2 sm:px-3 md:px-5 lg:px-8 py-2 text-white rounded-lg  hover:bg-[#066ffa] bg-[#004aad] transition duration-700 ease-in-out hover:scale-[1.05] shadow-2xl  font-medium my-6 "
            >
              {t("intro.webpage")}
            </button>
          </div>
        </div>
      </section>
    );
  };

  return (
    <div>
      {startWorldExperience && !startWebsiteExperience ? (
        <CanvasComponent state={state} dispatch={dispatch} />
      ) : !startWorldExperience && startWebsiteExperience ? (
        <WebsiteComponent state={state} />
      ) : (
        <section
          className={
            "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 portrait:pt-0  sm:landscape:pt-24 md:landscape:pt-0 lg:landscape:pt-0"
          }
        >
          {renderIntroSection()}
        </section>
      )}
    </div>
  );
};
