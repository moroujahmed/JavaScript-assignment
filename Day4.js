
// Part 1 
let userRole = 'Manager'; 
if (userRole === 'Director') {
    console.log("Viewing Totals Only");
} 
else if (userRole === 'Manager') {
    console.log(" Can record  procurement & sales.");
} 
else if (userRole === 'Sales Agent') {
    console.log(" can record sales only ");
} 
else {
    console.log("Access Denied");
}





// part 2 
let buyerName = "John";
let amountDue = 13045;
let produceName = "Rice";

if (
  buyerName.length >= 2 &&
  amountDue.toString().length >= 5 &&
  produceName !== ""
) {
  console.log("Credit sale is valid");
} else {
  console.log("Credit sale is invalid");
}

// part 3
let produceType = " beans "
/*
switch (produceType) {
    case 'Beans':
        console.log("Processing a shipment of beans.");
        break;
    case 'G-nuts':
        console.log("Groundnuts selected. Check stock levels.");
        break;
    default:
        // Handles 'Cow peas', 'Grain Maize', and 'Soybeans'
        console.log("Handling other produce types: " + produceType);
}
*/

// لا تحذف المنطق، بل ضعه داخل دالة قابلة لإعادة الاستخدام
function validateProduce(produceType) {
    
    // تنظيف النص: إزالة المسافات وتحويل أول حرف لكبير ليطابق الحالات
    let cleanedType = produceType.trim();
    cleanedType = cleanedType.charAt(0).toUpperCase() + cleanedType.slice(1);

    switch (cleanedType) {
        case 'Beans':
            return "Processing a shipment of beans.";
        case 'G-nuts':
            return "Groundnuts selected. Check stock levels.";
        default:
            return "Handling other produce types: " + cleanedType;
    }
}

// الآن يمكنك استدعاء "الآلة" في أي وقت
console.log(validateProduce(" beans "));






/*

let m = "5";
let n = 5;
if (m = n){
    console.log("hello fom here?/")
}else if(m = n  || n == m  && m !== n );
*/