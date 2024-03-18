import { linkedInUrl } from "src/constants";
import { SunIcon } from "./icons/SunIcon";
import { MoonIcon } from "./icons/MoonIcon";
import { AudioIcon } from "./icons/audio-icon/AudioIcon";
import React, { useCallback, useState } from "react";
import { QuestionIcon } from "./icons/QuestionIcon";
import { InformationIcon } from "@components/icons/InformationIcon.jsx";

export const FooterComponent = ({ isNightToggleIconClick }) => {
  const [isNightDayModeSet, setIsNightDayModeSet] = useState(false);
  const [isAudioSet, setIsAudioSet] = useState(false);
  const [displayInformationDialog, setDisplayInformationDialog] =
    useState(false);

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

  return (
    <aside className="relative grid grid-cols-5 align-items-center justify-evenly text-white w-full text-center mx-auto font-thin text-md mb-10 items-center rounded-full z-50">
      <a
        className="font-thin xs:col-start-1 xs:col-span-1 sm:col-start-3 sm:col-span-1  md:col-start-3 md:col-span-1 lg:col-start-3 lg:col-span-1 xl:col-start-3 xl:col-span-1  justify-self-center xs:text-xs sm:text-sm"
        href={linkedInUrl}
        title="Open LinkedIn"
      >
        <p>
          João Saraiva <strong>&copy;</strong> 2024{" "}
        </p>
      </a>

      <div className="flex justify-self-end space-x-4 col-start-5 col-span-1">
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
          className={"relative"}
          aria-label={"click for more information"}
          onClick={() => setDisplayInformationDialog(!displayInformationDialog)}
        >
          {displayInformationDialog && (
            <aside
              className={
                " text-center backdrop-blur-md backdrop-brightness-150 fixed right-4 bottom-20 grid gap-y-4 items-center justify-center border-[1px] p-4 rounded-md bg-white text-black max-w-[20rem]"
              }
            >
              <h3 className={"font-semibold text-lg "}>Information:</h3>

              <p className={"font-thin text-sm"}>
                In this 3D world, feel free to explore, interact with the
                objects and know more about my career as a software developer.
              </p>

              <p className={" text-sm grid space-y-4"}>
                <span> Actions available: </span>
                <strong className={"font-bold"}>
                  Rotation, zoom in / zoom out, clicking on the interactive
                  elements (laptop, tooltips, icons, buttons) and navigate the
                  website displayed in the laptop screen{" "}
                </strong>
              </p>

              <h4 className={"font-semibold text-sm text-blue-700"}>
                Enjoy and feel free to contact me.
              </h4>

              <button
                title="Close"
                onClick={(event) =>
                  setDisplayInformationDialog(!displayInformationDialog)
                }
                aria-label={"begin-experience-button-3d-world"}
                className={
                  "rounded-lg hover:opacity-100 px-4 py-1 animate-pulse hover:animate-none  border-[1px] border-black text-lg shadow-2xl mx-auto bg-blue-800 text-white"
                }
              >
                Close
              </button>
            </aside>
          )}
          <QuestionIcon />
        </button>
      </div>
    </aside>
  );
};
