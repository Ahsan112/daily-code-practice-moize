const student = { name: "Ali", marks: 85, skills: ["HTML", "JS"] }; //creating an object
// console.log(student);
const text = JSON.stringify(student);  //object to text conversion
console.log(text);

const back = JSON.parse(text);         //text to object
console.log(back.skills[1]);           //prints the first element of skills list