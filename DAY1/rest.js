// without rest 

let add  = (a,b,c,d,e,f,g,h,i,j,k)=>{
    let res = a+b+c+d+e+f+g+h+i+j+k
    console.log("Add result:",res)
}
// function call 
add(1,2,3,4,5,6,7,8,9,10,11)
add(1,2,3,4,5,6,7,8,9,11)
add(1,2,3,4,5,6,7,8)

// Rest example symbol : ... 
// rest is used to combine multiple arguments into an array 
//function using rest 
let addUsingRest = (...params)=>{
    let sum = 0;
    for(let i = 0;i<params.length;i++){
        sum+=params[i]
    }
    console.log("Result is : ",sum)


}
addUsingRest(4,5,6)
addUsingRest(4,5,6,6,9,5,5,56,2,1,2,1,2,1,2,4)
