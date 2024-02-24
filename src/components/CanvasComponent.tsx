import { Canvas } from "@react-three/fiber";
import { FooterComponent } from "./FooterComponent";

import React, {
  useCallback, useEffect,
  useReducer,
  useState,
} from "react";
import {useProgress, Center,
} from "@react-three/drei";
import { HeaderComponent } from "./HeaderComponent";
import { EffectsComponent } from "./EffectsComponent";
import {LoaderIcon} from "@components/icons/LoaderIcon.jsx";
import {Perf} from "r3f-perf";
import {OfficeComponent} from "@components/models/office/OfficeComponent.jsx";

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
  const [state, dispatch] = useReducer(reducer, initialState);
  const {  progress, errors,loaded } = useProgress()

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
    return <section className={'flex text-black flex-col gap-y-4 items-center justify-center text-center justify-items-center text-sm'}>
        <h1 className={'text-xl'}>Loading experience... </h1>
      <article className={'grid text-md mb-2'}>
        <span>  <strong className={'font-bold'}>{loaded} </strong> objects loaded - {progress.toFixed(0)}% complete. </span>
        { errors.length > 0 && (
            <p className={'text-red'}>Errors found: <strong className={'font-bold'}>{errors}</strong></p>
        )}
      </article>
      <LoaderIcon/>
    </section>
  }

  const renderIntroSection = () => {
    return <section className={'flex text-black flex-col gap-y-4 items-center justify-center text-center'}>
      <h2 className={' text-xl'}>Welcome!</h2>
     <section className={'text-md '}>
       <h3 className={'font-thin '}>In this little 3D world, i'll showcase my experience as a full-stack web developer.</h3>
       <h4 className={'font-thin mb-4'}>Feel free to explore and enjoy!</h4>
     </section>

      <button className={'rounded-lg hover:opacity-100 px-4 py-1 animate-pulse hover:animate-none  border-[1px] border-black text-lg shadow-2xl'} aria-label={'begin-experience-button'} onClick={handleBeginExperience}>Start</button>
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
// from-[${state.isNightToggleIconClick ? '#517fa4' : '#ffffff'}] to-[${state.isNightToggleIconClick ? '#3b4852' : '#243949'}]
  return (
    <section className={`relative h-full bg-gradient-radial ${state.isNightToggleIconClick ? 'from-[#517fa4] to-[#3b4852]' : 'from-[#ffffff] to-[#243949]' }`}>
      {startExperience  ? (
          <>
            <HeaderComponent isNightToggleIconClick={state.isNightToggleIconClick} />

            <Canvas
                dpr={[1, 2]}
                flat
                shadows
                camera={{
                  near: 1,
                  far: 25,
                  position: [0, 5, 20],
                  fov: 66,
                }}
            >
              <Perf position={'bottom-left'}/>

              <EffectsComponent
                  isNightModeToggled={state.isNightModeToggled}
              />

              <Center disableY>
                <OfficeComponent />
              </Center>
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
