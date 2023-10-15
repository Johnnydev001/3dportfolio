import { useState } from "react";
import { MoonIcon } from "./icons/MoonIcon.tsx";
import { SunIcon } from "./icons/SunIcon.tsx";
import { VolumeIcon } from "./icons/VolumeIcon.tsx";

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
    <nav className="text-lg  top-0 w-full h-16  flex justify-between items-center backdrop-filter backdrop-blur-xl  px-28 text-white font-semibold z-10 fixed">
      <a className=" font-normal text-center" href="/">
        João Saraiva
      </a>

      <div className="flex items-center gap-4">
        <div className="flex gap-4">
          <a
            className="col-start-2 col-end-3  font-normal text-center hover:border-b-[1px]"
            href="/"
          >
            About
          </a>
          <a
            className="col-start-2 col-end-3 font-normal text-center hover:border-b-[1px]"
            href="/"
          >
            Contact
          </a>
        </div>

        <div className=" flex gap-2 items-center align-middle ">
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

          <button>
            <VolumeIcon />
          </button>
        </div>
      </div>
    </nav>
  );
};
