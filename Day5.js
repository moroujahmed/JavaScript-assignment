// part 1 
let kglProduce = ["Beans", "Grain Maize", "Cow peas", "G-nuts", "Soybeans"];
kglProduce.push("Green Peas");
kglProduce.shift();



console.log(kglProduce);

// part 2 
let branch1Sales = [100, 200, 150];
let branch2Sales = [300, 400];
let totalSales = branch1Sales.concat(branch2Sales);
console.log(totalSales)