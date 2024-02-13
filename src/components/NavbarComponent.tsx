import { MoonIcon } from "./icons/MoonIcon.tsx";
import { SunIcon } from "./icons/SunIcon.tsx";
import { VolumeIcon } from "./icons/VolumeIcon.tsx";
import { PlayIcon } from "./icons/PlayIcon.tsx";
import logo from "../../public/imgs/logo.png";

import { useState } from "react";
import { HamburgerIcon } from "./icons/HamburgerIcon.tsx";
import { Test } from "./icons/test.jsx";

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
      className={`
         "text-white xs:text-xs sm:text-sm md:text-md lg:text-lg top-0 w-full h-12 flex justify-between   gap-4 items-center  bg-[${
           isNightDayModeSet ? "#007381" : "#00ADC2"
         }]  z-20 fixed backdrop-filter pt-10 px-16 `}
    >
      <a
        className="text-white lg:text-xl xl:text-xl md:text-md sm:text-sm font-normal text-center col-start-1 col-end-2  rounded-lg p-1"
        href="/"
        title="Logo"
      >
        <Test />
      </a>

      <div className="flex gap-6 items-center align-middle col-start-6 col-span-3 rounded-full p-1 hover:bg-gray-800">
        <HamburgerIcon />
        {/* {isNightDayModeSet ? (
          <button onClick={handleToggleNightDayMode}>
            <SunIcon />
          </button>
        ) : (
          <button onClick={handleToggleNightDayMode}>
            <MoonIcon />
          </button>
        )} */}
      </div>
    </nav>
  );
};
