import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { MemoizedHamburgerIcon } from "@components/icons/HamburgerIcon.jsx";
import { MemoiredDownloadIcon } from "@components/icons/DownloadIcon.jsx";
import cvFile from "/files/cv.pdf";
import { MemoizedSunIcon } from "@components/icons/SunIcon.jsx";
import { MemoizedMoonIcon } from "@components/icons/MoonIcon.jsx";
import { Link } from "react-scroll";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MemoizedCrossIcon } from "@components/icons/CrossIcon.jsx";
import ReactGA from "react-ga4";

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

  const handleNav = () => {
    setIsSidebar(!isSidebar);
  };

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
      className="xs:max-w-[1240px] mx-auto text-white lg:text-lg xl:text-xl md:text-md sm:text-sm xs:text-xs font-normal top-0 w-full h-12 flex justify-between gap-4 items-center z-50 absolute backdrop-filter pt-14 px-20"
      id="navbar"
    >
      <a
        ref={(el) => (logoRef = el)}
        className="p-1"
        href="/"
        title="Logo"
        aria-label={"Logo"}
      >
        <img
          loading={"lazy"}
          className={"w-44 rounded-full"}
          src={"/imgs/logoWhite.svg"}
          alt={"João Saraiva"}
        />
      </a>

      <ul
        ref={(el) => (itemsRef = el)}
        className="hidden md:flex items-center sm:text-sm md:text-md lg:text-lg gap-10  align-middle  rounded-full p-1 "
      >
        {isWebsite && (
          <>
            <li className=" uppercase hover:border-b-2 hover:border-[#ffbd59] font-normal ">
              <Link
                className="p-1"
                to={"about"}
                title="About"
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
                title="Experience"
                activeClass="active"
                onClick={(event) => handleClick(event, "toggleExperienceClick")}
              >
                {t("navbar.experience")}
              </Link>
            </li>
          </>
        )}
        <li
          className={`uppercase font-normal text-center ${!isWebsite ? "text-lg" : ""}`}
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

        <li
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
          )}
          <a
            aria-label={"Download CV PDF"}
            title="Download CV PDF"
            href={cvFile}
            download={"Joao-Saraiva-CV.pdf"}
            onClick={() => {
              ReactGA.event({
                category: "download-cv",
                action: "download-cv",
                label: "Download CV started",
              });
            }}
          >
            <MemoiredDownloadIcon color={"white"} />
          </a>
        </li>
      </ul>

      <div onClick={handleNav} className="block md:hidden ">
        {isSidebar === false && <MemoizedHamburgerIcon />}
      </div>

      <ul
        className={
          isSidebar
            ? `text-white backdrop-blur-3xl bg-white/10 items-center fixed left-0 top-0 w-full h-full border-r border-r-gray-900 bg-white ease-in-out duration-500 z-10 grid grid-rows-[0.25fr_0.25fr_0.25fr_0.25fr_0.25fr]  text-center justify-center justify-items-center`
            : "z-10 grid  text-center justify-center justify-items-center top-0 w-full h-full items-center ease-in-out duration-500 fixed left-[-100%] "
        }
      >
        <li className="flex justify-items-center justify-center">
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
            <li className=" uppercase hover:border-b-2 hover:border-[#ffbd59] font-normal text-center sm:text-md md:text-lg lg:text-xl">
              <Link
                to={"about"}
                title="About"
                activeClass="active"
                onClick={(event) => handleClick(event, "toggleAboutClick")}
              >
                {t("navbar.about")}
              </Link>
            </li>
            <li className=" uppercase hover:border-b-2 hover:border-[#ffbd59]  font-normal text-center sm:text-md md:text-lg lg:text-xl">
              <Link
                to={"experience"}
                title="Experience"
                activeClass="active"
                onClick={(event) => handleClick(event, "toggleExperienceClick")}
              >
                {t("navbar.experience")}
              </Link>
            </li>
          </>
        )}

        <li
          className={` uppercase font-normal text-center ${isSidebar ? "text-lg" : ""}`}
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

          <a
            aria-label={"Download CV PDF"}
            title="Download CV PDF"
            href={cvFile}
            download={"Joao-Saraiva-CV.pdf"}
          >
            <MemoiredDownloadIcon color={"white"} />
          </a>
        </li>
      </ul>
    </nav>
  );
};
