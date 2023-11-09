import { useState } from "react";
import { MoonIcon } from "./icons/MoonIcon.tsx";
import { SunIcon } from "./icons/SunIcon.tsx";
import { VolumeIcon } from "./icons/VolumeIcon.tsx";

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
    <nav className="xs:text-xs sm:text-sm md:text-md lg:text-lg top-0 w-full h-16 flex justify-between px-20 gap-4 items-center text-white z-10 fixed">
      <a className=" font-normal text-center col-start-1 col-end-2" href="/">
        João Saraiva
      </a>

      <div className=" flex gap-2 items-center align-middle col-start-6 col-span-3">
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

        <li className="text-center flex justify-center divide-x-2 ">
          <span className="px-2  hover:border-b-2 hover:font-semibold cursor-pointer xs:text-xs sm:text-sm md:text-md lg:text-lg text-center justify-self-center">
            EN
          </span>
          <span className="px-2 hover:border-b-2  hover:font-semibold cursor-pointer xs:text-xs sm:text-sm md:text-md lg:text-lg text-center justify-self-center">
            PT
          </span>
        </li>
      </div>
    </nav>
  );
};
