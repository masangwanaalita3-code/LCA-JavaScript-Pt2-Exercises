
const message = `Hello student!
This is line 2 of my message.
Line 3 shows how easy multiline strings are with template literals.
No need for \n or + concatenation.`;

console.log(message);

function createCard(name, course, age) {
  return `
    <div class="student-card">
      <h2>${name}</h2>
      <p>Course: ${course}</p>
      <p>Age: ${age}</p>
      <p>Status: ${age >= 18 ? 'Adult' : 'Minor'}</p>
    </div>
  `;
}

console.log(createCard('Thabo', 'IT', 20));

function add(a, b) {
  return a + b;
}

const addArrow = (a, b) => a + b;

function square(num) {
  return num * num;
}

const squareArrow = num => num * num;

console.log(addArrow(5, 3)); 
console.log(squareArrow(4)); 

const numbers = [1, 2, 3, 4, 5, 6];

const doubled = numbers.map(num => num * 2);

const evens = numbers.filter(num => num % 2 === 0);

const sum = numbers.reduce((total, num) => total + num, 0);

numbers.forEach(num => console.log(`Number: ${num}`));

console.log('Doubled:', doubled); 
console.log('Evens:', evens);    
console.log('Sum:', sum);         