"use strict";
class calculator {
    static Addition() {
        let a = 200; //static input (fixed)
        let b = 10;
        let c = a + b;
        console.log(`Addition: ${c}`);
    }
    Substraction() {
        let a = 20; //a is variable
        let b = 10;
        let c = a - b;
        console.log(`Sub: ${c}`);
    }
}
calculator.Addition();
let cal = new calculator(); //Object 
cal.Substraction();
