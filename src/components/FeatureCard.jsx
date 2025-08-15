export default function FeatureCard({ title, description, image }) {
    return (
        <div className="feature-card bg-[var(--darkCyan)] rounded-[var(--radius)] p-8 text-center flex flex-col lg:flex items-center lg:h-[400px] lg:flex-col lg:justify-betweenlg:p-7 lg:pt-20 lg:pb-15 w-auto md:py-5 md:px-10 md:grid md:grid-cols-[1fr_2fr] md:grid-rows-2 gap-5">
            <img src={`/assets/home/desktop/icon-${image}.svg`} alt={title} className="feature_image h-auto lg:w-[30%] lg:max-w-[80px] md:row-span-2 md:w-[40%]" />
            <h4 className="feature_title font-[800] text-[25px]">{title}</h4>
            <p className="feature_description text-[17px]">{description}</p>
        </div>
    )
}
