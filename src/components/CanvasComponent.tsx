import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { QuestionIcon } from "./icons/QuestionIcon";

import { NavbarComponent } from "./NavbarComponent";
import { FooterComponent } from "./FooterComponent";

import { LightsComponent } from "./LightsComponent";
import { WorldComponent } from "./WorldComponent";

export const CanvasComponent = () => {
  return (
    <section className="relative h-full">
      {/* <h1 className="absolute top-0 left-10 text-left w-full h-full text-slate-800 text-[20vh] z-[-1]">
        Creative Web Developer
      </h1> */}

      <Canvas
        onPointerDown={(e: any) => {
          e.target.requestPointerLock();
        }}
        shadows
        camera={{
          position: [0, 10, 0],
          rotation: [0, 0, Math.PI],
        }}
        style={{
          zIndex: 1,
        }}
      >
        <color attach={"background"} args={["#0d6b71"]} />
        <fog attach={"fog"} args={["#0d6b71", 25, 25]} />
        <OrbitControls makeDefault />

        <LightsComponent />

        <WorldComponent />
      </Canvas>
      <NavbarComponent />

      <aside className="flex justify-center px-20 gap-4 items-center  font-normal z-10 fixed bottom-0 w-full h-16 xs:text-xs sm:text-sm md:text-md lg:text-lg ">
        <FooterComponent />
        <button className="cursor-pointer">
          <QuestionIcon />
        </button>
      </aside>
    </section>
  );
};
