import { Canvas } from "@react-three/fiber";
import { Character } from "./Character";
import { Environment, SoftShadows } from "@react-three/drei";
import { QuestionIcon } from "./icons/QuestionIcon";

export const CanvasComponent = () => {
  return (
    <section className="relative h-full">
      <Canvas shadows camera={{ zoom: 3, fov: 65, position: [0, 0, 5] }}>
        <Environment preset="city" background blur={0.1} />
        <Character />
        <SoftShadows />
      </Canvas>

      <aside className="absolute top-0 left-0 w-full h-full cursor-pointer">
        <button className="absolute right-12 bottom-2">
          <QuestionIcon />
        </button>
      </aside>
    </section>
  );
};
