
// Task 3: Import a function
import { greet } from "./module.js"

// Task 5: Import default
import add from "./module.js"

// Task 7: Rename module on import
import { siteName as appName } from "./module.js"

// Task 10: Import everything using *
import * as allExports from "./module.js"

console.log(appName)
console.log(greet("World"))
console.log(add(2, 3))
console.log(allExports.version)

const user = new allExports.User("Ram")
console.log(user.getName())
console.log(allExports.config)
