console.log([NaN].indexOf(NaN));   //it is false bcz NaN === NaN always returns false 
console.log([NaN].includes(NaN));   //it is true bcz it searchs for the NaN list whether it contains the value NaN or not 
console.log(new Set([0, -0]).size); //it returs only one vlaue bcz set only contains unique values and 0 and -0 are equall