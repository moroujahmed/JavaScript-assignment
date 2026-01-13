
// part 1
const creditSale = {
    name: "Ali Adam ",
    amountDue: 1100,
    dueDate: "2026-02-10",
    itemPurchased: "Maize"
};
const { name, amountDue } = creditSale;
console.log("Buyer's Name:", name);
console.log("Amount Due:", amountDue);

// part 2 
const maganjoStock = ['Beans', 'Maize'];
const matuggaStock = ['Rice', 'Peas'];
const totalInventory = [...maganjoStock, ...matuggaStock];
console.log(" Total  inventory", totalInventory);

// part 3
const procurement = { produce: 'Beans', tons: 500 };
const updatedProcurement = { ...procurement, price: 2000 };
console.log("Total Inventory:", totalInventory);
console.log("Updated Procurement:", updatedProcurement);