import { NavbarComponent } from "./NavbarComponent.jsx";

export const HeaderComponent = ({
  isNightToggleIconClick = false,
  isWebsite = false,
}) => {
  return (
    <header
      className={`xs:text-xs sm:text-sm md:text-md lg:text-lg top-0  max-w-full z-[100000000] relative`}
    >
      <NavbarComponent
        isNightToggleIconClick={isNightToggleIconClick}
        isWebsite={isWebsite}
      />
    </header>
  );
};
