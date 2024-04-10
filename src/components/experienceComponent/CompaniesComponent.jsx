import * as React from "react";
import { memo } from "react";
import { useTranslation } from "react-i18next";

const TextSection = memo(({ title, description, date }) => {
  return (
    <div className="mt-12 max-md:mt-10 max-md:max-w-full">
      <h2 className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase text-left">
        {title}
      </h2>
      <h3 className="lg:text-xl md:text-xl sm:text-lg text-xl text-white py-2 text-left font-medium max-md:max-w-full">
        {description}
      </h3>
      <h3 className="lg:text-lg md:text-lg sm:text-md text-lg text-gray-400 py-2 text-left font-medium max-md:max-w-full">
        {date}
      </h3>
    </div>
  );
});

export const CompaniesComponent = () => {
  const [t] = useTranslation();

  const sections = [
    {
      title: "Diconium Digital Solutions",
      description: t("experience.diconium"),
      date: `2022 - ${t("experience.present")}`,
    },
    {
      title: "Capgemini Engineering",
      description: t("experience.capgemini"),
      date: "2019 - 2022",
    },
  ];

  return (
    <article className="flex gap-5 text-3xl font-bold text-blue-700 max-md:flex-wrap px-5 items-center align-middle">
      <img
        loading="lazy"
        src={"/imgs/companiesDots.svg"}
        alt="Dots"
        className=" align-top aspect-auto w-[35px] max-md:hidden"
      />
      <div className="flex flex-col flex-1 px-5 pb-2 max-md:max-w-full">
        {sections.map((section, index) => (
          <TextSection
            key={index}
            title={section.title}
            description={section.description}
            date={section.date}
          />
        ))}
      </div>
    </article>
  );
};
