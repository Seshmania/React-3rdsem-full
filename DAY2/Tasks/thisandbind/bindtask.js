
// Create object with name and method using this.
const person = {
  name: "Sandip",
  greet() {
    console.log(this.name)
  }
}

person.greet()

// Call method from another variable (this becomes undefined) 
const greetFn = person.greet
greetFn()

// Fix with .bind() 
const boundGreet = person.greet.bind(person)
boundGreet()


//Two objects using same method with .bind()
const user1 = { name: "Ram" }
const user2 = { name: "Shyam" }

function sayName() {
  console.log(this.name)
}

sayName.bind(user1)()
sayName.bind(user2)()

// this inside click handler (browser)


//this in strict mode 
"use strict"

function test() {
  console.log(this)
}

test()
//Normal function Vs Array Function 
const obj = {
  name: "Nepal",
  normal() {
    console.log(this.name)
  },
  arrow: () => {
    console.log(this)
  }
}

obj.normal()
obj.arrow()
//this in nested object 
const outer = {
  name: "Outer",
  inner: {
    name: "Inner",
    show() {
      console.log(this.name)
    }
  }
}

outer.inner.show()

//task 9 
const person1 = {
  name: "Hari",
  greet() {
    console.log(this.name)
  }
}

const person2 = { name: "Sita" }

person1.greet.call(person2)
 //task 10 
 function introduce(age, city) {
  console.log(this.name, age, city)
}

const user = { name: "Gopal" }

introduce.apply(user, [22, "Kathmandu"])

