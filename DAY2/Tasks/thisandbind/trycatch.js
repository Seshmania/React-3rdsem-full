// Task 1: Try using undefined function
try {
  undefinedFunction()
} catch (error) {
  console.log("Error:", error.message)
}

// Task 2: Divide number by zero
try {
  let result = 10 / 0
  if (!isFinite(result)) {
    throw new Error("Division by zero")
  }
  console.log(result)
} catch (error) {
  console.log(error.message)
}

// Task 3: Use custom error message
try {
  throw new Error("This is a custom error")
} catch (error) {
  console.log(error.message)
}

// Task 4: Throw error manually
function checkAge(age) {
  if (age < 18) {
    throw new Error("Age must be 18 or above")
  }
  return "Allowed"
}

try {
  console.log(checkAge(16))
} catch (error) {
  console.log(error.message)
}

// Task 5: Create function with try/catch
function safeParse(json) {
  try {
    return JSON.parse(json)
  } catch (error) {
    return "Invalid JSON"
  }
}

console.log(safeParse('{"name":"Ram"}'))

// Task 6: Multiple catch messages
try {
  let x = y + 1
} catch (error) {
  if (error instanceof ReferenceError) {
    console.log("Reference Error")
  } else {
    console.log("Other Error")
  }
}

// Task 7: Use finally
try {
  console.log("Trying...")
} catch (error) {
  console.log("Error occurred")
} finally {
  console.log("Finally always runs")
}

// Task 8: Try JSON.parse with invalid JSON
try {
  JSON.parse("{name: Ram}")
} catch (error) {
  console.log("JSON Error")
}

// Task 9: Catch error and log name
try {
  null.test()
} catch (error) {
  console.log(error.name)
}

// Task 10: Use try/catch in async function
async function asyncTask() {
  try {
    await Promise.reject("Async error")
  } catch (error) {
    console.log(error)
  }
}

asyncTask()
