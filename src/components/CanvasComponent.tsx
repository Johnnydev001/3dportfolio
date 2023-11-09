import { Canvas } from "@react-three/fiber";
import { Character } from "./Character";
import { Environment, KeyboardControls, SoftShadows } from "@react-three/drei";
import { QuestionIcon } from "./icons/QuestionIcon";
import Ecctrl from "ecctrl";
import { Physics, RigidBody } from "@react-three/rapier";
import { NavbarComponent } from "./NavbarComponent";
import { FooterComponent } from "./FooterComponent";

export const CanvasComponent = () => {
  const keyboardMap = [
    { name: "forward", keys: ["ArrowUp", "KeyW"] },
    { name: "backward", keys: ["ArrowDown", "KeyS"] },
    { name: "leftward", keys: ["ArrowLeft", "KeyA"] },
    { name: "rightward", keys: ["ArrowRight", "KeyD"] },
    { name: "jump", keys: ["Space"] },
    { name: "run", keys: ["Shift"] },
    // Optional animation key map
    { name: "action1", keys: ["1"] },
    { name: "action2", keys: ["2"] },
    { name: "action3", keys: ["3"] },
    { name: "action4", keys: ["KeyF"] },
  ];

  return (
    <section className="relative h-full">
      {/* <h1 className="absolute top-0 left-10 text-left w-full h-full text-slate-800 text-[20vh] z-[-1]">
        Creative Web Developer
      </h1> */}

      <Canvas
        shadows
        camera={{ zoom: 3, fov: 65, position: [0, 0, 5] }}
        style={{
          zIndex: 1,
          background: "black",
        }}
      >
        <Environment preset="city" blur={0.1} />
        {/* <Character /> */}
      </Canvas>
      <NavbarComponent />

      <aside className="flex justify-center px-20 gap-4 items-center text-white font-normal z-10 fixed bottom-0 w-full h-16 xs:text-xs sm:text-sm md:text-md lg:text-lg ">
        <FooterComponent />
        <button className=" cursor-pointer    ">
          <QuestionIcon />
        </button>
      </aside>
    </section>
  );
};
