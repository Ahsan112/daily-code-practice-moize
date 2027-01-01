function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");  //created my own error
  }
  return a / b;
}

try {
  console.log(divide(10, 2));   //normal condition
  console.log(divide(10, 0));   //error condition
} catch (error) {
  console.log(error.message);   //handle the error
} finally {
  console.log("Done");          //runs in both cases
}