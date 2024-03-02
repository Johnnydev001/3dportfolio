import React, { useState } from "react";
import { SunIcon } from "@components/icons/SunIcon.jsx";
import { MoonIcon } from "@components/icons/MoonIcon.jsx";

export const NavbarComponent = ({ isNightToggleIconClick }) => {
  const [isNightDayModeSet, setIsNightDayModeSet] = useState(false);

  const handleClick = (event, action) => {
    event.stopPropagation();
    event.preventDefault();

    switch (action) {
      case "toggleNightDayMode": {
        setIsNightDayModeSet(!isNightDayModeSet);

        document.dispatchEvent(new CustomEvent("toggleNightDayMode"));
        break;
      }
      case "toggleAboutClick": {
        document.dispatchEvent(new CustomEvent("toggleAboutClick"));
        break;
      }
      case "toggleExperienceClick": {
        document.dispatchEvent(new CustomEvent("toggleExperienceClick"));
        break;
      }
    }
  };

  return (
    <nav
      className={
        "xs:max-w-[1240px] mx-auto text-white lg:text-lg xl:text-xl md:text-md sm:text-sm xs:text-xs font-normal top-0 w-full h-12 flex justify-between gap-4 items-center z-20 absolute backdrop-filter pt-14 px-20"
      }
    >
      <a
        className="uppercase text-white lg:text-xl xl:text-xl md:text-md sm:text-sm xs:text-xs font-normal text-center col-start-1 col-end-2   p-1"
        href="/"
        title="Logo"
      >
        João Saraiva
      </a>

      <ul className="flex gap-10 items-center align-middle  rounded-full p-1 ">
        <li className="cursor-pointer uppercase hover:border-b-2 hover:border-white hover:font-semibold font-normal">
          <a
            title="About"
            onClick={(event) => handleClick(event, "toggleAboutClick")}
          >
            About
          </a>
        </li>

        <li className="cursor-pointer uppercase hover:border-b-2 hover:border-white hover:font-semibold font-normal">
          <a
            title="Experience"
            onClick={(event) => handleClick(event, "toggleExperienceClick")}
          >
            Experience
          </a>
        </li>

        <li className="flex gap-x-2 cursor-pointer">
          <a
            className=" hover:border-b-2 hover:border-white hover:font-semibold "
            title="English"
          >
            EN
          </a>

          <a
            className=" hover:border-b-2 hover:border-white hover:font-semibold"
            title="Portuguese"
          >
            PT
          </a>
        </li>

        {isNightToggleIconClick ? (
          <li>
            <button
              onClick={(event) => handleClick(event, "toggleNightDayMode")}
            >
              <SunIcon />
            </button>
          </li>
        ) : (
          <li>
            <button
              onClick={(event) => handleClick(event, "toggleNightDayMode")}
            >
              <MoonIcon />
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
};
