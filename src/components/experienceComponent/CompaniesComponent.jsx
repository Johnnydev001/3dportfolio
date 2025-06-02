import * as React from "react";
import { memo } from "react";
import { useTranslation } from "react-i18next";

function generateRandomUniqueId(length = 8) {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let randomId = "";
  for (let i = 0; i < length; i++) {
    randomId += characters.charAt(
      Math.floor(Math.random() * characters.length),
    );
  }
  return randomId + "_" + Date.now();
}
const TextSection = memo(({ title, description, skills, date }) => {
  return (
    <li key={title} className="mt-12 max-md:mt-10 max-md:max-w-full">
      <h2 className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase text-left">
        {title}
      </h2>
      <h3 className="lg:text-xl md:text-xl sm:text-lg text-xl text-white py-2 text-left font-thin max-md:max-w-full">
        {description}
      </h3>
      {skills}
      <time className="lg:text-lg md:text-lg sm:text-md text-lg text-gray-200 py-2 text-left font-medium max-md:max-w-full">
        {date}
      </time>
    </li>
  );
});

export const CompaniesComponent = () => {
  const [t] = useTranslation();

  const sections = [
    {
      title: "Diconium Digital Solutions",
      description: t("experience.diconium")
        .split(".")
        .map((element) => (
          <p key={generateRandomUniqueId()} className={"my-1"}>
            {element ? element + "." : element}
          </p>
        )),
      skills: (
        <ul
          role={"list"}
          className="sm:grid sm:grid-rows-3 sm:grid-cols-[50px_50px_50px_50px_50px] md:flex lg:flex gap-2 items-center text-xs justify-left align-center py-4 "
        >
          <li
            key={"react-diconium"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://reactjs.org/"}>
              <img
                aria-label={"React"}
                title={"React"}
                className={"w-6"}
                src={"/icons/react.svg"}
                loading={"lazy"}
                alt={"React"}
              />
            </a>
          </li>
          <li
            key={"nextjs-diconium"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://nextjs.org/"}>
              <img
                aria-label={"NextJS"}
                title={"NextJS"}
                className={"w-6"}
                src={"/icons/next.svg"}
                loading={"lazy"}
                alt={"NextJS"}
              />
            </a>
          </li>
          <li
            key={"typescript-diconium"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://reactjs.org/"}>
              <img
                aria-label={"Typescript"}
                title={"Typescript"}
                className={"w-6"}
                src={"/icons/typescript.svg"}
                loading={"lazy"}
                alt={"Typescript"}
              />
            </a>
          </li>
          <li
            key={"nodejs-diconium"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://nodejs.org/en"}>
              <img
                aria-label={"Node JS"}
                title={"Node JS"}
                className={"w-6"}
                src={"/icons/nodejs.svg"}
                loading={"lazy"}
                alt={"Node JS"}
              />
            </a>
          </li>
          <li
            key={"angular-diconium"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://angular.io/"}>
              <img
                aria-label={"Angular"}
                title={"Angular"}
                className={"w-6"}
                src={"/icons/angular.svg"}
                loading={"lazy"}
                alt={"Angular"}
              />
            </a>
          </li>
          <li key={"aem-diconium"} className="p-1 hover:scale-125 duration-300">
            <a href={"https://www.adobe.com/experience-manager/"}>
              <img
                aria-label={"AEM"}
                title={"AEM"}
                className={"w-6"}
                src={"/icons/adobe.svg"}
                loading={"lazy"}
                alt={"AEM"}
              />
            </a>
          </li>
          <li
            key={"azure-diconium"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://azure.microsoft.com/en-us/"}>
              <img
                aria-label={"Azure"}
                title={"Azure"}
                className={"w-6"}
                src={"/icons/azure.svg"}
                loading={"lazy"}
                alt={"Azure"}
              />
            </a>
          </li>
          <li
            key={"docker-diconium"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://docker.com/"}>
              <img
                aria-label={"Docker"}
                title={"Docker"}
                className={"w-6"}
                src={"/icons/docker.svg"}
                loading={"lazy"}
                alt={"Docker"}
              />
            </a>
          </li>
          <li
            key={"dotnet-diconium"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://dotnet.microsoft.com/en-us/"}>
              <img
                aria-label={"Dotnet C#"}
                title={"Dotnet C#"}
                className={"w-6"}
                src={"/icons/dotnet.svg"}
                loading={"lazy"}
                alt={"Dotnet C#"}
              />
            </a>
          </li>
          <li key={"sql-diconium"} className="p-1 hover:scale-125 duration-300">
            <a href={"https://www.w3schools.com/sql/default.asp"}>
              <img
                aria-label={"SQL"}
                title={"SQL"}
                className={"w-6"}
                src={"/icons/sql.svg"}
                loading={"lazy"}
                alt={"SQL"}
              />
            </a>
          </li>
          <li
            key={"redux-diconium"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://redux.js.org/"}>
              <img
                aria-label={"Redux"}
                title={"Redux"}
                className={"w-6"}
                src={"/icons/redux.svg"}
                loading={"lazy"}
                alt={"Redux"}
              />
            </a>
          </li>

          <li
            key={"java-diconium"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://www.java.com/"}>
              <img
                aria-label={"Java"}
                title={"Java"}
                className={"w-6"}
                src={"/icons/java.svg"}
                loading={"lazy"}
                alt={"Java"}
              />
            </a>
          </li>
          <li
            key={"threejs-diconium"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://threejs.org/"}>
              <img
                aria-label={"Three JS"}
                title={"Three JS"}
                className={"w-6"}
                src={"/icons/threejs.svg"}
                loading={"lazy"}
                alt={"Java"}
              />
            </a>
          </li>
          <li
            key={"blender-diconium"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://www.blender.org/"}>
              <img
                aria-label={"Blender"}
                title={"Blender"}
                className={"w-6"}
                src={"/icons/blender.svg"}
                loading={"lazy"}
                alt={"Blender"}
              />
            </a>
          </li>
          <li
            key={"scss-diconium"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://sass-lang.com/"}>
              <img
                aria-label={"SCSS"}
                title={"SCSS"}
                className={"w-6"}
                src={"/icons/scss.svg"}
                loading={"lazy"}
                alt={"SCSS"}
              />
            </a>
          </li>
        </ul>
      ),
      date: `2022 - ${t("experience.present")}`,
    },
    {
      title: "Capgemini Engineering",
      description: t("experience.capgemini")
        .split(".")
        .map((element) => (
          <p key={generateRandomUniqueId()} className={"my-1"}>
            {element ? element + "." : element}
          </p>
        )),
      skills: (
        <ul
          role={"list"}
          className="sm:grid sm:grid-rows-1 sm:grid-cols-[50px_50px_50px_50px_50px] md:flex lg:flex gap-2 items-center text-xs justify-left align-center py-4 "
        >
          <li
            key={"angular-capgemini"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://angular.io/"}>
              <img
                aria-label={"Angular"}
                title={"Angular"}
                className={"w-6"}
                src={"/icons/angular.svg"}
                loading={"lazy"}
                alt={"Angular"}
              />
            </a>
          </li>
          <li
            key={"typescript-capgemini"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://reactjs.org/"}>
              <img
                aria-label={"Typescript"}
                title={"Typescript"}
                className={"w-6"}
                src={"/icons/typescript.svg"}
                loading={"lazy"}
                alt={"Typescript"}
              />
            </a>
          </li>
          <li
            key={"redux-capgemini"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://redux.js.org/"}>
              <img
                aria-label={"Redux"}
                title={"Redux"}
                className={"w-6"}
                src={"/icons/redux.svg"}
                loading={"lazy"}
                alt={"Redux"}
              />
            </a>
          </li>
          <li
            key={"swift-capgemini"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://www.swift.org/"}>
              <img
                aria-label={"Swift"}
                title={"Swift"}
                className={"w-6"}
                src={"/icons/swift.svg"}
                loading={"lazy"}
                alt={"Swift"}
              />
            </a>
          </li>
          <li
            key={"nodejs-capgemini"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://nodejs.org/en"}>
              <img
                aria-label={"Node JS"}
                title={"Node JS"}
                className={"w-6"}
                src={"/icons/nodejs.svg"}
                loading={"lazy"}
                alt={"Node JS"}
              />
            </a>
          </li>
          <li
            key={"sql-capgemini"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://www.w3schools.com/sql/default.asp"}>
              <img
                aria-label={"SQL"}
                title={"SQL"}
                className={"w-6"}
                src={"/icons/sql.svg"}
                loading={"lazy"}
                alt={"SQL"}
              />
            </a>
          </li>
          <li
            key={"java-capgemini"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://www.java.com/"}>
              <img
                aria-label={"Java"}
                title={"Java"}
                className={"w-6"}
                src={"/icons/java.svg"}
                loading={"lazy"}
                alt={"Java"}
              />
            </a>
          </li>
          <li
            key={"scss-capgemini"}
            className="p-1 hover:scale-125 duration-300"
          >
            <a href={"https://sass-lang.com/"}>
              <img
                aria-label={"SCSS"}
                title={"SCSS"}
                className={"w-6"}
                src={"/icons/scss.svg"}
                loading={"lazy"}
                alt={"SCSS"}
              />
            </a>
          </li>
        </ul>
      ),
      date: "2019 - 2022",
    },
  ];

  return (
    <article className="flex gap-5 text-3xl font-bold text-blue-700 max-md:flex-wrap px-5 items-center align-middle">
      <img
        loading="lazy"
        src={"/imgs/companiesDots.svg"}
        alt="Dots"
        className=" align-top aspect-auto w-[35px] sm:hidden md:block"
      />
      <ul
        className="flex flex-col flex-1 px-5 pb-2 max-md:max-w-full"
        aria-label={"Company experience"}
      >
        {sections.map((section, index) => (
          <TextSection
            key={index}
            title={section.title}
            description={section.description}
            skills={section.skills}
            date={section.date}
          />
        ))}
      </ul>
    </article>
  );
};
