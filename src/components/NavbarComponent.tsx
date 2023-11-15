import { useState } from "react";
import { MoonIcon } from "./icons/MoonIcon.tsx";
import { SunIcon } from "./icons/SunIcon.tsx";
import { VolumeIcon } from "./icons/VolumeIcon.tsx";
import { TranslationIcon } from "./icons/TranslationIcon.tsx";

export const NavbarComponent = () => {
  const [isNightDayModeSet, setIsNightDayModeSet] = useState(false);

  const handleToggleNightDayMode = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.stopPropagation();
    event.preventDefault();
    setIsNightDayModeSet(!isNightDayModeSet);

    // document.dispatchEvent(
    //   new CustomEvent("togleNightDayMode", {
    //     detail: {
    //       isNightDayModeSet,
    //     },
    //   })
    // );
  };

  return (
    <nav className="text-white xs:text-xs sm:text-sm md:text-md lg:text-lg top-0 w-full h-16 flex justify-between px-20 gap-4 items-center border-b-2 border-b-[#0d6b71] bg-[#0d6b71]  z-20 fixed backdrop-filter backdrop-blur-lg">
      <a
        className=" font-normal text-center col-start-1 col-end-2  rounded-lg p-1"
        href="/"
      >
        João Saraiva
      </a>

      <div className=" flex gap-2 items-center align-middle col-start-6 col-span-3  rounded-lg p-1">
        {isNightDayModeSet && (
          <button
            onClick={handleToggleNightDayMode}
            className="hover:border-b-2"
          >
            <SunIcon />
          </button>
        )}

        {!isNightDayModeSet && (
          <button
            onClick={handleToggleNightDayMode}
            className="hover:border-b-2"
          >
            <MoonIcon />
          </button>
        )}

        <button className="hover:border-b-2 p-1">
          <VolumeIcon />
        </button>

        <button className="hover:border-b-2 p-1">
          <TranslationIcon />
        </button>
      </div>
    </nav>
  );
};
