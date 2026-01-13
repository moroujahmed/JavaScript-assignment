let personName: string = "Morouj";
console.log(`Hello ${personName}, would you like to learn some JS ?`);

console.log(personName.toLowerCase());
console.log(personName.toUpperCase()); 
console.log(personName.replace(/\b\w/g, (char) => char.toUpperCase()));
// Exercise 4
console.log('Albert Einstein once said, "A person who never made a mistake never tried anything new."');


// Exercise 5
let famous_person: string = "Albert Einstein";
let message: string = `${famous_person} once said, "A person who never made a mistake never tried anything new."`;
console.log(message);


// Exercise 6
let person = "  Morouj Ali Adam  ";
console.log(person);
console.log( person.trim());


// Exercise 7 & 8
console.log(5 + 3);  
console.log(10 - 2); 
console.log(4 * 2);  
console.log(16 / 2); 

// Exercise 9
let favoriteNumber: number = 18;
let Numbermessage: string = `My favoriteNumber is ${favoriteNumber}`;
console.log(Numbermessage);