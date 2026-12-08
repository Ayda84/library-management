import lightBaner from "../images/baner/library-banner-light.png";
import darkBaner from "../images/baner/library-banner-dark.png";

export default function LibraryBanner() {
  return (
    <>
      <section className="w-full">
        <img
          src={lightBaner}
          alt="lightBaner"
          className="w-full h-auto block dark:hidden"
        />
        <img
          src={darkBaner}
          alt="darkBaner"
          className="w-full h-auto dark:block hidden"
        />
      </section>
    </>
  );
}
