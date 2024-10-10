import React, { useCallback, useEffect, useReducer, useState } from "react";
import { CanvasComponent } from "@components/CanvasComponent.jsx";
import { initialState, reducer } from "../state/reducer.js";
import { useTranslation } from "react-i18next";
import { WebsiteComponent } from "@components/WebsiteComponent.jsx";
import { QuestionIcon } from "@components/icons/QuestionIcon.jsx";
import ReactGA from "react-ga4";

export const WrapperComponent = () => {
  const [startWorldExperience, setStartWorldExperience] = useState(false);
  const [startWebsiteExperience, setStartWebsiteExperience] = useState(false);
  const [displayInformation, setDisplayInformation] = useState(false);

  const [state, dispatch] = useReducer(reducer, initialState);

  const [t] = useTranslation();

  useEffect(() => {
    ReactGA.initialize("G-HZDR4BJYQ6");
    ReactGA.send("pageview");
  }, []);

  const handleClick = useCallback((event, actionName) => {
    event.preventDefault();
    event.stopPropagation();

    switch (actionName) {
      case "worldExperienceStart": {
        setStartWebsiteExperience(false);
        setStartWorldExperience(true);

        ReactGA.event({
          category: "chosen-experience",
          action: "world-experience",
          label: "World experience started",
        });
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
          ReactGA.event({
            category: "chosen-experience",
            action: "website-experience",
            label: "Website experience started",
          });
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
            className={"max-w-[14rem]"}
            href={"/"}
            title={"Logo"}
            aria-label={"Logo"}
          >
            <img src={"/imgs/logoWhite.svg"} alt={"João Saraiva"} />
          </a>
          <div
            className={
              "grid xs:space-y-1 sm:space-y-1 md:space-y-2 lg:space-y-3 text-center"
            }
          >
            <h3 className={"xs:text-md sm:text-lg md:text-2xl lg:text-3xl"}>
              {t("intro.title")}
            </h3>
            <div
              className={
                "items-center grid grid-rows-[0.5fr_0.75fr] space-y-1 self-center justify-center text-center"
              }
            >
              <div>
                <h3
                  className={
                    "xs:text-sm sm:text-md md:text-lg lg:text-xl mt-2 text-center font-thin text-gray-300"
                  }
                >
                  {t("intro.subTitle")}
                </h3>

                <div className="mt-6 grid sm:gap-y-2 align-center content-center md:grid-cols-2 lg:grid-cols-2  md:space-x-4 lg:space-x-6 justify-items-center items-center justify-center">
                  <button
                    title="A 3D environment where the user can navigate and interact with several objects. Requires some GPU usage and better viewed in larger screens."
                    onClick={(event) =>
                      handleClick(event, "worldExperienceStart")
                    }
                    aria-label={
                      "A 3D environment where the user can navigate and interact with several objects. Requires some GPU usage and better viewed in larger screens."
                    }
                    className="xs:text-xs sm:text-sm md:text-md lg:text-lg text-lg text-center justify-center self-center xs:px-2 sm:px-3 md:px-5 lg:px-8 py-2 text-white rounded-lg  hover:bg-[#066ffa] bg-[#004aad] transition duration-700 ease-in-out hover:scale-[1.05] shadow-2xl  font-medium "
                  >
                    {t("intro.world")}
                  </button>

                  <button
                    title="The web page consists in a standard responsive website."
                    onClick={(event) =>
                      handleClick(event, "websiteExperienceStart")
                    }
                    aria-label={
                      "The web page consists in a standard responsive website."
                    }
                    className="!mt-0 xs:text-xs sm:text-sm md:text-md lg:text-lg text-lg text-center justify-center self-center xs:px-2 sm:px-3 md:px-5 lg:px-8 py-2 text-white rounded-lg  hover:bg-[#066ffa] bg-[#004aad] transition duration-700 ease-in-out hover:scale-[1.05] shadow-2xl  font-medium "
                  >
                    {t("intro.webpage")}
                  </button>
                </div>
                <div
                  className={
                    "self-center justify-self-center grid text-center space-y-2 justify-items-center pt-4 max-w-sm text-gray-400 relative"
                  }
                  onClick={() => setDisplayInformation(!displayInformation)}
                >
                  <QuestionIcon />
                  {displayInformation && (
                    <aside
                      className={
                        "absolute z-1 top-12 bg-white text-black text-center backdrop-blur-sm rounded-md xs:p-2 sm:p-2 md:p-3 lg:p-4 font-thin sm:text-sm md:text-md  grid gap-y-2 items-center justify-center border-[1px] xs:p-2 sm:max-w-[15rem] md:max-w-[15rem] lg:max-w-[20rem] md:text-md"
                      }
                    >
                      <h4
                        className={
                          "xs:text-xs sm:text-sm md:text-md lg:text-lg font-bold"
                        }
                      >
                        {t("intro.information")}
                      </h4>
                      <p
                        className={
                          "xs:text-xs sm:text-sm md:text-md lg:text-md font-thin"
                        }
                      >
                        {t("intro.buttons_1")}
                      </p>
                      <p
                        className={
                          "xs:text-xs sm:text-sm md:text-md lg:text-md font-thin"
                        }
                      >
                        {t("intro.buttons_2")}
                      </p>
                    </aside>
                  )}
                </div>
              </div>
            </div>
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
