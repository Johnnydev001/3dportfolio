import { linkedInUrl } from "src/constants";
import { SunIcon } from "./icons/SunIcon";
import { MoonIcon } from "./icons/MoonIcon";
import { AudioIcon } from "./icons/audio-icon/AudioIcon";
import { useCallback, useState } from "react";
import { QuestionIcon } from "./icons/QuestionIcon";

export const FooterComponent = ({ isNightToggleIconClick }) => {
  const [isNightDayModeSet, setIsNightDayModeSet] = useState(false);
  const [isAudioSet, setIsAudioSet] = useState(false);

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
    <footer className="grid grid-cols-5 align-items-center justify-evenly text-white w-full text-center mx-auto font-thin text-md mb-10 items-center rounded-full z-50">
      <a
        className="font-thin xs:col-start-1 xs:col-span-1 sm:col-start-3 sm:col-span-1  md:col-start-3 md:col-span-1 lg:col-start-3 lg:col-span-1 xl:col-start-3 xl:col-span-1  justify-self-center xs:text-xs sm:text-sm"
        href={linkedInUrl}
        title="LinkedIn"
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
          aria-label={"click for more information"}
          onClick={(event) => handleClick(event, "toggleInformation")}
        >
          <QuestionIcon />
        </button>
      </div>
    </footer>
  );
};
