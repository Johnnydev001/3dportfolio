import { Outlines } from "@react-three/drei";
export const displayOutline = (thickness = 0.03) => {
  return (
    <Outlines
      angle={Math.PI / 1.5}
      thickness={thickness}
      color="#063970"
      screenspace={false}
      opacity={1}
      transparent={false}
    />
  );
};
