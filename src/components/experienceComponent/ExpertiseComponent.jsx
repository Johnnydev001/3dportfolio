import { SkillsComponent } from "@components/experienceComponent/SkillsComponent.jsx";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function ExpertiseComponent() {
  let expertiseRef = useRef(null);

  useGSAP(() => {
    gsap.from(expertiseRef, {
      delay: 0.5,
      opacity: 0,
      duration: 2.5,
      ease: "expo",
      x: 100,
    });
  }, []);
  return (
    <section
      ref={(el) => (expertiseRef = el)}
      className={
        "max-w-[1240px] mx-auto px-4 md:grid  sm:grid  xs:gap-y-2 sm:gap-y-5 md:gap-y-10 lg:gap-y-10 sm:py-[5rem] md:py-[10rem]"
      }
    >
      <SkillsComponent />
    </section>
  );
}
