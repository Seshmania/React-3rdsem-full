//class is blueprint of real world objects 
class Car{
    // constructor is a function that is called at the time of object creation 
    //it is also initial setup for the object
    constructor(name,color,price){
        console.log("Constructor called")

        //defining properties 
        this.name = name
        this.color = color
        this.price = price
    }
    //defining actions or methods
    start(){
        console.log(`${this.name} started`)
    }
    stop(){
        console.log(`${this.name} stopped`)
    }
    getPrice(){
        console.log(`${this.name}, ${this.price}`)
    }
    getname(name){
        console.log(`${name} is driving ${this.name}`)
    }
}

// making objects of car 
let tesla =  new Car("Tesla","Yellow",556666666)
let BYD = new Car("BYD","Black",26565656)
//accessing property of class 
console.log("color:",tesla.color)
console.log("name:",tesla.name)
console.log("color:",BYD.color)
console.log("name:",BYD.name)
// calling methods 
BYD.start()
tesla.start()
tesla.stop()


BYD.stop()
tesla.getPrice()
BYD.getPrice()
tesla.getname("Sandip")
BYD.getname("Sandeep")