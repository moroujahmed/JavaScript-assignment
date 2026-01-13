var personName = "Morouj";
console.log("Hello ".concat(personName, ", would you like to learn some JS ?"));
console.log(personName.toLowerCase());
console.log(personName.toUpperCase());
console.log(personName.replace(/\b\w/g, function (char) { return char.toUpperCase(); }));
