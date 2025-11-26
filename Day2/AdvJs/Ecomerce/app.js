/*
/Ecommerce
|-- app.js
|-- auth
|   `-- auth.js
`-- services
    `-- api.js
*/

import { fetchProducts } from "./services/api.js";
import { login } from "./auth/auth.js";
import { addToCart, calculateTotal } from "./cart/cart.js";
import { logInfo, logError } from "./utills/logger.js";


async function init(){
    logInfo("App Starting...");

    //1. Authenticate User
    if(!login("admin","admin123")){
        logError("Authentication Failed");
        return;
    }
    logInfo("User Authenticated");

    //2. Fetch Products
    const products = fetchProducts();
    logInfo("Products Fetched:", +JSON.stringify(products));

    //3. Add to Cart
    const cart = [];
    addToCart(cart, products[0]);
    addToCart(cart, products[1]);
    addToCart(cart, products[2]);

    //4. Calculate Total
    logInfo("Cart Total Calculated", +calculateTotal(cart));

    //5. Apply Offers
    if(calculateTotal(cart) > 5000){
        logInfo("Loading offer Engine Dynamically...");

        const offerModule = await import("./offers/offerEngine.js");
        const newTotal = offerModule.applyOffer(calculateTotal(cart));
        logInfo("New Total after Offer: " + newTotal);
        logInfo(offerModule.getOfferMessage(newTotal));
    }else{
        logInfo("No offers applicable.");
    }


}
init();