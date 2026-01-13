
// Part 1
const salesRecord = {
    produceName: "Ahmed", // String
    tonnageInKgs: 1000,   // Number
    amountPaid: 2025,   // Number
    buyersName: "Morouj " // String
};
function validateSalesRecord(record) {
    if (typeof record.produceName === 'string' && record.tonnageInKgs > 0) {
        return "Credit sale is valid";  
    } else {
        return "Invalid Record";
    }
}
console.log(validateSalesRecord(salesRecord));
let beansQuantity = 3; 
let inventory = ['Beans', 'Beans', 'Beans', 'Maize'];
for (const item of inventory) {
    if (item === 'Beans') {
        beansQuantity--; 
    }
    if (beansQuantity === 0) {
        break;
    }
}
console.log("Manager: Beans are now out of stock.");

// Part 2
salesRecord.isCreditSale = true;          
salesRecord.dueDate = "2025-01-01";      
console.log("Updated Sales Record:");
console.log(salesRecord);


// Part 3
console.log("\n--- Checking Required Field Keys (Ex 3) ---");
const keys = Object.keys(salesRecord);
for (const key of keys) {
    console.log("Field Name:", key);
}

const individualDealer = {
    name: "Morouj Ahmed",
    contact: "0712345689"
};
// part 4
console.log("Dealer Details:");
for (const property in individualDealer) {
    console.log(`${property}: ${individualDealer[property]}`);
}