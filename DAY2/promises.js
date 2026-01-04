// promises is a Javascript object that represent a future value 
// used to handle asynchronous operation 
// to handle the success and failure of an asynchronous operation 
//creating promise using promise class 
let myPromise = new Promise(
    //callback function 
     (resolve, reject)=> {
         setTimeout(() => {
            let CanIComplete = false;
         if(CanIComplete){
            //success case 
            resolve("Promise is completed ")
         }
         else{
            //error case 
            reject("Promise is not completed ")
         }
         }, 5000);

    }

)

console.log("Before Promise")
//consuming promises 
myPromise.then(
    (result)=>{
            console.log("Result :",result)
    }
).catch(
    (error)=>{
        console.log("Error:",error)
    }
).finally(
    ()=>{
        console.log("Finally is always called")
        
    }
)
console.log("After Promise")
