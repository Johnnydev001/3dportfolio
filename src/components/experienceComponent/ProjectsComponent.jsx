import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useTranslation } from "react-i18next";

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
  return (
    <section
      ref={(el) => (projectsRef = el)}
      className={
        "max-w-[1240px] mx-auto px-4 md:grid  sm:grid  xs:gap-y-2 sm:gap-y-5 md:gap-y-10 lg:gap-y-10 sm:py-[5rem] md:py-[10rem] bg-cover bg-center bg-no-repeat "
      }
    >
      <h4 className="flex flex-col justify-start xs:text-center sm:text-center md:text-center lg:text-center mx-auto  lg:text-4xl md:text-3xl sm:text-2xl text-xl uppercase text-white py-2 border-b-2 border-b-[#ffbd59] mb-2">
        {t("projects.title")}
      </h4>
      <section
        className={
          "grid  sm:grid-rows-2 sm:grid-cols-1 md:grid-rows-1 md:grid-cols-2 lg:grid-rows-1 lg:grid-cols-2 gap-10 xs:grid-cols-1  justify-center justify-items-center"
        }
      >
        <ul className="bg-[url('/imgs/waves.png')] bg-cover bg-no-repeat bg-center border-[1px] border-slate-700 max-w-lg  p-4 grid  rounded-lg transition duration-700 ease-in-out hover:scale-[1.05] ">
          <div className="grid space-y-4 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
            <div>
              <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase text-center">
                {t("projects.pon.title")}
              </p>
            </div>
            <div className="text-center text-white lg:text-lg md:text-lg sm:text-lg xs:text-md text-md grid gap-2 items-left font-thin">
              {t("projects.pon.subTitle")}
            </div>
            <ul className="flex gap-2 items-center text-xs justify-center content-center  ">
              <li className="p-1 hover:scale-125 duration-300">
                <a href={"https://vitejs.dev/"}>
                  <img
                    aria-label={"Vite JS"}
                    title={"Vite JS"}
                    className={"w-8"}
                    src={"/icons/vite.svg"}
                    loading={"lazy"}
                    alt={"Vite"}
                  />
                </a>
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <a href={"https://reactjs.org/"}>
                  <img
                    aria-label={"React"}
                    title={"React"}
                    className={"w-8"}
                    src={"/icons/react.svg"}
                    loading={"lazy"}
                    alt={"React"}
                  />
                </a>
              </li>
              <li className="p-1 hover:scale-125 duration-300 ">
                <a href={"https://tailwindcss.com/"}>
                  <img
                    aria-label={"Tailwind CSS"}
                    title={"Tailwind CSS"}
                    className={"w-8"}
                    src={"/icons/tailwindcss.svg"}
                    loading={"lazy"}
                    alt={"Tailwind CSS"}
                  />
                </a>
              </li>
            </ul>
          </div>
        </ul>
        <ul className="bg-[url('/imgs/waves.png')] bg-cover bg-no-repeat bg-center border-[1px] border-slate-700 max-w-lg  p-4 grid  rounded-lg transition duration-700 ease-in-out hover:scale-[1.05] ">
          <div className="grid space-y-4 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
            <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase text-center">
              {t("projects.cmasroc.title")}
            </p>
            <div className="text-center text-white font-thin lg:text-lg md:text-lg sm:text-lg xs:text-md grid gap-2 items-left  ">
              {t("projects.cmasroc.subTitle")}
            </div>
            <ul className="flex gap-2 items-center text-xs justify-center content-center ">
              <li className="p-1 hover:scale-125 duration-300">
                <a href={"https://mui.com/"}>
                  <img
                    aria-label={"Material UI"}
                    title={"Material UI"}
                    className={"w-8"}
                    src={"/icons/material.svg"}
                    loading={"lazy"}
                    alt={"Material UI"}
                  />
                </a>
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <a href={"https://aws.amazon.com/"}>
                  <img
                    aria-label={"AWS"}
                    title={"AWS"}
                    className={"w-8"}
                    src={"/icons/aws.svg"}
                    loading={"lazy"}
                    alt={"AWS"}
                  />
                </a>
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <a href={"https://www.mongodb.com/"}>
                  <img
                    aria-label={"Mongo DB"}
                    title={"Mongo DB"}
                    className={"w-8"}
                    src={"/icons/mongo.svg"}
                    loading={"lazy"}
                    alt={"Mongo DB"}
                  />
                </a>
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <a href={"https://www.typescriptlang.org/"}>
                  <img
                    aria-label={"Typescript"}
                    title={"Typescript"}
                    className={"w-8"}
                    src={"/icons/typescript.svg"}
                    loading={"lazy"}
                    alt={"Typescript"}
                  />
                </a>
              </li>

              <li className="p-1 hover:scale-125 duration-300">
                <a href={"https://nextjs.org/"}>
                  <img
                    aria-label={"Next JS"}
                    title={"Next JS"}
                    className={"w-8"}
                    src={"/icons/next.svg"}
                    loading={"lazy"}
                    alt={"Next JS"}
                  />
                </a>
              </li>
            </ul>
          </div>
        </ul>
        <ul className="bg-[url('/imgs/waves.png')] bg-cover bg-no-repeat bg-center border-[1px] border-slate-700 max-w-lg  p-4 grid  rounded-lg transition duration-700 ease-in-out hover:scale-[1.05] ">
          <div className="grid space-y-4 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
            <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase text-center">
              {t("projects.portfolioOld.title")}
            </p>
            <div className="text-center text-white font-thin lg:text-lg md:text-lg sm:text-lg xs:text-md grid gap-2 items-left  ">
              {t("projects.portfolioOld.subTitle")}
            </div>
            <ul className="flex gap-2 items-center text-xs justify-center content-center  ">
              <li className="p-1 hover:scale-125 duration-300">
                <a href={"https://astro.build/"}>
                  <img
                    aria-label={"Astro JS"}
                    title={"Astro JS"}
                    className={"w-8"}
                    src={"/icons/astro.svg"}
                    loading={"lazy"}
                    alt={"Astro JS"}
                  />
                </a>
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <a href={"https://reactjs.org/"}>
                  <img
                    aria-label={"React"}
                    title={"React"}
                    className={"w-8"}
                    src={"/icons/react.svg"}
                    loading={"lazy"}
                    alt={"React"}
                  />
                </a>
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <a href={"https://threejs.org/"}>
                  <img
                    aria-label={"Three JS"}
                    title={"Three JS"}
                    className={"w-8"}
                    src={"/icons/threejs.svg"}
                    loading={"lazy"}
                    alt={"Three JS"}
                  />
                </a>
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <a href={"https://www.blender.org/"}>
                  <img
                    aria-label={"Blender"}
                    title={"Blender"}
                    className={"w-8"}
                    src={"/icons/blender.svg"}
                    loading={"lazy"}
                    alt={"Blender"}
                  />
                </a>
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <a href={"https://tailwindcss.com/"}>
                  <img
                    aria-label={"Tailwind CSS"}
                    title={"Tailwind CSS"}
                    className={"w-8"}
                    src={"/icons/tailwindcss.svg"}
                    loading={"lazy"}
                    alt={"Tailwind CSS"}
                  />
                </a>
              </li>

              <li className="p-1 hover:scale-125 duration-300">
                <a href={"https://www.typescriptlang.org/"}>
                  <img
                    aria-label={"Typescript"}
                    title={"Typescript"}
                    className={"w-8"}
                    src={"/icons/typescript.svg"}
                    loading={"lazy"}
                    alt={"Typescript"}
                  />
                </a>
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <a href={"https://www.netlify.com/"}>
                  <img
                    aria-label={"Netlify"}
                    title={"Netlify"}
                    className={"w-8"}
                    src={"/icons/netlify.svg"}
                    loading={"lazy"}
                    alt={"Netlify"}
                  />
                </a>
              </li>
            </ul>
          </div>
        </ul>
        <ul className="bg-[url('/imgs/waves.png')] bg-cover bg-no-repeat bg-center border-[1px] border-slate-700 max-w-lg  p-4 grid  rounded-lg transition duration-700 ease-in-out hover:scale-[1.05] ">
          <div className="grid space-y-4 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
            <div>
              <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase text-center">
                {t("projects.portfolioNew.title")}
              </p>
            </div>
            <div className="text-center text-white font-thin lg:text-lg md:text-lg sm:text-lg xs:text-md grid gap-2 items-left  ">
              {t("projects.portfolioNew.subTitle")}
            </div>
            <ul className="flex gap-2 items-center text-xs justify-center content-center ">
              <li className="p-1 hover:scale-125 duration-300">
                <a href={"https://angular.io/"}>
                  <img
                    aria-label={"Angular"}
                    title={"Angular"}
                    className={"w-8"}
                    src={"/icons/angular.svg"}
                    loading={"lazy"}
                    alt={"Angular"}
                  />
                </a>
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <a href={"https://getbootstrap.com/"}>
                  <img
                    aria-label={"Bootstrap"}
                    title={"Bootstrap"}
                    className={"w-8"}
                    src={"/icons/bootstrap.svg"}
                    loading={"lazy"}
                    alt={"Bootstrap"}
                  />
                </a>
              </li>

              <li className="p-1 hover:scale-125 duration-300">
                <a href={"https://www.typescriptlang.org/"}>
                  <img
                    aria-label={"Typescript"}
                    title={"Typescript"}
                    className={"w-8"}
                    src={"/icons/typescript.svg"}
                    loading={"lazy"}
                    alt={"Typescript"}
                  />
                </a>
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <a href={"https://www.netlify.com/"}>
                  <img
                    aria-label={"Netlify"}
                    title={"Netlify"}
                    className={"w-8"}
                    src={"/icons/netlify.svg"}
                    loading={"lazy"}
                    alt={"Netlify"}
                  />
                </a>
              </li>
            </ul>
          </div>
        </ul>
      </section>
    </section>
  );
}
