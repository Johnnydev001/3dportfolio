import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { AboutComponent } from "@components/AboutComponent.jsx";
import { ReactTyped } from "react-typed";
import { WaveIcon } from "@components/icons/wave-icon/WaveIcon.jsx";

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
      title={
        "Background made by Vackground - https://vackground.com/product/abstract-blues?ref=free-attribute"
      }
      id="hero"
      className={`mt-4 overflow-y-scroll  w-full md:py-[10rem]  grid gap-y-5 justify-center text-center bg-[url('imgs/svg1.png')] bg-cover bg-no-repeat bg-center 
          } `}
      ref={(el) => (aboutRef = el)}
    >
      <article className="max-w-[1240px] mx-auto px-4 flex">
        <aside className="flex flex-col justify-start  xs:text-center sm:text-center md:text-left lg:text-left mx-auto  ">
          <h1 className="text-gray-400 max-w-[500px] xs:text-md  sm:text-xl md:text-xl  text-md  font-bold py-2">
            Hey! I'm João,
          </h1>
          <h2 className=" max-w-[500px] lg:text-6xl md:text-5xl sm:text-4xl text-2xl  uppercase text-white py-2">
            Creative web developer
          </h2>

          <article className="xs:grid sm:grid md:flex lg:flex md:space-x-4 lg:space-x-2 lg:justify-start items-baseline justify-center mx-0 px-0 justify-items-center">
            <a
              title="Send E-mail"
              href={"mailto:j.pedroabrantessaraiva@gmail.com"}
              className="text-lg text-center text-white hover:bg-[#066ffa] bg-[#004aad] transition duration-700 ease-in-out hover:scale-[1.05] hover:shadow-2xl w-[200px] rounded-md font-medium my-6  py-3 "
            >
              Contact me
            </a>
          </article>
        </aside>
        <div
          className={
            "bg-gray-300 rounded-full relative border-2 border-gray-300"
          }
        >
          <img
            loading="lazy"
            src={"/imgs/pic.png"}
            className="   p-4 border-2 border-transparent aspect-auto mx-auto transition duration-300 ease-in-out scale-110 transform-gpu xs:max-w-[15em] sm:max-w-[25em] md:max-w-[35em] lg:max-w-[45em]"
            alt="Profile picture"
          />
        </div>
      </article>
    </article>
  );
}
