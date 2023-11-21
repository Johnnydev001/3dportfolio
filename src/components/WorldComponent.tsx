import { KeyboardControls } from "@react-three/drei";

import Ecctrl, { EcctrlAnimation } from "ecctrl";
import { CharacterComponent } from "./models/CharacterComponent";
import { OfficeComponent } from "./models/OfficeComponent";

import { Physics, RigidBody } from "@react-three/rapier";
import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { ACESFilmicToneMapping } from "three";

export const WorldComponent = () => {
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

  const { gl, scene } = useThree(({ gl, scene }) => ({ gl, scene }));

  useEffect(() => {
    if (gl && scene) {
      gl.toneMapping = ACESFilmicToneMapping;
      gl.toneMappingExposure = 1.2;

      scene.traverse((object) => {
        if (object.material) {
          object.material.needsUpdate = true;
        }
      });
    }
  }, [gl, scene]);

  return (
    <Physics timeStep="vary" paused={false} gravity={[0, -4, 0]}>
      <KeyboardControls map={keyboardMap}>
        <Ecctrl
          animated
          capsuleRadius={0.6}
          capsuleHalfHeight={2}
          floatHeight={1}
          autoBalance={false}
          camInitDis={-3.4}
          turnSpeed={12}
          sprintMult={3.09}
          jumpVel={2.42}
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
      {/* <DoorComponent /> */}
      <OfficeComponent />
    </Physics>
  );
};
