let Ticket={
    adultPrice:12,
    childPrice:8,
    snackComboPrice:5.5,

};

let Booking={
    adult:3,
    child:2,
    snackCombo:3,
};

let total =(Ticket.adultPrice*Booking.adult)+ (Ticket.childPrice*Booking.child) + (Ticket.snackComboPrice*Booking.snackCombo);
let discount_rate=0.15;
console.log("Total Ticket : " + total);

let discount_amount=(total*discount_rate.toFixed(2));
console.log(discount_amount);

let net_total=(total-discount_amount);
console.log("Net Total : " +  net_total);

let tax_rate=0.05;
let tax_amount=(net_total*tax_rate);
console.log("Add Tax : " + tax_amount.toFixed(2));

let finalCost=(net_total + tax_amount);
console.log("Final Cost : " + finalCost.toFixed(2));





