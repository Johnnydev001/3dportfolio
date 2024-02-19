import {
  Center,
  Circle,
  KeyboardControls,
  MeshReflectorMaterial,
  Plane,
  Stage,
} from "@react-three/drei";

import Ecctrl, { EcctrlAnimation } from "ecctrl";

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
  );
};
