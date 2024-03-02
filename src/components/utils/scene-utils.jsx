import { Html, Outlines } from "@react-three/drei";
import { Vector3, Box3 } from "three";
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
  thickness = 0.01,
  isHovered = false
) => {
  const hoveredThickness = isHovered ? thickness * 2 : thickness;

  return <Outlines color={color} thickness={hoveredThickness} angle={0.5} />;
};

export const renderTooltip = (
  text = "",
  className = "",
  occlude = false,
  position = [0, 0, 0],
  onClick = () => {},
  onPointerOver = () => {}
) => {
  let isHovering = false;
  return (
    <Html transform scale={[1, 30, 1]} occlude={occlude} position={position}>
      <div
        className={`${className} p-1 text-lg  hover:animation-spin cursor-pointer bg-gray-700 text-white `}
        aria-label="tooltip"
        onClick={onClick}
        onPointerOver={onPointerOver}
      >
        {text}
      </div>
    </Html>
  );
};
