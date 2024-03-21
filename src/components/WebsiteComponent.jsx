import { HeaderComponent } from "@components/HeaderComponent.jsx";
import { FooterComponent } from "@components/FooterComponent.jsx";
import React from "react";
import HeroComponent from "@components/HeroComponent.jsx";
import { AboutComponent } from "@components/AboutComponent.jsx";

export const WebsiteComponent = ({ state }) => {
  return (
    <section>
      <HeaderComponent
        isNightToggleIconClick={state.isNightModeToggled}
        isWebsite={true}
      />
      <main className="relative overflow-hidden xs:w-[844px] xs:h-[844px] md:h-full lg:h-full xl:h-full md:w-full lg:w-full xl:w-full bg-slate-800 ">
        <HeroComponent />
        <AboutComponent />
      </main>
      {/*<aside className="flex justify-center px-28 gap-4 items-center  font-normal z-10 fixed -bottom-1 w-full h-10 xs:text-xs sm:text-sm md:text-md lg:text-md ">*/}
      {/*  <FooterComponent isNightToggleIconClick={state.isNightModeToggled} />*/}
      {/*</aside>*/}
    </section>
  );
};
