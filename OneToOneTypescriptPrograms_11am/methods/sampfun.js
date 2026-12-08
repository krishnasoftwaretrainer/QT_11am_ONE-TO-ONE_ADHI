"use strict";
function Addition() {
    //Body;
    let a = 200; //static input (fixed)
    let b = 10;
    let c = a + b;
    console.log(`Addition: ${c}`);
}
function Sub() {
    //Body;
    let a = 20; //a is variable
    let b = 10;
    let c = a - b;
    console.log(`Sub: ${c}`);
}
//Code
function Mul(a, b) {
    let c = a * b;
    console.log(`Mult ${c}`);
}
function sdeatails(htno, name, result) {
    console.log(`HTNO: ${htno}`);
    console.log(`SName: ${name}`);
    console.log(`Result: ${result}`);
}
function Ramesh() {
    let htno1 = 101;
    let sname = 'Ramesh';
    let result = true;
    console.log(`HTNO: ${htno1}`);
    console.log(`Name: ${sname}`);
    console.log(`Result:${result}`);
}
//Execution
Addition();
Sub();
Sub();
Mul(20, 10);
Mul(200, 100);
sdeatails(123, 'Krishna', true);
Ramesh();
