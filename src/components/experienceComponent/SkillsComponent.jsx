import { memo } from "react";
import { useTranslation } from "react-i18next";

const progressWidth = {
  Native: "w-full",
  Advanced: "w-[90%]",
  Intermediate: "w-[60%]",
  Beginner: "w-[30%]",
  Nativo: "w-full",
  Elevado: "w-[90%]",
  Intermediário: "w-[60%]",
  Iniciante: "w-[30%]",
};
const LanguageText = memo(({ language, level }) => {
  return (
    <div
      className={`flex gap-5 text-white  max-w-full items-center align-middle ${progressWidth[level]}`}
    >
      <div className="lg:text-xl md:text-lg sm:text-md text-xl text-white py-2 pl-1 text-left  flex-auto  max-md:max-w-full">
        {language}
      </div>
      <div className="lg:text-lg md:text-md sm:text-sm text-lg text-white py-2 pr-1 text-right justify-self-end flex self-center mt-3.5 ">
        {level}
      </div>
    </div>
  );
});
const LanguageBar = memo(({ level }) => {
  return (
    <div
      className={`flex flex-col justify-center items-start bg-slate-800/80 rounded-lg w-full`}
    >
      <div
        style={{
          backgroundImage: "linear-gradient(270deg, #ffbd59 0%, #066ffa 100%)",
        }}
        className={` shrink-0 ${progressWidth[level]} h-2 rounded-lg `}
      />
    </div>
  );
});

const SoftSkill = memo(({ key, skill }) => (
  <li
    key={key}
    className="lg:text-lg md:text-lg sm:text-md p-2 border-[1px] text-lg items-center align-center text-center justify-center flex bg-white text-neutral-900 rounded-lg"
  >
    {skill}
  </li>
));

export const SkillsComponent = () => {
  const [t] = useTranslation();
  const technicalSkills = [
    {
      name: "React / NextJS",
      url: "/icons/react.svg",
      href: "https://reactjs.org/",
    },
    { name: "Vue / NuxtJS", url: "/icons/vue.svg", href: "https://vuejs.org/" },
    { name: "Angular", url: "/icons/angular.svg", href: "https://angular.io/" },
    {
      name: "Typescript",
      url: "/icons/typescript.svg",
      href: "https://www.typescriptlang.org/",
    },
    {
      name: "NodeJS",
      url: "/icons/node.svg",
      href: "https://nodejs.org/en",
    },
    { name: "Redux", url: "/icons/redux.svg", href: "https://redux.js.org/" },
    {
      name: "ThreeJS",
      url: "/icons/threejs.svg",
      href: "https://threejs.org/",
    },
    { name: "SCSS", url: "/icons/scss.svg", href: "https://sass-lang.com/" },
    {
      name: "AEM",
      url: "/icons/adobe.svg",
      href: "https://www.adobe.com/experience-manager/",
    },
    {
      name: "Azure",
      url: "/icons/azure.svg",
      href: "https://azure.microsoft.com/en-us/products/devops",
    },
    {
      name: "Docker",
      url: "/icons/docker.svg",
      href: "https://www.docker.com/",
    },
    {
      name: "Dotnet C#",
      url: "/icons/dotnet.svg",
      href: "https://dotnet.microsoft.com/en-us/",
    },
    { name: "Java", url: "/icons/java.svg", href: "https://www.java.com/" },
    {
      name: "Python",
      url: "/icons/python.svg",
      href: "https://www.python.org/",
    },
    {
      name: "SQL",
      url: "/icons/sql.svg",
      href: "https://www.w3schools.com/sql/default.asp",
    },
    {
      name: "Machine Learning",
      url: "/icons/ai.svg",
      href: "https://en.wikipedia.org/wiki/Natural_language_processing",
    },
  ];
  const languages = [
    {
      language: t("expertise.languages.portuguese.title"),
      level: t("expertise.languages.portuguese.level"),
    },
    {
      language: t("expertise.languages.english.title"),
      level: t("expertise.languages.english.level"),
    },
    {
      language: t("expertise.languages.spanish.title"),
      level: t("expertise.languages.spanish.level"),
    },
    {
      language: t("expertise.languages.french.title"),
      level: t("expertise.languages.french.level"),
    },
    {
      language: t("expertise.languages.german.title"),
      level: t("expertise.languages.german.level"),
    },
  ];
  const certifications = [
    "Azure Fundamentals",
    "Contentstack Implementation certification",
    "ThreeJS journey",
  ];

  const additionalSkills = [
    t("expertise.softSkills.teamMember"),
    t("expertise.softSkills.challenged"),
    t("expertise.softSkills.client"),
    t("expertise.softSkills.curious"),
  ];

  function generateUniqueIndex() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
      /[xy]/g,
      function (c) {
        const r = (Math.random() * 16) | 0,
          v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      },
    );
  }

  return (
    <div className=" mx-auto px-4 md:grid  sm:grid  xs:gap-y-2 sm:gap-y-5 md:gap-y-10 lg:gap-y-10 justify-center">
      <h4 className="flex flex-col justify-center text-center mx-auto  lg:text-4xl md:text-3xl sm:text-2xl text-xl uppercase text-white py-2 border-b-2 border-b-[#ffbd59] mb-2">
        {t("expertise.title")}
      </h4>

      <section className="flex flex-col self-center max-md:mt-10 w-full ">
        <p className="w-full  max-md:max-w-full lg:text-xl md:text-lg sm:text-md text-xl text-white py-2 text-left mb-4">
          {t("expertise.mainSkills")}
        </p>
        <ul
          className={
            "p-4 grid xs:grid-cols-4 xs:grid-rows-2 sm:grid-cols-4 sm:grid-rows-2 md:grid-cols-8 md:grid-rows-1 gap-4"
          }
        >
          {technicalSkills.map((skill) => (
            <li
              key={`${skill?.name}-${generateUniqueIndex()}`}
              className={
                "grid space-y-2 justify-center text-center items-center justify-items-center"
              }
            >
              <a href={skill.href}>
                <img
                  aria-label={"Technical skill icon"}
                  title={
                    skill.name === "ML / NLP"
                      ? "Machine Learning / Natural Language Processing"
                      : skill.name
                  }
                  className={"sm:w-12 md:w-13 lg:w-14 hover:scale-105"}
                  src={skill.url}
                  loading={"lazy"}
                  alt={skill.name}
                />
              </a>
              <p className="text-white text-center sm:text-xs md:text-sm lg:text-md flex items-center">
                {skill.name}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid space-y-5 justify-between  self-center mt-12 w-full text-4xl text-white max-md:flex-wrap max-w-full">
        <p className="w-full  max-md:max-w-full lg:text-xl md:text-lg sm:text-md text-xl text-white py-2 text-left mb-4">
          {t("expertise.certifications")}
        </p>

        <ul className="grid lg:grid-cols-3 lg:grid-rows-1 md:grid-cols-3 md:grid-rows-1 sm:grid-cols-3 sm:grid-rows-1 justify-center gap-2">
          {certifications.map((skill, skillIndex) => (
            <li
              key={skill + "-" + skillIndex}
              className="w-full lg:text-lg md:text-lg sm:text-md p-2 border-[1px] text-lg items-center align-center text-center justify-center flex bg-white text-neutral-900 rounded-lg"
            >
              {skill}
            </li>
          ))}
        </ul>
      </section>

      <section className="grid space-y-5 justify-between  self-center mt-12 w-full text-4xl text-white max-md:flex-wrap max-w-full">
        <p className="w-full  max-md:max-w-full lg:text-xl md:text-lg sm:text-md text-xl text-white py-2 text-left mb-4">
          {t("expertise.softSkills.title")}
        </p>

        <ul className="grid lg:grid-cols-5 lg:grid-rows-1 md:grid-cols-5 md:grid-rows-1 sm:grid-cols-3 sm:grid-rows-2 justify-center gap-2">
          {additionalSkills.map((skill, skillIndex) => (
            <SoftSkill key={skill + "-" + skillIndex} skill={skill} />
          ))}
        </ul>
      </section>

      <section className="flex flex-col self-center max-md:mt-10 w-full ">
        <p className="w-full max-md:max-w-full lg:text-xl md:text-lg sm:text-md text-xl text-white py-2 text-left mb-4">
          {t("expertise.languages.title")}
        </p>
        <div className={"p-4"}>
          {languages.map((skill) => (
            <div key={generateUniqueIndex()}>
              <LanguageText language={skill.language} level={skill.level} />
              <LanguageBar level={skill.level} />
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col self-center max-md:mt-10 w-full ">
        <p className="w-full max-md:max-w-full lg:text-xl md:text-lg sm:text-md text-xl text-white py-2 text-left mb-4">
          {t("expertise.education.title")}
        </p>
        <div className={"p-4"}>
          <div
            className={`flex gap-5 text-white  max-w-full items-center align-middle`}
          >
            <div className="lg:text-xl md:text-lg sm:text-md text-xl text-white py-2 pl-1 text-left  flex-auto  max-md:max-w-full">
              {t("expertise.education.subTitle")}
            </div>

            <a
              aria-label={"Open website"}
              href="https://www.ubi.pt/"
              title={"Open website"}
              className="rounded-lg p-2 border-[1px] lg:text-lg md:text-sm sm:text-xs text-md  py-2 pl-1 text-center text-neutral-800 bg-white flex-auto  max-md:max-w-full"
            >
              Universidade da Beira Interior
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
