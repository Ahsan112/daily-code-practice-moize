console.log(5 > 3, 5 <= 3, 5 != "5", 5 !== "5"); //returns values in true or false on conditions

console.log(true && false);   //simple and operator 
console.log(true || false);   //simle or operator
console.log(0 || 10);         //bcz it counts 0 as false
console.log(0 ?? 10);         //?? only replaces null or undefined

//Conditional(ternary): short if...else
const age = 20;
console.log(age >= 18 ? "adult" : "minor");

//Comma: runs both, returns the last
const result = (1, 2);
console.log(result);