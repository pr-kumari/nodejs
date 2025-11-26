/* 
the offer engine (discount rules) should load only when needed 
Improve performance _SPA , Apps , dashboard , admin)
*/
export function applyOffer(cartTotal) {
    return cartTotal > 5000 ?  cartTotal * 0.9 : cartTotal;
    // Example

}

export function getOfferMessage(cartTotal) {
    return cartTotal > 5000 ? "Congrats! You have received a 10% discount!" : "No offers available.";
}