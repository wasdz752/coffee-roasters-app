import GlobalContext from "../../contexts/GlobalContext";
import { useContext } from "react";

function GraySection({children, marginBottom, height}) {
    const { screenSize } = useContext(GlobalContext);

    return (
        <section className={`bg-[var(--bgColor)] text-white rounded-[var(--radius)] py-10 md:py-20 md:px-30 lg:px-20`} style={{marginBottom: marginBottom ? screenSize === "desktop" ?` ${marginBottom}rem`  : screenSize === "tablet" ? `${parseInt(marginBottom)}rem` : `${parseInt(marginBottom) * 2.3}rem` : "", height: height ? screenSize === "desktop" ? `${height}rem` : `${parseInt(height) * 1.2}rem`: "auto"}}>
            {children}
        </section>
    )
}

export default GraySection;