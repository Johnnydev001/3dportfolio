export const FreelanceComponent = () => {
  return (
    <section
      className={
        "grid grid-rows-2 gap-10 xs:grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 justify-center justify-items-center"
      }
    >
      <ul className="max-w-lg  p-4 grid bg-gray-800/60 rounded-lg  transition duration-700 ease-in-out hover:scale-[1.05] hover:bg-gray-800/90">
        <div className="grid space-y-4 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
          <div>
            <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase text-center">
              Client Professional Web Portfolio
            </p>
            <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-white py-2 text-center">
              Frontend developer & UI designer
            </p>
          </div>
          <div className="text-center text-gray-400 font-thin md:text-xl sm:text-xl xs:text-md  text-md grid gap-2 items-left ">
            Analysed the requirements, estimated the core functionalities,
            designed the layout, developed and deployed the whole single page
            application.
          </div>
          <ul className="flex gap-3 items-center text-xs justify-center pt-4 content-center">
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
      <ul className="max-w-lg  p-4 grid bg-gray-800/60 rounded-lg  transition duration-700 ease-in-out hover:scale-[1.05] hover:bg-gray-800/90">
        <div className="grid space-y-4 xs:text-center sm:text-center md:text-left lg:text-left mx-auto items-center content-center ">
          <div>
            <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-[#ffbd59] py-2 uppercase text-center">
              Client Internal Web Application
            </p>
            <p className="lg:text-2xl md:text-xl sm:text-lg text-lg text-white py-2 text-center">
              Frontend developer
            </p>
          </div>
          <div className="text-center text-gray-400 font-thin md:text-xl sm:text-xl xs:text-md  text-md grid gap-2 items-left  ">
            Discussed the client's needs, designed the layout for the different
            pages, wrote both frontend and backend code, handled authentication
            and security measures, regression tested the functionalities and
            deployed and further delivered the solution.
          </div>
          <ul className="flex gap-3 items-center text-xs justify-center pt-4 content-center">
            <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700   ">
              Next JS
            </li>
            <li className="px-2 py-1 rounded-lg bg-gray-200 text-gray-700 content-center  ">
              Material UI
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
  );
};
