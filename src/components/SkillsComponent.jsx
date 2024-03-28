import * as React from "react";

const SkillText = ({ skill, level }) => (
  <div className="flex gap-5 text-white  max-w-full items-center align-middle">
    <div className="lg:text-xl md:text-lg sm:text-md text-xl text-white py-2 pl-1 text-left  flex-auto  max-md:max-w-full">
      {skill}
    </div>
    <div className="lg:text-lg md:text-md sm:text-sm text-md text-white py-2 pr-1 text-right justify-self-end flex self-center mt-3.5 ">
      {level}
    </div>
  </div>
);

const SkillBar = ({ level }) => {
  const progressWidth = {
    Advanced: "w-full",
    Intermediate: "w-[66%]",
    Beginner: "w-[33%]",
  };
  return (
    <div
      style={{
        backgroundImage:
          "linear-gradient( 90.1deg,  rgba(84,212,228,1) 0.2%, rgba(68,36,164,1) 99.9% )",
      }}
      className={`flex flex-col justify-center items-start  rounded-full max-${progressWidth[level]}`}
    >
      <div className={`shrink-0 max-w-full h-2 rounded-full `} />
    </div>
  );
};

const SoftSkill = ({ skill }) => (
  <div className="mt-10 md:mt-12 lg:mt-14">{skill}</div>
);

export function MyComponent() {
  const technicalSkills = [
    { skill: "React", level: "Advanced" },
    { skill: "Angular", level: "Intermediate" },
    { skill: "TypeScript", level: "Advanced" },
    { skill: "Three JS", level: "Intermediate" },
    { skill: "Kotlin", level: "Intermediate" },
    { skill: "Adobe Experience Manager", level: "Intermediate" },
    { skill: "CSS/SASS", level: "Advanced" },
    { skill: "TypeScript", level: "Advanced" },
    { skill: "DevOps", level: "Intermediate" },
  ];

  const additionalSkills = [
    ["Teammember", "Quick learner", "Client focused"],
    ["Self-challenged", "Respectful"],
    ["Teamwork"],
  ];

  function generateUniqueIndex() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `${timestamp}${random}`;
  }

  return (
    <div className="max-w-[1240px] mx-auto px-4 md:grid  sm:grid  xs:gap-y-2 sm:gap-y-5 md:gap-y-10 lg:gap-y-10">
      <h4 className="flex flex-col justify-center text-center mx-auto  lg:text-4xl md:text-3xl sm:text-2xl text-xl uppercase text-white py-2 border-b-2 border-b-[#ffbd59] mb-2">
        Expertise
      </h4>

      <section className="flex flex-col self-center w-full max-w-[1500px] max-md:mt-10 max-md:max-w-full">
        <p className="w-full  max-md:max-w-full lg:text-2xl md:text-xl sm:text-lg text-lg text-white py-2 uppercase text-left mb-4">
          Technical skills:
        </p>
        {technicalSkills.map((skill, index) => (
          <div key={generateUniqueIndex()}>
            <SkillText skill={skill.skill} level={skill.level} />
            <SkillBar level={skill.level} />
          </div>
        ))}
      </section>

      <section className="flex gap-5 justify-between  self-center mt-24 w-full text-4xl text-white max-w-[1297px] max-md:flex-wrap max-md:mt-10 max-md:max-w-full">
        <h2 className="mt-36 w-full text-5xl  text-white max-md:mt-10 max-md:max-w-full max-md:text-4xl">
          Soft skills
        </h2>
        {additionalSkills.map((skillGroup, index) => (
          <div key={index} className="flex flex-col self-stretch">
            {skillGroup.map((skill, skillIndex) => (
              <SoftSkill key={skillIndex} skill={skill} />
            ))}
          </div>
        ))}
      </section>
    </div>
  );
}
