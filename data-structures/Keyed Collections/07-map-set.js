const marks = new Map(); //creates a map like we use in dict in python
marks.set("Ali", 85); //adding vales
marks.set("Sara", 92);
console.log(marks.get("Sara")); //getting specific value
console.log(marks.has("Ali"));  //checking for sepecific value on a certain condition
console.log(marks.size); //tells the size of map
marks.delete("Ali"); //delete the value of specific key

for (const [name, score] of marks) {
  console.log(name, score);
} // prints all the values and keys in map

const ids = new Set([1, 2, 2, 3, 3]); //creates a set
ids.add(4); //adding new element to the set
console.log(ids.has(2), ids.size);  // checks the size of  ids(set) and checks if it has element 2
console.log([...ids]);