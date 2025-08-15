function createOrder(order) {
    const coffeePrices = {
        type: {
            "Capsule": 5.00,
            "Filter": 4.50, 
            "Espresso": 6.00
        },
        weight: {
            "250g": 0, 
            "500g": 5.00,
            "1000g": 9.00
        },
        grind: {
            "Wholebean": 0,
            "Filter": 0.50,
            "Cafetiere": 0.50
        },
        delivery: {
            "Every week": 7.20,
            "Every 2 weeks": 9.60,
            "Every month": 12.00
        }
    };

    let price = coffeePrices.type[order.coffee_drink] 
              + coffeePrices.weight[order.coffee_quantity]
              + coffeePrices.grind[order.coffee_ground]
              + coffeePrices.delivery[order.coffee_deliver];

    return price.toFixed(2);
}

export default createOrder;
