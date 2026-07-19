let Tshirt=18;
let shoes=45;
let bag=30;
let watch=60;
let productPrices=(Tshirt+shoes+bag+watch);
console.log("Subtotal : " + productPrices);

let discount_rate=0.2;
let discount_amount=(productPrices*discount_rate);
console.log(discount_amount);

let net_total=(productPrices-discount_amount);
console.log("Net Total : " + net_total);

let deliveryFee=5;
let finalAmount =(net_total+deliveryFee);
console.log("Final Amount : " + finalAmount);




