// Task 1–3: Create class Vehicle, add constructor, add method drive()
class Vehicle {
  constructor(name) {
    this.name = name
  }

  drive() {
    console.log(this.name + " is moving")
  }
}

// Task 4–5: Extend class Bike and override drive()
class Bike extends Vehicle {
  drive() {
    console.log(this.name + " is riding")
  }
}

// Task 6–7: Create class Student and add marks property
class Student {
  constructor(name, marks) {
    this.name = name
    this.marks = marks
  }

  info() {
    console.log(this.name + " scored " + this.marks)
  }
}

// Task 8–9: Inherit class Programmer and call parent method using super()
class Programmer extends Student {
  constructor(name, marks, language) {
    super(name, marks)
    this.language = language
  }

  info() {
    super.info()
    console.log("Programming in " + this.language)
  }
}

// Task 10: Create multiple child classes
class Car extends Vehicle {
  drive() {
    console.log(this.name + " is driving")
  }
}

class Truck extends Vehicle {
  drive() {
    console.log(this.name + " is hauling")
  }
}

const bike = new Bike("Yamaha")
bike.drive()

const coder = new Programmer("Sandip", 90, "JavaScript")
coder.info()

const car = new Car("Tesla")
car.drive()

const truck = new Truck("Volvo")
truck.drive()
