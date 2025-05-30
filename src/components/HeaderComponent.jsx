import { NavbarComponent } from "./NavbarComponent.jsx";

export const HeaderComponent = ({
  isNightModeToggled = false,
  isWebsite = true,
}) => {
  return (
    <header
      className={`xs:text-xs sm:text-sm md:text-md lg:text-lg top-0 max-w-full z-[100000001] fixed w-full max-h-full items-center justify-center flex  ${isWebsite ? "shadow-md bg-[#0242c2] brightness-105 backdrop-blur-lg" : "bg-transparent"} `}
    >
      <NavbarComponent
        isNightModeToggled={isNightModeToggled}
        isWebsite={isWebsite}
      />
    </header>
  );
};
