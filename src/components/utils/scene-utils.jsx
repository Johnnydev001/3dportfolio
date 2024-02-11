import { Outlines } from "@react-three/drei";
export const displayOutline = (thickness = 0.05) => {
  return (
    <Outlines
      angle={0}
      thickness={thickness}
      color="white"
      screenspace={false}
      opacity={0}
      transparent={false}
    />
  );
};
