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
import { OfficeComponent } from "./models/office/OfficeComponent.jsx";

export const WorldComponent = () => {
  return (
    <Center disableY>

      <OfficeComponent />
    </Center>
  );
};
