/*
  task 1
  
   Create 3 variables: your name, your city, your age. Print each on its own line. Use const
    for the ones that will not change and let for age.
 */
let Myname = "Divy";
let city = "Mundra";
const age = 18;
console.log("My name :" , Myname );
console.log("city :", city);
console.log("age :", age);

/*

task 2
Using the same variables, print one sentence with a template literal:

*/ 
console.log(`Hi, I am ${Myname}. I am ${age} year old and I live in ${city}.`);

/*
task 3
width = 8 , height = 5 . Calculate and print the area and the perimeter. (Perimeter = 2 x
(width + height))
*/ 
let width = 8;
let height =5;
let perimeter =  2 * (width + height);
let area = width * height;
console.log("perimeter :",perimeter);
console.log("area :",area);
/*
task 4
Convert 37 degrees Celsius to Fahrenheit. Formula: F = C x 9 / 5 + 32 .
*/
let Celsius = 37;
let Fahrenheit = Celsius * 9 / 5+32;
console.log("Celsius (37) to Fahrenheit :", Fahrenheit);

/*
Task 5
Make 5 variables: a string, a number, a boolean, one that is undefined , one that is null .
Print typeof of each one.
*/ 
const myText = "hello";
const myNumber = 24;
const myBoolean = true;
let myUndefined;      
const myNull = null;

console.log(typeof myText);
console.log(typeof myNumber);
console.log(typeof myBoolean);
console.log(typeof myUndefined);
console.log(typeof myNull);

/*
Task 6
- Predict, then run
*/ 

console.log(`"5" + 2 = 52`,"5" + 2);
console.log(`"5" - 2= 3`,"5" - 2);
console.log(`"5" * "2" = 10`, "5" * "2");
console.log(`Number("abc")= Nan`,Number("abc"));
console.log(true + 1);
/*
Task 7
a = 10 , b = 20 . Swap their values using a third variable. Print the result.
*/ 

let a =10;
let b = 20; 
let temp = a;
a=b;
b= temp;

console.log("a= 10 swap ",a);
console.log("b = 20 swap" ,b);

/*
Task 8
Take num = 4567 .
Print the last digit (hint: % 10 )
Print the number without its last digit (hint: / 10 and Math.floor )
Print the remainder of 7 / 2 and 10 / 2
*/ 
let num = 4567;
console.log("num = 4567 Print the last digit :",num%10);

console.log("num = 4567 ,Print the number without its last digit", Math.floor(num/10));
console.log("Remainder of 7 / 2:", 7 % 2); 
console.log("Remainder of 10 / 2:", 10 % 2); 

/*
Bonus (only if you finished early) - Split the bill
Total bill is 1250 , shared by 4 friends. Print how much each pays with exactly 2
decimals. Hint: .toFixed(2)
*/ 
const totalBill = 1250;
const friends = 4;
const splitAmount = totalBill / friends;

console.log("each pays", splitAmount.toFixed(2));

