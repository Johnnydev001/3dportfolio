import { githubUrl, linkedInUrl, twitterUrl } from "src/constants";
import { SunIcon } from "./icons/SunIcon";
import { MoonIcon } from "./icons/MoonIcon";
import { AudioIcon } from "./icons/audio-icon/AudioIcon";
import React, { useCallback, useState } from "react";
import { QuestionIcon } from "./icons/QuestionIcon";
import { InformationIcon } from "@components/icons/InformationIcon.jsx";
import { useTranslation } from "react-i18next";
import { LinkedInIcon } from "@components/icons/LinkedInIcon.jsx";
import { TwitterIcon } from "@components/icons/TwitterIcon.jsx";
import { GitHubIcon } from "@components/icons/GitHubIcon.jsx";
import { EmailIcon } from "@components/icons/EmailIcon.jsx";

export const FooterComponent = ({
  isNightToggleIconClick,
  isWebsite = false,
}) => {
  const [isAudioSet, setIsAudioSet] = useState(false);
  const [displayInformationDialog, setDisplayInformationDialog] =
    useState(false);
  const { t } = useTranslation();

  const handleClick = useCallback(
    (event, action) => {
      event.stopPropagation();
      event.preventDefault();

      switch (action) {
        case "toggleAudio":
          setIsAudioSet(!isAudioSet);
          break;

        case "toggleInformation": {
          document.dispatchEvent(new CustomEvent("toggleInformation"));
          break;
        }
      }
    },
    [isAudioSet, isNightToggleIconClick],
  );

  return isWebsite ? (
    <aside className="flex align-items-center  justify-evenly text-center mx-auto font-thin text-md pb-10 mb-0 items-center">
      <a
        className="text-white sm:max-w-[8rem] md:max-w-full lg:max-w-full items-center font-thin lg:text-lg md:text-md sm:text-sm xs:text-xs justify-self-center "
        href={linkedInUrl}
        title="Open LinkedIn"
      >
        <p>
          João Saraiva <strong>&copy;</strong> 2024 - All Rights Reserved.
        </p>
      </a>
      <div className="md:flex lg:flex sm:grid sm:grid-rows-2 sm:grid-cols-2 sm:gap-2 md:flex-row lg:flex-row  justify-center items-center gap-6">
        <a
          href={linkedInUrl}
          title={"Open LinkedIn"}
          onClick={(event) => handleClick(event, "toggleAudio")}
          aria-label={"Open LinkedIn"}
        >
          <LinkedInIcon height={"h-[2rem]"} width={"w-[2rem]"} />
        </a>
        <a
          href={twitterUrl}
          title={"Open Twitter"}
          aria-label={"Open Twitter"}
          onClick={(event) => handleClick(event, "toggleNightDayMode")}
        >
          <TwitterIcon height={"h-[2rem]"} width={"w-[2rem]"} />
        </a>

        <a
          href={githubUrl}
          title={"Open GitHub"}
          aria-label={"Open GitHub"}
          onClick={(event) => handleClick(event, "toggleNightDayMode")}
        >
          <GitHubIcon height={"h-[1.75rem]"} width={"w-[2rem]"} />
        </a>

        <a
          href={"mailto:j.pedroabrantessaraiva@gmail.com"}
          title={"Send E-mail"}
          aria-label={"send email"}
          onClick={(event) => handleClick(event, "toggleNightDayMode")}
        >
          <EmailIcon height={"h-[1.75rem]"} width={"w-[2rem]"} />
        </a>

        <button
          title={"More information"}
          aria-label={"click for more information"}
          onClick={() => setDisplayInformationDialog(!displayInformationDialog)}
        >
          {displayInformationDialog && (
            <aside
              className={
                " text-center backdrop-blur-md backdrop-brightness-150 fixed right-4 bottom-20 grid gap-y-4 items-center justify-center border-[1px] xs:p-1 sm:p-1 md:p-2 lg:p-2 rounded-md bg-white text-black max-w-[20rem]"
              }
            >
              <h3
                className={
                  "xs:text-xs sm:text-sm md:text-md lg:text-lg font-medium"
                }
              >
                {t("world.informationDialog.title")}
              </h3>

              <p
                className={
                  "xs:text-xs sm:text-sm md:text-md lg:text-md font-thin"
                }
              >
                {t("world.informationDialog.subTitle")}
              </p>

              <h4
                className={
                  "font-thin xs:text-xs sm:text-sm md:text-sm lg:text-sm text-[#066ffa] underline"
                }
              >
                {t("world.informationDialog.madeWith")}
              </h4>

              <button
                title="Close"
                onClick={(event) =>
                  setDisplayInformationDialog(!displayInformationDialog)
                }
                aria-label={"begin-experience-button-3d-world"}
                className=" xs:text-xs sm:text-sm md:text-md lg:text-md mx-auto text-center justify-center self-center xs:px-1 sm:px-2 md:px-3 lg:px-4 xs:py-1 sm:py-1 md:py-2 lg:py-2  text-white rounded-lg  hover:bg-[#066ffa] bg-[#004aad] transition duration-700 ease-in-out hover:scale-[1.05] hover:shadow-2xl  font-normal  "
              >
                {t("world.informationDialog.close")}
              </button>
            </aside>
          )}
          <QuestionIcon />
        </button>
      </div>
    </aside>
  ) : (
    <aside className="  grid grid-cols-4 align-items-center justify-evenly text-white w-full text-center mx-auto font-thin text-md mb-10 items-center rounded-full">
      <a
        className="text-white items-center font-thin lg:text-lg md:text-md sm:text-sm xs:text-xs xs:col-start-0 xs:col-span-2 sm:col-start-1 sm:col-span-1  md:col-start-3 md:col-span-1 lg:col-start-3 lg:col-span-1 xl:col-start-3 xl:col-span-1  justify-self-center "
        href={linkedInUrl}
        title="Open LinkedIn"
      >
        <p>
          João Saraiva <strong>&copy;</strong> 2024
        </p>
      </a>

      <div className="flex justify-self-end space-x-6 col-start-5 col-span-1">
        <button
          title={"Enable/disable sound"}
          onClick={(event) => handleClick(event, "toggleAudio")}
          aria-label={"enable/disable audio"}
        >
          <AudioIcon isAudioSet={isAudioSet} />
        </button>

        <button
          title={"More information"}
          aria-label={"click for more information"}
          onClick={() => setDisplayInformationDialog(!displayInformationDialog)}
        >
          {displayInformationDialog && (
            <aside
              className={
                " text-center backdrop-blur-md backdrop-brightness-150 fixed right-4 bottom-20 grid gap-y-4 items-center justify-center border-[1px] xs:p-1 sm:p-1 md:p-2 lg:p-2 rounded-md bg-white text-black max-w-[20rem]"
              }
            >
              <h3
                className={
                  "xs:text-xs sm:text-sm md:text-md lg:text-lg font-medium"
                }
              >
                {t("world.informationDialog.title")}
              </h3>

              <p
                className={
                  "xs:text-xs sm:text-sm md:text-md lg:text-md font-thin"
                }
              >
                {t("world.informationDialog.subTitle")}
              </p>

              <h4
                className={
                  "font-thin xs:text-xs sm:text-sm md:text-sm lg:text-sm text-[#066ffa] underline"
                }
              >
                {t("world.informationDialog.madeWith")}
              </h4>

              <button
                title="Close"
                onClick={(event) =>
                  setDisplayInformationDialog(!displayInformationDialog)
                }
                aria-label={"begin-experience-button-3d-world"}
                className=" xs:text-xs sm:text-sm md:text-md lg:text-md mx-auto text-center justify-center self-center xs:px-1 sm:px-2 md:px-3 lg:px-4 xs:py-1 sm:py-1 md:py-2 lg:py-2  text-white rounded-lg  hover:bg-[#066ffa] bg-[#004aad] transition duration-700 ease-in-out hover:scale-[1.05] hover:shadow-2xl  font-normal  "
              >
                {t("world.informationDialog.close")}
              </button>
            </aside>
          )}
          <QuestionIcon />
        </button>
      </div>
    </aside>
  );
};
