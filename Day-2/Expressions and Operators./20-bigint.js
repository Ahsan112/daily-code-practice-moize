console.log(2n ** 64n);   //exponential
console.log(10n / 3n);    //no decimals in answer
console.log(5n == 5);     //true bcz in loose equality comparison 5n and 5 are same
console.log(5n === 5);    //false bcz in strict equality comparison 5n is big int and 5 in a number
// console.log(5n + 1);     //TypeError: cannot mix bcz one is bigint and the other is a number