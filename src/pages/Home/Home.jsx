import ChooseUs from "./ChooseUs";
import HeroHome from "./HeroHome";
import HowWorks from "./HowWorks";
import Bottom from "../../components/Layout/Bottom";
import Header from "../../components/Layout/Header";
import Wrapper from "../../components/Layout/Wrapper";
import ProductList from "./ProductList";

export default function Home() {
    return (
        <>
            <Header />

            <Wrapper>
                <HeroHome />

                <ProductList products={[{
                    title: "Gran Espresso",
                    description: "Light and flavorful blend with cocoa and black pepper for an intense experience",
                    Image: "gran-espresso"
                },
                {
                    title: "Planalto",
                    description: "Brazilian dark roast with rich and velvety body, and hints of fruits and nuts",
                    Image: "planalto"
                },
                {
                    title: "Piccollo",
                    description: "Mild and smooth blend featuring notes of toasted almond and dried cherry",
                    Image: "piccollo"
                },
                {
                    title: "Danche",
                    description: "Ethiopian hand-harvested blend densely packed with vibrant fruit notes",
                    Image: "danche"
                }]}/>

                <ChooseUs />

                <HowWorks />
            </Wrapper>
            <Bottom />
        </>
    )
}