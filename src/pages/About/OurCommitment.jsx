import { useContext } from "react";
import GlobalContext from "../../contexts/GlobalContext";

export default function OurCommitment() {
    const { screenSize} = useContext(GlobalContext);

    return (
        <section className="our-commitment-container flex md:flex-row flex-col items-center justify-between gap-y-10 h-auto md:mb-5 mb-20">
            <div className="our-commitment-image w-full flex items-center justify-center h-full">
                <img src={`/assets/about/${screenSize}/image-commitment.jpg`} alt="Our Commitment Employer Image" className="h-auto lg:w-[450px] md:w-[300px] w-[90%] rounded-[var(--radius)]"/>
            </div>

            <div className="our-commitement-content w-full flex flex-col md:items-start items-center gap-5 md:gap-10 lg:px-15 lg:py-5">
                <h2 className="commitment_title font-[800] md:text-[2.3rem] text-[1.8rem]">Our Commitment</h2>

                <p className="commitment_text md:text-start text-center md:text-[17px] text-[1rem]">We’re built on a simple mission and a commitment to doing good along the way. We want to make it easy for you to discover and brew the world’s best coffee at home. It all starts at the source. To locate the specific lots we want to purchase, we travel nearly 60 days a year trying to understand the challenges and opportunities in each of these places. We collaborate with exceptional coffee growers and empower a global community of farmers through with well above fair-trade benchmarks. We also offer training, support farm community initiatives, and invest in coffee plant science. Curating only the finest blends, we roast each lot to highlight tasting profiles distinctive to their native growing region.</p> 
            </div>
        </section>
    )
}