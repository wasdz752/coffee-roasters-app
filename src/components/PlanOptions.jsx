import GlobalContext from "../contexts/GlobalContext";
import { useContext } from "react";

export default function PlanOptions({ selectedValue, options, isOpen, actionType }) {
    const { dispatch, state } = useContext(GlobalContext);
    const banned = actionType === "GRIND_COFFEE" && state.coffee_drink === "Capsule";

    const handleChangeClick = (e) => {
        e.preventDefault()

        dispatch({ type: actionType, payload: e.target.value });

    }
    if ( !isOpen ) return null;
    
    return (
        <div className={`plan-question-options flex flex-col md:flex-row gap-10 ${banned ? "cursor-banned" : ""}`}>
            {options.map((option, index) => {
                const isSelected = selectedValue === option.title;
                return (
                    <div key={index} className={`plan-question-option relative rounded-[var(--radius)] md:px-10 md:py-12 md:pb-17 px-5 py-5 pb-7 flex items-start  flex flex-col gap-3 transition duration-300 ${isSelected ? "bg-[var(--darkCyan)]" : "hover:bg-[var(--inputBgColorHover)] bg-[var(--inputBgColor)]"}`}>
                        <input
                            type="radio"
                            id={`option-${index}`}
                            name="plan-option"
                            value={option.title}
                            checked={selectedValue === option.title}
                            onChange={(e) => {handleChangeClick(e)}}
                            className="absolute right-0 left-0 top-0 bottom-0 opacity-0 cursor-pointer"
                        />

                        <h3 className={`option_title font-[800] text-[#2C343E] text-[25px] ${isSelected ? "text-white" : ""}`}>{option.title}</h3>
                        <p className={`option_description text-start text-[#2c343e] ${isSelected ? "text-white" : ""}`}>{option.description}</p>
                    </div>
                )
            })}
        </div>
    )
}