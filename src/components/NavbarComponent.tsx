import { MoonIcon } from "./icons/MoonIcon.tsx";
import { SunIcon } from "./icons/SunIcon.tsx";
import { VolumeIcon } from "./icons/VolumeIcon.tsx";
import { TranslationIcon } from "./icons/TranslationIcon.tsx";
import { useState } from "react";

export const NavbarComponent = (props: { isNightToggleIconClick: boolean }) => {
  const { isNightToggleIconClick = false } = props;
  const [isNightDayModeSet, setIsNightDayModeSet] = useState(false);

  const handleToggleNightDayMode = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.stopPropagation();
    event.preventDefault();

    setIsNightDayModeSet(!isNightDayModeSet);

    document.dispatchEvent(
      new CustomEvent("toggleNightDayMode", {
        detail: {
          isNightDayModeSet,
        },
      })
    );
  };

  return (
    <nav
      className={`${
        isNightDayModeSet ? "text-white" : "text-black"
      } xs:text-xs sm:text-sm md:text-md lg:text-lg top-0 w-full h-16 flex justify-around  gap-4 items-center  bg-[${
        isNightDayModeSet ? "#007381" : "#00ADC2"
      }]  z-20 fixed backdrop-filter backdrop-blur-lg`}
    >
      <a
        className="text-2xl font-normal text-center col-start-1 col-end-2  rounded-lg p-1"
        href="/"
      >
        João Saraiva
      </a>

      <div className=" flex gap-6 items-center align-middle col-start-6 col-span-3  rounded-lg p-1">
        <button>
          <VolumeIcon color={isNightDayModeSet ? "#fffff" : "#d1d5db"} />
        </button>

        <button>
          <TranslationIcon color={isNightDayModeSet ? "#d1d5db" : "#ffffff"} />
        </button>
        {isNightDayModeSet && (
          <button onClick={handleToggleNightDayMode}>
            <SunIcon color={isNightDayModeSet ? "#d1d5db" : "#ffffff"} />
          </button>
        )}

        {!isNightDayModeSet && (
          <button onClick={handleToggleNightDayMode}>
            <MoonIcon color={isNightDayModeSet ? "#ffffff" : "#d1d5db"} />
          </button>
        )}
      </div>
    </nav>
  );
};
