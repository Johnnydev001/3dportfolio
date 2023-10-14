import { useState } from "react";
import { MoonIcon } from "./icons/MoonIcon.tsx";
import { SunIcon } from "./icons/SunIcon.tsx";

export const NavbarComponent = () => {
  const [isNightDayModeSet, setIsNightDayModeSet] = useState(false);

  const handleToggleNightDayMode = (event) => {
    event.stopPropagation();
    event.preventDefault();
    debugger;

    setIsNightDayModeSet(!isNightDayModeSet);

    document.dispatchEvent(
      new CustomEvent("togleNightDayMode", {
        detail: {
          isNightDayModeSet,
        },
      })
    );
  };

  return (
    <nav className="h-16 top-0 border-2 flex gap-5 justify-around items-center mx-auto w-full bg-white text-zinc-800 font-semibold">
      <a className="text-xl font-normal" href="/">
        João
      </a>

      <button onClick={handleToggleNightDayMode}>
        {isNightDayModeSet ? <SunIcon /> : <MoonIcon />}
      </button>
    </nav>
  );
};
