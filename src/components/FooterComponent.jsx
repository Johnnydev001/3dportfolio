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
    <footer className="grid grid-cols-5 align-items-center justify-evenly text-white w-full text-center mx-auto font-thin text-md mb-8 items-center rounded-full">
      <a
        className="col-start-3 col-span-1 justify-self-center"
        href={linkedInUrl}
        title="LinkedIn"
      >
        <p>João Saraiva &copy; 2024 </p>
      </a>

      <div className="flex justify-self-end space-x-4 col-start-5 col-span-1">
        <button
          onClick={(event) => handleClick(event, "toggleAudio")}
          aria-label={"enable/disable audio"}
        >
          <AudioIcon isAudioSet={isAudioSet} />
        </button>
        {isNightToggleIconClick ? (
          <button
            onClick={(event) => handleClick(event, "toggleNightDayMode")}
            aria-label={"enable day mode"}
          >
            <SunIcon />
          </button>
        ) : (
          <button
            onClick={(event) => handleClick(event, "toggleNightDayMode")}
            aria-label={"enable night mode"}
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
