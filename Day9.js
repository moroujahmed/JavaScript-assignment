
// Part 1 
const salesList = [
    { amountPaid: 123 },
    { amountPaid: 456 },
    { amountPaid: 7890 }
];
const total = salesList.reduce((total, sale) => {
    return total + sale.amountPaid;
}, 0);
console.log("Total Revenue:", total);

// Part 2
// إنشاء مصفوفة للمخزون
const inventory = [
    { produceName: "Maize", tonnage: 50 },
    { produceName: "Beans", tonnage: 0 },  // نافذ
    { produceName: "Soya", tonnage: 10 },
    { produceName: "Rice", tonnage: 0 }   // نافذ
];

// إرجاع قائمة بالمنتجات التي وزنها يساوي 0
const outOfStockItems = inventory.filter(item => item.tonnage === 0);

console.log("Out-of-Stock Notification for Manager:", outOfStockItems);

// Part 3 
//(Record Formatting) 
const rawCreditSales = [
    { id: 1, amount: 12345 },
    { id: 2, amount: 67890 }
];

const formattedSales = rawCreditSales.map(sale => ({ ...sale, status: 'DUE' }));
console.log(formattedSales);







