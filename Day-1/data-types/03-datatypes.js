let name = "Ali";        // string
let marks = 85;          // number
let passed = true;       // boolean
let address;             // undefined
let car = null;          // null (empty on purpose)
let big = 12345678901234567890n; // bigint

let student = { name: "Ali", marks: 85 }; // object

console.log(typeof name, typeof marks, typeof passed);
console.log(typeof address, typeof big, typeof student);
console.log(typeof car);  //it prints object even if the car is declared as null
console.log(student.name);

const id1 = Symbol("id");
const id2 = Symbol("id");
console.log(id1 === id2);          //false, each is unique


const animal = { eats: true };
const dog = Object.create(animal); //animal is dog's prototype
console.log(dog.eats);             //true, bcz it is in animal