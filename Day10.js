
// part 1
const rawDealers = ["Ali", "Morouj","John", "Morouj","Ali", "Sarah", "John" , "Morouj"];
const uniqueDealers = [...new Set(rawDealers)];
console.log("Unique Dealer List:", uniqueDealers);

// part 2 
const kgPrices = new Map();
kgPrices.set("Apples", 1.5);
kgPrices.set("Bananas", 1);
kgPrices.set("Oranges", 3);
console.log(kgPrices);
console.log(kgPrices.get("Apples")); 
kgPrices.forEach((price, item) => {
  console.log(`${item}: ${price}  Uganda Shilling`);
});


// part 4
const authorizedUsers = new Set(["admin", "manager", "staff"]);
const userToCheck = "admin";
console.log(`3. is the user   "${userToCheck}" Authorized ? `, authorizedUsers.has(userToCheck));
const rawCreditSales = [
    { id: 101, amount: 5000 },
    { id: 102, amount: 7500 }
];

const dashboardRecords = rawCreditSales.map(sale => ({
    ...sale,
    status: 'DUE'
}));

console.log(" Formatted control panel records", dashboardRecords);

