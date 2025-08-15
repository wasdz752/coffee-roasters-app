import StepBox from "./StepBox";

function Steps({ textColor }) {
    return (
        <div className={`steps-container flex flex-col text-${textColor} md:flex-row items-start md:gap-x-20 lg:gap-x-0 gap-y-10 w-full lg:flex-nowrap md:flex-wrap md:justify-center`}>
            <StepBox stepNumber={"01"} title="Pick your coffee" description="Select from our evolving range of artisan coffees. Our beans are ethically sourced and we pay fair prices for them. There are new coffees in all profiles every month for you to try out." border={true}/>
            <StepBox stepNumber={"02"} title="Choose the frequency" description="Customize your order frequency, quantity, even your roast style and grind type. Pause, skip or cancel your subscription with no commitment through our online portal." border={true}/>
            <StepBox stepNumber={"03"} title="Receive and enjoy!" description="We ship your package within 48 hours, freshly roasted. Sit back and enjoy award-winning world-class coffees curated to provide a distinct tasting experience."/>
        </div>
    )
}

export default Steps;