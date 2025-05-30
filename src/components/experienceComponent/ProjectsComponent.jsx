import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useTranslation } from "react-i18next";
import romeuJanuarioPic from "../../../public/imgs/romeu-januario.png";
import marinaAraujoPic from "../../../public/imgs/marina-araujo.png";
import andreYeePic from "../../../public/imgs/andre-yee.png";
import jorgePonPic from "../../../public/imgs/jorge-pon.png";
import waves from "../../../public/imgs/waves.png";

export default function ProjectsComponent() {
  let projectsRef = useRef(null);
  const [t] = useTranslation();

  useGSAP(() => {
    gsap.from(projectsRef, {
      delay: 0.5,
      opacity: 0,
      duration: 2.5,
      ease: "expo",
      x: 100,
    });
  }, []);

  const servicesList = [
    {
      id: "romeujanuario",
      img: romeuJanuarioPic?.src,
      heading: t("projects.romeu.title"),
      paragraph: t("projects.romeu.subTitle").split("."),
      title: t("projects.romeu.title"),
      url: "https://romeujanuariotherapy.com/",
      skills: [
        {
          title: "React",
          src: "/icons/react.svg",
        },
        {
          title: "Typescript",
          src: "/icons/typescript.svg",
        },
        {
          title: "Tailwind CSS",
          src: "/icons/tailwindcss.svg",
        },
        {
          title: "Netlify",
          src: "/icons/netlify.svg",
        },
        {
          title: "Astro JS",
          src: "/icons/astro.svg",
        },
      ],
    },
    {
      id: "marinaaraujo",
      img: marinaAraujoPic?.src,
      heading: t("projects.marina.title"),
      paragraph: t("projects.marina.subTitle").split("."),
      title: t("projects.marina.title"),
      url: "https://marinaraujofisio.com/",
      skills: [
        {
          title: "React",
          src: "/icons/react.svg",
        },
        {
          title: "Typescript",
          src: "/icons/typescript.svg",
        },
        {
          title: "Tailwind CSS",
          src: "/icons/tailwindcss.svg",
        },
        {
          title: "Netlify",
          src: "/icons/netlify.svg",
        },
        {
          title: "Astro JS",
          src: "/icons/astro.svg",
        },
      ],
    },
    {
      id: "andreyee",
      img: andreYeePic?.src,
      heading: t("projects.yee.title"),
      paragraph: t("projects.yee.subTitle").split("."),
      title: t("projects.yee.title"),
      url: "https://drandreyee.com/",
      skills: [
        {
          title: "React",
          src: "/icons/react.svg",
        },
        {
          title: "Typescript",
          src: "/icons/typescript.svg",
        },
        {
          title: "Tailwind CSS",
          src: "/icons/tailwindcss.svg",
        },
        {
          title: "Netlify",
          src: "/icons/netlify.svg",
        },
        {
          title: "Vite JS",
          src: "/icons/vite.svg",
        },
      ],
    },
    {
      id: "jorgepon",
      img: jorgePonPic?.src,
      heading: t("projects.pon.title"),
      paragraph: t("projects.pon.subTitle").split("."),
      title: t("projects.pon.title"),
      url: "https://drjorgepon.com/",
      skills: [
        {
          title: "React",
          src: "/icons/react.svg",
        },
        {
          title: "Tailwind CSS",
          src: "/icons/tailwindcss.svg",
        },
        {
          title: "Netlify",
          src: "/icons/netlify.svg",
        },
        {
          title: "Vite JS",
          src: "/icons/vite.svg",
        },
      ],
    },
    {
      id: "cmasroc",
      img: waves?.src,
      heading: t("projects.cmasroc.title"),
      paragraph: t("projects.cmasroc.subTitle").split("."),
      title: t("projects.cmasroc.title"),
      skills: [
        {
          title: "NextJS",
          src: "/icons/next.svg",
        },
        {
          title: "Typescript",
          src: "/icons/typescript.svg",
        },
        {
          title: "MongoDB",
          src: "/icons/mongo.svg",
        },
        {
          title: "AWS Amplify",
          src: "/icons/aws.svg",
        },
        {
          title: "Material UI",
          src: "/icons/material.svg",
        },
      ],
    },
  ];

  return (
    <section
      id={"projects"}
      ref={(el) => (projectsRef = el)}
      className={
        "max-w-[1240px] mx-auto px-4 md:grid  sm:grid  xs:gap-y-2 sm:gap-y-5 md:gap-y-10 lg:gap-y-10 sm:py-[5rem] md:py-[10rem] bg-cover bg-center bg-no-repeat "
      }
    >
      <h4 className="flex flex-col justify-start xs:text-center sm:text-center md:text-center lg:text-center mx-auto  lg:text-4xl md:text-3xl sm:text-2xl text-xl uppercase text-white py-2 border-b-2 border-b-[#ffbd59] mb-2">
        {t("projects.title")}
      </h4>

      <ul className="grid  sm:grid-rows-2 sm:grid-cols-1 md:grid-rows-1 md:grid-cols-2 lg:grid-rows-1 lg:grid-cols-2 gap-10 xs:grid-cols-1  justify-center justify-items-center">
        {servicesList?.map((elem) => (
          <li
            id={elem?.id}
            key={elem?.heading}
            className="grid justify-center items-baseline h-full w-full rounded-t-4xl hover:scale-105 transition-all duration-500"
          >
            <a href={elem?.url} className={"grid"}>
              <img
                src={elem?.img}
                loading="lazy"
                alt={elem?.title}
                title={elem?.title}
                className="object-cover aspect-video w-full rounded-t-4xl  brightness-90 max-h-[35rem]  "
              />
              <div className="bg-blue-950/80 backdrop-blur-4lg p-8 rounded-b-4xl grid space-y-4">
                <h5 className="text-white lg:text-2xl md:text-xl sm:text-lg text-lg font-normal">
                  {elem?.heading}
                </h5>
                <ul className={"grid space-y-2 last:bg-red-600"}>
                  {elem?.paragraph.map((paragraph) => (
                    <li key={paragraph} className="text-neutral-300">
                      {paragraph}
                    </li>
                  ))}
                </ul>
                <p className="text-neutral-300 lg:text-lg md:text-lg sm:text-lg xs:text-md text-md font-thin"></p>

                <ul className="flex gap-2 items-center text-xs justify-center content-center mt-2 space-x-2">
                  {elem?.skills?.map((skill) => (
                    <li key={skill?.title}>
                      <img
                        aria-label={skill?.title}
                        title={skill?.title}
                        className={"w-7"}
                        src={skill?.src}
                        loading={"lazy"}
                        alt={skill?.title}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
