import data from "../pages/PLan/data.json";
import { useContext } from "react";
import GlobalContext from "../contexts/GlobalContext";
import PlanQuestion from "./PlanQuestion";
import Order from "./Order";
import MainButton from "./Layout/MainButton";

function PlanForm() {
    const { state } = useContext(GlobalContext);

    return (
        <form className="plan-form w-full h-auto flex flex-col gap-10 items-end">
            {data.map((item, index) => (
                <PlanQuestion
                    key={index}
                    question={item.question}
                    options={item.options}
                    actionType={item.actionType}
                    selectedValue={state[index]}
                />
            ))}

            <Order />

            <MainButton type={"submit"}/>
        </form>
    );
}

export default PlanForm;
