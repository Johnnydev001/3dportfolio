import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useTranslation } from "react-i18next";

export default function AboutComponent() {
  let aboutRef = useRef(null);
  const [t] = useTranslation();

  useGSAP(() => {
    gsap.from(aboutRef, {
      delay: 0.5,
      opacity: 0,
      duration: 2.5,
      ease: "expo",
      x: 100,
      scrollTrigger: aboutRef,
    });
  }, []);

  return (
    <section
      id="about"
      className={`w-full pt-[12rem] pb-[10rem] grid gap-y-5 justify-center text-left px-5 bg-[url('/imgs/scrollBg.svg')] bg-cover bg-no-repeat bg-center
          } `}
      ref={(el) => (aboutRef = el)}
    >
      <section className="max-w-[1240px] mx-auto px-4 grid gap-y-10">
        <aside className="flex flex-col justify-start  xs:text-center sm:text-center md:text-center lg:text-center mx-auto  ">
          <h3 className=" lg:text-4xl md:text-3xl sm:text-2xl text-xl  uppercase text-white py-2 border-b-2 border-b-[#ffbd59] pb-2">
            {t("about.title")}
          </h3>
        </aside>
        <blockquote className="max-w-[700px] font-thin md:text-xl sm:text-md xs:text-sm  text-md grid gap-4 items-left xs:text-center sm:text-center md:text-center lg:text-center text-white">
          {t("about.description_1")}
          <p>{t("about.description_2")}</p>
          <p>{t("about.description_3")}</p>
          <p>{t("about.description_4")}</p>
        </blockquote>
      </section>
    </section>
  );
}
