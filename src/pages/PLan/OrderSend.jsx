import { useContext, useState, useEffect } from "react";
import GlobalContext from "../../contexts/GlobalContext";
import { useNavigate } from "react-router-dom";

function OrderSend() {
    const navigate = useNavigate();
    const { state, amount, isSend, setIsSend } = useContext(GlobalContext);

    const [summary, setSummary] = useState(
        `I drink my coffee as ${state.coffee_drink}, with a ${state.coffee_type} type of bean. ${state.coffee_quantity} ground ala ${state.coffee_ground}, sent to me ${state.coffee_deliver}.`
    );

    const [confirm, setConfirm] = useState(
        "Is this correct? You can proceed to checkout or go back to plan selection if something is off. Subscription discount codes can also be redeemed at the checkout."
    );

    const [buttonText, setButtonText] = useState(`Checkout - $${amount}/mo`);

    useEffect(() => {
        if (buttonText !== "Return to Menu") {
            setButtonText(`Checkout - $${amount}/mo`);
        }
    }, [amount]);

    const handleCheckout = () => {
        setSummary("Thank you for your order!");
        setConfirm("Your order has been placed successfully. You will receive a confirmation email shortly.");
        
        if (buttonText === "Return to Menu") {
            navigate("/");
            setIsSend(false);
        } else {
            setButtonText("Return to Menu");
        }
    };

    if (!isSend) return null;

    return (
        <section className="order-send-wrapper fixed bg-[#00000080] top-0 bottom-0 right-0 left-0 z-50 flex flex-col items-center justify-center">
            <div className="order-send-inner bg-white rounded-[var(--radius)] w-[33%] min-w-[300px] md:min-w-[400px]">
                <div className="order-send-head bg-[var(--bgColor)] px-7 py-7 rounded-t-[var(--radius)]">
                    <h1 className="text-start text-white font-[800] text-[30px]">Order Summary</h1>
                </div>

                <div className="order-send-content flex flex-col gap-5 px-7 py-7">
                    <h2 className={`order_summary text-[var(--titleColor)] font-[800] text-[23px] ${summary === "Thank you for your order!" ? "text-center" : "text-start"} py-3`}>{summary}</h2>
                    <p className="order_confirm text-[#83888f] text-[17px] text-start">{confirm}</p>
                
                    <button 
                        className="send-button rounded-[5px] bg-[var(--darkCyan)] hover:bg-[var(--lightCyan)] text-white font-[800] py-4 px-10 text-lg cursor-pointer" 
                        onClick={handleCheckout}
                    >
                        {buttonText}
                    </button>
                </div>
            </div>
        </section>
    );
}

export default OrderSend;
