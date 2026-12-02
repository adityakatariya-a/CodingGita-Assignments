// 1. push()


// 1.Create an array of 3 colors. Use push() to add two more colors and print the final array.

// let colors = ["red","blue","green"];
// colors.push("purple","black")
// console.log(colors)

// 2.Start with an empty array. Use push() three times to add the numbers 5, 10 and 15. Print the array.

// let arr = [];
// arr.push(5);
// arr.push(10);
// arr.push(15);
// console.log(arr)

// 3.Create an array ["Pen", "Book"]. Add "Eraser" and "Scale" using a single push() call and print the result.

// let array = ["Pen", "Book"];
// array.push("Eraser","Scale");
// console.log(array)

// 4.Where does push() add the new element(s) in the array?

// ==> push() add the new elements at the end of the Array.

// 5.Does push() change the original array? Explain in one sentence.

// yes, push() modifies the original array. it does not make a new array


// 2. pop()


// 1.Create an array of 5 numbers. Use pop() twice and print the modified array and the two removed values.

// const arr = [1,2,3,4,5];
// let poppedEle = arr.pop();
// let poppedEle1 = arr.pop();
// console.log(arr)
// console.log(poppedEle)
// console.log(poppedEle1)

// 2.Create an array ["Red", "Blue", "Green"]. Remove the last element using pop() and print both the array and the removed element.

// const colors = ["Red", "Blue", "Green"];
// let removed = colors.pop()
// console.log(colors)
// console.log(removed)

// 3.Start with [100, 200, 300, 400]. Call pop() once and store the returned value in a variable. Print the variable and the array.

// const nums = [100, 200, 300, 400];
// let removed = nums.pop();
// console.log(removed)
// console.log(nums)

// 4.What does pop() return?

// ==>  pop() returns the removed element from the array.

// 5.What happens if you call pop() on an empty array?

// ==> When you call pop() on an empty array it returns undefined and array will be as it is.


// 3. unshift()


// 1.Start with ["CSS", "JavaScript"]. Use unshift() to add "HTML" at the beginning and print the array.

// const lang = ["CSS", "JavaScript"];
// lang.unshift("HTML")
// console.log(lang)

// 2.Create an array [20, 30]. Add 5 and 10 at the beginning using unshift() and print the result.

// const nums = [20, 30];
// nums.unshift(5, 10)
// console.log(nums)

// 3.Create an empty array. Use unshift() to add three city names one by one and print the final array.

// const cities = [];
// cities.unshift("Ahmedabad")
// cities.unshift("Delhi")
// cities.unshift("Varansi")
// console.log(cities)

// 4.Where does unshift() add the new element(s)?

// ==> unshift() adds the new elements at the start of an array.

// 5.Can unshift() add more than one element at the same time? Give a short explanation.

// ==> Yes, unshift() adds more than one element at the same time.


// 4. shift()


// 1.Create an array of 4 city names. Remove the first city using shift() and print the remaining array and the removed city.

// const cities = ["Goa", "Tokyo", "Ooty", "Kanpur"];
// let removed = cities.shift();
// console.log(cities)
// console.log(removed)

// 2.Create [10, 20, 30, 40]. Call shift() twice and print the final array and both removed values.

// const nums = [10, 20, 30, 40];
// let r1 = nums.shift()
// let r2 = nums.shift()
// console.log(nums)
// console.log(r1)
// console.log(r2)

// 3.Start with ["Apple", "Banana", "Mango"]. Remove the first element and store it in a variable. Print the variable and the array.

// const fruits = ["Apple", "Banana", "Mango"];
// let removed = fruits.shift()
// console.log(fruits)
// console.log(removed)

// 4.How is shift() different from pop()?

// ==> shift() removes the element from the start of an array while pop() removes the element from the end of an array.

// 5.What does shift() return?

// ==> shift() returns the removed value from an array.


// 5. indexOf()


// 1.Create an array of 6 fruits. Find the index of a fruit that exists and one that does not exist using indexOf().

// const fruits = ["Mango", "Banana", "Grapes", "Berry", "Pineapple", "Apple"]
// console.log(fruits.indexOf("Berry"))
// console.log(fruits.indexOf("Strawberry"))

// 2.Create an array ["A", "B", "C", "B", "D"]. Print the index of "B" using indexOf().

// const alphabets = ["A", "B", "C", "B", "D"];
// console.log(alphabets.indexOf("B"))

// 3.Create an array of 4 student names. Check the index of your name (or any name) and print the result.

// const students = ["Ishant", "David", "Om", "Ellis"];
// console.log(students.indexOf("Dhruv"))

// 4.What does indexOf() return if the element is not found?

// ==> indexOf() returns -1 if the element is not found in array.

// 5.What will indexOf() return if the element appears more than once in the array?

// ==> Element is present more than once in the array indexOf() returns the index of the first appearance of element in an array.


// 6. lastIndexOf()


// 1.Create an array where one element is repeated 3 times. Use lastIndexOf() to find the last occurrence of that element.

// const nums = [23, 43, 23, 53, 32, 23, 34]
// console.log(nums.lastIndexOf(23))

// 2.Create ["X", "Y", "Z", "Y", "X"]. Print the last index of "Y" and "X".

// let arr = ["X", "Y", "Z", "Y", "X"];
// console.log(arr.lastIndexOf("X"))
// console.log(arr.lastIndexOf("Y"))

// 3.Create an array of 5 numbers with one number repeated. Find its last index using lastIndexOf().

// const nums = [3, 5, 3, 6, 9];
// console.log(nums.lastIndexOf(3))

// 4.How is lastIndexOf() different from indexOf()?

// ==> lastIndexOf() gives the index of last appearance of the element in array while indexOf() gives the index of first appearance of the element in array.

// 5.When would you prefer lastIndexOf() over indexOf()?

// ==> When I want to access the last index of appearance of a repeating element of an array, I would prefer lastIndexOf() over indexOf()


// 7. includes()


// 1.Create an array of your friends’ names. Check whether a particular name is present using includes() and print a suitable message.

// const friends = ["Joy", "Om", "Fenil", "Jaspal", "Kush"];
// console.log(friends.includes("Joy"))

// 2.Create an array of numbers [11, 22, 33, 44]. Check if 33 and 55 are present using includes().

// const nums = [11, 22, 33, 44];
// console.log(nums.includes(33))
// console.log(nums.includes(55))

// 3.Create an array of 4 subjects. Use includes() to check for one subject that exists and one that does not.

// const sub = ["JS", "Figma", "CSS", "HTML"]
// console.log(sub.includes("Python"))

// 4.What does includes() return?

// ==> includes() returns a boolean value which tells whether the element is present or not.

// 5.Does includes() work the same way for both numbers and strings?

// ==> If there are two arrays one made of numbers and other of string the property includes() work exactly the same in the same ways but if we are talking about datatypes string and number, includes() throws an error on using on number.


// 8. reverse()


// 1.Create an array of 5 numbers and reverse it. Print the array before and after reversing.

// const nums = [1, 2, 3, 4, 5]
// nums.reverse()
// console.log(nums)

// 2.Create ["A", "B", "C", "D"]. Reverse the array and print the result.

// const arr = ["A", "B", "C", "D"];
// arr.reverse()
// console.log(arr)

// 3.Create an array of 4 city names, reverse it, and print the final array.

// const cities = ["Jaipur", "Dwarka", "Tokyo", "Jamnagar"]
// cities.reverse()
// console.log(cities)

// 4.Does reverse() create a new array or modify the original one?

// ==> reverse() modifies the original array.

// 5.What is the meaning of “in-place” when we say reverse() works in-place?

// ==> "in-place" means modifies the original array.


// 9. sort() – Basic Version


// 1.Sort an array of 5 student names alphabetically and print the result.

// const students = ["Harry", "Neil", "Joe", "Alex", "David"]
// students.sort()
// console.log(students)

// 2.Create an array ["Dog", "Cat", "Elephant", "Ant"] and sort it. Print the sorted array.

// const animals = ["Dog", "Cat", "Elephant", "Ant"]
// animals.sort()
// console.log(animals)

// 3.Create the array [40, 100, 5, 25] and sort it. Print the result.

// const nums = [40, 100, 5, 25];
// nums.sort()
// console.log(nums)

// 4 Why does sort() give an incorrect order for the numbers [40, 100, 5, 25]?

// ==> Using sort() on an array of numbers gives incorrect order as sort() checks ASCII value of first digit of all numbers and arranges them according to its result no matter the number is of how many digits.

// 5.Does sort() change the original array?

// ==> Yes, sort() changes the original array.


// 10. join()


// 1.Convert an array of 4 programming languages into a string separated by " | ".

// let arr = ["Python", "Java", "C++", "JavaScript"];
// let str = arr.join(" | ");
// console.log(str);

// 2.Create ["HTML", "CSS", "JavaScript"]. Join them with " - " and print the string.

// let arr = ["HTML", "CSS", "JavaScript"];
// let str = arr.join(" - ");
// console.log(str);

// 3.Create an array of 3 of your favorite subjects and join them using " / ".

// let arr = ["Maths", "Science", "English"];
// let str = arr.join(" / ");
// console.log(str);

// 4.What happens if you do not pass any separator to join()?

// it will use a comma (,) as the default separator and join the array elements with a comma in between them.

// 5.What does join() return – an array or a string?

// join() returns a string which is the concatenation of all the elements of the array separated by the specified separator.


// 11. concat()


// 1.Create two arrays of numbers and combine them using concat(). Print the new array and both original arrays.

// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];
// let arr3 = arr1.concat(arr2);
// console.log(arr3);
// console.log(arr1);
// console.log(arr2);

// 2.Create arr1 = [1, 2] and arr2 = [3, 4]. Use concat() and print the result.

// let arr1 = [1, 2];
// let arr2 = [3, 4];
// let combined = arr1.concat(arr2);
// console.log(combined);

// 3.Create three small arrays and combine all of them using a single concat() call.

// let arr1m = ["a", "b"];
// let arr2m = ["c", "d"];
// let arr3m = ["e", "f"];
// let combinedArr = arr1m.concat(arr2m, arr3m);
// console.log(combinedArr);

// 4.Does concat() change the original arrays?

// No, concat() does not change the original arrays. It returns a new array that is the combination of the provided arrays.

// 5.Can you combine more than two arrays using one concat() call?

// Yes, you can combine more than two arrays using a single concat() call by passing multiple arrays as arguments to the method.


// 12. slice()


// 1.From the array [5, 10, 15, 20, 25, 30], extract elements from index 2 to 5 using slice().

// let arr = [5, 10, 15, 20, 25, 30];
// let slicedArr = arr.slice(2, 5);
// console.log(slicedArr); // Output: [15, 20, 25]

// 2.Create [10, 20, 30, 40, 50]. Use slice(1, 4) and print both the new array and the original array.

// let arr = [10, 20, 30, 40, 50];
// let newArr = arr.slice(1, 4);
// console.log(newArr);
// console.log(arr);

// 3.Create an array of 6 numbers. Extract the first 3 elements using slice() and print them.

// let arr = [1, 2, 3, 4, 5, 6];
// let firstThree = arr.slice(0, 3);
// console.log(firstThree); // Output: [1, 2, 3]

// 4.Does slice() modify the original array?

// No, slice() does not modify the original array. It returns a new array containing the extracted elements.

// 5.What happens if you omit the second argument in slice()?

// if you omit the second argument in slice(), it will extract elements from the start index to the end of the array. For example, arr.slice(2) will return all elements from index 2 to the end of the array.


// 13. splice()


// 1.Start with ["Jenil", "Mahir", "Arjun"]. Use splice() to insert "Krishna" between Jenil and Mahir.

// let names = ["Jenil", "Mahir", "Arjun"];
// names.splice(1, 0, "Krishna");
// console.log(names);

// 2.Create [10, 20, 30, 40, 50]. Remove two elements starting from index 1 and insert a new number at that position. Print the final array.

// let numbers = [10, 20, 30, 40, 50];
// numbers.splice(1, 2, 25);
// console.log(numbers);

// 3.Create [100, 200, 300]. Use splice() to replace 200 with 250 and print the array.

// let numbers = [100, 200, 300];
// numbers.splice(1, 1, 250);
// console.log(numbers);

// 4.What is the main difference between slice() and splice()?

// let arr = [10, 20, 30, 40];
// console.log(arr.slice(1, 3));
// // [20, 30]
// console.log(arr);
// // [10, 20, 30, 40]

// let arr = [10, 20, 30, 40];
// arr.splice(1, 2);
// console.log(arr);
// // [10, 40]

// 5.Does splice() change the original array?

// Yes! splice() directly modifies the original array by adding, removing, or replacing elements.


// 14. toString()


// 1.Convert an array of your 4 favorite movies into a string using toString() and print it.

// let movies = ["Inception", "The Matrix", "Interstellar", "The Dark Knight"];
// let moviesString = movies.toString();
// console.log(moviesString);

// 2.Create [1, 2, 3, 4] and convert it to a string using toString(). Print the result.

// let numbers = [1, 2, 3, 4];
// let numbersString = numbers.toString();
// console.log(numbersString); // Output: "1,2,3,4"

// 3.Create an array of 3 subject names and convert it using toString().

// let subjects = ["Math", "Science", "History"];
// let subjectsString = subjects.toString();
// console.log(subjectsString); // Output: "Math,Science,History"

// 4.How is toString() different from join()?

// if you want to convert an array into a string, both toString() and join() can be used. However, toString() uses a comma (,) as the default separator, while join() allows you to specify a custom separator. Additionally, join() can be more flexible for formatting the output string.

// 5.What separator does toString() use by default?

// it uses a comma (,) as the default separator when converting an array to a string.


// 15. fill()


// 1.Create an array of 6 numbers and fill the entire array with the value 10.

// let arr = new Array(6).fill(10);
// console.log(arr);

// 2.Create [1, 2, 3, 4, 5] and fill it with 0. Print the result.

// let arr = [1, 2, 3, 4, 5];
// arr.fill(0);
// console.log(arr);

// 3.Create an array of 4 elements and fill it with the string "Hello".

// let arr = new Array(4).fill("Hello");
// console.log(arr);

// 4.Does fill() change the original array?

// yes, fill() modifies the original array by replacing its elements with the specified value.

// 5.Can fill() change only a part of the array?

// Yes, fill() can change only a part of the array by specifying the start and end indices. For example, arr.fill(value, start, end) will fill the array from the start index up to (but not including) the end index with the specified value.