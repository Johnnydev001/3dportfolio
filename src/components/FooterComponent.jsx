import { email, githubUrl, linkedInUrl, twitterUrl } from "src/constants";
import React, { useCallback, useState } from "react";
import { QuestionIcon } from "./icons/QuestionIcon";
import { useTranslation } from "react-i18next";
import { MemoizedLinkedInIcon } from "@components/icons/LinkedInIcon.jsx";
import { MemoizedTwitterIcon } from "@components/icons/TwitterIcon.jsx";
import { MemoizedGitHubIcon } from "@components/icons/GitHubIcon.jsx";
import { MemoizedEmailIcon } from "@components/icons/EmailIcon.jsx";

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
    <div className="flex align-items-center  justify-evenly text-center mx-auto font-thin text-md pb-10 mb-0 items-center">
      <a
        className="text-white sm:max-w-[8rem] md:max-w-full lg:max-w-full items-center font-thin lg:text-lg md:text-md sm:text-sm xs:text-xs justify-self-center "
        href={linkedInUrl}
        title="Open LinkedIn"
        aria-label={"Open LinkedIn"}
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
          <MemoizedLinkedInIcon height={"h-[2rem]"} width={"w-[2rem]"} />
        </a>
        <a
          href={twitterUrl}
          title={"Open Twitter"}
          aria-label={"Open Twitter"}
          onClick={(event) => handleClick(event, "toggleNightDayMode")}
        >
          <MemoizedTwitterIcon height={"h-[2rem]"} width={"w-[2rem]"} />
        </a>

        <a
          href={githubUrl}
          title={"Open GitHub"}
          aria-label={"Open GitHub"}
          onClick={(event) => handleClick(event, "toggleNightDayMode")}
        >
          <MemoizedGitHubIcon height={"h-[1.75rem]"} width={"w-[2rem]"} />
        </a>

        <a
          href={`mailto:${email}`}
          title={"Send E-mail"}
          aria-label={"Send E-mail"}
          onClick={(event) => handleClick(event, "toggleNightDayMode")}
        >
          <MemoizedEmailIcon height={"h-[1.75rem]"} width={"w-[2rem]"} />
        </a>
      </div>
    </div>
  ) : (
    <aside className="  grid grid-cols-5 align-items-center justify-evenly text-white w-full text-center mx-auto font-thin text-md mb-10 items-center rounded-full">
      <a
        className="text-white items-center font-thin lg:text-lg md:text-md sm:text-sm xs:text-xs xs:col-start-0 xs:col-span-2 sm:col-start-1 sm:col-span-1  md:col-start-3 md:col-span-1 lg:col-start-3 lg:col-span-1 xl:col-start-3 xl:col-span-1  justify-self-center "
        href={linkedInUrl}
        title="Open LinkedIn"
        aria-label={"Open LinkedIn"}
      >
        <p>
          João Saraiva <strong>&copy;</strong> 2024
        </p>
      </a>

      <div className="flex justify-self-end space-x-6 col-start-5 col-span-1">
        <button
          title={"More information"}
          aria-label={"More information"}
          onClick={() => setDisplayInformationDialog(!displayInformationDialog)}
        >
          {displayInformationDialog && (
            <aside
              className={
                " text-center backdrop-blur-xl bg-white/50 fixed right-4 bottom-14 grid gap-y-4 items-center justify-center border-[1px] xs:p-1 sm:p-1 md:p-1 lg:p-1 rounded-md text-black sm:max-w-[10rem] md:max-w-[15rem] lg:max-w-[20rem] sm:text-sm md:text-md"
              }
            >
              <h3
                className={
                  "xs:text-xs sm:text-sm md:text-sm lg:text-md font-bold"
                }
              >
                {t("world.informationDialog.title")}
              </h3>

              <p
                className={
                  "xs:text-xs sm:text-sm md:text-md lg:text-md font-medium"
                }
              >
                {t("world.informationDialog.subTitle")}
              </p>

              <h4
                className={
                  "font-thin xs:text-xs sm:text-xs md:text-xs lg:text-sm text-blue-800"
                }
              >
                {t("world.informationDialog.madeWith")}
              </h4>
            </aside>
          )}
          <QuestionIcon />
        </button>
      </div>
    </aside>
  );
};
