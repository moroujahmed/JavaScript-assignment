
// Part 1
let dailyProcurement = [1200, 850, 1000, 900];
// let totalTonnage = 0; 
// for (let i = 0; i < dailyProcurement.length; i++) {
//     totalTonnage += dailyProcurement[i];
// }
// let averageTonnage = totalTonnage / dailyProcurement.length;

function tonnageCheck(data) {
    let total = 0;
    for (let i = 0; i < data.length; i++) {
        total += data[i];
    }
    return total / data.length;
}
 console.log("Average daily tonnage procured: " + tonnageCheck(dailyProcurement));

// Part 2
const credits = ['paid', 'due', 'paid'];
//    Write your loop here
for (const status of credits) { 
    if (status === 'paid') {
        continue;
    }
    console.log("Record status: " + status);
}


// part 3
let beansQuantity = 3;
let inventory = ['Beans', 'Beans', 'Beans', 'Maize', 'Rice'];

for (const item of inventory) {
    if (item === 'Beans') {
        beansQuantity--;     
        console.log("Beans found! Remaining: " + beansQuantity);
    }
 
    if (beansQuantity === 0) {
        break;
    }
}
console.log("Manager: Beans are now out of stock.");




