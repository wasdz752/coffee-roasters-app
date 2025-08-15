import Bottom from "../../components/Layout/Bottom";
import Header from "../../components/Layout/Header";
import Wrapper from "../../components/Layout/Wrapper";
import HeroAbout from "./HeroAbout";
import OurCommitment from "./OurCommitment";
import CoffeeQuality from "./CoffeQuality";
import OurHeadquarters from "./OurHeadquarters";

export default function About() {
    return (
        <>
            <Header />
            <Wrapper>
                <HeroAbout />

                <OurCommitment />

                <CoffeeQuality />

                <OurHeadquarters />
            </Wrapper>
            <Bottom />
        </>
)
}