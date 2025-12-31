//function to calc sum of array  using rest and spread
function sumOfNumbers(...numbers){
    let Arr = []
    sum = 0
    sum +=[...numbers]
    console.log("Sum is ",sum)
}
sumOfNumbers(2,3,4,5)

