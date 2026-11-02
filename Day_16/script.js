// // function declaration
// function greet(userName) {
//     console.log(`Hello, ${userName}!`);
// }

// // invocation / run
// greet("Ajay");
// greet("Anuj");
// greet();

// ----------------------------------
// console.log("START");
// function printPrice(itemName, itemPriceInDollar) {
//     const itemPriceInINR = itemPriceInDollar * 100;
//     console.log(`${itemName} : ${itemPriceInINR}`);
// }

// printPrice("Kiwi", 2.49);
// printPrice("Honey", 6.99);
// console.log("END");
// ----------------------------------

// function add(a, b) {
//     console.log(a + b);
// }
// let result = add(2, 3);
// console.log(result);
// console.log(add(10, 20) * 2);

// -----------------------------------
"use strict";
function greet(name = "Likhilesh", city = "Delhi") {
    console.log(`${name} lives in ${city}`);
}
greet();
greet("Ajay");
greet(undefined, "Pune");
greet("Ajay", "Jaipur");
