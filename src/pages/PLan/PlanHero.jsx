import HeroPage from "../../components/Layout/HeroPage";

function PlanHero() {
    return (
        <HeroPage Image={"blackcup"} title={"plan"} gap={"20px"}>
            <h1 className="hero_plan_title text-white font-[800] text-[3rem] md:text-[3.5rem] lg:text-[4rem] md:text-start text-center leading-none">Create a plan</h1>
            <p className="hero_plan_description md:text-start text-center text-[var(--titleColor)] text-[1rem] md:text-[18px]">Build a subscription plan that best fits your needs. We offer an assortment of the best artisan coffees from around the globe delivered fresh to your door.</p>
        </HeroPage>
    )
}

export default PlanHero;