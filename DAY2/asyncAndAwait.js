let getUserById = async() => {
    // async makes the function asynchronous and returns a promise 
    // await waits for the promise to resolve or reject 
    //exception handling with try , catch and finally 
try{
     let response =  await fetch("https://jsonplaceholder.typicode.com/todos/1");
 result = await response.json()
 if(Object.keys(result).length === 0){
    throw "data is empty"
 }
 console.log(result)
}catch(e){
    console.log("Error : ",e)
    console.log("Error while fetching data")
}finally{
    console.log("Finally called")
}

};

console.log("Fetching data .......")
getUserById()
console.log("After fetching data")
