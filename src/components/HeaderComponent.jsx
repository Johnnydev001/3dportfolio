import { NavbarComponent } from "./NavbarComponent.jsx";

export const HeaderComponent = ({ isNightToggleIconClick }) => {
  return (
    <header className="text-white xs:text-xs sm:text-sm md:text-md lg:text-lg top-0  max-w-full z-50 relative ">
      <NavbarComponent isNightToggleIconClick={isNightToggleIconClick} />
    </header>
  );
};
