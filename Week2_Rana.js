// option 1 


// brokencode
function applyDiscount(cart,discount) {
  let finalPrice=_;

  cart.forEach(item=> {
    item.price= item.price - (item.price*discount);
    finalPrice.push(item.price.toFixed(2));
  });
return finalPrice;
}
const cart = [
  {id:1,price:100},
   {id:2,price:200}
];

console.log(applyDiscount(cart,0.1));
console.log(cart);

// problematic lines
// cart.forEach...


// correct version of the code
const cart = [
  {id:1,price:100},
 {id:2,price:200}
]

function applyDiscount(cart,discount) {
  let finalPrice=_;

  result=cart.forEach((cart,price)=> cart + price)
{
  return finalPrice;
}
}

console.log(cart)
applyDiscount()



// why the code was wrong
// forEach is inside a function(idk whether it can be use like that)
// console.log(applyDiscount(cart,0,1)) here applyDiscount is a function so instead of console we want to call the function


// option2

function isStrongPassword(password)

if (password){
  
}

// problem2

let username=["alice,"BOB","alice","bob","CHARLIE"]

  
