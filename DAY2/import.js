// import that is default export 
import { calculateAreaOfCircle, calculateCircumferenceOfCircle } from "../export.js"
import area,{PI,x,y} from "../export.js"
// import{PI,x,y} from "./export.js"


//normal export 

console.log(area)
console.log("Value of PI , X , Y",PI,x,y)
let Area = calculateAreaOfCircle(30)
console.log("Area is : ",Area)
let perimeter = calculateCircumferenceOfCircle(7)
console.log("Circumference is : ",perimeter)