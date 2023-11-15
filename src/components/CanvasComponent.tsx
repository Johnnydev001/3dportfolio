import { Canvas } from "@react-three/fiber";
import { QuestionIcon } from "./icons/QuestionIcon";

import { NavbarComponent } from "./NavbarComponent";
import { FooterComponent } from "./FooterComponent";

import { LightsComponent } from "./LightsComponent";
import { WorldComponent } from "./WorldComponent";
import { Perf } from "r3f-perf";
import { EffectsComponent } from "./EffectsComponent";
import { Suspense, useReducer } from "react";
import { Loader } from "@react-three/drei";

export const CanvasComponent = () => {
  const initialState = {
    isQuestionIconClick: false,
  };

  const reducer = (state, action) => {
    switch (action.type) {
      case "isQuestionIconClick":
        return {
          ...state,
          isQuestionIconClick: !state.isQuestionIconClick,
        };

      default:
        break;
    }
  };

  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <section className="relative h-full">
      <Loader />

      <NavbarComponent />
      <Canvas
        onPointerDown={(e: any) => {
          e.target.requestPointerLock();
        }}
        shadows
        camera={{
          position: [0, 10, 0],
          rotation: [0, 0, Math.PI],
        }}
        style={{
          zIndex: 1,
        }}
      >
        <Suspense>
          <LightsComponent />
          <EffectsComponent />
          <WorldComponent />
          <Perf position={"bottom-left"} />
        </Suspense>
      </Canvas>

      <aside className="flex justify-center px-20 gap-4 items-center  font-normal z-10 fixed bottom-0 w-full h-16 xs:text-xs sm:text-sm md:text-md lg:text-lg ">
        <FooterComponent />
        <button className="cursor-pointer">
          <QuestionIcon
            isQuestionIconHovering={state.isQuestionIconHovering}
            dispatch={dispatch}
          />
        </button>
      </aside>
    </section>
  );
};
