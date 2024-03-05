import React, { useState, useRef } from "react";
import { SunIcon } from "@components/icons/SunIcon.jsx";
import { MoonIcon } from "@components/icons/MoonIcon.jsx";
import { useTranslation } from "react-i18next";
import { InformationIcon } from "@components/icons/InformationIcon.jsx";

export const NavbarComponent = ({ isNightToggleIconClick }) => {
  const [nav, setNav] = useState(false);
  let logoRef = useRef();
  let itemsRef = useRef();

  const handleNav = () => {
    setNav(!nav);
  };
  const handleClick = (event, action) => {
    event.stopPropagation();
    event.preventDefault();

    switch (action) {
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

  const handleLanguageChange = (event) => {
    event.preventDefault();

    i18n.changeLanguage(event.target.value);
  };

  const [t, i18n] = useTranslation("common");

  return (
    <nav
      className="xs:max-w-[1240px] mx-auto text-white lg:text-lg xl:text-xl md:text-md sm:text-sm xs:text-xs font-normal top-0 w-full h-12 flex justify-between gap-4 items-center z-20 absolute backdrop-filter pt-14 px-20"
      id="navbar"
    >
      <h1
        ref={(el) => (logoRef = el)}
        className="w-full xs:text-xl sm:text-2xl md:text-3xl font-bold "
      >
        <a
          className="uppercase text-white lg:text-xl xl:text-xl md:text-md sm:text-sm xs:text-xs font-normal text-center col-start-1 col-end-2   p-1"
          href="/"
          title="Logo"
        >
          João Saraiva
        </a>
      </h1>

      <ul
        ref={(el) => (itemsRef = el)}
        className="hidden md:flex items-center text-lg gap-10  align-middle  rounded-full p-1 "
      >
        <li className=" cursor-pointer uppercase hover:border-b-2 hover:border-white hover:font-semibold font-normal ">
          <a
            title="About"
            onClick={(event) => handleClick(event, "toggleAboutClick")}
          >
            About
          </a>
        </li>
        <li className=" cursor-pointer uppercase hover:border-b-2 hover:border-white hover:font-semibold font-normal ">
          <a
            title="Experience"
            onClick={(event) => handleClick(event, "toggleExperienceClick")}
          >
            Experience
          </a>
        </li>

        {/* <li className="p-4 " onClick={handleLanguageChange}>
          <select
            onChange={handleLanguageChange}
            className="p-2  border-2 border-solid  text-white"
          >
            <option className="p-2" value="pt">
              PT
            </option>
            <option className="p-2 " value="en">
              EN
            </option>
          </select>
        </li> */}
      </ul>

      <div onClick={handleNav} className="block md:hidden cursor-pointer">
        {nav === false && (
          <img
            className="xs:w-[15px] xs:h-[15px] sm:w-[20px] sm:h-[20px] md:w-[30px] md:h-[30px]"
            alt="Menu"
          />
        )}
      </div>

      <ul
        className={
          nav
            ? "items-center fixed left-0 top-0 xs:w-[65%] sm:w-[50%] md:w-[40%] h-full border-r border-r-gray-900 bg-white ease-in-out duration-500 z-10 divide-y-2  divide-double "
            : "items-center ease-in-out duration-500 fixed left-[-100%]"
        }
      >
        <li className="w-full font-bold  m-4">
          <div className="flex items-center space-x-4 xs:space-x-2">
            <a
              title="About"
              onClick={(event) => handleClick(event, "toggleAboutClick")}
            >
              About
            </a>
            {nav && (
              <img
                onClick={handleNav}
                className="xs:w-[15px] xs:h-[15px] sm:w-[20px] sm:h-[20px] md:w-[20px] md:h-[20px] cursor-pointer"
                alt="Close"
              />
            )}
          </div>
        </li>

        <li className=" cursor-pointer uppercase hover:border-b-2 hover:border-white hover:font-semibold font-normal ">
          <a
            title="About"
            onClick={(event) => handleClick(event, "toggleAboutClick")}
          >
            About
          </a>
        </li>
        <li className=" cursor-pointer uppercase hover:border-b-2 hover:border-white hover:font-semibold font-normal ">
          <a
            title="Experience"
            onClick={(event) => handleClick(event, "toggleExperienceClick")}
          >
            Experience
          </a>
        </li>

        <li className="p-2 ">
          <select
            onChange={handleLanguageChange}
            className="p-2 border-2 border-solid "
          >
            <option className="p-2 " value="pt">
              PT
            </option>
            <option className="p-2  " value="en">
              EN
            </option>
          </select>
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

/*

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
    */
