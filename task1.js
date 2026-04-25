// Level 1: Variables

// Task 1:

let name = "kushal";
console.log(name);

// Task 2:

let age=20;
age = age+5;
console.log(age);

// Task 3:

const country=" I am from India"
console.log(country);


// Level 2: Data Types

// Task 4:

let str= "kushal";
let num=12;
let ispass=true;
let value;
let marks=null;

console.log(str);
console.log(num);
console.log(ispass);
console.log(value);
console.log(marks);

// Task 5:

let fruits=["apple","banana","orange","grape"]
console.log("first fruit:",fruits[0]);
console.log("last fruit:",fruits[fruits.length-1]);
console.log("middle fruit:",fruits[1]);

// Task 6:

const student = {
 fullname:"Naveen",
 age:20,
 course:"JavaScript"
}
console.log(student.fullname);
console.log(student.course);


// Level 3: Operators

// Task 7:

let a=20;
let b=5;

console.log("Addition:",a+b);
console.log("Subtraction",a-b);
console.log("Multiplication",a*b);
console.log("Division",a/b);
console.log("Modules",a%b);

// Task 8:

let x=10;
x++;
console.log(x);

// Task 9:

let result=2**5;
console.log(result);

// Level 4: Comparison

// Task 10:

console.log(10 > 5);
console.log(20 < 15);
console.log(5 == "5");
console.log(5 === "5");

// Task 11:

console.log("100" > 50);
console.log(null == undefined);

// Level 5: Logical Operators

// Task 12:

let studentage = 22;
let citizen = true;
 
console.log(studentage >=18 && citizen == true);

// Task 13:

let studentmarks = 35;

console.log(studentmarks>=35 || "fail" );

// Level 6: Ternary Operator

// Task 14:

let number=7;
console.log(number%2==0);

// Task 15:

let password = true;

if(password = true){
    console.log("welcome User");
}
else{
    console.log("Wrong Password");
    
}


// LEVEL 1 : CONCATINATION

// Task 1:

let firstName="Spider";
let secondName="Man"
console.log(firstName + " Hero " + secondName);

// Task 2:

let city= "Salem";
console.log("Welcome to "+city);

// Task 3:

let stuName = "Naveen"
let skill = "JavaScript"

console.log(stuName+" learning "+skill);

//  LEVEL 2 : TYPE CONVERSION

// Task 4:

let results="10" + 5;

console.log(results);
console.log(typeof(results));

// Task 5:

let str1="100";
let num1 = Number(str1)

console.log(typeof(num1));
console.log(num1);

let result1 = num1 + 50;
console.log(result1);


// Task 6:

let num2=0;
let str2 = String(num2);

console.log(str2);
console.log(typeof(str2));

// Task 7:

let str3="hello";
let bool=Boolean(str3);

console.log(bool);
console.log(typeof(bool));

// Task 8:

let bool1=true;
let num4= Number(bool1);

console.log(num4);
console.log(typeof(num4));


// LEVEL 3 : IF STATEMENT

// Task 9:

let age1=20;

if (age1>=18){
    console.log("Eligible  to Vote");
}else{
    console.log("You are not eligible");
}

// Task 10:

let marks1=35;
if(marks1>=35){
    console.log("Pass");
}else{
    console.log("Fail");
    
}

// Task 11:

let password1=1234;
if(password1==1234){
    console.log("Login Success");
}else{
    console.log("Wrong Password");  
}

// LEVEL 4 : ELSE IF

// Task 12:

let hour=9;

if(hour<=9){
    console.log("Morning");
}else if (hour<=12){
    console.log("Afternoon");
}else if(hour<=17){
    console.log("Evening");
}else {
    console.log("Night");
    
}


// Task 13:

let score=85;

if (score>=90){
    console.log("Grade A");
}else if(score>=75){
    console.log("Grade B");
    
}
else if ( score>=50){
    console.log("Grade C");
    
}
else{
    console.log("Fail");
    
}


// LEVEL 5 : SWITCH

// Task 14:

let day = 3;

switch(day){
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
}


// Task 15:

let color="red";

switch(color){
    case "red":
        console.log("Stop");
        break;
    case "yellow":
        console.log("Ready");
        break;
    case "green":
        console.log("Go");
        break       
}

// LEVEL 6 : FOR LOOP

// Task 16:

for(let i = 1; i <= 10; i++){
  console.log(i);
}


// Task 17:

for( let i = 2; i <= 20; i+=2){
    console.log(i);
}

// Task 18:

for(let i = 10; i >= 1; i--){
    console.log(i);
}


//  LEVEL 7 : WHILE LOOP


// Task 19:
let i=5;

while( i>=1){
    console.log(i);
    i--;
}

// Task 19:
let j = 1;

while(j <= 10){
  console.log("2 x " + j + " = " + (2*j));
  j++;
}

// LEVEL 8 : DO WHILE LOOP

// Task 21:

let k=1;
do{
    console.log(k);
    k++
}while(k<=5);

// Task 22:

let l=10;
do{
    console.log(l);
    l--
}while(l>=1);


// LEVEL 9 : FOR OF LOOP


// Task 23:

let word="javascript";
for(let char of word){
  console.log(char);
}

// Task 24:

let arr = [10,20,30,40,50];
for(let num of arr){
console.log(num);
}

// LEVEL 10 : FOR IN LOOP


// Task 25:

let student2 = {
    name:"Naveen",
    age:20,
    course:"JS"
}
for(let key in student2){
    console.log(student2[key]);
    
}

// REAL TIME TASKS


// Task 26:


let balance=5000;
let withDraw=2000;
balance=balance-withDraw;
console.log(balance);


// Task 27:

let productPrice=1000;
if(productPrice>=500){
    console.log("Discount Available");
}else{
    console.log("your total price");
    
}

// Task 28:

let userName="admin";
let password2=1234;
if(userName == "admin" && password2 == 1234){
    console.log("Login success");
}else{
    console.log("Invalid Login ");
    
}

// Task 29:

let traficLight="red";
switch (traficLight){
    case "red":
        console.log("STOP");
        break;
    case "yellow":
        console.log("WAIT");
        break;
    case ("green"):
        console.log("GO");
        break;
}

// Task 30:

for(let i = 1; i <= 15; i++){
  if(i % 2 !== 0){
    console.log(i);
  }
}


// CHALLENGE TASKS

// Task 31:

let str4="javascript";
let count=0;

for(let char of str4){
    if("aeiou".includes(char)){
        count++;
    }
}
console.log(count);


// Task 32:


let str5="hello";
let reversed = str5.split("").reverse().join("");

console.log(reversed);

// Task 33:


let arr2 = [4, 8, 2, 9, 1];

let largest = arr2[0];

for (let i = 1; i < arr2.length; i++) {
  if (arr2[i] > largest) {
    largest = arr2[i];
  }
}

console.log(largest);


// Task 34:

let sum = 0;

for(let i = 1; i <= 100; i++){
  sum += i;
}

console.log(sum);

// Task 35:

let str6 = "madam";

let reverse = str6.split("").reverse().join("");

if(str6 === reverse){
  console.log("Palindrome");
}else{
  console.log("Not Palindrome");
}
