// Parent class 
class Vehicle {
  constructor(name, color, price, noofWheels) {
    console.log("Vehicle constructor called")
    this.name = name;
    this.color = color;
    this.price = price;
    this.noofWheels = noofWheels;

  }

  showNoOfWheels(){
    console.log(`${this.name} has ${this.noofWheels} wheels`)
  }

}

//  Child class
class Car extends Vehicle{
     constructor(name, color, price, noofWheels,model){
        //calling parent class Vehicle constructor 
        super(name, color, price, noofWheels)
        this.model = model
        console.log('Car Constructor called')

     }
     //method for new child class car
     makesound(){
        console.log("Beep beep")
     }
    

} 
class Bike extends Vehicle{
    constructor(name, color, price, noofWheels,braking){
        super(name, color, price, noofWheels)
        this.braking = braking
        console.log('Bike Constructor called')

     }

    canWhillie(){
        console.log("Yahhh Whellie")
    }

} 

let tesla =  new Car("Tesla","Red",12500,4,"3xper")
console.log("Details of Car ",tesla)

tesla.showNoOfWheels()
tesla.makesound()
let Mt15 = new Bike("Mt15","Black",445000,2,"ABS")
Mt15.canWhillie()
console.log(Mt15)
Mt15.showNoOfWheels()
class Tracktor extends Vehicle{
    constructor (name,color,price,noofWheels,model,farming){
        super(name,color,price,noofWheels)
        this.model = model 
        this.farming = farming 
    }
    canPlough(){
        console.log("Yes tractor can")
    }
    


    //method overriding 
    showNoOfWheels(){
        console.log(" method : show no of Wheels " )
        console.log(`Tracktor ${this.name} has ${this.noofWheels} wheels` )
    }
}
tracktor1 = new Tracktor("Mahindraa","red",450000,6,"newexp3","yes")
tracktor1.canPlough()
tracktor1.showNoOfWheels()
console.log(tracktor1)