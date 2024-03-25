import { useState } from "react";

export const ExperienceComponent = () => {
  return (
    <section
      id="experience"
      className={`w-full md:py-[10rem] grid gap-y-5 justify-center text-left bg-slate-900
          } `}
      //ref={(el) => (aboutRef = el)}
    >
      <section className="max-w-[1240px] mx-auto px-4 md:grid  sm:grid  xs:gap-y-2 sm:gap-y-5 md:gap-y-10 lg:gap-y-10 ">
        <div className="flex flex-col justify-start  xs:text-center sm:text-center md:text-center lg:text-center mx-auto  ">
          <h3 className=" lg:text-4xl md:text-3xl sm:text-2xl text-xl uppercase text-white py-2 border-b-2 border-b-[#ffbd59] mb-2">
            Experience
          </h3>
        </div>

        <section
          className={
            "grid grid-rows-4  gap-10 xs:grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2"
          }
        >
          <ul className="max-w-lg  p-4 grid bg-gray-800/60 rounded-lg  transition duration-700 ease-in-out hover:scale-[1.05]">
            <div className="grid space-y-2 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
              <div>
                <h4 className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase">
                  Diconium Digital Solutions
                </h4>
                <h5 className="lg:text-2xl md:text-xl sm:text-lg text-lg text-white py-2 ">
                  Frontend developer
                </h5>
              </div>

              <div className="text-gray-400 font-thin md:text-lg sm:text-md xs:text-sm  text-sm grid gap-2 items-left xs:text-center sm:text-center md:text-left lg:text-left ">
                Working in both internal and client projects. Developing good
                quality code, unit testing, version control, handling
                deployments. Following the best practices and guidelines for
                code creation.
              </div>

              <ul className="flex gap-3 flex-wrap justify-left items-center text-xs max-w-md pt-4">
                <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700   ">
                  React Typescript
                </li>
                <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700 content-center  ">
                  Angular / SAP Spartacus
                </li>
                <li className="px-2 py-1  rounded-lg bg-gray-200 text-gray-700  ">
                  Three JS
                </li>

                <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700  ">
                  AEM
                </li>

                <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700  ">
                  Blender
                </li>

                <li className="px-2 py-1 rounded-lg  bg-gray-200 text-gray-700  ">
                  SCSS
                </li>

                <li className="px-2 py-1 rounded-lg  bg-gray-200 text-gray-700 ">
                  Scrum & Kanban
                </li>
                <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700  ">
                  Kotlin
                </li>
                <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700 ">
                  Docker
                </li>
                <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700 ">
                  Redux
                </li>
              </ul>
            </div>
          </ul>

          <ul className="max-w-lg  p-4 grid bg-gray-800/60 rounded-lg transition duration-700 ease-in-out hover:scale-[1.05]">
            <div className="grid space-y-4 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
              <div>
                <h4 className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase">
                  Capgemini Engineering
                </h4>
                <h5 className="lg:text-2xl md:text-xl sm:text-lg text-lg text-white py-2 ">
                  Full-stack developer
                </h5>
              </div>
              <div className="text-gray-400 font-thin md:text-xl sm:text-xl xs:text-md  text-md grid gap-2 items-left xs:text-center sm:text-center md:text-left lg:text-left ">
                Working in several projects with state of the art technologies.
              </div>

              <ul className="flex gap-3 flex-wrap justify-left items-center text-xs max-w-xs pt-4">
                <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700   ">
                  iOS Swift
                </li>
                <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700 content-center  ">
                  Redux
                </li>
                <li className="px-2 py-1  rounded-lg bg-gray-200 text-gray-700  ">
                  Angular
                </li>

                <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700  ">
                  Node JS
                </li>
              </ul>
            </div>
          </ul>

          <ul className="max-w-lg  p-4 grid bg-gray-800/60 rounded-lg transition duration-700 ease-in-out hover:scale-[1.05]">
            <div className="grid space-y-4 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
              <div>
                <h4 className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase">
                  Client Web Portfolio
                </h4>
                <h5 className="lg:text-2xl md:text-xl sm:text-lg text-lg text-white py-2 ">
                  Frontend developer
                </h5>
              </div>
              <div className="text-gray-400 font-thin md:text-xl sm:text-xl xs:text-md  text-md grid gap-2 items-left xs:text-center sm:text-center md:text-left lg:text-left ">
                Analysed the requirements, estimated the core functionalities,
                designed the layout, developed and deployed the whole website.
              </div>

              <ul className="flex gap-3 flex-wrap justify-left items-center text-xs max-w-sm pt-4">
                <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700   ">
                  Vite JS
                </li>
                <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700 content-center  ">
                  React
                </li>
                <li className="px-2 py-1  rounded-lg bg-gray-200 text-gray-700  ">
                  Tailwind CSS
                </li>
              </ul>
            </div>
          </ul>

          <ul className="max-w-lg  p-4 grid bg-gray-800/60 rounded-lg transition duration-700 ease-in-out hover:scale-[1.05]">
            <div className="grid space-y-4 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
              <div>
                <h4 className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase">
                  Client Web Application
                </h4>
                <h5 className="lg:text-2xl md:text-xl sm:text-lg text-lg text-white py-2 ">
                  Frontend developer
                </h5>
              </div>
              <div className="text-gray-400 font-thin md:text-xl sm:text-xl xs:text-md  text-md grid gap-2 items-left xs:text-center sm:text-center md:text-left lg:text-left ">
                Analysed the client's needs and developed a well structured and
                efficient solution.
              </div>

              <ul className="flex gap-3 flex-wrap justify-left items-center text-xs max-w-md pt-4">
                <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700   ">
                  React / Next JS
                </li>
                <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700 content-center  ">
                  Material UI & Tailwind CSS
                </li>
                <li className="px-2 py-1  rounded-lg bg-gray-200 text-gray-700  ">
                  Mongo DB
                </li>
                <li className="px-2 py-1  rounded-lg bg-gray-200 text-gray-700  ">
                  Typescript
                </li>
                <li className="px-2 py-1  rounded-lg bg-gray-200 text-gray-700  ">
                  AWS
                </li>
              </ul>
            </div>
          </ul>
        </section>
      </section>
    </section>
  );
};
