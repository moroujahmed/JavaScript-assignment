const dealerName = "Morouj";
const location = "Uganda/kampala";
const product = "vegetables";
const message = "Trader : " + dealerName + "  location : " + location + " | product: " + product;
console.log(message);


const trader = `Trader: ${dealerName} | location: ${location} | product: ${product}`;
console.log(trader);


let price = "180"; 
console.log(typeof price); 

let convertedPrice = Number(price); 
console.log(typeof convertedPrice); 






//4


let email = "  morOujahmeD.Com  ";
let Email2 = email.trim().toLowerCase(); 
console.log(Email2);





let rawData = "  Green Oasis-123-onion  ";
let parts = rawData.trim().toUpperCase().split("-");
let formattedMessage = `company: ${parts[0]}, code: ${parts[1]}, product: ${parts[2]}`;
console.log(formattedMessage);