import * as React from "react";

const TextSection = ({ title, description, date }) => {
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
};

export const CompaniesComponent = () => {
  const sections = [
    {
      title: "Diconium Digital Solutions",
      description:
        "Worked in B2B and B2C client projects. Worked in internal research projects. Attended coding workshops. Taught some certain technologies. Attended German course classes. Wrote technical articles",
      date: "2022 - present",
    },
    {
      title: "Capgemini Engineering",
      description:
        "Worked in several client projects, from backend to frontend and mobile development. Worked in an internal project. Attended French course classes.",
      date: "2019 - 2022",
    },
    {
      title: "Worten Covilhã",
      description:
        "Worked as a sales person in the technology/home appliance area. Dealt directly with customers, helping them with their needs and problems. Handled product replacement",
      date: "2017 - 2018",
    },
  ];

  return (
    <article className="flex gap-5 text-3xl font-bold text-blue-700 max-md:flex-wrap px-5">
      <img
        loading="lazy"
        src={"/imgs/companiesDots.svg"}
        alt="Dots"
        className="shrink-0 my-auto aspect-[0.08] w-[35px] max-md:hidden"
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
