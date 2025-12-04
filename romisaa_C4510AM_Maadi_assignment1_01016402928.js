// 1. Convert the string "123" to a number and add 7. 
 console.log(Number("123")+7);

 // 2. Check if the given variable is falsy and return "Invalid" if it is.
function checkvalue(value){
    if(!value){
        console.log("invalid");

    }else{ console.log(value) }
} checkvalue(null)

//3.Use for loop to print all numbers between 1 and 10, skipping even numbers using continue
 for(let i=0 ;i<=10;i++){
    if(i%2==0){ 
        continue;
       } console.log(i)
    };
    
//4.Create an array of numbers and return only the even numbers using filter method.
    let arr= [1, 2, 3, 4, 5];
    let even_numbers=arr.filter(num => num %2==0)
    console.log(even_numbers);

 //5. Use the spread operator to merge two arrays, then return the merged array.
let arr1=[1, 2, 3];
let arr2= [4, 5, 6];
let mergedArray=[...arr1 , ...arr2];
console.log(mergedArray);

//6.Use a switch statement to return the day of the week given a number (1 = Sunday, 7 = Saturday).
let day=2;
switch(true){
    case day==1:
        console.log("sunday")
        break;
         case day==2:
        console.log("monday")
         break;
         case day==3:
        console.log("tuesday")
         break;
         case day==4:
        console.log("wensday")
         break;
       case day==5:
        console.log("thurthday")
        default:
        console.log("day invalid")

}
//7.Create an array of strings and return their lengths using map method
let arrStrings=["a", "ab", "abc"];
let arrResult=arrStrings.map(word=>word .length);
console.log(arrResult);
//8.Write a function that checks if a number is divisible by 3 and 5.
function checkNumber(num){
    if(num%3==0 && num%5==0){
        console.log("Divisible by both")
    }else{
        console.log("Not Divisible by both")

    }
}
checkNumber(15)

//9.Write a function using arrow syntax to return the square of a number
let squareNumber=(num) =>{
    console.log(num*num);}
squareNumber(5)
//10.Write a function that destructures an object to extract values and returns a formatted string.
 
function destrctObject(person) {
    const { name, age } = person;
    console.log(`${name} is ${age} years old`);
}

const person = { name: 'John', age: 25 };
 destrctObject(person);
//11.Write a function that accepts multiple parameters (two or more) and returns their sum.
 function sumNum(...nums){
return nums.reduce((total,num)=>total+num,0)
 }
 console.log((sumNum(1,2,3,4,5)));
 //12.Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
function delayedSuccess() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {resolve("Success");}, 3000); 
  });
}
delayedSuccess().then(message => console.log(message));

//13. Write a function to find the largest number in an array.
let nums=[1, 3, 7, 2, 4];
function largeNum(num){
return Math.max(...num)
}
console.log(largeNum(nums));

//14.Write a function that takes an object and returns an array containing only its keys.
let one={name: "John", age: 30};
function getkeys(obj){
    return Object.keys(obj)
};
console.log(getkeys(one));
//15. Write a function that splits a string into an array of words based on spaces.
function splitString(str) {
  return str.split(" ");
}

const sentence = "The quick brown fox";
console.log(splitString(sentence));
/*
1. What is the difference between forEach and for...of? When would you use each? 
Feature	forEach	for...of
                         forEach                     	for...of
Loop type	          Array method	                  Language-level loop
Can break/continue?	 Cannot use break or continue	 Can use break, continue
Works on	         Arrays 	                        Arrays, Strings

When to use:
Use forEach for simple array iteration when you don’t need break/continue.

Use for...of when you might need break, continue, or iterate over other iterable objects.


2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples.

JavaScript moves declarations to the top of their scope before execution.

Variables declared with var are hoisted 

let and const are hoisted but not initialized, causing TDZ if accessed before declaration.

console.log(a); // undefined
var a = 5;

// TDZ example
console.log(b); 
let b = 10;

TDZ:

The period between the start of the scope and the actual declaration of a let or const variable.

3. What are the main differences between == and ===? 

==	   Equality with type coercion (converts types before comparing)
===	  Strict equality, no type conversion, compares value and type
4. Explain how try-catch works and why it is important in async operations. 

try block contains code that may throw errors.

catch block handles the error gracefully.

Importance in async operations:

Prevents unhandled exceptions in promises or async/await.

Ensures your program doesn’t crash unexpectedly.
5. What’s the difference between type conversion and coercion? Provide examples of each.

Type Conversion	Manual conversion of one type to another//example	Number("5") → 5
Type Coercion	Automatic conversion by JavaScript during operations//example 	"5" - 2 → 3
*/