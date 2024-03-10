import { Float, Html, Outlines } from "@react-three/drei";
import { Vector3, Box3, FrontSide, BackSide } from "three";
import { InformationIcon } from "@components/icons/InformationIcon.jsx";
import { useState } from "react";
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
) => {
  return (
    <Html
      transform
      scale={scale}
      occlude={occlude}
      position={position}
      rotation={rotation}
      className={"hover:animation-pulse"}
    >
      <article
        id={"tooltip"}
        className={`${className} flex align-middle items-center justify-center space-x-1 p-1 text-sm   text-white rounded-lg backdrop-blur-3xl backdrop-filter bg-slate-800/50 border-white border-[0.5px]  hover:border-[2px] `}
        aria-label="tooltip"
        onClick={(event) => onClick(event)}
      >
        <div className={"justify-self-center"}>
          <InformationIcon width={"0.75rem"} />
        </div>

        <div>{text}</div>
      </article>
    </Html>
  );
};
