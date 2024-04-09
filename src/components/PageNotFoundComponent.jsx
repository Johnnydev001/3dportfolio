import React from "react";
import { useTranslation } from "react-i18next";

export const PageNotFoundComponent = () => {
  const { t } = useTranslation();

  return (
    <aside
      role={"alert"}
      className={
        "h-full w-full flex  flex-col gap-y-4 items-center justify-center text-center text-white absolute bg-[url('/imgs/companyBg.png')] bg-cover bg-no-repeat bg-center "
      }
    >
      <main className="h-full w-full flex flex-col justify-center text-base font-bold leading-5 text-center">
        <section className="flex overflow-hidden relative flex-col justify-center py-16 min-h-[323px]">
          <img
            loading="lazy"
            src="/imgs/404.svg"
            alt="404 Page not found"
            className="absolute size-full object-center self-center w-"
          />
          <div className="flex relative justify-center items-center px-16 max-md:px-5 max-md:max-w-full">
            <div className="flex flex-col max-w-full ">
              <div className={"grid space-y-6 mb-2"}>
                <h1 className="xs:text-sm sm:text-2xl md:text-4xl lg:text-5xl text-lg tracking-wide text-white text-opacity-90 max-md:text-4xl text-center justify-center self-center ">
                  {t("pageNotFound.title")}
                </h1>

                <p className="xs:text-sm sm:text-md md:text-md lg:text-xl text-lg mt-2 leading-6 text-gray-200 text-opacity-80 text-center justify-center self-center font-thin">
                  {t("pageNotFound.description")}
                </p>
              </div>
              <a
                href={"./"}
                aria-label={"Click to return to the home page"}
                title={"Click to return to the home page"}
                className="xs:text-sm sm:text-md md:text-md lg:text-xl text-lg text-center justify-center self-center xs:px-2 sm:px-3 md:px-5 lg:px-8 xs:py-1 sm:py-1 md:py-2 lg:py-3 mt-5 text-white rounded-lg hover:bg-[#ffbd59] bg-[#a67c3c] transition duration-700 ease-in-out hover:scale-[1.05] shadow-2xl  font-medium my-6 "
              >
                {t("pageNotFound.return")}
              </a>
            </div>
          </div>
        </section>
      </main>
    </aside>
  );
};
