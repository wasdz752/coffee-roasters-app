
function CoffeeReducer(state, action) {
  switch (action.type) {
    
    case "DRINK_COFFEE":
        return {
            ...state,
            coffee_drink: action.payload,
            coffee_ground: action.payload === "Capsule" ? "Wholebean" : state.coffee_ground,
        };

    case "CHANGE_COFFEE":
      return { ...state, coffee_type: action.payload };
    
    case "QUANTITY_COFFEE":
        return {
          ...state,
          coffee_quantity: action.payload,
        };

    case "GRIND_COFFEE":
        return {
            ...state,
            coffee_ground: action.payload,
        };

    case "DELIVER_COFFEE":
        return {
            ...state,
            coffee_deliver: action.payload,
        };
        
    default:
      return state;
  }
}

export default CoffeeReducer;