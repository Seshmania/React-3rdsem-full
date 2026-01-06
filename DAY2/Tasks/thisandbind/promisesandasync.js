// Task 1: Create promise that resolves
const resolvePromise = new Promise((resolve) => {
  resolve("Promise resolved")
})

// Task 2: Create promise that rejects
const rejectPromise = new Promise((_, reject) => {
  reject("Promise rejected")
})

// Task 3–4: Use .then() and .catch()
resolvePromise
  .then(result => console.log(result))
  .catch(error => console.log(error))

rejectPromise
  .then(result => console.log(result))
  .catch(error => console.log(error))

// Task 5: Convert to async/await
async function handlePromise() {
  try {
    const result = await resolvePromise
    console.log(result)
  } catch (error) {
    console.log(error)
  }
}

handlePromise()

// Task 6: Wait 2 seconds using setTimeout promise
const waitTwoSeconds = new Promise(resolve => {
  setTimeout(() => resolve("Waited 2 seconds"), 2000)
})

// Task 7: Create function that returns promise
function getData() {
  return new Promise(resolve => {
    resolve("Data received")
  })
}

// Task 8: Chain promises
getData()
  .then(data => data + " → Processed")
  .then(result => console.log(result))

// Task 9–10: Use await inside async function and multiple awaits
async function asyncFlow() {
  const first = await getData()
  const second = await waitTwoSeconds
  console.log(first)
  console.log(second)
}

asyncFlow()
