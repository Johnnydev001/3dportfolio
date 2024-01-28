import { NavbarComponent } from "./NavbarComponent";

export const HeaderComponent = (props: { isNightToggleIconClick: boolean }) => {
  const { isNightToggleIconClick = false } = props;

  return (
    <header className="text-white xs:text-xs sm:text-sm md:text-md lg:text-lg top-0  max-w-full ">
      <NavbarComponent isNightToggleIconClick={isNightToggleIconClick} />
    </header>
  );
};
