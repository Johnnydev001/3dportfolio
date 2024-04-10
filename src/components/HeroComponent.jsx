import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { email } from "../constants.js";
import { ReactTyped } from "react-typed";

export default function HeroComponent() {
  let heroRef = useRef(null);
  const strings = [
    "Full-stack developer",
    "Machine learning enthusiast",
    "3D modeler",
    "UI design novice",
  ];

  const { t } = useTranslation("");

  useGSAP(() => {
    gsap.from(heroRef, {
      delay: 0.25,
      opacity: 0,
      duration: 2.5,
      ease: "expo",
      y: -100,
      scrollTrigger: heroRef,
    });
  }, []);

  return (
    <section
      id="hero"
      className={`mt-4 overflow-y-scroll py-10 w-full grid gap-y-5 justify-center text-center bg-[url('/imgs/heroBackground.svg')] bg-cover bg-no-repeat bg-center
          } `}
      ref={(el) => (heroRef = el)}
    >
      <article className="max-w-[1240px] mx-auto px-4 flex  justify-items-center items-center">
        <aside className="flex flex-col md:justify-start lg:justify-start md:text-left lg:text-left text-center mx-auto  ">
          <h1 className="text-gray-200 max-w-[700px] xs:text-xl sm:text-xl md:text-2xl lg:text-3xl  text-2xl py-2">
            Hi! I am
          </h1>
          <h2 className=" max-w-[700px] lg:text-4xl md:text-3xl sm:text-2xl text-2xl text-white py-2">
            João Saraiva
          </h2>

          <h2 className=" max-w-[700px] lg:text-6xl md:text-5xl sm:text-4xl text-4xl  text-[#ffbd59] py-2">
            <ReactTyped
              showCursor
              startWhenVisible
              strings={strings}
              typeSpeed={50}
              backSpeed={50}
              backDelay={1000}
              loop
            />
          </h2>

          <article className="xs:grid sm:grid md:flex lg:flex md:space-x-4 lg:space-x-2 lg:justify-start items-baseline justify-center mx-0 px-0 justify-items-center xs:self-center sm:self-center md:self-start lg:self-start">
            <a
              title="Send E-mail"
              aria-label={"Send E-mail"}
              href={`mailto:${email}`}
              className="hover:animate-pulse text-lg text-center text-white hover:bg-[#ffbd59] bg-[#a67c3c] transition duration-700 ease-in-out hover:scale-[1.05] shadow-2xl w-[200px] rounded-md font-medium my-6  py-3 "
            >
              Contact me
            </a>
          </article>
        </aside>
        <img
          loading="lazy"
          src={"/imgs/profile.png"}
          className="xs:hidden sm:hidden md:block lg:block   p-4 border-2 border-transparent aspect-auto mx-auto transition duration-300 ease-in-out  transform-gpu xs:max-w-[10em] sm:max-w-[20em] md:max-w-[35em] lg:max-w-[55em]"
          alt="Profile picture"
        />
      </article>
    </section>
  );
}
