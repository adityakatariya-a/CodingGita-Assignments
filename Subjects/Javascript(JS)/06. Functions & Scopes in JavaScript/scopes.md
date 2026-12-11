# Section 1: What Is Scope?

Q1) Consider the following code:

```js
var city = "Surat";
function display() {
    var country = "India";
    console.log(city);
    console.log(country);
}
display();
```

Answer the following:

- Which variable is declared in the global scope?

    Answer: `city` variable is declared in global scope.
- Which variable is declared inside the function?

    Answer: `country` variable is declared in function.
- Can both variables be accessed inside `"display()"`?

    Answer: Yes both the variables can be accessed inside `display()`

Q2) Predict the output:

```js
var price = 500;
function calculate() {
    var tax = 50;
    console.log(price + tax);
}
calculate(); // 550
console.log(price); // 500
```

Q3) Identify the scope of each variable:

```js
var college = "ABC College";
function student() {
    var name = "Rahul";
    var age = 20;
}
function teacher() {
    var subject = "JavaScript";
}
```

Classify `"college"`, `"name"`, `"age"`, and `"subject"` as global or function-scoped variables.

Answer: Global scoped variables: `college`

function-scoped variables: `name`, `age`, `subject`

Q4) What will happen when you execute this code? Explain why.

```js
function first() {
    var number = 100;
}
function second() {
    console.log(number);
}
first();
second();
```

Answer: Calling the function `fist()` will not give any output as we just declared a variable inside that function. But calling the function `second()` will give `ReferenceError: number is not defined` as variable number was declared in `first()` so it was not accessible outside that function.

Q5) Write a JavaScript program that:

- Declares one variable in the global scope.
- Declares another variable inside a function.
- Prints both variables inside the function.
- Prints the global variable outside the function.

```js
var x = 45
function myFunc(){
    var y = 35
    console.log(x)
    console.log(y)
}
myFunc()
console.log(x)
```


# Section 2: Global Scope

Q6) Predict the output:

```js
var game = "Cricket";
function play() {
    console.log("I like " + game);
}
play(); // I like Cricket
console.log(game); // Cricket
```

Q7) What will be the output?

```js
var language = "English";
function showLanguage() {
    console.log(language);
}
function changeLanguage() {
    language = "Gujarati";
}
showLanguage(); // English
changeLanguage();
showLanguage(); // Gujarati
console.log(language); // Gujarati
```

Explain why the output changes.

Explanation: When we called function `changeLanguage()` it reassigned the variable `language` to Gujarati so the output changes when we call `showLanguage()` the second time.

Q8) Find the error, if any:

```js
function displayMarks() {
    console.log(marks);
}
var marks = 75;
displayMarks(); // 75
```

Will this code produce an error? Explain your answer.

Explanation: This code will not result in error due to the concept of hoisting in JS.

Q9) Predict the output:

```js
var color = "Red";
function showColor() {
    var message = "Favorite color: ";
    console.log(message + color);
}
showColor(); // Favorite color: Red
console.log(color); // Red
console.log(message); // RefErr
```

Which statement causes an error, and why?

Answer: `console.log(message)` causes an error as `message` was declared inside function so it can't be accessed outside it.

Q10) Write a program that declares a global variable named `"school"` with the value `"Sunrise School"`.

Create two functions:

- `"showSchool()"` should print the school name.
- `"updateSchool()"` should change the global variable to `"Green Valley School"`.

Call both functions in an appropriate order and print the final value of `"school"`.

```js
var school = "Sunrise School"
function showSchool(){
    console.log(school)
}
function updateSchool(){
    school = "Green Valley School"
}
showSchool()
updateSchool()
showSchool()
```


# Section 3: Function Scope

Q11) Predict the output:

```js
function calculateTotal() {
    var first = 100;
    var second = 200;
    console.log(first + second);
}
calculateTotal(); // 300
console.log(first); // RefErr
```

Explain the behavior of the last statement.

Explanation: the last statement gives reference error as variable `first` was declared inside function which can't be accessed outside function.

Q12) Find and explain the error:

```js
function employee() {
    var salary = 30000;
}
employee();
console.log(salary); // RefErr
```

Explanation: the last statement gives error as variable `salary` was declared inside function so it can't be accessed outside function.

Q13) What will be the output?

```js
var number = 15;
function test() {
    var number = 25;
    console.log(number);
}
test(); // 25
console.log(number); // 15
```

Why doesn't the value printed inside the function change the global variable?

Explanation: It follows the concept of function shadowing so it overrides the value assigned in global scope.

Q14) Consider this code:

```js
function calculate() {
    var result = 40;
    result = result + 10;
    console.log(result);
}
calculate();
calculate();
```

Answer the following:

- What is the output?

    Answer: 50
- Is a new local variable created each time the function is called?

    Answer: Yes, a new local variable is created each time the function is called.
- Does the local variable remain accessible after the function finishes executing?

    Answer: it will be no more accessible once a function finishes executing.

Q15) Write a function named `"calculateArea()"` that:

- Declares a local variable `"length"` with the value `8`.
- Declares a local variable `"width"` with the value `4`.
- Calculates and prints the area of a rectangle.
- Does not make either variable accessible outside the function.

```js
function calculateArea(){
    var length = 8
    var width = 4
    var area = length*width
    console.log(area)
}
calculateArea()
```


# Section 4: No Block Scope with `"var"`

Q16) Predict the output:

```js
if (10 > 5) {
    var result = "Success";
}
console.log(result); // Success
```

Explain why `"result"` is accessible outside the `"if"` block.

Explanation: as `var` is a function scope it ignores the blocks of `if` statement so the variable `result` can be accessed outside if block.

Q17) What will be printed?

```js
var number = 1;
if (true) {
    var number = 2;
}
console.log(number); // 2
```

Why does the output differ from what you might expect if the block had its own scope?

Explanation: As `var` is a functional scope it ignores the block of `if` statement.

Q18) Predict the output:

```js
var message = "Start";
{
    var message = "End";
}
console.log(message); // End
```

Does the standalone block create a separate scope for `"var"`?

Answer: No, standalone block can't create a separate scope for var.

Q19) Find the output and explain the variable's scope:

```js
if (false) {
    var result = 100;
}
console.log(result); // undefined
```

=> Variable is in global scope

Does the condition being `"false"` prevent the `"var"` declaration from being hoisted?

Answer: No, condition being `false` doesn't prevent `var` being hoisted.

Q20) Rewrite the following code so that the variable `"secret"` cannot be accessed outside the `"if"` block. Use a variable declaration that supports block scope.

```js
if (true) {
    var secret = "Hidden";
}
console.log(secret);
```

Corrected code:

```js
if (true){
    let secret = "Hidden";
}
console.log(secret)
```

Explain why your solution works.

Explanation: As `let` is a block scope declaration it prevent the access of variable outside the block of `if` statement


# Section 5: Block Scope with Loops

Q21) Predict the complete output:

```js
for (var number = 2; number <= 6; number += 2) {
    console.log(number); // 2 4 6
}
console.log("Final:", number); // Final: 8
```

Explain why `"number"` can be accessed after the loop.

Explanation: As number is a function scoped declaration so it ignores block of `for` loop.

Q22) What will be printed?

```js
var count = 10;
for (var count = 1; count <= 3; count++) {
    console.log(count);
}
console.log("Count:", count); // Count: 4
```

Explain what happens to the original value of `"count"`.

Explanation: As `var` allows redeclaration, so original value of count is redeclared when `for` loop starts executing.

Q23) Predict the output:

```js
var i = 5;
while (i > 2) {
    console.log(i); // 5 4 3
    i--;
}
console.log("After loop:", i); // After loop: 2
```

Is `"i"` accessible after the loop? Why?

Yes, `i` is accessible after the loop.

Q24) Find the error, if any:

```js
for (var item = 1; item <= 3; item++) {
    console.log("Item:", item);
}
console.log("Last item:", item);
```

Does the final statement cause an error? What value does `"item"` contain?

No, the final statement doesn't cause an error. `item` contains value 4 at the end.

Q25) Rewrite the following loop so that the loop variable is not accessible outside the loop. Use a declaration that provides block scope.

```js
for (var step = 1; step <= 4; step++) {
    console.log(step);
}
console.log(step);
```

Corrected code

```js
for (let step = 1; step <= 4; step++) {
    console.log(step);
}
console.log(step);
```

Explain the difference between your solution and the original code.

Explanation: my code declares the variable `step` using let which make it unaccessible outside scope of for loop but the original code contains var instead of let which is a functional scope so it make variable accessible outside.


# Section 6: Function Scope Inside Loops

Q26) Predict the output:

```js
function calculate() {
    for (var number = 1; number <= 3; number++) {
        console.log(number * 10); // 1 2 3
    }
    console.log("Final:", number); // Final: 4
}
calculate();
```

Explain why `"number"` is accessible after the loop but not outside the function.

Explanation: As `var` is a function scope declaration it ignores the block of `for` loop and can be accessible outside loop but it can't be accessed outside function.

Q27) Identify which statements cause errors:

```js
function student() {
    for (var marks = 60; marks <= 80; marks += 10) {
        console.log(marks);
    }
    console.log(marks);
}
student();
console.log(marks); // RefErr
```

Explain your answer for each occurrence of `"marks"`.

Explanation: 1st occurrence(Inside for loop):- Marks will be printed as it is declared inside

2nd occurrence(inside function):- Marks will be printed as `var` ignores block of `for` loop

3rd occurrence(outside function):- Reference Error=> `var` functional scope will not be accessible outside function.

Q28) Predict the output:

```js
function test() {
    var value = 5;
    while (value < 8) {
        console.log(value); // 5 6 7
        value++;
    }
    console.log("Final value:", value); // Final value: 8
}
test();
```

How many times does the loop execute?

Explanation: Loop executes 4 times.

Q29) Find and explain the error:

```js
function calculate() {
    for (var i = 1; i <= 2; i++) {
        console.log(i);
    }
}
console.log(i); // RefErr => As var is a functional scope variable will not be accessible outside the function.
calculate();
```

Why does the order of these statements matter?

Answer: As we tried to access `i` before function calling so it given error before executing function.

Q30) Write a function named `"printNumbers()"` that:

- Uses a `"for"` loop to print numbers from 1 to 5.
- Declares the loop variable using `"var"`.
- Prints the loop variable again after the loop, inside the function.
- Demonstrates that the loop variable cannot be accessed outside the function.

Write the function call and the statement that attempts to access the variable outside the function. Explain the expected error.

```js
function printNumbers(){
    for (var i=1; i<=5; i++){
        console.log(i)
    }
    console.log("After:",i)
}
printNumbers()
console.log(i)
```

Error occurs when we try to access a variable declared by `var` outside a function.


# Section 7: Hoisting with `"var"`

Q31) Predict the output:

```js
console.log(score); // undefined
var score = 90;
console.log(score); // 90
```

Explain why the first statement does not produce a `"ReferenceError"`.

Explanation: Due to the concept of Hoisting JS moves all the variable declarations to top of the code so JS know that the variable score has been declared somewhere in the code and it doesn't give `"ReferenceError"`.

Q32) What will be the output?

```js
var a = 10;
function test() {
    console.log(a); // undefined
    var a = 20;
    console.log(a); // 20
}
test();
```

Why doesn't the first `"console.log()"` print the global value of `"a"`?

Answer: Due to Hoisting when the function is called it knows that variable `a` is declared somewhere in function so it ignores the `a` in global scope.

Q33) Identify which statements produce `"undefined"` and explain why:

```js
console.log(first); // undefined
console.log(second); // undefined
var first = 100;
var second = 200;
console.log(first);
console.log(second);
```

Explanation: As Hoisting only moves the name of variable declared to the top of the code not the values so JS gives undefined.

Q34) Predict the output:

```js
function calculate() {
    console.log(total); // undefined
    var total = 50;
    console.log(total); // 50
}
calculate();
```

Rewrite the code in a way that represents how the variable declaration is handled during hoisting.

```js
function calculate() {
    console.log(total);
    let total = 50;
    console.log(total);
}
calculate();
```

Q35) Find and explain the issue:

```js
var price = 100;
function showPrice() {
    console.log(price); // undefined
    var price = 500;
}
showPrice();
console.log(price); // 100
```

Answer the following:

- What does the first `"console.log()"` inside the function print?

    => undefined
- What does the final `"console.log()"` print?

    => 100
- How does hoisting affect the local variable `"price"`?

    => Hoisting has moved the variable declaration `price` at the top of function block.


# Section 8: Function Declaration Hoisting

Q36) Predict the output:

```js
sayHello(); // Hello from CodingGita
function sayHello() {
    console.log("Hello from CodingGita");
}
```

Explain why this works even though the function is called before it is written.

Explanation: Unlike Hoisting of variable JS moves code of function along with its name at top due to Hoisting.

Q37) What will be the output? Explain the difference from a normal `var` variable.

```js
display(); // Function is hoisted completely
function display() {
    console.log("Function is hoisted completely");
}
```

Explanation: Hoisting of `var` only brings its name at top of code but hoisting of `function` brings complete code of function at top of code.

Q38) Find and explain the issue (if any):

```js
console.log(greet); // greet()
var greet = function() {
    console.log("Hi");
};
```

Why does this behave differently from a function declaration?

=> In hoisting concept of function expression here `greet` is a variable for JS so `greet()` at top of code gives reference error but `greet` gives undefined like variable declared using var.

Q39) Predict the output:

```js
console.log(typeof myFunc); // function
function myFunc() {
    return "I am hoisted";
}
console.log(myFunc()); // I am hoisted
```

Q40) Write a small program that:

- Calls a function **before** its declaration.
- The function prints a message using a global variable.
- Demonstrates that the entire function (name + body) is available due to hoisting.

```js
var greet = "Hello"
myFunc();
function myFunc() {
    console.log(greet)
}
```


# Section 9: Scope Chain

Q41) Predict the output and explain the lookup process:

```js
var institute = "CodingGita";
function department() {
    var dept = "CSE";
    function batch() {
        var year = 2025;
        console.log(year); // 2025
        console.log(dept); // CSE
        console.log(institute); // CodingGita
    }
    batch();
}
department();
```

Explanation: When a variable is used, JavaScript first searches in the current function. If it cannot find the variable, it moves to the outer function, continuing until it reaches the global scope.

Q42) What will happen when this code runs? Explain using the scope chain.

```js
var globalVar = "I am global";
function outer() {
    var outerVar = "I am outer";
    function inner() {
        console.log(globalVar);
        console.log(outerVar);
        console.log(innerVar); // RefErr
    }
    inner();
}
outer();
```

Explanation: Due to the scope chain property, function tries to reach all the variable starting from inside the function till the global scope. But here innerVar is not declared so JS gives Reference error.

Q43) Identify which variables are accessible inside `deep()` and which are not:

```js
var a = 1;
function level1() {
    var b = 2;
    function level2() {
        var c = 3;
        function deep() {
            console.log(a, b, c);
        }
        deep();
    }
    level2();
}
level1();
```

=> All the variables can be accessed inside `deep()`

Q44) Predict the output:

```js
var x = "global";
function first() {
    var x = "first";
    function second() {
        console.log(x); // first
    }
    second();
}
first();
console.log(x); // global
```

Explain why the value of `x` changes depending on the location of `console.log`.

Explanation: Due to the property of scope chain function tries to find nearest variable declaration from inside the function till global scope. So when `console.log(x)` is inside function, it's nearest declaration is `x=first` but outside function only `x=global` is accessible.

Q45) Write a nested function structure (at least 3 levels) that prints:

- A variable from the innermost function
- A variable from the middle function
- A variable from the outermost function / global scope  
Demonstrate the scope chain clearly.

```js
var x = 43;
function func1(){
    var y = 53;
    function func2(){
        var z = 32;
        console.log(x, y, z)
    }
    func2()
}
func1()
```


# Section 10: Variable Shadowing

Q46) Predict the output:

```js
var score = 50;
function test() {
    var score = 90;
    console.log(score); // 90
}
test();
console.log(score); // 50
```

Explain what “shadowing” means in this example.

Explanation: when a variable is declared twice, inside and outside the function. The function gives the output according to variable declaration inside function.

Q47) What will be printed?

```js
var name = "Global Name";
function show() {
    var name = "Local Name";
    console.log(name); // Local Name
}
show();
console.log(name); // Global Name
```

Does the local variable permanently change the global one? Why or why not?

=> No the local variable can only be accessed inside the function so it can't change the global one permanently. The variable will only be changed for that function particularly.

Q48) Find the output and explain:

```js
var value = 10;
function update() {
    value = 20;
    console.log(value); // 20
}
update();
console.log(value); // 20
```

Compare this with the previous questions (where `var` was used inside the function).

=> As `var` is not used here the variable will be reassigned. So reassignment carries forward its value.

Q49) Predict the complete output:

```js
var color = "Blue";
function changeColor() {
    var color = "Red";
    console.log("Inside:", color); // Inside: Red
}
changeColor();
console.log("Outside:", color); // Outside: Blue
```

Q50) Write a program that demonstrates variable shadowing:

- Declare a global variable `marks = 70`.
- Inside a function, declare another variable `marks = 95`.
- Print both values (inside and outside the function) so the difference is clear.

```js
var marks = 70;
function myFunc(){
    var marks = 95;
    console.log(marks)
}
myFunc()
console.log(marks)
```


# Section 11: Nested Functions

Q51) Predict the output:

```js
function outer() {
    var teacher = "Kartik Sir";
    function inner() {
        var student = "Jenil";
        console.log(student); // Jenil
        console.log(teacher); // Kartik Sir
    }
    inner();
}
outer();
```

Can you access `teacher` or `student` outside `outer()`? Explain.

=> No, any variable declared inside function can't be accessible outside function.

Q52) What will this code print? Explain the accessibility of each variable.

```js
function parent() {
    var a = "Parent";
    function child() {
        var b = "Child";
        function grandchild() {
            var c = "Grandchild";
            console.log(a); // Parent
            console.log(b); // Child
            console.log(c); // Grandchild
        }
        grandchild();
    }
    child();
}
parent();
```

a => Any variable declared outside a function, will work as a global scope variable for the function.
b => This variable is also declared outside the function `grandchild()` so it will be accessible inside function.
c => It is a local variable for for function.

Q53) Find the error(s):

```js
function outer() {
    var secret = "Hidden";
    function inner() {
        console.log(secret);
    }
}
inner(); // ReferenceError: inner is not defined
outer();
```

Why does the order and placement of the function call matter?

=> As we haven't called the function `inner()` just after its declaration (inside the function outer). Also inner is declared inside a function `outer()` so it will not be accessible outside it.

Q54) Predict the output:

```js
function createMessage() {
    var greeting = "Hello";
    function show() {
        console.log(greeting + " students"); // Hello students
    }
    return show;
}
var messageFunc = createMessage();
messageFunc();
```

Explain how the inner function still has access to `greeting`.

Explanation: Any variable declared outside a function, will work as a global scope variable for the function so it will be accessible inside the function.

Q55) Write a function named `studentInfo()` that:

- Declares a local variable `name`
- Declares a local variable `course`
- Contains an inner function `display()` that prints both variables
- Calls the inner function from the outer function

```js
function studentInfo(){
    var name = "Dhruv"
    var course = "CSE"
    function display(){
        console.log(name)
        console.log(course)
    }
    display()
}
studentInfo()
```


# Section 12: Common Errors with `var`

Q56) What is the problem in this code?

```js
function test() {
    x = 100; // var is not used here (variable not declared)
}
test();
console.log(x);
```

Explain the unintended side effect.

=> This makes `x` a global property making it accessible everywhere.

Q57) Predict the output and explain the misconception:

```js
if (true) {
    var x = 20;
}
console.log(x); // 20
```

Why do beginners often expect an error here?

=> Beginners expects an error here as they think blocks of `if` will make the variable declared local like `function` but `var` is a functional scoped declaration not block scoped so it ignores the blocks of `if`.

Q58) What happens here?

```js
console.log(a); // undefined
var a = 10;
```

Explain why there is no `ReferenceError` and what value is printed.

Explanation: Due to hoisting JS knows that variable a is declared somewhere in code but ot doesn't know the value assigned to it so it prints `undefined`

Q59) Find the issue:

```js
var x = 10;
var x = 20;
console.log(x); // 20
```

Is this allowed with `var`? Why can it become confusing?

=> Yes, redeclaration is allowed with `var` but it becomes confusing as declaring the same variable twice with two different values make other coders think about the actual value needed in code.

Q60) Rewrite the following code to avoid the common error of accidentally creating a global variable, and also make the variable properly scoped:

```js
function calculate() {
    total = 0;
    for (var i = 1; i <= 5; i++) {
        total = total + i;
    }
    console.log(total);
}
calculate();
console.log(total); // currently works, but should not
```

=> Corrected code

```js
function calculate() {
    var total = 0;
    for (var i = 1; i <= 5; i++) {
        total = total + i;
    }
    console.log(total);
}
calculate();
console.log(total);
```
