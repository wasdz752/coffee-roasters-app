import HeroPage from "../../components/Layout/HeroPage";
import MainButton from "../../components/Layout/MainButton";

export default function HeroHome() {
    return (
        <HeroPage title="home" Image="coffeepress" minHeight="600px" gap="32px">
            <h1 className="lg:text-7xl text-5xl font-[800] md:text-start text-white">Great coffee made simple.</h1>

            <p className="text-[#C2C1BE] md:text-start">Start your mornings with the world’s best coffees. Try our expertly curated artisan coffees from our best roasters delivered directly to your door, at your schedule.</p>

            <MainButton />
        </HeroPage>
    );
}