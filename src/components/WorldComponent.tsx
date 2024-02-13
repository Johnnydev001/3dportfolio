import {
  Center,
  Circle,
  KeyboardControls,
  MeshReflectorMaterial,
  Plane,
  Stage,
} from "@react-three/drei";

import Ecctrl, { EcctrlAnimation } from "ecctrl";
import { CharacterComponent } from "./models/CharacterComponent";

import { Physics, RigidBody } from "@react-three/rapier";
import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { ACESFilmicToneMapping } from "three";
import { OfficeComponent } from "./models/office/OfficeComponent";

export const WorldComponent = () => {
  return (
    <Center disableY>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -4.38, -20]}
        receiveShadow
      >
        <planeGeometry args={[100, 100]} />
        <shadowMaterial transparent opacity={0.45} />
      </mesh>
      <OfficeComponent />
    </Center>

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
