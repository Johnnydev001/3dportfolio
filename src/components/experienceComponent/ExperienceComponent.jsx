import { CompaniesComponent } from "@components/experienceComponent/CompaniesComponent.jsx";
import { ProjectsComponent } from "@components/experienceComponent/ProjectsComponent.jsx";
import React from "react";

export const ExperienceComponent = () => {
  return (
    <section
      id="experience"
      className={`w-full sm:py-[5rem] md:py-[10rem] grid gap-y-5 justify-center text-left  bg-[url('/imgs/companyBg.png')] bg-cover bg-center bg-no-repeat
          } `}
      //ref={(el) => (aboutRef = el)}
    >
      <section className="max-w-[1240px] mx-auto px-4 md:grid  sm:grid  xs:gap-y-2 sm:gap-y-5 md:gap-y-10 lg:gap-y-10 ">
        <h3 className="flex flex-col justify-start  xs:text-center sm:text-center md:text-center lg:text-center mx-auto  lg:text-4xl md:text-3xl sm:text-2xl text-xl uppercase text-white py-2 border-b-2 border-b-[#ffbd59] mb-2">
          Experience
        </h3>
        <CompaniesComponent />
      </section>
    </section>
  );
};
