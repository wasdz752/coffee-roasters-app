import { useContext } from "react";
import GlobalContext from "../contexts/GlobalContext";

export default function Order() {
    const { state } = useContext(GlobalContext);

    return (
        <div className="order-box bg-[var(--bgColor)] px-10 py-7 rounded-[var(--radius)] flex flex-col items-start w-full h-auto mb-10">
            <span className="order_summary text-[#83888f] font-[600] mb-5">ORDER SUMMARY</span>

            <h2 className="order_text text-white font-[800] text-[25px] text-start">“I drink my coffee as <span>{state.coffee_drink}</span>, with a <span>{state.coffee_type}</span> type of bean. <span>{state.coffee_quantity}</span> ground ala <span>{state.coffee_ground}</span>, sent to me <span>{state.coffee_deliver}</span>.”</h2>
        </div>
    )
}