import PlanTitles from "../../components/PlanTitles";
import PlanForm from "../../components/PlanForm";
import { useContext } from "react";
import GlobalContext from "../../contexts/GlobalContext";
import Toast from "../../components/Layout/Toast";

function PlanSubscribe() {
    const { screenSize } = useContext(GlobalContext);
    return (
        <section className="plan-subscribe lg:grid grid-rows-auto grid-cols-[1fr_2fr] gap-10 relative mb-15">
            {screenSize === "desktop" && <PlanTitles /> ? <PlanTitles /> : null}
            <PlanForm />

            <Toast />
        </section>
    );
}

export default PlanSubscribe;