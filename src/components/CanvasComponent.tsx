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
      <h1 className="absolute top-0 text-left w-full h-full text-slate-800 text-[20vh] z-10">
        Creative Web Developer
      </h1>

      <Canvas shadows camera={{ zoom: 3, fov: 65, position: [0, 0, 5] }}>
        <color attach={"background"} args={["lightGray"]} />
        <Physics timeStep="vary">
          <KeyboardControls map={keyboardMap}>
            <Ecctrl>
              <Character />
            </Ecctrl>
          </KeyboardControls>
          <RigidBody type="fixed" colliders="trimesh">
            <group dispose={null}>
              <group rotation={[-Math.PI / 2, 0, 0]} scale={0.11}>
                <mesh castShadow receiveShadow>
                  <planeGeometry args={[100, 100]} />
                  <meshStandardMaterial color="red" />
                </mesh>
              </group>
            </group>
          </RigidBody>
        </Physics>
        <SoftShadows />
      </Canvas>
      <NavbarComponent />
      <aside className="absolute bottom-12 right-0 w-full h-full ">
        <button className="absolute right-12 bottom-2 cursor-pointer">
          <QuestionIcon />
        </button>
      </aside>
      <FooterComponent />
    </section>
  );
};
