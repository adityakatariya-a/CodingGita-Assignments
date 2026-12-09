// ### Section 1: What Is a Function?



// 1. Why do we use functions instead of writing the same code again and again? Explain with one simple example.
// =>
// Functions allow us to write code once and reuse it multiple times, reducing redundancy and making the code easier to maintain.

// 2. List any four advantages of functions and write one line for each advantage.
// =>
// 1. Reusability: Functions can be called multiple times from different parts of the program.
// 2. Modularity: Functions help break down complex problems into smaller, manageable pieces.
// 3. Readability: Functions with descriptive names make the code easier to understand.
// 4. Maintainability: Changes can be made in one place (the function) without affecting the rest of the code.

// 3. Imagine yo
// u have to display a welcome message at 6 different places in your program. How will a function help you here?
// =>you can make a function that dispalys welcome messege and call it at 6 different places instead of writing the same code 6 times.

// 4. Show the same code written twice without a function and once with a function.  
// =>
// // Without Function
// console.log("Good Morning!")
// console.log("Good Morning!")

// // With Function
// function greet(){
//     console.log("Good Morning!")
// }
// greet()
// greet()

// 5. Give one real-life analogy that explains the idea of a function.  
// =>
//  Function is like a washing machine, while making of it it's cycle is defined once, then whenever we use it, it repeats the same process every time.

// 6. Why do functions make debugging easier? Answer in 1–2 lines.
// =>
// Functions make debugging easier because they allow us to isolate and test specific parts of our code independently, making it simpler to identify and fix issues.



// ### Section 2: Function Declaration



// 1. Create a function declaration named `displayCourse` that returns `"JavaScript Fundamentals"`. Call it and print the result.
// =>
// function displayCourse(){
//     return "JavaScript Fundamentals";
// }
// console.log(displayCourse());

// 2. Write a function declaration getStudentStatus that returns the string "Active Learner". Store the returned value in a variable and print it.  
// =>
// function getStudentStatus(){
//     return "Active Learner";
// }
// let result = getStudentStatus();
// console.log(result);

// 3. Write a function declaration and call it before its definition. What happens and why? Explain briefly.
// =>
// console.log(sayHello());
// function sayHello(){
//     return "Hello coding Gita";
// }
//  As function declarations are hoisted, so it gives the output even before it's declaration.



// ### Section 3: Function Expression



// 1. Create a function expression named `showMotto` that returns `"Code. Learn. Grow."`. Call it and print the output.
// =>
// const showMotto = function(){
//     return "Code. Learn. Grow.";
// }
// console.log(showMotto());

// 2. Write a function expression `getSemester` that returns the number `3`. Print the value returned by the function.  
// =>
// const getSemester = function(){
//     return 3;
// }
// console.log(getSemester());

// 3. Create a function expression and try to call it before writing the expression. What error do you get and why?
// =>
// console.log(greet())
// const greet = function(){
//     return "Hello Javascript"
// }
// It shows an error "Cannot access 'greet' before initialization", as unlike function declaration, function expressions are not hoisted.



// ### Section 4: Function Calling (Invocation)



// 1. Write a function declaration `greetStudent` that returns `"All the best for your coding journey!"`. Call this function four times.
// =>
// function greetStudent(){
//     return "All the best for your coding journey!";
// }
// console.log(greetStudent());
// console.log(greetStudent());
// console.log(greetStudent());
// console.log(greetStudent());

// 2. Create a function expression `todayFocus` that returns `"Focus on functions today"`. Store the result in a variable and print that variable.  
// =>
// function todayFocus(){
//     return "Focus on functions today";
// }
// let result = todayFocus();
// console.log(result);

// 3. Write one function declaration and one function expression. Call each of them twice and print all four results.
// =>
// function declaration(){
//     return "function declaration";
// }
// const expression = function(){
//     return "function expression";
// }
// console.log(declaration());
// console.log(declaration());
// console.log(expression());
// console.log(expression());



// ### Section 5: Parameters vs Arguments



// **Practical Questions**


// 1. Write a function declaration `subtract(a, b)` that returns the difference of two numbers. Call it with arguments `50` and `18` and print the result.
// =>
// function subtract(a,b){
//     return a-b;
// }
// console.log(subtract(50,18));

// 2. Create a function expression `greetUser(name)` that returns `"Welcome, " + name + "!"`. Call it with the argument `"Aarav"`.  
// =>
// const greetUser = function(name){
//     return "Welcome, "+ name + "!"; 
// }
// console.log(greetUser("Aarav"));

// 3. Write a function `calculateArea(length, breadth)` that returns the area of a rectangle. Call it twice with different pairs of arguments: `(12, 5)` and `(8, 9)`.
// =>
// function calculateArea(length, breadth){
//     return length*breadth;
// }
// console.log(calculateArea(12,5));
// console.log(calculateArea(8,9));


// **Theory Questions**


// 4. What is the difference between a parameter and an argument? Explain with a short example.
// =>
// Parameter- Is a variable defined in function definition which recives a value.
// Argument- Is the actual value passed to a function when calling it.

// 5. Can a function have parameters but be called without arguments? What happens in that case? Explain briefly.
// =>
//  Yes, a function can have parameters but be called without arguments. In that case, the parameters get the value undefined by default (if no default value is provided)



// ### Section 6: Return Statement



// **Practical Questions**


// 1. Write a function `squareOfNumber(n)` that returns the square of the given number. Call it with `9` and print the returned value.
// =>
// function squareOfNumber(n){
//     return n**2;
// }
// console.log(squareOfNumber(9));

// 2. Create a function `isAdult(age)` that returns `true` if age is 18 or above, otherwise returns `false`. Test it with `17` and `20`.  
// =>
// function isAdult(age){
//     if (age>=18){
//         return true;
//     }else{
//         return false;
//     }
// }
// console.log(isAdult(17));
// console.log(isAdult(20));

// 3. Write a function `getFullName(firstName, lastName)` that returns the full name. Call it with `"Rohit"` and `"Sharma"` and print the result.
// =>
// function getFullName(firstName, lastName){
//     return firstName+" "+lastName;
// }
// console.log(getFullName("Rohit","Sharma"));


// **Theory Questions**


// 4. What does a function return if there is no `return` statement inside it?
// =>
// the function returns 'undefined' if there is no 'return' statement inside it.

// 5. Why do we use the `return` statement in a function instead of just using `console.log()` inside the function? Explain in 2–3 lines.
// =>
// We use return to send a value back from a function so that we can store it in a variable, reuse it or perform further operations on it. console.log() only displays the output on the screen.



