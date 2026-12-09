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



// ### Section 7: Why Use Functions? (Real-world Example)



// **Practical Questions**


// 1. You need to calculate the total marks of three subjects for 4 different students. Write a function `getTotal(m1, m2, m3)` and call it four times with different marks instead of repeating the addition code.
// =>
// function getTotal(m1,m2,m3){
//     let totalMarks = m1 + m2 + m3;
//     return totalMarks;

// }
// console.log("Student1 - ",getTotal(89,96,86));
// console.log("Student2 - ",getTotal(45,28,89));
// console.log("Student3 - ",getTotal(56,67,78));
// console.log("Student4 - ",getTotal(67,69,62));

// 2. Create a function `calculateSimpleInterest(principal, rate, time)` that returns the simple interest. Use the function to find interest for two different sets of values.  
// =>
// function calculateSimpleInterest(principal, rate, time){
//     let interest = (principal * rate * time) / 100;
//     return interest;
// }
// console.log("Interest for Set 1: ", calculateSimpleInterest(10000, 5, 2));
// console.log("Interest for Set 2: ", calculateSimpleInterest(15000, 7, 3));

// 3. Without using a function, write code to find the average of three numbers twice (for two students). Then rewrite the same logic using a single function `findAverage(a, b, c)` and call it twice.
// =>
// // Without Function
// let m1=89, m2=89, m3=89;
// let avg1 = (m1+m2+m3)/3;
// console.log("Student 1 avg:",avg1)

// let m6=86, m4=88, m5=59;
// let avg2 = (m6+m4+m5)/3;
// console.log("Student 2 avg:",avg2.toFixed(2))

// // With Function
// function findAverage(a, b, c){
//     let avg = (a+b+c)/3
//     return avg.toFixed(2)
// }
// console.log("Student 1 average:",findAverage(86,68,79))
// console.log("Student 2 average:",findAverage(86,86,97))


// **Theory Questions**


// 4. How do functions help in reducing code repetition? Explain with one real-world example.  
// =>
// Function help reduce code repetition by allowing us to write a block of code once and reuse it multiple times by simply calling it.
// Real world example: let's consider we are making a result in which we give total and no. of subjects to find average.

// function result(Total, noOfSubjects){
//     return (Total/noOfSubjects).toFixed(2)
// }
// console.log(result(239,3))
// console.log(result(543,6))

// 5. Mention any three advantages of using functions in a program.
// =>
// 1. Reusability
// 2. Cleaner code
// 3. Easier debugging and maintenance



// ### Section 8: Function Scope



// **Practical Questions**


// 1. Create a function `showCity` that declares a local variable `city = "Ahmedabad"` and prints it. After calling the function, try to print `city` outside and note what happens.
// =>
// function showCity(){
//     let city = "Ahmedabad"
//     console.log(city)
// }
// showCity()
// console.log(city)

// 2. Declare a global variable `trainer = "CodingGita Mentor"`. Write a function `displayTrainer` that prints this global variable. Call the function and also print the variable outside the function.  
// =>
// let trainer = "CodingGita Mentor"
// function displayTrainer(){
//     console.log(trainer)
// }
// displayTrainer()
// console.log(trainer)

// 3. Write a function `demoScope` that contains a local variable `value = 50`. Print the variable inside the function. Then try accessing the same variable outside and explain the output/error.
// =>
// function demoScope(){
//     let value = 50
//     console.log(value)
// }
// demoScope()
// console.log(value)

// => it gives ReferenceError as variables declared in a function are local to that function only and can't be accessed outside it.


// **Theory Questions**


// 4. A variable declared inside a function cannot be used outside. Why does JavaScript follow this rule? How does it help in writing better programs?  
// =>
// JS follows this rule because of scope, which controls where a variable can be accessed. It helps in writing better programs as other parts of code can't modify the value of a variable declared inside a function and different functions can use same variable with different values as needed.

// 5. What will happen if a global variable and a local variable have the same name? Which one will the function use? Explain briefly.
// =>
// If a global variable and a local variable have the same name the function will use the local variable as it has the priority.



// ### Section 9: Combining Function Concepts



// **Practical Questions**


// 1. Write a function `generateMessage(name, score)` that calculates whether the student has passed (score ≥ 40) and returns a complete sentence like: `"Aarav has scored 65 and the result is Pass"`.  
// =>
// function generateMessage(name, score){
//     if (score>=40){
//         return name+" has scored "+score+" and the result is Pass."
//     }else{
//         return name+" has scored "+score+" and the result is Fail."
//     }
// }
// let res = generateMessage("Dhruv",98)
// console.log(res)

// 2. Create a function `billCalculator(item1, item2, item3)` that returns the total amount and also mentions if the customer gets a discount (total ≥ 1000 → "Discount Applied", otherwise "No Discount").  
// =>
// function billCalculator(item1, item2, item3){
//     let total = item1+item2+item3
//     if (total>=1000){
//         return "Bill Amount is "+total+" Discount Applied."
//     }else{
//         return "Bill Amount is "+total+" No Discount."
//     }
// }
// let res = billCalculator(563,234,342)
// console.log(res)

// 3. Write a function `performanceReport(student, m1, m2, m3)` that calculates total and average, then returns a formatted string containing name, total, average and a remark ("Excellent" if average ≥ 80, otherwise "Keep Improving").
// =>
// function performanceReport(student, m1, m2, m3){
//     let total = m1+m2+m3
//     let avg = total/3
//     let remark = avg>=80 ? "Excellent" : "Keep Improving"
//     return `${student} got total ${total} marks making an average ${avg}. ${remark}`
// }
// let res = performanceReport("Quinny",76,78,89)
// console.log(res)


// **Theory Questions**


// 4. Why is it better to perform multiple related tasks (calculation + decision + message) inside one function instead of writing separate pieces of code?  
// =>
// Performing multiple related tasks inside one function facilitates us to reuse same code by writing a single line for it and it keep the code clean and easy to understand. Writing separate pieces of code make it messier.

// 5. How does combining concepts like parameters, return and conditions inside a single function improve code quality?
// =>
// Combining parameters, return statements and conditions inside a single function makes a code more reusable, organized and efficient. Parameters allow the function to accept conditions help make decisions and return provide result.



// ### Section 10: Nested Functions



// **Practical Questions**


// 1. Write a function `mainTask` that contains an inner function `helperTask`. The inner function should return `"Task completed successfully"`. Call the inner function from `mainTask` and return its result.  
// =>
// function mainTask(){
//     function helperTask(){
//         return "Task completed successfully"
//     }
//     return helperTask()
// }
// let res = mainTask()
// console.log(res)

// 2. Create a function `calculateFinal(m1, m2)` that has an inner function `getTotal` to add the marks. Use the inner function and return a message: `"Final marks = "` followed by the total.  
// =>
// function calculateFinal(m1, m2){
//     function getTotal(){
//         return m1+m2
//     }
//     return "Final Marks = "+getTotal()
// }
// console.log(calculateFinal(54,87))

// 3. Write a function `studentStatus(name, marks)` containing an inner function `getGrade`. The inner function returns `"A"` if marks ≥ 80, `"B"` if marks ≥ 60, otherwise `"C"`. Return a final sentence using the name and grade.
// =>
// function studentStatus(name, marks){
//     function getGrade(){
//         return marks>=80 ? "A" : marks>=60 ? "B" : "C"
//     }
//     return name+" got marks "+marks+" and grade "+getGrade()
// }
// console.log(studentStatus("Warner",98))


// **Theory Questions**


// 4. What is the main advantage of writing a function inside another function? When should we use nested functions?  
// =>
//  The main advantage of using nested function is better organization and scope control. It is used when a small task is needed only by one outer function and we want to avoid repetition of related logic.

// 5. Can an inner function access variables of the outer function? What about the reverse (outer accessing inner variables)? Explain.
// =>
//  An inner function may access variable declared in outer function as they are like global scope variable for inner one but an outer function can't access the variables declared inside the inner function due to property of function scope.