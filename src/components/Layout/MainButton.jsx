import { useContext } from "react"
import GloabalContext from "../../contexts/GlobalContext";
import createOrder from "../../utils/createOrder";
import { useNavigate } from "react-router-dom";

export default function MainButton({ type }) {
    const { state, showHideToast, setIsSend, setAmount } = useContext(GloabalContext);
    const navigate = useNavigate();

    function handleCreateClick(e) {
        e.preventDefault()
        if (!state.coffee_drink) {
            return showHideToast("select a coffee drink way");
        } else if (!state.coffee_type) {
            return showHideToast("select a coffee type");
        } else if (!state.coffee_quantity) {
            return showHideToast("select a coffee quantity");
        } else if (!state.coffee_ground && state.coffee_drink !== "Capsule") {
            return showHideToast("select a coffee ground type");
        } else if (!state.coffee_deliver) {
            return showHideToast("select a delivery option");
        }

        const price = createOrder(state)

        setAmount(price)

        return setIsSend(true)

    }
    return (
        <button type={type ? type : "button"} className="main-button rounded-[5px] bg-[var(--darkCyan)] hover:bg-[var(--lightCyan)] text-white font-[800] py-4 px-10 text-lg cursor-pointer" onClick={(e) => {type ? handleCreateClick(e) : navigate("/subscribe")}}>
            Create your plan
        </button>
    )
}