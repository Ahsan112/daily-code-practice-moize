let age = 22;            // value can change
age = 23;

const country = "Pakistan";  // cannot be reassigned

var city = "Lahore";     // old style, mostly avoid

// Scope: let and const stay inside their { } block
if (true) {
  let secret = "inside";
  console.log(secret);
}
// console.log(secret);  //error

// Hoisting
console.log(score);      //undefined
var score = 10;

console.log(age, country, city);