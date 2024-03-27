import { linkedInUrl } from "src/constants";
import { SunIcon } from "./icons/SunIcon";
import { MoonIcon } from "./icons/MoonIcon";
import { AudioIcon } from "./icons/audio-icon/AudioIcon";
import React, { useCallback, useState } from "react";
import { QuestionIcon } from "./icons/QuestionIcon";
import { InformationIcon } from "@components/icons/InformationIcon.jsx";
import { useTranslation } from "react-i18next";
import { Button, Footer, Popover } from "flowbite-react";

export const FooterComponent = ({
  isNightToggleIconClick,
  isWebsite = false,
}) => {
  const [isNightDayModeSet, setIsNightDayModeSet] = useState(false);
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

        case "toggleNightDayMode": {
          setIsNightDayModeSet(!isNightDayModeSet);

          document.dispatchEvent(new CustomEvent("toggleNightDayMode"));
          break;
        }

        case "toggleInformation": {
          document.dispatchEvent(new CustomEvent("toggleInformation"));
          break;
        }
      }
    },
    [isAudioSet, isNightToggleIconClick],
  );

  return isWebsite ? (
    <aside className="flex align-items-center justify-center text-center mx-auto font-thin text-md pb-10 mb-0 items-center">
      <a
        className="text-white items-center font-thin text-lg"
        href={linkedInUrl}
        title="Open LinkedIn"
      >
        <p>
          João Saraiva <strong>&copy;</strong> 2024 - All Rights Reserved.
        </p>
      </a>
    </aside>
  ) : (
    <aside className="  grid grid-cols-5 align-items-center justify-evenly text-white w-full text-center mx-auto font-thin text-md mb-10 items-center rounded-full">
      <a
        className="text-white items-center font-thin text-lg xs:col-start-0 xs:col-span-2 sm:col-start-1 sm:col-span-1  md:col-start-3 md:col-span-1 lg:col-start-3 lg:col-span-1 xl:col-start-3 xl:col-span-1  justify-self-center "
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
        {isNightDayModeSet ? (
          <button
            title={"Enable day mode"}
            aria-label={"enable day mode"}
            onClick={(event) => handleClick(event, "toggleNightDayMode")}
          >
            <SunIcon />
          </button>
        ) : (
          <button
            title={"Enable night mode"}
            aria-label={"enable night mode"}
            onClick={(event) => handleClick(event, "toggleNightDayMode")}
          >
            <MoonIcon />
          </button>
        )}

        <button
          title={"More information"}
          aria-label={"click for more information"}
          onClick={() => setDisplayInformationDialog(!displayInformationDialog)}
        >
          {displayInformationDialog && (
            <aside
              className={
                " text-center backdrop-blur-md backdrop-brightness-150 fixed right-4 bottom-20 grid gap-y-4 items-center justify-center border-[1px] p-4 rounded-md bg-white text-black max-w-[20rem]"
              }
            >
              <h3 className={" text-lg "}>
                {t("world.informationDialog.title")}
              </h3>

              <p className={"text-sm"}>
                {t("world.informationDialog.subTitle")}
              </p>

              <h4 className={"font-semibold text-sm text-[#066ffa]"}>
                {t("world.informationDialog.enjoy")}
              </h4>

              <button
                title="Close"
                onClick={(event) =>
                  setDisplayInformationDialog(!displayInformationDialog)
                }
                aria-label={"begin-experience-button-3d-world"}
                className={
                  "rounded-lg hover:opacity-100 hover:bg-[#004aad] bg-[#066ffa] px-4 py-1 animate-pulse hover:animate-none  border-[1px] border-black text-lg shadow-2xl mx-auto  text-white"
                }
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
