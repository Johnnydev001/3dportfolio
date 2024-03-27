export const AboutComponent = () => {
  return (
    <section
      id="about"
      className={`w-full md:py-[10rem] grid gap-y-5 justify-center text-left bg-slate-900 
          } `}
      //ref={(el) => (aboutRef = el)}
    >
      <section className="max-w-[1240px] mx-auto px-4 grid md:grid-cols-2 sm:grid  xs:gap-y-4 sm:gap-y-4 xs:grid-cols-1 sm:grid-cols-1">
        <aside className="flex flex-col justify-start  xs:text-center sm:text-center md:text-left lg:text-left mx-auto  ">
          <h3 className=" lg:text-4xl md:text-3xl sm:text-2xl text-xl  uppercase text-white py-2 border-b-2 border-b-[#ffbd59] pb-2">
            About me
          </h3>
        </aside>
        <blockquote className="font-thin md:text-xl sm:text-md xs:text-sm  text-md grid gap-2 items-left xs:text-center sm:text-center md:text-left lg:text-left text-white">
          I'm a software developer from Portugal, with a strong affinity for 3D
          modeling and natural language processing. Beyond coding, I'm a music
          enthusiast and advocate for a balanced, healthy lifestyle. I love to
          travel and meet new cultures.
        </blockquote>
      </section>
    </section>
  );
};
