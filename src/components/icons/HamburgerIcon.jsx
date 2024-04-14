import { memo } from "react";

const HamburgerIcon = ({ strokeColor = "white" }) => {
  return (
    <svg
      className={`w-10 h-10 stroke-${strokeColor}  hover:stroke-[1.5]  hover:animate-spin hover:scale-110`}
      viewBox="0 0 24 24"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
      aria-labelledby="hamburgerIconTitle"
      stroke="#000000"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      color="#000000"
    >
      <title id="hamburgerIconTitle">Menu</title>
      <path d="M6 7L18 7M6 12L18 12M6 17L18 17" />
    </svg>
  );
};

export const MemoizedHamburgerIcon = memo(HamburgerIcon);
