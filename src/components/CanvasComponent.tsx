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
      <h1 className="absolute top-0 left-10 text-left w-full h-full text-slate-800 text-[20vh] z-[-1]">
        Creative Web Developer
      </h1>

      <Canvas
        shadows
        camera={{ zoom: 3, fov: 65, position: [0, 0, 5] }}
        style={{
          background: "transparent",
          zIndex: 1,
          //backgroundImage: "linear-gradient(to top, #ffffff 0%, #000000 100%)",
        }}
      >
        <Environment preset="city" blur={0.1} />
        <Character />
      </Canvas>
      <NavbarComponent />
      <aside className="absolute bottom-12 right-0 w-full h-full flex justify-end px-20">
        {/* <FooterComponent /> */}
        <button className="absolute  bottom-2 cursor-pointer  justify-self-end hover:bg-gray-500 hover:backdrop-blur-lg hover:rounded-3xl">
          <QuestionIcon />
        </button>
      </aside>
    </section>
  );
};
