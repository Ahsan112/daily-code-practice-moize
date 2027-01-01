// Explicit: we convert it
console.log(Number("42") + 1);  // 43
console.log(String(10) + 5);    // "105"
console.log(Boolean(""));       // false

// Implicit: JS converts it for us
console.log("5" + 2);           // "52"
console.log("5" - 2);           // 3

// Bonus: equality
console.log(5 == "5");          // true
console.log(5 === "5");         // false (prefer ===)