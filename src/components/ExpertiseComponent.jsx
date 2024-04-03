import { SkillsComponent } from "@components/experienceComponent/SkillsComponent.jsx";

export const ExpertiseComponent = () => {
  return (
    <section
      className={
        "max-w-[1240px] mx-auto px-4 md:grid  sm:grid  xs:gap-y-2 sm:gap-y-5 md:gap-y-10 lg:gap-y-10 sm:py-[5rem] md:py-[10rem]"
      }
    >
      <SkillsComponent />
    </section>
  );
};
