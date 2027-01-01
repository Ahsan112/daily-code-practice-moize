//Arithmetic
console.log(7 + 2, 7 - 2, 7 * 2);
console.log(7 / 2, 7 % 2, 7 ** 2);

//Assignment
let x = 10;
x += 5; x -= 3; x *= 2;
console.log(x);                     
x /= 4; x %= 4; x **= 3;
console.log(x);                     

//Unary: works on one value
let i = 5;
console.log(i++);                   //use, then add
console.log(++i);                   //add, then use
console.log(i--, --i);              //use, then sub and sub, then sub 
console.log(-i, +"42", !true);      
console.log(typeof i);              
const car = { color: "red" };
delete car.color;
console.log(car);