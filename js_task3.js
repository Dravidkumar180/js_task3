// TASK – 3 

// Part 1 – Logical & Ternary Operator

// 1: Check whether a number is between 10 and 50 using logical AND.
// Input: let num = 25
// Output: "Valid Number" or "Invalid Number"

// let num = prompt("enter the number:")
// if (num >10 && num < 50) {
//     alert("valid number");
    
// }else{
//     alert("invalid number");
    
// }

// 2: Check if a user is eligible to log in.
// Condition:
// username must be "admin"
// password must be "1234"
// Use logical AND.

// let username = prompt("enter the name");
// let password = prompt("enter the password");
// if (username == "admin" && password =="1234") {
//     console.log("sucessfully loged in");
    
// }else{
//     console.log(" oops! please check the username and password");
    
// }

// 3: Using ternary operator:
// Check if a number is even or odd.

//conditon ? statement : statement ;

// let num = prompt("enter the number")
// let a= (num % 2 ===0)?"even":"odd"
// console.log(a);

// (8 % 2===0) ? console.log("even") : console.log("odd");

// 4: What is the output?
// console.log((10 === "10") || (5 > 2) && !(3 < 1));
// Explain step by step.

// flow:
//(10==="10")- false bcz strictly type equal its check the value and type too
//(5>2)- true here 5 is greater than 2
//!(3<1)-false then change as a resipocal so o/p is true 
//false || true -true - if any true cames o/p will be true 
//true && true - true - here both the o/p it's in true. in AND operator true and true  cames o/p will be true  
// final o/p is true.

// Part 2 – Type Conversion

// 5: Find the output and explain:
// console.log("5" + 2);
// console.log("5" - 2);
// console.log("5" * 2);
// console.log("5" / 2);

// console.log(typeof("5" + 2)); // o/p is 52 and using type of o/p is string
// console.log(typeof("5" - 2));// o/p is 3 and o/p is number bcz string will not work in minus
// console.log(typeof("5" * 2));// o/p is 10 and type is number bcz string will not work in multiplication
// console.log(typeof("5" / 2));//o/p is 2.5 and type is number bcz string will not work in division 

// 6: Convert the following using explicit conversion:
// let value = "100";
// - Convert to Number
// - Convert to Boolean

// let value = "100"
// console.log(typeof(Boolean(value)));
// console.log(typeof(Number(value)));

// 7: What will be the output?
// console.log(Boolean(""));
// console.log(Boolean(" "));
// console.log(Boolean(0));
// console.log(Boolean([]));
// Explain why.

// console.log(Boolean(""));// o/p is false here nothing value has been assigned. 
// so, that it will take as a "0" in boolean value of 0 is false.

// console.log(Boolean(" "));//o/p is true bcz non empty will
//  consider as a value and return as a true 

// console.log(Boolean(0)); // o/p is false bcz in boolean 
// 0 value returns as a false 

// console.log(Boolean([])); // o/p is true here there is array and 
// then non empty boolean consider as a true 

// 8: Write a program:
// If marks >= 90 → Grade A
// If marks >= 75 → Grade B
// If marks >= 50 → Grade C
// Else → Fail
// Use if else if

// let marks = prompt("please enter your marks")
// if (marks >= 90) {
//     console.log("Grade A");    
// }
// else if(marks >= 75){
//     console.log("Grade B");    
// }
// else if(marks >= 50){
//     console.log("Grade C");    
// }
// else{
//     console.log("oops! you failed");
    
// }

// 9: Traffic Signal Program using switch case:
// "red" → Stop
// "yellow" → Ready
// "green" → Go
// Default → Invalid Signal

// let Signal =prompt("enter the colour")
// switch (Signal) {
//     case "red":
//         console.log("please stop the vechile");
//         break;
//     case "yellow":
//         console.log("start the vechile");
//         break;
//     case "green":
//         console.log("Go");
//         break;
//     default:
//         console.log("Invalid signal");
//         break;
// }

// 10 (Nested If): Check eligibility:
// Age >= 18
// Height >= 160
// Weight >= 50
// If all true → "Selected"
// Else → show which condition failed.

// let age = prompt("enter your age")
// let height = prompt("enter your height")
// let weight = prompt("enter your weight")

// if (age >= 18 && age <=25) {
//     if (height >= 154 && height <=190) {
//         if (weight >=50 && weight <= 75) {
//             console.log("congrats you are selected");
            
            
//         }else{
//           console.log("weight is not eligible");
          
//         }
//     }else{
//      console.log("height is not eligible");
     
//     }
// }else{
//    console.log("age is not eligible");
   
// }

// 11: Print numbers from 1 to 20 using for loop

// for (let i = 1; i <= 20; i++) {
//     console.log(i);    
// }

// 12: Print only odd numbers from 1 to 20.

// for (let i =1 ; i <=20; i++){
//     if (i%2==1) {
//         console.log("odd",i);   
//     }  
// }

// 13: Using while loop:
// Print numbers from 10 to 1.

// let i = 10;

// while (i >= 1) {
//     console.log(i);
//     i--;
// }

// 14: Using do-while loop:
// Print numbers from 1 to 5

// let i= 1;
// do {
//     console.log(i);
//     i++;
    
// } while (i<=5);

// 15: Using for-of loop:
// Print each character from:
// let word = "STACKLY"

// let num = "stackly"
// for(let a of num){
//     console.log(a);
    
// }

// 16: Using for-in loop:
// Print both key and value from:
// let student = {
// name: "Arun",
// course: "MERN",
// duration: "6 months"
// }

// let student = {
//     name : "arun",
//     course  : "mern",
//     duration : "6 months"
//  }

//  for(let b in student){
    
//     // console.log(b+":"+student[b]);
//     console.log(`${b} : ${student[b]}`)
    
//  }

// RT-1: Login System
// If username = "admin" AND password = "1234" → "Login Success"
// Else → "Invalid Credentials"
// Use logical operator + ternary.

// let username = prompt("enter the username")
// let password = prompt("enter the password")
// let num =(username == "admin" && password == "1234")? "login success" : "invalid credentials";
// console.log(num);

// RT-2: Salary Bonus System
// If employee salary > 50000 AND experience > 3 years
// → Eligible for bonus
// Else → Not eligible

// let sal =prompt("enter the salary")
// let exp =prompt("enter the experience")
// let a = (sal > 50000 && exp > 3 )? "eligible for bonus": "not eligible";
// console.log(a);

// RT-3: Shopping Discount
// If cart amount:
// >= 5000 → 20% discount
// >= 2000 → 10% discount
// < 2000 → No discount
// Use if-else if

// let cart = prompt("enter the amount")
// if (cart >= 5000) {
//     console.log("20% discount");    
// }
// else if (cart >= 2000) {
//     console.log("10% discount");    
// }
// else if (cart <= 2000) {
//     console.log("no discount");    
// }
// else {
//     console.log("please check your cart list");
    
// }

// let cartAmount = Number(prompt("Enter cart amount:"));
// let discount = 0;

// if (cartAmount >= 5000) {
//     discount = cartAmount * 0.20;
// } else if (cartAmount >= 2000) {
//     discount = cartAmount * 0.10;
// } else {
//     discount = 0;
// }

// let finalAmount = cartAmount - discount;

// console.log("Cart Amount:", cartAmount);
// console.log("Discount:", discount);
// console.log("Final Amount to Pay:", finalAmount);

// RT-4: Even/Odd Counter
// Count how many even numbers between 1 to 50.

// let count = 0;
// for (let i = 1; i<=50; i++){
//     if (i%2 === 0) {
//         count++;
//     }
// }
// console.log(count);

// RT-5: Dynamic Greeting System
// If hour between:
// 1–6 → Good Morning
// 7–12 → Morning
// 13–16 → Good Afternoon
// 17–19 → Good Evening
// Else → Good Night

// let hour = prompt("enter the time")
// if (hour>=1 && hour<=6) {
//     console.log("early morning");    
// }
// else if (hour >= 7 && hour<=12) {
//     console.log("good morning");    
// }
// else if (hour >= 13 && hour <=16) {
//     console.log("good afternoon");    
// }
// else if (hour >= 17 && hour <=19) {
//     console.log("good evening");    
// }
// else{
//     console.log("good night");   
// }

