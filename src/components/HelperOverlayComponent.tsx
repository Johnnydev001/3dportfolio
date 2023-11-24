import { useState } from "react";

export const HelpOverlayComponent = () => {
  const [isCloseClick, setIsCloseClick] = useState(false);

  const handleCloseOverlayClick = (event: {
    preventDefault: () => void;
    stopPropagation: () => void;
  }) => {
    event.preventDefault();
    event.stopPropagation();

    setIsCloseClick(!isCloseClick);

    document.dispatchEvent(
      new CustomEvent("toggleQuestionClick", {
        detail: {
          isQuestionIconClick: isCloseClick,
        },
      })
    );
  };

  return (
    <section
      onBlur={handleCloseOverlayClick}
      className="rounded-md shadow-md backdrop-blur-lg backdrop-filter grid gap-y-4 text-center absolute"
    >
      <button
        className="font-semibold justify-self-end "
        onClick={handleCloseOverlayClick}
      >
        X
      </button>
      <h1 className={"text-white xs:text-sm sm:text-md md:text-lg lg:text-xl"}>
        How to play:
      </h1>

      <h2 className={"text-white xs:text-xs sm:text-sm md:text-md lg:text-lg"}>
        Navigate with your mouse while in <strong>Camera Mode</strong> or with
        your keyboard while in <strong>Play Mode</strong>
      </h2>

      <div className="grid gap-y-2">
        <p>
          Move around using the <strong>W,A,S,D keys</strong>
        </p>
        <p>
          Jump with the <strong>Space bar</strong>
        </p>
        <p>
          Sprint with the <strong>left Shift key</strong>
        </p>
      </div>
    </section>
  );
};
