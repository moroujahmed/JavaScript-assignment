
// Part 1
let load = 1300; 
let meetsRequirement = load >= 1000;
console.log("Does the load meet the requirements ?", meetsRequirement);
let costStr = '5000';
let costNum = 5000;
console.log(" comparison with== :", costStr == costNum); 
console.log(" Comparison with === :", costStr === costNum);

// Part 2
let dealerName = "Jack Morouj ";
let costUgX = 15000;
let Record = (dealerName.length >= 2) && (costUgX >= 10000);
console.log(" Is the record correct", Record);
const now = new Date();
const day = now.getDate();           
const month = now.getMonth() + 1;    
const year = now.getFullYear();      
console.log(`Sale on: ${day}/${month}/${year}`);