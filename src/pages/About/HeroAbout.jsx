import HeroPage from "../../components/Layout/HeroPage";

function HeroAbout() {
    return (
        <HeroPage title={"about"} gap={"32px"} Image={"whitecup"} minHeight={null}>
            <h1 className="lg:text-[3rem] text-[2rem] text-white font-[800]">About Us</h1>

            <p className="md:text-[17px] md:text-start text-center text-white">Coffeeroasters began its journey of exotic discovery in 1999, highlighting stories of coffee from around the world. We have since been dedicated to bring the perfect cup - from bean to brew - in every shipment.</p>
        </HeroPage>
    )
}

export default HeroAbout;