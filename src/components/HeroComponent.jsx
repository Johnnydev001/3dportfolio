import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { AboutComponent } from "@components/AboutComponent.jsx";
import { ReactTyped } from "react-typed";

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
      id="hero"
      className={`overflow-y-scroll  w-full md:py-[10rem]  grid gap-y-5 justify-center text-left bg-slate-900
          } `}
      ref={(el) => (aboutRef = el)}
    >
      <article className="max-w-[1240px] mx-auto px-4 md:grid md:grid-cols-2 sm:grid sm:grid-cols-2 xs:gap-x-0 sm:gap-x-0 md:gap-x-10 lg:gap-x-10">
        <aside className="flex flex-col justify-start  xs:text-center sm:text-center md:text-left lg:text-left mx-auto  ">
          <h1 className="text-gray-500 max-w-[500px] xs:text-md  sm:text-xl md:text-xl  text-md  font-bold py-2">
            Hey, i'm João
          </h1>
          <h2 className=" max-w-[500px] lg:text-6xl md:text-5xl sm:text-4xl text-2xl  uppercase text-white py-2">
            Creative web developer
          </h2>

          <article className="xs:grid sm:grid md:flex lg:flex md:space-x-4 lg:space-x-2 lg:justify-start items-baseline justify-center mx-0 px-0 justify-items-center">
            <button className=" text-white hover:bg-[#004aad] bg-[#066ffa] transition duration-700 ease-in-out hover:scale-[1.05] hover:shadow-2xl w-[200px] rounded-md font-medium my-6  py-3  text-sm">
              Contact me
            </button>
          </article>
        </aside>
        <div className={"bg-slate-800 border-2 border-white relative"}>
          <img
            loading="lazy"
            src={"/imgs/profilePicture.png"}
            className="rounded-full  rounded-tl-full  p-4 border-2 border-transparent aspect-auto mx-auto transition duration-300 ease-in-out scale-110 transform-gpu xs:max-w-[15em] sm:max-w-[25em] md:max-w-[35em] lg:max-w-[45em]"
            alt="Profile picture"
          />
        </div>
      </article>
    </article>
  );
}
