function sum(n) {
  if (typeof n!== 'number' || n!== Math.floor(n)) {
    return "The value passed is not a number";
  }
  
  let total = 0;
  for (let i = 0; i <= n; i++) {
    total += i;
  }
  return total;
}
function factorial(n) {
  let result = 1;
  for (let i = n; i > 0; i--) {
    result *= i;
  }
  console.log(result);
}
function funkyMath(a, b, c, d) {
  if (arguments.length === 2) {
    return b - a;
  } else if (arguments.length === 3) {
    return a + b + c;
  } else if (arguments.length === 4) {
    return (a + b) / (c + d);
  }
}
const numbers = [1, 2, 33, 45, 6, 44];
const oddNumbers = [];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2!== 0) {
    oddNumbers.push(numbers[i]);
  }
}
oddNumbers.sort((a, b) => a - b);
console.log("Odd numbers:", oddNumbers);

const me = {
  firstName: "YourFirstName",
  lastName: "YourLastName", 
  age: 20,
  favouriteColour: "Blue",
  dreamCar: "Toyota"
};
me.favouriteFood = "Braai";

delete me.age;

console.log(me);