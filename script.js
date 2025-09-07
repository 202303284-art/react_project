// alert("hello");
// let name="mai"
// console.log(name);
// var x =5;
// console.log(x)
// var x =6;
// console.log(x);





// const user = {
//  name: "ziad",
// age : "18" ,
// }
// user.age="26" ,
// console.log(user) 
// let o=5;
// let y=4;
// console.log(o+y);

for(let i=10 ; i>0; i--) {
    console.log(i)
}



let z =5 ;
let y=8;
console.log(z+y);
 
let studentName = "Mai";
let age = 20;
let city = "Cairo";

console.log(studentName);
console.log(age);
console.log(city);

let mystring="hello";
let mynumber=10;
let myboolean=true;
 
console.log(typeof mystring)
console.log(typeof mynumber)
console.log(typeof myboolean)

let num1= 10;
let num2=5;
let sum = num1+num2

console.log("Sum:", sum); // 15

let number1 = 17;
let number2 = 4;
let remainder = number1 % number2;

console.log("Remainder:", remainder); // 1


let userName = "Mai";

console.log("Welcome,"+userName + "!");


let score = 50;
console.log("intial score:", score);

score = 75;
console.log("updated score:",score);

const country = "Egypt";
console.log("country:", country);


console.log("welcome in console");
alert("hello from javascript");


let a = 10;
let b = 10;

console.log("subtract:", a-b);
console.log("multiply:", a*b);
console.log("divide:", a/b);



let camelCaseName = "Works";
let snake_case_name = "Also works";
let $dollarStart = "Valid";
let _underscore = "Valid too";


console.log(camelCaseName);
console.log(snake_case_name);
console.log($dollarStart);
console.log(_underscore);


let num = 16;
if (age>=16) ;
console.log("you are an adult")
 
let temperature = 28;

if (temperature > 30) {
  console.log("It's hot");
} else if (temperature >= 20 && temperature <= 30) {
  console.log("The weather is nice");
} else {
  console.log("It's cold");
}


let scoree =85;
if (scoree ===100) {
    console.log("perfect");
}
else if (scoree >=90) {
    console.log("excellect");
}
else if (scoree >=75) {
    console.log("very good");
}
else if  (scoree >=50) {
    console.log("passed");

}
else {
    console.log("failed");
}

let username = "Mai";

if (username !== "") {
  console.log('Welcome, ${username}');
} else {
  console.log("Please enter your name");
}

let year = 2024;

if (year % 4 === 0) {
  console.log("Leap year");
} else {
  console.log("Not a leap year");
}

let numberr = 15;

if (numberr % 3 === 0 && numberr % 5 === 0) {
  console.log("FizzBuzz");
} else if (number % 3 === 0) {
  console.log("Fizz");
} else if (number % 5 === 0) {
  console.log("Buzz");
} else {
  console.log(number);
}

let isMember = true;
let hasCoupon = false;

if (isMember || hasCoupon) {
  console.log("You get a discount!");
} else {
  console.log("No discount available");
}


let email = "mai@example.com";
let password = "123456";

if (email !== "" && password !== "") {
  if (password.length >= 6) {
    console.log("Login success");
  } else {
    console.log("Password is too short");
  }
} else {
  console.log("Fill all fields");
}

let count=0;
for(let i=1 ; i<=50;i++) {
    if(i %3 ==0)
        count++
}
console.log(count)

let row= 5;
for (let i= 0;i<=5; i++){
  let start = "";
  for (let j=1;j<=i; j++){
    start +="*"
  }
console.log(start);
}

let H= "Hello";
let reversed = "";

for (let i = H.length - 1; i>=0; i--) {
  reversed += H[i];
}

console.log(reversed);

let day = 3; // رقم اليوم
let dayName;

switch (day) {
    case 1:
        dayName = "Monday";
        break;
    case 2:
        dayName = "Tuesday";
        break;
    case 3:
        dayName = "Wednesday";
        break;
    default:
        dayName = "Invalid day number";
}

console.log(dayName);


let light = 2; // 1 = Red, 2 = Yellow, 3 = Green
let message;

switch (light) {
    case 1:
        message = " Red - STOP";
        break;
    case 2:
        message = " Yellow - GET READY";
        break;
    case 3:
        message = " Green - GO";
        break;
    default:
        message = " Invalid light number";
}

console.log(message);

function multiply(a, b) {
    console.log(a * b);
}

multiply(5, 3); // 15

function isEven(number) {
    return number % 2 === 0;
}

console.log(isEven(4)); // true
console.log(isEven(7)); // false

function greetUser(name) {
    console.log("Welcome, " + name);
}

greetUser("Mai"); // Welcome, Mai

function square(number) {
    return number * number;
}

console.log(square(5)); // 25

function getFullName(firstName, lastName) {
    return firstName + " " + lastName;
}

console.log(getFullName("John", "Doe")); // John Doe

function calculateArea(width, height) {
    return width * height;
}

console.log(calculateArea(4, 6)); // 24


function fahrenheitToCelsius(F) {
    return (F - 32) * 5 / 9;
}

console.log(fahrenheitToCelsius(68)); // 20

function minNumber(a, b) {
    return a < b ? a : b;
}

console.log(minNumber(10, 3)); // 3

let fruite= ["apple","banana","cherry"];
fruite.push("apple");
console.log(fruite);
fruite.pop("cherry");
console.log(fruite);
fruite.unshift("cherry");
console.log(fruite);
fruite.shift("apple");
console.log(fruite);

let numberss=[1,2,3];
numberss.forEach(num=>console.log(num*2));

let numbers=[1,2,3,4,5];
let doubled = numbers.map(num=>num*2)
console.log(doubled);

let numbersss=[1,2,3,4,5];
let evennumbersss = numbersss.filter(num=> num%2 ===0);
console.log(evennumbersss);

let letters =["a","b","c"]
letters.sort();
console.log(letters);

let colors = ["Red", "Blue", "Green", "Yellow", "Purple"];
console.log("First color:", colors[0]);
console.log("Last color:", colors[colors.length - 1]);


let person = {
  name:"mai",
  age:25,
  city:"cairo"
};
console.log(person.name);
console.log(person["age"]);
person.age = 26;
person["city"] = "alex";
console.log(person);
person.city = "egypt";
delete person.age;
console.log(person);

let book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  year: 1925
};

console.log("Author (dot notation):", book.author);
console.log("Author (bracket notation):", book["author"]);

book.year = 2025;
console.log("Updated year:", book.year);

book.publisher = "Scribner";
delete book.year;
console.log("After adding publisher and deleting year:", book);



