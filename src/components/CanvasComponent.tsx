import { Canvas } from "@react-three/fiber";
import { FooterComponent } from "./FooterComponent";
import { WorldComponent } from "./WorldComponent";

import React, {
  useCallback, useEffect,
  useReducer,
  useRef,
  useState,
} from "react";
import {
  Loader,
  CameraControls, useProgress,
} from "@react-three/drei";
import { HeaderComponent } from "./HeaderComponent";
import { EffectsComponent } from "./EffectsComponent";
import loaderGif from '../../public/gifs/loader.gif'
import {LoaderIcon} from "@components/icons/LoaderIcon.jsx";

const initialState = {
  isNightToggleIconClick: false,
  isThirdPersonModeClick: false,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "toggleNightDayMode":
      return {
        ...state,
        isNightToggleIconClick: !state.isNightToggleIconClick,
      };

    case "toggleGameMode":
      return {
        ...state,
        isThirdPersonModeClick: !state.isThirdPersonModeClick,
      };
    default:
      break;
  }
};

export const CanvasComponent = () => {
  const [startExperience, setStartExperience] = useState(false)
  const worldRef = useRef();
  const [state, dispatch] = useReducer(reducer, initialState);
  const { active, progress, errors, item, loaded, total } = useProgress()


  const handleNightModeToggle = useCallback(() => {
    dispatch({ type: "toggleNightDayMode" });
  }, []);

  const handleCameraToggle = useCallback(() => {
    dispatch({ type: "toggleGameMode" });
  }, []);

  const handleBeginExperience = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    event.stopPropagation()

    setStartExperience(true)
  }

  const renderCustomLoader = () => {
    return <section className={'flex flex-col gap-y-2 items-center justify-center text-center text-sm'}>
        <h1>Loading experience... <strong className={'font-bold'}>{progress}</strong>  complete!</h1>
      <p> <strong className={'font-bold'}>{loaded} </strong> objects loaded, out of <strong className={'font-bold'}> {total} </strong></p>
        { errors.length > 0 && (

            <p className={'text-red'}>Errors found: <strong className={'font-bold'}>{errors}</strong></p>
        )}
      <LoaderIcon/>
    </section>
  }

  const renderIntroSection = () => {
    return <section className={'flex flex-col gap-y-4 items-center justify-center text-center'}>
      <h2 className={'font-bold text-xl'}>Welcome!</h2>
     <section>
       <h3 className={'text-sm font-thin '}>This is a <strong className={'font-bold'}>3D</strong> representation of my <strong className={'font-bold'}>professional web portfolio.</strong></h3>
       <h4 className={'text-sm font-thin '}>I will showcase my professional experience, important skills i've gathered and some other small aspects about me.</h4>
     </section>
      <p className={'text-xs font-thin mb-6'}>Feel free to explore and enjoy. </p>

      <button className={'rounded-lg hover:scale-105 p-2 hover:animate-pulse border-2 border-black text-lg shadow-2xl'} aria-label={'begin-experience-button'} onClick={handleBeginExperience}>Start</button>
    </section>
  }


  useEffect(() => {
    document.addEventListener("toggleNightDayMode", handleNightModeToggle);
    document.addEventListener("toggleGameMode", handleCameraToggle);

    return () => {
      document.removeEventListener("toggleNightDayMode", handleNightModeToggle);
      document.removeEventListener("toggleGameMode", handleCameraToggle);
    };
  });

  return (
    <section className="relative h-full bg-gradient-radial from-[#ffff] to-[#3b4852]">
      {startExperience && progress === 100 ? (
          <>

            <HeaderComponent isNightToggleIconClick={state.isNightToggleIconClick} />

            <Canvas
                dpr={[1, 2]}
                flat
                shadows
                camera={{
                  near: 1,
                  far: 25,
                  position: [0, 1.5, 11],
                  fov: 66,
                }}

            >
              <CameraControls
                  polarRotateSpeed={0.5}
                  azimuthRotateSpeed={0.5}
                  enabled={true}
                  maxPolarAngle={Math.PI / 1.9}
                  dollySpeed={0.5}
                  truckSpeed={0.4}
                  fitToSphere={worldRef.current}
              />

              <EffectsComponent
                  isNightToggleIconClick={state.isNightToggleIconClick}
              />

              <WorldComponent />
            </Canvas>

            <aside className="flex justify-center px-28 gap-4 items-center  font-normal z-10 fixed -bottom-1 w-full h-10 xs:text-xs sm:text-sm md:text-md lg:text-md ">
              <FooterComponent />
            </aside>
          </>
      ) :
          <>

            <section className={'absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 '}>
              {progress === 100 ? (
                      renderIntroSection()

                  ) :
                  (renderCustomLoader()
                  )}
            </section>
          </>

      }



    </section>
  );
};
