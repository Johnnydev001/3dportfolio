import { linkedInUrl } from "src/constants";
import { SunIcon } from "./icons/SunIcon";
import { MoonIcon } from "./icons/MoonIcon";
import { AudioIcon } from "./icons/audio-icon/AudioIcon";
import { useState } from "react";
import { QuestionIcon } from "./icons/QuestionIcon";

export const FooterComponent = ({ isNightToggleIconClick }) => {
  const [isNightDayModeSet, setIsNightDayModeSet] = useState(false);
  const [isAudioSet, setIsAudioSet] = useState(false);

  const handleClick = (event, action) => {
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
    }
  };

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
        <button onClick={(event) => handleClick(event, "toggleAudio")}>
          <AudioIcon isAudioSet={isAudioSet} />
        </button>
        {isNightToggleIconClick ? (
          <button onClick={(event) => handleClick(event, "toggleNightDayMode")}>
            <SunIcon />
          </button>
        ) : (
          <button onClick={(event) => handleClick(event, "toggleNightDayMode")}>
            <MoonIcon />
          </button>
        )}

        <button className="rounded-full  hover:stroke-[1.25] hover:animate-spin hover:scale-110 p-[1px]">
          <QuestionIcon />
        </button>
      </div>
    </footer>
  );
};
