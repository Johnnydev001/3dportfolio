import { useRef } from "react";
import { useTranslation } from "react-i18next";
import profilePicture from "../../public/imgs/profilePicture.jpg";
import { AboutComponent } from "@components/AboutComponent.jsx";

export default function HeroComponent() {
  let aboutRef = useRef(null);

  const { t } = useTranslation("");

  // useGSAP(() => {
  //   const ctx = gsap.context(() => {
  //     gsap.from(aboutRef, {
  //       delay: 0.5,
  //       opacity: 0,
  //       duration: 2.5,
  //       ease: "expo",
  //       x: 100,
  //       scrollTrigger: aboutRef,
  //     });
  //   });
  //   return () => ctx.revert();
  // }, []);

  return (
    <article
      id="about"
      className={`w-full bg-white md:py-[10rem]  grid gap-y-5 justify-center text-left  bg-cover bg-no-repeat bg-center`}
      ref={(el) => (aboutRef = el)}
    >
      <article className="max-w-[1240px] mx-auto px-4 md:grid md:grid-cols-2 sm:grid sm:grid-cols-2 xs:gap-x-0 sm:gap-x-0 md:gap-x-10 lg:gap-x-10">
        <aside className="flex flex-col justify-start gap-y-5 xs:text-center sm:text-center md:text-left lg:text-left mx-auto">
          <h1 className="text-black max-w-[500px] sm:text-xl xs:text-md  text-md md:text-xl font-bold py-2">
            Hello! My name is João Saraiva.
          </h1>
          <blockquote className=" uppercase lg:text-6xl md:text-5xl sm:text-4xl text-2xl    max-w-[400px]  grid gap-2 items-left xs:text-center sm:text-center md:text-left lg:text-left text-[#636E88] font-thin">
            <p>I'm a Creative Web Developer</p>
          </blockquote>

          {/*<article className="xs:grid sm:grid md:flex lg:flex md:space-x-4 lg:space-x-2 lg:justify-start items-baseline justify-center mx-0 px-0 justify-items-center">*/}
          {/*  <button className="transition duration-700 ease-in-out hover:scale-[1.05] hover:shadow-2xl bg-[#29B18E] text-white w-[200px] rounded-md font-medium my-6  py-3  text-sm">*/}
          {/*    {t("about.appointment_btn")}*/}
          {/*  </button>*/}

          {/*  <button className="mx-0 px-0 xs:mt-0 transition duration-700 ease-in-out hover:scale-[1.05] hover:shadow-2xl text-[#29B18E] w-[200px] rounded-md font-medium my-6  py-3   border-[#29B18E] text-sm">*/}
          {/*    {t("about.cv_btn")}*/}
          {/*  </button>*/}
          {/*</article>*/}
        </aside>
        <img
          loading="lazy"
          src={profilePicture}
          className="aspect-auto mx-auto rounded-lg transition duration-300 ease-in-out hover:scale-110 transform-gpu xs:max-w-[15em] sm:max-w-[25em] md:max-w-[35em] lg:max-w-[45em]"
          alt="Profile picture"
        />
      </article>
    </article>
  );
}
