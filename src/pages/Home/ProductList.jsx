import Product from "../../components/Product";

export default function ProductList({ products }) {
    return (
        <div className="product__list flex flex-col lg:flex-row gap-y-10 lg:py-30 py-15 relative">
            <h1 className="
                our_collection
                font-[800]
                text-[3rem]
                md:text-[7rem]
                lg:text-[9rem]
                absolute
                top-0
                left-0
                right-0
                bottom-[0.9em]
                w-full
                h-auto
                bg-gradient-to-t
                from-transparent]
                to-[var(--titleColor)]
                bg-clip-text
                text-transparent
                z-[-10]
                opacity-50 "
            >
                Our Collection
            </h1>

            {products.map((product, index) => (
                <Product key={index + 1} {...product} />
            ))}
        </div>
    );
}