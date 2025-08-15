import FeatureCard from "../../components/FeatureCard"

function Features({ features }) {
    return (
        <div className="features-container grid lg:grid-cols-3 gap-8 absolute mx-[10%] right-0 left-0 md:mx-20">
            {features.map((feature, index) => (
                <FeatureCard key={index + 1} {...feature} />
            ))}
        </div>
    )
}

export default Features;