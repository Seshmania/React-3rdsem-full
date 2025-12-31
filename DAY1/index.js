//var : functional scope
//let : block scope
//const : block scope
// functional scope example : variable is accessible inside the function and cannot be accessible outside the function
function test(){
    var a = 30;
    console.log("a = " , a);
    //block
    if(true){
        var b = 40;
        console.log("b=",b);
    }
    console.log("outside the block=",b);
}
//function call
test();
// console.log("Outside function:",a); //doesn't work for outside the function 

//block scope example
for(let i = 1;i<3;i++){
    console.log("i = ",i);
    const c = "hello";


}

// console.log("c = ", c);
// console.log("i = ",i);   aren't defined and can't be accessible outside the block 

