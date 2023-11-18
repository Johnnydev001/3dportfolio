export const VolumeIcon = (props: { color: string }) => {
  const { color = "#d1d5db" } = props;
  return (
    <svg
      className="w-7 h-7 stroke-gray-300  hover:stroke-[1.25]  hover:animate-spin hover:scale-110"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7 9H3C2.44772 9 2 9.44772 2 10V14C2 14.5523 2.44772 15 3 15H7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 9L11 6V18L7 15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 15.7652C16.2742 15.1162 17.1469 13.7921 17.1469 12.2641C17.1469 10.7361 16.2742 9.41195 15 8.76294"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.3604 6.37402C19.2105 7.67686 20.4192 9.82931 20.4192 12.2641C20.4192 14.6988 19.2105 16.8513 17.3604 18.1541"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
