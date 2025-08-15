export default function StepBox({ stepNumber, title, description, border }) {
    return (
        <div className={`step-box relative flex flex-col items-center justify-between lg:items-start lg:w-auto md:w-[40%] lg:w-[33%] lg:pr-20 lg:pt-5 ${border ? 'lg:border-t-2 border-[var(--digitColor)]' : ''}`}>
            <h1 className="step_number text-[var(--digitColor)] text-[5rem] font-[800]">{stepNumber}</h1>
            <h2 className="step_title text-[1.5rem] lg:text-[2rem] font-[800] text-center lg:text-start">{title}</h2>
            <p className="step_description text-center lg:text-start mt-5 md:mt-7 text-[15px] lg:text-[18px]">{description}</p>
        </div>
    )
}
