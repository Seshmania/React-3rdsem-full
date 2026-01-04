// can be done in 3 ways 
//normal export to single variable 
export const PI = 3.1415
//default export 
//this can only  be done once in a file
const area = 10
export default area
 
//multiple export at once
let x = 66
 let y = 868
export {x,y}
// export {x, y , PI} this will result in runtime error , one thing is exported at once 

// exportinf function 
let calculateAreaOfCircle = (radius)=>{
    return PI*radius*radius
}
let calculateCircumferenceOfCircle = (radius)=>{
    return 2*PI*radius
}
export {calculateAreaOfCircle, calculateCircumferenceOfCircle}
