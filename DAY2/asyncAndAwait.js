let getUserById = async() => {
    // async makes the function asynchronous and returns a promise 
    // await waits for the promise to resolve or reject 
 let response =  await fetch("https://jsonplaceholder.typicode.com/todos/1");
 result = await response.json()
 console.log(result)
};

console.log("Fetching data .......")
getUserById()
console.log("After fetching data")