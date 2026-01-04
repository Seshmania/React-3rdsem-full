// this keyword points the nearest obj where it is defined 
// this keyword usecase : 
obj1 = {
    fruitName:"mango",
    price:300,
    weight:4,
    unit:"kg",
    totalCost: function(){
        console.log("Total cost function called")
         total = this.price*this.weight
         console.log("Total Price",total)
    },
    displayFruitName: ()=>{
        console.log("Fruit Name:"+this.fruitName)
        console.log("Unit:"+this.unit)
    }
}

// calling totalCost function
obj1.totalCost()
console.log("Fruit name : ",obj1.fruitName)
// assigining totalcost function to a variable
let newFun = obj1.totalCost
newFun()
//here this keyword get hidden 
//solution: use bind to preserve the this keyword 
let newFunctionWithBind = obj1.totalCost.bind(obj1)
newFunctionWithBind()

obj1.displayFruitName() // undefined 
//Exception : "this" keyword  is not found in arrow function 
