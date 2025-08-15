import { useContext } from "react";
import GlobalContext from "../../contexts/GlobalContext";

function HeroPage({ title, Image, minHeight, gap, children }) {
  const { screenSize } = useContext(GlobalContext);

  return (
    <section
      className={`hero-${title}-wrapper rounded-[var(--radius)] flex flex-row items-center justify-start bg-cover bg-center w-full px-[5%] md:px-22 px-10 ${minHeight ? '' : 'h-auto lg:py-27 md:py-20'} py-30`}
      style={{
        backgroundImage: `url(assets/${title}/${screenSize}/image-hero-${Image}.jpg)`,
        ...(minHeight && screenSize === "desktop" ? { minHeight: minHeight } : {}),
      }}
    >
      <div className={`hero-inner flex flex-col items-center md:items-start lg:w-[40%] md:w-[60%]`} style={{ gap: `${gap}` }}>
        {children}
      </div>
    </section>
  );
}

export default HeroPage;
