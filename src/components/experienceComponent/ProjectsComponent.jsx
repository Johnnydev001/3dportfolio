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
            <div className="text-center text-gray-400 lg:text-lg md:text-lg sm:text-lg xs:text-md text-md grid gap-2 items-left font-thin">
              The main goal was to showcase the professional career of an
              orthopedic doctor in a single page web application.
            </div>
            <ul className="flex gap-3 items-center text-xs justify-center pt-6 content-center border-t-[0.5px] sm:grid sm:grid-cols-3 sm:grid-rows-2">
              <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700 text-center ">
                Vite JS
              </li>
              <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700 text-center  ">
                React
              </li>
              <li className="px-2 py-1  rounded-lg bg-gray-200 text-gray-700 text-center ">
                Tailwind CSS
              </li>
            </ul>
          </div>
        </ul>
        <ul className="bg-[url('/imgs/waves.png')] bg-cover bg-no-repeat bg-center border-[1px] border-slate-700 max-w-lg  p-4 grid  rounded-lg transition duration-700 ease-in-out hover:scale-[1.05] ">
          <div className="grid space-y-4 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
            <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase text-center">
              Client Internal Web Application
            </p>
            <div className="text-center text-gray-400 font-thin lg:text-lg md:text-lg sm:text-lg xs:text-md grid gap-2 items-left  ">
              The client needed a secure and easy-to-use internal application to
              manage customers, employees and time-tracking.
            </div>
            <ul className=" flex gap-3 items-center text-xs justify-center pt-6 content-center border-t-[0.5px] sm:grid sm:grid-cols-4 sm:grid-rows-2">
              <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700  text-center ">
                Next JS
              </li>
              <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700 text-center  ">
                Material UI
              </li>
              <li className="px-2 py-1  rounded-lg bg-gray-200 text-gray-700 text-center ">
                Mongo DB
              </li>
              <li className="px-2 py-1  rounded-lg bg-gray-200 text-gray-700  text-center">
                Typescript
              </li>
              <li className="px-2 py-1  rounded-lg bg-gray-200 text-gray-700 text-center  ">
                AWS
              </li>
            </ul>
          </div>
        </ul>
        <ul className="bg-[url('/imgs/waves.png')] bg-cover bg-no-repeat bg-center border-[1px] border-slate-700 max-w-lg  p-4 grid  rounded-lg transition duration-700 ease-in-out hover:scale-[1.05] ">
          <div className="grid space-y-4 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
            <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase text-center">
              Personal Web Portfolio (Current version)
            </p>
            <div className="text-center text-gray-400 font-thin lg:text-lg md:text-lg sm:text-lg xs:text-md grid gap-2 items-left  ">
              In this newer version, I decided to use my recent acquired
              knowledge in 3D development to make a more interactive and
              engaging experience.
            </div>
            <ul className="flex gap-3 items-center text-xs justify-center pt-6 content-center border-t-[0.5px] sm:grid sm:grid-cols-4 sm:grid-rows-2">
              <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700 text-center  ">
                AstroJS
              </li>
              <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700 text-center  ">
                React
              </li>
              <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700 text-center  ">
                Three JS
              </li>
              <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700 text-center  ">
                Blender
              </li>
              <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700 text-center  ">
                Tailwind CSS
              </li>
              <li className="px-2 py-1  rounded-lg bg-gray-200 text-gray-700  text-center">
                GSAP
              </li>
              <li className="px-2 py-1  rounded-lg bg-gray-200 text-gray-700 text-center ">
                Typescript
              </li>
              <li className="px-2 py-1  rounded-lg bg-gray-200 text-gray-700 text-center ">
                Netlify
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
            <div className="text-center text-gray-400 font-thin lg:text-lg md:text-lg sm:text-lg xs:text-md grid gap-2 items-left  ">
              Idealized and developed a simple single page web application that
              gave insight about my professional career as a software developer,
              my main skills and my education thus far.
            </div>
            <ul className="flex gap-3 items-center text-xs justify-center pt-6 content-center border-t-[0.5px] sm:grid sm:grid-cols-4 sm:grid-rows-2">
              <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700 text-center  ">
                Angular
              </li>
              <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700 text-center  ">
                Boostrap
              </li>
              <li className="px-2 py-1  rounded-lg bg-gray-200 text-gray-700 text-center ">
                GSAP
              </li>
              <li className="px-2 py-1  rounded-lg bg-gray-200 text-gray-700 text-center ">
                Typescript
              </li>
              <li className="px-2 py-1  rounded-lg bg-gray-200 text-gray-700 text-center ">
                Netlify
              </li>
            </ul>
          </div>
        </ul>
      </section>
    </section>
  );
}
