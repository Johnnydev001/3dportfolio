import { CompaniesComponent } from "@components/experienceComponent/CompaniesComponent.jsx";
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useTranslation } from "react-i18next";

export default function ExperienceComponent() {
  let experienceRef = useRef(null);
  const [t] = useTranslation();

  useGSAP(() => {
    gsap.from(experienceRef, {
      delay: 0.5,
      opacity: 0,
      duration: 2.5,
      ease: "expo",
      x: 100,
    });
  }, []);

  return (
    <section
      id="experience"
      className={`w-full sm:pt-[5rem] md:py-[10rem] grid gap-y-5 justify-center text-left  bg-[url('/imgs/introSectionBackground.jpg')] bg-cover bg-center bg-no-repeat
          } `}
      ref={(el) => (experienceRef = el)}
    >
      <section className="max-w-[1240px] mx-auto px-4 md:grid  sm:grid  xs:gap-y-2 sm:gap-y-5 md:gap-y-10 lg:gap-y-10 ">
        <h3 className="flex flex-col justify-start  xs:text-center sm:text-center md:text-center lg:text-center mx-auto  lg:text-4xl md:text-3xl sm:text-2xl text-xl uppercase text-white py-2 border-b-2 border-b-[#ffbd59] mb-2">
          {t("experience.title")}
        </h3>
        <CompaniesComponent />
      </section>
    </section>
  );
}
