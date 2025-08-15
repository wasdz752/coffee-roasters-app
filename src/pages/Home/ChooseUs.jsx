import Features from "./Features";
import GraySection from "../../components/Layout/GraySection";

function ChooseUs() {
    return (
        <GraySection marginBottom={"22"} height={"30"}>
            <div className="why-choose-us h-auto flex flex-col justify-between pt-0 p-5 mb-5">
                <h2 className="text-[27px] md:text-[40px] font-[800]">Why Choose Us?</h2>
                <p className="text-white text-[15px] md:text-[18px] mt-5">
                    A large part of our role is choosing which particular coffees will be featured in our range. This means working closely with the best coffee growers to give you a more impactful experience on every level.
                </p>
            </div>

            <Features features={[
                { title: "Best Quality", description: "Discover an endless variety of the world’s best artisan coffee from each of our roasters.", image: "coffee-bean" },
                { title: "Exclusive Benefits", description: "Special offers and swag when you subscribe, including 30% off your first shipment.", image: "gift" },
                { title: "Free Shipping", description: "We cover the cost and coffee is delivered fast. Peak freshness: guaranteed.", image: "truck" }
            ]}/>
        </GraySection>
    )
}

export default ChooseUs;