import React, { useRef } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";

export function Character(props) {
  const group = useRef();
  const { nodes, materials, animations } = useGLTF(
    "../../public/models/character-transformed.glb"
  ) as any;
  const { actions } = useAnimations(animations, group);
  return (
    <group
      ref={group}
      {...props}
      dispose={null}
      rotation={[0, Math.PI, 0]}
      scale={[3, 3, 1]}
      position={[0, -8, 0]}
    >
      <group name="Sketchfab_Scene">
        <primitive object={nodes._rootJoint} />
        <skinnedMesh
          name="Object_68"
          geometry={nodes.Object_68.geometry}
          material={materials.material}
          skeleton={nodes.Object_68.skeleton}
          rotation={[-Math.PI / 2, 0, -Math.PI]}
          scale={0.017}
        />
        <skinnedMesh
          name="Object_70"
          geometry={nodes.Object_70.geometry}
          material={materials.material_3}
          skeleton={nodes.Object_70.skeleton}
          rotation={[-Math.PI / 2, 0, -Math.PI]}
          scale={0.017}
        />
        <skinnedMesh
          name="Object_72"
          geometry={nodes.Object_72.geometry}
          material={materials.material_3}
          skeleton={nodes.Object_72.skeleton}
          rotation={[-Math.PI / 2, 0, -Math.PI]}
          scale={0.017}
        />
        <skinnedMesh
          name="Object_74"
          geometry={nodes.Object_74.geometry}
          material={materials.material}
          skeleton={nodes.Object_74.skeleton}
          rotation={[-Math.PI / 2, 0, -Math.PI]}
          scale={0.017}
        />
        <skinnedMesh
          name="Object_76"
          geometry={nodes.Object_76.geometry}
          material={materials.material}
          skeleton={nodes.Object_76.skeleton}
          rotation={[-Math.PI / 2, 0, -Math.PI]}
          scale={0.017}
        />
        <skinnedMesh
          name="Object_78"
          geometry={nodes.Object_78.geometry}
          material={materials.material_3}
          skeleton={nodes.Object_78.skeleton}
          rotation={[-Math.PI / 2, 0, -Math.PI]}
          scale={0.017}
        />
      </group>
    </group>
  );
}

useGLTF.preload("../../public/models/character-transformed.glb");
