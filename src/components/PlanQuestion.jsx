import { useState, useContext } from "react";
import PlanOptions from "./PlanOptions";
import GlobalContext from "../contexts/GlobalContext";

const actionTypeToStateKey = {
    "DRINK_COFFEE": "coffee_drink",
    "CHANGE_COFFEE": "coffee_type",
    "QUANTITY_COFFEE": "coffee_quantity",
    "GRIND_COFFEE": "coffee_ground",
    "DELIVER_COFFEE": "coffee_deliver",
};

export default function PlanQuestion({ question, options, actionType }) {
    const [isOpen, setIsOpen] = useState(true);
    const { state } = useContext(GlobalContext);

    let stateKey = actionTypeToStateKey[actionType];
    let selectedValue = state[stateKey];

    return (
        <div 
            className="plan-question w-full h-auto flex flex-col gap-10 mb-10"
            data-action-type={actionType}
        >
            <div className="plan-question-title flex flex-row justify-between items-center cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
                <h1 className="question_title text-[1rem] font-[800] text-[var(--titleColor)] text-[25px]">{question}</h1>
                <img 
                    src="/assets/plan/desktop/icon-arrow.svg" 
                    alt="Icon Top Arrow" 
                    className={`w-auto h-[15px] ${isOpen ? "transform -rotate-180" : ""}`} 
                />
            </div>
            <PlanOptions 
                actionType={actionType} 
                options={options} 
                selectedValue={selectedValue} 
                isOpen={isOpen}
            />
        </div>
    );
}

