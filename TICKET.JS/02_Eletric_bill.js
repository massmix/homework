let unitsConsumed =350;
let costPerUnit=0.2;
let electricityBill=(unitsConsumed*costPerUnit);
console.log("ElectricityBill : " + electricityBill);

let serviceCharge=12;
let subtotal=(electricityBill+serviceCharge);
console.log("Subtotal : " + subtotal);

let tax_rate=0.08;
let tax_amount=(subtotal*tax_rate);
console.log(tax_amount.toFixed(2));

let finalBill=(subtotal+tax_amount);
console.log("Final Bill : " + finalBill);



