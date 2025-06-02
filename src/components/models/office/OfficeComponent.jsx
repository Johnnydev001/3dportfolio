import {
  Clone,
  useGLTF,
  Html,
  CameraControls,
  OrbitControls,
} from "@react-three/drei";
import { a } from "@react-spring/three";
import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  lazy,
  useCallback,
} from "react";
import { renderTooltip } from "@components/utils/scene-utils";
import { applyProps, useThree } from "@react-three/fiber";

import { MemoizedLinkedInIcon } from "@components/icons/LinkedInIcon.jsx";
import { MemoizedTwitterIcon } from "@components/icons/TwitterIcon.jsx";
import { MemoizedGitHubIcon } from "@components/icons/GitHubIcon.jsx";
import { linkedInUrl, githubUrl, twitterUrl, email } from "src/constants";
import { MemoizedEmailIcon } from "@components/icons/EmailIcon.jsx";
import { useTranslation } from "react-i18next";
import { FooterComponent } from "@components/FooterComponent.jsx";
import ReactGA from "react-ga4";

const HeroComponent = lazy(() => import("@components/HeroComponent.jsx"));
const AboutComponent = lazy(() => import("@components/AboutComponent.jsx"));
const ProjectsComponent = lazy(
  () => import("@components/experienceComponent/ProjectsComponent.jsx"),
);
const ExpertiseComponent = lazy(
  () => import("@components/experienceComponent/ExpertiseComponent.jsx"),
);
const ExperienceComponent = lazy(
  () => import("@components/experienceComponent/ExperienceComponent.jsx"),
);

export function OfficeComponent({
  cameraControlsRef,
  springs,
  api,
  state,
  dispatch,
  maxPolarAngle = Math.PI / 2.5,
  setMaxPolarAngle,
  isCameraControlsEnabled,
  setIsCameraControlsEnabled,
  adjustCamera,
  setAdjustCamera,
}) {
  const { nodes, materials } = useGLTF("/models/office-transformed.glb");
  const groupRef = useRef();
  const { camera, gl } = useThree();

  const [display3DText, setDisplay3DText] = useState(false);
  const [isHoveringLaptop, setIsHoveringLaptop] = useState(false);

  const { t } = useTranslation();

  useEffect(() => {
    if (state.phone.hovered || state.laptop.hovered || state.postit.hovered) {
      document.body.style.cursor = `url('data:image/svg+xml;base64,PHN2ZyBoZWlnaHQ9IjMwIiBpZD0iZU5peGhFSURiNzAxIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgMjA0OCAyMDQ4IiBzaGFwZS1yZW5kZXJpbmc9Imdlb21ldHJpY1ByZWNpc2lvbiIgdGV4dC1yZW5kZXJpbmc9Imdlb21ldHJpY1ByZWNpc2lvbiI+PGcgdHJhbnNmb3JtPSJtYXRyaXgoMiAwIDAgMi0zNDkuMTYyNjU0LTMwNi40MjIwMzQpIj48cGF0aCBkPSJNMzQyLjgzMjE1NywyMzAuMTc1Njk4Yy0yLjc5Ni0yLjc4OTk5OS02LjQ0OS00LjE4Ni0xMC4xMDQtNC4xODYtMy42NTMsMC03LjMwNiwxLjM5My0xMC4wOTIsNC4xODYtMi43OTYsMi43OTMwMDEtNC4xODgsNi40NDQtNC4xODgsMTAuMDk5TDMxOC42NTMsMjU0LjY1MWgtMS4xNDR2LTMyLjUyMmMwLTMuNjQ4LTEuMzk4LTcuMzA0LTQuMTg2LTEwLjA5OS0yLjc4OC0yLjc4OC02LjQ0MS00LjE4Ni0xMC4wOTktNC4xODYtMy42NjYsMC03LjMwOSwxLjM5OC0xMC4wOTcsNC4xODYtMi43OTYsMi43OTYtNC4xODgsNi40NTEtNC4xODgsMTAuMDk5djMyLjUyNWgtMS4xNDRsLjAzOTY0MS0zNS4zNTExMzJjMC0zLjY2My0xLjM5LTcuMzIyLTQuMTc4LTEwLjEwOS0yLjc5Ni0yLjc4LTYuNDQ5LTQuMTc1LTEwLjA5OS00LjE3NS0zLjY1OCwwLTcuMzA5LDEuMzk1LTEwLjEwNCw0LjE3NS0yLjc5LDIuNzg4LTQuMTg2LDYuNDQ2LTQuMTg2LDEwLjEwOUwyNTkuMjI4LDI1NC42NTFoLTEuMTQybC4yOTQyMjItNzUuMDgzNzM3YzAtMy42NTYwMDEtMS4zOTgwMDUtNy4zMTEwMDQtNC4xODYwMDMtMTAuMTAyMDAzLTIuNzgyOTk3LTIuNzg4MDAxLTYuNDQxMDAyLTQuMTg1OTk3LTEwLjEwMjAwMy00LjE4NTk5Ny0zLjY1NjAwMSwwLTcuMzEwOTkzLDEuMzk3OTk2LTEwLjEwNjk5Niw0LjE4NTk5Ny0yLjc4MDAwNCwyLjc5MDAwMy00LjE3ODAwMSw2LjQ0NjAwMi00LjE3ODAwMSwxMC4xMDIwMDNMMjI5LjUxMywyNTQuNjUxdjI1LjI3N2wtMTkuNzYwOTA3LTMyLjczNTE1N2MtMi41ODc5OTYtMi41ODYwMDEtNC40Mjg4ODQtNC40NjcxNDctOC4zNzY4ODQtNC40NjcxNDctMy45NDk5OTMsMC03LjUxNjAwMSwxLjU5NS0xMC4xMDcwMDEsNC4xNzc5OTktMi41ODU5OTMsMi41ODgwMDEtNC4xNzgwMDIsNi4xNTM5OTktNC4xNzgwMDIsMTAuMTAxOTk4YzAsMy45NDIsMTYuMjgyNywzNS43OTQ2NjUsMjAuODc5Njg1LDQzLjY5NTcyNmwzMC4yNzc1MywzOC4yMTM0MTVoODMuMzgzMjc0bDE2LjY4MTc5OC0yMy41MzcyNzNjMS41MS0yLjgyMSw1LjYxNTQ4Mi03LjM4MzU2MSw2LjQyOTQ4Mi0xMC42MzI1NjEuODA2LTMuMjQ5LDEuMTg4LTYuNDk1LDEuMTg4LTkuNjg0di00MC40MWwtLjIwNDg0My0xNC4zNzYzMDJjLS4wMDQtMy42NTUtLjEwNDk3NS03LjMwNTk5OS0yLjg5Mjk3NS0xMC4wOTlaIiB0cmFuc2Zvcm09Im1hdHJpeCg0IDAgMCA0LTM3OS40NTktNDM3LjU1KSIgZmlsbD0iI2ZmZiIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjMiLz48cmVjdCB3aWR0aD0iODIuODUyIiBoZWlnaHQ9IjE0LjI5OCIgcng9IjAiIHJ5PSIwIiB0cmFuc2Zvcm09Im1hdHJpeCg0IDAgMCA0IDU3Mi44ODQgOTI3Ljg0OSkiIGZpbGw9IiNmZmYiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKC04NC4xMzY2NTktNTYuNzQ2MDQ2KSI+PHJlY3Qgd2lkdGg9Ijk0LjU1MSIgaGVpZ2h0PSI1LjIxNSIgcng9IjAiIHJ5PSIwIiB0cmFuc2Zvcm09Im1hdHJpeCg3LjI0MTY1IDAgMCA0IDg2OS43OTYgMTcyMC40KSIgZmlsbD0iI2I4ZDFlNiIvPjxyZWN0IHdpZHRoPSIxMTcuNzA2IiBoZWlnaHQ9IjU4LjMwMSIgcng9IjAiIHJ5PSIwIiB0cmFuc2Zvcm09Im1hdHJpeCg2LjA0NjY0IDAgMCA0IDg1Ni4yODYgMTczMC44MykiIGZpbGw9IiMyODNhNGQiLz48cmVjdCB3aWR0aD0iNTguODUyIiBoZWlnaHQ9IjU4LjMwMSIgcng9IjAiIHJ5PSIwIiB0cmFuc2Zvcm09Im1hdHJpeCg2LjA0NjY0IDAgMCA0IDk5Ny4zNzcgMTczMC44MykiIGZpbGw9IiMzNDQ5NWUiLz48L2c+PC9zdmc+'), auto`;
      return () =>
        (document.body.style.cursor = `url('data:image/svg+xml;base64,PHN2ZyBoZWlnaHQ9IjMwIiBpZD0iZXpMUTQ5UklhbVkxIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgMjA0OCAyMDQ4IiBzaGFwZS1yZW5kZXJpbmc9Imdlb21ldHJpY1ByZWNpc2lvbiIgdGV4dC1yZW5kZXJpbmc9Imdlb21ldHJpY1ByZWNpc2lvbiI+PGcgdHJhbnNmb3JtPSJtYXRyaXgoMiAwIDAgMi0yNjUuMDI2LTI0OS42NzYpIj48cGF0aCBkPSJNMzUyLjgzNzEzNSwyMDcuNjQ2Mjg0Yy0yLjc5NjAwMS0yLjc4OTk5OS00LjQ0MDE2My00LjE4NTk5OS04LjA5NTE2My00LjE4NTk5OS0zLjY1MywwLTcuMzA2LDEuMzkyOTk5LTEwLjA5Miw0LjE4NTk5OS0yLjc5NiwyLjc5MzAwMi03LjIwNjAxNCwxNC40ODI3MTktNy4yMDYwMTQsMTQuNDgyNzE5TDMxOC42NTMsMjU0LjY1MWgtMS4xNDRsNC4xMjE2OTUtNjQuMzc4MzcyYzAtMy42NDgwMDEtMS4zOTgtNy4zMDQtNC4xODYtMTAuMDk4OTk5LTIuNzg4LTIuNzg4MDAxLTYuNDQxLTQuMTg2MDAyLTEwLjA5OS00LjE4NjAwMi0zLjY2NiwwLTcuMzA5LDEuMzk4MDAxLTEwLjA5Nyw0LjE4NjAwMi0yLjc5NiwyLjc5NTk5OS00LjE4OCw2LjQ1MDk5OC00LjE4OCwxMC4wOTg5OTlMMjg4LjkzOSwyNTQuNjU0aC0xLjE0NGwtMS4wMDU2ODEtODAuODU1MDIzYzAtMy42NjMtMS4zOS03LjMyMi00LjE3OC0xMC4xMDktMi43OTYtMi43OC02LjQ0OS00LjE3NS0xMC4wOTktNC4xNzUtMy42NTgsMC03LjMwOSwxLjM5NS0xMC4xMDQsNC4xNzUtMi43OSwyLjc4OC00LjE4Niw2LjQ0Ni00LjE4NiwxMC4xMDlMMjU5LjIyOCwyNTQuNjUxaC0xLjE0MmwtNS41NTA1NzItNjQuMzc4MzcyYzAtMy42NTYwMDEtMS4zOTgwMDUtNy4zMTEwMDQtNC4xODYwMDMtMTAuMTAyMDAzLTIuNzgyOTk3LTIuNzg4MDAxLTYuNDQxMDAyLTQuMTg1OTk3LTEwLjEwMjAwMy00LjE4NTk5Ny0zLjY1NjAwMSwwLTYuMDY4MTE2LDEuMzk3OTk2LTguODY0MTE5LDQuMTg1OTk3LTIuNzgwMDA0LDIuNzkwMDAzLTIuOTU0MTI4LDYuNDQ2MDA1LTIuOTU0MTI4LDEwLjEwMjAwNmwtLjE5ODk5NywyMS41MDU4OTZMMjI5LjUxMywyNzkuOTI4bC0xOS43NjA5MDctMzIuNzM1MTU3Yy0yLjU4Nzk5Ni0yLjU4NjAwMS00LjQyODg4NC00LjQ2NzE0Ny04LjM3Njg4NC00LjQ2NzE0Ny0zLjk0OTk5MywwLTcuNTE2MDAxLDEuNTk1LTEwLjEwNzAwMSw0LjE3Nzk5OS0yLjU4NTk5MywyLjU4ODAwMS00LjE3ODAwMiw2LjE1Mzk5OS00LjE3ODAwMiwxMC4xMDE5OThjMCwzLjk0MiwxNi4yODI3LDM1Ljc5NDY2NSwyMC44Nzk2ODUsNDMuNjk1NzI2bDMwLjI3NzUzLDM4LjIxMzQxNWg4My4zODMyNzRsNS44MTMyNjEtMTYuNzE0MzI0YzAsMCw3LjIwNjAxNS0yMS40OTkwOTEsNy4yMDYwMTUtMjEuNDk5MDkxczYuMTYwMTEtMjIuNTM1MjMzLDYuMTYwMTEtMjIuNTM1MjMzbDEyLjAyNzA1NC00OS43MTgxODVsMi4zOTY4Mi05Ljk4OTA4N2MwLDAsLjA4Njk5LTYuNjgwMzg2LTIuMzk2ODItMTAuODEyNjNaIiB0cmFuc2Zvcm09Im1hdHJpeCg0IDAgMCA0LTM4Mi4xMjM3MDItNDI5LjM0NzExOSkiIGZpbGw9IiNmZmYiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIzIi8+PHJlY3Qgd2lkdGg9IjgyLjg1MiIgaGVpZ2h0PSIxNC4yOTgiIHJ4PSIwIiByeT0iMCIgdHJhbnNmb3JtPSJtYXRyaXgoNCAwIDAgNCA1NzIuODg0IDkyNy44NDkpIiBmaWxsPSIjZmZmIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMiIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwIDAuMDAwMDAxKSI+PHJlY3Qgd2lkdGg9Ijk0LjU1MSIgaGVpZ2h0PSI1LjIxNSIgcng9IjAiIHJ5PSIwIiB0cmFuc2Zvcm09Im1hdHJpeCg3LjI0MTY1IDAgMCA0IDg2OS43OTYgMTcyMC40KSIgZmlsbD0iI2I4ZDFlNiIvPjxyZWN0IHdpZHRoPSIxMTcuNzA2IiBoZWlnaHQ9IjU4LjMwMSIgcng9IjAiIHJ5PSIwIiB0cmFuc2Zvcm09Im1hdHJpeCg2LjA0NjY0IDAgMCA0IDg1Ni4yODYgMTczMC44MykiIGZpbGw9IiMyODNhNGQiLz48cmVjdCB3aWR0aD0iNTguODUyIiBoZWlnaHQ9IjU4LjMwMSIgcng9IjAiIHJ5PSIwIiB0cmFuc2Zvcm09Im1hdHJpeCg2LjA0NjY0IDAgMCA0IDk5Ny4zNzcgMTczMC44MykiIGZpbGw9IiMzNDQ5NWUiLz48L2c+PC9zdmc+DQo='), auto`);
    }
  }, [state.phone.hovered]);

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

      setIsCameraControlsEnabled(false);

      timeout = setTimeout(() => {
        setIsCameraControlsEnabled(true);
      }, 250);
    };
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, [camera, gl]);

  useEffect(() => {
    setTimeout(() => {
      setMaxPolarAngle(Math.PI / 2.5);
      dispatch({ type: "laptopOpenAction" });
      dispatch({ type: "phoneOnAction" });
      setDisplay3DText(true);
    }, 2000);
  }, []);

  useEffect(() => {}, []);

  const handleClick = useCallback((event, action) => {
    event.nativeEvent.preventDefault();
    event.nativeEvent.stopPropagation();
    switch (action) {
      case "laptopClick": {
        cameraControlsRef.current.setLookAt(0, 3, 6, 0, 0, -5, true);
        setMaxPolarAngle(Math.PI / 2.5);

        dispatch({ type: "laptopOpenAction" });
        api.start({
          rotation: [state.laptop.open === false ? Math.PI / 2 : Math.PI, 0, 0],
        });
        setIsCameraControlsEnabled(true);

        ReactGA.event({
          category: "laptop-click",
          action: "laptop-click",
          label: "Clicked the Laptop model",
        });

        break;
      }

      case "phoneClick": {
        setMaxPolarAngle(Math.PI / 3.3);

        setIsCameraControlsEnabled(true);
        dispatch({ type: "phoneOnAction" });
        cameraControlsRef?.current?.setLookAt(
          6.25,
          2.8,
          3,
          6.5,
          -3.5,
          1.25,
          true,
        );
        ReactGA.event({
          category: "phone-click",
          action: "phone-click",
          label: "Clicked the Phone model",
        });
        break;
      }

      case "postitClick": {
        setMaxPolarAngle(Math.PI / 3.3);

        dispatch({ type: "postitAction" });
        setIsCameraControlsEnabled(true);

        cameraControlsRef?.current?.setLookAt(-7, 1.4, 2, -7, -4, 0, true);

        ReactGA.event({
          category: "postit-click",
          action: "postit-click",
          label: "Clicked the Postit model",
        });
        break;
      }

      default:
        break;
    }
  }, []);

  const renderPostitContent = useMemo(() => {
    return (
      <aside className={"text-xs max-w-28"}>
        <ul className={"grid space-y-2 list-disc"}>
          <li>{t("world.personalDetails.naturality")}.</li>
          <li>{t("world.personalDetails.traveler")}.</li>
          <li>{t("world.personalDetails.music")}.</li>
          <li>{t("world.personalDetails.lifestyle")}.</li>
          <li>{t("world.personalDetails.technology")}.</li>
        </ul>
      </aside>
    );
  }, [t]);

  const renderLaptopContent = () => {
    return (
      <div
        className={
          "rounded-xl select-text max-h-[1200px] overflow-y-auto w-full min-w-full"
        }
        onMouseOver={(e) => {
          e.stopPropagation();
          e.preventDefault();
          setAdjustCamera(false);
          setIsHoveringLaptop(true);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          e.preventDefault();
          setAdjustCamera(false);
          setIsHoveringLaptop(true);
        }}
        onMouseOut={(e) => {
          e.stopPropagation();
          e.preventDefault();
          setAdjustCamera(false);
          setIsHoveringLaptop(false);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          e.preventDefault();
          setAdjustCamera(false);
          setIsHoveringLaptop(false);
        }}
      >
        <main className="overflow-x-hidden xs:w-[844px] xs:h-[844px] md:h-full lg:h-full xl:h-full md:w-full lg:w-full xl:w-full bg-slate-900 ">
          <HeroComponent />

          <AboutComponent />
          <hr className={" h-[0.5px] mx-auto  bg-gray-100 border-0 rounded "} />
          <ExperienceComponent />

          <ProjectsComponent />
          <hr className={" h-[0.5px] mx-auto  bg-gray-100 border-0 rounded "} />

          <ExpertiseComponent />
        </main>

        <footer className={"bg-slate-900 border-t-[0.25px] pt-8"}>
          <FooterComponent isWebsite={true} />
        </footer>
      </div>
    );
  };

  const renderPhoneContent = useMemo(() => {
    return (
      <aside
        className={` ${
          state.phone.on ? "brightness-100" : "brightness-0"
        } p-5  rounded-sm grid space-y-4  justify-center  bg-cover bg-no-repeat bg-center bg-[url('/imgs/introSectionBackground.jpg')] `}
      >
        <article
          className={
            "grid grid-cols-2 grid-rows-2 items-center justify-center justify-items-center gap-1"
          }
        >
          <a
            href={linkedInUrl}
            title="Open LinkedIn"
            aria-label={"Open LinkedIn"}
          >
            <MemoizedLinkedInIcon />
          </a>

          <a href={twitterUrl} title="Open Twitter" aria-label={"Open Twitter"}>
            <MemoizedTwitterIcon />
          </a>
          <a href={githubUrl} title="Open GitHub" aria-label={"Open GitHub"}>
            <MemoizedGitHubIcon />
          </a>
          <a
            title="Send E-mail"
            href={`mailto:${email}`}
            aria-label={"Send E-mail"}
          >
            <MemoizedEmailIcon />
          </a>
        </article>
      </aside>
    );
  }, [state?.phone?.on]);

  return (
    <>
      {!isHoveringLaptop && (
        <>
          {!adjustCamera && isCameraControlsEnabled && (
            <CameraControls
              ref={cameraControlsRef}
              polarRotateSpeed={0.5}
              azimuthRotateSpeed={0.5}
              enabled={isCameraControlsEnabled}
              maxPolarAngle={maxPolarAngle}
              minPolarAngle={0.5}
              dollySpeed={0.5}
              truckSpeed={0.5}
              minDistance={5.5}
              maxDistance={16}
            />
          )}
          {!adjustCamera && !isCameraControlsEnabled && (
            <OrbitControls
              makeDefault
              enabled={!isCameraControlsEnabled}
              maxPolarAngle={maxPolarAngle}
              minPolarAngle={0.5}
              zoomSpeed={0.5}
              minDistance={5.5}
              dragSpeed={0.5}
            />
          )}
        </>
      )}

      <mesh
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
        <group name={"phone"}>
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
            >
              {state.phone.on && isCameraControlsEnabled ? (
                <group>
                  <rectAreaLight
                    intensity={state.isNightModeToggled ? 0.5 : 0.25}
                    rotation={[0, 0, 0]}
                  />

                  <Html
                    transform
                    scale-y={1}
                    scale-x={1}
                    position={[0, 0, -0.87]}
                    rotation-z={Math.PI}
                    occlude={"raycast"}
                    onPointerOver={() => dispatch({ type: "phoneHoverAction" })}
                    onPointerOut={() =>
                      dispatch({ type: "phoneNotHoverAction" })
                    }
                  >
                    {renderPhoneContent}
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
            >
              {display3DText &&
                renderTooltip(
                  t("world.socialMedia"),
                  " text-xs",
                  false,
                  [0, -0.7, 1],
                  [1, 1.5, 0.5],
                  [-Math.PI / 2, 0.001, Math.PI],
                  (event) => handleClick(event, "phoneClick"),
                )}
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
          <group>
            {display3DText &&
              renderTooltip(
                state.laptop.open
                  ? t("world.closeLaptop")
                  : t("world.openLaptop"),
                "text-md",
                false,
                [0.05, 2.1, -2.3],
                [0.04, 0.03, 0.03],
                [0, 0, 0],
                (event) => handleClick(event, "laptopClick"),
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
            ></mesh>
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
          >
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube002.geometry}
              material={materials.Laptopscreen}
            >
              {state.laptop.open && isCameraControlsEnabled ? (
                <>
                  <rectAreaLight
                    color={"white"}
                    intensity={state.isNightModeToggled ? 60 : 25}
                    position={[0, 0, 0]}
                    rotation={[0.5, 0, 0]}
                    width={8}
                    height={4}
                  />
                  <Html
                    className={`border-none overflow-y-auto w-[78rem]`}
                    position={[-0.0425, 2, -1.01]}
                    scale={[0.062, 0.06, 0.1]}
                    transform
                    occlude={"raycast"}
                    rotation={[1.6, 3.14, 3.14]}
                    as={"section"}
                    fullscreen={true}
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
            />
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
        >
          {display3DText &&
            renderTooltip(
              t("world.personalDetails.title"),
              " text-xs",
              false,
              [0, 0.23, -1.1],
              [1, 0.15, 0.5],
              [0, 0, 0],
              (event) => handleClick(event, "postitClick"),
            )}
          {display3DText && (
            <Html
              onPointerOver={() => dispatch({ type: "postitHoverAction" })}
              onPointerOut={() => dispatch({ type: "postitNotHoverAction" })}
              transform
              scale={[0.5, 0.33, 0.4]}
              occlude={"raycast"}
              position={[0, 0.005, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
            >
              {renderPostitContent}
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
      </mesh>
    </>
  );
}
useGLTF.preload("/models/office-transformed.glb");
