// ### Section 1: What Is an Object? ==================================================================================



// 1. Create an object named `book` with three properties: `title`, `author`, and `pages`.
// =>
// const book = {
//     title : "Atomic Habits",
//     author : "James Clear",
//     pages : 360
// }
// console.log(book)

// 2. Create an object that stores a string, a number, and a boolean value.
// =>
// const student  = {
//     name : "aditya",
//     rollNo : 202637,
//     isPass : true
// }
// console.log(student)

// 3. Create an object named `person` that contains a string, a number, a boolean, an array, and a nested object.
// =>
// const person = {
//     name : "Aditya",
//     age : 17,
//     isMale : true,
//     hobbies : ["reding", "playing"],
//     adrress : {
//         city : "Ahmedabad",
//         pin : 384567
//     }
// }
// console.log(person)

// 4. Create an object that includes all six types of values: string, number, boolean, array, nested object, and a method.
// =>
// const person = {
//     name: "John",                    // String
//     age: 25,                         // Number
//     isStudent: true,                 // Boolean
//     hobbies: ["reading", "coding"],  // Array
//     address: {                       // Nested object
//         city: "Delhi",
//         pincode: 110001
//     },
//     greet: function() {              // Method (function)
//         return "Hello, " + this.name;
//     }
// };

// console.log(person.name);        // John
// console.log(person.hobbies[0]);  // reading
// console.log(person.address.city);// Delhi
// console.log(person.greet());     // Hello, John

// 5. Write an object named `student` that has a method returning a greeting message using the student’s name.
// =>
// const student = {
//     name : "Ritik",
//     greet : function(){
//         return "Good morning, "+ this.name
//     }
// }
// console.log(student.greet())


// ### Section 2: Why Do We Need Objects? ==================================================================================



// 1. Convert these three variables into one object: `name = "Rahul"`, `age = 20`, `city = "Delhi"`.
// =>
// const person = {
//     name : "Rahul",
//     age : 20, 
//     city : "Delhi"
// }
// console.log(person)

// 2. Create one object to store details of a product (name, price, and availability).
// =>
// const product = {
//     name : "Iphone 18",
//     price : 90000,
//     isAvailable : true
// }
// console.log(product)

// 3. Explain in one or two lines why using an object is better than using many separate variables.
// =>
// Objects help in representing real-world things and they bundle related information together instead of keeping many separate variables.

// 4. Create objects for a student and a book. Show how related data is grouped together.
// =>
// const student = {
//     name : "Ritik",
//     age : 17
// }
// const book = {
//     title : "1984",
//     author : "George Orwell"
// }

// 5. Given five separate variables about a car, convert them into a single well-structured object.
// =>
// const car = {
//     brand : "Toyota",
//     model : "Corolla",
//     year : 2020,
//     color : "Red",
//     isElectric : false
// }
// console.log(car)



// ### Section 3: Creating Objects ==========================================================================================



// 1. Create a student object using object literal syntax.
// =>
// const student = {
//     name : "Ritik",
//     age : 17
// }

// 2. Create an empty object using `new Object()` and add three properties to it.
// =>
// const student = new Object();
// student.name = "Rahul";
// student.age = 19;
// student.marks = 85;

// 3. Create a constructor function named `Car` that accepts `brand` and `model`, then create two car objects using it.
// =>
// function Car(brand,model) {
//     this.brand = brand;
//     this.model = model;
// }
// const car1 = new Car("Dodge", "Charger")
// const car2 = new Car("Toyota", "Corolla")

// console.log(car1)
// console.log(car2)

// 4. Create the same employee data once using object literal and once using a constructor function.
// =>
// const employeeLiteral = {
//     name: "John Doe",
//     position: "Software Engineer",
//     salary: 60000
// };
// function Employee(name,position,salary){
//     this.name = name;
//     this.position = position;
//     this.salary = salary;
// }
// const employee1 = new Employee("Jane Smith", "Product Manager", 75000);
// console.log(employeeLiteral);
// console.log(employee1);

// 5. Create three student objects using a constructor function and store them in an array.
// =>
// function Student(name, age, grade) {
//     this.name = name;
//     this.age = age;
//     this.grade = grade;
// }
// const student1 = new Student("Alice", 20, "A");
// const student2 = new Student("Bob", 21, "B");
// const student3 = new Student("Charlie", 19, "A");
// const studentsArray = [student1, student2, student3];
// console.log(studentsArray);



// ### Section 4: Accessing Object Properties ===============================================================================



// 1. Access and print the `name` and `age` of a student object using dot notation.
// =>
// const student = {
//     name: "William",
//     age: 18,
// };
// console.log(student.name);
// console.log(student.age);

// 2. Access a property that has a space in its key using bracket notation.
// =>
// const student = {
//     name: "William",
//     age: 18,
//     "favorite subject": "Mathematics"
// };
// console.log(student["favorite subject"]);

// 3. Store a property name in a variable and access its value using that variable.
// =>
// let key = "name"
// const person = {
//     name : "Om",
//     age : 28
// }
// console.log(person[key])

// 4. Create an object with five properties and print all values using both dot and bracket notation.
// =>
// const car = {
//     brand : "Land Rover",
//     name : "Range Rover",
//     color : "White",
//     fuel : "Petrol",
//     price : 20000000
// }
// console.log(car.brand, car["brand"])
// console.log(car.name, car["name"])
// console.log(car.color, car["color"])
// console.log(car.fuel, car["fuel"])
// console.log(car.price, car["price"])

// 5. Write code that correctly accesses a property when the key is stored in a variable (show both correct and incorrect ways).
// =>
// let key = "type"
// const sport = {
//     name : "Chess",
//     type : "Solo",
// }
// // console.log(sport.key) // => Incorrect
// console.log(sport[key])




// ### Section 5: Adding New Properties =====================================================================================



// 1. Create an object with two properties and then add a third property to it.
// =>
// const game = {
//     name : "Free Fire",
//     developer : "Garena"
// }
// game.type = "Battle ground"
// console.log(game)

// 2. Add a property whose key contains a space to an existing object.
// =>
// const student = {
//     name : "Ishan",
//     age : 25
// }
// student["roll number"] = 25
// console.log(student)

// 3. Start with an empty object and add four properties one by one.
// =>
// const product = {}
// product.name = "Laptop"
// product.brand = "ASUS"
// product.processor = "i9"
// product.RAM = "32GB"
// console.log(product)

// 4. Create a student object and add both a normal property and a property with a space in the key.
// =>
// const student = {}
// student.name = "Utsav"
// student["roll no"] = 14
// console.log(student)

// 5. Add multiple properties to an object using both dot notation and bracket notation in the same program.
// =>
// const watch = {}
// watch.strap = "Leather"
// watch["dial"] = "Square"
// console.log(watch)




// ### Section 6: Updating Property Values ==================================================================================



// 1. Update the `age` of a student object and print the object.
// =>
// const student = {
//     name: "David",
//     age: 18,
//     course: "CSE"
// };
// student.age = 19;
// console.log(student);

// 2. Update one property using dot notation and another using bracket notation.
// =>
// const student = {
//     name: "David",
//     age: 18,
// }
// student.age = 23;
// student["name"] = "David Miller";
// console.log(student)

// 3. Create an object, print it, update two properties, and print it again to show the changes.
// =>
// const car = {
//     brand: "Toyota",
//     model: "Corolla",
//     year: 2020
// }
// console.log(car);
// car.brand = "Honda";
// car["model"] = "Civic";
// console.log(car);

// 4. Change the value of a property that was originally a number into a string and observe the result.
// =>
// const car = {
//     brand: "Toyota",
//     model: "Corolla",
//     year: 2020
// }
// car.year = "Two Thousand Twenty";
// console.log(car.year);
// console.log(car)

// 5. Write a small program that updates properties of an object based on user-defined new values.
// =>



// ### Section 7: Deleting Properties ==================================================================================



// 1. Delete one property from a student object and print the object.
// =>
// const student = {
//     name: "Sneha",
//     age: 18,
//     course: "CSE"
// };
// delete student.age;
// console.log(student);   // age is removed

// 2. Try deleting a property that does not exist and observe the result.
// =>
// const student = {
//     name: "Sneha",
//     age: 18,
//     course: "CSE"
// };
// delete student.grade; // grade does not exist
// console.log(student);

// 3. Create an object with four properties, delete two of them, and print the final object.
// =>
// const anime = {
//     title : "Naruto",
//     genre : "Action",
//     episodes : 220,
//     rating : 8.3
// }
// delete anime.genre
// delete anime.rating
// console.log(anime)

// 4. Write code that deletes a property only if it exists in the object.
// =>
// const student = {
//     name: "Sneha",
//     age: 18,
//     course: "CSE"
// };
// delete student.age; // Check if 'age' exists before deleting
// console.log(student);   // age is removed

// 5. Create an object, delete a property, and then try to access the deleted property. Explain what happens.
// =>
// const anime = {
//     title : "Naruto",
//     genre : "Action",
//     episodes : 220,
//     rating : 8.3
// }
// delete anime.genre
// console.log(anime.genre) // => undefined.



// ### Section 8: Objects Can Store Anything ==================================================================================



// 1. Create an object that contains an array as one of its properties.
// =>
// const student = {
//     name: "Ritik",
//     age: 17,
//     hobbies: ["reading", "coding", "gaming"]
// };
// console.log(student.hobbies);

// 2. Create an object that contains another object inside it.
// =>
// const person = {
//     name: "Aditya",
//     age: 17,
//     address: {
//         city: "Delhi",
//         pincode: "110001"
//     }
// };
// console.log(person.address.city); // => "Delhi"

// 3. Create a product object that has an array of colors and a nested manufacturer object.
// =>
// const product = {
//     name: "Iphone 18",
//     colors: ["black", "white", "blue"],
//     manufacturer: {
//         name: "Apple",
//         country: "USA"
//     }
// };
// console.log(product.colors);
// console.log(product.manufacturer.name);

// 4. Add a method to an object that returns information using other properties of the same object.
// =>
// const student = {
//     name: "Ritik",
//     age: 17,
//     marks: [85, 90, 78],
//     getInfo: function(){
//         return `Name: ${this.name}, Age: ${this.age}, Average Marks: ${this.marks.reduce((a,b) => a+b, 0)/this.marks.length}`;
//     }
// }
// console.log(student.getInfo());

// 5. Create one object that contains a string, number, array, nested object, and a method. Call the method and print selected values.
// =>
// const course = {
//     title: "JavaScript",
//     duration: 30,
//     topics: ["Basics", "Functions", "Scope", "Arrays"],
//     instructor: {
//         name: "Vikram",
//         experience: 12
//     },
//     getInfo: function() {
//         return this.title + " by " + this.instructor.name;
//     }
// };
// console.log(course.getInfo());



// ### Section 9: Methods & the `this` Keyword ==================================================================================



// 1. Create an object with a method that prints a simple message.
// =>
// const messageObject = {
//     message: "Hello, World!",
//     printMessage: function() {
//         console.log(this.message);
//     }
// }
// messageObject.printMessage();

// 2. Create an object with a method that uses `this` to access the object’s name.
// =>
// const person = {
//     name: "Aditya",
//     greet: function() {
//         console.log("Hello, my name is " + this.name);
//     }
// };
// person.greet();

// 3. Create a student object with a method `getDetails` that returns name and marks using `this`.
// =>
// const student = {
//     name: "Ritik",
//     marks: 85,
//     getDetails: function() {
//         return `Name: ${this.name}, Marks: ${this.marks}`;
//     }
// };
// console.log(student.getDetails());

// 4. Write a method that checks whether a student has passed (marks >= 40) using `this`.
// =>
// const student = {
//     name: "Ritik",
//     marks: 85,
//     hasPassed: function() {
//         return this.marks >= 40;
//     }
// };
// console.log(student.hasPassed());

// 5. Create an object with two methods: one returns the full name and the other checks adult status using `this`.
// =>
// const person = {
//     firstName: "Aditya",
//     lastName: "Katariya",
//     age: 17,
//     getFullName: function() {
//         return this.firstName + " " + this.lastName;
//     },
//     isAdult: function() {
//         return this.age >= 18;
//     }
// };
// console.log(person)
// console.log(person.getFullName());
// console.log(person.isAdult());



// ### Section 10: Looping Through an Object ==================================================================================



// 1. Use a `for...in` loop to print all keys of an object.
// =>
// let person = {
//     name: "Aditya",
//     age: 17,
//     city: "Ahmedabad"
// }
// for (let key in person){
//     console.log(key)
// }

// 2. Use a `for...in` loop to print all values of an object.
// =>
// let person = {
//     name: "Aditya",
//     age: 17,
//     city: "Ahmedabad"
// }
// for (let values in person){
//     console.log(person[values])
// }

// 3. Write a `for...in` loop that prints both key and value in the format `key: value`.
// =>
// let person = {
//     name: "Aditya",
//     age: 17,
//     city: "Ahmedabad"
// }
// for (let key in person){
//     console.log(key+" : "+person[key])
// }

// 4. Count the total number of properties in an object using a `for...in` loop.
// =>
// let person = {
//     name: "Aditya",
//     age: 17,
//     city: "Ahmedabad",
//     phoneNo : 123456789
// }
// let count = 0;
// for (let key in person){
//     count++;
// }
// console.log("Total properties:", count);

// 5. Write a loop that prints only those properties whose values are numbers.
// =>
// let person = {
//     name: "Aditya",
//     age: 17,
//     city: "Ahmedabad",
//     phoneNo : 123456789
// }
// for (let key in person){
//     if (typeof person[key] === "number"){
//         console.log(key+" : "+person[key])
//     }
// }



// ### Section 11: Nested Objects ==================================================================================



// 1. Create a student object that contains an `address` object with `city` and `pincode`.
// =>
// const student = {
//     name: "Robert",
//     address: {
//         city: "Mumbai",
//         pincode: 400001
//     }
// };

// 2. Access and print the city from a nested address object.
// =>
// const student = {
//     name: "Robert",
//     address: {
//         city: "Mumbai",
//         pincode: 400001
//     }
// };
// console.log(student.address.city);

// 3. Create a company object with a nested address and an array of employees.
// =>
// const company = {
//     name: "Coding Gita",
//     address: {
//         city: "gandinagar",
//         pincode: 400001
//     },
//     employees: ["Aditya", "Ritik", "Om", "Utsav"]
// };

// 4. Use a `for...in` loop to print all properties of a nested object.
// =>
// const company = {
//     name: "Coding Gita",
//     address: {
//         city: "gandinagar",
//         pincode: 400001
//     },
// };
// for (let key in company){
//     if (typeof company[key] === "object"){
//         for (let nestedKey in company[key]){
//             console.log(nestedKey + " : " + company[key][nestedKey])
//         }
//     }
// }

// 5. Create a deeply nested object (object inside object inside object) and access the innermost value.
// =>
// let school = {
//     name: "Greenwood High",
//     address: {
//         city: "Bangalore",
//         pincode: 560001,
//         location: {
//             latitude: 12.9716,
//             longitude: 77.5946
//         }
//     }
// }
// for (let key in school.address.location){
//     console.log(key + " : " + school.address.location[key])
// }



// ### Section 12: Array of Objects ==================================================================================



// 1. Create an array of three student objects and print the name of the first student.
// =>
// const students = [
//     { name: "Neha", marks: 85 },
//     { name: "Raj", marks: 90 },
//     { name: "Amit", marks: 92 }
// ];
// console.log(students[0].name);

// 2. Loop through an array of student objects and print name and marks of each.
// =>
// const students = [
//     { name: "Neha", marks: 85 },
//     { name: "Raj", marks: 90 },
//     { name: "Amit", marks: 92 }
// ];
// for (let i=0; i < students.length; i++){
//     console.log(students[i].name + " : " + students[i].marks)
// }

// 3. Create an array of product objects and print the names of all products.
// =>
// const products = [
//     {name: "Laptop", price: 80000},
//     {name: "Smartphone", price: 50000},
//     {name: "Tablet", price: 30000}
// ]
// for (let i=0; i< products.length; i++){
//     console.log(products[i].name)
// }

// 4. From an array of student objects, find and print the student with the highest marks.
// =>
// const students = [
//     { name: "Neha", marks: 85 },
//     { name: "Raj", marks: 90 },
//     { name: "Amit", marks: 92 }
// ];
// let highestStudent = students[0];
// for (let i = 1; i < students.length; i++) {
//     if (students[i].marks > highestStudent.marks) {
//         highestStudent = students[i];
//     }
// }
// console.log(highestStudent.name);

// 5. Create an array of five student objects and calculate the average marks of all students.
// =>
// let students = [
//     { name: "Neha", marks: 85 },
//     { name: "Raj", marks: 90 },
//     { name: "Amit", marks: 92 },
//     { name: "Sneha", marks: 88 },
//     { name: "Ritik", marks: 95 }
// ];
// let totalMarks = 0;
// for (let i = 0; i < students.length; i++) {
//     totalMarks += students[i].marks;
// }
// let averageMarks = totalMarks / students.length;
// console.log(averageMarks);



// ### Section 13: Objects vs Arrays ==================================================================================



// 1. Write one example where an object is the correct choice.
// =>
// Use an object when you want to describe one entity.

// 2. Write one example where an array is the correct choice.
// =>
// Use an array when you want to store multiple entities or values.

// 3. Create one object representing a single book and one array containing three books.
// =>
// let book = {
//     name : "Atomic Habits",
//     author : "James Clear",
//     pages : 505
// };
// let books = ["Atomic Habits", "Psycology of Money", "48 Laws Of Power"];

// 4. Explain the main difference between an object and an array in one or two lines with examples.
// =>
// Object: Stores data in key-value pairs, where each value is accessed using its key. Example: let student = {name: "Aditya", age: 20};
// Array: Stores multiple values in an ordered list, accessed using index numbers (starting from 0). Example: let fruits = ["Apple", "Mango", "Banana"];

// 5. Given a real-world situation (list of employees vs details of one employee), decide whether to use an object or an array and justify.
// =>
// let employees = ["Aditya", "Rahul", "Amit"];
// let employee = {name: "Aditya", 
//     age: 20, 
//     department: "IT"
// };



// ### Section 14: Checking Properties & Getting Keys / Values ========================================================================



// 1. Check whether a property named `"age"` exists in an object using the `in` operator.
// =>
// const student = {
//     name: "Ananya",
//     age: 18,
//     course: "CSE"
// };
// console.log("age" in student)

// 2. Use `Object.keys()` to print all keys of an object.
// =>
// const student = {
//     name: "Ananya",
//     age: 18,
//     course: "CSE"
// };
// console.log(Object.keys(student))

// 3. Use `Object.values()` and `Object.entries()` on the same object and print both results.
// =>
// const student = {
//     name: "Ananya",
//     age: 18,
//     course: "CSE"
// };
// console.log(Object.values(student));
// console.log(Object.entries(student));

// 4. Write code that prints the value of a property only if it exists, otherwise prints “Not found”.
// =>
// let student = {
//     name: "Aditya",
//     age: 20
// };
// if ("name" in student) {
//     console.log(student.name);
// } else {
//     console.log("Not found");
// }

// 5. Create an object and write a program that prints the number of properties it has using `Object.keys()`.
// =>
// let student = {
//     name: "Aditya",
//     age: 20,
//     course: "B.Tech",
//     college: "Swarrnim"
// };

// let count = Object.keys(student).length;

// console.log("Number of properties:", count);



// ### Section 15: Complete Example ==================================================================================



// 1. Create a student object with a `scores` array and a method that returns the total of all scores.
// =>
// let student = {
//     name: "Aditya",
//     scores: [80, 90, 75, 85],

//     getTotal: function() {
//         return this.scores.reduce((sum, score) => sum + score, 0);
//     }
// };

// console.log(student.getTotal());

// 2. Modify the `getAverage` method so that it works for any number of scores.
// =>
// let student = {
//     scores: [80, 90, 75, 85],

//     getAverage: function() {
//         let total = this.scores.reduce((sum, score) => sum + score, 0);
//         return total / this.scores.length;
//     }
// };

// console.log(student.getAverage());

// 3. Create an object with a method that returns both total and average of marks.
// =>
// let student = {
//     marks: [80, 90, 70, 60],

//     getResult: function() {
//         let total = this.marks.reduce((sum, mark) => sum + mark, 0);
//         let average = total / this.marks.length;

//         return { total: total, average: average };
//     }
// };

// console.log(student.getResult());

// 4. Write a method that returns the highest score from the scores array using `this`.
// =>
// let student = {
//     scores: [80, 95, 70, 85],

//     getHighest: function() {
//         return Math.max(...this.scores);
//     }
// };

// console.log(student.getHighest());

// 5. Create a student object with name, scores array, and two methods: one for average and one for grade (A/B/C based on average).
// =>
// let student = {
//     name: "Aditya",
//     scores: [90, 85, 95],

//     getAverage: function() {
//         let total = this.scores.reduce((sum, score) => sum + score, 0);
//         return total / this.scores.length;
//     },

//     getGrade: function() {
//         let average = this.getAverage();

//         if (average >= 80) {
//             return "A";
//         } else if (average >= 60) {
//             return "B";
//         } else {
//             return "C";
//         }
//     }
// };

// console.log("Name:", student.name);
// console.log("Average:", student.getAverage());
// console.log("Grade:", student.getGrade());



// ### Section 16: Common Mistakes ==================================================================================



// 1. Show the wrong and correct way of accessing a property when the key is stored in a variable.
// =>
// let student = {
//     name: "Aditya",
//     age: 20
// };

// let key = "name";

// // Wrong way
// console.log(student.key); // undefined

// // Correct way
// console.log(student[key]); // Aditya

// 2. Create an object that has a property with a space in its key and access it correctly.
// =>
// let student = {
//     "full name": "Aditya Katariya"
// };
// console.log(student["full name"]);

// 3. Explain why we should not depend on the order of properties in an object. Give a short example.
// =>
// let student = {
//     age: 20,
//     name: "Aditya"
// };
// console.log(student.name); // Correct
// console.log(student.age);  // Correct

// 4. Write code that incorrectly uses `this` and then correct it.
// =>
// let student = {
//     name: "Aditya",

//     // Wrong
//     getName: function() {
//         return name;
//     }
// };

// console.log(student.getName()); // Error

// let student = {
//     name: "Aditya",

//     getName: function() {
//         return this.name;
//     }
// };

// console.log(student.getName()); // Aditya

// 5. Identify and fix three common mistakes in a given incorrect object-related code snippet (you can create the incorrect code yourself).
// =>
// let student = {
//     name: "Aditya",
//     age: 20,
//     marks: [80, 90, 70]

//     getTotal: function() {
//         return marks[0] + marks[1] + marks[2];
//     }
// };

// console.log(student.getTotal());

// let student = {
//     name: "Aditya",
//     age: 20,
//     marks: [80, 90, 70],

//     getTotal: function() {
//         return this.marks[0] + this.marks[1] + this.marks[2];
//     }
// };

// console.log(student.getTotal());