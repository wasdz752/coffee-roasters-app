import Steps from "../../components/Layout/Steps";
import MainButton from "../../components/Layout/MainButton";

function HowWorks() {
    return (
        <section className="how-it-works flex flex-col items-center lg:items-start gap-20 lg:px-15 md:px-0 px-5 md:mb-30 mb-10">
            <h2 className="text-[var(--titleColor)] font-[800] text-2xl">How it Works</h2>

            <Steps textColor={"black"}/>

            <MainButton />
        </section>
    )
}

export default HowWorks;