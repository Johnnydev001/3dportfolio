export const AboutComponent = () => {
  return (
    <article
      id="about"
      className={`w-full md:py-[5rem] mb-[5rem] grid gap-y-5 justify-center text-left bg-slate-900
          } `}
      //ref={(el) => (aboutRef = el)}
    >
      <article className="max-w-[1240px] mx-auto px-4 md:grid md:grid-cols-2 sm:grid sm:grid-cols-2 xs:gap-x-0 sm:gap-x-0 md:gap-x-5 lg:gap-x-5">
        <aside className="flex flex-col justify-start  xs:text-center sm:text-center md:text-left lg:text-left mx-auto  ">
          <h3 className=" lg:text-5xl md:text-4xl sm:text-3xl text-xl  uppercase text-white py-2">
            About me
          </h3>
        </aside>
        <blockquote className="md:text-xl sm:text-xl xs:text-md  text-md grid gap-2 items-left xs:text-center sm:text-center md:text-left lg:text-left text-white">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur.
          </p>
        </blockquote>
      </article>
    </article>
  );
};
