try {
  console.log(unknownName);
} catch (error) {
  console.log(error.name);                      //ReferenceError
  console.log(error.message);                   //unknownName is not defined
  console.log(error instanceof ReferenceError); //true
}

try {
  null.toString();
} catch (error) {
  console.log(error.name);                      //TypeError
}

try {
  JSON.parse("{bad}");
} catch (error) {
  console.log(error.name);                      //SyntaxError
}


// basically these are built in error types in the js