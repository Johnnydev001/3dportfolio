import React, { useState, useRef, useEffect, useReducer } from "react";
import { useTranslation } from "react-i18next";
import { HamburgerIcon } from "@components/icons/HamburgerIcon.jsx";
import { DownloadIcon } from "@components/icons/DownloadIcon.jsx";
import cvFile from "/files/cv.pdf";
import { SunIcon } from "@components/icons/SunIcon.jsx";
import { MoonIcon } from "@components/icons/MoonIcon.jsx";

export const NavbarComponent = ({
  isNightModeToggled = false,
  isWebsite = false,
}) => {
  const [nav, setNav] = useState(false);

  const [displayMoonIcon, setDisplayMoonIcon] = useState(false);

  let logoRef = useRef();
  let itemsRef = useRef();

  const [t, i18n] = useTranslation();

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

      case "toggleNightMode": {
        document.dispatchEvent(new CustomEvent("toggleNightMode"));
        break;
      }

      case "toggleDayMode": {
        document.dispatchEvent(new CustomEvent("toggleDayMode"));
        break;
      }
    }
  };

  const handleLanguageChange = async (event) => {
    event.preventDefault();

    window.localStorage.setItem("i18n", event.target.value);

    await i18n.changeLanguage(event.target.value);
  };

  useEffect(() => {
    if (window.localStorage.getItem("i18n")) {
      i18n.changeLanguage(window.localStorage.getItem("i18n"));
    }
  }, [window.localStorage.getItem("i18n")]);

  return (
    <nav
      className="xs:max-w-[1240px] mx-auto text-white lg:text-lg xl:text-xl md:text-md sm:text-sm xs:text-xs font-normal top-0 w-full h-12 flex justify-between gap-4 items-center z-50 absolute backdrop-filter pt-14 px-20"
      id="navbar"
    >
      <a ref={(el) => (logoRef = el)} className="p-1" href="/" title="Logo">
        <img
          loading={"lazy"}
          className={"w-36 rounded-full"}
          src={"/imgs/logoWhite.svg"}
          alt={"João Saraiva"}
        />
      </a>

      <ul
        ref={(el) => (itemsRef = el)}
        className="hidden md:flex items-center text-lg gap-10  align-middle  rounded-full p-1 "
      >
        <li className=" uppercase hover:border-b-2 hover:border-[#ffbd59] font-normal ">
          <a
            title="About"
            onClick={(event) => handleClick(event, "toggleAboutClick")}
          >
            {t("navbar.about")}
          </a>
        </li>
        <li className="  uppercase hover:border-b-2 hover:border-[#ffbd59]  font-normal ">
          <a
            title="Experience"
            onClick={(event) => handleClick(event, "toggleExperienceClick")}
          >
            {t("navbar.experience")}
          </a>
        </li>

        <li className=" uppercase font-normal text-center">
          <select
            title={"language"}
            onChange={handleLanguageChange}
            aria-label={"language-picker"}
            className="p-2 bg-transparent  border-y-0 border-x-0 hover:border-b-2 hover:border-b-[#ffbd59] focus:border-[#ffbd59]"
          >
            <option className="p-2  " value="en">
              {t("navbar.english")}
            </option>
            <option className="p-2 " value="pt">
              {t("navbar.portuguese")}
            </option>
          </select>
        </li>

        <li
          className={"flex space-x-4 items-center justify-center leading-[1px]"}
        >
          <div>
            {isNightModeToggled ? (
              <button
                title={"Enable day mode"}
                aria-label={"enable day mode"}
                onClick={(event) => handleClick(event, "toggleDayMode")}
              >
                <SunIcon />
              </button>
            ) : (
              <button
                title={"Enable night mode"}
                aria-label={"enable night mode"}
                onClick={(event) => handleClick(event, "toggleNightMode")}
              >
                <MoonIcon />
              </button>
            )}
          </div>
          <a
            title="Download CV PDF"
            href={cvFile}
            download={"Joao-Saraiva-CV.pdf"}
          >
            <DownloadIcon color={"white"} />
          </a>
        </li>
      </ul>

      <div onClick={handleNav} className="block md:hidden ">
        {nav === false && <HamburgerIcon />}
      </div>

      <ul
        className={
          nav
            ? "text-black items-center fixed left-0 top-0  xs:w-[12%] sm:w-[14%] md:w-[14%] h-full border-r border-r-gray-900 bg-white ease-in-out duration-500 z-10 grid grid-rows-[0.15fr_0.2fr_0.2fr_0.2fr_0.1fr] text-center justify-center justify-items-center"
            : "items-center ease-in-out duration-500 fixed left-[-100%] "
        }
      >
        <li className="flex justify-items-center justify-center">
          {nav && (
            <button
              title={"Menu"}
              onClick={handleNav}
              className="text-black stroke-black"
              aria-label={"menu-icon"}
            >
              <HamburgerIcon strokeColor={"black"} />
            </button>
          )}
        </li>

        <li className="-rotate-90 uppercase hover:border-b-2 hover:border-[#ffbd59] font-normal text-center">
          <a
            aria-label={"about-icon"}
            title="About"
            onClick={(event) => handleClick(event, "toggleAboutClick")}
          >
            {t("navbar.about")}
          </a>
        </li>
        <li className="-rotate-90 uppercase hover:border-b-2 hover:border-[#ffbd59]  font-normal text-center">
          <a
            aria-label={"experience-icon"}
            title="Experience"
            onClick={(event) => handleClick(event, "toggleExperienceClick")}
          >
            {t("navbar.experience")}
          </a>
        </li>

        <li className="-rotate-90 uppercase  font-normal text-center">
          <select
            title={"language"}
            onChange={handleLanguageChange}
            className="p-2 bg-transparent  border-y-0 border-x-0 hover:border-b-2 hover:border-b-[#ffbd59] focus:border-[#ffbd59]"
            aria-label={"language-picker"}
          >
            <option className="p-2  " value="en">
              {t("navbar.english")}
            </option>
            <option className="p-2 " value="pt">
              {t("navbar.portuguese")}
            </option>
          </select>
        </li>

        <li
          className={
            "flex space-x-4 items-center justify-center leading-[1px] -rotate-90"
          }
        >
          <div>
            {isNightModeToggled ? (
              <button
                title={"Enable day mode"}
                aria-label={"enable day mode"}
                onClick={(event) => handleClick(event, "toggleDayMode")}
              >
                <SunIcon color={"stroke-black"} />
              </button>
            ) : (
              <button
                title={"Enable night mode"}
                aria-label={"enable night mode"}
                onClick={(event) => handleClick(event, "toggleNightMode")}
              >
                <MoonIcon color={"stroke-black"} />
              </button>
            )}
          </div>

          <a
            aria-label={"download-icon"}
            title="Download CV PDF"
            href={cvFile}
            download={"Joao-Saraiva-CV.pdf"}
          >
            <DownloadIcon />
          </a>
        </li>
      </ul>
    </nav>
  );
};
