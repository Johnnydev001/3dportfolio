import { useState, useRef, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { MemoizedHamburgerIcon } from "@components/icons/HamburgerIcon.jsx";
import { MemoizedSunIcon } from "@components/icons/SunIcon.jsx";
import { MemoizedMoonIcon } from "@components/icons/MoonIcon.jsx";
import { Link } from "react-scroll";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MemoizedCrossIcon } from "@components/icons/CrossIcon.jsx";
import ReactGA from "react-ga4";
import { email } from "../constants.js";

export const NavbarComponent = ({
  isNightModeToggled = false,
  isWebsite = true,
}) => {
  const [isSidebar, setIsSidebar] = useState(false);
  let logoRef = useRef();
  let itemsRef = useRef();

  const [t, i18n] = useTranslation();

  const [selectedLanguage, setSelectedLanguage] = useState(
    window.localStorage.getItem("i18n") || "en",
  );

  useGSAP(() => {
    gsap.from(logoRef, {
      opacity: 0,
      y: "-10%",
      delay: 0.5,
    });
    gsap.from(itemsRef, {
      opacity: 0,
      y: "-10%",
      delay: 0.5,
    });
  }, []);

  const handleNav = useCallback(() => {
    setIsSidebar(!isSidebar);
  }, [isSidebar]);

  const handleClick = (event, action) => {
    event.stopPropagation();
    event.preventDefault();

    switch (action) {
      case "toggleAboutClick": {
        document.dispatchEvent(new CustomEvent("toggleAboutClick"));
        ReactGA.event({
          category: "about-click",
          action: "about-button-click",
          label: "Clicked the About button",
        });
        break;
      }
      case "toggleExperienceClick": {
        document.dispatchEvent(new CustomEvent("toggleExperienceClick"));
        ReactGA.event({
          category: "experience-click",
          action: "experience-button-click",
          label: "Clicked the Experience button",
        });
        break;
      }

      case "toggleProjectsClick": {
        document.dispatchEvent(new CustomEvent("toggleProjectsClick"));
        ReactGA.event({
          category: "projects-click",
          action: "projects-button-click",
          label: "Clicked the Projects button",
        });
        break;
      }

      case "toggleNightMode": {
        document.dispatchEvent(new CustomEvent("toggleNightMode"));
        ReactGA.event({
          category: "night-mode-click",
          action: "night-mode-button-click",
          label: "Clicked the Night mode button",
        });
        break;
      }

      case "toggleDayMode": {
        document.dispatchEvent(new CustomEvent("toggleDayMode"));
        ReactGA.event({
          category: "day-mode-click",
          action: "day-mode-button-click",
          label: "Clicked the Day mode button",
        });
        break;
      }
    }
    if (isSidebar) {
      handleNav();
    }
  };

  const handleLanguageChange = async (event) => {
    event.preventDefault();

    setSelectedLanguage(event.target.value);
    window.localStorage.setItem("i18n", event.target.value);

    await i18n.changeLanguage(event.target.value);

    ReactGA.event({
      category: "language-click",
      action: "language-button-click",
      label: "Clicked the Language button",
    });
  };

  useEffect(() => {
    if (window.localStorage.getItem("i18n")) {
      i18n.changeLanguage(window.localStorage.getItem("i18n"));
    }
  }, [window.localStorage.getItem("i18n")]);

  return (
    <nav
      role={"navigation"}
      className="xs:max-w-[1240px] mx-0 px-10 text-white lg:text-lg xl:text-xl md:text-md sm:text-sm xs:text-xs font-normal flex items-center justify-between z-50 w-full "
      id="navbar"
    >
      <a
        ref={(el) => (logoRef = el)}
        className=""
        href="/"
        title="Logo"
        aria-label={"Logo"}
      >
        <img
          loading={"lazy"}
          className={"w-[6rem] rounded-full"}
          src={"/imgs/logoWhite.svg"}
          alt={"João Saraiva"}
        />
      </a>

      <ul
        role={"navigation"}
        ref={(el) => (itemsRef = el)}
        className="hidden md:flex items-center text-sm sm:text-md gap-10  align-middle  rounded-full p-1 "
      >
        {isWebsite && (
          <>
            <li
              key={"about"}
              className=" uppercase hover:border-b-2 hover:border-[#ffbd59] font-normal "
            >
              <Link
                className="p-1"
                to={"about"}
                title={t("navbar.about")}
                activeClass="active"
                onClick={(event) => handleClick(event, "toggleAboutClick")}
              >
                {t("navbar.about")}
              </Link>
            </li>
            <li className="  uppercase hover:border-b-2 hover:border-[#ffbd59]  font-normal ">
              <Link
                className="p-1"
                to={"experience"}
                title={t("navbar.experience")}
                activeClass="active"
                onClick={(event) => handleClick(event, "toggleExperienceClick")}
              >
                {t("navbar.experience")}
              </Link>
            </li>
            <li className="  uppercase hover:border-b-2 hover:border-[#ffbd59]  font-normal ">
              <Link
                className="p-1"
                to={"projects"}
                title={t("navbar.projects")}
                activeClass="active"
                onClick={(event) => handleClick(event, "toggleProjectsClick")}
              >
                {t("navbar.projects")}
              </Link>
            </li>

            <li
              key={"expertise-website"}
              className=" uppercase hover:border-b-2 hover:border-[#ffbd59]  font-normal "
            >
              <Link
                to={"expertise"}
                title={t("navbar.expertise")}
                activeClass="active"
                onClick={(event) => handleClick(event, "toggleExpertiseClick")}
              >
                {t("navbar.expertise")}
              </Link>
            </li>
          </>
        )}

        <li
          key={"contact"}
          className={`uppercase hover:border-b-2 hover:border-[#ffbd59]  font-normal `}
        >
          <a
            title="Send E-mail"
            aria-label={"Send E-mail"}
            href={`mailto:${email}`}
          >
            {t("navbar.contact")}
          </a>
        </li>

        <li
          key={"languageSelectorListItem"}
          className={`uppercase font-normal text-center`}
        >
          <select
            value={selectedLanguage}
            title={"language"}
            onChange={handleLanguageChange}
            aria-label={"language-picker"}
            className="p-2 bg-transparent  border-y-0 border-x-0 hover:border-b-2 hover:border-b-[#ffbd59] focus:border-[#ffbd59]"
          >
            <option className="p-2 bg-slate-900 " value="en">
              {t("navbar.english")}
            </option>
            <option className="p-2 bg-slate-900 " value="pt">
              {t("navbar.portuguese")}
            </option>
          </select>
        </li>

        {!isWebsite && (
          <li
            key={"nightModeToggle"}
            className={
              "flex space-x-4 items-center justify-center leading-[1px]"
            }
          >
            <div>
              {isNightModeToggled ? (
                <button
                  title={"Enable day mode"}
                  aria-label={"Enable day mode"}
                  onClick={(event) => handleClick(event, "toggleDayMode")}
                >
                  <MemoizedSunIcon />
                </button>
              ) : (
                <button
                  title={"Enable night mode"}
                  aria-label={"Enable night mode"}
                  onClick={(event) => handleClick(event, "toggleNightMode")}
                >
                  <MemoizedMoonIcon />
                </button>
              )}
            </div>
          </li>
        )}
      </ul>

      <div onClick={handleNav} className="block md:hidden ">
        {isSidebar === false && <MemoizedHamburgerIcon />}
      </div>

      <ul
        role={"navigation"}
        className={
          isSidebar
            ? `pt-20 h-screen text-white backdrop-blur-3xl bg-slate-900 items-center fixed left-0 top-0 w-full border-r border-r-gray-900 ease-in-out duration-500 z-10 flex flex-col space-y-20  text-center justify-center justify-items-center`
            : "h-screen z-10  backdrop-blur-3xl bg-slate-900 grid  text-center justify-center justify-items-center top-0 w-full  items-center ease-in-out duration-500 fixed left-[-100%] "
        }
      >
        <li key={"menu"} className="flex justify-items-center justify-center">
          {isSidebar && (
            <button
              className={"stroke-white"}
              title={"Menu"}
              onClick={handleNav}
              aria-label={"Menu"}
            >
              <MemoizedCrossIcon />
            </button>
          )}
        </li>

        {isWebsite && (
          <>
            <li
              key={"about-website"}
              className=" uppercase hover:border-b-2 hover:border-[#ffbd59] font-normal text-center sm:text-md md:text-lg lg:text-xl"
            >
              <Link
                to={"about"}
                title={t("navbar.about")}
                activeClass="active"
                onClick={(event) => handleClick(event, "toggleAboutClick")}
              >
                {t("navbar.about")}
              </Link>
            </li>
            <li
              key={"experience-website"}
              className=" uppercase hover:border-b-2 hover:border-[#ffbd59]  font-normal text-center sm:text-md md:text-lg lg:text-xl"
            >
              <Link
                to={"experience"}
                title={t("navbar.experience")}
                activeClass="active"
                onClick={(event) => handleClick(event, "toggleExperienceClick")}
              >
                {t("navbar.experience")}
              </Link>
            </li>
            <li
              key={"projects-website"}
              className=" uppercase hover:border-b-2 hover:border-[#ffbd59]  font-normal text-center sm:text-md md:text-lg lg:text-xl"
            >
              <Link
                to={"projects"}
                title={t("navbar.projects")}
                activeClass="active"
                onClick={(event) => handleClick(event, "toggleProjectsClick")}
              >
                {t("navbar.projects")}
              </Link>
            </li>
            <li
              key={"expertise-website"}
              className=" uppercase hover:border-b-2 hover:border-[#ffbd59]  font-normal text-center sm:text-md md:text-lg lg:text-xl"
            >
              <Link
                to={"expertise"}
                title={t("navbar.expertise")}
                activeClass="active"
                onClick={(event) => handleClick(event, "toggleExpertiseClick")}
              >
                {t("navbar.expertise")}
              </Link>
            </li>
          </>
        )}

        <li
          key={"contact-website"}
          className={`uppercase hover:border-b-2 hover:border-[#ffbd59]  font-normal text-center sm:text-md md:text-lg lg:text-xl`}
        >
          <a
            title="Send E-mail"
            aria-label={"Send E-mail"}
            href={`mailto:${email}`}
          >
            {t("navbar.contact")}
          </a>
        </li>
        <li
          key={"languageSelectorListItem"}
          className={` uppercase font-normal text-center`}
        >
          <select
            title={"language"}
            onChange={handleLanguageChange}
            className="p-2 bg-transparent border-y-0 border-x-0 hover:border-b-2 hover:border-b-[#ffbd59] focus:border-[#ffbd59]"
            aria-label={"language-picker"}
          >
            <option className="p-2 bg-slate-900  " value="en">
              {t("navbar.english")}
            </option>
            <option className="p-2 bg-slate-900   " value="pt">
              {t("navbar.portuguese")}
            </option>
          </select>
        </li>

        <li
          key={"nightModeToggle"}
          className={"flex space-x-4 items-center justify-center leading-[1px]"}
        >
          {!isWebsite && (
            <div>
              {isNightModeToggled ? (
                <button
                  title={"Enable day mode"}
                  aria-label={"Enable day mode"}
                  onClick={(event) => handleClick(event, "toggleDayMode")}
                >
                  <MemoizedSunIcon color={"stroke-white"} />
                </button>
              ) : (
                <button
                  title={"Enable night mode"}
                  aria-label={"Enable night mode"}
                  onClick={(event) => handleClick(event, "toggleNightMode")}
                >
                  <MemoizedMoonIcon color={"stroke-white"} />
                </button>
              )}
            </div>
          )}
        </li>

        <li
          key={"contact"}
          className=" uppercase hover:border-b-2 hover:border-[#ffbd59] font-normal text-center sm:text-md md:text-lg lg:text-xl"
        >
          <a
            title="Send E-mail"
            aria-label={"Send E-mail"}
            href={`mailto:${email}`}
          ></a>
        </li>
      </ul>
    </nav>
  );
};
