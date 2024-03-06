import {
  Clone,
  useGLTF,
  Html,
  useCursor,
  CameraControls,
} from "@react-three/drei";
import { a } from "@react-spring/three";
import React, { useState, useEffect, useRef, useMemo } from "react";
import { renderOutline, renderTooltip } from "@components/utils/scene-utils";
import { applyProps, useThree } from "@react-three/fiber";

import { LinkedInIcon } from "@components/icons/LinkedInIcon.jsx";
import { GitHubIcon } from "@components/icons/GitHubIcon.jsx";
import { linkedInUrl, githubUrl } from "src/constants";

export function OfficeComponent({
  cameraControlsRef,
  springs,
  api,
  state,
  dispatch,
  adjustCamera = true,
  setAdjustCamera,
}) {
  const { nodes, materials, scene } = useGLTF("/models/office-transformed.glb");
  const [scaleFactor, setScaleFactor] = useState(20);

  const groupRef = useRef();

  const [display3DText, setDisplay3DText] = useState(false);

  useCursor(state.travelSticker.hovered, "pointer", "auto");
  useCursor(state.sportsSticker.hovered, "pointer", "auto");
  useCursor(state.portugalSticker.hovered, "pointer", "auto");
  useCursor(state.musicSticker.hovered, "pointer", "auto");

  useCursor(state.phone.hovered, "pointer", "auto");
  useCursor(state.laptop.hovered, "pointer", "auto");
  useCursor(state.postit.hovered, "pointer", "auto");

  useMemo(() => {
    applyProps(materials.phonescreen, {
      emissiveIntensity: 30,
      toneMapped: false,
    });
    applyProps(materials.Laptopscreen, {
      emissiveIntensity: 30,
      toneMapped: false,
    });
  }, [materials.phonescreen, materials.Laptopscreen]);

  useEffect(() => {
    let timeout;
    const handleResize = () => {
      clearTimeout(timeout);

      setAdjustCamera(true);

      timeout = setTimeout(() => {
        setAdjustCamera(false);
      }, 100);
    };
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    setTimeout(() => {
      setDisplay3DText(true);
    }, 2000);
  }, []);

  const handleCameraChange = () => {};

  const handleClick = (event, action) => {
    event.nativeEvent.preventDefault();
    event.nativeEvent.stopPropagation();
    switch (action) {
      case "laptopClick": {
        dispatch({ type: "laptopOpenAction" });
        api.start({
          rotation: [state.laptop.open === false ? Math.PI / 2 : Math.PI, 0, 0],
        });
        break;
      }

      case "laptopScreenClick": {
        dispatch({ type: "laptopOpenAction" });
        cameraControlsRef?.current?.setLookAt(0, 1, 9, 0, -2, -5, true);
        break;
      }

      case "phoneClick": {
        dispatch({ type: "phoneOnAction" });
        cameraControlsRef?.current?.setLookAt(
          6.25,
          0.35,
          2.5,
          6.5,
          -3.5,
          1.25,
          true,
        );
        break;
      }

      case "postitClick": {
        dispatch({ type: "postitAction" });
        cameraControlsRef?.current?.setLookAt(-7, 0, 2, -7, -4, 0, true);
        break;
      }

      default:
        break;
    }
  };

  const renderPostitContent = () => {
    return (
      <aside className={"text-xs max-w-24"}>
        <ul className={"grid space-y-2"}>
          <li>Born in Portugal.</li>
          <li>Traveler.</li>
          <li>Music lover.</li>
          <li>Healthy lifestyle and sports enthusiast.</li>
        </ul>
      </aside>
    );
  };

  const renderLaptopContent = () => {
    return (
      <aside className={`p-4 grid space-y-4 text-center justify-center`}>
        <p className={"text-md font-thin mx-auto"}>asdas</p>
        <article className={"flex items-center justify-center pb-2 space-x-1"}>
          adasdasdad
        </article>
      </aside>
    );
  };

  const renderPhoneContent = () => {
    const currentDate = new Date().toLocaleTimeString("pt-PT", {
      hour: "2-digit",
      minute: "2-digit",
    });
    return (
      <aside
        className={`bg-opacity-30 ${
          state.phone.on ? "brightness-100" : "brightness-0"
        } p-4  rounded-sm grid space-y-4  text-center justify-center text-white bg-cover bg-no-repeat bg-center bg-[url('imgs/phone-background.jpg')] `}
      >
        <p className={"text-sm font-thin mx-auto"}>{currentDate}</p>
        <article className={"flex items-center justify-center pb-2 space-x-1 "}>
          <a href={linkedInUrl} title="LinkedIn">
            <LinkedInIcon />
          </a>

          <a href={githubUrl} title="GitHub">
            <GitHubIcon />
          </a>
        </article>
      </aside>
    );
  };

  return (
    <>
      <CameraControls
        ref={cameraControlsRef}
        polarRotateSpeed={0.5}
        azimuthRotateSpeed={0.5}
        enabled={true}
        maxPolarAngle={Math.PI / 2.5}
        minPolarAngle={0.5}
        dollySpeed={0.5}
        truckSpeed={0}
        minDistance={4.5}
        maxDistance={16}
        onChange={handleCameraChange}
      />
      <group
        ref={groupRef}
        scale={20}
        position={[-1, -39, 20]}
        rotation={[0, 0, 0]}
        dispose={null}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.speakerbottomsphere.geometry}
          material={materials.PaletteMaterial001}
          position={[0.3924775422, 1.8143240213, -2.3423340321]}
          rotation={[0, -0.1791388117, 0]}
          scale={[0.0265581161, 0.0265581124, 0.0216476601]}
        />
        <group
          position={[-0.3032516837, 1.8612737656, -2.3864507675]}
          rotation={[0, 0.2370225813, 0]}
          scale={[0.072612077, 0.128207773, 0.0623372048]}
        >
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Cube043.geometry}
            material={materials.speakerbody}
          />
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Cube043_1.geometry}
            material={materials.speakerinterior}
          />
        </group>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.speakertopsphere.geometry}
          material={materials.PaletteMaterial001}
          position={[0.3899981678, 1.9276652336, -2.3352329731]}
          rotation={[0, -0.1791387966, 0]}
          scale={[0.0221679267, 0.0213850103, 0.0153377792]}
        />
        <group
          name={"phone"}
          onClick={(event) => handleClick(event, "phoneClick")}
        >
          <group
            position={[0.3712246418, 1.7612390518, -2.1579508781]}
            rotation={[-Math.PI / 2, 0.0000040962, 2.983666838]}
            scale={[0.0423383974, 0.0870933086, 0.0228287447]}
          >
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube009.geometry}
              material={materials.phonescreen}
              onPointerOver={() => dispatch({ type: "phoneHoverAction" })}
              onPointerOut={() => dispatch({ type: "phoneNotHoverAction" })}
            >
              {state.phone.on ? (
                <group>
                  <Html
                    transform
                    scale-y={0.84}
                    scale-x={1.025}
                    position={[0, 0, -0.87]}
                    rotation-z={Math.PI}
                    occlude={"raycast"}
                    onPointerOver={() => dispatch({ type: "phoneHoverAction" })}
                    onPointerOut={() =>
                      dispatch({ type: "phoneNotHoverAction" })
                    }
                  >
                    {renderPhoneContent()}
                  </Html>
                </group>
              ) : (
                <meshBasicMaterial color={"black"} />
              )}
            </mesh>
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube009_1.geometry}
              material={materials.phonebody}
              onPointerOver={() => dispatch({ type: "phoneHoverAction" })}
              onPointerOut={() => dispatch({ type: "phoneNotHoverAction" })}
            >
              {display3DText &&
                renderTooltip(
                  "Social media links",
                  " text-xs",
                  "raycast",
                  [0, -0.25, 2],
                  [1, 1.5, 0.5],
                  [-Math.PI / 2, 0.1, Math.PI],
                  (event) => handleClick(event, "phoneClick"),
                  () => {},
                )}
              {renderOutline("white", 0.02, state.phone.hovered)}
            </mesh>
          </group>
        </group>

        <group
          position={[-0.4842910171, 1.7926368713, -2.3092377186]}
          rotation={[0, -1.4563385691, 0]}
          scale={[0.091069214, 0.0596041605, 0.091069214]}
        >
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Mesh.geometry}
            material={materials.cactusplantpotbody}
          />
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Mesh_1.geometry}
            material={materials.PaletteMaterial001}
          />
        </group>

        <group
          position={[0.573153019, 1.8258876801, -2.3173456192]}
          rotation={[0, 1.3162924475, 0]}
          scale={[0.0629997998, 0.0599266104, 0.0616648942]}
        >
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Mesh_2.geometry}
            material={materials.cactusplantpotbody}
          />
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Mesh_3.geometry}
            material={materials.PaletteMaterial001}
          />
        </group>

        <Clone
          castShadow
          receiveShadow
          object={nodes.Plantleave008}
          position={[0.563863337, 1.8523191214, -2.3007693291]}
          rotation={[-9.1e-9, 0.2172021855, 2.0426305445]}
          scale={[0.0413574018, 0.0940905362, 0.1502788663]}
        />

        <Clone
          castShadow
          receiveShadow
          object={nodes.Plantleave008}
          position={[0.591459384, 1.8489328623, -2.3169839382]}
          rotation={[Math.PI, -0.1091314152, -1.0989623301]}
          scale={[0.0271020886, 0.1018465608, 0.1288030297]}
        />

        <Clone
          castShadow
          receiveShadow
          object={nodes.Plantleave008}
          position={[0.5636129975, 1.8497871161, -2.3330628872]}
          rotation={[-7.26e-8, -0.9285601077, -1.0989627525]}
          scale={[-0.0359619334, -0.0956439078, -0.1690901965]}
        />

        <Clone
          castShadow
          receiveShadow
          object={nodes.Plantleave008}
          position={[0.5906769037, 1.8691681623, -2.3000969887]}
          rotation={[Math.PI, 1.115539624, -1.0989621719]}
          scale={[0.0289470404, 0.072508648, 0.113797076]}
        />

        <Clone
          castShadow
          receiveShadow
          object={nodes.Plantleave008}
          position={[0.5909354687, 1.8556288481, -2.3200957775]}
          rotation={[-Math.PI, -1.2328851625, -1.0989626223]}
          scale={[0.0426796079, 0.07563667, 0.1061343402]}
        />

        <group
          name="laptop"
          onPointerOver={() => dispatch({ type: "laptopHoverAction" })}
          onPointerOut={() => dispatch({ type: "laptopNotHoverAction" })}
        >
          <group onClick={(event) => handleClick(event, "laptopClick")}>
            {display3DText &&
              renderTooltip(
                "Click to open/close the laptop",
                "text-md",
                "raycast",
                [0.05, 2.1, -2.3],
                [0.03, 0.03, 0.03],
                [0, 0, 0],
                (event) => handleClick(event, "laptopClick"),
                () => {},
              )}
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.laptoptouchpad.geometry}
              material={materials.laptoptouchpad}
              position={[0.0494339056, 1.7422263622, -2.210562706]}
              scale={[0.1071370542, 0.0008039247, 0.052565001]}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.laptopbody.geometry}
              material={materials.laptopbody}
              position={[0.0494339056, 1.7422261238, -2.210562706]}
              scale={[0.2391209602, 0.0052089845, 0.1678496152]}
            >
              {renderOutline("white", 0.01, state.laptop.hovered)}
            </mesh>
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube052.geometry}
              material={materials.laptopkey}
              position={[0.0494338982, 1.742226243, -2.210562706]}
              rotation={[0, 0.0012594467, 0]}
              scale={[0.0113856727, 0.0008412109, 0.0118241441]}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.esckey.geometry}
              material={materials.laptopkey}
              position={[0.049433887, 1.742226243, -2.2105631828]}
              rotation={[0, 0.0012594468, 0]}
              scale={[0.0182275772, 0.0008412109, 0.011824159]}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube054.geometry}
              material={materials.laptopkey}
              position={[0.0494338945, 1.7422300577, -2.210562706]}
              rotation={[0, 0.0012594467, 0]}
              scale={[0.0113856727, 0.0008412109, 0.0118241441]}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.deletekey.geometry}
              material={materials.laptopkey}
              position={[0.0494338945, 1.7422300577, -2.2105631828]}
              rotation={[0, 0.0012594468, 0]}
              scale={[0.0182275772, 0.0008412109, 0.011824159]}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.tabkey.geometry}
              material={materials.laptopkey}
              position={[0.0494338945, 1.742226243, -2.2105631828]}
              rotation={[0, 0.0012594468, 0]}
              scale={[0.0182275772, 0.0008412109, 0.011824159]}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube057.geometry}
              material={materials.laptopkey}
              position={[0.0494338982, 1.742226243, -2.210562706]}
              rotation={[0, 0.0012594467, 0]}
              scale={[0.0113856727, 0.0008412109, 0.0118241441]}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube058.geometry}
              material={materials.laptopkey}
              position={[0.0494338945, 1.742226243, -2.210562706]}
              rotation={[0, 0.0012594467, 0]}
              scale={[0.0113856727, 0.0008412109, 0.0118241441]}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.capslockkey.geometry}
              material={materials.laptopkey}
              position={[0.0494338982, 1.742226243, -2.2105631828]}
              rotation={[0, 0.0012594467, 0]}
              scale={[0.020840954, 0.0008412109, 0.0118241627]}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.returnkey.geometry}
              material={materials.laptopkey}
              position={[0.0494339019, 1.742226243, -2.2105629444]}
              rotation={[0, 0.0012594468, 0]}
              scale={[0.022570651, 0.0008570472, 0.0121094882]}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube061.geometry}
              material={materials.laptopkey}
              position={[0.0494338982, 1.742226243, -2.210562706]}
              rotation={[0, 0.0012594467, 0]}
              scale={[0.0113856727, 0.0008412109, 0.0118241441]}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.rightshiftkey.geometry}
              material={materials.laptopkey}
              position={[0.0494338907, 1.7422261238, -2.210562706]}
              rotation={[0, 0.0012594466, 0]}
              scale={[0.0317584723, 0.0008412109, 0.0118241748]}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.leftshiftkey.geometry}
              material={materials.laptopkey}
              position={[0.0494338982, 1.7422261238, -2.210562706]}
              rotation={[0, 0.0012594466, 0]}
              scale={[0.0317584723, 0.0008412109, 0.0118241748]}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube062.geometry}
              material={materials.laptopkey}
              position={[0.0494338982, 1.742226243, -2.210562706]}
              rotation={[0, 0.0012594467, 0]}
              scale={[0.0113856727, 0.0008412109, 0.0118241441]}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube065.geometry}
              material={materials.laptopkey}
              position={[0.0494338982, 1.742226243, -2.210562706]}
              rotation={[0, 0.0012594467, 0]}
              scale={[0.0113856727, 0.0008412109, 0.0118241441]}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.spacebarkey.geometry}
              material={materials.laptopkey}
              position={[0.0494339056, 1.742226243, -2.210562706]}
              rotation={[0, 0.0012594467, 0]}
              scale={[0.0772221014, 0.0008412109, 0.0118242186]}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube067.geometry}
              material={materials.laptopkey}
              position={[0.0494338982, 1.742226243, -2.2105629444]}
              rotation={[0, 0.0012594467, 0]}
              scale={[0.0086028762, 0.0008412109, 0.0055923131]}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.upkey.geometry}
              material={materials.laptopkey}
              position={[0.0494338982, 1.742226243, -2.2105629444]}
              rotation={[0, 0.0012594467, 0]}
              scale={[0.0086028762, 0.0008412109, 0.0055923131]}
            />
          </group>
          <a.group
            position={[0.0610621348, 1.748567462, -2.3292341232]}
            rotation={springs.rotation}
            scale={[0.2391209602, 0.0031859346, 0.1678496152]}
            onClick={(event) => handleClick(event, "laptopScreenClick")}
          >
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube002.geometry}
              material={materials.Laptopscreen}
            >
              {state.laptop.open ? (
                <>
                  <rectAreaLight
                    color={"white"}
                    intensity={state.isNightModeToggled ? 40 : 25}
                    position={[0, 0, 0]}
                    rotation={[0.5, 0, 0]}
                    width={10}
                    height={3.5}
                  />
                  <Html
                    center
                    position={[-0.0425, 2, -1]}
                    scale={[0.5, 0.5, 0.1]}
                    transform
                    occlude="raycast"
                    rotation={[1.5, 3.14, 3.14]}
                    onPointerOver={() =>
                      dispatch({ type: "laptopHoverAction" })
                    }
                    onPointerOut={() =>
                      dispatch({ type: "laptopNotHoverAction" })
                    }
                  >
                    {renderLaptopContent()}
                  </Html>
                </>
              ) : (
                <meshBasicMaterial color={"black"} />
              )}
            </mesh>
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube002_1.geometry}
              material={materials.laptopbody}
            >
              {renderOutline("white", 0.01, state.laptop.hovered)}
            </mesh>
          </a.group>
        </group>

        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder.geometry}
          material={materials.PaletteMaterial001}
          position={[0.0494338982, 1.742226243, -2.210562706]}
          rotation={[0.000790628, 0.000157176, -1.5689152917]}
          scale={[0.0055553508, 0.2016143501, 0.0052667744]}
        />
        <group
          position={[-0.2554754615, 1.7762699127, -2.1394524574]}
          rotation={[-Math.PI / 2, -5.8e-9, -3.0730080212]}
          scale={[-0.0041905832, -0.0642395094, -0.0041752718]}
        >
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Cylinder004.geometry}
            material={materials.pen}
          />
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Cylinder004_1.geometry}
            material={materials.pentip}
          />
        </group>

        <Clone
          object={nodes.Cylinder014}
          position={[-0.4836885333, 1.8544294834, -2.3188471794]}
          rotation={[Math.PI, -1.4293131578, Math.PI]}
          scale={[0.025558142, 0.0496190488, 0.025558142]}
        />

        <Clone
          object={nodes.Cylinder014}
          position={[-0.4356543422, 1.8425139189, -2.3089663982]}
          rotation={[Math.PI, -1.4293131578, Math.PI]}
          scale={[0.0189403389, 0.0367711224, 0.0189403389]}
        />

        <Clone
          object={nodes.Cylinder014}
          position={[-0.4356543422, 1.8425139189, -2.3089663982]}
          rotation={[Math.PI, -1.4293131578, Math.PI]}
          scale={[0.0189403389, 0.0367711224, 0.0189403389]}
        />

        <Clone
          object={nodes.Cylinder014}
          position={[-0.51348418, 1.8364579678, -2.2864239216]}
          rotation={[Math.PI, -1.4293131578, Math.PI]}
          scale={[0.0150665715, 0.0292505212, 0.0150665715]}
        />

        <Clone
          object={nodes.Cylinder014}
          position={[-0.4743695855, 1.8245114088, -2.2795033455]}
          rotation={[Math.PI, -1.4293131578, Math.PI]}
          scale={[0.0091461008, 0.0177564081, 0.0091461008]}
        />

        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Plane001.geometry}
          material={materials.PaletteMaterial001}
          position={[-0.3133324683, 1.772356391, -2.1637055874]}
          rotation={[0, 0.0685846353, 0]}
          scale={[0.0323309265, 0.2389280207, 0.035222616]}
          onPointerOver={() => dispatch({ type: "postitHoverAction" })}
          onPointerOut={() => dispatch({ type: "postitNotHoverAction" })}
          onClick={(event) => handleClick(event, "postitClick")}
        >
          {renderOutline("white", 0.015, state.postit.hovered)}

          {display3DText &&
            renderTooltip(
              "Personal details",
              " text-xs",
              "raycast",
              [0, 0.15, -1],
              [1, 0.15, 0.5],
              [0, 0.2, 0],
              (event) => handleClick(event, "postitClick"),
              () => {},
            )}
          {display3DText && (
            <Html
              onPointerOver={() => dispatch({ type: "postitHoverAction" })}
              onPointerOut={() => dispatch({ type: "postitNotHoverAction" })}
              transform
              scale={0.5}
              occlude={"raycast"}
              position={[0, 0.005, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
            >
              {renderPostitContent()}
            </Html>
          )}
        </mesh>

        <group
          position={[-0.2977614999, 1.7723567486, -2.1041266918]}
          rotation={[Math.PI, -0.0236098028, Math.PI]}
          scale={[-0.0738892034, -0.0020801635, -0.108537741]}
        >
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Cube003.geometry}
            material={materials.PaletteMaterial001}
          />
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Cube003_1.geometry}
            material={materials.bookcolorblue}
          />
        </group>

        <group
          position={[-0.2973090112, 1.7357498407, -2.1153593063]}
          rotation={[Math.PI, -0.0200600522, Math.PI]}
          scale={[-0.0863388181, -0.0024306506, -0.1268252581]}
        >
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Cube006.geometry}
            material={materials.PaletteMaterial001}
          />
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Cube006_1.geometry}
            material={materials.bookcolorblue}
          />
        </group>
      </group>
    </>
  );
}
useGLTF.preload("/models/office-transformed.glb");
