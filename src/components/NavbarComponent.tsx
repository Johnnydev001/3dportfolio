import { useState } from "react";
import { MoonIcon } from "./icons/MoonIcon.tsx";
import { SunIcon } from "./icons/SunIcon.tsx";

export const NavbarComponent = () => {
  const [isNightDayModeSet, setIsNightDayModeSet] = useState(false);

  const handleToggleNightDayMode = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.stopPropagation();
    event.preventDefault();
    setIsNightDayModeSet(!isNightDayModeSet);

    // document.dispatchEvent(
    //   new CustomEvent("togleNightDayMode", {
    //     detail: {
    //       isNightDayModeSet,
    //     },
    //   })
    // );
  };

  return (
    <nav className="h-16 top-0 border-2 flex gap-5 justify-between  items-center px-24 w-full bg-white text-zinc-800 font-semibold">
      <a className="text-xl font-normal " href="/">
        João
      </a>

      {isNightDayModeSet && (
        <button onClick={handleToggleNightDayMode}>
          <SunIcon />
        </button>
      )}

      {!isNightDayModeSet && (
        <button onClick={handleToggleNightDayMode}>
          <MoonIcon />
        </button>
      )}
    </nav>
  );
};
