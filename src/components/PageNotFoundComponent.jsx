export const PageNotFoundComponent = () => {
  return (
    <aside
      role={"alert"}
      className={
        "h-full w-full flex text-black flex-col gap-y-4 items-center justify-center text-center bg-gradient-radial from-[#ffffff] to-[#3b4852] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 "
      }
    >
      <strong className={"grid mb-4 space-y-2"}>
        <h1 className={"text-2xl text-red-600"}>Error 404</h1>
        <h2 className={"text-lg"}>Page not found!</h2>
      </strong>
      <button
        className={
          "rounded-lg hover:opacity-100 px-4 py-1 animate-pulse hover:animate-none  border-[1px] border-black text-lg shadow-2xl mx-auto bg-blue-800 text-white"
        }
        aria-label={"page-not-found-go-home-button"}
      >
        <a href="/">Return to home page</a>
      </button>
    </aside>
  );
};
