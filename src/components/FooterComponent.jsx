import { email, githubUrl, linkedInUrl, twitterUrl } from "src/constants";
import React, { useState } from "react";
import { QuestionIcon } from "./icons/QuestionIcon";
import { useTranslation } from "react-i18next";
import { MemoizedLinkedInIcon } from "@components/icons/LinkedInIcon.jsx";
import { MemoizedTwitterIcon } from "@components/icons/TwitterIcon.jsx";
import { MemoizedGitHubIcon } from "@components/icons/GitHubIcon.jsx";
import { MemoizedEmailIcon } from "@components/icons/EmailIcon.jsx";
import ReactGA from "react-ga4";

export const FooterComponent = ({ isWebsite = false }) => {
  const [displayInformationDialog, setDisplayInformationDialog] =
    useState(true);
  const [enableBlur, setEnableBlur] = useState(true);

  const [t] = useTranslation();

  return isWebsite ? (
    <div className="flex align-items-center  justify-evenly text-center mx-auto font-thin text-md pb-10 mb-0 items-center">
      <a
        className="text-white sm:max-w-[8rem] md:max-w-full lg:max-w-full items-center font-thin lg:text-lg md:text-md sm:text-sm xs:text-xs justify-self-center "
        href={linkedInUrl}
        title="Open LinkedIn"
        aria-label={"Open LinkedIn"}
      >
        {t("footer.rights")}
      </a>
      <div className="md:flex lg:flex sm:grid sm:grid-rows-2 sm:grid-cols-2 sm:gap-2 md:flex-row lg:flex-row  justify-center items-center gap-6">
        <a
          href={linkedInUrl}
          title={"Open LinkedIn"}
          aria-label={"Open LinkedIn"}
        >
          <MemoizedLinkedInIcon height={"h-[2rem]"} width={"w-[2rem]"} />
        </a>
        <a href={twitterUrl} title={"Open Twitter"} aria-label={"Open Twitter"}>
          <MemoizedTwitterIcon height={"h-[2rem]"} width={"w-[2rem]"} />
        </a>

        <a href={githubUrl} title={"Open GitHub"} aria-label={"Open GitHub"}>
          <MemoizedGitHubIcon height={"h-[1.75rem]"} width={"w-[2rem]"} />
        </a>

        <a
          href={`mailto:${email}`}
          title={"Send E-mail"}
          aria-label={"Send E-mail"}
        >
          <MemoizedEmailIcon height={"h-[1.75rem]"} width={"w-[2rem]"} />
        </a>
      </div>
    </div>
  ) : (
    <aside className="grid grid-cols-5 align-items-center justify-evenly text-white w-full text-center mx-auto font-thin text-md mb-10 items-center rounded-full">
      <a
        className="text-white items-center font-thin lg:text-lg md:text-md sm:text-sm xs:text-xs xs:col-start-0 xs:col-span-2 sm:col-start-1 sm:col-span-1  md:col-start-3 md:col-span-1 lg:col-start-3 lg:col-span-1 xl:col-start-3 xl:col-span-1  justify-self-center "
        href={linkedInUrl}
        title="Open LinkedIn"
        aria-label={"Open LinkedIn"}
      >
        {t("footer.rights")}
      </a>

      <div className="flex justify-self-end space-x-6 col-start-5 col-span-1 relative">
        <button
          title={"More information"}
          aria-label={"More information"}
          onClick={() => {
            setDisplayInformationDialog(!displayInformationDialog);
            setEnableBlur(false);
            ReactGA.event({
              category: "world-display-information",
              action: "display-information-click",
              label: "Clicked to display information in the world experience",
            });
          }}
        >
          {displayInformationDialog && (
            <aside
              className={`${enableBlur ? "opacity-0 blur-[15px] animate-blur" : ""} bg-white text-center backdrop-blur-xl bg-/80 fixed bottom-14 right-4 sm:right-10 md:right-6 lg:right-2 grid gap-y-2 items-center justify-center border-[1px] xs:p-2 sm:p-2 md:p-3 lg:p-4 rounded-md text-black sm:max-w-[15rem] md:max-w-[15rem] lg:max-w-[22rem] sm:text-sm md:text-md`}
            >
              <h3
                className={
                  "xs:text-sm sm:text-md md:text-lg lg:text-xl font-bold"
                }
              >
                {t("world.informationDialog.title")}
              </h3>

              <p
                className={
                  "xs:text-sm sm:text-sm md:text-md lg:text-md font-normal"
                }
              >
                {t("world.informationDialog.subTitle")}
              </p>

              <ul
                role={"list"}
                className={
                  "font-thin xs:text-xs sm:text-xs md:text-xs lg:text-sm  text-neutral-600 max-w-full justify-self-center text-center grid space-y-1"
                }
              >
                {t("world.informationDialog.description")
                  .split(".")
                  .map((element, key) => (
                    <p key={element + key}>{element}</p>
                  ))}
              </ul>
            </aside>
          )}
          <QuestionIcon />
        </button>
      </div>
    </aside>
  );
};
