import { useState } from "react";

export const ExperienceComponent = () => {
  const [displayOption, setDisplayOption] = useState("companies");
  const handleOptionClick = (event, actionName) => {
    event.preventDefault();
    switch (actionName) {
      case "companies": {
        setDisplayOption("companies");
        break;
      }
      case "skills": {
        setDisplayOption("skills");
        break;
      }
      default: {
        setDisplayOption("companies");
        break;
      }
    }
  };
  return (
    <section
      id="experience"
      className={`w-full md:py-[10rem] grid gap-y-5 justify-center text-left bg-slate-900
          } `}
      //ref={(el) => (aboutRef = el)}
    >
      <section className="max-w-[1240px] mx-auto px-4 md:grid  sm:grid  xs:gap-y-2 sm:gap-y-5 md:gap-y-10 lg:gap-y-10 ">
        <div className="flex flex-col justify-start  xs:text-center sm:text-center md:text-center lg:text-center mx-auto  ">
          <h3 className=" lg:text-4xl md:text-3xl sm:text-2xl text-xl uppercase text-white py-2 border-b-2 border-b-[#ffbd59] pb-2">
            Experience
          </h3>
        </div>

        <ul
          className={
            "flex gap-x-28 text-gray-300 justify-evenly mx-auto space-x-[10rem] text-xl mb-20"
          }
        >
          <li
            className={`${displayOption === "companies" ? "border-b-2 border-b-[#ffbd59] pb-2" : ""}`}
            onClick={(e) => handleOptionClick(e, "companies")}
          >
            <button>Companies & Projects </button>
          </li>
          <li
            className={`${displayOption === "skills" ? "border-b-2 border-b-[#ffbd59]" : ""}`}
            onClick={(e) => handleOptionClick(e, "skills")}
          >
            <button>Skills</button>
          </li>
        </ul>

        {displayOption === "companies" ? (
          <>
            <ul className="max-w-[1240px] mx-auto px-4 md:grid md:grid-cols-2 sm:grid sm:grid-cols-2 xs:gap-x-0 sm:gap-x-0 ">
              <div className="grid space-y-2 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
                <div>
                  <h4 className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase">
                    Diconium Digital Solutions
                  </h4>
                  <h5 className="lg:text-2xl md:text-xl sm:text-lg text-lg text-white py-2 ">
                    Frontend developer
                  </h5>
                </div>
                <span className="text-gray-400 font-thin md:text-xl sm:text-xl xs:text-md  text-md grid gap-2 items-left xs:text-center sm:text-center md:text-left lg:text-left ">
                  Working in both internal and client projects.
                </span>
              </div>

              <ul className="flex gap-3 my-8 md:my-12 flex-wrap justify-center px-4 md:px-8 max-w-lg ">
                <li className="px-2 py-1 md:text-4xl text-[#ffbd59] rounded-lg   ">
                  React Typescript
                </li>
                <li className="px-2 py-1 md:text-md text-[#066ffa] content-center  ">
                  Angular / SAP Spartacus
                </li>
                <li className="px-2 py-1 md:text-3xl text-[#ffbd59]  ">
                  Three JS
                </li>

                <li className="px-2 py-1 md:text-lg text-[#066ffa]  ">AEM</li>

                <li className="px-2 py-1 md:text-lg  text-white  ">Blender</li>

                <li className="px-2 py-1 md:text-2xl text-[#ffbd59]  ">SCSS</li>

                <li className="px-2 py-1 md:text-2xl text-blue-500  ">
                  Scrum & Kanban
                </li>
                <li className="px-2 py-1 md:text-lg  text-[#066ffa]  ">
                  Kotlin
                </li>
                <li className="px-2 py-1 md:text-lg  text-[#004aad]  ">
                  Docker
                </li>
                <li className="px-2 py-1 md:text-2xl  text-white  ">Redux</li>
              </ul>
            </ul>

            <ul className="max-w-[1240px] mx-auto px-4 md:grid md:grid-cols-2 sm:grid sm:grid-cols-2 xs:gap-x-0 sm:gap-x-0 ">
              <div className="grid space-y-2 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
                <div>
                  <h4 className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase">
                    Capgemini Engineering
                  </h4>
                  <h5 className="lg:text-2xl md:text-xl sm:text-lg text-lg text-white py-2 ">
                    Full-stack developer
                  </h5>
                </div>
                <span className="text-gray-400 font-thin md:text-xl sm:text-xl xs:text-md  text-md grid gap-2 items-left xs:text-center sm:text-center md:text-left lg:text-left ">
                  - Working in both internal and client projects.
                </span>
              </div>

              <ul className="flex gap-3 my-8 md:my-12 flex-wrap justify-center px-4 md:px-8 max-w-lg ">
                <li className="px-2 py-1 md:text-md text-[#066ffa] content-center  select-none ">
                  iOS Swift
                </li>
                <li className="px-2 py-1 md:text-lg text-[#004aad] select-none ">
                  Redux
                </li>
                <li className="px-2 py-1 md:text-4xl text-[#ffbd59] rounded-lg   select-none ">
                  Angular
                </li>

                <li className="px-2 py-1 md:text-3xl text-[#ffbd59]   select-none">
                  Node JS
                </li>
              </ul>
            </ul>

            <ul className="max-w-[1240px] mx-auto px-4 md:grid md:grid-cols-2 sm:grid sm:grid-cols-2 xs:gap-x-0 sm:gap-x-0 ">
              <div className="grid space-y-2 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
                <div>
                  <h4 className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase">
                    Client Web Portfolio
                  </h4>
                  <h5 className="lg:text-2xl md:text-xl sm:text-lg text-lg text-white py-2 ">
                    Frontend developer
                  </h5>
                </div>
                <span className="text-gray-400 font-thin md:text-xl sm:text-xl xs:text-md  text-md grid gap-2 items-left xs:text-center sm:text-center md:text-left lg:text-left ">
                  - Analysed/Estimated, designed, developed and deployed the
                  whole website.
                </span>
              </div>

              <ul className="flex gap-3 my-8 md:my-12 flex-wrap justify-center px-4 md:px-8 max-w-lg ">
                <li className="px-2 py-1 md:text-md text-[#066ffa] content-center  select-none ">
                  Vite JS
                </li>
                <li className="px-2 py-1 md:text-4xl text-[#ffbd59] rounded-lg   select-none ">
                  React
                </li>

                <li className="px-2 py-1 md:text-3xl text-[#ffbd59]   select-none">
                  Tailwind CSS
                </li>
              </ul>
            </ul>

            <ul className="max-w-[1240px] mx-auto px-4 md:grid md:grid-cols-2 sm:grid sm:grid-cols-2 xs:gap-x-0 sm:gap-x-0 ">
              <div className="grid space-y-2 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
                <div>
                  <h4 className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase">
                    Client Internal Management Web Application
                  </h4>
                  <h5 className="lg:text-2xl md:text-xl sm:text-lg text-lg text-white py-2 ">
                    Full-stack developer
                  </h5>
                </div>
                <span className="text-gray-400 font-thin md:text-xl sm:text-xl xs:text-md  text-md grid gap-2 items-left xs:text-center sm:text-center md:text-left lg:text-left ">
                  - Analysed/Estimated, designed, developed and deployed the
                  whole website.
                </span>
              </div>

              <ul className="flex gap-3 my-8 md:my-12 flex-wrap justify-center px-4 md:px-8 max-w-lg ">
                <li className="px-2 py-1 md:text-4xl text-[#ffbd59] rounded-lg   select-none ">
                  React / Next JS
                </li>
                <li className="px-2 py-1 md:text-md text-[#066ffa] content-center  select-none ">
                  Material UI & Tailwind CSS
                </li>
                <li className="px-2 py-1 md:text-3xl text-[#ffbd59]   select-none">
                  Mongo DB
                </li>
                <li className="px-2 py-1 md:text-3xl text-[#ffbd59]   select-none">
                  Typescript
                </li>
                <li className="px-2 py-1 md:text-3xl text-[#ffbd59]   select-none">
                  AWS
                </li>
              </ul>
            </ul>
          </>
        ) : (
          <section></section>
        )}
      </section>
    </section>
  );
};
