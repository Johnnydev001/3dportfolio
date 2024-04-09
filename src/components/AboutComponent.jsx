import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function AboutComponent() {
  let aboutRef = useRef(null);
  useGSAP(() => {
    gsap.from(aboutRef, {
      delay: 0.5,
      opacity: 0,
      duration: 2.5,
      ease: "expo",
      x: 100,
      scrollTrigger: aboutRef,
    });
  }, []);

  return (
    <section
      id="about"
      className={`w-full py-[20rem] grid gap-y-5 justify-center text-left px-5  bg-[url('/imgs/scrollBg.svg')] bg-center bg-no-repeat bg-center
          } `}
      ref={(el) => (aboutRef = el)}
    >
      <section className="max-w-[1240px] mx-auto px-4 grid gap-y-10">
        <aside className="flex flex-col justify-start  xs:text-center sm:text-center md:text-center lg:text-center mx-auto  ">
          <h3 className=" lg:text-4xl md:text-3xl sm:text-2xl text-xl  uppercase text-white py-2 border-b-2 border-b-[#ffbd59] pb-2">
            About me
          </h3>
        </aside>
        <blockquote className="max-w-[700px] font-thin md:text-xl sm:text-md xs:text-sm  text-md grid gap-4 items-left xs:text-center sm:text-center md:text-center lg:text-center text-white">
          I'm a software developer, currently living in the beautiful country
          side of Portugal.
          <p>
            I've started my career as a full-stack developer, but I've been
            specializing in front-end development. Currently i'm becoming an
            affiliate of 3D on the web.
          </p>
          <p>
            Beyond work, I'm a music enthusiast and advocate for a balanced,
            healthy lifestyle. I love to travel and meet new cultures. I'm very
            curious about new things and i try to enjoy life as much as
            possible.
          </p>
        </blockquote>
      </section>
    </section>
  );
}
