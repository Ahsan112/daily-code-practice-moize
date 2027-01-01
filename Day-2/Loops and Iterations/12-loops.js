//for: when we know the count
for (let i = 1; i <= 3; i++) console.log(i);

//while: when only knows the condition not the exact no of iterations
let n = 3;
while (n > 0) { console.log(n); n--; }

//do...while: when only knows the condition not the exact no of iterations and want to iterate at least one time wheather the condition is true or false
let x = 10;
do { console.log("ran once"); } while (x < 5);

//break stops the loop, continue skips one round
for (let i = 1; i <= 5; i++) {
  if (i === 2) continue;
  if (i === 4) break;
  console.log(i);               // 1, 3
}

//for...of: values(like when we use list and other)
for (const fruit of ["apple", "mango"]) console.log(fruit);

//for...in: keys of an object(like when we use dict)
const student = { name: "Ali", marks: 85 };
for (const key in student) console.log(key, student[key]);