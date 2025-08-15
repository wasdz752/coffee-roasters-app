export default function Product({Image, title, description}) {
    return (
        <div className="product__box grid grid-cols-1 grid-rows-[1fr_1fr] md:grid-cols-[1fr_2.2fr] md:grid-rows-1 lg:grid-cols-1 lg:grid-rows-[1fr_0.9fr] gap-4 py-4 lg:px-7 px-10 h-auto">
            <div className="product__image w-auto h-[200px] lg:h-auto lg:max-h-[130px] flex flex-col items-start">
                <img src={`assets/home/desktop/image-${Image}.png`} alt={title} className="product__image w-full h-full object-contain" />
            </div>

            <div className="product__info flex flex-col justify-center lg:justify-between md:items-start lg:items-center md:p-0 px-5">
                <h2 className="product__title font-[800] text-[25px]">{title}</h2>
                <p className="product__description text-grey md:text-start lg:text-center">{description}</p>
            </div>
        </div>
    )
}