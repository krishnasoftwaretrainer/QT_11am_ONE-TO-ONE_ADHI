"use strict";
// console.log(10/2);
// console.log(5/2);
// console.log(10/0);  //Exception : Infinity
// console.log(0/10);
// console.log(20/3);
let a = 10;
let b = 0;
try {
    let result = a / b;
    if (b === 0) {
        throw new Error("Division by zero is not allowed");
    }
    console.log("Result : " + result);
}
catch (error) {
    console.log('Exception Handled');
    console.log(error.message);
}
finally {
    console.log("Finally block executed");
}
