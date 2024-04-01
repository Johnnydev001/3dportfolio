import { useState } from "react";
import { MyComponent } from "@components/SkillsComponent.jsx";

export const ExperienceComponent = () => {
  return (
    <section
      id="experience"
      className={`w-full  sm:py-[5rem] md:py-[10rem] grid gap-y-5 justify-center text-left bg-slate-900
          } `}
      //ref={(el) => (aboutRef = el)}
    >
      <section className="max-w-[1240px] mx-auto px-4 md:grid  sm:grid  xs:gap-y-2 sm:gap-y-5 md:gap-y-10 lg:gap-y-10 ">
        <h3 className="flex flex-col justify-start  xs:text-center sm:text-center md:text-center lg:text-center mx-auto  lg:text-4xl md:text-3xl sm:text-2xl text-xl uppercase text-white py-2 border-b-2 border-b-[#ffbd59] mb-2">
          Experience
        </h3>

        <section
          className={
            "grid grid-rows-2 gap-10 xs:grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2"
          }
        >
          <ul className="max-w-lg  p-4 grid bg-gray-800/60 rounded-lg  transition duration-700 ease-in-out hover:scale-[1.05] hover:bg-gray-800/90">
            <div className="grid space-y-2 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
              <div>
                <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase text-center">
                  Diconium Digital Solutions
                </p>
                <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-white py-2 text-center ">
                  Frontend developer
                </p>
              </div>

              <div className=" text-gray-400 font-thin md:text-lg sm:text-md xs:text-sm  text-sm grid gap-2 items-left text-center ">
                Worked in B2B and B2C client projects. Worked in internal
                research projects. Attended coding workshops. Taught about
                certain technologies. Attended German course classes. Wrote
                technical articles.
              </div>

              <ul className="grid grid-cols-4 grid-rows-2 gap-3 sm:gap-1 xs:gap-1 md:gap-1 lg:gap-2 items-center xs:text-[0.45rem] sm:text-[0.6rem] md:text-xs lg:text-sm justify-between pt-4 ">
                <li className="p-1 rounded-lg bg-gray-200 text-gray-700 text-center">
                  React
                </li>
                <li className="p-1 rounded-lg bg-gray-200 text-gray-700  text-center  ">
                  Angular
                </li>
                <li className="p-1  rounded-lg bg-gray-200 text-gray-700  text-center ">
                  ThreeJS
                </li>

                <li className="p-1 rounded-lg bg-gray-200 text-gray-700  text-center ">
                  AEM
                </li>

                <li className="p-1 rounded-lg  bg-gray-200 text-gray-700 text-center  ">
                  SCSS
                </li>

                <li className="p-1 rounded-lg  bg-gray-200 text-gray-700 text-center ">
                  Scrum
                </li>

                <li className="p-1 rounded-lg  bg-gray-200 text-gray-700  text-center">
                  Kanban
                </li>
                <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700  text-center ">
                  Kotlin
                </li>
                <li className="p-1 rounded-lg bg-gray-200 text-gray-700  text-center">
                  Azure DevOps
                </li>
                <li className="p-1 rounded-lg bg-gray-200 text-gray-700  text-center">
                  Docker
                </li>
                <li className="p-1 rounded-lg bg-gray-200 text-gray-700  text-center">
                  Redux
                </li>
              </ul>
            </div>
          </ul>

          <ul className="max-w-lg  p-4 grid bg-gray-800/60 rounded-lg  transition duration-700 ease-in-out hover:scale-[1.05] hover:bg-gray-800/90">
            <div className="grid space-y-4 text-center mx-auto items-center content-center ">
              <div>
                <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase">
                  Capgemini Engineering
                </p>
                <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-white py-2 ">
                  Full-stack developer
                </p>
              </div>
              <div className="text-gray-400 font-thin md:text-xl sm:text-xl xs:text-md  text-md grid gap-2 items-left text-center ">
                Worked in several client projects, from backend to frontend and
                mobile development. Worked in an internal project. Attended
                French course classes.
              </div>

              <ul className="grid grid-cols-4 grid-rows-2 gap-3 sm:gap-1 xs:gap-1 md:gap-1 lg:gap-2 items-center xs:text-[0.45rem] sm:text-[0.6rem] md:text-xs lg:text-sm justify-between pt-4 ">
                <li className="p-1 rounded-lg bg-gray-200 text-gray-700 text-center  ">
                  Swift
                </li>
                <li className="p-1 rounded-lg bg-gray-200 text-gray-700  text-center">
                  Redux
                </li>
                <li className="p-1  rounded-lg bg-gray-200 text-gray-700  text-center ">
                  Angular
                </li>

                <li className="p-1 rounded-lg bg-gray-200 text-gray-700  text-center ">
                  NodeJS
                </li>
              </ul>
            </div>
          </ul>

          <ul className="max-w-lg  p-4 grid bg-gray-800/60 rounded-lg  transition duration-700 ease-in-out hover:scale-[1.05] hover:bg-gray-800/90">
            <div className="grid space-y-4 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
              <div>
                <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase text-center">
                  Client Web Portfolio
                </p>
                <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-white py-2 text-center">
                  Frontend developer
                </p>
              </div>
              <div className="text-center text-gray-400 font-thin md:text-xl sm:text-xl xs:text-md  text-md grid gap-2 items-left ">
                Analysed the requirements, estimated the core functionalities,
                designed the layout, developed and deployed the whole website.
              </div>

              {/*<ul className="flex gap-3 items-center text-xs justify-center pt-4 content-center">*/}
              {/*  <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700   ">*/}
              {/*    Vite JS*/}
              {/*  </li>*/}
              {/*  <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700 content-center  ">*/}
              {/*    React*/}
              {/*  </li>*/}
              {/*  <li className="px-2 py-1  rounded-lg bg-gray-200 text-gray-700  ">*/}
              {/*    Tailwind CSS*/}
              {/*  </li>*/}
              {/*</ul>*/}
            </div>
          </ul>

          <ul className="max-w-lg  p-4 grid bg-gray-800/60 rounded-lg  transition duration-700 ease-in-out hover:scale-[1.05] hover:bg-gray-800/90">
            <div className="grid space-y-4 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
              <div>
                <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase text-center">
                  Client Web Application
                </p>
                <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-white py-2 text-center">
                  Frontend developer
                </p>
              </div>
              <div className="text-center text-gray-400 font-thin md:text-xl sm:text-xl xs:text-md  text-md grid gap-2 items-left  ">
                Analysed the client's needs and developed a well structured and
                efficient solution.
              </div>

              {/*<ul className="flex gap-3 items-center text-xs justify-center pt-4 content-center">*/}
              {/*  <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700   ">*/}
              {/*    React / Next JS*/}
              {/*  </li>*/}
              {/*  <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700 content-center  ">*/}
              {/*    Material UI & Tailwind CSS*/}
              {/*  </li>*/}
              {/*  <li className="px-2 py-1  rounded-lg bg-gray-200 text-gray-700  ">*/}
              {/*    Mongo DB*/}
              {/*  </li>*/}
              {/*  <li className="px-2 py-1  rounded-lg bg-gray-200 text-gray-700  ">*/}
              {/*    Typescript*/}
              {/*  </li>*/}
              {/*  <li className="px-2 py-1  rounded-lg bg-gray-200 text-gray-700  ">*/}
              {/*    AWS*/}
              {/*  </li>*/}
              {/*</ul>*/}
            </div>
          </ul>
        </section>
      </section>

      <section
        className={
          "max-w-[1240px] mx-auto px-4 md:grid  sm:grid  xs:gap-y-2 sm:gap-y-5 md:gap-y-10 lg:gap-y-10"
        }
      >
        <MyComponent />
      </section>
    </section>
  );
};
