import { useContext } from "react";
import GlobalContext from "../../contexts/GlobalContext";

function CoffeeQuality() {
    const { screenSize } = useContext(GlobalContext); 
    
    return (
        <section className="coffee-quality-wrapper min-h-[400px] bg-[var(--bgColor)] text-white rounded-[var(--radius)] lg:p-15 p-10 grid grid-cols-1 grid-rows-[1fr_2fr] md:grid-rows-2 lg:grid-cols-[1fr_1fr] lg:grid-rows-1 gap-x-10">
            <div className="coffee-quality-content flex flex-col items-center lg:items-start justify-between lg:ml-5 my-10 gap-10 md:order-1 order-2">
                <h2 className="quality_title font-[800] text-white md:text-[2rem] lg:text-[2.5rem] text-[1rem] text-center lg:text-start">Uncomprimising quality</h2>
                <p className="quality_description md:text-[18px] text-[14px] text-center lg:text-start">
                Although we work with growers who pay close attention to all stages of harvest and processing, we employ, on our end, a rigorous quality control program to avoid over-roasting or baking the coffee dry. Every bag of coffee is tagged with a roast date and batch number. Our goal is to roast consistent, user-friendly coffee, so that brewing is easy and enjoyable.
                </p>
            </div>

            <div className="quality_image relative md:order-2 order-1">
                <img src={`/assets/about/${screenSize}/image-quality.jpg`} className="md:w-[80%] h-auto rounded-[var(--radius)] absolute md:bottom-0 lg:left-15 right-[50%] lg:translate-x-[0%] transform- translate-x-[50%] lg:max-w-[450px] max-w-[300px]"/>
            </div>
        </section>
    )
}

export default CoffeeQuality;