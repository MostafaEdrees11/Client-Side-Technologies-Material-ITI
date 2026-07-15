// var txt = "Welcome to JavaScript to";

// console.log(txt);
// console.log(txt.length);

// console.log(txt.charAt(0));
// console.log(txt.charAt(11));

// console.log(txt.indexOf("to"));
// console.log(txt.lastIndexOf("to"));
// console.log(txt.indexOf("tox")); // -1

// console.log(txt.substring(0, 7));
// // console.log(txt.substring(11, txt.length + 1));
// console.log(txt.substring(11));

// console.log(txt.replace("to", "from"));
// console.log(txt.replaceAll("to", "from"));

// console.log(txt.toUpperCase());
// console.log(txt.toLowerCase());

// document.write(txt);
// document.write(txt.bold());
// document.write(txt.fontcolor("red"));
// document.write(txt.fontsize(20));
// document.write(txt.italics());
// document.write(txt.link("https://www.google.com"));
// document.write("H" + "2".sub() + "O");


// console.log("a" > "b");
// console.log("ahmed" > "ali");
// console.log("ahmed" > "AHMED");


// var email = "MosTafa@gmail.com";
// email = email.toLowerCase(); // "mostafa@gmail.com"
// var testEmail = "MOSTAFA@gmail.com";
// testEmail = testEmail.toLowerCase(); // "mostafa@gmail.com"

// console.log(email === testEmail);

// var name = "Mostafa";
// console.log("My name is " + name);
// console.log(`My name is ${name}`)


// var str = "Hello World"; // string
// var str2 = new String("Hello World"); // object

// console.log(str == str2);
// console.log(str === str2);

// console.log(str.startsWith("He"));

// var str = "Hello World";
// str.toLowerCase().replace("hello", "hi").toUpperCase().substring(2)
// str.toLowerCase() => "hello world"
// "hello world".replace("hello", "hi") => "hi world"
// "hi world".toUpperCase() => "HI WORLD"
// "HI WORLD".substring(2) => " WORLD"
// console.log(str.toLowerCase().replace("hello", "hi").toUpperCase().substring(2));


// document.write(str.bold().fontcolor("blue").fontsize(20));


// var r = 5;
// console.log(`The area of circle with radius ${r} is ${Math.PI * r * r}, ${Math.PI}`);

// console.log(Math.abs(-5));
// console.log(Math.sqrt(25));
// console.log(Math.pow(2, 3));
// console.log(Math.log(100));
// console.log(Math.max(1, 100, 20, 400));
// console.log(Math.min(1, 100, 20, 400));
// console.log(Math.trunc(Math.random() * 1000))

// console.log(Math.floor(5.9));
// console.log(Math.floor(5.1));

// console.log(Math.ceil(5.9));
// console.log(Math.ceil(5.1));

// console.log(Math.round(5.4));
// console.log(Math.round(5.5));

// console.log(Math.floor(-5.9));
// console.log(Math.floor(-5.1));

// console.log(Math.ceil(-5.9));
// console.log(Math.ceil(-5.1));

// console.log(Math.round(-5.4));
// console.log(Math.round(-5.6));


// var arr = [1, 2, 3, 4, 5];
// console.log(arr);

// var arr2 = [1, "Hello", true, null, undefined];
// console.log(arr2);

// console.log(arr[0]);
// console.log(arr.length);

// console.log(arr.join());
// console.log(arr.join(" "));
// console.log(arr.join("-"));
// console.log(arr.join("*"));

// console.log(arr.reverse());
// console.log(arr);

// push pop --> stack LIFO
// console.log(arr.push(6));
// console.log(arr);
// console.log(arr.pop());
// console.log(arr);

// console.log(arr.unshift(0));
// console.log(arr);
// console.log(arr.shift());
// console.log(arr);


// var arr = [5, 3, 1, 4, 2];
// console.log(arr);
// console.log(arr.sort());
// console.log(arr);

// /*
// @param compareFn
// Function used to determine the order of the elements.
// It is expected to return a negative value if the first argument is less than the second argument,
// zero if they're equal, and a positive value otherwise.
// -1 --> 1st element is less than 2nd element
// 0 --> 1st element is equal to 2nd element
// 1 --> 1st element is greater than 2nd element

// [5, 3, 1, 4, 2].sort((a, b) => a - b) // [1, 2, 3, 4, 5]
// 5 3 --> 5 - 3 --> 2 > 0
// 3 1 --> 3 - 1 --> 2 > 0
// 1 4 --> 1 - 4 --> -3 < 0
// If omitted, the elements are sorted in ascending, UTF-16 code unit order. */

// console.log(arr.sort(function (a, b) {
//     return b - a;

//     //a - b --> a - b negative
//     // b - a --> negative descending
// }))


// var arr = ["a", "b", "c", "d", "e"];
// console.log(arr);
// console.log(arr.slice(1, 4));
// console.log(arr);
// console.log(arr.slice(1));

// console.log(arr);
// console.log(arr.splice(1, 4));
// console.log(arr);


// map, find, findIndex, filter, reduce, forEach
// var arr = [1, 2, 3, 4, 5];
// var arr2 = arr.map(function (value) {
//     return value + 1;
// })
// console.log(arr2);

// var arr = [1, 2, 3, 4, 5];
// var element = arr.find(function (value) {
//     return value % 2 === 0;
// })
// console.log(element);
// var indexOfElement = arr.findIndex(function (value) {
//     return value > 10;
// })
// console.log(indexOfElement);

// var arr2 = arr.filter(function (value) {
//     return value > 3;
// })
// console.log(arr2);

// var arr = [1, 2, 3, 4, 5];
// arr.forEach(function (value, index) {
//     console.log(value, index);
// })


// var arr = [1, 2, 3, 4, 5];
// var sum = arr.reduce(function (acc, value) {
//     console.log(acc, value);
//     return acc + value;
// }, 0);

// var arr = [100, 20, 33, 400, 1500];
// var max = arr.reduce(function (acc, value) {
//     console.log(acc, value);
//     return Math.max(acc, value);
// }, arr[0]);
// console.log(max);


// var obj = {
//     name: "Mostafa",
//     age: 24,
//     showInfo: function () {
//         console.log(`My name is ${this.name} and my age is ${this.age}`);
//     }
// }

// console.log(obj);
// console.log(obj.name);
// console.log(obj["age"]);

// var x = "name";
// console.log(obj.x);
// console.log(obj[x]);
// obj.showInfo();

// var d = new Date();
// console.log(d);
// console.log(d.getDate());
// console.log(d.getDay());
// console.log(d.getMonth());
// console.log(d.getFullYear());
// d.setDate(20);
// console.log(d);
// console.log(d.toLocaleDateString())



// --> input (email) (string@string.string[2,3])


// try {
//     console.log("try started");
//     // throw new Error("This is an error");
//     console.log("try ended");
// } catch (error) {
//     console.log("welcome from catch block");
//     console.log(error.message);
// } finally {
//     console.log("welcome from finally block");
// }
// console.log("welcome from outside try catch block");

// function handleError() {
//     alert("An error occurred");
// }

// window.onerror = handleError;

// function x() {
//     throw new Error("This is an error");
// }

// x();


// var obj = {
//     name: "Mostafa",
//     age: 24,
//     faculty: "ITI"
// }

// for (var key in obj) {
//     console.log(key, obj[key]);
// }

var arr = [1, 2, 3, 4, 5];
for (var [index, value] of arr.entries()) {
    console.log(index, value);
}