import { memo } from "react";

const progressWidth = {
  Native: "w-full",
  Advanced: "w-[90%]",
  Intermediate: "w-[60%]",
  Beginner: "w-[30%]",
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

const SoftSkill = memo(({ skill }) => (
  <li className="lg:text-lg md:text-lg sm:text-md rounded-lg p-2 border-[1px] text-lg items-center align-center text-center">
    {skill}
  </li>
));

export const SkillsComponent = () => {
  const technicalSkills = [
    { name: "React", url: "/icons/react.svg" },
    { name: "Angular", url: "/icons/angular.svg" },
    { name: "AstroJS", url: "/icons/astro.svg" },
    { name: "NextJS", url: "/icons/next.svg" },
    { name: "Typescript", url: "/icons/typescript.svg" },
    { name: "AEM", url: "/icons/adobe.svg" },
    { name: "ThreeJS", url: "/icons/threejs.svg" },
    { name: "Blender", url: "/icons/blender.svg" },
    { name: "Kotlin", url: "/icons/kotlin.svg" },
    { name: "Java", url: "/icons/java.svg" },
    { name: "Python", url: "/icons/python.svg" },
    { name: "Docker", url: "/icons/docker.svg" },
    {
      name: "ML / NLP",
      url: "/icons/ai.svg",
    },
  ];
  const languages = [
    { language: "Portuguese", level: "Native" },
    { language: "English", level: "Advanced" },
    { language: "Spanish", level: "Advanced" },
    { language: "French", level: "Intermediate" },
    { language: "German", level: "Beginner" },
  ];

  const additionalSkills = [
    "Team member",
    "Client focused",
    "Fast learner",
    "Self-challenged",
    "Friendly",
    "Curious",
  ];

  function generateUniqueIndex() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `${timestamp}${random}`;
  }

  return (
    <div className=" mx-auto px-4 md:grid  sm:grid  xs:gap-y-2 sm:gap-y-5 md:gap-y-10 lg:gap-y-10 justify-center">
      <h4 className="flex flex-col justify-center text-center mx-auto  lg:text-4xl md:text-3xl sm:text-2xl text-xl uppercase text-white py-2 border-b-2 border-b-[#ffbd59] mb-2">
        Expertise
      </h4>

      <section className="flex flex-col self-center max-md:mt-10 w-full ">
        <p className="w-full  max-md:max-w-full lg:text-xl md:text-lg sm:text-md text-xl text-white py-2 text-left mb-4">
          Main technical skills:
        </p>
        <div
          className={
            "p-4 grid xs:grid-cols-4 xs:grid-rows-2 sm:grid-cols-4 sm:grid-rows-2 md:grid-cols-8 md:grid-rows-1 gap-4"
          }
        >
          {technicalSkills.map((skill, index) => (
            <div
              key={generateUniqueIndex()}
              className={"grid space-y-2 justify-center"}
            >
              <img
                aria-label={"Technical skill icon"}
                title={skill.name}
                className={"sm:w-12 md:w-13 lg:w-14 hover:scale-105"}
                src={skill.url}
                loading={"lazy"}
                alt={skill.name}
              />
              <p className="text-white text-center sm:text-xs md:text-sm lg:text-md">
                {skill.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid space-y-5 justify-between  self-center mt-12 w-full text-4xl text-white max-md:flex-wrap max-w-full">
        <p className="w-full  max-md:max-w-full lg:text-xl md:text-lg sm:text-md text-xl text-white py-2 text-left mb-4">
          Main soft skills:
        </p>

        <ul
          key={generateUniqueIndex()}
          className="grid lg:grid-cols-5 lg:grid-rows-1 md:grid-cols-5 md:grid-rows-1 sm:grid-cols-3 sm:grid-rows-2 justify-center gap-2"
        >
          {additionalSkills.map((skill, skillIndex) => (
            <SoftSkill key={skillIndex} skill={skill} />
          ))}
        </ul>
      </section>

      <section className="flex flex-col self-center max-md:mt-10 w-full ">
        <p className="w-full max-md:max-w-full lg:text-xl md:text-lg sm:text-md text-xl text-white py-2 text-left mb-4">
          Spoken languages:
        </p>
        <div className={"p-4"}>
          {languages.map((skill, index) => (
            <div key={generateUniqueIndex()}>
              <LanguageText language={skill.language} level={skill.level} />
              <LanguageBar level={skill.level} />
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col self-center max-md:mt-10 w-full ">
        <p className="w-full max-md:max-w-full lg:text-xl md:text-lg sm:text-md text-xl text-white py-2 text-left mb-4">
          Education
        </p>
        <div className={"p-4"}>
          <div
            className={`flex gap-5 text-white  max-w-full items-center align-middle`}
          >
            <div className="lg:text-xl md:text-lg sm:text-md text-xl text-white py-2 pl-1 text-left  flex-auto  max-md:max-w-full">
              Bachelor/Master's degree in Computer Science at:
            </div>

            <a
              aria-label={"Open website"}
              href="https://www.ubi.pt/"
              title={"Open website"}
              className="rounded-lg p-2 border-[1px] lg:text-lg md:text-sm sm:text-xs text-md  py-2 pl-1 text-center text-gray-300 flex-auto  max-md:max-w-full"
            >
              Universidade da Beira Interior
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
