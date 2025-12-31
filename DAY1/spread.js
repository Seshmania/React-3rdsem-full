//spread operator is used to expand or spread the elements of an array or objects
//symbol : ... 
//spread usecase : 1. merging multiple array or objects into one
arr1 = [23,43,56,78]
arr2 =  [11,22,33,4,4]
console.log(arr1)
console.log(arr2)
console.log("Merged array :", ...arr1 , ...arr2)
Array = [2,3,4,5]
// spread in object (key:value pair)
let Person = 
{
    Name:"Ram",
    Class:9,
    RollNo:10,

}
let Student = {Clzname: "Shikshyalaya",marks:60, ...Person}
console.log("Normal Object: ",Student)
