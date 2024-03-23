import profilePicture from "../../public/imgs/profilePicture.jpg";

export const AboutComponent = () => {
  return (
    <article
      id="about"
      className={`w-full bg-white md:pb-[10rem]  grid gap-y-5 justify-center text-left  bg-cover bg-no-repeat bg-center`}
    >
      <article className="max-w-[1240px] mx-auto px-4 md:grid md:grid-cols-2 sm:grid sm:grid-cols-2 xs:gap-x-0 sm:gap-x-0 md:gap-x-10 lg:gap-x-10">
        <aside className="flex flex-col justify-start gap-y-5 xs:text-center sm:text-center md:text-left lg:text-left mx-auto">
          <h2 className=" uppercase lg:text-6xl md:text-5xl sm:text-4xl text-2xl    max-w-[400px]  grid gap-2 items-left xs:text-center sm:text-center md:text-left lg:text-left text-[#636E88] font-thin">
            <p>About me</p>
          </h2>

          {/*<article className="xs:grid sm:grid md:flex lg:flex md:space-x-4 lg:space-x-2 lg:justify-start items-baseline justify-center mx-0 px-0 justify-items-center">*/}
          {/*  <button className="transition duration-700 ease-in-out hover:scale-[1.05] hover:shadow-2xl bg-[#29B18E] text-white w-[200px] rounded-md font-medium my-6  py-3  text-sm">*/}
          {/*    {t("about.appointment_btn")}*/}
          {/*  </button>*/}

          {/*  <button className="mx-0 px-0 xs:mt-0 transition duration-700 ease-in-out hover:scale-[1.05] hover:shadow-2xl text-[#29B18E] w-[200px] rounded-md font-medium my-6  py-3   border-[#29B18E] text-sm">*/}
          {/*    {t("about.cv_btn")}*/}
          {/*  </button>*/}
          {/*</article>*/}
        </aside>
        <blockquote className="md:text-xl sm:text-xl xs:text-md  text-md grid gap-2 items-left xs:text-center sm:text-center md:text-left lg:text-left">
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
