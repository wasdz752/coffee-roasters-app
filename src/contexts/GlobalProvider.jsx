import { useState, useEffect, useReducer } from "react";
import GlobalContext from "./GlobalContext";
import CoffeeReducer from "../reducers/CoffeeReducer";

const initialState = {
  coffee_drink: null,
  coffee_type: null,
  coffee_quantity: null,
  coffee_ground: null,
  coffee_deliver: null,
};


function GlobalProvider({ children }) {
  const [screenSize, setScreenSize] = useState("desktop");
  const [ state, dispatch ] = useReducer(CoffeeReducer, initialState);
  const [ isMenu, setIsMenu ] = useState(false);
  const [isSend, setIsSend] = useState(false);
  const [ amount, setAmount ] = useState(0);
  const [ toast, setToast ] = useState({
    message: "",
    open: false
  });

  const showHideToast = (message) => {
    setToast({ message, open: true });

    setTimeout(() => {
      setToast({ message: "", open: false });
    }, 3000);
  }

  useEffect(() => {
    setIsSend(false);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w > 1024) {
        setScreenSize("desktop");
      } else if (w > 768) {
        setScreenSize("tablet");
      } else {
        setScreenSize("mobile");
      }
    };

    if (typeof window !== "undefined") handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, [screenSize]);

  return (
    <GlobalContext.Provider value={{ 
      screenSize, 
      state, 
      dispatch, 
      setIsSend, 
      isSend, 
      toast, 
      showHideToast, 
      setAmount, 
      amount, 
      isMenu, 
      setIsMenu
    }}>
      {children}
    </GlobalContext.Provider>
  );
}

export default GlobalProvider;
