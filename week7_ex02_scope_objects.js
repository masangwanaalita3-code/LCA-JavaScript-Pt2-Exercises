let globalCount = 0;

function localScopeDemo() {
  let localCount = 5; 
  console.log("Inside function - localCount:", localCount);
  console.log("Inside function - globalCount:", globalCount);
}

function modifyVariables() {
  globalCount = globalCount + 1; 
  console.log("GlobalCount modified to:", globalCount);
  
  let localCount = 10; 
  console.log("LocalCount modified to:", localCount);
}

function Student(name, age, course) {
  this.name = name;
  this.age = age;
  this.course = course;
  this.sayHello = function() {
    return "Hi, I'm " + this.name;
  };
}

const student1 = new Student("Thabo", 20, "IT");
const student2 = new Student("Aisha", 22, "Engineering");
const student3 = new Student("Lerato", 19, "Design");

console.log(student1);
console.log(student2.sayHello());

const school = {
  name: "Cape College",
  address: {
    street: "123 Main Rd",
    city: "Cape Town",
    zip: "8000"
  },
  students: 500
};

console.log(school.address.city);