import { Float, Html, Outlines } from "@react-three/drei";
import { Vector3, Box3 } from "three";
import { InformationIcon } from "@components/icons/InformationIcon.jsx";
export const getModelDimensions = (model) => {
  let box;
  const size = new Vector3();

  if (model) {
    box = new Box3().setFromObject(model);
    box.getSize(size);
  }
  return size;
};

export const renderOutline = (
  color = "#ffffff",
  thickness = 0,
  isHovered = false,
) => {
  const hoveredThickness = isHovered ? thickness * 2 : thickness;

  return <Outlines color={color} thickness={hoveredThickness} />;
};

export const renderTooltip = (
  text = "",
  className = "",
  occlude = false,
  position = [0, 0, 0],
  scale = [1, 1, 1],
  rotation = [0, 0, Math.PI / 2],
  onClick = () => {},
  floatingRange = [0, 0.2],
) => {
  let isHovering = false;
  return (
    <Float
      speed={3}
      rotationIntensity={0}
      floatIntensity={1.5} // Up/down float intensity, works like a multiplier with floatingRange,defaults to 1
      floatingRange={floatingRange}
    >
      <Html
        transform
        scale={scale}
        occlude={occlude}
        position={position}
        rotation={rotation}
        className={"hover:animation-pulse cursor-pointer"}
      >
        <article
          className={`${className} flex align-middle items-center justify-center space-x-2 p-1 text-sm   text-white rounded-lg backdrop-blur-3xl backdrop-filter bg-slate-800/50 border-white border-[0.5px]  hover:border-[1px] `}
          aria-label="tooltip"
          onClick={(event) => onClick(event)}
        >
          <div className={"justify-self-center"}>
            <InformationIcon />
          </div>

          <div>{text}</div>
        </article>
      </Html>
    </Float>
  );
};
