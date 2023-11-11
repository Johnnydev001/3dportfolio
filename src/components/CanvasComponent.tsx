import { Canvas } from "@react-three/fiber";
import {
  Environment,
  KeyboardControls,
  SoftShadows,
  OrbitControls,
} from "@react-three/drei";
import { QuestionIcon } from "./icons/QuestionIcon";
import Ecctrl, { EcctrlAnimation } from "ecctrl";
import { Physics, RigidBody } from "@react-three/rapier";
import { NavbarComponent } from "./NavbarComponent";
import { FooterComponent } from "./FooterComponent";
import { CharacterComponent } from "./models/CharacterComponent";
import { OfficeComponent } from "./models/OfficeComponent";
import { LightsComponent } from "./LightsComponent";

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
        camera={{
          position: [0, 10, 0],
          rotation: [0, 0, Math.PI],
        }}
        style={{
          zIndex: 1,
          // background: "#C1F1FF",
        }}
      >
        <color attach={"background"} args={["#070F19"]} />
        <fog attach={"fog"} args={["#070F19", 0, 70]} />
        <OrbitControls makeDefault />

        <LightsComponent />

        <Physics timeStep="vary">
          <KeyboardControls map={keyboardMap}>
            <Ecctrl
              animated
              capsuleRadius={0.6}
              capsuleHalfHeight={2}
              floatHeight={1}
              autoBalance={false}
              camInitDis={-3.4}
              turnSpeed={12}
            >
              <EcctrlAnimation
                characterURL={"../../public/models/character2.glb"}
                animationSet={{
                  idle: "Idle",
                  walk: "Walking",
                  run: "Walking",
                  jump: "Jumping",
                  jumpIdle: "Idle",
                  jumpLand: "Idle",
                  fall: "Idle",
                  action1: "",
                  action2: "",
                  action3: "",
                  action4: "",
                }}
              >
                <CharacterComponent />
              </EcctrlAnimation>
            </Ecctrl>
          </KeyboardControls>
          <OfficeComponent />
        </Physics>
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
