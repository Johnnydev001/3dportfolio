export const SunIcon = () => {
  return (
    <svg
      className="h-8 w-8 rounded-full stroke-gray-300 hover:stroke-white hover:stroke-[1.25] hover:animate-spin hover:scale-125 hover:shadow-md"
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      fill="#ffffff"
      stroke="#ffffff"
    >
      <line x1="32" y1="8" x2="32" y2="16" />
      <line x1="32" y1="56" x2="32" y2="48" />
      <line x1="56" y1="32" x2="48" y2="32" />
      <line x1="8" y1="32" x2="16" y2="32" />
      <line x1="48.97" y1="15.03" x2="43.31" y2="20.69" />
      <line x1="15.03" y1="48.97" x2="20.69" y2="43.31" />
      <line x1="48.97" y1="48.97" x2="43.31" y2="43.31" />
      <line x1="15.03" y1="15.03" x2="20.69" y2="20.69" />
      <circle cx="32" cy="32" r="8" />
    </svg>
  );
};
