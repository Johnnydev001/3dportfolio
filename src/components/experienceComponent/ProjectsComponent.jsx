import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function ProjectsComponent() {
  let projectsRef = useRef(null);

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
        Projects
      </h4>
      <section
        className={
          "grid xs:grid-rows-2 sm:grid-rows-2 md:grid-rows-1 gap-10 xs:grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 justify-center justify-items-center"
        }
      >
        <ul className="bg-[url('/imgs/waves.png')] bg-cover bg-no-repeat bg-center border-[1px] border-slate-700 max-w-lg  p-4 grid  rounded-lg transition duration-700 ease-in-out hover:scale-[1.05] ">
          <div className="grid space-y-4 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
            <div>
              <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase text-center">
                Client Professional Web Portfolio
              </p>
            </div>
            <div className="text-center text-white lg:text-lg md:text-lg sm:text-lg xs:text-md text-md grid gap-2 items-left font-thin">
              The main goal was to showcase the professional career of an
              orthopedic doctor in a single page web application.
            </div>
            <ul className="flex gap-2 items-center text-xs justify-center content-center  ">
              <li className="p-1 hover:scale-125 duration-300">
                <img
                  aria-label={"Vite JS"}
                  title={"Vite JS"}
                  className={"w-8"}
                  src={"/icons/vite.svg"}
                  loading={"lazy"}
                  alt={"Vite"}
                />
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <img
                  aria-label={"React"}
                  title={"React"}
                  className={"w-8"}
                  src={"/icons/react.svg"}
                  loading={"lazy"}
                  alt={"React"}
                />
              </li>
              <li className="p-1 hover:scale-125 duration-300 ">
                <img
                  aria-label={"Tailwind CSS"}
                  title={"Tailwind CSS"}
                  className={"w-8"}
                  src={"/icons/tailwindcss.svg"}
                  loading={"lazy"}
                  alt={"Tailwind CSS"}
                />
              </li>
            </ul>
          </div>
        </ul>
        <ul className="bg-[url('/imgs/waves.png')] bg-cover bg-no-repeat bg-center border-[1px] border-slate-700 max-w-lg  p-4 grid  rounded-lg transition duration-700 ease-in-out hover:scale-[1.05] ">
          <div className="grid space-y-4 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
            <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase text-center">
              Client Internal Web Application
            </p>
            <div className="text-center text-white font-thin lg:text-lg md:text-lg sm:text-lg xs:text-md grid gap-2 items-left  ">
              The client needed a secure and easy-to-use internal application to
              manage customers, employees and time-tracking.
            </div>
            <ul className="flex gap-2 items-center text-xs justify-center content-center ">
              <li className="p-1 hover:scale-125 duration-300">
                <img
                  aria-label={"Material UI"}
                  title={"Material UI"}
                  className={"w-8"}
                  src={"/icons/material.svg"}
                  loading={"lazy"}
                  alt={"Material UI"}
                />
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <img
                  aria-label={"Mongo DB"}
                  title={"Mongo DB"}
                  className={"w-8"}
                  src={"/icons/mongo.svg"}
                  loading={"lazy"}
                  alt={"Mongo DB"}
                />
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <img
                  aria-label={"Typescript"}
                  title={"Typescript"}
                  className={"w-8"}
                  src={"/icons/typescript.svg"}
                  loading={"lazy"}
                  alt={"Typescript"}
                />
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <img
                  aria-label={"AWS"}
                  title={"AWS"}
                  className={"w-8"}
                  src={"/icons/aws.svg"}
                  loading={"lazy"}
                  alt={"AWS"}
                />
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <img
                  aria-label={"Next JS"}
                  title={"Next JS"}
                  className={"w-8"}
                  src={"/icons/next.svg"}
                  loading={"lazy"}
                  alt={"Next JS"}
                />
              </li>
            </ul>
          </div>
        </ul>
        <ul className="bg-[url('/imgs/waves.png')] bg-cover bg-no-repeat bg-center border-[1px] border-slate-700 max-w-lg  p-4 grid  rounded-lg transition duration-700 ease-in-out hover:scale-[1.05] ">
          <div className="grid space-y-4 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
            <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase text-center">
              Personal Web Portfolio (Current version)
            </p>
            <div className="text-center text-white font-thin lg:text-lg md:text-lg sm:text-lg xs:text-md grid gap-2 items-left  ">
              In this newer version, I decided to use my recent acquired
              knowledge in 3D development to make a more interactive and
              engaging experience.
            </div>
            <ul className="flex gap-2 items-center text-xs justify-center content-center  ">
              <li className="p-1 hover:scale-125 duration-300">
                <img
                  aria-label={"Astro JS"}
                  title={"Astro JS"}
                  className={"w-8"}
                  src={"/icons/astro.svg"}
                  loading={"lazy"}
                  alt={"Astro JS"}
                />
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <img
                  aria-label={"React"}
                  title={"React"}
                  className={"w-8"}
                  src={"/icons/react.svg"}
                  loading={"lazy"}
                  alt={"React"}
                />
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <img
                  aria-label={"Three JS"}
                  title={"Three JS"}
                  className={"w-8"}
                  src={"/icons/threejs.svg"}
                  loading={"lazy"}
                  alt={"Three JS"}
                />
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <img
                  aria-label={"Blender"}
                  title={"Blender"}
                  className={"w-8"}
                  src={"/icons/blender.svg"}
                  loading={"lazy"}
                  alt={"Blender"}
                />
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <img
                  aria-label={"Tailwind CSS"}
                  title={"Tailwind CSS"}
                  className={"w-8"}
                  src={"/icons/tailwindcss.svg"}
                  loading={"lazy"}
                  alt={"Tailwind CSS"}
                />
              </li>

              <li className="p-1 hover:scale-125 duration-300">
                <img
                  aria-label={"Typescript"}
                  title={"Typescript"}
                  className={"w-8"}
                  src={"/icons/typescript.svg"}
                  loading={"lazy"}
                  alt={"Typescript"}
                />
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <img
                  aria-label={"Netlify"}
                  title={"Netlify"}
                  className={"w-8"}
                  src={"/icons/netlify.svg"}
                  loading={"lazy"}
                  alt={"Netlify"}
                />
              </li>
            </ul>
          </div>
        </ul>
        <ul className="bg-[url('/imgs/waves.png')] bg-cover bg-no-repeat bg-center border-[1px] border-slate-700 max-w-lg  p-4 grid  rounded-lg transition duration-700 ease-in-out hover:scale-[1.05] ">
          <div className="grid space-y-4 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
            <div>
              <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase text-center">
                Personal Web Portfolio (Old version)
              </p>
            </div>
            <div className="text-center text-white font-thin lg:text-lg md:text-lg sm:text-lg xs:text-md grid gap-2 items-left  ">
              Idealized and developed a simple single page web application that
              gave insight about my professional career as a software developer,
              my main skills and my education thus far.
            </div>
            <ul className="flex gap-2 items-center text-xs justify-center content-center ">
              <li className="p-1 hover:scale-125 duration-300">
                <img
                  aria-label={"Angular"}
                  title={"Angular"}
                  className={"w-8"}
                  src={"/icons/angular.svg"}
                  loading={"lazy"}
                  alt={"Angular"}
                />
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <img
                  aria-label={"Bootstrap"}
                  title={"Bootstrap"}
                  className={"w-8"}
                  src={"/icons/bootstrap.svg"}
                  loading={"lazy"}
                  alt={"Bootstrap"}
                />
              </li>

              <li className="p-1 hover:scale-125 duration-300">
                <img
                  aria-label={"Typescript"}
                  title={"Typescript"}
                  className={"w-8"}
                  src={"/icons/typescript.svg"}
                  loading={"lazy"}
                  alt={"Typescript"}
                />
              </li>
              <li className="p-1 hover:scale-125 duration-300">
                <img
                  aria-label={"Netlify"}
                  title={"Netlify"}
                  className={"w-8"}
                  src={"/icons/netlify.svg"}
                  loading={"lazy"}
                  alt={"Netlify"}
                />
              </li>
            </ul>
          </div>
        </ul>
      </section>
    </section>
  );
}
