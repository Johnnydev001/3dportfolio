import { HeaderComponent } from "@components/HeaderComponent.jsx";
import { FooterComponent } from "@components/FooterComponent.jsx";
import React, { lazy, memo } from "react";
import AboutComponent from "@components/AboutComponent.jsx";
import ExperienceComponent from "@components/experienceComponent/ExperienceComponent.jsx";
import ExpertiseComponent from "@components/experienceComponent/ExpertiseComponent.jsx";
import ProjectsComponent from "@components/experienceComponent/ProjectsComponent.jsx";
import HeroComponent from "@components/HeroComponent.jsx";

export const WebsiteComponent = ({ state }) => {
  return (
    <>
      <HeaderComponent
        isNightModeToggled={state.isNightModeToggled}
        isWebsite={true}
      />
      <main className="pt-24 overflow-x-hidden xs:w-[844px] xs:h-[844px] md:h-full lg:h-full xl:h-full md:w-full lg:w-full xl:w-full bg-slate-900 ">
        <HeroComponent />

        <AboutComponent />
        <hr className={" h-[0.5px] mx-auto  bg-gray-100 border-0 rounded "} />
        <ExperienceComponent />

        <ProjectsComponent />
        <hr className={" h-[0.5px] mx-auto  bg-gray-100 border-0 rounded "} />

        <ExpertiseComponent />
      </main>
      <footer className={"bg-slate-900 border-t-[0.25px] pt-8"}>
        <FooterComponent
          isNightToggleIconClick={state.isNightModeToggled}
          isWebsite={true}
        />
      </footer>
    </>
  );
};
export const MemoizedWebsiteComponent = memo(WebsiteComponent);
