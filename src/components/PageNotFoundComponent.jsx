import React from "react";
import { useTranslation } from "react-i18next";

export const PageNotFoundComponent = () => {
  const { t } = useTranslation();

  return (
    <aside
      role={"alert"}
      className={
        "h-full w-full flex text-black flex-col gap-y-4 items-center justify-center text-center bg-gradient-radial from-[#ffffff] to-[#3b4852] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 "
      }
    >
      <section
        role={"alert"}
        className={
          "text-md grid grid-rows-[8rem_16rem]  text-center justify-items-center items-center"
        }
      >
        <a href={"/"}>
          <img
            className={"w-72"}
            src={"../../public/imgs/logoBlack.svg"}
            alt={"João Saraiva"}
          />
        </a>

        <div
          className={"grid  items-center justify-center justify-items-center"}
        >
          <div className={"grid"}>
            <h3 className={"text-xl text-red-500 font-semibold "}>
              {t("pageNotFound.title")}
            </h3>
          </div>
          <a
            title={"Return to home page"}
            href={"/"}
            aria-label={"return-to-home-page"}
            className={
              "my-6 rounded-lg hover:opacity-100 px-4 py-1 animate-pulse hover:animate-none  border-[1px] border-black  text-lg shadow-2xl mx-auto bg-blue-800 text-white"
            }
          >
            {t("pageNotFound.return")}
          </a>
        </div>
      </section>
    </aside>
  );
};
