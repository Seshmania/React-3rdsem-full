// Arrow Function or anonymous function example 
let myFunction =() =>
    {
    return(console.log("Function is called"));
}
myFunction();

//with the paramaters 
let add = (a=0,b=0)=>{ //default parameters when no vslue is passed to the parameters
    let result = a+b;
    console.log("Sum is : ",result);

}
//function call
add(2,8);
add();    //0
add(45); //45

// single line arrow function 
let addNumbers = (a,b) => a+b
console.log(addNumbers(11,11))

