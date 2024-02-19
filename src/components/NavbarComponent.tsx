import { MoonIcon } from "./icons/MoonIcon.tsx";
import { SunIcon } from "./icons/SunIcon.tsx";
import { VolumeIcon } from "./icons/VolumeIcon.tsx";
import { PlayIcon } from "./icons/PlayIcon.tsx";
import logo from "../../public/imgs/logo.png";

import { useState } from "react";
import { HamburgerIcon } from "./icons/HamburgerIcon.tsx";
import { Logo } from "./icons/Logo.jsx";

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
         "text-white lg:text-lg xl:text-xl md:text-md sm:text-sm xs:text-xs font-normal top-0 w-full h-12 flex justify-between   gap-4 items-center  bg-[${
           isNightDayModeSet ? "#007381" : "#00ADC2"
         }]  z-20 fixed backdrop-filter pt-10 px-16 `}
    >
      <a
        className="uppercase text-white lg:text-xl xl:text-xl md:text-md sm:text-sm xs:text-xs font-normal text-center col-start-1 col-end-2   p-1"
        href="/"
        title="Logo"
      >
        João Saraiva
      </a>

      <div className="flex gap-10 items-center align-middle  rounded-full p-1 ">
        <a
          className=" uppercase hover:border-b-2 hover:border-white hover:font-semibold font-normal"
          href="/about"
          title="About"
        >
          About
        </a>

        <a
          className=" uppercase hover:border-b-2 hover:border-white hover:font-semibold font-normal"
          href="/experience"
          title="Experience"
        >
          Experience
        </a>

        <span className="flex gap-x-2 ">
          <a
            className=" hover:border-b-2 hover:border-white hover:font-semibold "
            title="Experience"
          >
            EN
          </a>

          <a
            className=" hover:border-b-2 hover:border-white hover:font-semibold"
            title="Experience"
          >
            PT
          </a>
        </span>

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
