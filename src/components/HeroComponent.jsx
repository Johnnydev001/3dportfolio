import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ReactTyped } from "react-typed";
import ReactGA from "react-ga4";
import { MemoizedDownloadIcon } from "@components/icons/DownloadIcon.jsx";
import cvFile from "../../public/files/cv.pdf";

export default function HeroComponent() {
  let heroRef = useRef(null);

  const [t] = useTranslation();

  const strings = [
    t("hero.developer"),
    t("hero.machine"),
    t("hero.design"),
    t("hero.modeler"),
  ];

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
      className={`overflow-y-hidden py-28 w-full grid gap-y-5 justify-center text-center bg-[url('/imgs/heroBackground.svg')] bg-cover bg-no-repeat bg-center
          } `}
      ref={(el) => (heroRef = el)}
    >
      <article className="mx-auto px-4 sm:flex md:grid md:grid-cols-2 lg:grid lg:grid-cols-2  justify-items-center items-center">
        <img
          loading="lazy"
          src={"/imgs/profile.png"}
          className="rounded-full md:max-w-md lg:max-w-lg justify-self-start self-start xs:invisible sm:invisible md:visible lg:visible xs:hidden sm:hidden md:block lg:block   p-4 border-2 border-transparent aspect-square mx-auto "
          alt="Profile picture"
        />
        <aside className="md:w-[250px] lg:w-[450px] flex flex-col md:justify-start lg:justify-start md:text-left lg:text-left text-center mx-auto  ">
          <h1 className="text-gray-300 max-w-[700px] xs:text-xl sm:text-xl md:text-2xl lg:text-3xl  text-2xl py-2">
            {t("hero.title")}
          </h1>
          <h2 className=" max-w-[700px] lg:text-5xl md:text-4xl sm:text-3xl text-3xl text-white py-2">
            {t("hero.name")}
          </h2>

          <h2 className=" max-w-[700px] lg:text-6xl md:text-5xl sm:text-4xl text-4xl  text-[#ffbd59] py-2">
            <ReactTyped
              strings={strings}
              typeSpeed={55}
              backSpeed={55}
              backDelay={1100}
              loop
            />
          </h2>

          <article className="xs:grid sm:grid md:flex lg:flex md:space-x-4 lg:space-x-2 lg:justify-start items-baseline justify-center mx-0 px-0 justify-items-center xs:self-center sm:self-center md:self-start lg:self-start">
            <a
              aria-label={"Download CV PDF"}
              title="Download CV PDF"
              href={cvFile}
              className="flex space-x-3 text-center justify-center hover:animate-pulse text-lg text-white hover:bg-[#ffbd59] bg-[#a67c3c] transition duration-700 ease-in-out hover:scale-[1.05] shadow-2xl w-[200px] rounded-md font-medium my-6 sm:py-1 md:py-2 py-3 "
              download={"Joao-Saraiva-CV.pdf"}
              onClick={() => {
                ReactGA.event({
                  category: "download-cv",
                  action: "download-cv",
                  label: t("hero.download"),
                });
              }}
            >
              <span> {t("hero.download")}</span>
              <MemoizedDownloadIcon color={"white"} />
            </a>
          </article>
        </aside>
      </article>
    </section>
  );
}
