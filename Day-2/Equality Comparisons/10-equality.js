//== converts types first (loose)
console.log(5 == "5");            
console.log(0 == "");             
console.log(null == undefined);   
console.log(null == 0);           

//=== checks type and value (strict)
console.log(5 === "5");           
console.log(null === undefined);  

//Objects are compared by reference, not content
console.log({} === {});           //if they both refer to one single refference then they are same other than that they are diff

//Object.is: like ===, with two differences
console.log(NaN === NaN);         
console.log(Object.is(NaN, NaN)); //here it is true 
console.log(0 === -0);            
console.log(Object.is(0, -0));    