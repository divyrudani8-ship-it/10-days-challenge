/*
Task 1 (4 min) - Voting eligibility
*/ 
const age = 17;
if (age >= 18) {
    console.log("Eligible to vote");
  } else {
    console.log("Not eligible to vote");
  }

/*
Task 2 (4 min) - Positive, negative or zero
*/
const number = -5;   
  if (number > 0) {
    console.log("Positive");
  } else if (number < 0) {
    console.log("Negative");
  } else {
    console.log("Zero");
  }
/*
Task 3: Grade calculator
*/
const marks = 82;   // test with 92, 55 and 30 too
  let grade;
  if (marks >= 90) {
    grade = "A";
  } else if (marks >= 75) {
    grade = "B";
  } else if (marks >= 50) {
    grade = "C";
  } else {
    grade = "Fail";
  }
  console.log("Grade:", grade);

/*
Task 4: Leap year
*/ 
  const year = 2024;   // test with 1900 and 2000 too
  const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  if (isLeap) {
    console.log(`${year} is a leap year`);
  } else {
    console.log(`${year} is not a leap year`);
  }

/*
Task 5 : Largest of three numbers
*/
const a = 15;
  const b = 42;
  const c = 27;
  let largest;
  if (a >= b && a >= c) {
    largest = a;
  } else if (b >= a && b >= c) {
    largest = b;
  } else {
    largest = c;
  }
  console.log("Largest:", largest);

/*
Task 6 :Day name with switch
*/   
const day = 3;   
  switch (day) {
    case 1:
      console.log("Monday");
      break;
    case 2:
      console.log("Tuesday");
      break;
    case 3:
      console.log("Wednesday");
      break;
    case 4:
      console.log("Thursday");
      break;
    case 5:
      console.log("Friday");
      break;
    case 6:
      console.log("Saturday");
      break;
    case 7:
      console.log("Sunday");
      break;
    default:
      console.log("Invalid day");
  }
/*
Task 7: Ternary operator
*/
const n = 7;
  const result = n % 2 === 0 ? "Even" : "Odd";
  console.log(`${n} is ${result}`);

/*
Task 8: Predict the output
*/   
console.log(5 == "5");           
console.log(5 === "5");          
console.log(0 == false);          
console.log(null == undefined);   
console.log(null === undefined);  
console.log(NaN === NaN);         
console.log(
  Boolean(0),          
  Boolean(""),         
  Boolean("hello"),    
  Boolean([]),        
  Boolean(null),     
  Boolean(undefined),  
  Boolean("0")     
   );

/*
BONUS A: Simple login
*/   
const enteredUser = "admin";
  const enteredPass = "1234";
  if (enteredUser === "admin" && enteredPass === "1234") {
    console.log("Welcome, admin!");
  } else {
    console.log("Wrong username or password");
  }

/*
BONUS B: Ticket discount
*/ 
const na = 65;   // test with 8 and 30
  if (na < 12 || na >= 60) {
    console.log("50% discount");
  } else {
    console.log("No discount");
  }