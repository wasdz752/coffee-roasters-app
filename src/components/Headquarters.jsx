import Headquarter from "./Headquarter";

function Headerquarters({content}) {
    return (
        <div className="headerquarters-container flex flex-col md:flex-row justify-between w-full lg:gap-20">
            {content.map((item, index) => (
                <Headquarter key={index} {...item} />
            ))}
        </div>
    )
}

export default Headerquarters;