const progressWidth = {
  Advanced: "w-full",
  Intermediate: "w-[66%]",
  Beginner: "w-[33%]",
};
const SkillText = ({ skill, level }) => {
  return (
    <div
      className={`flex gap-5 text-white  max-w-full items-center align-middle ${progressWidth[level]}`}
    >
      <div className="lg:text-lg md:text-md sm:text-sm text-lg text-white py-2 pl-1 text-left  flex-auto  max-md:max-w-full">
        {skill}
      </div>
      <div className="lg:text-lg md:text-md sm:text-sm text-md text-white py-2 pr-1 text-right justify-self-end flex self-center mt-3.5 ">
        {level}
      </div>
    </div>
  );
};
const SkillBar = ({ level }) => {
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
};

const SoftSkill = ({ skill }) => (
  <li className="lg:text-xl md:text-lg sm:text-md text-xl m-0 p-0 ">{skill}</li>
);

export const SkillsComponent = () => {
  const technicalSkills = [
    { skill: "React / Next JS", level: "Advanced" },
    { skill: "Angular", level: "Intermediate" },
    { skill: "TypeScript", level: "Advanced" },
    { skill: "Three JS", level: "Intermediate" },
    { skill: "Kotlin", level: "Intermediate" },
    { skill: "Adobe Experience Manager", level: "Intermediate" },
    { skill: "CSS/SASS", level: "Advanced" },
    { skill: "TypeScript", level: "Advanced" },
    { skill: "DevOps", level: "Beginner" },
  ];

  const additionalSkills = [
    "Team member",
    "Fast learner",
    "Client focused",
    "Self-challenged",
    "Respectful",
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
        <p className="w-full max-md:max-w-full lg:text-xl md:text-lg sm:text-md text-xl text-white py-2 text-left mb-4">
          Technical skills:
        </p>
        <div className={"p-4"}>
          {technicalSkills.map((skill, index) => (
            <div key={generateUniqueIndex()}>
              <SkillText skill={skill.skill} level={skill.level} />
              <SkillBar level={skill.level} />
            </div>
          ))}
        </div>
      </section>

      <section className="grid space-y-5 justify-between  self-center mt-12 w-full text-4xl text-white max-md:flex-wrap max-w-full">
        <p className="w-full  max-md:max-w-full lg:text-xl md:text-lg sm:text-md text-xl text-white py-2 text-left mb-4">
          Soft skills:
        </p>

        <div className={"p-4"}>
          <ul
            key={generateUniqueIndex()}
            className="grid lg:grid-cols-3 lg:grid-rows-2 md:grid-cols-2 md:grid-rows-2 sm:grid-cols-2 sm:grid-rows-2 justify-center  gap-5"
          >
            {additionalSkills.map((skill, skillIndex) => (
              <SoftSkill key={skillIndex} skill={skill} />
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};
