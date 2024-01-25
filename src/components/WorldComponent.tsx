import {
  Circle,
  KeyboardControls,
  MeshReflectorMaterial,
  Plane,
} from "@react-three/drei";

import Ecctrl, { EcctrlAnimation } from "ecctrl";
import { CharacterComponent } from "./models/CharacterComponent";
import { OfficeComponent } from "./models/OfficeComponent";

import { Physics, RigidBody } from "@react-three/rapier";
import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { ACESFilmicToneMapping } from "three";

export const WorldComponent = () => {
  // const { gl, scene } = useThree(({ gl, scene }) => ({ gl, scene }));

  // useEffect(() => {
  //   if (gl && scene) {
  //     gl.toneMapping = ACESFilmicToneMapping;
  //     gl.toneMappingExposure = 1.2;

  //     scene.traverse((object) => {
  //       if (object.material) {
  //         object.material.needsUpdate = true;
  //       }
  //     });
  //   }
  // }, [gl, scene]);

  return (
    <group>
      <OfficeComponent />
    </group>

    /* <Physics gravity={[0, -10, 0]}><KeyboardControls map={keyboardMap}>
        <Ecctrl
          animated
          autoBalance={false}
          turnSpeed={10}
          jumpVel={4}
          sprintMult={2}
          sprintJumpMult={1.2}
          maxVelLimi={20}
          camFollowMult={20}
          capsuleHalfHeight={2}
          capsuleRadius={1}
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
      </KeyboardControls>  </Physics>*/
  );
};
