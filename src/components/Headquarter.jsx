export default function Headquarter({title, country, description}) {
    return (
        <div className="headquarter-box flex flex-col items-center md:items-start py-15 md:pr-10 gap-10">
            <img src={`/assets/about/desktop/illustration-${country}.svg`} alt={`${country} Headquarter Image`} />
            <h1 className="headquarter_title font-[800] md:text-[30px] text-[25px] text-center md:text-start">{title}</h1>
            <p className="headquarter_content text-center md:text-start md:text-[17px] text-[20px] lg:pr-[60px]">{description}</p>
        </div>
    );
}
