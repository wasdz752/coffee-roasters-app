import Headerquarters from "../../components/Headquarters";

function OurHeadquarters() {
    return (
        <section className="our_headquarters flex flex-col items-start px-5 lg:px-20">
            <h2 className="our_headquarters_title text-[var(--titleColor)] font-[800] text-[20px] md:text-[25px]">Our Headquarters</h2>
            <Headerquarters content={[
                {
                    title: "United Kingdom",
                    country: "uk",
                    description: "68 Asfordby Rd AlcastonSY6 1YA +44 1241 918425"
                },
                {
                    title: "Canada",
                    country: "canada",
                    description: "1528 Eglinton Avenue Toronto Ontario M4P 1A6 +1 416 485 2997"
                },
                {
                    title: "Australia",
                    country: "australia",
                    description: "36 Swanston Street Kewell Victoria +61 4 9928 3629"
                }
            ]}/>
        </section>
    )
}

export default OurHeadquarters;