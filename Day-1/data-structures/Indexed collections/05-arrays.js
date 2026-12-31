const fruits = ["apple", "banana", "mango"];
console.log(fruits[0], fruits.length);

fruits.push("orange");     //add at end
console.log(fruits, fruits.length);
fruits.pop();              //remove from end
console.log(fruits, fruits.length);
fruits.unshift("kiwi");    //add at start
console.log(fruits, fruits.length);
fruits.shift();            //remove from start
console.log(fruits, fruits.length);

console.log(fruits.includes("mango"));   //check if the certain elements is in the list
console.log(fruits.indexOf("banana"));   //checks the index of certain element
console.log(fruits.slice(0, 2));         //copy: ['apple', 'banana']

fruits.splice(1, 1, "grapes");           //replace 1 item at index 1
console.log(fruits);                     

const nums = [1, 2, 3, 4];
console.log(nums.map(n => n * 2));
console.log(nums.filter(n => n > 2));
console.log(nums.find(n => n > 2));
console.log(nums.reduce((sum, n) => sum + n, 0));