import { useState } from "react";

export const QuestionIcon = () => {
  const [isQuestionIconClick, setIsQuestionIconClick] = useState(false);

  const handleClick = (event: {
    preventDefault: () => void;
    stopPropagation: () => void;
  }) => {
    event.preventDefault();
    event.stopPropagation();

    setIsQuestionIconClick(!isQuestionIconClick);

    document.dispatchEvent(
      new CustomEvent("toggleQuestionClick", {
        detail: {
          isQuestionIconClick,
        },
      })
    );
  };

  return (
    <svg
      onClick={handleClick}
      className={` h-8 w-8 text-red backdrop-filter backdrop-blur-lg rounded-full stroke-gray-300 hover:stroke-white hover:stroke-[1.25] hover:animate-spin hover:scale-110`}
      viewBox="-0.5 0 25 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 22.15C17.3295 22.15 21.65 17.8295 21.65 12.5C21.65 7.17042 17.3295 2.84998 12 2.84998C6.67043 2.84998 2.34998 7.17042 2.34998 12.5C2.34998 17.8295 6.67043 22.15 12 22.15Z"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 9.49999C9 7.66999 10.65 6.20999 12.54 6.54999C13.75 6.75999 14.74 7.75 14.95 8.96C15.26 10.71 14.04 12.26 12.4 12.48C12.16 12.51 11.99 12.73 11.99 12.97V14.51"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 16.5V18.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
