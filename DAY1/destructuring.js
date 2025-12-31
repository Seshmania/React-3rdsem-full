// Destructuring : extracting data from arrays or onjects
// syntax : const[a,b]= [1,2,3,4] 
// syntax : const{a,b}= {a:1,b:2}

// destructuring arrays 
let myArr = [1,2,3,4]
let [x,y,z,a,b] = myArr
console.log(x,y,z,a,b)

// {key: value}  pair for obj {name:"Ram",age:25}
let student = {
    fullName:"Hari Prasad",
    age : 30,
    address: "Rampur",
    gender:"Male",

}
let {age,gender,fullName,address} = student
console.log(age,gender,fullName,address)




