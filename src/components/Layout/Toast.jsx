import { useContext } from "react";
import GlobalContext from "../../contexts/GlobalContext";

function Toast() {
    const { toast } = useContext(GlobalContext);

    if (!toast.open) {
        return null
    }

    return (
        <div className="toast-wrapper absolute bg-[var(--bgColor)] bottom-17 py-3 px-7 rounded-[5px]">
            <h2 className="text-white font-[800] text-[20px]"><span className="text-[var(--darkCyan)]">Please </span> {toast.message} <span className="text-[var(--darkCyan)]">!</span></h2>
        </div>
    )
}

export default Toast;