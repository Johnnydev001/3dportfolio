import { useRef } from "react";
import {
  MeshReflectorMaterial,
  MeshTransmissionMaterial,
  Outlines,
  Reflector,
  useGLTF,
} from "@react-three/drei";
import { Matrix4, Texture } from "three";

export function OfficeComponent() {
  const { nodes, materials } = useGLTF(
    "../../public/models/3dportfolio-after-bake-transformed.glb"
  ) as any;

  return (
    <group
      scale={15}
      position={[0, -30, 10]}
      rotation={[0, 0, 0]}
      dispose={null}
    >
      <mesh
        name="Ragdoll"
        castShadow
        receiveShadow
        geometry={nodes.Ragdoll.geometry}
        material={materials.Ragdollskin}
        position={[0.42, 1.853, -2.338]}
        scale={[0.014, 0.012, 0.016]}
        userData={{ name: "Ragdoll" }}
      >
        <Outlines
          thickness={0.1}
          color="white"
          screenspace={false}
          opacity={1}
          transparent={false}
          angle={0}
        />
      </mesh>
      <group
        name="Eyeball"
        position={[0.425, 1.879, -2.333]}
        rotation={[-1.597, 0, 0]}
        scale={[0.002, 0, 0.002]}
        userData={{ name: "Eyeball" }}
      >
        <mesh
          name="Cylinder001_1"
          castShadow
          receiveShadow
          geometry={nodes.Cylinder001_1.geometry}
          material={materials.Eyeball}
        />
        <mesh
          name="Cylinder001_2"
          castShadow
          receiveShadow
          geometry={nodes.Cylinder001_2.geometry}
          material={materials.Iris}
        />
      </group>
      <mesh
        name="Eyeglasses"
        castShadow
        receiveShadow
        geometry={nodes.Eyeglasses.geometry}
        material={materials.Iris}
        position={[0.42, 1.881, -2.332]}
        rotation={[-Math.PI / 2, 0, -Math.PI]}
        scale={[-0.004, 0, -0.003]}
        userData={{ name: "Eyeglasses" }}
      />
      <group
        name="Pen"
        position={[-0.408, 1.766, -2.221]}
        rotation={[-Math.PI / 2, 0, -2.89]}
        scale={[0.019, 0.075, 0.018]}
        userData={{ name: "Pen" }}
      >
        <mesh
          name="Cylinder007"
          castShadow
          receiveShadow
          geometry={nodes.Cylinder007.geometry}
          material={materials["Pen tip"]}
        />
        <mesh
          name="Cylinder007_1"
          castShadow
          receiveShadow
          geometry={nodes.Cylinder007_1.geometry}
          material={materials["Pen body"]}
        />
      </group>
      <mesh
        name="Cylinder019"
        castShadow
        receiveShadow
        geometry={nodes.Cylinder019.geometry}
        material={materials["Leaves.009"]}
        position={[-0.606, 1.892, -2.355]}
        scale={[0.029, 0.063, 0.029]}
        userData={{ name: "Cylinder.019" }}
      />
      <mesh
        name="Cylinder032"
        castShadow
        receiveShadow
        geometry={nodes.Cylinder032.geometry}
        material={materials["Leaves.001"]}
        position={[-0.666, 1.882, -2.343]}
        rotation={[-Math.PI, 1.371, -Math.PI]}
        scale={[0.03, 0.032, 0.03]}
        userData={{ name: "Cylinder.032" }}
      />
      <mesh
        name="Cylinder033"
        castShadow
        receiveShadow
        geometry={nodes.Cylinder033.geometry}
        material={materials["Leaves.003"]}
        position={[-0.651, 1.896, -2.384]}
        scale={[0.02, 0.045, 0.02]}
        userData={{ name: "Cylinder.033" }}
      />
      <mesh
        name="Speakerbottomsphere"
        castShadow
        receiveShadow
        geometry={nodes.Speakerbottomsphere.geometry}
        material={materials.PaletteMaterial001}
        position={[0.57, 1.835, -2.422]}
        rotation={[0, -0.331, 0]}
        scale={[0.036, 0.036, 0.029]}
        userData={{ name: "Speakerbottomsphere" }}
      />
      <group
        name="Phone"
        position={[0.44, 1.75, -2.105]}
        rotation={[-Math.PI / 2, 0, 2.926]}
        scale={[0.042, 0.087, 0.017]}
        userData={{ name: "Phone" }}
      >
        <mesh
          name="Cube009"
          castShadow
          receiveShadow
          geometry={nodes.Cube009.geometry}
          material={materials["Phone screen"]}
        >
          <MeshTransmissionMaterial
            color={"white"}
            resolution={256}
            thickness={200}
            anisotropy={0}
            chromaticAberration={0}
            distortionScale={0}
            temporalDistortion={0}
          />
        </mesh>
        <mesh
          name="Cube009_1"
          castShadow
          receiveShadow
          geometry={nodes.Cube009_1.geometry}
          material={materials.Iris}
        />
      </group>
      <group
        name="Plantpot"
        position={[-0.633, 1.822, -2.363]}
        scale={[0.091, 0.093, 0.091]}
        userData={{ name: "Plantpot" }}
      >
        <mesh
          name="Mesh"
          castShadow
          receiveShadow
          geometry={nodes.Mesh.geometry}
          material={materials.Plantpotbody}
        />
        <mesh
          name="Mesh_1"
          castShadow
          receiveShadow
          geometry={nodes.Mesh_1.geometry}
          material={materials.PaletteMaterial002}
        />
      </group>
      <group
        name="Plantpot001"
        position={[0.848, 1.885, -2.404]}
        scale={[0.109, 0.089, 0.107]}
        userData={{ name: "Plantpot.001" }}
      >
        <mesh
          name="Mesh_2"
          castShadow
          receiveShadow
          geometry={nodes.Mesh_2.geometry}
          material={materials.Plantpotbody}
        />
        <mesh
          name="Mesh_3"
          castShadow
          receiveShadow
          geometry={nodes.Mesh_3.geometry}
          material={materials.PaletteMaterial003}
        />
      </group>
      <mesh
        name="Plantleave008"
        castShadow
        receiveShadow
        geometry={nodes.Plantleave008.geometry}
        material={materials.PaletteMaterial004}
        position={[0.812, 1.934, -2.385]}
        rotation={[0, 0.217, 2.043]}
        scale={[0.041, 0.094, 0.15]}
        userData={{ name: "Plantleave.008" }}
      />
      <mesh
        name="Cube024"
        castShadow
        receiveShadow
        geometry={nodes.Cube024.geometry}
        material={materials.laptoptouchpad}
        position={[0.042, 1.748, -1.993]}
        scale={[0.138, 0.001, 0.08]}
        userData={{ name: "Cube.024" }}
      />
      <group
        name="Cylinder001"
        position={[0.611, 1.865, -2.21]}
        rotation={[0, 1.472, 0]}
        scale={[0.047, 0.136, 0.047]}
        userData={{ name: "Cylinder.001" }}
      >
        <mesh
          name="Mesh_4"
          castShadow
          receiveShadow
          geometry={nodes.Mesh_5.geometry}
          material={materials["Material.024"]}
        />
        <mesh
          name="Mesh_5"
          castShadow
          receiveShadow
          geometry={nodes.Mesh_5.geometry}
          material={materials.Iris}
        />
      </group>
      <group
        name="NLPBook001"
        position={[-0.446, 1.732, -2.147]}
        rotation={[Math.PI, -0.224, Math.PI]}
        scale={[-0.096, -0.004, -0.141]}
        userData={{ name: "NLPBook.001" }}
      >
        <mesh
          name="Cube006"
          castShadow
          receiveShadow
          geometry={nodes.Cube006.geometry}
          material={materials["Material.001"]}
        />
        <mesh
          name="Cube006_1"
          castShadow
          receiveShadow
          geometry={nodes.Cube006_1.geometry}
          material={materials.Bookcolor}
        />
      </group>
      <group
        name="Speakerbody001"
        position={[-0.432, 1.896, -2.492]}
        rotation={[0, 0.228, 0]}
        scale={[0.104, 0.168, 0.104]}
        userData={{ name: "Speakerbody.001" }}
      >
        <mesh
          name="Cube043"
          castShadow
          receiveShadow
          geometry={nodes.Cube043.geometry}
          material={materials["Speakerbody.001"]}
        />
        <mesh
          name="Cube043_1"
          castShadow
          receiveShadow
          geometry={nodes.Cube043_1.geometry}
          material={materials["Speakerinterior.001"]}
        />
      </group>
      <mesh
        name="Speakerbottomsphere001"
        castShadow
        receiveShadow
        geometry={nodes.Speakerbottomsphere001.geometry}
        material={materials.PaletteMaterial001}
        position={[0.565, 1.984, -2.404]}
        rotation={[0, -0.331, 0]}
        scale={[0.029, 0.028, 0.02]}
        userData={{ name: "Speakerbottomsphere.001" }}
      />
      <mesh
        name="Plantleave001"
        castShadow
        receiveShadow
        geometry={nodes.Plantleave001.geometry}
        material={materials.PaletteMaterial004}
        position={[0.871, 1.933, -2.421]}
        rotation={[-Math.PI, -0.109, -1.099]}
        scale={[0.059, 0.133, 0.213]}
        userData={{ name: "Plantleave.001" }}
      />
      <mesh
        name="Plantleave002"
        castShadow
        receiveShadow
        geometry={nodes.Plantleave002.geometry}
        material={materials.PaletteMaterial004}
        position={[0.832, 1.941, -2.442]}
        rotation={[0, -1.202, -1.099]}
        scale={[-0.053, -0.141, -0.25]}
        userData={{ name: "Plantleave.002" }}
      />
      <mesh
        name="Plantleave003"
        castShadow
        receiveShadow
        geometry={nodes.Plantleave003.geometry}
        material={materials.PaletteMaterial004}
        position={[0.856, 1.953, -2.367]}
        rotation={[-Math.PI, 1.116, -1.099]}
        scale={[0.035, 0.087, 0.137]}
        userData={{ name: "Plantleave.003" }}
      />
      <mesh
        name="Plantleave004"
        castShadow
        receiveShadow
        geometry={nodes.Plantleave004.geometry}
        material={materials.PaletteMaterial004}
        position={[0.848, 1.937, -2.411]}
        rotation={[Math.PI, -0.824, -1.099]}
        scale={[0.059, 0.104, 0.146]}
        userData={{ name: "Plantleave.004" }}
      />
      <group position={[0.05, 1.74, -2.126]}>
        <mesh
          name="Cube038"
          castShadow
          receiveShadow
          geometry={nodes.Cube038.geometry}
          material={materials.laptopbody}
          scale={[0.308, 0.007, 0.238]}
          userData={{ name: "Cube.038" }}
        />
        <mesh
          name="reflectorground"
          position={[0, -0.01, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <circleGeometry args={[10, 10]} />
          <MeshReflectorMaterial
            blur={[300, 100]}
            resolution={2048}
            mixBlur={0}
            mixStrength={5}
            roughness={1}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#050505"
            metalness={0.5}
            mirror={0}
          />
        </mesh>
      </group>
      <mesh
        name="Cube052"
        castShadow
        receiveShadow
        geometry={nodes.Cube052.geometry}
        material={materials.laptopkey}
        position={[-0.15, 1.747, -2.31]}
        rotation={[0, 0.001, 0]}
        scale={[0.0145, 0.001, 0.017]}
        userData={{ name: "Cube.052" }}
      />
      <mesh
        name="Cube054"
        castShadow
        receiveShadow
        geometry={nodes.Cube054.geometry}
        material={materials.laptopkey}
        position={[-0.205, 1.747, -2.271]}
        rotation={[0, 0.001, 0]}
        scale={[0.0145, 0.001, 0.017]}
        userData={{ name: "Cube.054" }}
      />
      <mesh
        name="Cube057"
        castShadow
        receiveShadow
        geometry={nodes.Cube057.geometry}
        material={materials.laptopkey}
        position={[-0.145, 1.747, -2.233]}
        rotation={[0, 0.001, 0]}
        scale={[0.0145, 0.001, 0.017]}
        userData={{ name: "Cube.057" }}
      />
      <mesh
        name="Cube058"
        castShadow
        receiveShadow
        geometry={nodes.Cube058.geometry}
        material={materials.laptopkey}
        position={[-0.144, 1.747, -2.193]}
        rotation={[0, 0.001, 0]}
        scale={[0.0145, 0.001, 0.017]}
        userData={{ name: "Cube.058" }}
      />
      <mesh
        name="Cube061"
        castShadow
        receiveShadow
        geometry={nodes.Cube061.geometry}
        material={materials.laptopkey}
        position={[-0.114, 1.747, -2.154]}
        rotation={[0, 0.001, 0]}
        scale={[0.0145, 0.001, 0.017]}
        userData={{ name: "Cube.061" }}
      />
      <mesh
        name="Cube062"
        castShadow
        receiveShadow
        geometry={nodes.Cube062.geometry}
        material={materials.laptopkey}
        position={[-0.204, 1.747, -2.115]}
        rotation={[0, 0.001, 0]}
        scale={[0.015, 0.001, 0.017]}
        userData={{ name: "Cube.062" }}
      />
      <mesh
        name="Cube065"
        castShadow
        receiveShadow
        geometry={nodes.Cube065.geometry}
        material={materials.laptopkey}
        position={[0.154, 1.747, -2.115]}
        rotation={[0, 0.001, 0]}
        scale={[0.015, 0.001, 0.017]}
        userData={{ name: "Cube.065" }}
      />
      <mesh
        name="Cube067"
        castShadow
        receiveShadow
        geometry={nodes.Cube067.geometry}
        material={materials.laptopkey}
        position={[0.259, 1.747, -2.107]}
        rotation={[0, 0.001, 0]}
        scale={[0.011, 0.001, 0.008]}
        userData={{ name: "Cube.067" }}
      />
      <group
        name="Cube012"
        position={[0.068, 1.744, -2.361]}
        rotation={[-1.684, 0, 0]}
        scale={[0.308, 0.007, 0.23]}
        userData={{ name: "Cube.012" }}
      >
        <mesh
          name="Mesh_7"
          castShadow
          receiveShadow
          geometry={nodes.Mesh_7.geometry}
          material={materials.Laptopscreen}
        >
          <MeshTransmissionMaterial
            color={"white"}
            resolution={256}
            thickness={200}
            anisotropy={0}
            chromaticAberration={0}
            distortionScale={0}
            temporalDistortion={0}
          />
        </mesh>
        <mesh
          name="Mesh_8"
          castShadow
          receiveShadow
          geometry={nodes.Mesh_8.geometry}
          material={materials.laptopbody}
        />
      </group>
      <mesh
        name="Cylinder008"
        castShadow
        receiveShadow
        geometry={nodes.Cylinder008.geometry}
        material={materials.Material}
        position={[-0.508, 1.765, -2.24]}
        rotation={[0, -0.621, 0]}
        scale={[0.025, 0.001, 0.025]}
        userData={{ name: "Cylinder.008" }}
      />
      <mesh
        name="Cylinder017"
        castShadow
        receiveShadow
        geometry={nodes.Cylinder017.geometry}
        material={materials["Material.008"]}
        position={[-0.452, 1.765, -2.195]}
        rotation={[0, -0.621, 0]}
        scale={[0.025, 0.001, 0.025]}
        userData={{ name: "Cylinder.017" }}
      />
      <mesh
        name="Cylinder030"
        castShadow
        receiveShadow
        geometry={nodes.Cylinder030.geometry}
        material={materials["Material.032"]}
        position={[-0.49, 1.765, -2.126]}
        rotation={[0, -0.621, 0]}
        scale={[0.025, 0.001, 0.025]}
        userData={{ name: "Cylinder.030" }}
      />
      <mesh
        name="Cylinder031"
        castShadow
        receiveShadow
        geometry={nodes.Cylinder031.geometry}
        material={materials["Material.037"]}
        position={[-0.428, 1.765, -2.081]}
        rotation={[0, -0.621, 0]}
        scale={[0.025, 0.001, 0.025]}
        userData={{ name: "Cylinder.031" }}
      />
      <instancedMesh
        args={[nodes.Cube081.geometry, materials.laptopkey, 9]}
        name="Cube081"
        castShadow
        receiveShadow
        instanceMatrix={nodes.Cube081.instanceMatrix}
      />
    </group>
  );
}

useGLTF.preload("../../public/models/3dportfolio-after-bake-transformed.glb");

/*   <meshBasicMaterial map={bakedTexture} map-flipY={false} />*/
