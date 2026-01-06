// array is collection of elements 
// symbol []
let myArr = [90,60,45,15,12]
console.log(myArr)
//accessing element of some index
console.log("Element of 0 index : ",myArr[0])
console.log("Element of 1st index : ",myArr[1])
console.log("Element of 2nd index : ",myArr[2])
console.log("Element of 3rd index : ",myArr[3])
console.log("Element of 4th index : ",myArr[4])

for(let i = 0;i<myArr.length;i++){
    console.log(i," is : ",myArr[i])
}


///using ForEach ==> extension function of array ; used by array(extension).foreach
myArr.forEach(element => {
    console.log("element is ",element)
    
});
let tempArray = []
myArr.forEach((element,index)=> {
    console.log(`element = ${element} and index = ${index}`)
    tempArray.push(element*10)
    
});

console.log(tempArray)

//using map in array 
let modifiedarr = myArr.map(
    (element , index)=>{
        return element*10
    }
)
console.log("Modified Array is : ",modifiedarr)
//filter function of array
 let result = myArr.filter(
    (element,index)=>{
           return element > 50 
    }
)
console.log(result)
newArr = [100,25,35,45,55,65]
 let resulteven = newArr.filter(
    (element,index)=>{
           return (element %2===0) 
    }
)
console.log("Even no of array : ",resulteven)
 let resultodd = newArr.filter(
    (element,index)=>{
           return (element %2!==0) 
    }
)
console.log("Odd no of array : ",resultodd)

//reduce function of array 
let res = newArr.reduce(
    (accumulator , element)=>{
            return accumulator*element
    }
)
console.log("Multiplied : ",res)

//find function of array 

 
let resofFind = newArr.find(
    (element, index)=>{
            return element>50
    }
)
console.log("Searched element : ",resofFind)