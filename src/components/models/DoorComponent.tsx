import React, { useRef } from "react";
import {
  useGLTF,
  useAnimations,
  Sky,
  MeshPortalMaterial,
  Environment,
} from "@react-three/drei";
import { RigidBody } from "@react-three/rapier";
import { BackSide, DoubleSide, FrontSide } from "three";
import { useFrame } from "@react-three/fiber";
import { easing, geometry } from "maath";
import { OfficeComponent } from "./OfficeComponent";
export function DoorComponent() {
  const group = useRef();
  const portalRef = useRef();
  const { nodes, materials, animations } = useGLTF(
    "../../public/models/door-transformed.glb"
  );
  const { actions } = useAnimations(animations, group);

  return (
    <>
      <RigidBody type="fixed" colliders="cuboid">
        <group ref={group} scale={2.6} position={[0, 0, 3]} dispose={null}>
          <group name="Scene">
            <mesh
              name="Cube000__0"
              castShadow
              receiveShadow
              geometry={nodes.Cube000__0.geometry}
              material={materials["Cube.000__0"]}
              position={[-0.699, 0.229, -0.133]}
              rotation={[-Math.PI / 2, 0, 0.002]}
              scale={0.773}
              material-color={"red"}
            >
              <MeshPortalMaterial
                blend={0.1}
                ref={portalRef}
                side={DoubleSide}
                shadowSide={BackSide}
              >
                <OfficeComponent />
              </MeshPortalMaterial>
            </mesh>
          </group>
        </group>
      </RigidBody>
      <RigidBody type="fixed" colliders="trimesh">
        <group ref={group} scale={2.6} position={[0, 0, 3]} dispose={null}>
          <mesh
            name="Cube004_Material006_0"
            castShadow
            receiveShadow
            geometry={nodes.Cube004_Material006_0.geometry}
            material={materials["Material.013"]}
            position={[-0.079, 0.773, -0.071]}
            rotation={[-Math.PI / 2, 0, -Math.PI]}
            scale={[0.077, 0.773, 0.773]}
          />
          <mesh
            name="Plane001"
            castShadow
            receiveShadow
            geometry={nodes.Plane001.geometry}
            material={materials.flooo}
            position={[-0.031, 0, 0.496]}
            scale={3.835}
          />
        </group>
      </RigidBody>
    </>
  );
}

useGLTF.preload("../../public/models/door-transformed.glb");
